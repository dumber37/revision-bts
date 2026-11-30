"""Régénère l'audio des fiches qui ont changé, sans navigateur.

Usage (depuis la racine du site) :
    ~/piper/venv/Scripts/python.exe -I scripts/audio/generer.py            fiches nouvelles ou modifiées
    ~/piper/venv/Scripts/python.exe -I scripts/audio/generer.py --tout     toutes les fiches
    ~/piper/venv/Scripts/python.exe -I scripts/audio/generer.py id1 id2    ces fiches-là
    ... --liste                                                            affiche seulement ce qui serait refait

Le texte lu vient de scripts/audio/textes.js (node). Son empreinte est gardée dans audio/textes.json :
si le texte d'une fiche n'a pas changé, son audio n'est pas refait.
Voix (dossier ~/piper/voix, ou variable PIPER_VOIX) : Siwis et Tom pour le français ; dans les fiches
d'anglais, les passages en anglais sont lus par Jenny (avec Siwis) et Alan (avec Tom).
MP3 mono 32 kbit/s. Les durées vont dans data/audio.js. Ensuite : node scripts/publier.js.
Piper s'installe dans un Python 3.12 : python3.12 -m venv ~/piper/venv && pip install piper-tts lameenc
"""
import sys, os, io, json, re, wave, hashlib, subprocess
from pathlib import Path

sys.stdout.reconfigure(encoding='utf-8')
RACINE = Path(__file__).resolve().parents[2]
VOIX_DIR = Path(os.environ.get('PIPER_VOIX', Path.home() / 'piper' / 'voix'))
REGLAGES = 'mp3-mono-32k-v1'  # changer cette valeur force à tout refaire
DEBIT = 32
VOIX = {
    'siwis': {'dossier': 'audio', 'fr': 'fr_FR-siwis-medium', 'en': 'en_GB-jenny_dioco-medium'},
    'tom': {'dossier': 'audio/tom', 'fr': 'fr_FR-tom-medium', 'en': 'en_GB-alan-medium'},
}
PAUSE = 0.25  # secondes de silence entre deux morceaux de langues différentes


def textes(ids):
    sortie = subprocess.run(['node', str(RACINE / 'scripts/audio/textes.js')] + ids,
                            capture_output=True, check=True, cwd=RACINE).stdout
    return json.loads(sortie.decode('utf-8'))


def empreinte(segments):
    return hashlib.sha1((REGLAGES + json.dumps(segments, ensure_ascii=False)).encode('utf-8')).hexdigest()[:16]


_modeles = {}
def modele(nom):
    if nom not in _modeles:
        from piper import PiperVoice
        chemin = VOIX_DIR / (nom + '.onnx')
        if not chemin.exists():
            raise SystemExit(f'Voix introuvable : {chemin}')
        _modeles[nom] = PiperVoice.load(str(chemin))
    return _modeles[nom]


def synthese(nom, texte, vitesse=1.05):
    """Retourne (échantillons int16 mono, fréquence)."""
    import numpy as np
    from piper import SynthesisConfig
    buf = io.BytesIO()
    with wave.open(buf, 'wb') as w:
        modele(nom).synthesize_wav(texte, w, syn_config=SynthesisConfig(length_scale=vitesse, noise_scale=0.6, noise_w_scale=0.8))
    buf.seek(0)
    with wave.open(buf, 'rb') as w:
        taux, canaux, pcm = w.getframerate(), w.getnchannels(), w.readframes(w.getnframes())
    a = np.frombuffer(pcm, dtype=np.int16)
    if canaux == 2:
        a = a.reshape(-1, 2).mean(axis=1).astype(np.int16)
    return a, taux


def reechantillonner(a, de, vers):
    import numpy as np
    if de == vers or not len(a):
        return a
    n = int(round(len(a) * vers / de))
    return np.interp(np.linspace(0, len(a) - 1, n), np.arange(len(a)), a.astype(np.float32)).astype(np.int16)


def fabriquer(voix, segments, sortie):
    import numpy as np, lameenc
    morceaux, taux = [], None
    segments = [s for s in segments if re.search(r'\w', s[1])]  # un morceau sans lettre (« , ») ne se lit pas
    for langue, texte in segments:
        a, t = synthese(VOIX[voix][langue], texte)
        if taux is None:
            taux = t
        a = reechantillonner(a, t, taux)
        if morceaux and len(segments) > 1:
            morceaux.append(np.zeros(int(taux * PAUSE), dtype=np.int16))
        morceaux.append(a)
    pcm = np.concatenate(morceaux)
    enc = lameenc.Encoder()
    enc.set_bit_rate(DEBIT); enc.set_in_sample_rate(taux); enc.set_channels(1); enc.set_quality(2)
    data = enc.encode(pcm.tobytes()) + enc.flush()
    sortie.write_bytes(data)
    return round(len(pcm) / taux), len(data)


def lire_audio_js():
    s = (RACINE / 'data/audio.js').read_text(encoding='utf-8')
    siwis = json.loads(re.search(r'^R\.audio = (\{.*?\});', s, re.M).group(1))
    tom = json.loads(re.search(r'^R\.audioVoix = \{ siwis: R\.audio, tom: (\{.*?\}) \};', s, re.M).group(1))
    return s, {'siwis': siwis, 'tom': tom}


def ecrire_audio_js(s, durees):
    s = re.sub(r'^R\.audio = \{.*?\};', lambda m: 'R.audio = ' + json.dumps(durees['siwis'], ensure_ascii=False) + ';', s, flags=re.M)
    s = re.sub(r'^R\.audioVoix = \{ siwis: R\.audio, tom: \{.*?\} \};',
               lambda m: 'R.audioVoix = { siwis: R.audio, tom: ' + json.dumps(durees['tom'], ensure_ascii=False) + ' };', s, flags=re.M)
    (RACINE / 'data/audio.js').write_text(s, encoding='utf-8')


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    tout, liste = '--tout' in sys.argv, '--liste' in sys.argv
    fiches = textes(args)
    f_emp = RACINE / 'audio/textes.json'
    emp = json.loads(f_emp.read_text(encoding='utf-8')) if f_emp.exists() else {}
    js, durees = lire_audio_js()

    a_faire = []
    for fid, f in fiches.items():
        manque = any(not (RACINE / VOIX[v]['dossier'] / (fid + '.mp3')).exists() for v in VOIX)
        if tout or args or manque or emp.get(fid) != empreinte(f['segments']):
            a_faire.append(fid)
    # fiches supprimées : on retire leur durée (les MP3 restent, à effacer à la main)
    if not args:
        for v in durees:
            for fid in list(durees[v]):
                if fid not in fiches:
                    del durees[v][fid]; emp.pop(fid, None)

    print(f'{len(a_faire)} fiche(s) à refaire sur {len(fiches)}' + (' : ' + ', '.join(a_faire) if a_faire else ''))
    if liste or not a_faire:
        if not liste:
            ecrire_audio_js(js, durees)
        return

    for i, fid in enumerate(a_faire, 1):
        seg = fiches[fid]['segments']
        for v in VOIX:
            d, taille = fabriquer(v, seg, RACINE / VOIX[v]['dossier'] / (fid + '.mp3'))
            durees[v][fid] = d
            print(f'[{i}/{len(a_faire)}] {fid} {v} {d} s {taille // 1024} Ko', flush=True)
        emp[fid] = empreinte(seg)
        # sauvegarde après chaque fiche : on peut interrompre et reprendre
        ecrire_audio_js(js, durees); js = (RACINE / 'data/audio.js').read_text(encoding='utf-8')
        f_emp.write_text(json.dumps(emp, ensure_ascii=False, indent=0, sort_keys=True), encoding='utf-8')
    print('Terminé. Ensuite : node scripts/publier.js')


if __name__ == '__main__':
    main()

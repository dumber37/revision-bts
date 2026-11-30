# Révisions BTS MCO

En ligne : https://dumber37.github.io/revision-bts/ (installable sur téléphone, utilisable hors-ligne).

## Contenus (`data/`)
- `<matiere>.js` : les fiches (drcv, adoc, management, gestion), via `R.fiche({...})`, et leurs diaporamas via `R.diaporama({...})`.
  Composants interactifs utilisables dans le HTML d'une fiche : voir l'en-tête de `composants.js`.
  Une liste `<ol class="etapes">` devient une frise et alimente « Remettre dans l'ordre » (sauf avec `data-libre`).
  Les blocs `<div class="cartes">` alimentent les cartes mémo et le memory.
- `cejm1.js`, `management1.js`, `drcv1.js`, `adoc1.js`, `gestion1.js`, `anglais1.js` (et leurs `-entrainement.js`) : les cours de 1re année (fiches, diaporamas, QCM, trous, lexique). Les 5 fiches de `adoc.js` (blocs de compétences, MCO 1) sont aussi marquées `annee: 1`. `cejm1-entrainement.js` contient aussi l’entraînement de la fiche CEJM « phygital » (année 2). Le champ `sous` (CEJM : Économie, Droit, Management, Méthode) range les fiches par sous-matière. Une fiche ou un diaporama marqué `annee: 1` s'affiche dans la partie « Année 1 » de sa matière, le reste dans « Année 2 ».
  Tout document de cours ajouté donne : fiches + diaporama (WebP + PDF dans `visuels/<matiere>/`) + audio Siwis et Tom.
- `qcm.js` : banques de QCM par fiche (bonne réponse en premier).
- `entrainement.js` : l'essentiel en 1 minute, les textes à trous et la chasse à l'erreur, par fiche.
- `formules.js` : la page « Formules à retenir » (fil rouge Sport'Tours).
- `cultureg.js` (+ `cultureg-entrainement.js`, qui contient aussi l’entraînement de `anglais1.js`) : la matière Culture G (E1), thème « le vrai du faux ».
- `anglais.js` : la matière Anglais (E2) ; le vocabulaire est en cartes, recto anglais, verso français.
- `entrainement.js` contient aussi le lexique (`R.lexique`) ; `cas.js` : les études de cas ; `sujets.js` : sujets complets corrigés (types E1, E3, E7, E8 et sujets officiels 2025 E7 Equi’Dam et E8 Leclerc Avermes ; champs `sujet`, `duree` et `bareme` par question, à cocher) et liens vers les annales (`R.annales`) ; `audio.js` : durées des fiches audio.

## Audio
`audio/<id-fiche>.mp3` (voix Piper « Siwis », par défaut) et `audio/tom/<id-fiche>.mp3` (voix « Tom ») : chaque fiche lue par une voix neuronale, générée hors-ligne en MP3 mono 32 kbit/s. Dans les fiches d’anglais, les passages en anglais sont lus par une voix anglaise (Jenny avec Siwis, Alan avec Tom).
Régénération automatique, sans navigateur : `~/piper/venv/Scripts/python.exe -I scripts/audio/generer.py` refait seulement les fiches dont le texte a changé (empreintes dans `audio/textes.json`) et met à jour `data/audio.js` ; `--liste` montre ce qui serait refait, `--tout` refait tout.
- `scripts/audio/narration.js` : transforme le HTML d’une fiche en texte à lire (sigles, symboles, tableaux, étapes).
- `scripts/audio/textes.js` : découpe ce texte par langue pour les fiches d’anglais.
- Piper demande Python 3.12 : `python3.12 -m venv ~/piper/venv`, puis `pip install piper-tts lameenc` ; voix (.onnx + .json) dans `~/piper/voix` (huggingface.co/rhasspy/piper-voices).

La durée sert aussi de numéro de version dans l'adresse du MP3 (`?d=`) : l'ancienne copie téléchargée pour l'écoute hors-ligne (cache `rbts-audio`) n'est alors plus utilisée.

## Code
- `jeu.js` : progression (XP, grades, flamme, étoiles, badges, missions du jour, révision des erreurs, Défi éclair).
- `activites.js` : séries de questions, onglet S'entraîner (cartes mémo à répétition espacée, ordre, trous, examen blanc), cartes du jour toutes matières (#/cartes), l'essentiel en 1 minute.
- `jeux.js` : magasin qui s'agrandit, boss, duel, chasse à l'erreur, memory.
- `outils.js` : mes points faibles, calculs à l'infini (16 types, dont cadencier et fiche de stock en tableau), transfert de progression, simulateur d'oral et oral blanc E6 chronométré.
- `carnet.js` : « Suis-je prêt ? » (#/pret : une carte par épreuve, jours restants, préparation, points faibles, fiches non lues), planning d'examen (14 jours, points faibles, programme semaine par semaine jusqu'au BTS), lexique, notes, favoris, taille du texte.
- `bonus.js` : écoute des fiches, méthodologie, études de cas, défi de la semaine.
- `ambiance.js` : sons (désactivables) et animations.
- `composants.js`, `app.js` : composants des fiches (calculatrices, schémas animés `data-anim`, carte mentale de chaque matière), pages et navigation.
- `sw.js` + `manifest.webmanifest` + `icones/` : application installable et hors-ligne.

## Visuels
`visuels/<matiere>/` : pages des PDF en WebP 1600 px (qualité 0,82), miniatures 400 px dans `mini/` (qualité 0,78), et PDF d'origine.
Le WebP pèse environ deux fois moins que le JPG pour le même rendu ; un nouveau visuel doit être enregistré en `.webp` (le chemin est construit dans `data/matieres.js`).

## Mise en ligne
1. `node scripts/publier.js` : vérifie les données (`scripts/verifier.js` : identifiants, QCM, trous, images, PDF, barèmes, audio…), regroupe les fichiers de données et de code dans `tout.js` (un seul téléchargement), augmente la version et met à jour `index.html` et `sw.js`. S’il y a une erreur, rien n’est modifié.
2. `git add -A`, `git commit`, `git push`.

La version n’est écrite qu’à un endroit (`VERSION` dans `sw.js`). La liste des fichiers est dans `scripts/liste.js` : un nouveau fichier de données s’ajoute là. Pour tester en local après une modification de `data/` : `node scripts/publier.js --local` (régénère `tout.js` sans changer de version).
La progression des joueurs est gardée dans leur navigateur (localStorage).

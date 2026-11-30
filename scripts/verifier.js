// Vérifie les données du site avant une mise en ligne.
// Usage : node scripts/verifier.js      (code de sortie 1 s'il y a une erreur)
// Charge les fichiers de données dans l'ordre de scripts/liste.js, comme le navigateur, puis contrôle :
// identifiants uniques, matières existantes, QCM, textes à trous, chasse à l'erreur, lexique,
// images et PDF présents, barèmes des sujets, fichiers audio, liens d'annales.
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');
var RACINE = path.join(__dirname, '..');
var LISTE = require('./liste.js');

function charger() {
  var ctx = { window: {}, console: console };
  ctx.window = ctx;
  vm.createContext(ctx);
  LISTE.donnees.forEach(function (f) {
    vm.runInContext(fs.readFileSync(path.join(RACINE, f), 'utf8'), ctx, { filename: f });
  });
  return vm.runInContext('R', ctx);
}

function verifier() {
  var erreurs = [], alertes = [];
  function err(m) { erreurs.push(m); }
  function alerte(m) { alertes.push(m); }
  function existe(p) { return fs.existsSync(path.join(RACINE, p.split('?')[0].split('#')[0])); }

  var R;
  try { R = charger(); } catch (e) { return { erreurs: ['Chargement impossible : ' + e.message], alertes: [] }; }

  var matieres = {};
  R.matieres.forEach(function (m) {
    if (matieres[m.id]) err('Matière en double : ' + m.id);
    matieres[m.id] = m;
  });

  // Fiches
  var fiches = {};
  R.fiches.forEach(function (f) {
    if (!f.id) return err('Fiche sans id : ' + (f.titre || '?'));
    if (fiches[f.id]) err('Fiche en double : ' + f.id);
    fiches[f.id] = f;
    if (!matieres[f.matiere]) err('Fiche ' + f.id + ' : matière inconnue « ' + f.matiere + ' »');
    if (!f.titre) err('Fiche ' + f.id + ' : pas de titre');
    if (!f.contenu) err('Fiche ' + f.id + ' : pas de contenu');
    (String(f.contenu || '').match(/(?:src|href)="((?:visuels|audio)\/[^"]+)"/g) || []).forEach(function (m) {
      var p = m.replace(/^(?:src|href)="/, '').replace(/"$/, '');
      if (!existe(p)) err('Fiche ' + f.id + ' : fichier introuvable ' + p);
    });
  });
  function ficheConnue(id, ou) { if (!fiches[id]) err(ou + ' : fiche inconnue « ' + id + ' »'); }

  // Visuels (diaporamas)
  var pdfVus = {};
  R.visuels.forEach(function (v) {
    if (!matieres[v.matiere]) err('Visuel ' + v.src + ' : matière inconnue');
    if (!existe(v.src)) err('Image introuvable : ' + v.src);
    if (v.mini && !existe(v.mini)) err('Miniature introuvable : ' + v.mini);
    if (v.fiche) ficheConnue(v.fiche, 'Visuel ' + v.src);
    var pdfs = Array.isArray(v.pdf) ? v.pdf.map(function (x) { return x[1]; }) : (v.pdf ? [v.pdf] : []);
    pdfs.forEach(function (p) {
      if (pdfVus[p] || /^https?:/.test(p)) return;
      pdfVus[p] = 1;
      if (!existe(p)) err('PDF introuvable : ' + p);
    });
  });

  // QCM : [énoncé, [bonne, fausses…], explication]
  Object.keys(R.qcm || {}).forEach(function (id) {
    ficheConnue(id, 'QCM');
    R.qcm[id].forEach(function (q, i) {
      var ou = 'QCM ' + id + ' n°' + (i + 1);
      if (typeof q[0] !== 'string' || !Array.isArray(q[1]) || q[1].length < 2) return err(ou + ' : format invalide');
      var vues = {};
      q[1].forEach(function (r) {
        if (vues[r]) err(ou + ' : réponse en double « ' + r + ' »');
        vues[r] = 1;
      });
    });
  });

  // Essentiel : liste de phrases
  Object.keys(R.essentiel || {}).forEach(function (id) {
    ficheConnue(id, 'Essentiel');
    if (!Array.isArray(R.essentiel[id]) || !R.essentiel[id].length) err('Essentiel ' + id + ' : vide');
  });

  // Textes à trous : [phrase avec ___, bonne, [fausses]]
  Object.keys(R.trous || {}).forEach(function (id) {
    ficheConnue(id, 'Trous');
    R.trous[id].forEach(function (t, i) {
      var ou = 'Trous ' + id + ' n°' + (i + 1);
      if (String(t[0]).indexOf('___') < 0) err(ou + ' : pas de « ___ » dans la phrase');
      if (!t[1]) err(ou + ' : pas de réponse');
      if (Array.isArray(t[2]) && t[2].indexOf(t[1]) >= 0) err(ou + ' : la bonne réponse est aussi parmi les fausses');
    });
  });

  // Chasse à l'erreur : [phrase juste, phrase fausse]
  Object.keys(R.chasse || {}).forEach(function (id) {
    ficheConnue(id, 'Chasse');
    R.chasse[id].forEach(function (c, i) {
      var ou = 'Chasse ' + id + ' n°' + (i + 1);
      if (!c[0] || !c[1]) err(ou + ' : il faut une phrase juste et une fausse');
      else if (c[0] === c[1]) err(ou + ' : les deux phrases sont identiques');
    });
  });

  // Lexique : [mot, définition, fiche]
  var mots = {};
  (R.lexique || []).forEach(function (l) {
    var cle = String(l[0]).toLowerCase() + '|' + l[2];
    if (mots[cle]) alerte('Lexique : « ' + l[0] + ' » en double pour ' + l[2]);
    mots[cle] = 1;
    if (l[2]) ficheConnue(l[2], 'Lexique « ' + l[0] + ' »');
  });

  // Études de cas et sujets : barème = points de la question
  var cas = {};
  (R.cas || []).forEach(function (c) {
    if (cas[c.id]) err('Cas en double : ' + c.id);
    cas[c.id] = 1;
    if (!matieres[c.matiere]) err('Cas ' + c.id + ' : matière inconnue');
    var total = 0;
    (c.questions || []).forEach(function (q, i) {
      total += q.points || 0;
      if (!q.corrige) err('Cas ' + c.id + ' question ' + (i + 1) + ' : pas de corrigé');
      if (q.bareme) {
        var s = q.bareme.reduce(function (a, b) { return a + b[1]; }, 0);
        if (Math.abs(s - q.points) > 0.001) err('Cas ' + c.id + ' question ' + (i + 1) + ' : barème = ' + s + ' pts, question = ' + q.points + ' pts');
      }
    });
    if (c.sujet && c.total && total !== c.total) err('Sujet ' + c.id + ' : total ' + total + ' au lieu de ' + c.total);
  });

  // Audio : chaque fiche lue doit avoir ses deux voix
  var voix = R.audioVoix || { siwis: R.audio || {} };
  Object.keys(voix).forEach(function (nom) {
    var dossier = nom === 'siwis' ? 'audio/' : 'audio/' + nom + '/';
    Object.keys(voix[nom]).forEach(function (id) {
      ficheConnue(id, 'Audio ' + nom);
      if (!existe(dossier + id + '.mp3')) err('Audio ' + nom + ' : fichier manquant ' + dossier + id + '.mp3');
    });
  });
  if (R.audioVoix && R.audioVoix.tom) {
    Object.keys(R.audio).forEach(function (id) { if (!(id in R.audioVoix.tom)) err('Audio : ' + id + ' a la voix Siwis mais pas Tom'); });
    Object.keys(R.audioVoix.tom).forEach(function (id) { if (!(id in R.audio)) err('Audio : ' + id + ' a la voix Tom mais pas Siwis'); });
  }
  Object.keys(fiches).forEach(function (id) { if (!(id in (R.audio || {}))) alerte('Pas d’audio : ' + id); });

  // Annales
  (R.annales || []).forEach(function (a) { // [matière, titre, lien, note]
    if (!matieres[a[0]]) err('Annale « ' + a[1] + ' » : matière inconnue');
    if (!/^https:\/\//.test(a[2] || '')) err('Annale « ' + a[1] + ' » : lien invalide');
  });

  // Fichiers du site listés dans scripts/liste.js
  LISTE.donnees.concat(LISTE.code).forEach(function (f) { if (!existe(f)) err('Fichier listé introuvable : ' + f); });

  return { erreurs: erreurs, alertes: alertes, R: R };
}

module.exports = verifier;

if (require.main === module) {
  var r = verifier();
  var details = process.argv.indexOf('--details') >= 0;
  if (r.alertes.length) {
    console.log(r.alertes.length + ' alerte(s)' + (details ? ' :' : ' (--details pour les voir)'));
    if (details) r.alertes.forEach(function (a) { console.log('  · ' + a); });
  }
  if (r.erreurs.length) {
    console.log(r.erreurs.length + ' erreur(s) :');
    r.erreurs.forEach(function (e) { console.log('  ✗ ' + e); });
    process.exit(1);
  }
  console.log('✓ Données vérifiées : ' + r.R.fiches.length + ' fiches, ' + r.R.visuels.length + ' diapos, ' + (r.R.cas || []).length + ' cas et sujets.');
}

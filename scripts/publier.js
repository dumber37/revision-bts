// Prépare une mise en ligne, en une commande :
//   node scripts/publier.js           vérifie, regroupe les données, augmente la version
//   node scripts/publier.js --local   vérifie et regroupe seulement (pour tester en local sans changer de version)
// Ensuite : git add -A, git commit, git push.
//
// 1. Vérifie les données (scripts/verifier.js) : s'il y a une erreur, on s'arrête.
// 2. Concatène les fichiers de données puis de code de scripts/liste.js dans tout.js (un seul téléchargement).
// 3. Augmente la version (le seul endroit où elle est écrite : VERSION dans sw.js) et réécrit,
//    entre les repères <!-- SCRIPTS --> de index.html et // COEUR de sw.js, la liste des fichiers.
'use strict';
var fs = require('fs'), path = require('path');
var RACINE = path.join(__dirname, '..');
var LISTE = require('./liste.js');
var verifier = require('./verifier.js');
function lire(f) { return fs.readFileSync(path.join(RACINE, f), 'utf8'); }
function ecrire(f, s) { fs.writeFileSync(path.join(RACINE, f), s); }

var local = process.argv.indexOf('--local') >= 0;

// 1. Vérification
var r = verifier();
if (r.erreurs.length) {
  console.log(r.erreurs.length + ' erreur(s), rien n’est publié :');
  r.erreurs.forEach(function (e) { console.log('  ✗ ' + e); });
  process.exit(1);
}
console.log('✓ Vérification : ' + r.R.fiches.length + ' fiches, ' + r.R.visuels.length + ' diapos, ' + r.alertes.length + ' alerte(s)');

// Allègement simple du code (pas des données, qui contiennent du texte préformaté) :
// retire l'indentation et les lignes qui ne sont qu'un commentaire.
function alleger(s) {
  return s.split('\n').map(function (l) { return l.replace(/^\s+/, ''); })
    .filter(function (l) { return l && !/^\/\//.test(l); }).join('\n');
}

// 2. Paquet de données
var paquet = '// Fichier généré par scripts/publier.js : ne pas modifier, modifier les fichiers d’origine (data/*.js et code).\n' +
  LISTE.donnees.concat(LISTE.code).map(function (f) {
    var s = lire(f).replace(/\s*$/, '');
    if (LISTE.code.indexOf(f) >= 0) s = alleger(s);
    return '\n// ===== ' + f + ' =====\n' + s + '\n;';
  }).join('\n') + '\n';
ecrire('tout.js', paquet);
try { fs.unlinkSync(path.join(RACINE, 'data/tout.js')); } catch (e) {}
console.log('✓ tout.js : ' + (LISTE.donnees.length + LISTE.code.length) + ' fichiers, ' + Math.round(paquet.length / 1024) + ' Ko');

// 3. Version
var sw = lire('sw.js');
var m = /var VERSION = (\d+);/.exec(sw);
if (!m) { console.log('✗ VERSION introuvable dans sw.js'); process.exit(1); }
var v = +m[1] + (local ? 0 : 1);

var scripts = ['tout.js'];
var balises = scripts.map(function (f) { return '  <script src="' + f + '?v=' + v + '"></script>'; }).join('\n');
var html = lire('index.html');
if (html.indexOf('<!-- SCRIPTS -->') < 0) { console.log('✗ Repère <!-- SCRIPTS --> introuvable dans index.html'); process.exit(1); }
html = html.replace(/<!-- SCRIPTS -->[\s\S]*?<!-- \/SCRIPTS -->/, '<!-- SCRIPTS -->\n' + balises + '\n  <!-- /SCRIPTS -->')
  .replace(/(style\.css|manifest\.webmanifest)\?v=\d+/g, '$1?v=' + v);
ecrire('index.html', html);

var coeur = LISTE.cache.map(function (f) { return "'" + f + "'"; }).concat(["'style.css' + V"],
  scripts.map(function (f) { return "'" + f + "' + V"; }));
sw = sw.replace(/var VERSION = \d+;/, 'var VERSION = ' + v + ';')
  .replace(/\/\/ COEUR[\s\S]*?\/\/ \/COEUR/, '// COEUR (généré par scripts/publier.js)\nvar COEUR = [\n  ' + coeur.join(', ') + '\n];\n// /COEUR');
ecrire('sw.js', sw);
console.log('✓ Version ' + v + (local ? ' (inchangée)' : '') + ' dans index.html et sw.js');

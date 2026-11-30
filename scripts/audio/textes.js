// Écrit sur la sortie standard, en JSON, le texte à lire pour chaque fiche, découpé en morceaux par langue :
//   { "<id>": { "matiere": "...", "segments": [["fr", "..."], ["en", "..."], ...] }, ... }
// Les fiches d'anglais mélangent français et anglais : chaque morceau est lu par la voix de sa langue.
// Usage : node scripts/audio/textes.js [id ...]
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');
var RACINE = path.join(__dirname, '..', '..');
var LISTE = require('../liste.js');
var narration = require('./narration.js');

var ctx = {}; ctx.window = ctx; vm.createContext(ctx);
LISTE.donnees.forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(RACINE, f), 'utf8'), ctx, { filename: f }); });
var R = vm.runInContext('R', ctx);

// Classement d'un morceau de phrase : un mot connu du vocabulaire des fiches en français (hors anglais)
// compte pour le français, un mot inconnu ou un petit mot anglais compte pour l'anglais. Les noms propres ne comptent pas.
var EN = 'the a an to of and or is are was were be been i i’m i’ll i’d you your you’re we our they he she it its this that these those with for on in at from by please could would can may might will shall do does did how what who where when which why my me us them there here have has had not no yes thank thanks sorry hello hi good morning afternoon evening let’s let get make take give keep put call speak speaking help like won’t don’t doesn’t isn’t aren’t can’t new about more than as if so but just also very well all any some each every'.split(' ');
var setEN = {}; EN.forEach(function (w) { setEN[w] = 1; });
var setFR = {};
function mots(s) { return s.replace(/'/g, '’').match(/[A-Za-zÀ-ÿœŒ’-]+/g) || []; }
R.fiches.forEach(function (f) {
  if (f.matiere === 'anglais') return;
  mots(narration(f, R)).forEach(function (m) { setFR[m.toLowerCase()] = 1; });
});
'le la les un une des du de et est sont je tu il elle nous vous ils elles on ce cette qui que pour par avec dans sur en au aux ne pas se son sa ses lettre prononce dialogue piège recto verso'.split(' ').forEach(function (w) { setFR[w] = 1; });

function langue(s, indice) {
  var en = 0, fr = 0;
  mots(s).forEach(function (m, i) {
    var b = m.toLowerCase();
    if (/[À-ÿœ]/.test(m)) { if (!/^[A-Z]/.test(m) || i === 0) fr++; return; } // accent : français (sauf nom propre)
    if (i > 0 && /^[A-Z][a-z]/.test(m) && !setEN[b]) return;                  // nom propre : neutre
    if (setEN[b] && !setFR[b]) en++;
    else if (setEN[b] && setFR[b]) { en += 0.5; fr += 0.5; }
    else if (setFR[b]) fr++;
    else if (b.length > 1) en++;
  });
  return en > fr ? 'en' : fr > en ? 'fr' : (indice || 'fr');
}

// Découpe une ligne en morceaux : phrases, « : », guillemets, parenthèses, tirets de dialogue.
// Sur une ligne « mot anglais : traduction », en cas d'égalité, la gauche est lue en anglais et la droite en français.
function decouper(ligne) {
  var deux = ligne.split(' : ').length === 2;
  var out = [], cote = 0;
  ligne.split(/( : |« | »|\(|\)|— |(?<=[.!?]) )/).forEach(function (m) {
    if (!m) return;
    if (/^( : |« | »|\(|\)|— |\s)$/.test(m)) {
      if (m === ' : ') { cote = 1; if (out.length) out[out.length - 1][1] += ','; }
      return;
    }
    if (!m.trim()) return;
    out.push([langue(m, deux ? (cote ? 'fr' : 'en') : 'fr'), m.trim()]);
  });
  return out;
}

function segments(f) {
  var texte = narration(f, R);
  if (f.matiere !== 'anglais') return [['fr', texte]];
  var out = [];
  texte.split('\n').forEach(function (ligne) {
    decouper(ligne).forEach(function (s) {
      var der = out[out.length - 1];
      if (der && der[0] === s[0]) der[1] += (/[.!?,:]$/.test(der[1]) ? ' ' : '. ') + s[1];
      else out.push(s);
    });
    if (out.length && !/[.!?]$/.test(out[out.length - 1][1])) out[out.length - 1][1] += '.';
  });
  return out;
}

var ids = process.argv.slice(2);
var res = {};
R.fiches.forEach(function (f) {
  if (ids.length && ids.indexOf(f.id) < 0) return;
  res[f.id] = { matiere: f.matiere, segments: segments(f) };
});
process.stdout.write(JSON.stringify(res));

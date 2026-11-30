// Texte lu à voix haute pour une fiche (même logique que celle utilisée dans le navigateur pour les premières voix).
// narration(fiche, R) -> texte. Sans dépendance : un petit analyseur HTML suffit pour le contenu des fiches.
'use strict';

var VIDES = { br: 1, img: 1, hr: 1, input: 1, wbr: 1, source: 1, meta: 1, link: 1, col: 1 };
var ENTITES = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", rsquo: '’', lsquo: '‘', laquo: '«', raquo: '»', hellip: '…', euro: '€', times: '×', divide: '÷', minus: '−', rarr: '→', middot: '·', eacute: 'é', egrave: 'è', agrave: 'à', ccedil: 'ç', thinsp: ' ', ndash: '–', mdash: '—' };

function decoder(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, function (m, e) {
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1));
    return ENTITES[e] !== undefined ? ENTITES[e] : m;
  });
}

function analyser(html) {
  var racine = { tag: '#racine', attrs: {}, enfants: [] }, pile = [racine];
  var re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|[^<]+|</g, m;
  while ((m = re.exec(html))) {
    var haut = pile[pile.length - 1];
    if (m[0].slice(0, 4) === '<!--') continue;
    if (!m[2]) { haut.enfants.push({ texte: decoder(m[0]) }); continue; }
    var tag = m[2].toLowerCase();
    if (m[1]) { // balise fermante : on remonte jusqu'à la balise ouvrante correspondante
      for (var i = pile.length - 1; i > 0; i--) if (pile[i].tag === tag) { pile.length = i; break; }
      continue;
    }
    var attrs = {}, ra = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g, a;
    while ((a = ra.exec(m[3]))) attrs[a[1].toLowerCase()] = decoder(a[2] !== undefined ? a[2] : a[3] !== undefined ? a[3] : a[4] || '');
    var el = { tag: tag, attrs: attrs, enfants: [] };
    haut.enfants.push(el);
    if (!VIDES[tag] && !/\/\s*$/.test(m[3])) pile.push(el);
  }
  return racine;
}

function elements(n) { return n.enfants.filter(function (e) { return e.tag; }); }
function aClasse(n, c) { return (' ' + (n.attrs.class || '') + ' ').indexOf(' ' + c + ' ') >= 0; }
function premier(n, tag) {
  for (var i = 0; i < n.enfants.length; i++) {
    var e = n.enfants[i];
    if (!e.tag) continue;
    if (e.tag === tag) return e;
    var r = premier(e, tag);
    if (r) return r;
  }
  return null;
}
function tous(n, tag, acc) {
  acc = acc || [];
  elements(n).forEach(function (e) { if (e.tag === tag) acc.push(e); tous(e, tag, acc); });
  return acc;
}
function nettoyer(n) {
  n.enfants = n.enfants.filter(function (e) {
    if (!e.tag) return true;
    return !('data-calc' in e.attrs || 'data-anim' in e.attrs || aClasse(e, 'barre') || e.tag === 'summary');
  });
  n.enfants.forEach(function (e) { if (e.tag) nettoyer(e); });
}
function brut(n) {
  if (!n.tag) return n.texte;
  if (n.tag === 'br') return '. ';
  return n.enfants.map(brut).join('');
}
function txt(n) { return brut(n).replace(/\s+/g, ' ').trim(); }
function phrase(s) { s = s.trim(); if (!s) return ''; return /[.!?:»)]$/.test(s) ? s : s + '.'; }

var SIGLES = { RSE: 'R.S.E.', PIB: 'P.I.B.', SAS: 'S.A.S.', SARL: 'S.A.R.L.', SA: 'S.A.', CA: 'chiffre d’affaires', CDD: 'C.D.D.', CDI: 'C.D.I.', CFA: 'C.F.A.', BTS: 'B.T.S.', MCO: 'M.C.O.', NDRC: 'N.D.R.C.', KPI: 'K.P.I.', SIC: 'S.I.C.', HT: 'hors taxes', PV: 'prix de vente', PA: 'prix d’achat', RPS: 'R.P.S.', PDG: 'P.D.G.', DESC: 'D.E.S.C.', SMIC: 'smic', GSS: 'G.S.S.', FRNG: 'F.R.N.G.', BFR: 'B.F.R.', PDM: 'part de marché', TTC: 'toutes taxes comprises', TVA: 'T.V.A.', PLV: 'P.L.V.', ILV: 'I.L.V.', UC: 'U.C.' };
var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

function narration(f, R) {
  var d = analyser(f.contenu || '');
  nettoyer(d);
  var parts = ['Fiche : ' + f.titre + '.'];
  var ess = ((R && R.essentiel) || {})[f.id];
  if (ess) parts.push('L\'essentiel en une minute. ' + ess.join(' ') + ' Maintenant, la fiche en détail.');

  function bloc(el) {
    var t = el.tag;
    if (t === 'h2' || t === 'h3') parts.push(phrase(txt(el)));
    else if (t === 'details') elements(el).forEach(bloc);
    else if (t === 'ol' && aClasse(el, 'etapes')) {
      elements(el).forEach(function (li, i) {
        var b = premier(li, 'b'), p = premier(li, 'p');
        parts.push(('data-libre' in el.attrs ? '' : 'Étape ' + (i + 1) + ', ') + phrase((b ? txt(b) : '') + (p ? ' : ' + txt(p) : '')));
      });
    } else if (t === 'div' && aClasse(el, 'cartes')) {
      elements(el).forEach(function (c) {
        var b = premier(c, 'b'), p = premier(c, 'p');
        if (b && p) { var r = txt(b); parts.push(r.length <= 2 ? phrase(txt(p)) : phrase(r + ' : ' + txt(p))); }
      });
    } else if (t === 'table') {
      var rows = tous(el, 'tr');
      if (!rows.length) return;
      var head = elements(rows[0]).map(txt);
      rows.slice(1).forEach(function (r) {
        var morceaux = elements(r).map(txt).map(function (c, i) {
          if (!c || c === '—') return '';
          if (i === 0 && !head[0]) return c;
          return head[i] ? head[i] + ' : ' + c : c;
        }).filter(Boolean);
        parts.push(phrase(morceaux.join(' ; ')));
      });
    } else if (t === 'ul' || t === 'ol') elements(el).forEach(function (li) { parts.push(phrase(txt(li))); });
    else { var s = txt(el); if (s) parts.push(phrase(s)); }
  }
  d.enfants.forEach(function (e) {
    if (e.tag) bloc(e);
    else if (e.texte.trim()) parts.push(phrase(e.texte.replace(/\s+/g, ' ')));
  });

  var s = parts.filter(Boolean).join('\n');
  var rep = [
    [/(\d) ?M€/g, '$1 millions d’euros'], [/(\d) ?k€/g, '$1 milliers d’euros'], [/\bk€/g, 'milliers d’euros'],
    [/\bN-1\b/g, 'N moins 1'], [/\bN-2\b/g, 'N moins 2'], [/ · /g, ', '],
    [/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/g, function (m, j, mo, a) {
      if (+mo < 1 || +mo > 12 || +j < 1 || +j > 31) return m;
      return (+j === 1 ? '1er' : +j) + ' ' + MOIS[mo - 1] + (a ? ' ' + a : '');
    }],
    [/(\d) ?€/g, '$1 euros'], [/€/g, 'euros'], [/ ?÷ ?/g, ' divisé par '], [/ ?× ?/g, ' fois '], [/√/g, 'racine de '],
    [/ − /g, ' moins '], [/−\s?(\d)/g, 'moins $1'], [/\+(\d)/g, 'plus $1'], [/ \+ /g, ' plus '], [/ = /g, ' égale '],
    [/ ?→ ?/g, ', puis '], [/(\d),(\d)/g, '$1 virgule $2'], [/(\d) ?%/g, '$1 pour cent'],
    [/\bEx\. /g, 'Par exemple, '], [/\bex\. /g, 'par exemple '], [/\bart\. /g, 'article '], [/…/g, '.'], [/ ; /g, '. '], [/\.\./g, '.']
  ];
  rep.forEach(function (r) { s = s.replace(r[0], r[1]); });
  s = s.replace(/\b[A-Z]{2,6}\b/g, function (m) { return SIGLES[m] || m; }).replace(/\.\./g, '.');
  return s;
}

module.exports = narration;

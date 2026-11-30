// Carnet : compte à rebours et planning d'examen, lexique, mes notes, favoris, confort de lecture.
var Carnet = (function () {
  'use strict';

  var esc = Jeu.esc;
  function E() { return Jeu.etat(); }
  function fichesDe(id) { return R.fiches.filter(function (f) { return f.matiere === id; }); }
  function fil(txt) { return '<nav class="fil"><a href="#/">Matières</a> › ' + esc(txt) + '</nav>'; }
  function joursEntre(a, b) { return Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5); }
  function dateFr(d, long) {
    var x = new Date(d + 'T12:00');
    return x.toLocaleDateString('fr-FR', long ? { weekday: 'long', day: 'numeric', month: 'long' } : { day: 'numeric', month: 'short' });
  }
  function plusJours(d, n) { var x = new Date(d + 'T12:00'); x.setDate(x.getDate() + n); return Jeu.jour(x); }

  // ---------- Compte à rebours et planning ----------

  var EPREUVES = [
    { id: 'e41', nom: 'E5 · DRCV (oral)', matieres: ['drcv'] },
    { id: 'e42', nom: 'E6 · ADOC (oral)', matieres: ['adoc'] },
    { id: 'e5', nom: 'E7 · Gestion opérationnelle (écrit)', matieres: ['gestion'] },
    { id: 'e6', nom: 'E8 · Management (écrit)', matieres: ['management'] },
    { id: 'e2', nom: 'E2 · Anglais', matieres: ['anglais'] },
    { id: 'e3', nom: 'E3 · CEJM (écrit)', matieres: ['cejm'] },
    { id: 'e1', nom: 'E1 · Culture générale (écrit)', matieres: ['cultureg'] }
  ];
  function dates() { var r = E().reglages || {}; return r.examens || {}; }
  function prochaine() {
    var auj = Jeu.jour(), d = dates(), best = null;
    EPREUVES.forEach(function (e) {
      if (d[e.id] && d[e.id] >= auj && (!best || d[e.id] < d[best.id])) best = e;
    });
    return best ? { e: best, date: d[best.id], j: joursEntre(auj, d[best.id]) } : null;
  }

  // Un jour de planning : une matière (rotation, priorité à l'épreuve qui approche), une fiche (la plus faible), une activité.
  function planning(nb) {
    var auj = Jeu.jour(), d = dates(), pf = E().parFiche || {}, lues = E().lues || {};
    var actives = R.matieres.filter(function (m) { return fichesDe(m.id).length; });
    var activites = [[Icone('livre'), 'Relire la fiche et faire son QCM', function (m, f) { return '#/' + m.id + '/' + f.id; }],
      [Icone('cartes'), 'Cartes mémo', function (m) { return '#/' + m.id + '/cartes'; }],
      [Icone('crayon'), 'Textes à trous', function (m) { return '#/' + m.id + '/trous'; }],
      [Icone('loupe'), 'Chasse à l’erreur', function (m) { return '#/' + m.id + '/chasse'; }],
      [Icone('couronne'), 'Affronter le boss', function (m) { return '#/' + m.id + '/boss'; }]];
    function poids(f) { var t = pf[f.id]; return (t && t[1] ? t[0] / t[1] : 0.5) + (lues[f.id] ? 0.2 : 0); }
    var jours = [];
    for (var k = 0; k < nb; k++) {
      var jour = plusJours(auj, k), urgent = null;
      EPREUVES.forEach(function (e) {
        if (!d[e.id]) return;
        var reste = joursEntre(jour, d[e.id]);
        if (reste >= 0 && reste <= 3 && (!urgent || reste < urgent.reste) && e.matieres.some(function (id) { return fichesDe(id).length; })) urgent = { e: e, reste: reste };
      });
      var enCours = actives.filter(function (m) {
        var ep = EPREUVES.filter(function (e) { return e.matieres.indexOf(m.id) >= 0; })[0];
        return !ep || !d[ep.id] || d[ep.id] >= jour;
      });
      if (!enCours.length) break;
      var m = urgent ? R.matieres.filter(function (x) { return x.id === urgent.e.matieres[0]; })[0] : enCours[(joursEntre('2026-01-01', jour)) % enCours.length];
      var fs = fichesDe(m.id).slice().sort(function (a, b) { return poids(a) - poids(b); });
      var f = fs[Math.floor(k / enCours.length) % fs.length];
      var act;
      if (urgent && urgent.reste === 0) act = [Icone('cible'), 'Jour J : ' + urgent.e.nom + '. Relis l’essentiel, respire, tu es prêt.', function () { return '#/express'; }];
      else if (urgent && urgent.reste === 1) act = [Icone('chrono'), 'Veille d’épreuve : l’essentiel en 1 minute', function () { return '#/express'; }];
      else if (urgent && urgent.reste === 2) act = [Icone('copie'), 'Examen blanc', function (mm) { return '#/' + mm.id + '/examen'; }];
      else if (urgent) act = [Icone('repeter'), 'Révision des erreurs', function () { return '#/revoir'; }];
      else act = activites[joursEntre('2026-01-01', jour) % activites.length];
      jours.push({ jour: jour, m: m, f: f, ico: act[0], txt: act[1], lien: act[2](m, f), urgent: urgent });
    }
    return jours;
  }

  // Niveau par matière : réussite aux questions (par fiche) et fiches lues.
  function bilanMatieres() {
    var pf = E().parFiche || {}, lues = E().lues || {};
    return R.matieres.filter(function (m) { return fichesDe(m.id).length; }).map(function (m) {
      var fs = fichesDe(m.id), ok = 0, tot = 0, testees = 0, nl = 0;
      fs.forEach(function (f) { var t = pf[f.id]; if (t && t[1]) { ok += t[0]; tot += t[1]; testees++; } if (lues[f.id]) nl++; });
      return { m: m, fiches: fs.length, testees: testees, lues: nl, taux: tot ? ok / tot : null };
    });
  }
  // Fiches à travailler en priorité : d'abord celles où tu rates le plus, puis celles jamais testées.
  function pointsFaibles(n) {
    var pf = E().parFiche || {};
    var testees = [], jamais = [];
    R.fiches.forEach(function (f) {
      var t = pf[f.id];
      if (t && t[1] >= 2) { if (t[0] / t[1] < 0.75) testees.push({ f: f, taux: t[0] / t[1] }); }
      else jamais.push({ f: f, taux: null });
    });
    testees.sort(function (a, b) { return a.taux - b.taux; });
    return testees.concat(jamais).slice(0, n);
  }
  function lundi(d) { var x = new Date(d + 'T12:00'), j = (x.getDay() + 6) % 7; return plusJours(d, -j); }
  // Vue semaine par semaine jusqu'à la dernière épreuve : épreuves de la semaine et matières à prioriser.
  function semaines() {
    var d = dates(), auj = Jeu.jour(), fins = EPREUVES.map(function (e) { return d[e.id]; }).filter(function (x) { return x && x >= auj; }).sort();
    if (!fins.length) return [];
    var bil = {}; bilanMatieres().forEach(function (b) { bil[b.m.id] = b; });
    var out = [], debut = lundi(auj), fin = fins[fins.length - 1], recent = {};
    function dateEp(e) { return d[e.id] || fin; } // matière sans date : on vise la dernière épreuve
    for (var k = 0; k < 52; k++) {
      var l = plusJours(debut, 7 * k), dim = plusJours(l, 6);
      if (l > fin) break;
      var ici = EPREUVES.filter(function (e) { return d[e.id] && d[e.id] >= l && d[e.id] <= dim && d[e.id] >= auj; })
        .sort(function (a, b) { return d[a.id] < d[b.id] ? -1 : 1; });
      // Score : matière faible + épreuve proche = priorité ; une matière vue les semaines précédentes laisse la place (rotation).
      // Une matière dont l'épreuve est passée sort du programme.
      var cand = EPREUVES.filter(function (e) { return dateEp(e) >= l && bil[e.matieres[0]]; }).map(function (e) {
        var b = bil[e.matieres[0]], faib = b.taux === null ? 0.6 : 1 - b.taux, sem = Math.max(0, joursEntre(l, dateEp(e))) / 7;
        // Épreuve dans moins de 2 semaines : pas de rotation, elle reste prioritaire.
        return { e: e, m: b.m, score: faib + 1.2 / (sem + 1) - (d[e.id] && sem < 2 ? -1 : recent[b.m.id] || 0) };
      }).sort(function (a, b) { return b.score - a.score; });
      var focus = cand.slice(0, 2);
      Object.keys(recent).forEach(function (id) { recent[id] /= 2; });
      focus.forEach(function (c) { recent[c.m.id] = (recent[c.m.id] || 0) + 0.5; });
      var avant = cand.filter(function (c) { if (!d[c.e.id]) return false; var r = joursEntre(dim, d[c.e.id]); return r > 0 && r <= 7; });
      out.push({ lundi: l, epreuves: ici, focus: focus, blanc: avant.map(function (c) { return c.m; }) });
    }
    return out;
  }

  function pagePlanning(app) {
    document.title = 'Mon planning · Révisions BTS MCO';
    var d = dates(), p = prochaine(), jours = planning(14);
    app.innerHTML = fil('Mon planning') +
      '<section class="defi defi-accueil"><div class="defi-eclair">' + Icone('calendrier') + '</div><h1>Compte à rebours</h1>' +
        (p ? '<p class="decompte"><b>J-' + p.j + '</b> avant ' + esc(p.e.nom) + ' (' + dateFr(p.date, true) + ')</p>' : '<p>Entre les dates de tes épreuves : le site te prépare un planning jour par jour.</p>') +
        '<div class="duel-form">' + EPREUVES.map(function (e) {
          return '<label><span>' + esc(e.nom) + '</span><input type="date" data-ep="' + e.id + '" value="' + (d[e.id] || '') + '"></label>';
        }).join('') + '</div>' +
      '</section>' +
      blocDuJour() +
      '<h2 class="titre-section">Les 14 prochains jours</h2>' +
      '<div class="planning">' + jours.map(function (j, i) {
        return '<a class="plan-jour' + (i === 0 ? ' aujourdhui' : '') + (j.urgent ? ' urgent' : '') + '" href="' + j.lien + '" style="--c:' + j.m.couleur + '">' +
          '<span class="plan-date">' + (i === 0 ? 'Aujourd’hui' : i === 1 ? 'Demain' : dateFr(j.jour)) + '</span>' +
          '<span class="plan-ico">' + j.ico + '</span>' +
          '<span class="plan-txt"><b>' + esc(j.txt) + '</b><span>' + esc(j.m.nom) + ' · ' + esc(j.f.titre) + '</span></span></a>';
      }).join('') + '</div>' +
      '<p class="astuce">Le planning fait tourner les matières, commence par tes chapitres les plus faibles, et resserre les révisions dans les 3 jours avant chaque épreuve.</p>' +
      blocFaibles() + blocSemaines();
    Array.prototype.forEach.call(app.querySelectorAll('input[data-ep]'), function (inp) {
      inp.addEventListener('change', function () {
        var r = E().reglages = E().reglages || {};
        r.examens = r.examens || {};
        if (inp.value) r.examens[inp.dataset.ep] = inp.value; else delete r.examens[inp.dataset.ep];
        Jeu.sauver();
        pagePlanning(app);
      });
    });
  }

  function blocDuJour() {
    var st = Activites.etatCartes(Activites.TOUT), n = st.dues.length, nv = Math.min(10, st.nouvelles.length);
    return '<a class="plan-cartes" href="#/cartes"><span class="plan-ico">' + Icone('cartes') + '</span><span class="plan-txt"><b>Cartes du jour : ' + (n ? n + ' à revoir' : 'rien à revoir') + (nv ? ' + ' + nv + ' nouvelle' + (nv > 1 ? 's' : '') : '') + '</b>' +
      '<span>Toutes matières mélangées. Les cartes ratées reviennent demain, les sues dans 3, 7, 14 puis 30 jours.</span></span></a>';
  }
  function pct(x) { return Math.round(x * 100) + ' %'; }
  function blocFaibles() {
    var b = bilanMatieres(), pf = pointsFaibles(6);
    return '<h2 class="titre-section">Mes points faibles</h2>' +
      '<div class="niveaux">' + b.map(function (x) {
        var v = x.taux === null ? 0 : Math.round(x.taux * 100);
        return '<a class="niveau" href="#/' + x.m.id + '/entrainement" style="--c:' + x.m.couleur + '"><span class="niveau-nom">' + esc(x.m.nom) + '</span>' +
          '<span class="niveau-barre"><i style="width:' + v + '%"></i></span>' +
          '<span class="niveau-val">' + (x.taux === null ? '—' : pct(x.taux)) + '</span>' +
          '<span class="niveau-info">' + x.testees + '/' + x.fiches + ' fiches testées · ' + x.lues + ' lue' + (x.lues > 1 ? 's' : '') + '</span></a>';
      }).join('') + '</div>' +
      (pf.length ? '<p class="astuce">À travailler en priorité :</p><div class="planning">' + pf.map(function (x) {
        var m = Activites.matiere(x.f.matiere);
        return '<a class="plan-jour" href="#/' + m.id + '/' + x.f.id + '" style="--c:' + m.couleur + '"><span class="plan-date' + (x.taux === null ? ' brut' : ' faible') + '">' + (x.taux === null ? 'Jamais testée' : pct(x.taux) + ' juste') + '</span>' +
          '<span class="plan-ico">' + Icone(x.taux === null ? 'livre' : 'repeter') + '</span><span class="plan-txt"><b>' + esc(x.f.titre) + '</b><span>' + esc(m.nom) + '</span></span></a>';
      }).join('') + '</div>' : '<p class="astuce">Bravo : plus de 75 % de réussite partout. Continue les cartes du jour pour ne rien oublier.</p>');
  }
  function blocSemaines() {
    var s = semaines(), d = dates();
    if (!s.length) return '<h2 class="titre-section">Jusqu’au BTS</h2><p class="vide">Entre au moins une date d’épreuve en haut de la page : le site te prépare le programme semaine par semaine.</p>';
    return '<h2 class="titre-section">Jusqu’au BTS · ' + s.length + ' semaine' + (s.length > 1 ? 's' : '') + '</h2><ol class="semaines">' + s.map(function (w, i) {
      var quoi = w.epreuves.map(function (e) { return '<b class="sem-ep">' + Icone('cible') + ' ' + esc(e.nom) + ' · ' + dateFr(d[e.id]) + '</b>'; }).join('');
      var foc = w.focus.map(function (c) { return '<a class="sem-mat" href="#/' + c.m.id + '/entrainement" style="--c:' + c.m.couleur + '">' + esc(c.m.nom) + '</a>'; }).join('');
      var blanc = w.blanc.length ? '<span class="sem-blanc">' + Icone('copie') + '<span>Examen blanc : ' + w.blanc.map(function (m) { return '<a href="#/' + m.id + '/examen">' + esc(m.nom) + '</a>'; }).join(', ') + '</span></span>' : '';
      return '<li class="semaine' + (i === 0 ? ' actuelle' : '') + '"><span class="sem-date">' + (i === 0 ? 'Cette semaine' : 'Semaine du ' + dateFr(w.lundi)) + '</span>' +
        '<span class="sem-corps">' + quoi + (foc ? '<span class="sem-focus">Priorité : ' + foc + '</span>' : '') + blanc + '</span></li>';
    }).join('') + '</ol>' +
    '<p class="astuce">Priorité = matière où tu rates le plus + épreuve qui approche. Le programme se met à jour à chaque QCM.</p>';
  }

  // ---------- Lexique ----------

  function entreesLexique() {
    var t = [], vus = {};
    function ajouter(terme, def, f) {
      var cle = terme.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
      if (vus[cle] || terme.length <= 2 || /\?$/.test(terme)) return;
      vus[cle] = true;
      t.push({ terme: terme, def: def, f: f, cle: cle });
    }
    (R.lexique || []).forEach(function (x) { ajouter(x[0], x[1], R.fiches.filter(function (f) { return f.id === x[2]; })[0]); });
    R.matieres.forEach(function (m) {
      Activites.cartesDe(m).forEach(function (c) {
        var d = document.createElement('div'); d.innerHTML = c.recto; var r = d.textContent.trim();
        d.innerHTML = c.verso; ajouter(r, d.textContent.trim(), c.f);
      });
    });
    return t.sort(function (a, b) { return a.cle.localeCompare(b.cle, 'fr'); });
  }

  function pageLexique(app) {
    document.title = 'Lexique · Révisions BTS MCO';
    var t = entreesLexique();
    app.innerHTML = fil('Lexique') +
      '<section class="express-tete"><div class="defi-eclair">' + Icone('bibliotheque') + '</div><h1>Lexique</h1><p>' + t.length + ' notions de A à Z. Touche une notion pour ouvrir sa fiche.</p></section>' +
      '<div class="recherche"><input id="lq" type="search" placeholder="Chercher une notion" aria-label="Chercher dans le lexique" autocomplete="off"></div>' +
      '<div class="lex-lettres"></div><div class="lexique"></div>';
    var zone = app.querySelector('.lexique'), lettres = app.querySelector('.lex-lettres');
    function afficher(q) {
      var res = t.filter(function (x) { return !q || x.cle.indexOf(q) >= 0 || x.def.toLowerCase().indexOf(q) >= 0; }), courant = '', html = '', ls = [];
      res.forEach(function (x) {
        var l = x.cle.charAt(0).toUpperCase();
        if (l !== courant) { courant = l; ls.push(l); html += '<h2 class="lex-lettre" id="lex-' + l + '">' + l + '</h2>'; }
        html += '<a class="lex-entree" href="' + (x.f ? '#/' + x.f.matiere + '/' + x.f.id : '#/lexique') + '"><b>' + esc(x.terme) + '</b><span>' + esc(x.def) + '</span>' +
          (x.f ? '<small>' + esc(x.f.titre) + ' ›</small>' : '') + '</a>';
      });
      zone.innerHTML = html || '<p class="vide">Aucune notion trouvée.</p>';
      lettres.innerHTML = ls.map(function (l) { return '<button type="button" data-l="' + l + '">' + l + '</button>'; }).join('');
    }
    lettres.addEventListener('click', function (e) {
      var b = e.target.closest('[data-l]');
      if (b) { var h = document.getElementById('lex-' + b.dataset.l); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
    app.querySelector('#lq').addEventListener('input', function (e) {
      afficher(e.target.value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim());
    });
    afficher('');
  }

  // ---------- Favoris et notes (sur la fiche) ----------

  function estFavori(id) { return !!(E().favoris || {})[id]; }
  function basculerFavori(id) {
    var fv = E().favoris = E().favoris || {};
    if (fv[id]) delete fv[id]; else fv[id] = Jeu.jour();
    Jeu.sauver();
    return !!fv[id];
  }

  function decorerFiche(app, m, f) {
    var h1 = app.querySelector('.fiche h1');
    if (h1) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'favori' + (estFavori(f.id) ? ' actif' : '');
      function maj() { var on = estFavori(f.id); b.classList.toggle('actif', on); b.textContent = on ? '★' : '☆'; b.title = on ? 'Retirer des favoris' : 'Ajouter aux favoris'; b.setAttribute('aria-label', b.title); }
      b.addEventListener('click', function () { var on = basculerFavori(f.id); maj(); Jeu.toast(on ? '★ Ajoutée à tes favoris' : 'Retirée des favoris'); });
      maj();
      h1.parentNode.insertBefore(b, h1);
    }
    var ia = app.querySelector('.ia');
    if (ia) {
      var n = document.createElement('section');
      n.className = 'notes';
      n.innerHTML = '<label class="notes-titre" for="noteFiche">Mes notes sur cette fiche</label>' +
        '<textarea id="noteFiche" rows="3" placeholder="Tes remarques, exemples, astuces de mémorisation… (gardées sur cet appareil)"></textarea>' +
        '<span class="notes-etat" aria-live="polite"></span>';
      ia.parentNode.insertBefore(n, ia);
      var zone = n.querySelector('textarea'), etat = n.querySelector('.notes-etat'), minuterie;
      zone.value = (E().notes || {})[f.id] || '';
      zone.addEventListener('input', function () {
        etat.textContent = '…';
        clearTimeout(minuterie);
        minuterie = setTimeout(function () {
          var nt = E().notes = E().notes || {};
          if (zone.value.trim()) nt[f.id] = zone.value; else delete nt[f.id];
          Jeu.sauver();
          etat.textContent = '✓ Enregistré';
        }, 500);
      });
    }
  }

  function decorerAccueil(app) {
    var p = prochaine(), salut = app.querySelector('.hero-salut');
    if (salut) {
      var a = document.createElement('a');
      a.className = 'hero-decompte'; a.href = '#/planning';
      a.innerHTML = p ? Icone('calendrier') + ' <b>J-' + p.j + '</b> avant ' + esc(p.e.nom.split(' (')[0]) : Icone('calendrier') + ' Ajouter mes dates d’examen';
      salut.appendChild(a);
      var dues = Activites.etatCartes(Activites.TOUT).dues.length;
      if (dues) {
        var c = document.createElement('a');
        c.className = 'hero-decompte'; c.href = '#/cartes';
        c.innerHTML = Icone('cartes') + ' <b>' + dues + '</b> carte' + (dues > 1 ? 's' : '') + ' à revoir';
        salut.appendChild(c);
      }
      // Rappel de sauvegarde quand il y a de quoi perdre et que la dernière date de plus de 2 semaines.
      var der = (E().reglages || {}).sauvegarde;
      if (E().xp >= 300 && (!der || joursEntre(der, Jeu.jour()) > 14)) {
        var s = document.createElement('a');
        s.className = 'hero-decompte'; s.href = '#/profil';
        s.innerHTML = Icone('disquette') + ' Pense à <b>sauvegarder</b> ta progression';
        salut.appendChild(s);
      }
    }
    var fv = R.fiches.filter(function (f) { return estFavori(f.id); }), titre = app.querySelector('.titre-section');
    if (fv.length && titre) {
      var s = document.createElement('div');
      s.innerHTML = '<h2 class="titre-section">Mes favoris</h2><div class="liste-fiches favoris-liste">' + fv.map(function (f) {
        var m = R.matieres.filter(function (x) { return x.id === f.matiere; })[0];
        return '<a class="carte-fiche" href="#/' + f.matiere + '/' + f.id + '" style="--c:' + m.couleur + '"><span class="tag">' + esc(m.nom) + '</span><span class="titre">' + esc(f.titre) + '</span></a>';
      }).join('') + '</div>';
      titre.parentNode.insertBefore(s, titre);
    }
  }

  // Page qui regroupe favoris et notes.
  function pageCarnet(app) {
    document.title = 'Mon carnet · Révisions BTS MCO';
    var notes = E().notes || {}, fv = R.fiches.filter(function (f) { return estFavori(f.id); });
    var avecNotes = R.fiches.filter(function (f) { return notes[f.id]; });
    app.innerHTML = fil('Mon carnet') +
      '<section class="express-tete"><div class="defi-eclair">' + Icone('carnet') + '</div><h1>Mon carnet</h1><p>Tes fiches favorites et toutes tes notes, au même endroit.</p></section>' +
      '<h2 class="titre-section">Favoris</h2>' + (fv.length ? '<div class="liste-fiches">' + fv.map(function (f) {
        return '<a class="carte-fiche" href="#/' + f.matiere + '/' + f.id + '" style="--c:' + Activites.matiere(f.matiere).couleur + '"><span class="titre">' + esc(f.titre) + '</span></a>';
      }).join('') + '</div>' : '<p class="vide">Touche l’étoile ☆ en haut d’une fiche pour l’ajouter ici.</p>') +
      '<h2 class="titre-section">Mes notes</h2>' + (avecNotes.length ? avecNotes.map(function (f) {
        return '<div class="express-fiche" style="--c:' + Activites.matiere(f.matiere).couleur + '"><a href="#/' + f.matiere + '/' + f.id + '"><b>' + esc(f.titre) + '</b> ›</a><p class="note-texte">' + esc(notes[f.id]) + '</p></div>';
      }).join('') : '<p class="vide">Tu n’as pas encore pris de notes. Il y a un bloc « Mes notes » en bas de chaque fiche.</p>');
  }

  // ---------- Confort de lecture : taille du texte et mode confortable ----------
  // Les réglages sont aussi lus dans le <head> (avant l'affichage) : clé séparée « revision-affichage ».

  function reglagesAffichage() { try { return JSON.parse(localStorage.getItem('revision-affichage')) || {}; } catch (e) { return {}; } }
  function appliquer(r) {
    var h = document.documentElement;
    h.style.fontSize = (r.taille || 100) + '%';
    h.classList.toggle('confort', !!r.confort);
    try { localStorage.setItem('revision-affichage', JSON.stringify(r)); } catch (e) {}
  }
  function panneauAffichage() {
    var p = document.getElementById('affichage');
    if (p) { p.remove(); return; }
    var r = reglagesAffichage();
    p = document.createElement('div');
    p.id = 'affichage'; p.className = 'affichage';
    p.innerHTML = '<b>Affichage</b>' +
      '<div class="aff-taille"><button type="button" data-t="-10" aria-label="Texte plus petit">A−</button><span>' + (r.taille || 100) + ' %</span><button type="button" data-t="10" aria-label="Texte plus grand">A+</button></div>' +
      '<label class="aff-confort"><input type="checkbox"' + (r.confort ? ' checked' : '') + '> Lecture confortable <small>(interligne et police plus lisibles)</small></label>' +
      '<button type="button" class="aff-fermer">Fermer</button>';
    document.body.appendChild(p);
    p.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]');
      if (b) {
        r.taille = Math.max(80, Math.min(140, (r.taille || 100) + +b.dataset.t));
        p.querySelector('.aff-taille span').textContent = r.taille + ' %';
        appliquer(r);
      }
      if (e.target.closest('.aff-fermer')) p.remove();
    });
    p.querySelector('input').addEventListener('change', function (e) { r.confort = e.target.checked; appliquer(r); chargerPolice(r); });
  }
  // La police très lisible n'est chargée que si le mode confortable est activé.
  function chargerPolice(r) {
    if (!r.confort || document.getElementById('police-confort')) return;
    var l = document.createElement('link');
    l.id = 'police-confort'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap';
    document.head.appendChild(l);
  }
  document.addEventListener('click', function (e) { if (e.target.closest('#affBtn')) panneauAffichage(); });
  chargerPolice(reglagesAffichage());

  // ---------- Branchements ----------

  // ---------- Tableau de bord avant l'examen : une carte par épreuve ----------

  function pagePret(app) {
    document.title = 'Suis-je prêt ? · Révisions BTS MCO';
    var d = dates(), auj = Jeu.jour(), pf = E().parFiche || {}, lues = E().lues || {};
    var cartes = EPREUVES.map(function (e) {
      var fs = R.fiches.filter(function (f) { return e.matieres.indexOf(f.matiere) >= 0; });
      if (!fs.length) return null;
      var m = Activites.matiere(e.matieres[0]);
      var ok = 0, tot = 0, testees = 0, nl = 0, faibles = [], nonLues = [];
      fs.forEach(function (f) {
        var t = pf[f.id];
        if (t && t[1]) { ok += t[0]; tot += t[1]; testees++; if (t[1] >= 2 && t[0] / t[1] < 0.75) faibles.push({ f: f, taux: t[0] / t[1] }); }
        if (lues[f.id]) nl++; else nonLues.push(f);
      });
      faibles.sort(function (a, b) { return a.taux - b.taux; });
      var reussite = tot ? ok / tot : 0;
      // Préparation : moitié réussite aux questions, un quart fiches lues, un quart fiches testées.
      var prep = Math.round((reussite * 0.5 + nl / fs.length * 0.25 + testees / fs.length * 0.25) * 100);
      var j = d[e.id] ? joursEntre(auj, d[e.id]) : null;
      var sujets = (R.cas || []).filter(function (c) { return c.sujet && e.matieres.indexOf(c.matiere) >= 0; });
      var conseil = j !== null && j < 0 ? 'Épreuve passée. Bravo !'
        : !nl ? 'Commence par lire les fiches, une par jour.'
        : faibles.length ? 'Retravaille d’abord « ' + faibles[0].f.titre + ' ».'
        : nonLues.length ? 'Il te reste ' + nonLues.length + ' fiche' + (nonLues.length > 1 ? 's' : '') + ' à lire.'
        : testees < fs.length ? 'Teste-toi sur les fiches pas encore testées (QCM).'
        : sujets.length ? 'Tu es prêt : fais un sujet complet en conditions réelles.' : 'Tu es prêt : fais un examen blanc.';
      function lien(f) { return '<a href="#/' + f.matiere + '/' + f.id + '">' + esc(f.titre) + '</a>'; }
      return { j: j, html: '<article class="pret" style="--c:' + m.couleur + '">' +
        '<header class="pret-tete"><b>' + esc(e.nom) + '</b><span class="pret-j' + (j !== null && j >= 0 && j <= 14 ? ' proche' : '') + '">' +
          (j === null ? '<a href="#/planning">Ajouter la date</a>' : j < 0 ? 'Passée' : j === 0 ? 'Aujourd’hui' : 'J-' + j + ' · ' + dateFr(d[e.id])) + '</span></header>' +
        '<div class="pret-jauge"><span class="niveau-barre"><i style="width:' + prep + '%"></i></span><b>' + prep + ' %</b></div>' +
        '<p class="pret-chiffres">' + nl + '/' + fs.length + ' fiches lues · ' + testees + '/' + fs.length + ' testées · ' + (tot ? pct(reussite) + ' de réussite' : 'pas encore de QCM') + '</p>' +
        '<p class="pret-conseil">' + Icone('cible') + ' ' + esc(conseil) + '</p>' +
        (faibles.length ? '<p class="pret-liste"><span>Points faibles</span>' + faibles.slice(0, 3).map(function (x) { return lien(x.f) + ' (' + pct(x.taux) + ')'; }).join(' · ') + '</p>' : '') +
        (nonLues.length ? '<p class="pret-liste"><span>Pas encore lues</span>' + nonLues.slice(0, 4).map(lien).join(' · ') + (nonLues.length > 4 ? ' · +' + (nonLues.length - 4) : '') + '</p>' : '') +
        '<p class="pret-actions"><a href="#/' + m.id + '/examen">Examen blanc</a>' +
          sujets.map(function (c) { return '<a href="#/cas/' + c.id + '">' + esc(c.sujet) + '</a>'; }).join('') +
          '<a href="#/' + m.id + '/entrainement">S’entraîner</a></p>' +
      '</article>' };
    }).filter(Boolean).sort(function (a, b) {
      // épreuves à venir d'abord (la plus proche en tête), puis sans date, puis passées
      function rang(x) { return x.j === null ? 1e4 : x.j < 0 ? 2e4 - x.j : x.j; }
      return rang(a) - rang(b);
    });
    app.innerHTML = fil('Suis-je prêt ?') +
      '<section class="express-tete"><div class="defi-eclair">' + Icone('cible') + '</div><h1>Suis-je prêt ?</h1>' +
      '<p>Une carte par épreuve, la plus proche en premier : jours restants, niveau de préparation, points faibles et fiches pas encore lues.</p></section>' +
      '<div class="prets">' + cartes.map(function (c) { return c.html; }).join('') + '</div>' +
      '<p class="astuce">Préparation = moitié réussite aux QCM, un quart fiches lues, un quart fiches testées. Les dates se règlent dans <a href="#/planning">Mon planning</a> ; le détail fiche par fiche est dans <a href="#/bilan">Mes points faibles</a>.</p>';
  }

  Activites.ajouterPageGlobale('pret', pagePret);
  Activites.ajouterPageGlobale('planning', pagePlanning);
  Activites.ajouterPageGlobale('cartes', function (app) { Activites.pageCartes(app, Activites.TOUT); });
  Activites.ajouterPageGlobale('lexique', pageLexique);
  Activites.ajouterPageGlobale('carnet', pageCarnet);

  return { decorerFiche: decorerFiche, decorerAccueil: decorerAccueil, prochaine: prochaine, planning: planning, entreesLexique: entreesLexique };
})();

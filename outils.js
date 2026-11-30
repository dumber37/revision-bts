// Outils : mes points faibles, exercices de calcul à l'infini, transfert de progression, simulateur d'oral.
var Outils = (function () {
  'use strict';

  var esc = Jeu.esc;
  function fichesDe(id) { return R.fiches.filter(function (f) { return f.matiere === id; }); }
  function fil(txt) { return '<nav class="fil"><a href="#/">Matières</a> › ' + esc(txt) + '</nav>'; }

  // ---------- Mes points faibles ----------

  function pageBilan(app) {
    document.title = 'Mes points faibles · Révisions BTS MCO';
    var E = Jeu.etat(), pf = E.parFiche || {};
    var lignes = R.fiches.map(function (f) {
      var t = pf[f.id] || [0, 0], best = E.best['fiche:' + f.id];
      return { f: f, b: t[0], n: t[1], taux: t[1] ? t[0] / t[1] : null, lue: !!E.lues[f.id], best: best };
    });
    var testees = lignes.filter(function (l) { return l.n >= 3; });
    var prio = testees.slice().sort(function (a, b) { return a.taux - b.taux; }).filter(function (l) { return l.taux < 0.8; }).slice(0, 3);
    var jamais = lignes.filter(function (l) { return !l.n; });
    var totB = lignes.reduce(function (s, l) { return s + l.b; }, 0), totN = lignes.reduce(function (s, l) { return s + l.n; }, 0);

    function couleur(l) { return l.taux === null ? 'gris' : l.taux >= 0.8 ? 'vert' : l.taux >= 0.6 ? 'orange' : 'rouge'; }
    function ligne(l) {
      var pct = l.taux === null ? 0 : Math.round(l.taux * 100);
      return '<a class="pf-ligne ' + couleur(l) + '" href="#/' + l.f.matiere + '/' + l.f.id + '">' +
        '<span class="pf-titre">' + esc(l.f.titre) + (l.lue ? ' <small>✓ lue</small>' : '') + '</span>' +
        '<span class="pf-barre"><i style="width:' + pct + '%"></i></span>' +
        '<span class="pf-taux">' + (l.taux === null ? (l.n ? l.b + '/' + l.n : '—') : pct + ' %') + '</span></a>';
    }

    app.innerHTML = fil('Mes points faibles') +
      '<section class="defi defi-accueil"><div class="defi-eclair">' + Icone('cible') + '</div><h1>Mes points faibles</h1>' +
        '<p>Ton taux de bonnes réponses par chapitre, sur tous les QCM, défis et révisions.</p>' +
        (totN ? '<p class="pf-global">Réussite globale : <b>' + Math.round(totB / totN * 100) + ' %</b> sur ' + totN + ' réponses</p>' : '') +
      '</section>' +
      (prio.length ? '<h2 class="titre-section">À travailler en priorité</h2><div class="pf-prio">' + prio.map(function (l) {
        var m = Activites.matiere(l.f.matiere);
        return '<div class="pf-carte" style="--c:' + m.couleur + '"><span class="defi-tag">' + esc(m.nom) + '</span><b>' + esc(l.f.titre) + '</b>' +
          '<span class="pf-carte-taux">' + Math.round(l.taux * 100) + ' % de réussite (' + l.b + '/' + l.n + ')</span>' +
          '<span class="pf-actions"><a href="#/' + l.f.matiere + '/' + l.f.id + '">' + Icone('livre') + ' Relire la fiche</a><a href="#/' + l.f.matiere + '/cartes">' + Icone('cartes') + ' Cartes mémo</a><a href="#/revoir">' + Icone('repeter') + ' Mes erreurs</a></span></div>';
      }).join('') + '</div>' : (totN ? '<p class="vide">Aucun chapitre sous 80 % (avec au moins 3 réponses).</p>' : '<p class="vide">Fais quelques QCM ou un Défi éclair : ton bilan apparaîtra ici.</p>')) +
      R.matieres.filter(function (m) { return fichesDe(m.id).length; }).map(function (m) {
        return '<h2 class="titre-section titre-matiere" style="--c:' + m.couleur + '">' + esc(m.nom) + '</h2><div class="pf-liste">' +
          lignes.filter(function (l) { return l.f.matiere === m.id; }).map(ligne).join('') + '</div>';
      }).join('') +
      (jamais.length && totN ? '<p class="astuce">Pas encore testé : ' + jamais.map(function (l) { return esc(l.f.titre); }).join(', ') + '.</p>' : '') +
      '<p class="pf-legende"><span class="vert">● 80 % et +</span><span class="orange">● 60 à 79 %</span><span class="rouge">● moins de 60 %</span></p>';
  }

  // ---------- Exercices de calcul à l'infini (fil rouge Sport'Tours) ----------

  function alea(a, b, pas) { pas = pas || 1; return Math.round((a + Math.random() * (b - a)) / pas) * pas; }
  function choisir(t) { return t[Math.floor(Math.random() * t.length)]; }
  function arr(n, d) { var p = Math.pow(10, d == null ? 2 : d); return Math.round(n * p) / p; }
  function fr(n, d) { return Number(n).toLocaleString('fr-FR', { minimumFractionDigits: d == null ? 2 : d, maximumFractionDigits: d == null ? 2 : d }); }
  var PRODUITS = ['gourdes', 'ballons de foot', 'raquettes de padel', 'chaussures de running', 'sacs de sport', 'maillots de basket', 'tapis de yoga', 'casques de vélo'];
  var NOMS_F = ['Sportex', 'Ballon+', 'Kipa', 'Atlas Sport', 'Rebond', 'NordFit', 'Velox'];

  var EXOS = {
    variation: { titre: 'Pourcentage de variation', gen: function () {
      var a = alea(30000, 80000, 500), v = choisir([-15, -12, -8, -5, 4, 6, 10, 12, 18, 25]), b = Math.round(a * (1 + v / 100));
      var p = (b - a) / a * 100;
      return { situation: 'Léa compare deux mois. Le CA de Sport’Tours passe de <b>' + fr(a, 0) + ' €</b> à <b>' + fr(b, 0) + ' €</b>. Quelle est l’évolution en % ?',
        champs: [['Variation (%)', p, '%']],
        correction: '(' + fr(b, 0) + ' − ' + fr(a, 0) + ') ÷ ' + fr(a, 0) + ' × 100 = <b>' + fr(p) + ' %</b>' + (p < 0 ? ' : c’est une baisse.' : ' : c’est une hausse.') };
    } },
    elasticite: { titre: 'Élasticité-prix', gen: function () {
      var prod = choisir(PRODUITS), p0 = alea(8, 60, 0.5), vp = choisir([-20, -15, -10, -5, 5, 10, 15, 20]), p1 = arr(p0 * (1 + vp / 100));
      var d0 = alea(400, 3000, 50), cible = choisir([0.4, 0.6, 0.8, 1.5, 2, 2.5, 3]), d1 = Math.round(d0 * (1 - Math.sign(vp) * cible * Math.abs(vp) / 100));
      var xp = (p1 - p0) / p0 * 100, xd = (d1 - d0) / d0 * 100, e = Math.abs(xd / xp);
      var nature = Math.abs(e - 1) < 0.05 ? 'unitaire' : e > 1 ? 'très élastique' : 'peu élastique';
      return { situation: 'Léa fait passer le prix des ' + prod + ' de <b>' + fr(p0) + ' €</b> à <b>' + fr(p1) + ' €</b>. Sur le trimestre, les ventes passent de <b>' + fr(d0, 0) + '</b> à <b>' + fr(d1, 0) + '</b>.',
        champs: [['% variation du prix', xp, '%'], ['% variation de la demande', xd, '%'], ['Élasticité E (valeur absolue)', e, '']],
        choix: ['La demande est…', nature, ['très élastique', 'peu élastique', 'unitaire']],
        correction: '% prix = (' + fr(p1) + ' − ' + fr(p0) + ') ÷ ' + fr(p0) + ' × 100 = <b>' + fr(xp) + ' %</b><br>' +
          '% demande = (' + fr(d1, 0) + ' − ' + fr(d0, 0) + ') ÷ ' + fr(d0, 0) + ' × 100 = <b>' + fr(xd) + ' %</b><br>' +
          'E = |' + fr(xd) + ' ÷ ' + fr(xp) + '| = <b>' + fr(e) + '</b> → demande <b>' + nature + '</b>.' };
    } },
    paie: { titre: 'Paie : brut, net, coût employeur', gen: function () {
      var taux = alea(12, 16, 0.5), h = alea(36, 47), ca = alea(1000, 5000, 250), com = choisir([1, 1.5, 2, 2.5, 3]);
      var n = Math.min(h, 35), h25 = Math.max(0, Math.min(h, 43) - 35), h50 = Math.max(0, h - 43);
      var brut = n * taux + h25 * taux * 1.25 + h50 * taux * 1.5 + ca * com / 100, net = brut * 0.78, cout = brut * 1.42;
      return { situation: 'Semaine chargée pour Hugo : <b>' + h + ' h</b> à <b>' + fr(taux) + ' €</b> brut de l’heure, <b>' + fr(ca, 0) + ' €</b> de ventes avec <b>' + fr(com, 1) + ' %</b> de commission. Cotisations : 22 % salariales, 42 % patronales.',
        champs: [['Salaire brut (€)', brut, '€'], ['Salaire net (€)', net, '€'], ['Coût employeur (€)', cout, '€']],
        correction: '35 h × ' + fr(taux) + ' = ' + fr(n * taux) + ' €' +
          (h25 ? '<br>' + h25 + ' h × ' + fr(taux) + ' × 1,25 = ' + fr(h25 * taux * 1.25) + ' €' : '') +
          (h50 ? '<br>' + h50 + ' h × ' + fr(taux) + ' × 1,5 = ' + fr(h50 * taux * 1.5) + ' €' : '') +
          '<br>Commission : ' + fr(ca, 0) + ' × ' + fr(com, 1) + ' % = ' + fr(ca * com / 100) + ' €' +
          '<br><b>Brut = ' + fr(brut) + ' €</b><br>Net = brut × (1 − 22 %) = <b>' + fr(net) + ' €</b><br>Coût employeur = brut × (1 + 42 %) = <b>' + fr(cout) + ' €</b>' };
    } },
    horaire: { titre: 'Taux horaire et heures sup', gen: function () {
      var s = alea(1800, 2600, 10), th = s / 151.67;
      return { situation: 'Un nouveau vendeur est embauché à <b>' + fr(s, 0) + ' €</b> brut par mois pour 35 h par semaine. Quel est son taux horaire, et combien rapporte une heure sup à +25 % ?',
        champs: [['Taux horaire (€)', th, '€'], ['Heure sup à +25 % (€)', th * 1.25, '€']],
        correction: 'Taux horaire = ' + fr(s, 0) + ' ÷ 151,67 = <b>' + fr(th) + ' €</b><br>Heure sup = ' + fr(th) + ' × 1,25 = <b>' + fr(th * 1.25) + ' €</b>' };
    } },
    marge: { titre: 'Marge, taux et coefficient', gen: function () {
      var prod = choisir(PRODUITS), pa = alea(10, 120), k = choisir([1.4, 1.5, 1.6, 1.75, 1.8, 2, 2.2]), pv = arr(pa * k), tva = 20; // articles de sport : taux normal
      var m = pv - pa, ttc = pv * (1 + tva / 100);
      return { situation: 'Léa achète des ' + prod + ' <b>' + fr(pa) + ' € HT</b> pièce et les revend <b>' + fr(pv) + ' € HT</b> (TVA ' + fr(tva, tva % 1 ? 1 : 0) + ' %).',
        champs: [['Marge (€)', m, '€'], ['Taux de marge (%)', m / pa * 100, '%'], ['Taux de marque (%)', m / pv * 100, '%'], ['Coefficient multiplicateur', ttc / pa, '']],
        correction: 'Marge = ' + fr(pv) + ' − ' + fr(pa) + ' = <b>' + fr(m) + ' €</b><br>Taux de marge = ' + fr(m) + ' ÷ ' + fr(pa) + ' × 100 = <b>' + fr(m / pa * 100) + ' %</b><br>' +
          'Taux de marque = ' + fr(m) + ' ÷ ' + fr(pv) + ' × 100 = <b>' + fr(m / pv * 100) + ' %</b><br>PV TTC = ' + fr(pv) + ' × ' + fr(1 + tva / 100, 3) + ' = ' + fr(ttc) + ' € ; coefficient = ' + fr(ttc) + ' ÷ ' + fr(pa) + ' = <b>' + fr(ttc / pa) + '</b>' };
    } },
    scoring: { titre: 'Scoring fournisseurs', gen: function () {
      var crit = ['Qualité', 'Prix', 'Délais'], coefs = Jeu.melanger([3, 2, 1]), noms = Jeu.melanger(NOMS_F).slice(0, 3), notes, tot, max;
      for (var essai = 0; essai < 50; essai++) {
        notes = noms.map(function () { return crit.map(function () { return alea(1, 5); }); });
        tot = notes.map(function (n) { return n.reduce(function (s, v, i) { return s + v * coefs[i]; }, 0); });
        max = Math.max.apply(null, tot);
        if (tot.filter(function (t) { return t === max; }).length === 1) break;
      }
      var gagnant = noms[tot.indexOf(max)];
      return { situation: 'Léa choisit un fournisseur de ballons. Coefficients : ' + crit.map(function (c, i) { return c + ' ×' + coefs[i]; }).join(', ') + '.' +
          '<div class="table-wrap"><table class="calc-table"><tr><th>Fournisseur</th>' + crit.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr>' +
          noms.map(function (n, j) { return '<tr><td>' + n + '</td>' + notes[j].map(function (v) { return '<td>' + v + '/5</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>',
        champs: noms.map(function (n, j) { return ['Note pondérée de ' + n, tot[j], '']; }),
        choix: ['Fournisseur retenu', gagnant, noms],
        correction: noms.map(function (n, j) { return n + ' : ' + notes[j].map(function (v, i) { return v + ' × ' + coefs[i]; }).join(' + ') + ' = <b>' + tot[j] + '</b>'; }).join('<br>') + '<br>On retient <b>' + gagnant + '</b>.' };
    } },
    prixvente: { titre: 'Prix de vente et taux de marque', gen: function () {
      var prod = choisir(PRODUITS), pa = alea(12, 90), t = choisir([25, 30, 35, 36, 40, 45, 50]);
      var pv = pa / (1 - t / 100), faux = pa * (1 + t / 100);
      return { situation: 'Léa référence des ' + prod + ' achetés <b>' + fr(pa, 0) + ' € HT</b>. La directrice veut un <b>taux de marque de ' + t + ' %</b>. Quel prix de vente HT fixer ? Et quel prix fixerait un vendeur qui confond avec le taux de marge ?',
        champs: [['Prix de vente HT (taux de marque)', pv, '€'], ['Prix HT si on confond (taux de marge)', faux, '€'], ['Perte par article', pv - faux, '€']],
        correction: 'Le coût d’achat représente ' + (100 - t) + ' % du prix de vente : PV = ' + fr(pa, 0) + ' ÷ ' + fr(1 - t / 100) + ' = <b>' + fr(pv) + ' €</b><br>' +
          'Avec un taux de marge : ' + fr(pa, 0) + ' × ' + fr(1 + t / 100) + ' = <b>' + fr(faux) + ' €</b><br>Perte par article : ' + fr(pv) + ' − ' + fr(faux) + ' = <b>' + fr(pv - faux) + ' €</b>' };
    } },
    remises: { titre: 'Remises successives', gen: function () {
      var brut = alea(400, 5000, 50), r1 = choisir([5, 8, 10, 12, 15, 20]), r2 = choisir([2, 3, 5, 8, 10]);
      var net1 = brut * (1 - r1 / 100), net = net1 * (1 - r2 / 100), g = (brut - net) / brut * 100;
      return { situation: 'Un fournisseur accorde à Sport’Tours deux remises successives sur une commande de <b>' + fr(brut, 0) + ' € HT</b> : <b>' + r1 + ' %</b>, puis <b>' + r2 + ' %</b>.',
        champs: [['Net à payer HT (€)', net, '€'], ['Taux de remise global (%)', g, '%']],
        correction: 'Après la 1<sup>re</sup> remise : ' + fr(brut, 0) + ' × ' + fr(1 - r1 / 100) + ' = ' + fr(net1) + ' €<br>Après la 2<sup>e</sup> : ' + fr(net1) + ' × ' + fr(1 - r2 / 100) + ' = <b>' + fr(net) + ' €</b><br>' +
          'Remise globale : (' + fr(brut, 0) + ' − ' + fr(net) + ') ÷ ' + fr(brut, 0) + ' × 100 = <b>' + fr(g) + ' %</b>, et non ' + (r1 + r2) + ' % : la 2<sup>e</sup> remise porte sur un montant déjà réduit.' };
    } },
    wilson: { titre: 'Modèle de Wilson', gen: function () {
      // On tire N, PU, T et P, puis on en déduit une consommation entière : le résultat tombe juste.
      var n, pu, t, p, c;
      for (var essai = 0; essai < 200; essai++) {
        n = choisir([4, 5, 6, 8, 10, 12, 15, 20, 24]); pu = choisir([4, 5, 6, 8, 10, 12, 15, 20]); t = choisir([10, 15, 20, 25]); p = choisir([10, 12, 15, 18, 20, 25, 30, 40]);
        c = n * n * 2 * p * 100 / (pu * t); // calcul en entiers : pas d'erreur d'arrondi
        if (Math.abs(c - Math.round(c)) < 1e-9 && c >= 600 && c <= 40000 && Math.abs(c / n - Math.round(c / n)) < 1e-9) break;
      }
      c = Math.round(c);
      var prod = choisir(PRODUITS), q = c / n, pos = q / 2 * pu * t / 100, pas = n * p;
      return { situation: 'Sport’Tours vend <b>' + fr(c, 0) + ' ' + prod + '</b> par an, à un rythme régulier. Coût d’achat : <b>' + fr(pu, 0) + ' € HT</b>. Coût de passation : <b>' + fr(p, 0) + ' €</b> par commande. Taux de possession : <b>' + t + ' %</b>.',
        champs: [['Nombre optimal de commandes N', n, ''], ['Quantité par commande Q', q, ''], ['Coût total de gestion (€)', pos + pas, '€']],
        correction: 'C × PU × T = ' + fr(c, 0) + ' × ' + fr(pu, 0) + ' × ' + fr(t / 100) + ' = ' + fr(c * pu * t / 100) + '<br>2 × P = ' + fr(2 * p, 0) + '<br>' +
          'N = √(' + fr(c * pu * t / 100) + ' ÷ ' + fr(2 * p, 0) + ') = √' + fr(n * n, 0) + ' = <b>' + n + ' commandes</b><br>Q = ' + fr(c, 0) + ' ÷ ' + n + ' = <b>' + fr(q, 0) + '</b><br>' +
          'Possession = (' + fr(q, 0) + ' ÷ 2) × ' + fr(pu, 0) + ' × ' + fr(t / 100) + ' = ' + fr(pos) + ' € ; passation = ' + n + ' × ' + fr(p, 0) + ' = ' + fr(pas) + ' €<br>Coût total = <b>' + fr(pos + pas) + ' €</b> (les deux coûts sont égaux à l’optimum).' };
    } },
    alerte: { titre: 'Stock minimum, de sécurité, d’alerte', gen: function () {
      var prod = choisir(PRODUITS), j = alea(5, 60), c = j * 360, dl = alea(3, 15), ds = alea(2, 7);
      return { situation: 'Sport’Tours vend <b>' + fr(c, 0) + ' ' + prod + '</b> par an (année de 360 jours). Le fournisseur livre en <b>' + dl + ' jours</b>. Léa veut <b>' + ds + ' jours</b> de stock de sécurité.',
        champs: [['Ventes par jour', j, ''], ['Stock minimum', j * dl, ''], ['Stock de sécurité', j * ds, ''], ['Stock d’alerte', j * (dl + ds), '']],
        correction: 'Ventes par jour = ' + fr(c, 0) + ' ÷ 360 = <b>' + j + '</b><br>Stock minimum = ' + j + ' × ' + dl + ' = <b>' + j * dl + '</b><br>Stock de sécurité = ' + j + ' × ' + ds + ' = <b>' + j * ds + '</b><br>' +
          'Stock d’alerte = ' + j * dl + ' + ' + j * ds + ' = <b>' + j * (dl + ds) + '</b> : on commande dès que le stock descend à ce niveau.' };
    } },
    cmp: { titre: 'Fiche de stock et CMP', gen: function () {
      // CMP de fin de période, choisi pour tomber juste au centime (comme dans les sujets).
      var q0, p0, q1, p1, q2, p2, s1, s2, val, qt, cmp;
      var t = tirageStock(); q0 = t.q0; q1 = t.q1; q2 = t.q2; qt = t.qt; s1 = t.s1; s2 = t.s2;
      p0 = t.c0 / 100; p1 = t.c1 / 100; p2 = t.c2 / 100; val = (q0 * t.c0 + q1 * t.c1 + q2 * t.c2) / 100; cmp = t.cmpC / 100;
      var sorties = s1 + s2, final = qt - sorties;
      return { situation: 'Mouvements d’un mois pour une référence de Sport’Tours (CMP calculé en fin de période) :' +
          '<div class="table-wrap"><table class="calc-table"><tr><th>Mouvement</th><th>Quantité</th><th>Coût unitaire</th></tr>' +
          '<tr><td>Stock initial</td><td>' + q0 + '</td><td>' + fr(p0) + ' €</td></tr><tr><td>Entrée</td><td>' + q1 + '</td><td>' + fr(p1) + ' €</td></tr>' +
          '<tr><td>Sortie</td><td>' + s1 + '</td><td></td></tr><tr><td>Entrée</td><td>' + q2 + '</td><td>' + fr(p2) + ' €</td></tr><tr><td>Sortie</td><td>' + s2 + '</td><td></td></tr></table></div>',
        champs: [['CMP (€)', cmp, '€'], ['Valeur des sorties (€)', sorties * cmp, '€'], ['Valeur du stock final (€)', final * cmp, '€']],
        correction: 'Valeur des entrées et du stock initial : ' + fr(q0 * p0) + ' + ' + fr(q1 * p1) + ' + ' + fr(q2 * p2) + ' = ' + fr(val) + ' € pour ' + qt + ' unités<br>' +
          'CMP = ' + fr(val) + ' ÷ ' + qt + ' = <b>' + fr(cmp) + ' €</b><br>Sorties : (' + s1 + ' + ' + s2 + ') × ' + fr(cmp) + ' = <b>' + fr(sorties * cmp) + ' €</b><br>' +
          'Stock final : ' + qt + ' − ' + sorties + ' = ' + final + ' unités × ' + fr(cmp) + ' = <b>' + fr(final * cmp) + ' €</b><br>Contrôle : ' + fr(sorties * cmp) + ' + ' + fr(final * cmp) + ' = ' + fr(qt * cmp) + ' €' + (Math.abs(qt * cmp - val) > 0.005 ? ' (petit écart dû à l’arrondi du CMP)' : ', soit la valeur totale') + '.' };
    } },
    rotation: { titre: 'Stock moyen, rotation, durée', gen: function () {
      var prod = choisir(PRODUITS), si = alea(40, 400, 10), sf = alea(40, 400, 10), sm = (si + sf) / 2, r = choisir([6, 8, 9, 10, 12, 15, 18, 20, 24]), v = sm * r;
      return { situation: 'Les ' + prod + ' de Sport’Tours sur l’année (360 jours) : stock au 1<sup>er</sup> janvier <b>' + si + '</b>, stock au 31 décembre <b>' + sf + '</b>, quantité vendue <b>' + fr(v, 0) + '</b>.',
        champs: [['Stock moyen', sm, ''], ['Ratio de rotation', r, ''], ['Durée moyenne de stockage (jours)', 360 / r, 'j']],
        correction: 'Stock moyen = (' + si + ' + ' + sf + ') ÷ 2 = <b>' + fr(sm, sm % 1 ? 1 : 0) + '</b><br>Rotation = ' + fr(v, 0) + ' ÷ ' + fr(sm, sm % 1 ? 1 : 0) + ' = <b>' + r + '</b><br>' +
          'Durée = 360 ÷ ' + r + ' = <b>' + fr(360 / r, 1) + ' jours</b> : un article reste en moyenne ' + fr(360 / r, 0) + ' jours en stock.' };
    } },
    demarque: { titre: 'Inventaire : démarque ou surmarque', gen: function () {
      var prod = choisir(PRODUITS), th = alea(20, 300), e = choisir([-6, -5, -4, -3, -2, 2, 3, 4]), reel = th + e, pa = alea(8, 90);
      var nature = e < 0 ? 'démarque' : 'surmarque';
      return { situation: 'Inventaire des ' + prod + ' : le logiciel annonce <b>' + th + '</b> articles, le comptage en trouve <b>' + reel + '</b>. Coût d’achat : <b>' + fr(pa, 0) + ' € HT</b>.',
        champs: [['Écart en quantité (réel − théorique)', e, ''], ['Valeur de l’écart (€, sans signe)', Math.abs(e) * pa, '€']],
        choix: ['Cet écart est…', nature, ['démarque', 'surmarque']],
        correction: 'Écart = ' + reel + ' − ' + th + ' = <b>' + e + '</b> : le stock réel est ' + (e < 0 ? 'inférieur' : 'supérieur') + ' au théorique, c’est une <b>' + nature + '</b>.<br>' +
          'Valeur = ' + Math.abs(e) + ' × ' + fr(pa, 0) + ' = <b>' + fr(Math.abs(e) * pa) + ' €</b>. Le logiciel est corrigé à ' + reel + '.' };
    } },
    transformation: { titre: 'Évaluer une action commerciale', gen: function () {
      var v = alea(400, 2500, 10), t = choisir([15, 18, 20, 22, 24, 25, 28, 30]), tk = Math.round(v * t / 100), pm = alea(35, 90), ca = tk * pm;
      var cout = alea(500, 2500, 100), tm = choisir([30, 35, 40, 45]), ca0 = Math.round(ca * choisir([.6, .7, .75, .8]) / 10) * 10, res = (ca - ca0) * tm / 100 - cout;
      return { situation: 'Pendant une animation, Sport’Tours compte <b>' + fr(v, 0) + ' visiteurs</b>, <b>' + fr(tk, 0) + ' tickets</b> et <b>' + fr(ca, 0) + ' € HT</b> de CA. La même semaine l’an dernier, le CA était de <b>' + fr(ca0, 0) + ' €</b>. Taux de marque : <b>' + tm + ' %</b>. Coût de l’animation : <b>' + fr(cout, 0) + ' €</b>.',
        champs: [['Taux de transformation (%)', tk / v * 100, '%'], ['Panier moyen (€)', pm, '€'], ['Résultat de l’opération (€)', res, '€']],
        correction: 'Taux de transformation = ' + fr(tk, 0) + ' ÷ ' + fr(v, 0) + ' × 100 = <b>' + fr(tk / v * 100) + ' %</b><br>Panier moyen = ' + fr(ca, 0) + ' ÷ ' + fr(tk, 0) + ' = <b>' + fr(pm) + ' €</b><br>' +
          'Marge supplémentaire = (' + fr(ca, 0) + ' − ' + fr(ca0, 0) + ') × ' + tm + ' % = ' + fr((ca - ca0) * tm / 100) + ' €<br>Résultat = ' + fr((ca - ca0) * tm / 100) + ' − ' + fr(cout, 0) + ' = <b>' + fr(res) + ' €</b> : ' + (res >= 0 ? 'l’opération est rentable.' : 'l’opération n’est pas rentable.') };
    } },
    cadencier: { titre: 'Cadencier à remplir', tableau: true, gen: function () {
      var prod = choisir(['coffrets cadeaux', 'luges', 'bonnets', 'gourdes', 'ballons de foot', 'gants de ski']);
      var A = [0, 0, 0, 0].map(function () { return alea(10, 80, 5); }), secu = alea(3, 10), lot = choisir([6, 10, 12, 20, 24]), si0 = alea(0, 30);
      var depart = new Date(2026, choisir([9, 10, 11]), alea(1, 25)), delai = choisir([1, 2]);
      function date(sem) { var d = new Date(depart); d.setDate(d.getDate() + 7 * sem); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2); }
      var calendaire = Math.random() < 0.4, champs = [], lignes, i, si = si0, B = [], SI = [], L = [], SF = [];
      function c(lib, v, u) { champs.push([lib, v, u || '']); return { i: champs.length - 1 }; }
      for (i = 0; i < 4; i++) {
        SI[i] = si;
        if (calendaire) { B[i] = i % 2 === 0 ? A[i] + A[i + 1] + secu : null; L[i] = i % 2 === 0 ? (si < B[i] ? Math.ceil((B[i] - si) / lot) * lot : 0) : 0; }
        else { B[i] = A[i] + secu; L[i] = si < B[i] ? Math.ceil((B[i] - si) / lot) * lot : 0; }
        SF[i] = si + L[i] - A[i]; si = SF[i];
      }
      var S = [0, 1, 2, 3];
      lignes = [
        ['Ventes prévues'].concat(A),
        ['Besoin'].concat(S.map(function (i) { return B[i] === null ? '—' : c('Besoin S' + (i + 1), B[i]); })),
        ['Stock initial'].concat(S.map(function (i) { return i === 0 ? si0 : c('Stock initial S' + (i + 1), SI[i]); })),
        ['Quantité livrée'].concat(S.map(function (i) { return calendaire && i % 2 ? 0 : c('Quantité livrée S' + (i + 1), L[i]); })),
        ['Stock final'].concat(S.map(function (i) { return c('Stock final S' + (i + 1), SF[i]); }))
      ];
      if (!calendaire) lignes.push(['Commande le'].concat(S.map(function (i) { return c('Date de commande S' + (i + 1), L[i] ? date(i - delai) : '—', 'date'); })));
      var tetes = [''].concat(S.map(function (i) { return 'S' + (i + 1) + ' (' + date(i) + ')'; }));
      var detail = S.filter(function (i) { return B[i] !== null; }).map(function (i) {
        var manque = B[i] - SI[i];
        return 'S' + (i + 1) + ' : besoin ' + (calendaire ? A[i] + ' + ' + A[i + 1] + ' + ' + secu : A[i] + ' + ' + secu) + ' = ' + B[i] + ', stock initial ' + SI[i] +
          (manque > 0 ? ', manque ' + manque + ' → ' + Math.ceil(manque / lot) + ' lot' + (Math.ceil(manque / lot) > 1 ? 's' : '') + ' de ' + lot + ' = <b>' + L[i] + '</b>' : ' : stock suffisant, <b>pas de livraison</b>') +
          ' ; stock final ' + SI[i] + ' + ' + L[i] + ' − ' + A[i] + ' = <b>' + SF[i] + '</b>' + (calendaire ? ', puis S' + (i + 2) + ' : ' + SF[i] + ' − ' + A[i + 1] + ' = <b>' + SF[i + 1] + '</b>' : '') + '.';
      });
      return { situation: 'Sport’Tours prépare les ' + prod + '. Stock au début de S1 : <b>' + si0 + '</b>. Stock de sécurité : <b>' + secu + '</b>. Livraison par lots de <b>' + lot + '</b>. ' +
          (calendaire ? 'Le fournisseur <b>impose ses dates</b> : livraison en début de S1 et de S3 seulement (chaque livraison couvre les ventes jusqu’à la suivante).'
            : 'Le magasin choisit ses dates : délai de livraison de <b>' + (delai === 1 ? 'une semaine' : 'deux semaines') + '</b>. Écris les dates au format jj/mm, et « — » s’il n’y a pas de commande.'),
        tetes: tetes, lignes: lignes, champs: champs,
        correction: tableauHTML(tetes, lignes, champs) + detail.join('<br>') +
          '<br>Rappels : stock final = stock initial + livraison − <b>ventes</b> (pas le besoin) ; toujours arrondir au lot <b>supérieur</b>' + (calendaire ? '.' : ' ; date de commande = date de livraison − délai.') };
    } },
    fichestock: { titre: 'Fiche de stock à remplir', tableau: true, gen: function () {
      var t = tirageStock(), mois = alea(1, 12), mm = ('0' + mois).slice(-2), champs = [];
      function c(lib, v, u) { champs.push([lib, v, u || '']); return { i: champs.length - 1 }; }
      var cmp = t.cmpC / 100, st1 = t.q0 + t.q1, st2 = st1 - t.s1, st3 = st2 + t.q2, st4 = st3 - t.s2, ent = t.q1 + t.q2, sor = t.s1 + t.s2;
      var v0 = t.q0 * t.c0 / 100, v1 = t.q1 * t.c1 / 100, v2 = t.q2 * t.c2 / 100, tot = v0 + v1 + v2;
      var tetes = ['Date', 'Libellé', 'Entrée', 'PU (€)', 'Valeur (€)', 'Sortie', 'Valeur (€)', 'Stock'];
      var lignes = [
        ['01/' + mm, 'Stock initial', t.q0, fr(t.c0 / 100), c('Valeur du stock initial', v0, '€'), '', '', t.q0],
        ['05/' + mm, 'BE n° ' + alea(10, 60), t.q1, fr(t.c1 / 100), c('Valeur de la 1re entrée', v1, '€'), '', '', c('Stock après la 1re entrée', st1)],
        ['12/' + mm, 'BS n° ' + alea(61, 99), '', '', '', t.s1, c('Valeur de la 1re sortie', t.s1 * cmp, '€'), c('Stock après la 1re sortie', st2)],
        ['18/' + mm, 'BE n° ' + alea(10, 60), t.q2, fr(t.c2 / 100), c('Valeur de la 2e entrée', v2, '€'), '', '', c('Stock après la 2e entrée', st3)],
        ['26/' + mm, 'BS n° ' + alea(61, 99), '', '', '', t.s2, c('Valeur de la 2e sortie', t.s2 * cmp, '€'), c('Stock final', st4)],
        ['28/' + mm, 'Total', c('Quantité totale (stock initial + entrées)', t.qt), c('CMP', cmp, '€'), c('Valeur totale', tot, '€'), c('Total des sorties', sor), c('Valeur totale des sorties', sor * cmp, '€'), '']
      ];
      c('Valeur du stock final', st4 * cmp, '€');
      return { situation: 'Complète la fiche de stock d’une référence de Sport’Tours. Méthode : <b>CMP de fin de période</b> (stock initial compris). Puis valorise le stock final.',
        tetes: tetes, lignes: lignes, champs: champs, apres: [champs.length - 1],
        correction: tableauHTML(tetes, lignes, champs) +
          'Valeurs des entrées : quantité × PU (' + t.q0 + ' × ' + fr(t.c0 / 100) + ' = ' + fr(v0) + ' ; ' + t.q1 + ' × ' + fr(t.c1 / 100) + ' = ' + fr(v1) + ' ; ' + t.q2 + ' × ' + fr(t.c2 / 100) + ' = ' + fr(v2) + ')<br>' +
          'CMP = ' + fr(tot) + ' ÷ ' + t.qt + ' = <b>' + fr(cmp) + ' €</b><br>Sorties : ' + sor + ' × ' + fr(cmp) + ' = <b>' + fr(sor * cmp) + ' €</b><br>' +
          'Stock final : ' + st4 + ' × ' + fr(cmp) + ' = <b>' + fr(st4 * cmp) + ' €</b><br>Contrôle : ' + fr(sor * cmp) + ' + ' + fr(st4 * cmp) + ' = ' + fr(tot) + ' €, la valeur totale.' };
    } }
  };
  // Tirage d'une fiche de stock dont le CMP tombe juste au centime, avec des prix en hausse (calcul en centimes).
  function tirageStock() {
    var q0, c0, q1, c1, q2, c2, qt, trouve = false;
    for (var essai = 0; essai < 500 && !trouve; essai++) {
      q0 = alea(50, 300, 10); c0 = alea(400, 2000, 10); q1 = alea(100, 500, 50); c1 = c0 + alea(5, 60, 5); q2 = alea(100, 400, 50); qt = q0 + q1 + q2;
      for (c2 = c1 + 5; c2 <= c1 + 80; c2++) { if ((q0 * c0 + q1 * c1 + q2 * c2) % qt === 0) { trouve = true; break; } }
    }
    if (!trouve) { q0 = 100; c0 = 1000; q1 = 200; c1 = 1030; q2 = 100; c2 = 1050; qt = 400; }
    var s1 = alea(Math.round((q0 + q1) * 0.4 / 10) * 10, q0 + q1 - 10, 10), s2 = alea(Math.round((q0 + q1 - s1 + q2) * 0.4 / 10) * 10, q0 + q1 - s1 + q2 - 20, 10);
    return { q0: q0, c0: c0, q1: q1, c1: c1, q2: q2, c2: c2, qt: qt, s1: s1, s2: s2, cmpC: (q0 * c0 + q1 * c1 + q2 * c2) / qt };
  }
  // Tableau corrigé : les cases à remplir apparaissent en gras.
  function tableauHTML(tetes, lignes, champs) {
    return '<div class="table-wrap"><table class="calc-table tableau-corrige"><tr>' + tetes.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' +
      lignes.map(function (l) { return '<tr>' + l.map(function (x) {
        if (x && typeof x === 'object') { var v = champs[x.i][1]; return '<td><b>' + (typeof v === 'string' ? v : fr(v, champs[x.i][2] === '€' ? 2 : (v % 1 ? 2 : 0))) + '</b></td>'; }
        return '<td>' + (typeof x === 'number' ? fr(x, x % 1 ? 2 : 0) : x) + '</td>';
      }).join('') + '</tr>'; }).join('') + '</table></div>';
  }
  // Regroupement des types d'exercices par matière, pour les boutons de choix.
  var GROUPES = [['Gestion', ['variation', 'remises', 'marge', 'prixvente', 'elasticite', 'scoring']], ['Stocks', ['wilson', 'alerte', 'cadencier', 'cmp', 'fichestock', 'rotation', 'demarque']],
    ['Management', ['paie', 'horaire']], ['ADOC', ['transformation']]];

  function nombre(v) { return parseFloat(String(v).replace(/\s/g, '').replace(',', '.').replace('%', '').replace('€', '')); }
  // Dates jj/mm (« 3/12 » vaut « 03/12 ») ; « — », « - », « aucune » ou « non » pour une case vide.
  function texte(v) {
    v = String(v).trim().toLowerCase();
    var d = v.match(/^(\d{1,2})\s*[\/.\-]\s*(\d{1,2})/);
    if (d) return ('0' + d[1]).slice(-2) + '/' + ('0' + d[2]).slice(-2);
    return /^(—|–|-|aucune?|non|pas de commande|0)$/.test(v) ? '—' : v;
  }
  // Tableau à remplir : chaque case attendue devient un champ, corrigé individuellement.
  function dansGrille(ex, i) { return ex.lignes.some(function (l) { return l.some(function (x) { return x && typeof x === 'object' && x.i === i; }); }); }
  function grille(ex) {
    return '<div class="table-wrap"><table class="calc-table tableau-saisie"><tr>' + ex.tetes.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr>' +
      ex.lignes.map(function (l) { return '<tr>' + l.map(function (x, j) {
        if (x && typeof x === 'object') {
          var c = ex.champs[x.i];
          return '<td><input ' + (c[2] === 'date' ? 'inputmode="text" placeholder="jj/mm"' : 'inputmode="decimal" placeholder="?"') + ' data-i="' + x.i + '" aria-label="' + esc(c[0]) + '"></td>';
        }
        var v = typeof x === 'number' ? fr(x, x % 1 ? 2 : 0) : x;
        return j === 0 ? '<th scope="row">' + v + '</th>' : '<td>' + v + '</td>';
      }).join('') + '</tr>'; }).join('') + '</table></div>';
  }
  function proche(x, v) { return isFinite(x) && Math.abs(x - v) <= Math.max(0.011, Math.abs(v) * 0.005); }

  function pageCalculs(app, type) {
    document.title = 'Calculs à l’infini · Révisions BTS MCO';
    var cles = Object.keys(EXOS), choisi = EXOS[type] ? type : null, session = (pageCalculs.session = pageCalculs.session || { ok: 0, faits: 0 });
    var k = choisi || choisir(cles), ex = EXOS[k].gen(), essais = 0, reussi = false, vu = false, compte = false;
    // Un exercice compte une seule fois dans le score de la session ; réussi seulement si la correction n'a pas été vue avant.
    function compter(ok) { if (compte) return; compte = true; session.faits++; if (ok) session.ok++;
      var sc = app.querySelector('.defi-score'); if (sc) sc.textContent = session.ok + '/' + session.faits + ' réussis'; }
    app.innerHTML = fil('Calculs à l’infini') +
      '<section class="defi calculs">' +
        '<div class="defi-haut"><span>' + Icone('calculatrice') + ' Calculs à l’infini</span><span class="defi-score">' + session.ok + '/' + session.faits + ' réussis</span></div>' +
        '<div class="calc-types"><a href="#/calculs"' + (!choisi ? ' class="actif"' : '') + '>' + Icone('des') + ' Au hasard</a></div>' +
        GROUPES.map(function (g) {
          return '<div class="calc-types"><span class="calc-groupe">' + g[0] + '</span>' + g[1].map(function (c) {
            return '<a href="#/calculs/' + c + '"' + (choisi === c ? ' class="actif" aria-current="page"' : '') + '>' + esc(EXOS[c].titre) + '</a>';
          }).join('') + '</div>';
        }).join('') +
        '<h2 class="defi-q">' + esc(EXOS[k].titre) + '</h2>' +
        '<div class="situation">' + ex.situation + '</div>' +
        '<form class="calc-form' + (ex.lignes ? ' calc-grille' : '') + '" autocomplete="off">' + (ex.lignes ? grille(ex) : '') + ex.champs.map(function (c, i) {
          if (ex.lignes && dansGrille(ex, i)) return '';
          return '<label><span>' + esc(c[0]) + '</span><span class="calc-saisie"><input inputmode="decimal" data-i="' + i + '" placeholder="?">' + (c[2] ? '<em>' + c[2] + '</em>' : '') + '</span></label>';
        }).join('') +
        (ex.choix ? '<label><span>' + esc(ex.choix[0]) + '</span><select data-choix><option value="">— choisir —</option>' + ex.choix[2].map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></label>' : '') +
        '<p class="calc-boutons"><button type="submit" class="defi-go">Vérifier</button><button type="button" class="defi-go secondaire voir">Voir la correction</button></p></form>' +
        '<div class="calc-correction" hidden><p class="qcm-expl">' + ex.correction + '</p></div>' +
        '<p class="calc-suivant" hidden><a class="defi-go" href="#/calculs' + (choisi ? '/' + choisi : '') + '" data-rejouer>Nouvel exercice ›</a></p>' +
        '<p class="astuce">Arrondis à 2 décimales. Virgule ou point, comme tu veux.</p>' +
      '</section>';
    var actif = app.querySelector('.calc-types a.actif');
    if (actif) { var rang = actif.parentNode; rang.scrollLeft = actif.offsetLeft - rang.offsetLeft - 20; } // sur mobile, le type choisi reste visible
    var form = app.querySelector('.calc-form'), corr = app.querySelector('.calc-correction'), suite = app.querySelector('.calc-suivant');
    function montrerCorrection() { if (!reussi) { vu = true; compter(false); } corr.hidden = false; suite.hidden = false; }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      essais++;
      var tout = true;
      Array.prototype.forEach.call(form.querySelectorAll('input[data-i]'), function (inp) {
        var attendu = ex.champs[+inp.dataset.i][1];
        var ok = typeof attendu === 'string' ? texte(inp.value) === texte(attendu) : proche(nombre(inp.value), attendu);
        inp.classList.toggle('ok', ok); inp.classList.toggle('ko', !ok);
        if (!ok) tout = false;
      });
      var sel = form.querySelector('[data-choix]');
      if (sel) { var okc = sel.value === ex.choix[1]; sel.classList.toggle('ok', okc); sel.classList.toggle('ko', !okc); if (!okc) tout = false; }
      if (tout && !reussi && vu) {
        reussi = true; // juste, mais après avoir vu la correction : pas de points
        Jeu.sonner('bon');
      } else if (tout && !reussi) {
        reussi = true;
        compter(true);
        Jeu.sonner('bon');
        Activites.stat('calculsOk');
        Jeu.compter('calculEx');
        Jeu.gagner(essais === 1 ? 12 : 6, essais === 1 ? 'calcul juste du premier coup' : 'calcul juste');
        if (essais === 1) Jeu.confettis();
        montrerCorrection();
      } else if (!tout) {
        Jeu.sonner('faux');
        if (essais >= 2) montrerCorrection();
      }
    });
    app.querySelector('.voir').addEventListener('click', montrerCorrection);
    Activites.relancer(app, '#/calculs' + (choisi ? '/' + choisi : ''));
  }

  // ---------- Transfert de progression (téléphone ↔ ordinateur) ----------

  var PREFIXE = 'RBTS1.';
  function exporter() {
    var json = JSON.stringify(Jeu.etat());
    return PREFIXE + btoa(unescape(encodeURIComponent(json)));
  }
  function lire(code) {
    code = String(code || '').trim();
    if (code.indexOf(PREFIXE) === 0) code = code.slice(PREFIXE.length);
    var o = JSON.parse(decodeURIComponent(escape(atob(code))));
    if (!o || typeof o !== 'object' || typeof o.xp !== 'number') throw new Error('format');
    return o;
  }
  // Lien de transfert : la progression compressée (gzip) voyage dans l'adresse, #/importer/<code>.
  // Ouvrir ce lien sur l'autre appareil propose de l'importer : aucun code à copier-coller.
  function b64url(octets) {
    var s = '';
    for (var i = 0; i < octets.length; i += 0x8000) s += String.fromCharCode.apply(null, octets.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function depuisB64url(t) {
    var s = atob(t.replace(/-/g, '+').replace(/_/g, '/')), o = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) o[i] = s.charCodeAt(i);
    return o;
  }
  function lienProgression() {
    var json = JSON.stringify(Jeu.etat()), base = location.origin + location.pathname + '#/importer/';
    if (typeof CompressionStream === 'undefined') return Promise.resolve(base + encodeURIComponent(exporter()));
    var flux = new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'));
    return new Response(flux).arrayBuffer().then(function (b) { return base + 'z.' + b64url(new Uint8Array(b)); });
  }
  function lireLien(code) {
    if (code.indexOf('z.') !== 0) return Promise.resolve(lire(decodeURIComponent(code)));
    var flux = new Blob([depuisB64url(code.slice(2))]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(flux).text().then(function (t) {
      var o = JSON.parse(t);
      if (!o || typeof o !== 'object' || typeof o.xp !== 'number') throw new Error('format');
      return o;
    });
  }
  function marquerSauvegarde() { var E = Jeu.etat(); E.reglages = E.reglages || {}; E.reglages.sauvegarde = Jeu.jour(); Jeu.sauver(); }

  function pageImporter(app) {
    document.title = 'Importer une progression · Révisions BTS MCO';
    var code = location.hash.split('/').slice(2).join('/');
    app.innerHTML = fil('Importer une progression') + '<section class="defi defi-accueil"><div class="defi-eclair">' + Icone('telephone') + '</div><h1>Importer une progression</h1><p class="transfert-msg">Lecture du lien…</p></section>';
    var msg = app.querySelector('.transfert-msg');
    Promise.resolve().then(function () { return lireLien(code); }).then(function (o) { // erreurs de décodage comprises
      msg.innerHTML = 'Ce lien contient une progression de <b>' + o.xp + ' XP</b> (' + Object.keys(o.badges || {}).length + ' badges). Sur cet appareil : ' + Jeu.etat().xp + ' XP.';
      msg.insertAdjacentHTML('afterend', '<p class="calc-boutons"><button type="button" class="defi-go" data-oui>Remplacer par celle du lien</button><a class="defi-go secondaire" href="#/">Annuler</a></p>');
      app.querySelector('[data-oui]').addEventListener('click', function () {
        try { localStorage.setItem('revision-bts-jeu', JSON.stringify(o)); } catch (e) { msg.textContent = 'Impossible d’enregistrer.'; return; }
        location.replace(location.pathname + '#/profil');
        location.reload();
      });
    }).catch(function () { msg.textContent = 'Ce lien est abîmé ou incomplet. Renvoie-le depuis l’autre appareil (bouton « Envoyer par lien » du profil).'; });
  }

  function transfert(cible) {
    if (!cible) return;
    var der = (Jeu.etat().reglages || {}).sauvegarde, jours = der ? Math.round((new Date(Jeu.jour() + 'T12:00') - new Date(der + 'T12:00')) / 864e5) : null;
    cible.innerHTML = '<section class="transfert"><h2 class="titre-section">Sauvegarder et changer d’appareil</h2>' +
      '<p>Ta progression est gardée dans ce navigateur. Envoie-toi le lien (par message ou par mail) : l’ouvrir sur ton autre appareil y importe tout. Garde aussi ce message comme sauvegarde.</p>' +
      '<p class="transfert-der' + (jours === null || jours > 7 ? ' alerte' : '') + '">' + (jours === null ? Icone('alerte') + ' Aucune sauvegarde pour l’instant.' : jours === 0 ? '✓ Sauvegardée aujourd’hui.' : (jours > 7 ? Icone('alerte') + ' ' : '') + 'Dernière sauvegarde il y a ' + jours + ' jour' + (jours > 1 ? 's' : '') + '.') + '</p>' +
      '<p class="calc-boutons"><button type="button" class="installer-btn" data-lien>' + Icone('lien') + ' Envoyer par lien</button><button type="button" class="installer-btn secondaire" data-copier>' + Icone('pressePapier') + ' Copier mon code</button>' +
      '<button type="button" class="installer-btn secondaire" data-qr>▦ QR code</button>' +
      '<button type="button" class="installer-btn secondaire" data-fichier>' + Icone('disquette') + ' Télécharger un fichier</button></p>' +
      '<div class="transfert-qr" hidden></div>' +
      (window.Compte && Compte.actif() ? '<p class="astuce">Plus simple : <a href="#/compte">crée un compte</a>, ta progression se synchronise toute seule sur tous tes appareils.</p>' : '') +
      '<details class="correction"><summary>Importer une progression</summary>' +
        '<textarea id="codeImport" rows="3" aria-label="Code de progression à importer" placeholder="Colle ici ton code (il commence par RBTS1.)"></textarea>' +
        '<p class="calc-boutons"><button type="button" class="installer-btn" data-importer>Importer le code</button>' +
        '<label class="installer-btn secondaire fichier">' + Icone('dossierOuvert') + ' Choisir un fichier<input type="file" accept=".json,.txt,application/json,text/plain" hidden data-fichier-import></label></p>' +
        '<p class="transfert-msg" aria-live="polite"></p></details></section>';
    var msg = cible.querySelector('.transfert-msg');
    // Le lien est préparé à l'avance : le partage doit partir directement du clic (sinon iPhone le refuse).
    var lienPret = null;
    lienProgression().then(function (u) { lienPret = u; });
    cible.querySelector('[data-lien]').addEventListener('click', function (e) {
      var b = e.target, url = lienPret;
      if (!url) return;
      var txt = 'Ma progression Révisions BTS MCO (' + Jeu.etat().xp + ' XP) : ouvre ce lien pour la récupérer.';
      function fait(t) { b.textContent = t; marquerSauvegarde(); }
      function montrer() { msg.innerHTML = 'Copie ce lien et envoie-le-toi :<br><input readonly value="' + esc(url) + '" onclick="this.select()">'; cible.querySelector('details').open = true; }
      if (navigator.share) navigator.share({ title: 'Ma progression', text: txt, url: url }).then(function () { fait('✓ Lien envoyé'); }, function (err) { if (!err || err.name !== 'AbortError') montrer(); });
      else if (navigator.clipboard) navigator.clipboard.writeText(txt + '\n' + url).then(function () { fait('✓ Lien copié : colle-le dans un message'); }, montrer);
      else montrer();
    });
    // QR code : à scanner avec l'autre appareil (bibliothèque chargée seulement au clic).
    cible.querySelector('[data-qr]').addEventListener('click', function () {
      var zone = cible.querySelector('.transfert-qr');
      zone.hidden = false; zone.textContent = 'Préparation du QR code…';
      var lib = window.qrcode ? Promise.resolve() : new Promise(function (ok, ko) {
        var s = document.createElement('script');
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
        s.onload = ok; s.onerror = ko; document.head.appendChild(s);
      });
      Promise.all([lib, lienPret ? lienPret : lienProgression()]).then(function (r) {
        var url = r[1];
        if (url.length > 2900) { zone.innerHTML = '<p class="transfert-msg">Ta progression est trop grosse pour un QR code : utilise « Envoyer par lien »' + (Compte.actif() ? ' ou <a href="#/compte">un compte</a>' : '') + '.</p>'; return; }
        var q = qrcode(0, 'L'); q.addData(url); q.make();
        zone.innerHTML = '<div class="qr-img" role="img" aria-label="QR code de ta progression">' + q.createSvgTag({ cellSize: 4, margin: 4, scalable: true }) + '</div>' +
          '<p>Scanne-le avec l’appareil photo de ton autre téléphone ou tablette, puis ouvre le lien.</p>';
        marquerSauvegarde();
      }).catch(function () { zone.innerHTML = '<p class="transfert-msg">QR code impossible hors connexion : utilise « Envoyer par lien ».</p>'; });
    });
    cible.querySelector('[data-copier]').addEventListener('click', function (e) {
      var code = exporter(), b = e.target;
      if (navigator.clipboard) navigator.clipboard.writeText(code).then(function () { b.textContent = '✓ Code copié'; marquerSauvegarde(); }, function () { b.textContent = 'Copie impossible : utilise le fichier'; });
      else b.textContent = 'Copie impossible : utilise le fichier';
    });
    cible.querySelector('[data-fichier]').addEventListener('click', function () {
      marquerSauvegarde();
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([exporter()], { type: 'text/plain' }));
      a.download = 'progression-revisions-bts-' + Jeu.jour() + '.txt';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
    function importer(code) {
      var o;
      try { o = lire(code); } catch (e) { msg.textContent = 'Ce code n’est pas valide.'; return; }
      if (!confirm('Remplacer la progression de cet appareil (' + Jeu.etat().xp + ' XP) par celle importée (' + o.xp + ' XP) ?')) return;
      try { localStorage.setItem('revision-bts-jeu', JSON.stringify(o)); } catch (e) { msg.textContent = 'Impossible d’enregistrer.'; return; }
      msg.textContent = '✓ Progression importée, rechargement…';
      setTimeout(function () { location.reload(); }, 600);
    }
    cible.querySelector('[data-importer]').addEventListener('click', function () { importer(cible.querySelector('#codeImport').value); });
    cible.querySelector('[data-fichier-import]').addEventListener('change', function (e) {
      var f = e.target.files[0];
      if (!f) return;
      var lec = new FileReader();
      lec.onload = function () { importer(lec.result); };
      lec.readAsText(f);
    });
  }
  Jeu.surProfil(function (app) {
    var d = document.createElement('div');
    var raz = app.querySelector('.profil-raz');
    if (raz) raz.parentNode.insertBefore(d, raz);
    transfert(d);
  });

  // ---------- Simulateur d'oral avec Claude ----------

  var ORAUX = {
    e41: { nom: 'E5 · Vente conseil (DRCV)', role: 'client', scenarios: [
      ['Premier semi-marathon', 'Un client de 35 ans qui se met à la course. Il prépare son premier semi-marathon dans 3 mois, a parfois mal aux genoux, et pense à un budget d’environ 100 €.'],
      ['Cadeau pour un ado', 'Une mère qui cherche un cadeau d’anniversaire pour son fils de 14 ans, fan de foot. Elle n’y connaît rien et veut rester sous 60 €.'],
      ['Vélo d’appartement', 'Un retraité de 68 ans qui veut rester en forme chez lui. Il hésite entre deux modèles et a peur de se faire mal ou de mal l’utiliser.'],
      ['Le client qui a vu moins cher', 'Un client pressé qui veut une raquette de padel. Il a vu le même modèle 15 € moins cher sur Internet et le fait savoir.'],
      ['Réclamation', 'Un client énervé qui revient avec des chaussures décollées après deux mois d’utilisation. Il veut être remboursé tout de suite.']
    ] },
    e42: { nom: 'E6 · Animation de l’offre (ADOC)', role: 'manager et jury', scenarios: [
      ['Opération rentrée', 'Je dois proposer au manager une animation commerciale pour la rentrée (objectifs, cible, actions, budget, indicateurs de suivi).'],
      ['Rayon running en perte de vitesse', 'Les ventes du rayon running baissent de 12 % sur un an. Je dois faire un diagnostic et proposer un réaménagement et une mise en avant (merchandising, PLV).'],
      ['Lancement d’une marque de distributeur', 'Le magasin lance une gamme de textile de sport à sa marque. Je dois proposer comment la mettre en valeur en magasin et sur les réseaux sociaux.']
    ] }
  };
  var NIVEAUX_ORAL = { facile: 'facile : tu es coopératif et tu révèles vite tes besoins', normal: 'normal : tu as quelques hésitations et une ou deux objections', exigeant: 'exigeant : tu es pressé, méfiant, tu fais plusieurs objections et tu ne révèles tes besoins que si on te questionne bien' };

  function promptOral(ep, sc, niv) {
    var o = ORAUX[ep], s = o.scenarios[sc];
    if (ep === 'e41') {
      return 'Simulation d’oral du BTS MCO, épreuve E5 (Développement de la relation client et vente conseil). Tu joues le CLIENT ; je suis le vendeur du magasin Sport’Tours, un magasin de sport indépendant à Tours.\n\n' +
        'Ton personnage et la situation : ' + s[1] + '\nNiveau de difficulté : ' + NIVEAUX_ORAL[niv] + '.\n\n' +
        'Règles : reste dans ton rôle ; une seule réplique courte à la fois, puis attends ma réponse ; ne m’aide pas ; fais des objections réalistes (prix, hésitation, concurrence) ; ne révèle tes besoins que si je te pose de bonnes questions.\n\n' +
        'Quand j’écris « FIN », sors du rôle et évalue-moi comme un jury : prise de contact, découverte des besoins (questions ouvertes, reformulation, mobiles SONCASE), argumentation (méthode CAP, adaptée aux besoins), traitement des objections (méthode REPO), conclusion et vente additionnelle, attitude. Donne une note sur 20, mes 3 points forts, mes 3 axes de progrès, et des exemples de phrases que j’aurais pu dire.\n\n' +
        'Commence : tu entres dans le magasin. Écris seulement ta première réplique.';
    }
    return 'Simulation d’oral du BTS MCO, épreuve E6 (Animation et dynamisation de l’offre commerciale). Tu joues le MANAGER du magasin Sport’Tours (magasin de sport indépendant à Tours), puis le jury.\n\n' +
      'Le sujet : ' + s[1] + '\nNiveau de difficulté : ' + NIVEAUX_ORAL[niv].replace('révèles vite tes besoins', 'acceptes facilement').replace('tu ne révèles tes besoins que si on te questionne bien', 'tu demandes des chiffres précis') + '.\n\n' +
      'Règles : je te présente mon projet ; pose-moi une seule question à la fois, comme un manager exigeant (diagnostic, cible, objectifs chiffrés, budget, rentabilité, indicateurs, faisabilité) ; ne fais pas le travail à ma place.\n\n' +
      'Quand j’écris « FIN », sors du rôle et évalue-moi comme un jury : qualité du diagnostic, pertinence et cohérence des propositions, chiffrage (budget, objectifs, indicateurs), argumentation, communication. Donne une note sur 20, mes 3 points forts et mes 3 axes de progrès, avec des exemples concrets.\n\n' +
      'Commence par m’accueillir et me demander de présenter mon projet.';
  }

  function pageOral(app) {
    document.title = 'Simulateur d’oral · Révisions BTS MCO';
    app.innerHTML = fil('Simulateur d’oral') +
      '<section class="defi defi-accueil oral"><div class="defi-eclair">' + Icone('micro') + '</div><h1>Simulateur d’oral</h1>' +
        '<p>Claude joue le client (E5) ou le manager (E6) au magasin Sport’Tours. Tu réponds comme le jour J. Écris <b>FIN</b> quand tu as terminé : Claude sort du rôle et te note sur 20 avec une grille d’évaluation.</p>' +
        '<div class="duel-form">' +
          '<label><span>Épreuve</span><select id="oEp">' + Object.keys(ORAUX).map(function (k) { return '<option value="' + k + '">' + esc(ORAUX[k].nom) + '</option>'; }).join('') + '</select></label>' +
          '<label><span>Situation</span><select id="oSc"></select></label>' +
          '<label><span>Difficulté</span><select id="oNiv"><option value="facile">Facile</option><option value="normal" selected>Normal</option><option value="exigeant">Exigeant</option></select></label>' +
        '</div>' +
        '<p class="oral-desc"></p>' +
        '<p class="calc-boutons"><button type="button" class="defi-go secondaire" data-hasard>' + Icone('des') + ' Situation au hasard</button><button type="button" class="defi-go" data-lancer>Lancer l’oral avec Claude ↗</button></p>' +
        '<p class="astuce">Claude s’ouvre dans un nouvel onglet. Il faut être connecté à ton compte. Si la consigne n’est pas envoyée toute seule, appuie sur Entrée.</p>' +
      '</section>' +
      '<a class="lien-profil ob-lien" href="#/oral-anglais"><span class="ico">' + Icone('micro') + '</span><span><b>Oral d’anglais (E2)</b><span>Le site pose la question en anglais, tu réponds au micro</span></span></a>' +
      '<a class="lien-profil ob-lien" href="#/oral/blanc"><span class="ico">' + Icone('chrono') + '</span><span><b>Oral blanc E6 chronométré</b><span>Sans Claude : questions du jury au hasard, chrono, enregistrement facultatif</span></span></a>' +
      '<h2 class="titre-section">Ton mémo pendant l’oral</h2><div class="oral-memo"></div>';
    var ep = app.querySelector('#oEp'), sc = app.querySelector('#oSc'), niv = app.querySelector('#oNiv');
    function remplir() {
      sc.innerHTML = ORAUX[ep.value].scenarios.map(function (s, i) { return '<option value="' + i + '">' + esc(s[0]) + '</option>'; }).join('');
      decrire();
      app.querySelector('.oral-memo').innerHTML = ep.value === 'e41'
        ? '<ol class="oral-etapes"><li><b>Prise de contact</b> : sourire, bonjour, se rendre disponible.</li><li><b>Découverte</b> : questions ouvertes, reformulation, repérer le SONCASE.</li><li><b>Argumentation</b> : CAP, 2 ou 3 arguments liés aux besoins.</li><li><b>Objections</b> : REPO, sans contredire.</li><li><b>Conclusion</b> : proposer de conclure, vente additionnelle, prise de congé.</li></ol>'
        : '<ol class="oral-etapes"><li><b>Diagnostic</b> : chiffres, constat, causes.</li><li><b>Objectifs</b> : chiffrés et datés.</li><li><b>Actions</b> : cible, offre, mise en avant, communication.</li><li><b>Budget</b> : coûts et rentabilité attendue.</li><li><b>Suivi</b> : indicateurs (CA, panier moyen, trafic, taux de transformation).</li></ol>';
    }
    function decrire() { app.querySelector('.oral-desc').innerHTML = '<b>Situation :</b> ' + esc(ORAUX[ep.value].scenarios[+sc.value][1]); }
    ep.addEventListener('change', remplir);
    sc.addEventListener('change', decrire);
    app.querySelector('[data-hasard]').addEventListener('click', function () {
      ep.value = Math.random() < 0.6 ? 'e41' : 'e42'; remplir();
      sc.value = String(Math.floor(Math.random() * ORAUX[ep.value].scenarios.length)); decrire();
    });
    app.querySelector('[data-lancer]').addEventListener('click', function () {
      var url = 'https://claude.ai/new?q=' + encodeURIComponent(promptOral(ep.value, +sc.value, niv.value));
      window.open(url, '_blank', 'noopener');
      Activites.stat('oraux');
      Jeu.compter('oral');
      Jeu.debloquer('oral');
      Jeu.gagner(20, 'oral blanc');
    });
    remplir();
  }

  // ---------- Oral blanc E6 en autonomie : chrono, questions de jury, enregistrement local ----------

  // [compétence, question, ce que le jury attend]
  var JURY_E6 = [
    ['Offre', 'Quels chiffres vous ont permis de poser votre diagnostic de départ ?', 'Des données datées : CA, évolution, panier moyen, trafic, taux de transformation, comparés à une période de référence.'],
    ['Offre', 'Comment avez-vous analysé la demande de vos clients ? Avec quelles sources ?', 'Ventes passées, tendances, enquête ou questionnaire clients, remontées des vendeurs, avis en ligne.'],
    ['Offre', 'Quels sont les points forts et les points faibles de l’offre existante ?', 'Produits qui tournent ou non, profondeur et largeur de gamme, prix face aux concurrents, ruptures.'],
    ['Offre', 'Pourquoi avoir choisi cette famille de produits plutôt qu’une autre ?', 'Un lien avec le diagnostic : saison, marge, potentiel de ventes, attente des clients.'],
    ['Offre', 'Comment votre offre se situe-t-elle face à la concurrence locale ?', 'Concurrents nommés, prix relevés, services en plus ou en moins, positionnement.'],
    ['Offre', 'Quels services associés avez-vous proposés, ou auriez-vous pu proposer ?', 'Conseil, essai, retouche, livraison, carte de fidélité, atelier : ce qui crée de la valeur pour le client.'],
    ['Espace', 'Où avez-vous implanté les produits, et pourquoi à cet endroit ?', 'Zone chaude ou froide, flux de circulation, complémentarité, visibilité depuis l’entrée.'],
    ['Espace', 'Quelle PLV avez-vous utilisée, et qu’apportait-elle ?', 'Le support (kakémono, stop-rayon, affiche, écran), le message, l’emplacement, le coût.'],
    ['Espace', 'Comment avez-vous respecté la sécurité et l’accessibilité dans votre aménagement ?', 'Allées dégagées, issues de secours, hauteur des produits, accès des personnes à mobilité réduite.'],
    ['Espace', 'Comment avez-vous organisé le travail de l’équipe pour l’opération ?', 'Qui fait quoi et quand : planning, briefing, consignes, moyens matériels.'],
    ['Performances', 'Quel était votre objectif chiffré, et comment l’avez-vous fixé ?', 'Un objectif SMART : chiffré, daté, réaliste, appuyé sur l’historique ou le diagnostic.'],
    ['Performances', 'Quel budget avez-vous engagé ? L’opération a-t-elle été rentable ?', 'Le détail des coûts, la marge supplémentaire dégagée et le résultat : marge en plus − coût de l’action.'],
    ['Performances', 'Quels leviers avez-vous utilisés pour augmenter le panier moyen ?', 'Vente additionnelle, montée en gamme, lots, offres « dès X € d’achat ».'],
    ['Performances', 'Comment avez-vous géré le stock pendant l’opération ?', 'Commandes anticipées, stock de sécurité, suivi des ventes, pas de rupture sur les produits mis en avant.'],
    ['Communication', 'Quelle cible visiez-vous, et quel message lui avez-vous adressé ?', 'Une cible précise, un message simple, un avantage client clair.'],
    ['Communication', 'Pourquoi ces supports de communication plutôt que d’autres ?', 'Adaptés à la cible et au budget : réseaux sociaux, SMS, affichage, presse locale, en magasin.'],
    ['Communication', 'Comment avez-vous relié communication en magasin et communication digitale ?', 'Le même message partout, un lien entre les deux (QR code, publication qui renvoie au magasin).'],
    ['Communication', 'Comment avez-vous mesuré l’efficacité de votre communication ?', 'Trafic, portée et interactions des publications, codes promo utilisés, question « comment nous avez-vous connus ? ».'],
    ['Communication', 'Quelles règles avez-vous respectées pour vos promotions et vos messages ?', 'Prix de référence, affichage des prix, durée de l’offre, consentement pour les SMS et les e-mails (RGPD).'],
    ['Évaluation', 'Quels indicateurs avez-vous suivis pour évaluer l’action ?', 'Quantitatifs (CA, ventes, panier, transformation, marge) et qualitatifs (avis clients, retours de l’équipe).'],
    ['Évaluation', 'Vos objectifs ont-ils été atteints ? Comment expliquez-vous les écarts ?', 'Résultat comparé à l’objectif, causes internes et externes, sans se cacher derrière la météo.'],
    ['Évaluation', 'Si c’était à refaire, que changeriez-vous ?', 'Une ou deux améliorations concrètes : c’est une preuve de recul, pas un aveu d’échec.'],
    ['Évaluation', 'Quelles actions correctives avez-vous proposées au manager ?', 'Des propositions réalistes et chiffrées, avec un délai.'],
    ['Évaluation', 'Comment avez-vous recueilli l’avis des clients après l’opération ?', 'Questionnaire court, échanges en caisse, avis en ligne, taux de retour.'],
    ['Posture', 'En quoi cette action respecte-t-elle la politique commerciale de l’enseigne ?', 'Cohérence avec le positionnement, les prix, l’image et les consignes du siège.'],
    ['Posture', 'Qu’avez-vous fait vous-même, et qu’est-ce qui a été décidé par votre tuteur ?', 'Ta part réelle dans le projet, ce que tu as proposé, ce que tu as dû faire valider.'],
    ['Posture', 'Quelles difficultés avez-vous rencontrées, et comment les avez-vous surmontées ?', 'Une difficulté réelle, la solution trouvée, ce que tu en retiens.'],
    ['Posture', 'Qu’est-ce que ce projet vous a appris pour votre futur métier ?', 'Une compétence précise du référentiel, reliée à un exemple vécu.']
  ];
  var GRILLE_E6 = ['Diagnostic appuyé sur des chiffres', 'Actions cohérentes avec le diagnostic', 'Chiffrage : objectifs, budget, rentabilité', 'Évaluation : indicateurs et écarts', 'Expression : clarté, vocabulaire professionnel', 'Réponses aux questions du jury'];
  var NIVEAUX_GRILLE = ['Insuffisant', 'Fragile', 'Satisfaisant', 'Très bien'];

  function pageOralBlanc(app) {
    document.title = 'Oral blanc E6 · Révisions BTS MCO';
    var micro = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    var voix = 'speechSynthesis' in window;
    app.innerHTML = '<nav class="fil"><a href="#/">Matières</a> › <a href="#/oral">Simulateur d’oral</a> › Oral blanc E6</nav>' +
      '<section class="defi oral-blanc">' +
        '<div class="defi-haut"><span>' + Icone('chrono') + ' Oral blanc E6 · ADOC</span><span class="ob-phase">Réglages</span></div>' +
        '<div class="ob-reglages">' +
          '<p>Tu présentes ton projet d’animation comme le jour J, puis le jury te pose des questions tirées au hasard. Le chrono tourne, tu réponds à voix haute.</p>' +
          '<div class="duel-form">' +
            '<label><span>Présentation</span><select id="obPres"><option value="5">5 min</option><option value="10" selected>10 min</option></select></label>' +
            '<label><span>Entretien</span><select id="obEnt"><option value="10">10 min</option><option value="15">15 min</option><option value="20" selected>20 min</option></select></label>' +
          '</div>' +
          '<p class="ob-options">' +
            (voix ? '<label><input type="checkbox" id="obVoix" checked> Le jury lit les questions à voix haute</label>' : '') +
            (micro ? '<label><input type="checkbox" id="obMicro"> M’enregistrer (le son reste sur cet appareil, rien n’est envoyé)</label>' : '<span class="astuce">L’enregistrement n’est pas disponible sur ce navigateur.</span>') +
          '</p>' +
          '<p class="calc-boutons"><button type="button" class="defi-go" data-go>' + Icone('lecture') + ' Commencer la présentation</button></p>' +
          '<p class="astuce">Repère habituel de l’épreuve : 30 minutes, environ 10 min de présentation puis 20 min d’échange. Vérifie le format exact (CCF ou ponctuel) avec ton professeur.</p>' +
        '</div>' +
        '<div class="ob-scene" hidden>' +
          '<div class="ob-chrono" role="timer" aria-live="off"><span class="ob-temps">10:00</span><span class="ob-barre"><i></i></span></div>' +
          '<p class="ob-rec" hidden><span class="ob-point"></span> Enregistrement en cours</p>' +
          '<div class="ob-contenu"></div>' +
          '<p class="calc-boutons ob-boutons"></p>' +
        '</div>' +
        '<div class="ob-bilan" hidden></div>' +
      '</section>';

    var $ = function (s) { return app.querySelector(s); };
    var phase = 'reglages', reste = 0, total = 0, dernier = 0, tic = null, pause = false, questions = [], qi = -1, faites = 0;
    var flux = null, enreg = null, morceaux = [], urlAudio = null;

    function mmss(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
    function afficherTemps() {
      $('.ob-temps').textContent = mmss(reste);
      $('.ob-barre i').style.width = (total ? (1 - reste / total) * 100 : 0) + '%';
      $('.ob-chrono').classList.toggle('fin-proche', reste <= 60);
    }
    function demarrer(sec) {
      total = reste = sec; dernier = performance.now(); pause = false; afficherTemps();
      $('.ob-chrono').classList.remove('en-pause');
      if (enreg && enreg.state === 'paused') enreg.resume();
      clearInterval(tic);
      tic = setInterval(function () {
        var t = performance.now(); if (!pause) reste -= (t - dernier) / 1000; dernier = t;
        afficherTemps();
        if (reste <= 0) { clearInterval(tic); Jeu.sonner('bon'); if (phase === 'presentation') entretien(); else bilan(); }
      }, 250);
    }
    function dire(txt) {
      var c = $('#obVoix'); if (!voix || !c || !c.checked) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(txt); u.lang = 'fr-FR'; u.rate = 1;
      var v = speechSynthesis.getVoices().filter(function (x) { return /^fr/i.test(x.lang); })[0]; if (v) u.voice = v;
      speechSynthesis.speak(u);
    }
    function boutons(html) { $('.ob-boutons').innerHTML = html; }

    function presentation() {
      phase = 'presentation';
      $('.ob-reglages').hidden = true; $('.ob-scene').hidden = false; $('.ob-phase').textContent = '1. Présentation';
      $('.ob-contenu').innerHTML = '<h2 class="defi-q">Présente ton projet</h2><ol class="oral-etapes"><li><b>Contexte</b> : l’unité commerciale, ton rayon, ta mission.</li><li><b>Diagnostic</b> : les chiffres de départ, le constat, les causes.</li><li><b>Objectifs</b> : chiffrés et datés.</li><li><b>Actions</b> : offre, implantation, PLV, communication, équipe.</li><li><b>Budget et résultats</b> : coûts, marge en plus, indicateurs suivis.</li><li><b>Bilan</b> : ce qui a marché, ce que tu changerais.</li></ol>';
      boutons('<button type="button" class="defi-go secondaire" data-pause>' + Icone('pause') + ' Pause</button><button type="button" class="defi-go" data-suite>J’ai fini, place aux questions ›</button>');
      demarrer(+$('#obPres').value * 60);
      dire('Bonjour. Nous vous écoutons, vous pouvez présenter votre projet.');
    }
    function entretien() {
      phase = 'entretien'; $('.ob-phase').textContent = '2. Entretien';
      // Un tirage équilibré : on mélange, puis on alterne les compétences.
      var pool = JURY_E6.slice().sort(function () { return Math.random() - 0.5; }), vus = {}, ordre = [];
      while (pool.length) { var k = pool.findIndex(function (q) { return !vus[q[0]]; }); if (k < 0) { vus = {}; k = 0; } vus[pool[k][0]] = 1; ordre.push(pool.splice(k, 1)[0]); }
      questions = ordre; qi = -1;
      boutons('<button type="button" class="defi-go secondaire" data-pause>' + Icone('pause') + ' Pause</button><button type="button" class="defi-go secondaire" data-piste>Ce que le jury attend</button><button type="button" class="defi-go" data-question>Question suivante ›</button><button type="button" class="defi-go secondaire" data-fin>Terminer l’oral</button>');
      demarrer(+$('#obEnt').value * 60);
      question();
    }
    function question() {
      qi++; if (qi >= questions.length) { bilan(); return; }
      faites = qi + 1;
      var q = questions[qi];
      $('.ob-contenu').innerHTML = '<p class="ob-num">Question ' + (qi + 1) + ' · ' + esc(q[0]) + '</p><h2 class="defi-q ob-question">' + esc(q[1]) + '</h2><p class="ob-piste" hidden>' + esc(q[2]) + '</p>';
      dire(q[1]);
    }
    function bilan() {
      if (phase === 'bilan') return;
      phase = 'bilan'; clearInterval(tic); if (voix) speechSynthesis.cancel(); arreterMicro();
      $('.ob-scene').hidden = true; $('.ob-phase').textContent = '3. Bilan';
      var b = $('.ob-bilan'); b.hidden = false;
      b.innerHTML = '<h2 class="defi-q">Ton auto-évaluation</h2><p>' + faites + ' question' + (faites > 1 ? 's' : '') + ' du jury. Réécoute-toi si tu t’es enregistré, puis évalue-toi honnêtement.</p>' +
        '<div class="ob-audio"></div>' +
        '<form class="ob-grille">' + GRILLE_E6.map(function (c, i) {
          return '<fieldset><legend>' + esc(c) + '</legend>' + NIVEAUX_GRILLE.map(function (n, j) { return '<label><input type="radio" name="g' + i + '" value="' + j + '"> ' + n + '</label>'; }).join('') + '</fieldset>';
        }).join('') + '<p class="ob-note"></p></form>' +
        '<p class="calc-boutons"><a class="defi-go" href="#/oral/blanc" data-rejouer>Refaire un oral blanc</a><a class="defi-go secondaire" href="#/adoc">Revoir les fiches ADOC</a></p>';
      function noter() {
        var s = 0, manque = 0;
        GRILLE_E6.forEach(function (c, i) { var r = b.querySelector('input[name="g' + i + '"]:checked'); if (r) s += +r.value; else manque++; });
        if (manque) { b.querySelector('.ob-note').textContent = 'Coche un niveau pour chaque critère (' + manque + ' restant' + (manque > 1 ? 's' : '') + ') pour voir ta note indicative.'; return; }
        var n = Math.round(s / (GRILLE_E6.length * 3) * 40) / 2;
        b.querySelector('.ob-note').innerHTML = 'Note indicative : <b>' + fr(n, n % 1 ? 1 : 0) + ' / 20</b>. ' + (n >= 14 ? 'Solide : garde ce niveau de chiffrage.' : n >= 10 ? 'C’est la moyenne : travaille les critères notés « fragile ».' : 'Reprends les fiches ADOC et recommence avec un projet bien chiffré.');
      }
      b.querySelector('.ob-grille').addEventListener('change', noter); noter();
      Activites.relancer(b, '#/oral/blanc');
      if (!enreg) montrerAudio(); // avec un enregistrement, l'audio s'affiche à l'arrêt du micro (onstop)
      Activites.stat('oraux'); Jeu.compter('oral'); Jeu.debloquer('oral'); Jeu.gagner(20, 'oral blanc E6');
    }

    // Micro : MediaRecorder, en mémoire seulement.
    function lancerMicro() {
      var c = $('#obMicro'); if (!micro || !c || !c.checked) return Promise.resolve();
      return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (f) {
        flux = f; morceaux = [];
        enreg = new MediaRecorder(f);
        enreg.ondataavailable = function (e) { if (e.data && e.data.size) morceaux.push(e.data); };
        enreg.onstop = function () { montrerAudio(); };
        enreg.start(1000);
        $('.ob-rec').hidden = false;
      }).catch(function () {
        alerteMicro = true;
      });
    }
    var alerteMicro = false;
    function arreterMicro() {
      if (enreg && enreg.state !== 'inactive') enreg.stop();
      if (flux) flux.getTracks().forEach(function (t) { t.stop(); });
      flux = null; var r = $('.ob-rec'); if (r) r.hidden = true;
    }
    function montrerAudio() {
      var zone = $('.ob-audio'); if (!zone) return;
      if (alerteMicro) { zone.innerHTML = '<p class="astuce">Le micro n’a pas été autorisé : pas d’enregistrement cette fois.</p>'; return; }
      if (!morceaux.length || (enreg && enreg.state !== 'inactive')) return;
      var type = morceaux[0].type || 'audio/webm', ext = /mp4|aac/.test(type) ? 'm4a' : /ogg/.test(type) ? 'ogg' : 'webm';
      if (urlAudio) URL.revokeObjectURL(urlAudio);
      urlAudio = URL.createObjectURL(new Blob(morceaux, { type: type }));
      zone.innerHTML = '<audio controls src="' + urlAudio + '"></audio><p><a class="defi-go secondaire" href="' + urlAudio + '" download="oral-blanc-e42.' + ext + '">' + Icone('disquette') + ' Garder le fichier</a></p>';
    }

    // Tout couper si on quitte la page (chrono, voix, micro).
    function quitter() {
      clearInterval(tic); if (voix) speechSynthesis.cancel();
      if (enreg) enreg.onstop = null; arreterMicro();
      if (urlAudio) URL.revokeObjectURL(urlAudio);
      window.removeEventListener('hashchange', quitter);
    }
    window.addEventListener('hashchange', quitter);

    app.querySelector('.oral-blanc').addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.hasAttribute('data-go')) { t.disabled = true; lancerMicro().then(presentation); }
      else if (t.hasAttribute('data-pause')) { pause = !pause; t.innerHTML = pause ? Icone('lecture') + ' Reprendre' : Icone('pause') + ' Pause'; $('.ob-chrono').classList.toggle('en-pause', pause); if (enreg) { if (pause && enreg.state === 'recording') enreg.pause(); else if (!pause && enreg.state === 'paused') enreg.resume(); } }
      else if (t.hasAttribute('data-suite')) entretien();
      else if (t.hasAttribute('data-question')) question();
      else if (t.hasAttribute('data-piste')) { var p = $('.ob-piste'); if (p) p.hidden = !p.hidden; }
      else if (t.hasAttribute('data-fin')) bilan();
    });
  }

  // ---------- Branchements ----------

  Activites.ajouterPageGlobale('bilan', pageBilan);
  Activites.ajouterPageGlobale('calculs', function (app) {
    var t = location.hash.split('/')[2];
    pageCalculs(app, t);
  });
  Activites.ajouterPageGlobale('oral', function (app) {
    if (location.hash.split('/')[2] === 'blanc') pageOralBlanc(app); else pageOral(app);
  });
  Activites.ajouterPageGlobale('importer', pageImporter);
  Jeu.ajouterBadges([
    ['calculs-10', Icone('calculatrice'), 'Calculatrice humaine', 'Réussir 10 exercices de calcul'],
    ['oral', Icone('micro'), 'À l’oral', 'Faire un oral blanc avec Claude']
  ], function (E) { return { 'calculs-10': (E.stats.calculsOk || 0) >= 10 }; });
  Jeu.ajouterMissions([
    { id: 'calculex', txt: 'Réussir 2 exercices de calcul', cle: 'calculEx', obj: 2, lien: '#/calculs' },
    { id: 'oral', txt: 'Faire un oral blanc avec Claude', cle: 'oral', obj: 1, lien: '#/oral' }
  ]);

  return { pageBilan: pageBilan, pageCalculs: pageCalculs, pageOral: pageOral, exporter: exporter, lire: lire, exos: EXOS };
})();

// Sujets complets type examen (écrits pour l'entraînement, sur le modèle des épreuves E7 et E8), corrigés pas à pas, avec barème détaillé.
// Format : celui de R.cas, plus sujet (épreuve), duree (minutes) et, par question, bareme : [[critère, points], …].

R.cas.push({
  id: 'sujet-e5-loire-evasion',
  matiere: 'gestion',
  sujet: 'Sujet type E7',
  duree: 180,
  exemple: true,
  titre: 'Sujet type E7 : Cycles Loire Évasion',
  resume: 'Analyser les ventes, fixer un prix, organiser les approvisionnements (Wilson, stock d’alerte), suivre le stock et la démarque.',
  contexte: `
    <p><b>Cycles Loire Évasion</b> est un magasin indépendant de vélos et d’accessoires installé à Saumur, au bord de la Loire à Vélo. Il emploie 6 salariés. Vous êtes assistant(e) de la gérante, Mme <b>Rocher</b>, qui prépare la saison et vous confie plusieurs dossiers.</p>
    <p>Les calculs sont arrondis à deux décimales. Toutes les réponses doivent être justifiées.</p>`,
  annexes: `
    <h3>Annexe 1 : activité du magasin</h3>
    <table><tr><th></th><th>Année N-1</th><th>Année N</th></tr>
      <tr><td>Chiffre d’affaires HT</td><td>412 000 €</td><td>445 000 €</td></tr>
      <tr><td>Nombre de tickets de caisse</td><td>5 150</td><td>5 340</td></tr></table>
    <h3>Annexe 2 : le nouveau casque connecté</h3>
    <p>Prix d’achat catalogue : 70 € HT, remise fournisseur de 20 %. Mme Rocher vise un <b>taux de marque de 35 %</b>. TVA : 20 %. Les concurrents vendent un casque équivalent entre 95 et 105 € TTC.</p>
    <h3>Annexe 3 : les chambres à air</h3>
    <p>Consommation annuelle régulière : <b>5 040 chambres à air</b> à <b>4 € HT</b> l’unité. Coût de passation d’une commande : <b>30 €</b>. Taux de possession du stock : <b>10 %</b> par an de la valeur du stock moyen. Délai de livraison : 6 jours. Stock de sécurité souhaité : 4 jours de consommation. On compte 360 jours par an.</p>
    <h3>Annexe 4 : stock de casques (à l’unité)</h3>
    <p>Stock au 1er janvier : 28. Stock au 31 décembre : 36. Ventes de l’année : 256 casques. À l’inventaire, il manque 3 casques par rapport au stock théorique (vol suspecté).</p>`,
  questions: [
    { q: 'Calculez l’évolution du chiffre d’affaires, du nombre de tickets et du panier moyen entre N-1 et N. Commentez.', points: 8,
      corrige: `<table><tr><th></th><th>N-1</th><th>N</th><th>Évolution</th></tr>
          <tr><td>CA HT</td><td>412 000</td><td>445 000</td><td>(445 000 − 412 000) ÷ 412 000 × 100 = <b>+8,01 %</b></td></tr>
          <tr><td>Tickets</td><td>5 150</td><td>5 340</td><td><b>+3,69 %</b></td></tr>
          <tr><td>Panier moyen</td><td>412 000 ÷ 5 150 = 80,00 €</td><td>445 000 ÷ 5 340 = 83,33 €</td><td><b>+4,17 %</b></td></tr></table>
        <p><b>Commentaire en trois temps.</b> Le CA progresse de 8,01 %. Cette hausse vient des deux leviers : la fréquentation (+3,69 % de tickets) et surtout le panier moyen (+4,17 %), donc les clients achètent plus à chaque passage. C’est une bonne dynamique, qu’on peut renforcer par la vente additionnelle (accessoires) et des actions pour attirer encore plus de cyclotouristes.</p>`,
      bareme: [['Taux d’évolution du CA juste (+8,01 %)', 2], ['Évolution des tickets juste (+3,69 %)', 1.5], ['Paniers moyens calculés (80,00 et 83,33 €)', 1.5], ['Évolution du panier moyen juste (+4,17 %)', 1], ['Commentaire : la hausse vient des deux leviers, surtout du panier moyen', 2]] },
    { q: 'Calculez le coût d’achat net d’un casque, puis son prix de vente HT et TTC pour respecter le taux de marque visé.', points: 6,
      corrige: `<ol><li>Coût d’achat net : 70 × (1 − 0,20) = <b>56,00 € HT</b>.</li>
          <li>Taux de marque = marge ÷ PV HT, donc PV HT = coût ÷ (1 − taux de marque) = 56 ÷ 0,65 = <b>86,15 € HT</b>.</li>
          <li>PV TTC = 86,15 × 1,20 = <b>103,38 € TTC</b>.</li></ol>`,
      bareme: [['Coût d’achat net : 56 €', 2], ['Formule PV HT = coût ÷ (1 − taux de marque)', 1.5], ['PV HT : 86,15 €', 1.5], ['PV TTC : 103,38 €', 1]] },
    { q: 'Mme Rocher préfère afficher 99,90 € TTC. Calculez le nouveau taux de marque et le coefficient multiplicateur. Justifiez ce choix de prix.', points: 6,
      corrige: `<ol><li>PV HT = 99,90 ÷ 1,20 = <b>83,25 €</b>.</li>
          <li>Marge = 83,25 − 56 = 27,25 € ; taux de marque = 27,25 ÷ 83,25 × 100 = <b>32,73 %</b>.</li>
          <li>Coefficient multiplicateur = PV TTC ÷ coût d’achat HT = 99,90 ÷ 56 = <b>1,78</b>.</li></ol>
        <p><b>Justification :</b> un prix psychologique (sous la barre des 100 €), dans la fourchette des concurrents (95 à 105 €). On perd 2,27 points de taux de marque, mais on reste attractif et la marge unitaire reste confortable.</p>`,
      bareme: [['PV HT : 83,25 €', 1.5], ['Taux de marque : 32,73 %', 1.5], ['Coefficient multiplicateur : 1,78', 1.5], ['Justification : prix psychologique et alignement sur la concurrence', 1.5]] },
    { q: 'À l’aide du modèle de Wilson, déterminez le nombre optimal de commandes de chambres à air, la quantité par commande et le coût total de gestion. Vérifiez avec 5 commandes.', points: 10,
      corrige: `<p>Données : C = 5 040 unités, PU = 4 €, P = 30 €, t = 10 %.</p>
        <ol><li>N* = √(C × PU × t ÷ (2 × P)) = √(5 040 × 4 × 0,10 ÷ 60) = √33,6 = 5,8, donc <b>6 commandes</b> par an.</li>
          <li>Quantité par commande : 5 040 ÷ 6 = <b>840 chambres à air</b> (tous les 2 mois).</li>
          <li>Coût de passation : 6 × 30 = 180 € ; coût de possession : stock moyen 840 ÷ 2 = 420 unités × 4 € × 10 % = 168 €. <b>Coût total : 348 €</b>.</li>
          <li>Vérification avec 5 commandes : 5 × 30 = 150 € ; Q = 1 008, stock moyen 504 × 0,40 = 201,60 €. Total = <b>351,60 €</b>, plus cher : 6 commandes est bien l’optimum.</li></ol>`,
      bareme: [['Formule de Wilson posée', 2], ['N* = 5,8 arrondi à 6 commandes', 2], ['Q = 840 unités', 1], ['Coût de passation 180 € et de possession 168 €', 2], ['Coût total 348 €', 1], ['Vérification avec 5 commandes (351,60 €) et conclusion', 2]] },
    { q: 'Calculez le stock d’alerte des chambres à air et expliquez son rôle.', points: 4,
      corrige: `<p>Consommation journalière : 5 040 ÷ 360 = 14 par jour.</p>
        <p>Stock d’alerte = consommation pendant le délai de livraison + stock de sécurité = 14 × 6 + 14 × 4 = 84 + 56 = <b>140 chambres à air</b>.</p>
        <p><b>Rôle :</b> quand le stock descend à 140, on passe commande ; la livraison arrive avant la rupture, et le stock de sécurité couvre un retard ou une hausse des ventes.</p>`,
      bareme: [['Consommation journalière : 14', 1], ['Stock d’alerte : 84 + 56 = 140', 2], ['Rôle expliqué (déclencher la commande, éviter la rupture)', 1]] },
    { q: 'Calculez le stock moyen, la rotation et la durée moyenne de stockage des casques. Puis évaluez la démarque inconnue et proposez deux actions pour la réduire.', points: 6,
      corrige: `<ol><li>Stock moyen = (28 + 36) ÷ 2 = <b>32 casques</b>.</li>
          <li>Rotation = ventes ÷ stock moyen = 256 ÷ 32 = <b>8 fois par an</b>.</li>
          <li>Durée moyenne de stockage = 360 ÷ 8 = <b>45 jours</b>.</li>
          <li>Démarque inconnue = 3 × 56 = <b>168 € au coût d’achat</b>.</li></ol>
        <p><b>Actions :</b> placer les casques dans un présentoir fermé ou antivol, étiquettes antivol et portique, inventaires tournants plus fréquents, sensibiliser l’équipe.</p>`,
      bareme: [['Stock moyen : 32', 1], ['Rotation : 8', 1.5], ['Durée de stockage : 45 jours', 1], ['Démarque : 168 € au coût d’achat', 1], ['Deux actions pertinentes', 1.5]] }
  ]
});

R.cas.push({
  id: 'sujet-e6-panier-vert',
  matiere: 'management',
  sujet: 'Sujet type E8',
  duree: 150,
  exemple: true,
  titre: 'Sujet type E8 : Le Panier Vert',
  resume: 'Diagnostiquer le climat social (turn-over, absentéisme), recruter, choisir une formation, calculer une paie, motiver l’équipe.',
  contexte: `
    <p><b>Le Panier Vert</b> est une supérette bio de centre-ville à Angers, membre d’un réseau de franchise. L’équipe compte en moyenne <b>9 salariés</b>. Depuis l’arrivée du nouveau manager, M. <b>Faure</b>, au style très directif, le climat s’est dégradé : trois salariés sont partis dans l’année et les absences augmentent.</p>
    <p>Vous êtes adjoint(e) de M. Faure. Il vous demande de l’aider à comprendre la situation et à agir.</p>`,
  annexes: `
    <h3>Annexe 1 : indicateurs sociaux</h3>
    <table><tr><th></th><th>N-1</th><th>N</th></tr>
      <tr><td>Départs (démissions)</td><td>1</td><td>3</td></tr>
      <tr><td>Jours d’absence</td><td>38</td><td>61</td></tr>
      <tr><td>Effectif moyen</td><td>9</td><td>9</td></tr></table>
    <h3>Annexe 2 : verbatim de l’équipe (entretiens annuels)</h3>
    <p>« On n’est jamais consultés, les plannings tombent la veille. » · « Je ne sais pas si je fais bien mon travail, on n’a jamais de retour. » · « J’aimerais apprendre la caisse et la commande, mais personne n’a le temps. »</p>
    <h3>Annexe 3 : deux options pour former une nouvelle recrue à l’encaissement et au rayon vrac</h3>
    <p><b>Interne :</b> 6 heures de tutorat par une vendeuse expérimentée (coût horaire chargé : 19,60 €), plus 30 € de supports. <b>Externe :</b> organisme agréé, 384 € la journée.</p>
    <h3>Annexe 4 : la paie de Léna, vendeuse, en mars</h3>
    <p>Salaire de base : 1 850 € brut pour 151,67 h. Heures supplémentaires : 8 h majorées à 25 % et 2 h majorées à 50 %. Prime de vente : 64 €. Taux de cotisations salariales : 22 %.</p>`,
  questions: [
    { q: 'Calculez le taux de turn-over et l’évolution de l’absentéisme. Que révèlent ces indicateurs ?', points: 6,
      corrige: `<ol><li>Taux de turn-over (départs ÷ effectif moyen) = 3 ÷ 9 × 100 = <b>33,33 %</b> (contre 11,11 % en N-1).</li>
          <li>Évolution des jours d’absence = (61 − 38) ÷ 38 × 100 = <b>+60,53 %</b>.</li></ol>
        <p>Ces deux indicateurs se dégradent fortement : ils révèlent une <b>démotivation</b> et un mauvais climat social, qui coûtent cher (recrutements, remplacements, perte de savoir-faire, qualité de service en baisse).</p>`,
      bareme: [['Turn-over : 33,33 %', 2], ['Absentéisme : +60,53 %', 2], ['Interprétation : démotivation, climat dégradé, coûts', 2]] },
    { q: 'À partir de l’annexe 2, identifiez le style de management de M. Faure et ses conséquences. Quel style conseillez-vous ?', points: 7,
      corrige: `<p>M. Faure a un style <b>directif (autoritaire)</b> : il décide seul, ne consulte pas, ne donne pas de retour.</p>
        <p><b>Conséquences :</b> les salariés se sentent ignorés, ne savent pas s’ils réussissent, n’évoluent pas : leurs besoins de reconnaissance et d’accomplissement (Maslow) ne sont pas satisfaits, d’où démissions et absences.</p>
        <p><b>Conseil :</b> un style <b>participatif</b> (consulter l’équipe sur les plannings, fixer des objectifs ensemble) ou <b>persuasif</b> (expliquer les décisions), avec des retours réguliers. Le management situationnel adapte le style à l’autonomie de chacun.</p>`,
      bareme: [['Style directif identifié', 2], ['Conséquences reliées aux verbatims', 2], ['Lien avec une théorie de la motivation', 1], ['Style conseillé et justifié', 2]] },
    { q: 'Présentez les étapes du recrutement pour remplacer les départs et proposez deux canaux adaptés à une supérette.', points: 6,
      corrige: `<ol><li>Définir le besoin : fiche de poste et profil.</li><li>Rédiger et diffuser l’annonce.</li><li>Trier les candidatures (CV, lettres).</li><li>Mener les entretiens (grille d’évaluation).</li><li>Choisir et intégrer la recrue (livret d’accueil, tutorat).</li></ol>
        <p><b>Canaux :</b> France Travail, affichage en vitrine, réseaux sociaux du magasin, cooptation par les salariés, sites spécialisés (Indeed). Pour une supérette, la vitrine et la cooptation coûtent peu et touchent des candidats proches.</p>`,
      bareme: [['Étapes dans l’ordre (au moins 4)', 3], ['Deux canaux pertinents', 2], ['Justification adaptée à une supérette', 1]] },
    { q: 'Comparez le coût des deux options de formation (annexe 3) et recommandez-en une.', points: 6,
      corrige: `<ol><li>Interne : 6 × 19,60 + 30 = <b>147,60 €</b>.</li><li>Externe : <b>384 €</b>.</li></ol>
        <p>L’option interne coûte 236,40 € de moins. Elle est aussi adaptée au besoin (le rayon vrac et la caisse sont propres au magasin), et elle <b>valorise la vendeuse tutrice</b>, ce qui répond au manque de reconnaissance. Limite : elle mobilise une vendeuse 6 heures, à planifier en heures creuses. <b>Recommandation : la formation interne.</b></p>`,
      bareme: [['Coût interne : 147,60 €', 2], ['Comparaison avec 384 €', 1], ['Recommandation argumentée (coût, adaptation, valorisation du tuteur)', 3]] },
    { q: 'Calculez le salaire brut puis le salaire net de Léna en mars.', points: 8,
      corrige: `<ol><li>Taux horaire : 1 850 ÷ 151,67 = <b>12,20 €</b>.</li>
          <li>Heures sup à 25 % : 8 × 12,20 × 1,25 = <b>122,00 €</b>.</li>
          <li>Heures sup à 50 % : 2 × 12,20 × 1,50 = <b>36,60 €</b>.</li>
          <li>Salaire brut = 1 850 + 122,00 + 36,60 + 64 = <b>2 072,60 €</b>.</li>
          <li>Salaire net = 2 072,60 × (1 − 0,22) = <b>1 616,63 €</b>.</li></ol>`,
      bareme: [['Taux horaire : 12,20 €', 1.5], ['Heures à 25 % : 122,00 €', 1.5], ['Heures à 50 % : 36,60 €', 1.5], ['Brut : 2 072,60 € (prime incluse)', 2], ['Net : 1 616,63 €', 1.5]] },
    { q: 'Proposez un plan de trois actions pour remotiver l’équipe, avec un indicateur de suivi pour chacune.', points: 7,
      corrige: `<table><tr><th>Action</th><th>Indicateur</th></tr>
          <tr><td>Plannings construits avec l’équipe et affichés 2 semaines à l’avance</td><td>Jours d’absence par mois</td></tr>
          <tr><td>Point individuel mensuel avec retour sur le travail et objectifs</td><td>Taux de turn-over, satisfaction à l’entretien annuel</td></tr>
          <tr><td>Plan de formation (caisse, commande) et polyvalence</td><td>Nombre de salariés formés, autonomie sur les tâches</td></tr></table>
        <p>Ces actions répondent directement aux attentes exprimées (être consulté, reconnu, évoluer) et se mesurent dans le temps.</p>`,
      bareme: [['Trois actions concrètes', 3], ['Un indicateur pertinent par action', 3], ['Lien avec les attentes de l’annexe 2', 1]] }
  ]
});

// Annales officielles en ligne (liens externes), affichées en haut de la page Études de cas.
// [matière, libellé, lien, précision]
R.annales = [
  ['gestion', 'E7 Gestion opérationnelle 2025 : sujet 1 (Word)', 'https://crcm-tl.fr/index.php/sujets/sujets-et-cas/mercatique/bts-mco-1/bts-mco-gestion-operationnelle-bloc-3/bts-mco-gestion-operationnelle-sujets-2025/5869-bts-mco-go-2025-sujet-equi-dam-version-word/file', 'sujet seul'],
  ['gestion', 'E7 Gestion opérationnelle 2025 : sujet 2 (Word)', 'https://crcm-tl.fr/index.php/sujets/sujets-et-cas/mercatique/bts-mco-1/bts-mco-gestion-operationnelle-bloc-3/bts-mco-gestion-operationnelle-sujets-2025/5906-bts-mco-go-2025-sujet-nc-manon-martin-version-word/file', 'sujet seul'],
  ['gestion', 'Gestion opérationnelle 2022 : Librairie Banse', 'https://pedagogie.ac-lille.fr/ecogestion/wp-content/uploads/sites/53/2024/09/BTS_MCO_GO_2022_SUJET_Librairie_Banse.pdf', 'sujet seul'],
  ['gestion', 'Gestion opérationnelle 2021 : GammVert', 'https://pedagogie.ac-lille.fr/ecogestion/wp-content/uploads/sites/53/2024/04/BTS_MCO_U5-GO_2021_NC_SUJET_GammVert.pdf', 'sujet seul'],
  ['management', 'E8 Management 2025 : E.Leclerc Avermes', 'https://ecogestion-medias.discipline.ac-lille.fr/BTS/MCO/25MCOMEC-1_SUJET_v1.pdf', 'sujet seul'],
  ['management', 'Management 2022 : Gémo', 'https://pedagogie.ac-lille.fr/ecogestion/wp-content/uploads/sites/53/2024/04/BTS_MCO-E6-Sujet_GEMO_Problematise.pdf', 'sujet seul'],
  ['cejm', 'CEJM 2026 : sujet et corrigé', 'https://www.letudiant.fr/etudes/btsdut/sujets-corriges-bts-cejm-2026-culture-economique-juridique-et-manageriale.html', 'avec corrigé'],
  ['cejm', 'CEJM 2025 : sujet et corrigé', 'https://www.letudiant.fr/etudes/btsdut/sujets-corriges-bts-cejm-2025-culture-economique-juridique-et-manageriale.html', 'avec corrigé'],
  ['cejm', 'CEJM 2024 : sujet et corrigé', 'https://www.letudiant.fr/etudes/btsdut/sujets-corriges-bts-cejm-2024.html', 'avec corrigé'],
  ['cejm', 'CEJM 2025 : sujet officiel (PDF)', 'https://ecogestion-medias.discipline.ac-lille.fr/BTS/CEJM/25CEJM_sujet_v1.pdf', 'sujet seul'],
  ['cultureg', 'Culture G 2026 : sujet et corrigé', 'https://www.letudiant.fr/etudes/btsdut/sujets-corriges-bts-culture-generale-et-expression-2026.html', 'avec corrigé, nouvelle épreuve'],
  ['cultureg', 'Culture G 2025 : sujet et corrigé', 'https://www.letudiant.fr/etudes/btsdut/sujets-corriges-bts-culture-generale-et-expression-2025.html', 'avec corrigé'],
  ['cultureg', 'Culture G 2024 : sujet et corrigé', 'https://www.letudiant.fr/etudes/btsdut/sujets-corriges-bts-culture-generale-et-expression-2024.html', 'avec corrigé, ancien format'],
  ['anglais', 'Anglais 2026 : sujets et corrigés', 'https://www.letudiant.fr/etudes/btsdut/sujets-corriges-bts-2026-lve-anglais-allemand-espagnol-italien.html', 'avec corrigé'],
  ['anglais', 'Anglais 2025 : sujets et corrigés', 'https://www.letudiant.fr/etudes/btsdut/sujets-corriges-bts-2025-lve-anglais-allemand-espagnol-italien.html', 'avec corrigé'],
  ['anglais', 'Anglais LVA 2025, BTS tertiaires (PDF)', 'https://www.pedagogie.ac-nantes.fr/medias/fichier/bts-tertiaires-2025-lva_1747386564999-pdf', 'sujet seul']
];

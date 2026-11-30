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

R.cas.push({
  id: 'sujet-e3-bocal-tourangeau',
  matiere: 'cejm',
  sujet: 'Sujet type E3',
  duree: 240,
  exemple: true,
  titre: 'Sujet type E3 (CEJM) : Le Bocal Tourangeau',
  resume: 'Une épicerie vrac qui grandit : statut juridique, contrat fournisseur, contrefaçon de marque, responsabilité, plateformes, externalisation, RSE et un développement structuré.',
  contexte: `
    <p><b>Le Bocal Tourangeau</b> est une épicerie de produits en vrac créée à Tours il y a trois ans par <b>Inès Martel</b>, sous la forme d’une entreprise individuelle. Elle emploie aujourd’hui 4 salariés et réalise 520 000 € de chiffre d’affaires. Inès veut ouvrir un second magasin, lancer la vente en ligne et faire entrer au capital un associé, <b>Hugo Lenoir</b>, qui apporterait 60 000 €.</p>
    <p>Vous êtes en alternance au Bocal Tourangeau. Inès vous confie l’analyse de plusieurs dossiers. Les réponses doivent être <b>justifiées</b> et s’appuyer sur le dossier documentaire et sur vos connaissances.</p>`,
  annexes: `
    <h3>Document 1 : le projet de croissance</h3>
    <p>Second magasin à Amboise (investissement : 95 000 €). Site marchand avec retrait en magasin. Inès hésite entre gérer elle-même les livraisons à domicile ou les confier à une coopérative de coursiers à vélo (12 % du montant des commandes livrées).</p>
    <h3>Document 2 : courriel d’un fournisseur de légumineuses</h3>
    <p>« Suite à notre échange téléphonique, je vous confirme notre offre : 2 tonnes de lentilles bio à 2,80 € le kilo, livrables le 15 mars, valable jusqu’au 28 février. » Inès a répondu par courriel le 20 février : « J’accepte votre offre, merci de livrer à l’adresse du magasin. » Le 10 mars, le fournisseur annonce que le prix passe à 3,40 € le kilo.</p>
    <h3>Document 3 : une marque copiée</h3>
    <p>Inès a déposé la marque « Le Bocal Tourangeau » et son logo à l’INPI en 2023 (commerce de détail). Une boutique en ligne vend depuis janvier des bocaux sous le nom « Le Bocal de Touraine », avec un logo très proche.</p>
    <h3>Document 4 : un incident en magasin</h3>
    <p>Un client a glissé sur des graines de chia tombées d’un distributeur mal fermé. Il s’est cassé le poignet et réclame une indemnisation.</p>
    <h3>Document 5 : les places de marché (texte écrit pour l’entraînement)</h3>
    <p>Les plateformes de vente en ligne mettent en relation des vendeurs et des acheteurs. Plus il y a d’acheteurs, plus les vendeurs veulent y être présents, et inversement : ce sont des <b>effets de réseau</b>. Pour un petit commerçant, y vendre apporte de la visibilité, mais la commission prélevée (souvent 10 à 20 %) et la dépendance aux règles de la plateforme pèsent sur sa marge et sur sa relation client.</p>
    <h3>Document 6 : les engagements d’Inès</h3>
    <p>Zéro emballage jetable, 70 % de produits venant de moins de 150 km, salaires 10 % au-dessus du minimum de la branche, une journée par an de bénévolat offerte aux salariés.</p>`,
  questions: [
    { q: 'Dossier 1 (droit). Montrez qu’Inès a intérêt à transformer son entreprise individuelle en société pour accueillir Hugo. Conseillez-lui une forme de société en justifiant.', points: 2.5,
      corrige: `<p><b>Problème :</b> une entreprise individuelle n’a qu’un seul exploitant : on ne peut pas y faire entrer un associé ni recevoir un apport au capital.</p>
        <p><b>Règle :</b> la société permet à plusieurs associés d’apporter de l’argent ou des biens et de se partager les bénéfices ; dans la <b>SARL</b> et la <b>SAS</b>, la responsabilité des associés est limitée à leurs apports.</p>
        <p><b>Conseil :</b> une <b>SAS</b>, car ses statuts sont souples (on organise librement les pouvoirs et l’entrée de futurs associés) et la présidente est assimilée salariée. Une SARL conviendrait aussi, avec un cadre davantage fixé par la loi.</p>`,
      bareme: [['Limite de l’entreprise individuelle (pas d’associé possible)', 0.5], ['Règle : société, apports, responsabilité limitée', 1], ['Forme conseillée et justifiée (SAS ou SARL)', 1]] },
    { q: 'Dossier 1 (droit). Le contrat de vente des lentilles est-il formé ? Le fournisseur peut-il augmenter son prix ?', points: 2.5,
      corrige: `<p><b>Faits :</b> le fournisseur a émis une <b>offre</b> précise (produit, prix, date de livraison) avec un délai (28 février). Inès l’a acceptée sans réserve le 20 février, donc dans le délai.</p>
        <p><b>Règle :</b> le contrat est formé par la rencontre d’une offre et d’une acceptation (Code civil, art. 1113). Une offre assortie d’un délai ne peut pas être retirée avant son expiration. Le contrat formé a force obligatoire (art. 1103) : il ne peut être modifié que d’un commun accord.</p>
        <p><b>Solution :</b> le contrat est formé le 20 février au prix de 2,80 € le kilo. Le fournisseur ne peut pas imposer 3,40 €. Inès peut exiger la livraison au prix convenu, et s’il refuse, demander l’exécution forcée ou des dommages-intérêts.</p>`,
      bareme: [['Offre et acceptation identifiées dans les faits', 1], ['Règle : formation du contrat et force obligatoire', 0.5], ['Solution : prix de 2,80 € maintenu, recours possibles', 1]] },
    { q: 'Dossier 2 (droit). Quels droits la marque déposée donne-t-elle à Inès ? Que peut-elle faire contre « Le Bocal de Touraine » ?', points: 2.5,
      corrige: `<p><b>Règle :</b> le dépôt à l’INPI donne un <b>monopole d’exploitation</b> de 10 ans, renouvelable, pour les produits et services désignés. Imiter la marque au point de créer un <b>risque de confusion</b> dans l’esprit du public est une <b>contrefaçon</b>.</p>
        <p><b>Application :</b> même activité (vente de produits en bocal), nom et logo très proches : un consommateur peut croire que les deux boutiques sont liées.</p>
        <p><b>Solution :</b> Inès peut envoyer une mise en demeure, puis engager une <b>action en contrefaçon</b> devant le tribunal judiciaire : arrêt de l’usage, retrait des produits, dommages-intérêts.</p>`,
      bareme: [['Monopole d’exploitation de 10 ans renouvelable', 0.5], ['Contrefaçon par imitation, risque de confusion', 1], ['Actions possibles (mise en demeure, action en contrefaçon)', 1]] },
    { q: 'Dossier 2 (droit). Le Bocal Tourangeau doit-il indemniser le client blessé ? Sur quel fondement ?', points: 2,
      corrige: `<p>Le client est venu acheter : la responsabilité est <b>contractuelle</b> (obligation de sécurité du commerçant envers ses clients) ou, à défaut, <b>extracontractuelle</b> du fait des choses (l’entreprise est gardienne du distributeur).</p>
        <p>Les trois conditions sont réunies : un <b>dommage</b> (poignet cassé), un <b>fait générateur</b> (distributeur mal fermé, sol glissant) et un <b>lien de causalité</b>. L’entreprise doit indemniser ; son assurance responsabilité civile prendra en charge.</p>`,
      bareme: [['Fondement identifié (obligation de sécurité ou fait des choses)', 1], ['Trois conditions vérifiées et conclusion', 1]] },
    { q: 'Dossier 3 (économie). À l’aide du document 5, expliquez les avantages et les risques pour Le Bocal Tourangeau de vendre sur une place de marché plutôt que seulement sur son propre site.', points: 2.5,
      corrige: `<p><b>Avantages :</b> grâce aux <b>effets de réseau</b>, la plateforme concentre déjà beaucoup d’acheteurs : visibilité immédiate sans gros budget publicitaire, paiement et confiance gérés par la plateforme.</p>
        <p><b>Risques :</b> commission de 10 à 20 % qui réduit une marge déjà faible en alimentaire, <b>dépendance</b> aux règles et aux algorithmes de la plateforme, perte du lien direct avec le client (données, fidélisation), concurrence frontale avec d’autres vendeurs.</p>
        <p><b>Conclusion :</b> la place de marché peut servir de vitrine, mais le site propre avec retrait en magasin reste préférable pour garder la relation client.</p>`,
      bareme: [['Effets de réseau expliqués', 1], ['Avantages (visibilité, confiance)', 0.5], ['Risques (commission, dépendance, perte de la relation client)', 1]] },
    { q: 'Dossier 4 (management). Faire ou faire faire : Inès doit-elle confier les livraisons à la coopérative de coursiers ? Présentez les critères de choix.', points: 2.5,
      corrige: `<p>C’est un choix entre <b>internaliser</b> (faire) et <b>externaliser</b> (faire faire).</p>
        <p><b>Pour l’externalisation :</b> coût variable (12 % des commandes livrées, rien à payer si l’activité démarre lentement), pas d’achat de vélos ni d’embauche, savoir-faire du prestataire, cohérence avec la RSE (vélo, coopérative locale).</p>
        <p><b>Contre :</b> moins de maîtrise de la qualité de service et du contact client, dépendance au prestataire ; si les volumes deviennent importants, 12 % peut coûter plus cher qu’un livreur salarié.</p>
        <p><b>Décision :</b> externaliser au lancement (risque limité), avec un contrat qui fixe la qualité attendue, puis réévaluer quand les volumes seront connus.</p>`,
      bareme: [['Notion de faire ou faire faire', 0.5], ['Avantages de l’externalisation', 0.75], ['Limites', 0.75], ['Décision argumentée', 0.5]] },
    { q: 'Dossier 4 (management). À partir du document 6, montrez que Le Bocal Tourangeau a une démarche RSE et qu’elle peut aussi servir sa performance.', points: 2.5,
      corrige: `<p>La RSE consiste à intégrer volontairement des préoccupations <b>environnementales</b>, <b>sociales</b> et <b>économiques</b> dans son activité et dans ses relations avec les parties prenantes.</p>
        <table><tr><th>Pilier</th><th>Dans le document 6</th></tr>
          <tr><td>Environnemental</td><td>Zéro emballage jetable, produits à moins de 150 km</td></tr>
          <tr><td>Social</td><td>Salaires au-dessus de la branche, journée de bénévolat</td></tr>
          <tr><td>Économique et territorial</td><td>Achats aux producteurs locaux</td></tr></table>
        <p><b>Performance :</b> image et différenciation face aux grandes surfaces, fidélité des clients engagés, attractivité et fidélité des salariés (moins de turn-over). Limite : des coûts plus élevés, à compenser par la valeur perçue.</p>`,
      bareme: [['Définition de la RSE', 0.5], ['Piliers illustrés par le document 6', 1], ['Lien avec la performance (image, fidélité, salariés)', 1]] },
    { q: 'Développement structuré. « Le numérique est-il une chance pour les petits commerces ? » Répondez de façon argumentée, en vous appuyant sur vos connaissances et sur le cas.', points: 3,
      corrige: `<p><b>Introduction :</b> définir le numérique (internet, plateformes, données) et le petit commerce ; problématique : une ouverture ou une menace ?</p>
        <p><b>I. Une chance :</b> clientèle élargie au-delà de la zone de chalandise, coûts d’entrée faibles (site, réseaux sociaux), phygital (retrait en magasin, comme au Bocal Tourangeau).</p>
        <p><b>II. Mais des menaces :</b> concurrence des géants du e-commerce, commissions et dépendance aux plateformes, compétences et investissements nécessaires.</p>
        <p><b>Conclusion :</b> une chance à condition de garder la relation client et de miser sur ce que les plateformes n’offrent pas : conseil, proximité, engagement local.</p>`,
      bareme: [['Introduction : définitions et problématique', 1], ['Deux parties argumentées avec des exemples (dont le cas)', 1.5], ['Conclusion qui répond à la question', 0.5]] }
  ]
});

R.cas.push({
  id: 'sujet-e1-faire-vrai',
  matiere: 'cultureg',
  sujet: 'Sujet type E1',
  duree: 180,
  exemple: true,
  titre: 'Sujet type E1 (Culture G) : faire vrai',
  resume: 'Nouveau format : trois questions sur un corpus (Boileau, Maupassant, une image créée par IA), puis un essai au choix sur le thème « Le vrai du faux ».',
  contexte: `
    <p><b>Épreuve E1, nouveau format (3 heures).</b> Partie 1 : répondez aux questions sur le corpus (10 points). Partie 2 : traitez <b>un</b> des deux sujets d’essai (10 points).</p>
    <p><b>Sujet A :</b> « Faut-il se méfier de ce qui paraît trop vrai ? »<br><b>Sujet B :</b> « Le faux peut-il nous aider à comprendre le monde ? »</p>
    <p>Pour l’essai, appuyez-vous sur les documents du corpus, sur les œuvres étudiées dans l’année et sur votre culture personnelle.</p>`,
  annexes: `
    <h3>Document 1 : Nicolas Boileau, L’Art poétique, chant III (1674)</h3>
    <p>« Jamais au spectateur n’offrez rien d’incroyable : / Le vrai peut quelquefois n’être pas vraisemblable. »</p>
    <h3>Document 2 : Guy de Maupassant, « Le Roman », préface de Pierre et Jean (1888)</h3>
    <p>« Faire vrai consiste donc à donner l’illusion complète du vrai, suivant la logique ordinaire des faits, et non à les transcrire servilement dans le pêle-mêle de leur succession. J’en conclus que les Réalistes de talent devraient s’appeler plutôt des Illusionnistes. »</p>
    <h3>Document 3 : une image qui a fait le tour des réseaux (texte écrit pour l’entraînement)</h3>
    <p>Au printemps, une photo montre un célèbre monument parisien entouré de déchets, pendant une prétendue grève des éboueurs. Partagée des centaines de milliers de fois, elle a en réalité été générée par une intelligence artificielle. Les vérificateurs relèvent des indices : inscriptions illisibles sur les panneaux, mains déformées, ombres incohérentes. Pourtant, beaucoup d’internautes disent l’avoir crue « parce qu’elle avait l’air réelle » et parce qu’elle confirmait ce qu’ils pensaient déjà.</p>`,
  questions: [
    { q: 'Partie 1, question 1. Expliquez la distinction que fait Boileau entre « le vrai » et « le vraisemblable » (document 1). Donnez un exemple.', points: 3,
      corrige: `<p><b>Le vrai</b>, c’est ce qui s’est réellement passé ; <b>le vraisemblable</b>, c’est ce que le public juge possible et crédible. Boileau conseille à l’auteur de théâtre de préférer le vraisemblable : un fait réel mais extraordinaire risque de paraître inventé, et le spectateur cessera d’y croire.</p>
        <p><b>Exemple :</b> une coïncidence incroyable mais authentique paraîtrait forcée dans un film. À l’inverse, une promotion à −90 % peut être réelle mais semble suspecte.</p>`,
      bareme: [['Vrai et vraisemblable définis', 1], ['Conseil de Boileau expliqué (le public doit pouvoir y croire)', 1], ['Exemple pertinent', 1]] },
    { q: 'Partie 1, question 2. Pourquoi, selon Maupassant, les réalistes « devraient s’appeler plutôt des Illusionnistes » (document 2) ?', points: 3,
      corrige: `<p>Pour Maupassant, l’écrivain réaliste ne recopie pas la réalité telle quelle (le « pêle-mêle » des faits) : il <b>choisit</b>, <b>ordonne</b> et compose les faits selon une logique pour produire un <b>effet</b> de vérité. Le réalisme est donc une construction, un art de l’illusion, comme un tour de magie qui paraît naturel.</p>
        <p>On peut relier cette idée à l’<b>effet de réel</b> (Barthes) : des détails bien choisis donnent au lecteur l’impression du réel.</p>`,
      bareme: [['Idée de sélection et de composition des faits', 1.5], ['Le vrai comme effet : une illusion construite', 1], ['Lien avec un concept (effet de réel) ou un exemple', 0.5]] },
    { q: 'Partie 1, question 3. Confrontez les trois documents : qu’est-ce qui rend une image ou un récit crédible ? Montrez ce que le document 3 ajoute aux deux autres.', points: 4,
      corrige: `<p><b>Point commun :</b> la crédibilité ne dépend pas de la vérité mais de l’<b>apparence</b> du vrai : la vraisemblance (Boileau), la composition et les détails choisis (Maupassant), le réalisme visuel d’une image (document 3).</p>
        <p><b>Ce qu’ajoute le document 3 :</b> chez Boileau et Maupassant, le public sait qu’il est face à une œuvre et consent à l’illusion. Face à l’image générée par IA, il n’a rien accepté : c’est une manipulation, proche du <b>canular</b>. Le document montre aussi le rôle du public : on croit plus facilement ce qui confirme ce qu’on pense déjà (biais de confirmation), et le partage massif renforce la crédibilité.</p>
        <p><b>Bilan :</b> les techniques du « faire vrai » sont les mêmes en art et en désinformation ; ce qui change, c’est l’intention et le consentement du public.</p>`,
      bareme: [['Point commun : la crédibilité tient à l’apparence du vrai', 1.5], ['Différence : consentement du public (œuvre ou manipulation)', 1.5], ['Apport du document 3 : biais de confirmation, partage', 1]] },
    { q: 'Partie 2, essai (un sujet au choix). Rédigez un essai argumenté et structuré. Le corrigé propose un plan pour chacun des deux sujets.', points: 10,
      corrige: `<p><b>Sujet A : « Faut-il se méfier de ce qui paraît trop vrai ? »</b></p>
        <ol><li><b>Oui, car le « trop vrai » est souvent fabriqué :</b> image générée par IA (document 3), deepfakes, publicité retouchée ; l’excès de perfection est un signal d’alerte (Seahaven dans <i>The Truman Show</i>).</li>
          <li><b>Mais tout ce qui paraît vrai n’est pas suspect :</b> l’art crée du vrai pour nous émouvoir, avec notre accord (Maupassant ; la suspension consentie de l’incrédulité de Coleridge) ; et le réel est parfois invraisemblable (Boileau).</li>
          <li><b>Il faut surtout apprendre à vérifier :</b> croiser les sources, chercher l’origine d’une image, prendre conscience de ses propres biais.</li></ol>
        <p><b>Sujet B : « Le faux peut-il nous aider à comprendre le monde ? »</b></p>
        <ol><li><b>Oui, la fiction dit des vérités :</b> le mentir-vrai d’Aragon, le roman réaliste, <i>The Truman Show</i> qui fait réfléchir à la télé-réalité et à la surveillance.</li>
          <li><b>Mais le faux peut aussi tromper et diviser :</b> fausses informations, canulars, images truquées qui manipulent l’opinion.</li>
          <li><b>Tout dépend du contrat avec le public :</b> un faux assumé (fiction, satire) éclaire ; un faux caché (désinformation) égare.</li></ol>`,
      bareme: [['Introduction : accroche, définitions, problématique, annonce du plan', 2], ['Arguments clairs, une idée par paragraphe', 2.5], ['Exemples précis : corpus, œuvres de l’année, culture personnelle', 2.5], ['Conclusion qui répond à la question et ouvre', 1.5], ['Expression correcte et transitions', 1.5]] }
  ]
});

// Sujets officiels de la session 2025 : données reprises du sujet, corrigé et barème rédigés pour le site (non officiels).
R.cas.push({
  id: 'officiel-2025-e7-equidam',
  matiere: 'gestion',
  sujet: 'Sujet officiel E7 2025',
  duree: 180,
  titre: 'Sujet officiel 2025 (E7) : la sellerie Equi’Dam',
  resume: 'Le vrai sujet de gestion opérationnelle 2025 : bilan fonctionnel et achat d’un van (emprunt ou LOA), tableau de bord et saisonnalité, choix d’un fournisseur et déstockage.',
  contexte: `
    <p><b>Sujet officiel BTS MCO, session 2025 (3 heures).</b> Le sujet complet est sur <a href="https://crcm-tl.fr/index.php/sujets/sujets-et-cas/mercatique/bts-mco-1/bts-mco-gestion-operationnelle-bloc-3/bts-mco-gestion-operationnelle-sujets-2025" target="_blank" rel="noopener">crcm-tl.fr</a>. Ici : les données utiles, un corrigé pas à pas et un barème <b>proposés par le site</b> (l’éducation nationale ne publie pas de barème officiel).</p>
    <p><b>Pascale Prunet</b>, passionnée d’équitation, a d’abord vendu des articles sur les compétitions et dans les clubs, puis a ouvert en 2022 la sellerie <b>Equi’Dam</b> à Chevry-Cossigny (Seine-et-Marne). L’offre est segmentée en deux univers, « cavalier » et « cheval ». Vous venez d’être recruté(e) pour l’assister.</p>`,
  annexes: `
    <h3>Annexe 1 : bilan fonctionnel au 31/12/2024 (€)</h3>
    <table><tr><th>Emplois</th><th></th><th>Ressources</th><th></th></tr>
      <tr><td>Immobilisations incorporelles</td><td>25 560</td><td>Ressources propres</td><td>42 500</td></tr>
      <tr><td>Immobilisations corporelles</td><td>19 360</td><td>Dettes financières</td><td>14 320</td></tr>
      <tr><td>Stocks</td><td>33 640</td><td>Dettes fiscales et sociales</td><td>5 400</td></tr>
      <tr><td>Créances clients</td><td>0</td><td>Dettes fournisseurs</td><td>16 650</td></tr>
      <tr><td>Trésorerie active</td><td>1 160</td><td>Trésorerie passive</td><td>850</td></tr>
      <tr><td><b>Total</b></td><td><b>79 720</b></td><td><b>Total</b></td><td><b>79 720</b></td></tr></table>
    <p>Pascale veut que son endettement ne dépasse pas la moitié de ses ressources stables.</p>
    <h3>Annexe 2 : le van</h3>
    <p><b>Achat :</b> 7 200 € HT, financé à 100 % par un emprunt sur 3 ans, mensualités constantes, taux annuel 2,16 % (taux mensuel proportionnel). Mensualité : a = V0 × i ÷ (1 − (1 + i)<sup>−n</sup>).<br>
    <b>Location avec option d’achat (3 ans) :</b> premier loyer 1 500 €, puis 150 € par mois ; option d’achat 2 000 €.</p>
    <h3>Annexe 3 : univers « cheval », CA HT et marge</h3>
    <table><tr><th>Famille</th><th>CA 2023</th><th>CA 2024</th><th>Marge 2024</th></tr>
      <tr><td>Tapis de selle</td><td>28 652</td><td>34 502</td><td>14 628</td></tr>
      <tr><td>Couvertures</td><td>32 369</td><td>37 126</td><td>20 438</td></tr>
      <tr><td>Soins</td><td>23 747</td><td>25 196</td><td>6 838</td></tr>
      <tr><td>Accessoires</td><td>6 675</td><td>8 360</td><td>3 438</td></tr>
      <tr><td><b>Total</b></td><td><b>91 443</b></td><td><b>105 184</b></td><td><b>45 342</b></td></tr></table>
    <h3>Annexes 4 et 5 : objectifs 2025 et saisonnalité</h3>
    <table><tr><th>Famille</th><th>Objectif CA 2025</th><th>Réalisé au 31/03/2025</th></tr>
      <tr><td>Tapis de selle</td><td>44 853</td><td>7 085</td></tr><tr><td>Couvertures</td><td>48 264</td><td>8 353</td></tr>
      <tr><td>Soins</td><td>32 755</td><td>3 683</td></tr><tr><td>Accessoires</td><td>10 868</td><td>1 911</td></tr>
      <tr><td><b>Total</b></td><td><b>136 740</b></td><td><b>21 032</b></td></tr></table>
    <p>Coefficients saisonniers : T1 0,60 ; T2 0,95 ; T3 1,30 ; T4 1,15.</p>
    <h3>Annexes 6 et 7 : trois fournisseurs pour la même commande « soins » (mai 2025)</h3>
    <table><tr><th></th><th>Nacricare</th><th>Hilton Herbs</th><th>Hoofgold</th></tr>
      <tr><td>Net commercial HT</td><td>2 631,50 € (après 5 % de remise)</td><td>2 560,50 € (après 10 % de remise)</td><td>2 955,00 €</td></tr>
      <tr><td>Paiement</td><td>60 jours après la facture</td><td>30 % à la commande, solde à 30 jours ; escompte 3 % si tout au comptant</td><td>30 jours après la facture</td></tr>
      <tr><td>Livraison</td><td>3 jours</td><td>15 jours</td><td>5 jours</td></tr>
      <tr><td>Coefficient conseillé</td><td>2</td><td>1,8</td><td>2</td></tr></table>
    <h3>Annexes 8 et 9 : le stock HKM à écouler (2 juin 2025)</h3>
    <table><tr><th>Produit</th><th>Stock</th><th>Prix d’achat HT</th><th>Prix de vente TTC</th></tr>
      <tr><td>Guêtre thérapeutique</td><td>15</td><td>33,20 €</td><td>66,90 €</td></tr>
      <tr><td>Sac de bonbons 250 g</td><td>30</td><td>3,29 €</td><td>6,50 €</td></tr>
      <tr><td>Pommade à l’argent 150 ml</td><td>80</td><td>11,90 €</td><td>23,90 €</td></tr></table>
    <p>TVA 20 %. En promotion, Pascale applique d’habitude un coefficient multiplicateur d’environ 1,5. Un grossiste propose de racheter tout le stock HKM tout de suite pour 70 % de sa valeur de vente HT actuelle.</p>`,
  questions: [
    { q: '1.1 Analysez la situation financière de la sellerie Equi’Dam.', points: 6,
      corrige: `<ol><li>Ressources stables = 42 500 + 14 320 = <b>56 820 €</b> ; emplois stables = 25 560 + 19 360 = <b>44 920 €</b>.</li>
          <li><b>FRNG</b> = 56 820 − 44 920 = <b>11 900 €</b>.</li>
          <li><b>BFR</b> = (33 640 + 0) − (5 400 + 16 650) = <b>11 590 €</b>.</li>
          <li><b>Trésorerie nette</b> = 11 900 − 11 590 = <b>310 €</b> (vérification : 1 160 − 850).</li>
          <li>Endettement = 14 320 ÷ 56 820 = <b>25,20 %</b> des ressources stables, sous la limite de 50 %.</li></ol>
        <p><b>Analyse :</b> l’équilibre est respecté (le FRNG finance les immobilisations et presque tout le BFR) et la sellerie peut encore s’endetter. Mais la trésorerie est très faible : le BFR est lourd à cause du stock (33 640 €), et il n’y a pas de créances clients (paiement comptant), donc c’est le stock qu’il faut surveiller.</p>`,
      bareme: [['FRNG : 11 900 €', 1.5], ['BFR : 11 590 €', 1.5], ['Trésorerie nette : 310 €', 1], ['Taux d’endettement : 25,20 % < 50 %', 1], ['Analyse : équilibre, trésorerie tendue, poids du stock', 1]] },
    { q: '1.2 Étudiez le coût d’acquisition du van pour chacune des solutions envisagées.', points: 6,
      corrige: `<p><b>Emprunt :</b> i = 2,16 % ÷ 12 = 0,18 % par mois ; n = 36.</p>
        <ol><li>Mensualité = 7 200 × 0,0018 ÷ (1 − 1,0018<sup>−36</sup>) = <b>206,73 €</b>.</li>
          <li>Total remboursé = 206,73 × 36 = <b>7 442,28 €</b>, dont 242,28 € d’intérêts.</li></ol>
        <p><b>Location avec option d’achat :</b> 1 500 + 35 × 150 = 6 750 € de loyers, + 2 000 € d’option = <b>8 750 €</b> pour devenir propriétaire (6 750 € si on n’achète pas le van à la fin).</p>
        <p>L’emprunt coûte <b>1 307,72 € de moins</b> que la location suivie de l’achat.</p>`,
      bareme: [['Taux mensuel 0,18 % et n = 36', 1], ['Mensualité : 206,73 €', 1.5], ['Coût total de l’emprunt : 7 442,28 €', 1], ['Coût de la LOA : 6 750 € + 2 000 € = 8 750 €', 1.5], ['Comparaison chiffrée', 1]] },
    { q: '1.3 Conseillez Pascale Prunet sur l’option à privilégier au regard de la situation financière.', points: 3,
      corrige: `<p>Après l’emprunt, l’endettement serait de (14 320 + 7 200) ÷ (56 820 + 7 200) = <b>33,61 %</b> : toujours sous 50 %.</p>
        <p>Je conseille <b>l’emprunt</b> : il est moins cher, il respecte la limite d’endettement et ses mensualités (206,73 €) pèsent peu sur la trésorerie. À l’inverse, le premier loyer de 1 500 € de la LOA est impossible à payer avec 310 € de trésorerie. Limite : le van devient un bien de la sellerie (entretien, assurance, revente).</p>`,
      bareme: [['Nouveau taux d’endettement (33,61 %)', 1], ['Choix de l’emprunt', 1], ['Justification par la trésorerie (premier loyer de 1 500 €)', 1]] },
    { q: '2.1 Concevez un tableau de bord de l’univers « cheval » pour l’année 2024.', points: 7,
      corrige: `<table><tr><th>Famille</th><th>CA 2024</th><th>Évolution / 2023</th><th>Part du CA</th><th>Marge</th><th>Taux de marque</th><th>Part de la marge</th></tr>
          <tr><td>Tapis de selle</td><td>34 502</td><td>+20,42 %</td><td>32,80 %</td><td>14 628</td><td>42,40 %</td><td>32,26 %</td></tr>
          <tr><td>Couvertures</td><td>37 126</td><td>+14,70 %</td><td>35,30 %</td><td>20 438</td><td>55,05 %</td><td>45,08 %</td></tr>
          <tr><td>Soins</td><td>25 196</td><td>+6,10 %</td><td>23,95 %</td><td>6 838</td><td>27,14 %</td><td>15,08 %</td></tr>
          <tr><td>Accessoires</td><td>8 360</td><td>+25,24 %</td><td>7,95 %</td><td>3 438</td><td>41,12 %</td><td>7,58 %</td></tr>
          <tr><td><b>Total</b></td><td><b>105 184</b></td><td><b>+15,03 %</b></td><td>100 %</td><td><b>45 342</b></td><td><b>43,11 %</b></td><td>100 %</td></tr></table>
        <p>Taux de marque = marge ÷ CA HT. Un tableau de bord doit avoir un titre, une période, des indicateurs utiles et une mise en forme lisible.</p>`,
      bareme: [['Évolutions du CA justes', 1.5], ['Parts du CA justes', 1.5], ['Taux de marque justes', 1.5], ['Parts de la marge justes', 1.5], ['Présentation d’un vrai tableau de bord (titre, période, total)', 1]] },
    { q: '2.2 Rendez compte à Pascale Prunet des performances commerciales de cet univers.', points: 4,
      corrige: `<p><b>Forme attendue :</b> une note ou un courriel structuré à Pascale Prunet.</p>
        <p>L’univers « cheval » progresse fortement (+15,03 %) avec un bon taux de marque (43,11 %). Les <b>couvertures</b> sont le moteur : premier CA et 45 % de la marge, grâce au meilleur taux de marque (55,05 %). Les <b>tapis de selle</b> progressent vite (+20,42 %). Les <b>accessoires</b> grandissent le plus (+25,24 %) mais pèsent peu.</p>
        <p>Point faible : les <b>soins</b>, presque un quart du CA, mais avec le plus faible taux de marque (27,14 %) et la plus faible croissance (+6,10 %). Pistes : renégocier les achats (dossier 3), mettre en avant les produits les plus rentables, vente additionnelle.</p>`,
      bareme: [['Forme : note ou courriel structuré', 1], ['Points forts chiffrés (couvertures, tapis)', 1.5], ['Point faible : soins (marge et croissance)', 1], ['Piste d’action', 0.5]] },
    { q: '2.3 Appréciez le niveau d’avancement des objectifs au 31 mars 2025.', points: 4,
      corrige: `<p>L’objectif 2025 (136 740 €) représente +30 % par rapport à 2024. L’activité est saisonnière : l’objectif du 1er trimestre = objectif annuel ÷ 4 × 0,60.</p>
        <table><tr><th>Famille</th><th>Objectif T1</th><th>Réalisé</th><th>Taux de réalisation</th></tr>
          <tr><td>Tapis de selle</td><td>6 727,95</td><td>7 085</td><td>105,31 %</td></tr>
          <tr><td>Couvertures</td><td>7 239,60</td><td>8 353</td><td>115,38 %</td></tr>
          <tr><td>Soins</td><td>4 913,25</td><td>3 683</td><td><b>74,96 %</b></td></tr>
          <tr><td>Accessoires</td><td>1 630,20</td><td>1 911</td><td>117,22 %</td></tr>
          <tr><td><b>Total</b></td><td><b>20 511,00</b></td><td><b>21 032</b></td><td><b>102,54 %</b></td></tr></table>
        <p>Les 21 032 € ne représentent que 15,38 % de l’objectif annuel, mais c’est normal pour un trimestre creux : en tenant compte de la saisonnalité, l’objectif est <b>dépassé</b>. Seuls les soins sont en retard : il faut agir sur cette famille.</p>`,
      bareme: [['Objectifs trimestriels corrigés de la saisonnalité', 1.5], ['Taux de réalisation par famille et total (102,54 %)', 1.5], ['Analyse : en avance sauf les soins', 1]] },
    { q: '3.1 Sélectionnez le fournisseur pour la prochaine commande.', points: 4,
      corrige: `<table><tr><th></th><th>Nacricare</th><th>Hilton Herbs</th><th>Hoofgold</th></tr>
          <tr><td>Coût HT</td><td>2 631,50 €</td><td>2 560,50 € (2 483,69 € avec l’escompte)</td><td>2 955,00 €</td></tr>
          <tr><td>CA possible (coût × coefficient)</td><td>5 263,00 €</td><td>4 608,90 €</td><td>5 910,00 €</td></tr>
          <tr><td>Marge possible</td><td>2 631,50 €</td><td>2 048,40 €</td><td>2 955,00 €</td></tr>
          <tr><td>Trésorerie</td><td>Paiement à 60 jours</td><td>30 % tout de suite, ou tout au comptant</td><td>Paiement à 30 jours</td></tr>
          <tr><td>Livraison</td><td>3 jours</td><td>15 jours</td><td>5 jours</td></tr></table>
        <p><b>Choix : Nacricare.</b> Hilton est le moins cher mais exige de payer tout de suite, ce qui est impossible avec la trésorerie actuelle, et il livre en 15 jours. Hoofgold dégage la plus forte marge mais coûte 324 € de plus et se paie plus vite. Nacricare offre le meilleur compromis : bonne marge, livraison en 3 jours et surtout <b>60 jours</b> pour payer : les produits seront en partie vendus avant d’être payés.</p>`,
      bareme: [['Comparaison des coûts (avec l’escompte Hilton)', 1], ['Prise en compte de la marge ou du coefficient', 1], ['Critères qualitatifs : délais de paiement et de livraison', 1], ['Choix de Nacricare justifié par la trésorerie', 1]] },
    { q: '3.2 Conseillez Pascale Prunet sur les prix de vente promotionnels à fixer.', points: 3,
      corrige: `<table><tr><th>Produit</th><th>Coût × 1,5</th><th>Prix conseillé TTC</th><th>Baisse affichée</th></tr>
          <tr><td>Guêtre</td><td>49,80 €</td><td><b>49,90 €</b></td><td>−25 %</td></tr>
          <tr><td>Bonbons</td><td>4,94 €</td><td><b>4,90 €</b></td><td>−25 %</td></tr>
          <tr><td>Pommade</td><td>17,85 €</td><td><b>17,90 €</b></td><td>−25 %</td></tr></table>
        <p>Le coefficient actuel est d’environ 2 (66,90 ÷ 33,20 = 2,02). Des prix psychologiques en ,90 donnent une remise lisible d’environ <b>25 %</b>, tout en restant au-dessus du coût d’achat : pas de vente à perte (par exemple guêtre : 49,90 ÷ 1,2 = 41,58 € HT pour un coût de 33,20 €).</p>`,
      bareme: [['Prix calculés avec le coefficient 1,5', 1], ['Prix psychologiques proposés', 1], ['Vérification : pas de vente à perte, remise d’environ 25 %', 1]] },
    { q: '3.3 Évaluez l’impact quantitatif et qualitatif de chaque option envisagée. Concluez.', points: 3,
      corrige: `<p>Coût d’achat du stock HKM : 15 × 33,20 + 30 × 3,29 + 80 × 11,90 = <b>1 548,70 €</b>.</p>
        <ol><li><b>Promotion</b> (si tout est vendu) : CA HT = (15 × 49,90 + 30 × 4,90 + 80 × 17,90) ÷ 1,2 = 1 939,58 € ; marge = <b>390,88 €</b>.</li>
          <li><b>Grossiste</b> : valeur de vente HT = 2 592,08 € ; 70 % = 1 814,46 € ; marge = <b>265,76 €</b>.</li></ol>
        <p><b>Qualitatif :</b> la promotion rapporte 125 € de plus et crée du trafic, mais tout n’est pas sûr d’être vendu (80 pommades), elle prend du temps et de la place, et l’argent rentre lentement. Le grossiste est moins rentable mais apporte <b>tout de suite</b> 1 814,46 € HT de trésorerie, sans risque ni effort.</p>
        <p><b>Conclusion :</b> avec une trésorerie de 310 €, je conseille le <b>grossiste</b> : la trésorerie et la certitude valent plus que 125 € de marge incertaine.</p>`,
      bareme: [['Marge de la promotion (390,88 €)', 1], ['Marge de l’offre du grossiste (265,76 €)', 1], ['Arguments qualitatifs et conclusion reliée à la trésorerie', 1]] }
  ]
});

R.cas.push({
  id: 'officiel-2025-e8-leclerc-avermes',
  matiere: 'management',
  sujet: 'Sujet officiel E8 2025',
  duree: 150,
  titre: 'Sujet officiel 2025 (E8) : E.Leclerc Avermes, secteur textile',
  resume: 'Le vrai sujet de management 2025 : besoins humains et planning, sélection d’un employé libre-service, performances collectives et actions managériales.',
  contexte: `
    <p><b>Sujet officiel BTS MCO, session 2025 (2 h 30).</b> Le sujet complet est sur <a href="https://ecogestion-medias.discipline.ac-lille.fr/BTS/MCO/25MCOMEC-1_SUJET_v1.pdf" target="_blank" rel="noopener">ac-lille.fr</a>. Ici : les données utiles, un corrigé pas à pas et un barème <b>proposés par le site</b> (non officiels).</p>
    <p>L’hypermarché <b>E.Leclerc Avermes</b> (près de Moulins, 7 700 m², plus de 460 collaborateurs, 115 millions d’euros de CA en 2023) a pour concurrent la zone Cap Sud, autour d’un Carrefour. Le secteur textile est dirigé par <b>Charline</b>. Estelle, l’adjointe, est partie dans une autre région : <b>Romane</b>, employée libre-service (E.L.S.) depuis une dizaine d’années, est promue adjointe (CDI, 39 h). Vous l’assistez.</p>
    <p><b>Situation :</b> Maxence, qui partageait son temps entre textile et épicerie, passe à temps plein au textile. On recrute un E.L.S. en CDI de 35 h pour remplacer Romane.</p>`,
  annexes: `
    <h3>Annexe 1 : données commerciales du secteur textile (475 m²)</h3>
    <p>Normes du réseau : CA par m² 3 500 € ; CA par employé 250 000 € ; CA par heure travaillée 195 € ; contribution au CA du magasin 2,5 %. Les salariés travaillent en moyenne 47 semaines par an. Objectif : +7 % de CA par an.</p>
    <table><tr><th>Famille</th><th>Clients 2023</th><th>Clients 2024</th><th>Quantités 2023</th><th>Quantités 2024</th><th>Panier moyen 2023</th><th>Panier moyen 2024</th></tr>
      <tr><td>Prêt-à-porter</td><td>118 900</td><td>120 050</td><td>224 103</td><td>225 100</td><td>18,60 €</td><td>19,50 €</td></tr>
      <tr><td>Puériculture</td><td>11 804</td><td>11 910</td><td>17 782</td><td>17 900</td><td>14,40 €</td><td>15,80 €</td></tr>
      <tr><td>Chaussures</td><td>18 686</td><td>18 700</td><td>22 721</td><td>22 780</td><td>11,50 €</td><td>12,00 €</td></tr></table>
    <h3>Annexe 2 : l’équipe</h3>
    <table><tr><th>Salarié</th><th>Poste et contrat</th><th>Heures par semaine</th><th>À savoir</th></tr>
      <tr><td>Charline</td><td>Responsable, CDI</td><td>39</td><td>Ancienne adjointe du secteur</td></tr>
      <tr><td>Estelle</td><td>Adjointe, CDI</td><td>39</td><td>Partie (remplacée par Romane)</td></tr>
      <tr><td>Romane</td><td>E.L.S., CDI</td><td>35</td><td>Promue adjointe (39 h)</td></tr>
      <tr><td>Tom</td><td>E.L.S., CDI</td><td>35</td><td>Doit poser son congé de paternité</td></tr>
      <tr><td>Marine</td><td>E.L.S., CDI</td><td>28</td><td>Temps partiel 80 %, semble peu concernée par les résultats</td></tr>
      <tr><td>Maxence</td><td>E.L.S., CDI</td><td>35</td><td>Polyvalent, prend des initiatives</td></tr>
      <tr><td>Emma</td><td>Apprentie BTS MCO</td><td>15</td><td>En formation lundi et mardi</td></tr>
      <tr><td>Maya</td><td>CDI étudiant</td><td>10</td><td>Disponible le matin de 6 h à 9 h et le samedi</td></tr></table>
    <p>Temps de travail annualisé : les heures peuvent varier de ± 5 % selon les besoins.</p>
    <h3>Annexe 4 : trois candidatures pour le poste d’E.L.S. textile</h3>
    <ul><li><b>Tim M.</b>, 21 ans : BUT informatique en apprentissage chez Michelin jusqu’en mai 2025 ; emplois d’été au Leclerc d’Avermes (boucherie, charcuterie, boulangerie : mise en rayon, réception) ; intérêts : programmation, aéronautique.</li>
      <li><b>Zoubir N.</b>, 24 ans : bac commerce, BTS MCO, bachelor e-commerce ; conseiller de vente chez Intersport à Moulins depuis 2022 ; nombreux stages en magasin (merchandising, inventaire, mise en rayon) ; à l’aise avec les réseaux sociaux.</li>
      <li><b>Flavy C.</b> (candidature interne au réseau) : E.L.S. textile au Leclerc de Clermont-Ferrand depuis 4 ans, BTS MUC (équivalent MCO), passionnée de mode ; s’installe à Moulins pour suivre son conjoint.</li></ul>
    <h3>Annexe 5 : contraintes d’organisation</h3>
    <p>Ouverture du lundi au samedi, 9 h à 20 h ; 9 heures de travail par jour au maximum ; la responsable fait au moins 3 fermetures (17 h à 20 h) par semaine ; coupures possibles ; repos quotidien de 11 heures. De 6 h à 9 h, 3 salariés préparent l’ouverture ; le mercredi (livraison), une personne de plus.</p>
    <p>Effectif conseillé selon la fréquentation : très fréquenté (TF) 4 ; assez (AF) 3 ; peu (PF) 2 ; très peu (TPF) 1.</p>
    <table><tr><th></th><th>9-11 h</th><th>11-13 h</th><th>13-15 h</th><th>15-17 h</th><th>17-20 h</th></tr>
      <tr><td>Lundi</td><td>PF</td><td>PF</td><td>PF</td><td>PF</td><td>PF</td></tr>
      <tr><td>Mardi</td><td>AF</td><td>AF</td><td>PF</td><td>PF</td><td>PF</td></tr>
      <tr><td>Mercredi</td><td>AF</td><td>PF</td><td>AF</td><td>AF</td><td>TF</td></tr>
      <tr><td>Jeudi</td><td>PF</td><td>TPF</td><td>AF</td><td>PF</td><td>AF</td></tr>
      <tr><td>Vendredi</td><td>AF</td><td>AF</td><td>TF</td><td>TF</td><td>TF</td></tr>
      <tr><td>Samedi</td><td>AF</td><td>AF</td><td>TF</td><td>TF</td><td>AF</td></tr></table>
    <p>Souhaits : Charline repos le lundi ; Tom préfère les après-midi ; Marine veut 2 jours de repos consécutifs (lundi ou samedi) ; Maxence libre le mercredi après-midi ; Romane sans préférence.</p>`,
  questions: [
    { q: '1.1 Réévaluez les besoins humains du secteur textile.', points: 10,
      corrige: `<p><b>Heures de présence en rayon nécessaires</b> (effectif × durée de chaque créneau) :</p>
        <table><tr><th>Jour</th><th>Calcul</th><th>Heures</th></tr>
          <tr><td>Lundi</td><td>2 × 11 h</td><td>22</td></tr>
          <tr><td>Mardi</td><td>3×2 + 3×2 + 2×2 + 2×2 + 2×3</td><td>26</td></tr>
          <tr><td>Mercredi</td><td>3×2 + 2×2 + 3×2 + 3×2 + 4×3</td><td>34</td></tr>
          <tr><td>Jeudi</td><td>2×2 + 1×2 + 3×2 + 2×2 + 3×3</td><td>25</td></tr>
          <tr><td>Vendredi</td><td>3×2 + 3×2 + 4×2 + 4×2 + 4×3</td><td>40</td></tr>
          <tr><td>Samedi</td><td>3×2 + 3×2 + 4×2 + 4×2 + 3×3</td><td>37</td></tr>
          <tr><td colspan="2"><b>Total vente</b></td><td><b>184</b></td></tr></table>
        <p>+ préparation de l’ouverture : 3 salariés × 3 h × 6 jours = 54 h ; + livraison du mercredi : 3 h. <b>Besoin total : 241 heures par semaine.</b></p>
        <p><b>Heures disponibles</b> avec Maxence à temps plein, sans Estelle ni la recrue : Charline 39 + Romane 39 + Tom 35 + Marine 28 + Maxence 35 + Emma 15 + Maya 10 = <b>201 h</b>. Il manque <b>40 h</b>.</p>
        <p>Avec la recrue (35 h) : 236 h, il manque 5 h, que l’annualisation (± 5 %, soit environ 11,8 h) permet d’absorber. Attention au <b>congé de paternité de Tom</b> (25 jours) : il faudra un remplacement temporaire.</p>`,
      bareme: [['Méthode : effectif × durée des créneaux', 2], ['Total vente : 184 h', 2], ['Préparation (54 h) et livraison (3 h) ajoutées : 241 h', 2], ['Heures disponibles : 201 h, écart de 40 h', 2], ['Prise en compte de la recrue, de la modulation et du congé de Tom', 2]] },
    { q: '1.2 Communiquez vos préconisations à Romane.', points: 4,
      corrige: `<p><b>Forme :</b> un courriel ou une note à Romane, avec objet, constat chiffré et propositions.</p>
        <ul><li>Confirmer le recrutement d’un E.L.S. à <b>35 h en CDI</b> : il couvre l’essentiel du manque de 40 h.</li>
          <li>Utiliser la modulation de ± 5 % pour les 5 h restantes, en priorité le vendredi et le samedi (très fréquentés).</li>
          <li>Pendant le congé de Tom : CDD de remplacement, ou heures complémentaires proposées à Marine et à Maya (le matin et le samedi).</li>
          <li>Construire le planning en respectant les contraintes : 3 fermetures pour Charline, 9 h par jour au maximum, 11 h de repos, et les souhaits de chacun (Charline le lundi, Marine deux jours consécutifs, Maxence le mercredi après-midi, Emma en cours le lundi et le mardi).</li></ul>`,
      bareme: [['Forme professionnelle (courriel ou note)', 1], ['Recrutement confirmé et chiffré', 1], ['Solutions pour l’écart restant et pour le congé de Tom', 1], ['Contraintes du planning rappelées', 1]] },
    { q: '2.1 Sélectionnez la ou les candidatures les plus adaptées. Justifiez.', points: 8,
      corrige: `<p><b>Méthode :</b> comparer chaque candidature aux exigences de la fiche de poste d’E.L.S. (mise en rayon, réapprovisionnement, commandes, conseil client, polyvalence, rigueur) dans une grille.</p>
        <table><tr><th>Critère</th><th>Tim M.</th><th>Zoubir N.</th><th>Flavy C.</th></tr>
          <tr><td>Expérience du poste</td><td>Mise en rayon l’été, au rayon frais</td><td>Vente et merchandising, pas E.L.S.</td><td><b>E.L.S. textile, 4 ans</b></td></tr>
          <tr><td>Connaissance du textile</td><td>Non</td><td>Articles de sport</td><td><b>Oui, passionnée de mode</b></td></tr>
          <tr><td>Connaissance de l’enseigne</td><td>Oui (Avermes)</td><td>Non</td><td><b>Oui (réseau Leclerc)</b></td></tr>
          <tr><td>Stabilité probable</td><td>Faible : projet en informatique</td><td>Moyenne : surqualifié</td><td><b>Forte : s’installe à Moulins</b></td></tr></table>
        <p><b>Choix : Flavy C.</b>, immédiatement opérationnelle (procédures et logiciels Leclerc, produits textiles), motivée et durable. <b>Zoubir N.</b> peut être gardé en deuxième choix ou dans le vivier pour un poste d’adjoint plus tard. Tim M. ne correspond pas au poste.</p>`,
      bareme: [['Critères tirés de la fiche de poste', 2], ['Analyse des trois candidatures', 3], ['Choix de Flavy C. justifié', 2], ['Deuxième choix ou suite donnée aux autres', 1]] },
    { q: '3.1 Mesurez et analysez les performances collectives du secteur textile.', points: 12,
      corrige: `<p><b>Chiffre d’affaires</b> (clients × panier moyen) :</p>
        <table><tr><th>Famille</th><th>CA 2023</th><th>CA 2024</th><th>Évolution</th><th>Clients</th></tr>
          <tr><td>Prêt-à-porter</td><td>2 211 540 €</td><td>2 340 975 €</td><td>+5,85 %</td><td>+0,97 %</td></tr>
          <tr><td>Puériculture</td><td>169 977,60 €</td><td>188 178 €</td><td>+10,71 %</td><td>+0,90 %</td></tr>
          <tr><td>Chaussures</td><td>214 889 €</td><td>224 400 €</td><td>+4,43 %</td><td>+0,07 %</td></tr>
          <tr><td><b>Total</b></td><td><b>2 596 406,60 €</b></td><td><b>2 753 553 €</b></td><td><b>+6,05 %</b></td><td>+0,85 %</td></tr></table>
        <p>Objectif 2024 : 2 596 406,60 × 1,07 = 2 778 155 € ; réalisé à <b>99,11 %</b>.</p>
        <table><tr><th>Indicateur 2024</th><th>Secteur</th><th>Norme</th></tr>
          <tr><td>CA par m² (÷ 475)</td><td>5 796,95 €</td><td>3 500 €</td></tr>
          <tr><td>CA par heure (218,5 h × 47 semaines)</td><td>268,13 €</td><td>195 €</td></tr>
          <tr><td>CA par employé (8 personnes)</td><td>344 194 €</td><td>250 000 €</td></tr>
          <tr><td>Contribution au CA du magasin (2023)</td><td>2,26 %</td><td>2,5 %</td></tr></table>
        <p><b>Analyse :</b> la productivité est très supérieure aux normes, ce qui confirme une équipe en sous-effectif. Mais la croissance (+6,05 %) n’atteint pas l’objectif de 7 %, et le textile pèse moins que dans le réseau. La hausse vient presque uniquement du <b>panier moyen</b> : la fréquentation stagne (+0,85 %) et le nombre d’articles par client est stable (1,88 en prêt-à-porter). Les chaussures sont la famille la plus faible.</p>`,
      bareme: [['CA par famille 2023 et 2024', 2], ['Évolutions et taux de réalisation (99,11 %)', 2], ['Ratios comparés aux normes (m², heure, employé, contribution)', 4], ['Analyse : panier moyen, fréquentation, sous-effectif, chaussures', 4]] },
    { q: '3.2 Proposez des actions managériales pour améliorer les performances de l’équipe.', points: 6,
      corrige: `<ul><li><b>Fixer des objectifs SMART</b> par famille et par personne lors des entretiens annuels, et afficher les résultats chaque semaine (tableau de bord partagé).</li>
          <li><b>Animer</b> l’équipe : challenge sur la vente additionnelle (chaussures, accessoires) pour augmenter le nombre d’articles par client, avec une récompense.</li>
          <li><b>Former</b> l’équipe au conseil client et à la vente complémentaire, et confier le tutorat de la recrue et d’Emma à Romane.</li>
          <li><b>Remotiver Marine</b> : entretien individuel, lui confier une responsabilité (référente chaussures) pour qu’elle se sente concernée.</li>
          <li><b>Déléguer</b> à Maxence, qui prend des initiatives (animations commerciales, implantation).</li></ul>
        <p>Chaque action est suivie par un indicateur : CA par famille, articles par client, taux de réalisation des objectifs.</p>`,
      bareme: [['Objectifs et suivi des résultats', 1.5], ['Animation ou stimulation de l’équipe', 1.5], ['Formation ou tutorat', 1], ['Actions individuelles reliées aux salariés (Marine, Maxence)', 1], ['Indicateurs de suivi', 1]] }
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

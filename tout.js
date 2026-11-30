// Fichier généré par scripts/publier.js : ne pas modifier, modifier les fichiers d’origine (data/*.js et code).

// ===== data/matieres.js =====
// Registre des matières, fiches et visuels.
// R.fiche({...})  : ajoute une fiche
// R.visuel({...}) : ajoute un visuel (image dans le dossier visuels/<matiere>/)
var R = {
  matieres: [
    { id: 'drcv',       code: 'E5', nom: 'DRCV',                     long: 'Développement de la relation client et vente conseil', couleur: '#2f5fb3' },
    { id: 'adoc',       code: 'E6', nom: 'ADOC',                     long: 'Animation et dynamisation de l’offre commerciale', couleur: '#c8742a' },
    { id: 'management', code: 'E8',  nom: 'Management',               long: 'Management de l’équipe commerciale',              couleur: '#1d6b6b' },
    { id: 'gestion',    code: 'E7',  nom: 'Gestion opérationnelle',   long: 'Assurer la gestion opérationnelle',                   couleur: '#6b4fa0' },
    { id: 'anglais',    code: 'E2',  nom: 'Anglais',                  long: 'Langue vivante étrangère : anglais professionnel',     couleur: '#b03a48' }
  ],
  fiches: [],
  visuels: [],
  fiche: function (f) { this.fiches.push(f); },
  visuel: function (v) { this.visuels.push(v); },
  // Un PDF découpé en images : visuels/<matiere>/<prefixe>-01.webp, -02.webp…
  // pages : [légende, id de fiche (facultatif), image (facultatif, ex. 'fmr-03')] dans l'ordre d'affichage.
  // Sans image, la page prend le numéro de sa position. pdf : un lien, ou une liste de [libellé, lien].
  diaporama: function (d) {
    var self = this;
    d.pages.forEach(function (p, i) {
      var nom = p[2] || d.prefixe + '-' + (i < 9 ? '0' : '') + (i + 1);
      self.visuels.push({
        matiere: d.matiere, groupe: d.groupe, pdf: d.pdf, annee: d.annee || 2,
        src: 'visuels/' + d.matiere + '/' + nom + '.webp',
        mini: 'visuels/' + d.matiere + '/mini/' + nom + '.webp', // miniature 400 px
        legende: p[0], fiche: p[1]
      });
    });
  }
};
;

// ===== data/drcv.js =====
// DRCV (E5) : développement de la relation client et vente conseil

R.fiche({
  id: 'vente-conseil',
  matiere: 'drcv',
  titre: 'La vente conseil : étapes, SONCASE, CAP',
  resume: 'Les 5 étapes de la vente, les mobiles d’achat SONCASE et l’argumentation CAP.',
  date: '2026-09-03',
  contenu: `
    <h2>SONCASE : les motivations d'achat</h2>
    <div class="cartes">
      <div><b>S</b><p><b>Sécurité</b> : être rassuré, éviter un risque.</p></div>
      <div><b>O</b><p><b>Orgueil</b> : se valoriser, être reconnu.</p></div>
      <div><b>N</b><p><b>Nouveauté</b> : avoir la dernière innovation.</p></div>
      <div><b>C</b><p><b>Confort</b> : se simplifier la vie.</p></div>
      <div><b>A</b><p><b>Argent</b> : faire une bonne affaire.</p></div>
      <div><b>S</b><p><b>Sympathie</b> : une relation agréable, de la confiance.</p></div>
      <div><b>E</b><p><b>Écologie</b> : un achat responsable.</p></div>
    </div>
    <div class="retenir">
      <b>En E6 (ADOC)</b> : SONCASE s'utilise en direct, avec le client.<br>
      <b>En E5 (DRCV)</b> : il sert à analyser la clientèle et à justifier ses choix.
    </div>

    <h2>Le cycle de vente</h2>
    <ol class="etapes">
      <li><b>Prise de contact</b><p>Sourire, salutation, mise en confiance. Les premières secondes donnent le ton de toute la vente.</p></li>
      <li><b>Découverte des besoins</b><p>Questions ouvertes, écoute active, reformulation. On repère aussi les mobiles SONCASE du client.</p></li>
      <li><b>Argumentation</b><p>Présenter le produit à partir des besoins découverts, avec la méthode CAP.</p></li>
      <li><b>Traitement des objections</b><p>Répondre aux freins du client avec la méthode REPO.</p></li>
      <li><b>Conclusion</b><p>Proposer de conclure, faire une vente additionnelle, prendre congé.</p></li>
    </ol>
    <p>Une sixième étape est possible : <b>le suivi et la fidélisation</b>.</p>
    <div data-anim="cycle"></div>

    <h2>CAP : construire un argument</h2>
    <ol class="etapes">
      <li><b>Caractéristique</b><p>Ce qu'est le produit, un fait technique. Ex. « Cette veste est en Gore-Tex. »</p></li>
      <li><b>Avantage</b><p>Ce que ça apporte au client. Ex. « Vous resterez au sec même sous une forte pluie. »</p></li>
      <li><b>Preuve</b><p>Ce qui le démontre : test, avis, label, démonstration. Ex. « Regardez, l'eau glisse dessus. »</p></li>
    </ol>
    <div data-anim="cap"></div>
  `
});

R.fiche({
  id: 'repo',
  matiere: 'drcv',
  titre: 'Traiter une objection : REPO',
  resume: 'Reformuler, Énoncer, Prouver, Ouvrir.',
  date: '2026-09-01',
  contenu: `
    <p>Pour répondre à une question ou à une objection du client.</p>
    <ol class="etapes">
      <li><b>Reformuler</b><p>Redire l'objection avec ses mots pour montrer qu'on l'a comprise. Ex. « Si je comprends bien, vous trouvez ce modèle un peu cher ? »</p></li>
      <li><b>Énoncer</b><p>Donner la réponse : l'argument qui lève le frein. Ex. « Il est garanti 5 ans au lieu de 2. »</p></li>
      <li><b>Prouver</b><p>Appuyer ce qu'on avance : chiffre, démonstration, avis client. Ex. « C'est écrit sur la fiche produit. »</p></li>
      <li><b>Ouvrir</b><p>Vérifier que le client est convaincu et relancer la vente. Ex. « Ça vous rassure ? »</p></li>
    </ol>
  `
});

R.fiche({
  id: 'reclamations',
  matiere: 'drcv',
  titre: 'Réclamations et garanties',
  resume: 'Les 7 étapes du traitement, les 4 profils de clients, les garanties commerciales.',
  date: '2026-09-24',
  contenu: `
    <h2>Les types de réclamations</h2>
    <ul>
      <li><b>Produit</b> : produit périmé, défectueux, non conforme.</li>
      <li><b>Prix</b> : écart entre le prix affiché et le prix en caisse.</li>
      <li><b>Service</b> : attente, accueil, livraison, SAV.</li>
    </ul>

    <h2>Traiter une réclamation</h2>
    <ol class="etapes">
      <li><b>Accueillir</b><p>Rester calme et souriant, isoler le client si besoin pour ne pas gêner les autres.</p></li>
      <li><b>Écouter</b><p>Laisser le client tout dire sans l'interrompre.</p></li>
      <li><b>Reformuler</b><p>Redire le problème pour montrer qu'on a compris et vérifier les faits.</p></li>
      <li><b>S'excuser</b><p>S'excuser pour la gêne, sans accuser un collègue ni le client.</p></li>
      <li><b>Proposer une solution</b><p>Échange, remboursement, geste commercial, selon les règles du magasin.</p></li>
      <li><b>Corriger la cause</b><p>Retirer le produit, corriger l'étiquette, prévenir le responsable pour que ça ne recommence pas.</p></li>
      <li><b>Clôturer</b><p>Vérifier que le client est satisfait et le remercier.</p></li>
    </ol>

    <h2>Les 4 profils de clients</h2>
    <div class="cartes">
      <div><b>Affectif</b><p>Émotif, se sent personnellement touché. Il veut être écouté, compris, rassuré.</p></div>
      <div><b>Sincère</b><p>Calme, de bonne foi. Il veut une solution rapide et juste.</p></div>
      <div><b>Procédurier</b><p>Connaît ses droits, cite la loi. Il veut le respect strict des règles et des écrits.</p></div>
      <div><b>Opportuniste</b><p>Exagère pour obtenir le geste commercial maximum. Rester ferme et poli, appliquer les règles du magasin.</p></div>
    </div>

    <h2>Garanties légales et commerciales</h2>
    <table>
      <tr><th></th><th>Garantie légale</th><th>Garantie commerciale</th></tr>
      <tr><td>Obligatoire ?</td><td>Oui, imposée par la loi</td><td>Non, proposée par l'enseigne ou la marque</td></tr>
      <tr><td>Exemples</td><td>Conformité (2 ans), vices cachés</td><td>Satisfait ou remboursé, garantie fraîcheur, extension de garantie</td></tr>
      <tr><td>Rôle</td><td>Protéger le consommateur</td><td>Rassurer, se différencier, fidéliser</td></tr>
    </table>
    <p class="exemple"><b>Exemples Carrefour :</b> garantie fraîcheur, satisfait ou remboursé sur les MDD, Filière Qualité Carrefour.</p>
    <div class="retenir">Les garanties commerciales s'ajoutent aux garanties légales obligatoires, elles ne les remplacent jamais.</div>
  `
});

R.fiche({
  id: 'numerique',
  matiere: 'drcv',
  titre: 'Impact du numérique : les définitions',
  resume: 'Phygital, omnicanal, pure player, marketplace, désintermédiation… (vient du CEJM).',
  date: '2026-09-03',
  contenu: `
    <div class="cartes">
      <div><b>Transformation digitale</b><p>Intégrer le numérique dans toute l'entreprise.</p></div>
      <div><b>Plateformisation</b><p>Activité organisée autour de plateformes numériques.</p></div>
      <div><b>Phygital</b><p>Mélange du magasin physique et des outils digitaux.</p></div>
      <div><b>Pure player</b><p>Entreprise présente uniquement en ligne.</p></div>
      <div><b>Stratégie omnicanale</b><p>Canaux connectés pour un parcours client fluide.</p></div>
      <div><b>Click and collect</b><p>Commande en ligne, retrait en magasin.</p></div>
      <div><b>Marketplace</b><p>Place de marché en ligne qui regroupe des vendeurs.</p></div>
      <div><b>Désintermédiation</b><p>Suppression des intermédiaires.</p></div>
      <div><b>Réintermédiation</b><p>Retour de nouveaux intermédiaires (plateformes).</p></div>
    </div>
    <p class="exemple"><b>Cas CEJM :</b> un magasin indépendant face à Amazon passe au phygital pour rester dans la course.</p>
  `
});

R.fiche({
  id: 'experience-achat',
  matiere: 'drcv',
  titre: 'Les 4 tendances de l’expérience d’achat',
  resume: 'Parcours optimisé, IA, personnalisation, autonomie du client. Exemple Nespresso.',
  date: '2026-09-16',
  contenu: `
    <ol class="etapes" data-libre>
      <li><b>Optimiser le parcours d'achat</b><p>Moins de friction, plus de fluidité entre le web et le magasin.</p></li>
      <li><b>IA de plus en plus présente et performante</b><p>Recommandations, chatbots, prévision des besoins.</p></li>
      <li><b>Personnalisation</b><p>Offres et conseils adaptés à chaque client.</p></li>
      <li><b>Autonomie du client</b><p>Self-scanning, bornes, click and collect : le client avance seul quand il le veut.</p></li>
    </ol>
    <p class="exemple"><b>Exemple Nespresso :</b> le Club Nespresso est son atout de fidélisation, à analyser avec ces 4 tendances.</p>
  `
});

R.visuel({ matiere: 'drcv', groupe: 'Relation client et vente', src: 'visuels/drcv/relation-client-01.webp', legende: 'Relation client et vente : sommaire' });

R.diaporama({
  matiere: 'drcv', groupe: 'CEJM et expérience d’achat', prefixe: 'cejm', pdf: 'visuels/drcv/cejm-experience-achat.pdf',
  pages: [
    ['CEJM et expérience d’achat : sommaire'],
    ['Les définitions à connaître', 'numerique'],
    ['Les 4 tendances de l’expérience d’achat', 'experience-achat']
  ]
});
;

// ===== data/adoc.js =====
// ADOC (E6) : animation et dynamisation de l'offre commerciale
// Les 5 compétences du bloc 2, d'après les fiches de compétences du cours.
// Chaque fiche reprend la fiche du prof, puis ajoute « Pour aller plus loin » (notions classiques du BTS MCO).

R.fiche({
  id: 'adoc-offre',
  annee: 1, matiere: 'adoc',
  titre: 'Élaborer et adapter l’offre de produits et de services',
  resume: 'Analyser la demande, analyser l’offre existante, construire et adapter l’offre en 4 axes.',
  date: '2026-11-20',
  contenu: `
    <p>Élaborer et adapter <b>en continu</b> l’offre de produits et de services est essentiel pour rester compétitif sur un marché qui change sans cesse.</p>

    <h2>Les 3 savoir-faire de la compétence</h2>
    <div class="cartes">
      <div><b>Analyser la demande</b><p>Comprendre les besoins et attentes des clients : collecter, traiter et interpréter des données pour anticiper les tendances et adapter l’offre.</p></div>
      <div><b>Analyser l’offre existante</b><p>Évaluer les produits et services déjà proposés pour repérer leurs points forts, leurs faiblesses et les pistes d’amélioration.</p></div>
      <div><b>Construire et/ou adapter l’offre</b><p>Ajuster produits et services aux attentes des clients, aux évolutions du marché, à la concurrence et aux objectifs commerciaux.</p></div>
    </div>

    <h2>Analyser la demande</h2>
    <p class="situation"><b>Cas du cours :</b> tu travailles dans un magasin de vêtements et tu remarques une hausse de la demande de vêtements de sport haut de gamme. Comment l’analyser pour adapter ton offre ?</p>
    <details class="correction"><summary>Voir la réponse</summary>
      <ul>
        <li>Collecter les <b>données de ventes passées</b> (quels articles, quelles périodes, quelle évolution).</li>
        <li>Examiner les <b>tendances actuelles</b> de la mode sportive.</li>
        <li>Mener des <b>enquêtes auprès des clients</b> pour comprendre leurs préférences.</li>
      </ul>
      <p>Cette analyse guide l’ajustement de l’offre vers les besoins croissants du marché.</p>
    </details>

    <h2>Analyser l’offre existante</h2>
    <p class="exemple"><b>Exemple du cours :</b> un magasin de vêtements examine les tendances de vente de chaque article, les retours des clients et les performances de chaque marque ou ligne. Il repère les produits qui marchent et ceux qui déçoivent.</p>
    <p>Ce qu’il peut en tirer :</p>
    <ul>
      <li><b>mettre en avant</b> les articles les plus populaires ;</li>
      <li><b>ajuster les prix ou les promotions</b> pour relancer les ventes ;</li>
      <li><b>retirer ou remplacer</b> les articles peu performants, pour libérer de l’espace et mieux satisfaire la clientèle.</li>
    </ul>

    <h2>Construire et/ou adapter l’offre : les 4 axes</h2>
    <ol class="etapes">
      <li><b>Analyse de l’environnement</b><p>Repérer les tendances du marché, les comportements des consommateurs et la concurrence.</p></li>
      <li><b>Définition de l’offre</b><p>Sélectionner les produits selon les attentes des clients et les contraintes internes.</p></li>
      <li><b>Adaptation de l’offre</b><p>Ajuster l’assortiment selon les performances commerciales et les retours clients.</p></li>
      <li><b>Pilotage de l’offre</b><p>Optimiser les ventes avec des actions de merchandising et des stratégies de prix.</p></li>
    </ol>

    <h2>Pour aller plus loin</h2>
    <p>Notions classiques du BTS MCO, utiles pour enrichir tes réponses (elles ne figurent pas sur la fiche du prof).</p>
    <div class="cartes">
      <div><b>Sources internes</b><p>Ventes en caisse, carte de fidélité, fichier clients, remontées des vendeurs, avis et réclamations.</p></div>
      <div><b>Sources externes</b><p>INSEE, études de marché, presse professionnelle, panels, observation des concurrents.</p></div>
      <div><b>Largeur de l’assortiment</b><p>Nombre de besoins (familles de produits) couverts.</p></div>
      <div><b>Profondeur de l’assortiment</b><p>Nombre de références proposées pour un même besoin.</p></div>
      <div><b>Services associés</b><p>Ce qui complète le produit : livraison, retouches, conseil, click and collect, SAV.</p></div>
    </div>
  `
});

R.fiche({
  id: 'adoc-organiser',
  annee: 1, matiere: 'adoc',
  titre: 'Organiser l’espace commercial',
  resume: 'Agencer, garantir la disponibilité, maintenir un espace attractif, respecter l’enseigne et la réglementation.',
  date: '2026-11-20',
  contenu: `
    <p>Organiser un espace commercial, c’est planifier la disposition des <b>produits</b>, des <b>allées</b> et des <b>zones</b> où les clients interagissent. C’est aussi rendre le magasin agréable à regarder, pour offrir une bonne expérience et développer le chiffre d’affaires.</p>

    <h2>Les 5 savoir-faire de la compétence</h2>
    <ol class="etapes">
      <li><b>Agencer l’espace commercial</b><p>Disposer judicieusement produits, rayonnages et zones d’exposition pour optimiser la visibilité, la circulation des clients et la mise en valeur des articles.</p></li>
      <li><b>Garantir la disponibilité de l’offre</b><p>S’assurer en permanence que les produits sont en stock et en rayon : niveaux de stock, réapprovisionnements, prévisions de la demande.</p></li>
      <li><b>Maintenir un espace opérationnel et attractif</b><p>Un magasin propre, ordonné et attrayant, entretenu régulièrement, dont l’agencement suit les promotions et les saisons.</p></li>
      <li><b>Respecter les préconisations de l’enseigne</b><p>Appliquer les directives, les valeurs et les standards de l’enseigne, pour rester cohérent avec sa vision et ses normes.</p></li>
      <li><b>Respecter la réglementation, l’hygiène et la sécurité</b><p>Appliquer les lois commerciales et les normes d’hygiène et de sécurité : un fonctionnement légal, sûr et conforme.</p></li>
    </ol>

    <h2>Exercice du cours</h2>
    <p class="situation">Tu diriges une boutique de vêtements et la demande de vêtements <b>durables et éthiques</b> est forte. Propose une réorganisation de ce rayon (agencement, signalétique, présentation visuelle) et explique ce qu’elle apporte.</p>
    <details class="correction"><summary>Voir la réponse</summary>
      <ul>
        <li><b>Une zone dédiée</b> aux vêtements durables, avec des rayonnages clairement étiquetés.</li>
        <li><b>Les meilleures ventes et les nouveautés</b> aux emplacements stratégiques, pour une visibilité maximale.</li>
        <li><b>Une signalétique accrocheuse</b> qui explique les qualités éthiques : matières durables, production respectueuse de l’environnement.</li>
        <li><b>Un espace ouvert</b> et facile à parcourir, qui invite à découvrir toute la gamme.</li>
      </ul>
      <p>Résultat : l’offre répond à la demande croissante et l’expérience d’achat devient plus engageante et plus « consciente ».</p>
    </details>

    <h2>Pour aller plus loin</h2>
    <p>Notions classiques du BTS MCO, utiles pour enrichir tes réponses (elles ne figurent pas sur la fiche du prof).</p>
    <div data-anim="zones"></div>
    <div class="cartes">
      <div><b>Zone chaude</b><p>Endroit naturellement très fréquenté (entrée, allée centrale, caisses, têtes de gondole).</p></div>
      <div><b>Zone froide</b><p>Endroit peu fréquenté (fond de magasin, angles) : on la « réchauffe » avec des produits d’appel ou de l’éclairage.</p></div>
      <div><b>Circuit client</b><p>Le chemin que l’agencement fait suivre au client pour lui faire voir le plus d’offre possible.</p></div>
      <div><b>Niveau des yeux</b><p>Le niveau de présentation qui vend le plus : on y place les produits à forte marge ou à mettre en avant.</p></div>
      <div><b>Facing</b><p>Nombre de produits identiques visibles de face en rayon.</p></div>
      <div><b>Rupture</b><p>Produit absent du rayon : vente perdue et client déçu.</p></div>
      <div><b>Sécurité d’un ERP</b><p>Issues de secours dégagées, extincteurs accessibles, allées praticables, accessibilité aux personnes handicapées.</p></div>
    </div>
  `
});

R.fiche({
  id: 'adoc-performances',
  annee: 1, matiere: 'adoc',
  titre: 'Développer les performances de l’espace commercial',
  resume: 'Mettre en valeur les produits, optimiser l’implantation, animations et opérations promotionnelles.',
  date: '2026-11-20',
  contenu: `
    <p>Il s’agit d’optimiser la façon dont les produits sont <b>présentés et vendus</b> : agencement stratégique, expériences attractives pour les clients, techniques pour augmenter les performances de l’espace. Objectif : plus d’impact visuel et des opérations commerciales plus efficaces.</p>

    <h2>Les savoir-faire de la compétence</h2>
    <div class="cartes">
      <div><b>Mettre en valeur les produits</b><p>Les présenter de façon attractive, avec des techniques visuelles et des informations utiles, pour éveiller l’intérêt des clients.</p></div>
      <div><b>Optimiser l’implantation de l’offre</b><p>Disposer stratégiquement les produits pour maximiser leur visibilité, faciliter la circulation et stimuler les ventes.</p></div>
      <div><b>Proposer et organiser des animations commerciales</b><p>Événements ou activités spéciales pour attirer les clients, créer une ambiance dynamique et promouvoir les produits.</p></div>
      <div><b>Proposer et organiser des opérations promotionnelles</b><p>Réductions, offres spéciales ou programmes de fidélité, pour stimuler les ventes et fidéliser la clientèle.</p></div>
    </div>
    <p>Comme pour l’organisation de l’espace, tout cela se fait en <b>respectant les préconisations de l’enseigne</b> et la <b>réglementation, l’hygiène et la sécurité</b>.</p>
    <div class="attention"><b>Animation ou promotion ?</b> L’animation crée un événement et une ambiance (démonstration, atelier, dégustation). L’opération promotionnelle offre un avantage concret au client (réduction, lot, cadeau, points de fidélité). Les deux se combinent souvent.</div>

    <h2>Exercice du cours</h2>
    <p class="situation">Même cas que pour l’organisation de l’espace : la boutique veut développer le rayon des vêtements durables. Comment rendre ce rayon plus performant ?</p>
    <details class="correction"><summary>Voir la réponse</summary>
      <p>Zone dédiée et bien étiquetée, meilleures ventes et nouveautés aux emplacements stratégiques, signalétique qui explique les qualités éthiques, espace ouvert et facile à parcourir. On peut y ajouter une <b>animation</b> (atelier réparation ou upcycling) et une <b>opération promotionnelle</b> (reprise d’un ancien vêtement contre un bon d’achat).</p>
    </details>

    <h2>Pour aller plus loin</h2>
    <p>Notions classiques du BTS MCO, utiles pour enrichir tes réponses (elles ne figurent pas sur la fiche du prof).</p>
    <div class="cartes">
      <div><b>Tête de gondole</b><p>Extrémité d’un rayon, très visible : emplacement idéal pour une promotion.</p></div>
      <div><b>Merchandising</b><p>Ensemble des techniques pour présenter le bon produit, au bon endroit, au bon moment, en bonne quantité, au bon prix.</p></div>
      <div><b>Animations courantes</b><p>Démonstration, dégustation, atelier, jeu concours, journée à thème, événement saisonnier.</p></div>
      <div><b>Promotions courantes</b><p>Réduction de prix, lot, produit en plus, deuxième à moitié prix, bon d’achat, cumul de points de fidélité.</p></div>
      <div><b>CA au m²</b><p>Chiffre d’affaires ÷ surface de vente : mesure la performance de l’espace.</p></div>
    </div>
  `
});

R.fiche({
  id: 'adoc-communication',
  annee: 1, matiere: 'adoc',
  titre: 'Concevoir et mettre en place la communication commerciale',
  resume: 'Communication sur le lieu de vente, communication externe, réseaux sociaux et outils numériques.',
  date: '2026-11-20',
  contenu: `
    <p>Élaborer et déployer des <b>stratégies de communication efficaces</b> pour promouvoir un produit ou un service.</p>

    <h2>Les 3 savoir-faire de la compétence</h2>
    <div class="cartes">
      <div><b>Communication sur le lieu de vente</b><p>Créer des supports visuels (affiches, étiquettes, présentoirs) pour informer et influencer les clients dans le magasin.</p></div>
      <div><b>Communication externe</b><p>Campagnes publicitaires, annonces ou événements promotionnels pour toucher un public plus large hors du magasin et renforcer la visibilité de la marque.</p></div>
      <div><b>Réseaux sociaux et outils numériques</b><p>Créer du contenu attrayant, interagir avec les clients et mener des actions de marketing digital pour optimiser la présence en ligne.</p></div>
    </div>
    <p class="exemple"><b>En résumé (conclusion du cours) :</b> des messages clairs et percutants, les bons supports, les bons canaux, pour atteindre les objectifs fixés.</p>

    <h2>Construire une action de communication</h2>
    <ol class="etapes">
      <li><b>Objectif</b><p>Faire connaître, faire aimer ou faire agir (venir, acheter).</p></li>
      <li><b>Cible</b><p>À qui s’adresse le message : clients fidèles, nouveaux clients, une tranche d’âge…</p></li>
      <li><b>Message</b><p>Une idée claire et percutante.</p></li>
      <li><b>Supports et canaux</b><p>Lieu de vente, externe, numérique, choisis selon la cible et le budget.</p></li>
      <li><b>Planning et budget</b><p>Quand, combien, qui fait quoi.</p></li>
      <li><b>Évaluation</b><p>Mesurer les retombées pour améliorer la prochaine action.</p></li>
    </ol>
    <p>Cette démarche n’est pas sur la fiche du prof : c’est la méthode classique pour structurer une réponse à l’oral.</p>

    <h2>Pour aller plus loin</h2>
    <div class="cartes">
      <div><b>PLV</b><p>Publicité sur le lieu de vente : présentoirs, stop-rayons, kakémonos, écrans.</p></div>
      <div><b>ILV</b><p>Information sur le lieu de vente : signalétique, étiquettes, panneaux de rayon.</p></div>
      <div><b>Vitrine</b><p>Premier support de communication du magasin, vu depuis la rue.</p></div>
      <div><b>Supports externes</b><p>Prospectus, presse et radio locales, affichage, partenariats, événements hors magasin.</p></div>
      <div><b>Supports numériques</b><p>Réseaux sociaux, site, application, newsletter, SMS, fiche Google.</p></div>
      <div><b>RGPD et prospection</b><p>Pour envoyer un e-mail ou un SMS commercial à un particulier, il faut en principe son consentement préalable.</p></div>
    </div>
  `
});

R.fiche({
  id: 'adoc-evaluer',
  annee: 1, matiere: 'adoc',
  titre: 'Évaluer l’action commerciale',
  resume: 'Analyser l’impact des actions menées, proposer des axes d’amélioration, indicateurs utiles.',
  date: '2026-11-20',
  contenu: `
    <p>Analyser de façon <b>critique</b> les actions menées pour promouvoir un produit ou un service, et proposer des pistes d’amélioration.</p>

    <h2>Les 2 savoir-faire de la compétence</h2>
    <ol class="etapes">
      <li><b>Analyser l’impact des actions mises en œuvre</b><p>Évaluer les résultats et les retombées : ventes, notoriété de la marque, satisfaction client.</p></li>
      <li><b>Proposer des axes d’amélioration ou de développement</b><p>Repérer ce qui peut être optimisé et recommander des ajustements : méthodes, canaux de communication, offres promotionnelles.</p></li>
    </ol>
    <p class="exemple"><b>Conclusion du cours :</b> examiner le rendement des actions passées, en tirer des enseignements concrets, et formuler des suggestions pour améliorer en continu les performances de l’offre.</p>

    <h2>Les trois angles d’analyse du cours</h2>
    <div class="cartes">
      <div><b>Les ventes</b><p>L’action a-t-elle fait vendre plus ?</p></div>
      <div><b>La notoriété</b><p>L’enseigne ou la marque est-elle plus connue ?</p></div>
      <div><b>La satisfaction client</b><p>Les clients ont-ils apprécié ?</p></div>
    </div>

    <h2>Pour aller plus loin : les indicateurs</h2>
    <p>Notions classiques du BTS MCO, utiles pour chiffrer ton évaluation (elles ne figurent pas sur la fiche du prof).</p>
    <table>
      <tr><th>Indicateur</th><th>Calcul</th></tr>
      <tr><td>Évolution du CA</td><td>(CA pendant l’action − CA de référence) ÷ CA de référence × 100</td></tr>
      <tr><td>Fréquentation</td><td>Nombre de visiteurs pendant l’action</td></tr>
      <tr><td>Taux de transformation</td><td>Nombre d’acheteurs ÷ nombre de visiteurs × 100</td></tr>
      <tr><td>Panier moyen</td><td>CA ÷ nombre de tickets de caisse</td></tr>
      <tr><td>Rentabilité de l’action</td><td>Marge supplémentaire générée − coût de l’action</td></tr>
      <tr><td>Retombées numériques</td><td>Abonnés gagnés, vues, partages, clics</td></tr>
    </table>
    <div data-anim="entonnoir"></div>
    <p>Ces chiffres viennent de l’étude de cas <a href="#/cas/sporttours-semaine-trail">Sport’Tours : dynamiser le rayon trail</a>.</p>
    <div class="attention">Un indicateur seul ne dit rien : compare-le à l’<b>objectif fixé</b> et à une <b>période de référence</b> (la même semaine l’an dernier, par exemple). Puis rédige en trois temps : fait, sens, recommandation.</div>
  `
});

// Les fiches de compétences du prof, découpées en diapos.
R.diaporama({
  annee: 1, matiere: 'adoc', groupe: 'Élaborer et adapter l’offre', prefixe: 'offre', pdf: 'visuels/adoc/adoc-offre.pdf',
  pages: [
    ['Élaborer et adapter l’offre', 'adoc-offre'],
    ['1. Analyser la demande', 'adoc-offre'],
    ['Question : la demande de vêtements de sport', 'adoc-offre'],
    ['Réponse : comment analyser la demande', 'adoc-offre'],
    ['2. Analyser l’offre existante', 'adoc-offre'],
    ['Exemple : le magasin de vêtements', 'adoc-offre'],
    ['3. Construire et adapter l’offre : 4 axes', 'adoc-offre']
  ]
});
R.diaporama({
  annee: 1, matiere: 'adoc', groupe: 'Organiser l’espace commercial', prefixe: 'organiser', pdf: 'visuels/adoc/adoc-organiser.pdf',
  pages: [
    ['Organiser l’espace commercial', 'adoc-organiser'],
    ['Les 5 savoir-faire', 'adoc-organiser'],
    ['1. Agencer l’espace commercial', 'adoc-organiser'],
    ['2. Garantir la disponibilité de l’offre', 'adoc-organiser'],
    ['3. Maintenir un espace opérationnel et attractif', 'adoc-organiser'],
    ['4. Respecter les préconisations de l’enseigne', 'adoc-organiser'],
    ['5. Réglementation, hygiène et sécurité', 'adoc-organiser'],
    ['Exercice : les vêtements durables', 'adoc-organiser'],
    ['Réponse', 'adoc-organiser']
  ]
});
R.diaporama({
  annee: 1, matiere: 'adoc', groupe: 'Développer les performances', prefixe: 'performances', pdf: 'visuels/adoc/adoc-performances.pdf',
  pages: [
    ['Développer les performances de l’espace commercial', 'adoc-performances'],
    ['Les savoir-faire', 'adoc-performances'],
    ['1. Mettre en valeur les produits', 'adoc-performances'],
    ['2. Optimiser l’implantation de l’offre', 'adoc-performances'],
    ['3. Animations commerciales', 'adoc-performances'],
    ['4. Opérations promotionnelles', 'adoc-performances'],
    ['Respecter les préconisations de l’enseigne', 'adoc-performances'],
    ['Réglementation, hygiène et sécurité', 'adoc-performances'],
    ['Exercice : les vêtements durables', 'adoc-performances'],
    ['Réponse', 'adoc-performances']
  ]
});
R.diaporama({
  annee: 1, matiere: 'adoc', groupe: 'Communication commerciale', prefixe: 'communication', pdf: 'visuels/adoc/adoc-communication.pdf',
  pages: [
    ['Concevoir et mettre en place la communication', 'adoc-communication'],
    ['Les 3 savoir-faire', 'adoc-communication'],
    ['1. Communication sur le lieu de vente', 'adoc-communication'],
    ['2. Communication externe', 'adoc-communication'],
    ['3. Réseaux sociaux et outils numériques', 'adoc-communication'],
    ['Conclusion', 'adoc-communication']
  ]
});
R.diaporama({
  annee: 1, matiere: 'adoc', groupe: 'Évaluer l’action commerciale', prefixe: 'evaluer', pdf: 'visuels/adoc/adoc-evaluer.pdf',
  pages: [
    ['Évaluer l’action commerciale', 'adoc-evaluer'],
    ['Les 2 savoir-faire', 'adoc-evaluer'],
    ['1. Analyser l’impact des actions', 'adoc-evaluer'],
    ['2. Proposer des axes d’amélioration', 'adoc-evaluer'],
    ['Conclusion', 'adoc-evaluer']
  ]
});
;

// ===== data/management.js =====
// Management de l'équipe commerciale (E8)

R.fiche({
  id: 'formation',
  matiere: 'management',
  titre: 'La formation des salariés',
  resume: 'Obligation de l’employeur, besoins, matrice des compétences, modalités, plan et coût, évaluation.',
  date: '2026-10-07',
  contenu: `
    <div class="retenir">C'est une <b>obligation de l'employeur</b> (art. L6321-1 du Code du travail) : adapter les salariés à leur poste et maintenir leur capacité à occuper un emploi.</div>
    <ol class="etapes">
      <li><b>Identifier les besoins</b><p>Besoins individuels et collectifs : l'écart entre les compétences actuelles et celles attendues, vendeur par vendeur.</p></li>
      <li><b>Choisir les modalités</b><p>Interne, externe ou à distance (synchrone ou asynchrone).</p></li>
      <li><b>Construire le plan</b><p>Toutes les actions de formation prévues sur l'année, avec leur coût.</p></li>
      <li><b>Évaluer</b><p>À chaud, à la fin de la formation, puis à froid, quelque temps après.</p></li>
    </ol>

    <h2>1. Repérer et hiérarchiser les besoins</h2>
    <div class="cartes">
      <div><b>Ce qui crée un besoin</b><p>Nouvelle concurrence, nouvelle méthode de vente, nouveaux modes de consommation, lancement d'un nouveau produit.</p></div>
      <div><b>Outils de repérage</b><p>Entretien régulier avec le salarié, observation sur le poste (accueil, écoute, conseil), entretien professionnel (évolution).</p></div>
    </div>
    <h3>La matrice des compétences</h3>
    <p>Elle sert à hiérarchiser les actions de formation.</p>
    <table>
      <tr><th>Niveau du salarié</th><th>Action</th></tr>
      <tr><td>Maîtrisée</td><td>Pas de formation prioritaire</td></tr>
      <tr><td>Partiellement maîtrisée</td><td>Formation ou accompagnement ciblé</td></tr>
      <tr><td>Non maîtrisée (nouvelle)</td><td>Formation à prévoir</td></tr>
    </table>

    <h2>2. Les modalités</h2>
    <table>
      <tr><th>Modalité</th><th>Principe</th><th>À retenir</th></tr>
      <tr><td>Interne</td><td>Formateur salarié de l'entreprise</td><td>Connaît l'entreprise, adaptée aux besoins, coût modéré</td></tr>
      <tr><td>Externe</td><td>Organisme de formation, en présentiel</td><td>Experts pédagogues ; bien cadrer activité, problématique, durée, lieu, budget</td></tr>
      <tr><td>À distance, synchrone</td><td>Tous connectés au même moment</td><td>Formation sur le lieu de travail</td></tr>
      <tr><td>À distance, asynchrone</td><td>Vidéos, logiciel, serious game ; échanges par mail ou forum</td><td>Se former quand on le souhaite</td></tr>
    </table>

    <h2>3. Le plan de formation et son coût</h2>
    <p>Un <b>tableau annuel</b> établi par le manager de l'unité commerciale. Il recense : les besoins individuels et collectifs, les actions prévues et leurs objectifs, les salariés concernés, les modalités (interne ou externe), la durée et le coût de chaque formation.</p>
    <div class="cartes">
      <div><b>Coût d'une formation interne</b><p>Salaire du formateur (selon les heures dispensées) + frais d'organisation.</p></div>
      <div><b>Coût d'une formation externe</b><p>Prix facturé par l'organisme + transport, hébergement, repas des stagiaires, supports et matériel.</p></div>
    </div>

    <h2>4. Évaluer : à chaud puis à froid</h2>
    <table>
      <tr><th></th><th>Quand ?</th><th>Quoi ?</th></tr>
      <tr><td><b>À chaud</b></td><td>À la fin de la formation</td><td>Bilan de l'organisation, du matériel, des contenus, de la pédagogie et de l'atteinte des objectifs fixés.</td></tr>
      <tr><td><b>À froid</b></td><td>Quelque temps après</td><td>Mesure des retombées pour les salariés : l'efficacité réelle de la formation.</td></tr>
    </table>
    <div class="retenir">Une formation peut être interne, externe ou à distance, et son efficacité doit toujours être évaluée.</div>
  `
});

R.fiche({
  id: 'evaluer-motivation',
  matiere: 'management',
  titre: 'Évaluer la motivation de l’équipe',
  resume: 'Définition, indicateurs de performance et sociaux, enquêtes, entretien individuel.',
  date: '2026-09-25',
  contenu: `
    <div class="retenir">La <b>motivation</b> est une force plus ou moins consciente qui pousse un individu à agir, donc à s'impliquer dans son travail.
    La mesurer permet de fidéliser les salariés et de limiter le turn-over.</div>
    <h2>Les 4 outils de mesure</h2>
    <div class="cartes">
      <div><b>Indicateurs de performance</b><p>Tableau de bord par vendeur : repère les vendeurs motivés et ceux en difficulté.</p></div>
      <div><b>Indicateurs sociaux</b><p>Absentéisme, arrêts maladie, accidents du travail, retards, conflits, turn-over.</p></div>
      <div><b>Enquêtes de satisfaction</b><p>Auprès des salariés. Labels de bien-être : Happywork, Great Place to Work.</p></div>
      <div><b>Entretien individuel</b><p>Une fois par an : bilan des performances, salaire, futurs objectifs, état de la motivation.</p></div>
    </div>
  `
});

R.fiche({
  id: 'facteurs-motivation',
  matiere: 'management',
  titre: 'Facteurs de motivation, Herzberg et Maslow',
  resume: 'Facteurs intrinsèques et extrinsèques, facteurs d’hygiène et facteurs moteurs, pyramide des besoins.',
  date: '2026-09-25',
  contenu: `
    <table>
      <tr><th>Internes (intrinsèques)</th><th>Externes (extrinsèques)</th></tr>
      <tr>
        <td>Contenu du travail, reconnaissance, promotions, sentiment de participer au développement de l'unité.</td>
        <td>Rémunération, stabilité de l'emploi, statut du poste, conditions de travail, relations entre collègues, ambiance, avantages en nature (voiture, repas, mutuelle).</td>
      </tr>
      <tr><td><b>Herzberg</b> : facteurs moteurs.<br><b>Maslow</b> : estime et accomplissement de soi.</td>
          <td><b>Herzberg</b> : facteurs d'hygiène.<br><b>Maslow</b> : besoins physiologiques, sécurité, appartenance.</td></tr>
      <tr><td><b>Ils motivent vraiment.</b></td><td><b>Ils ne motivent pas vraiment, mais s'ils manquent, ils démotivent.</b></td></tr>
    </table>

    <h2>La pyramide de Maslow</h2>
    <p>On ne passe à l'étage du dessus que lorsque celui du dessous est satisfait.</p>
    <ol class="pyramide">
      <li><b>Accomplissement</b><p>se réaliser, progresser. Au travail : missions qui font grandir, évolution de carrière. Facteur interne.</p></li>
      <li><b>Estime</b><p>être reconnu. Au travail : félicitations, promotions, responsabilités. Facteur interne.</p></li>
      <li><b>Appartenance</b><p>faire partie d'un groupe. Au travail : relations entre collègues, ambiance. Facteur externe.</p></li>
      <li><b>Sécurité</b><p>être protégé. Au travail : stabilité de l'emploi, conditions de travail sûres. Facteur externe.</p></li>
      <li><b>Physiologiques</b><p>manger, dormir, se loger. Au travail : une rémunération suffisante pour vivre. Facteur externe.</p></li>
    </ol>
    <div class="attention">Herzberg et Maslow ne sont pas dans le cours : ils sont ajoutés pour l'examen.</div>
  `
});

R.fiche({
  id: 'stimuler-animer',
  matiere: 'management',
  titre: 'Stimuler et animer l’équipe',
  resume: 'Rémunération, challenge, concours, récompenses, et les 6 leviers pour animer l’équipe.',
  date: '2026-09-25',
  contenu: `
    <h2>Stimuler par la rémunération</h2>
    <p>Stimuler, c'est relancer la motivation, pousser à l'action et augmenter l'engagement.</p>
    <table>
      <tr><th>Type</th><th>Objectif</th><th>Exemples</th></tr>
      <tr><td>Fixe</td><td>Sécuriser, rémunérer les compétences</td><td>Selon qualification, niveau, temps de travail, ancienneté</td></tr>
      <tr><td>Variable collective</td><td>Récompenser la performance collective</td><td>Primes d'objectifs, intéressement</td></tr>
      <tr><td>Variable individuelle</td><td>Récompenser la performance individuelle</td><td>Primes et commissions (ventes, marge, nouveaux clients)</td></tr>
      <tr><td>Autres</td><td>Fidéliser</td><td>Épargne salariale, actionnariat, mutuelle, avantages en nature</td></tr>
    </table>

    <h2>Challenge ou concours ?</h2>
    <div class="cartes">
      <div><b>Le challenge</b><p>Opération ponctuelle avec un objectif sur une période. Récompense individuelle ou collective, implique beaucoup de salariés. Budget variable selon les objectifs atteints.</p></div>
      <div><b>Le concours</b><p>Seuls les meilleurs sont récompensés, selon des critères fixés dans un règlement. Forte incitation, mais risque de démotiver s'il y a peu de gagnants.</p></div>
    </div>
    <h3>Les récompenses</h3>
    <p>Elles doivent avoir de la valeur et faire « rêver » le vendeur.</p>
    <div class="cartes">
      <div><b>Argent</b><p>Une somme assez élevée.</p></div>
      <div><b>Bon d'achat</b><p>Chèque-cadeau.</p></div>
      <div><b>Matériel</b><p>Smartphone, vélo…</p></div>
      <div><b>Expérience</b><p>Voyage, spa, match.</p></div>
    </div>

    <h2>Animer l'équipe commerciale : 6 leviers</h2>
    <div class="cartes">
      <div><b>Esprit du manager</b><p>Créer une dynamique positive : cohésion et sentiment d'appartenance, selon ses valeurs.</p></div>
      <div><b>Bien-être</b><p>Conditions de travail, santé, ambiance, équilibre vie pro et vie perso (ex. crèche d'entreprise).</p></div>
      <div><b>Communication</b><p>Descendante (manager vers vendeurs) et ascendante (vendeurs vers manager) : crée un climat de confiance.</p></div>
      <div><b>Réunions</b><p>Résultats, points forts et à améliorer ; les vendeurs s'expriment et participent aux décisions.</p></div>
      <div><b>Événements</b><p>Séminaires fédérateurs : esprit d'équipe et cohésion.</p></div>
      <div><b>Délégation</b><p>Management participatif : confier des responsabilités motive et favorise la créativité.</p></div>
    </div>
  `
});

R.fiche({
  id: 'remuneration',
  matiere: 'management',
  titre: 'La rémunération et les calculs de paie',
  resume: '6 qualités, fixe/commission/prime, éléments périphériques, SMIC, heures sup, brut, net, cotisations, calculatrice.',
  date: '2026-10-07',
  contenu: `
    <h2>Les 6 qualités d'un bon système</h2>
    <p>Récompenser les efforts des commerciaux tout en restant acceptable financièrement pour l'entreprise.</p>
    <div class="cartes">
      <div><b>Motivant</b><p>Pousse à vendre plus.</p></div>
      <div><b>Sécurisant</b><p>Assure un revenu minimum.</p></div>
      <div><b>Équitable</b><p>Respecte tous les commerciaux.</p></div>
      <div><b>Adapté</b><p>Cohérent avec la politique de l'entreprise et le marché.</p></div>
      <div><b>Stimulant</b><p>Récompense les efforts fournis.</p></div>
      <div><b>Simple</b><p>Facile à comprendre et à appliquer.</p></div>
    </div>

    <h2>Fixe, commission, prime</h2>
    <table>
      <tr><th></th><th>Fixe (sécurité)</th><th>Commission (résultats)</th><th>Prime (efforts)</th></tr>
      <tr><td>Principe</td><td>Versé quels que soient les résultats, selon formation, expérience et ancienneté</td><td>Montant par produit vendu, ou % (taux) sur les ventes, donc sur le CA</td><td>Somme versée à chaque commercial qui atteint un objectif, individuelle ou collective</td></tr>
      <tr><td>Avantage</td><td>Revenu minimum, permet les missions hors vente</td><td>Stimule les ventes : plus le vendeur vend, plus il gagne</td><td>Rémunère le qualitatif</td></tr>
      <tr><td>Limite</td><td>Ne favorise pas les meilleurs vendeurs</td><td>Revenu irrégulier ; peut pousser à forcer la vente</td><td>Complexe, nombreux indicateurs</td></tr>
    </table>

    <h2>Avantages et éléments périphériques</h2>
    <p>Objectif : fidéliser les commerciaux et les impliquer dans les résultats de l'entreprise.</p>
    <div class="cartes">
      <div><b>Avantages en nature</b><p>Voiture, téléphone, ordinateur, remboursements de frais, chèques-cadeaux.</p></div>
      <div><b>Intéressement</b><p>Complément versé selon les résultats de l'entreprise.</p></div>
      <div><b>Participation</b><p>Part du bénéfice net. Obligatoire à partir de 50 salariés.</p></div>
      <div><b>Actionnariat</b><p>Plan d'épargne entreprise : portefeuille d'actions de l'entreprise.</p></div>
    </div>

    <h2>SMIC et heures supplémentaires</h2>
    <p><b>Le SMIC est dû.</b> Si le salarié est payé à la commission, une <b>avance sur commission</b> lui garantit ce minimum, avec une régularisation périodique.</p>
    <div class="chiffres">
      <div><b>Base mensuelle</b><strong>151,67 h</strong><span>35 h × 52 semaines ÷ 12 mois. Heures sup au-delà de 35 h par semaine (1 607 h par an).</span></div>
      <div><b>8 premières heures sup</b><strong>+25 %</strong><span>de la 36<sup>e</sup> à la 43<sup>e</sup> heure.</span></div>
      <div><b>À partir de la 44<sup>e</sup> heure</b><strong>+50 %</strong><span>ou repos compensateur.</span></div>
      <div><b>Exonération d'impôt</b><strong>7 500 €</strong><span>d'heures sup par an exonérés d'impôt sur le revenu.</span></div>
      <div><b>Cotisations salariales</b><strong>11,31 %</strong><span>de réduction au maximum sur les heures sup (cotisations vieillesse et veuvage).</span></div>
    </div>
    <div class="formule"><b>Taux horaire</b> = salaire mensuel ÷ 151,67<br><b>Heure supplémentaire</b> = taux horaire × (1 + 25 % ou 50 %)</div>

    <h2>Du salaire brut au salaire net</h2>
    <div class="formule"><b>Salaire brut</b> (fixe + commissions + primes) − <b>cotisations salariales</b> (retenues sur le salaire) = <b>salaire net</b></div>
    <div class="formule"><b>Salaire brut</b> (base de calcul des cotisations) + <b>cotisations patronales</b> (à la charge de l'employeur) = <b>coût pour l'employeur</b></div>
    <div data-anim="salaire"></div>
    <p>L'impôt sur le revenu est prélevé à la source sur le net à payer.</p>
    <div class="attention">
      <b>Attention, erreur dans le cours :</b> il écrit que les cotisations salariales sont « payées par l'entreprise ».
      C'est faux : elles sont prélevées sur le salaire, l'entreprise ne fait que les reverser.
    </div>

    <h2>Cotisations et bulletin de salaire</h2>
    <div class="cartes">
      <div><b>Bulletin de salaire</b><p>Remis à chaque période de travail, le plus souvent chaque mois : c'est une obligation légale de l'entreprise.</p></div>
      <div><b>Calcul des cotisations</b><p>Un % du brut, ou du salaire plafonné (montant fixé par la Sécurité sociale) si le brut le dépasse.</p></div>
      <div><b>Frais et avantages</b><p>Remboursements de frais : pas de cotisations. Avantages en nature : soumis aux cotisations et imposables.</p></div>
      <div><b>À quoi servent-elles ?</b><p>Retraite, santé, chômage et allocations familiales.</p></div>
    </div>

    <h2>À toi de calculer</h2>
    <p class="situation"><b>Fil rouge Sport'Tours :</b> semaine d'inventaire pour Hugo, vendeur à 12 € brut de l'heure. Il travaille 46 h et vend pour 2 000 € avec 2 % de commission. Quel est son brut, son net, et combien coûte-t-il au magasin ? Change les chiffres pour t'entraîner.</p>
    <div data-calc="paie"></div>
  `
});

// Les deux PDF fusionnés, classés par thème : fmr-XX = « Formation, motivation, rémunération » (17 p.),
// management-XX = « Management de l'équipe commerciale » (9 p., sa page de garde est en double et n'est pas reprise).
R.diaporama({
  matiere: 'management', groupe: 'Formation, motivation, rémunération',
  pdf: [['PDF 17 p.', 'visuels/management/formation-motivation-remuneration.pdf'], ['PDF 9 p.', 'visuels/management/management-equipe.pdf']],
  pages: [
    ['Formation, motivation, rémunération : sommaire', null, 'fmr-01'],

    ['La formation : une obligation en 4 étapes', 'formation', 'fmr-02'],
    ['La formation des salariés', 'formation', 'management-02'],
    ['Repérer et hiérarchiser les besoins', 'formation', 'fmr-03'],
    ['Interne, externe ou à distance', 'formation', 'fmr-04'],
    ['Le plan de formation et son coût', 'formation', 'fmr-05'],
    ['Évaluer : à chaud puis à froid', 'formation', 'fmr-06'],

    ['Mesurer la motivation de l’équipe', 'evaluer-motivation', 'fmr-07'],
    ['Évaluer la motivation de l’équipe', 'evaluer-motivation', 'management-03'],
    ['Facteurs internes et externes (Herzberg, Maslow)', 'facteurs-motivation', 'fmr-08'],
    ['Facteurs internes et externes', 'facteurs-motivation', 'management-04'],
    ['Stimuler par la rémunération', 'stimuler-animer', 'fmr-09'],
    ['Stimuler l’équipe', 'stimuler-animer', 'management-05'],
    ['Challenge, concours et récompenses', 'stimuler-animer', 'fmr-10'],
    ['Animer l’équipe commerciale', 'stimuler-animer', 'fmr-11'],
    ['Animer l’équipe', 'stimuler-animer', 'management-06'],

    ['Les 6 qualités d’un bon système', 'remuneration', 'fmr-12'],
    ['Les composantes de la rémunération', 'remuneration', 'management-07'],
    ['Fixe, commission, prime', 'remuneration', 'fmr-13'],
    ['Avantages et éléments périphériques', 'remuneration', 'fmr-14'],
    ['SMIC et heures supplémentaires', 'remuneration', 'fmr-15'],
    ['Contraintes légales : temps de travail', 'remuneration', 'management-08'],
    ['Du salaire brut au salaire net', 'remuneration', 'fmr-16'],
    ['Brut, net et coût employeur', 'remuneration', 'management-09'],
    ['Cotisations et bulletin de salaire', 'remuneration', 'fmr-17']
  ]
});
;

// ===== data/gestion.js =====
// Gestion opérationnelle (E7)

R.fiche({
  id: 'fixation-prix',
  matiere: 'gestion',
  titre: 'La fixation du prix',
  resume: 'Contraintes économiques et légales, prix d’acceptabilité, élasticité, stratégies, calculatrices.',
  date: '2026-10-05',
  contenu: `
    <h2>Le prix, critère de choix</h2>
    <div class="cartes">
      <div><b>Sensibilité au prix</b><p>Plus forte pour les achats courants et pour les produits à forte image (luxe).</p></div>
      <div><b>Valeur client</b><p>Prix et valeur sont différents : le prix accepté dépend de la valeur perçue (ex. iPhone).</p></div>
    </div>

    <h2>La contrainte économique</h2>
    <p>Le prix doit couvrir toutes les charges et dégager un profit. Exemple, un paquet de pâtes :</p>
    <div class="barre" data-parts="Coût d'achat|70|ce que le magasin paie au fournisseur;Transport|3|acheminement jusqu'au magasin;Démarque|1|connue (casse, péremption) ou inconnue (vol, erreurs);Marge|20,5|ce qui reste au distributeur pour ses charges et son profit;TVA|5,5|taux réduit des produits alimentaires, reversé à l'État"></div>
    <div class="formule">Prix public = coût d'achat + transport + démarque + marge + taxes</div>

    <h2>Les contraintes légales</h2>
    <p>Principe : les prix sont libres. Exceptions : secteurs réglementés (livres, taxis, électricité, péages) ou circonstances exceptionnelles (gel hydroalcoolique plafonné à 3 € les 100 ml).</p>
    <table>
      <tr><th>Règle</th><th>À retenir</th><th>Exemple</th></tr>
      <tr><td>Prix imposé</td><td>Interdit (prix conseillé seulement)</td><td>—</td></tr>
      <tr><td>Prix d'appel</td><td>Interdit si le stock est insuffisant</td><td>Lidl</td></tr>
      <tr><td>Vente à perte</td><td>Interdite (sauf soldes, périssables, saisonnier)</td><td>—</td></tr>
      <tr><td>Discrimination</td><td>Interdite sauf montant d'achat négocié</td><td>Apple (1,1 Md€)</td></tr>
      <tr><td>Refus de vente</td><td>Interdit envers un particulier</td><td>—</td></tr>
      <tr><td>Information</td><td>Prix visible, lisible, TTC, prix à l'unité</td><td>—</td></tr>
    </table>

    <h2>Méthode 1 : le prix d'acceptabilité</h2>
    <p>Sondage de la cible avec 2 questions :</p>
    <ul>
      <li>« À partir de quel prix est-ce trop cher ? »</li>
      <li>« En dessous de quel prix est-ce de mauvaise qualité ? »</li>
    </ul>
    <p>On retient le prix accepté par le plus de personnes. <b>Limites :</b> déclaratif, hors situation d'achat, regarde le CA mais pas la marge.</p>

    <h2>Méthode 2 : l'élasticité de la demande</h2>
    <div class="formule"><b>E</b> = % variation demande ÷ % variation prix (valeur absolue)<br><b>% variation</b> = (après − avant) ÷ avant</div>
    <div class="chiffres">
      <div><b>Très élastique</b><strong>E &gt; 1</strong><span>Les clients réagissent fort au prix.</span></div>
      <div><b>Peu élastique</b><strong>E &lt; 1</strong><span>Les clients réagissent peu au prix.</span></div>
      <div><b>Unitaire</b><strong>E = 1</strong><span>La demande varie comme le prix.</span></div>
    </div>
    <p class="situation"><b>Fil rouge Sport'Tours :</b> Léa monte le prix des gourdes de 10 € à 10,50 €. Sur le trimestre, les ventes passent de 1 000 à 850. Les clients sont-ils sensibles au prix ? Change les chiffres pour tester d'autres cas.</p>
    <div data-calc="elasticite"></div>

    <h2>Stratégies face à la concurrence</h2>
    <div class="cartes">
      <div><b>Écrémage</b><p>Prix élevé, forte marge, petits volumes. Luxe ou avance technologique. Ex. Red Bull.</p></div>
      <div><b>Pénétration</b><p>Prix bas, gros volumes. Ex. Free Mobile.</p></div>
      <div><b>Alignement</b><p>Même prix que les concurrents, sans entente. Ex. Fnac Darty.</p></div>
      <div><b>Yield management</b><p>Prix variable en temps réel selon la demande, surtout pour les services (avion, TGV, hôtel). Ex. SNCF.</p></div>
    </div>

    <h2>Les modulations de prix du distributeur</h2>
    <div class="cartes">
      <div><b>Rabais</b><p>Produit défectueux ou déclassé.</p></div>
      <div><b>Remise</b><p>Selon la taille de la commande ou le statut du client.</p></div>
      <div><b>Ristourne</b><p>Selon le volume acheté sur une période.</p></div>
      <div><b>Prix promo</b><p>Baisse temporaire du prix.</p></div>
      <div><b>Escompte</b><p>Réduction pour paiement comptant.</p></div>
    </div>
    <p><b>Différenciation :</b> tarifs multidimensionnels (heure, saison), tarifs selon la quantité, bundling (offre groupée).</p>

    <h2>Calculs de marge (souvent à l'examen)</h2>
    <p class="situation"><b>Fil rouge Sport'Tours :</b> Léa achète une paire de chaussures de running 40 € HT et la vend 60 € HT (72 € TTC). Calcule sa marge, ses taux et son coefficient, puis change les prix.</p>
    <div data-calc="marge"></div>
  `
});

R.fiche({
  id: 'fournisseurs',
  matiere: 'gestion',
  titre: 'Les fournisseurs et la relation commerciale',
  resume: 'Sélection en 8 étapes, scoring, enjeux de la négociation, cadre juridique, coopération.',
  date: '2026-10-05',
  contenu: `
    <h2>Sélectionner un fournisseur en 8 étapes</h2>
    <ol class="etapes">
      <li><b>Critères de sélection</b><p>Décider sur quoi on va juger : compétences et fiabilité, capacités de production, engagement (qualité, délais), contrôle qualité, ressources financières, tarifs.</p></li>
      <li><b>Cahier des charges</b><p>Décrire précisément le besoin : produit, quantités, qualité, délais, conditions.</p></li>
      <li><b>Appel d'offres</b><p>Envoyer le cahier des charges à plusieurs fournisseurs pour les mettre en concurrence.</p></li>
      <li><b>Examen des offres</b><p>Comparer les réponses, par exemple avec la méthode du scoring.</p></li>
      <li><b>Négociation</b><p>Discuter prix, délais, services, promotions avec les meilleurs candidats.</p></li>
      <li><b>Choix du fournisseur</b><p>Retenir celui qui a la meilleure note après négociation.</p></li>
      <li><b>Signature du contrat</b><p>Mettre par écrit les engagements des deux parties (convention annuelle).</p></li>
      <li><b>Début de la relation</b><p>Premières commandes, puis suivi de la qualité et des délais.</p></li>
    </ol>
    <div data-anim="selection"></div>

    <h2>Le scoring : choisir avec une note pondérée</h2>
    <ol>
      <li>Choisir les critères.</li>
      <li>Les pondérer (coefficient).</li>
      <li>Noter chaque fournisseur.</li>
      <li>Calculer la note pondérée : le meilleur total gagne.</li>
    </ol>
    <div class="formule"><b>Note pondérée</b> = Σ (note × coefficient)</div>
    <p class="exemple"><b>Ex. fournisseur C :</b> 5 × 60 % + 2 × 40 % = 3,8.<br>
    <b>Exercice</b> (qualité et prix coef. 2) : Durax 15, Helpon 15, <b>Astoa 17</b>, Socx 13. On retient Astoa.</p>
    <p class="situation"><b>Fil rouge Sport'Tours :</b> Léa compare trois fournisseurs de ballons (A, B, C) sur 4 critères, notés sur 5. La qualité et le prix comptent double. Change les notes pour voir qui l'emporte.</p>
    <div data-calc="scoring"></div>

    <h2>Les enjeux de la négociation</h2>
    <table>
      <tr><th>Sujet</th><th>Distributeur</th><th>Fournisseur</th></tr>
      <tr><td>CGV</td><td>Prix bas et services en plus</td><td>Prix élevés</td></tr>
      <tr><td>Promotions</td><td>Les meilleures, payées par le fournisseur</td><td>Préserver son image</td></tr>
      <tr><td>Mise en valeur</td><td>Mettre ses MDD en avant</td><td>Meilleure place en rayon</td></tr>
      <tr><td>Marques</td><td>Vendre ses MDD (meilleure marge)</td><td>Valoriser ses produits</td></tr>
      <tr><td>Retours</td><td>Reprise des invendus</td><td>Vente définitive</td></tr>
    </table>
    <p>CGV : conditions générales de vente. MDD : marques de distributeur.</p>

    <h2>Le cadre juridique des négociations</h2>
    <div class="cartes">
      <div><b>Interdits</b><p>Revente à perte (sous le prix de la facture), prix imposés, refus de vente à un particulier.</p></div>
      <div><b>Délai de paiement</b><p>30 jours après réception, ou 45 jours fin de mois par dérogation (version du cours).</p></div>
      <div><b>Contrats et CGV</b><p>Référencement par contrat, préavis en cas de déréférencement. CGV données à tout acheteur qui les demande, tarifs négociés chaque année par convention écrite.</p></div>
      <div><b>Promos alimentaires</b><p>Maximum 34 % du prix et 25 % du stock. Le mot « gratuit » est interdit : on dit « offert ».</p></div>
    </div>
    <p><b>Pratiques discriminatoires :</b> les tarifs doivent être liés à des contreparties (remises pour les meilleurs clients).</p>
    <div class="attention"><b>Délai de paiement :</b> si un délai est convenu entre les deux, la loi le plafonne à 60 jours après la date de facture, ou 45 jours fin de mois. Vérifie quelle version ton prof attend.</div>

    <h2>La coopération commerciale</h2>
    <div class="cartes">
      <div><b>EDI</b><p>Échange de données informatisé : commandes et factures automatisées, moins d'erreurs et de coûts.</p></div>
      <div><b>SRM</b><p>Gestion de la relation fournisseur : mêmes outils, mêmes informations, meilleures conditions.</p></div>
      <div><b>SCM</b><p>Gestion de la chaîne logistique : optimise les flux et anticipe les besoins.</p></div>
      <div><b>ECR</b><p>Réponse optimale au consommateur : le bon produit, au bon moment, au bon prix. Assortiment commun, co-organisation des rayons, co-animation.</p></div>
      <div><b>Category management</b><p>Regrouper les produits par univers, à partir d'une segmentation (lieu, cible).</p></div>
    </div>
  `
});

R.fiche({
  id: 'boite-outils',
  matiere: 'gestion',
  titre: 'La boîte à outils du gestionnaire',
  resume: 'Les 8 leviers de performance, évolutions, parts, HT/TTC, remises, marges et prix, commentaire en trois temps.',
  date: '2026-11-16',
  contenu: `
    <h2>Les 8 leviers de performance</h2>
    <p>Tout le bloc 3 s’organise autour de huit leviers. À l’examen, <b>nommer le levier</b> après un calcul rapporte des points.</p>
    <div class="cartes">
      <div><b>Levier 1</b><p>Le chiffre d’affaires.</p></div>
      <div><b>Levier 2</b><p>La fidélité des clients.</p></div>
      <div><b>Levier 3</b><p>La baisse des coûts.</p></div>
      <div><b>Levier 4</b><p>L’optimisation des ressources (le temps de l’équipe, la place).</p></div>
      <div><b>Levier 5</b><p>Les créances clients (ce que les clients doivent).</p></div>
      <div><b>Levier 6</b><p>Les dettes fournisseurs (ce que l’on doit aux fournisseurs).</p></div>
      <div><b>Levier 7</b><p>Les stocks.</p></div>
      <div><b>Levier 8</b><p>Investir intelligemment.</p></div>
    </div>
    <div class="attention">Les leviers tirent souvent en sens contraire : moins de stock (levier 7) augmente le risque de rupture, donc de perte de clients (levier 2). Le dire montre que l’on a compris.</div>

    <h2>Le taux d’évolution</h2>
    <div class="formule">Taux d’évolution = (valeur d’arrivée − valeur de départ) ÷ valeur de départ × 100</div>
    <p class="exemple"><b>Sport Loire :</b> CA de 380 000 € à 408 500 € = <b>+7,5 %</b>. Marge de 152 000 € à 144 400 € = <b>−5 %</b>. Le magasin vend plus mais gagne moins : la marge passe de 40 % à 35,3 % du CA (prix baissés ou coûts d’achat en hausse non répercutés).</p>
    <p><b>Piège :</b> diviser par la valeur d’arrivée. C’est la question « que peut-on en conclure ? » qui rapporte le plus.</p>

    <h2>Les parts</h2>
    <div class="formule">Part = partie ÷ total × 100 &nbsp;·&nbsp; Total = partie ÷ part</div>
    <p class="exemple">Inès 54 000 € sur 120 000 € = <b>45 %</b>. Lucas fait 27 000 €, soit 18 % de son magasin : total = 27 000 ÷ 0,18 = <b>150 000 €</b> (et non 27 000 × 0,18). Le total est toujours plus grand que la partie.</p>

    <h2>HT et TTC</h2>
    <div class="formule">TTC = HT × (1 + taux de TVA) &nbsp;·&nbsp; HT = TTC ÷ (1 + taux de TVA)</div>
    <p class="exemple">85 € HT × 1,20 = <b>102 € TTC</b>. 126,60 € TTC ÷ 1,055 = <b>120 € HT</b>.</p>
    <p><b>Piège :</b> retirer 5,5 % au TTC (126,60 − 5,5 % = 119,64 €) : faux, la TVA se calcule sur le HT.</p>

    <h2>Les remises</h2>
    <div class="formule">Net = brut × (1 − taux) &nbsp;·&nbsp; Brut = net ÷ (1 − taux)</div>
    <ul>
      <li>Remise de 12 % sur 250 € : 250 × 0,88 = <b>220 €</b>.</li>
      <li>Payé 391 € après 15 % : 391 ÷ 0,85 = <b>460 €</b> (et non 391 × 1,15).</li>
      <li><b>Remises successives</b> 10 % puis 5 % sur 1 000 € : 1 000 × 0,90 × 0,95 = 855 €, soit <b>14,5 %</b> de remise globale, pas 15 % : la 2<sup>e</sup> remise porte sur un montant déjà réduit.</li>
    </ul>

    <h2>Marges et prix de vente</h2>
    <table>
      <tr><th>Notion</th><th>Formule</th></tr>
      <tr><td>Coût d’achat HT</td><td>Prix d’achat + frais (transport…)</td></tr>
      <tr><td>Marge commerciale</td><td>Prix de vente HT − coût d’achat HT</td></tr>
      <tr><td>Taux de marge</td><td>Marge ÷ coût d’achat HT × 100</td></tr>
      <tr><td>Taux de marque</td><td>Marge ÷ prix de vente HT × 100</td></tr>
      <tr><td>Coefficient multiplicateur</td><td>Prix de vente TTC ÷ coût d’achat HT</td></tr>
      <tr><td>PV HT avec un taux de marque</td><td>Coût d’achat ÷ (1 − taux de marque)</td></tr>
      <tr><td>PV HT avec un taux de marge</td><td>Coût d’achat × (1 + taux de marge)</td></tr>
    </table>
    <p class="exemple"><b>Montre :</b> 48 € + 2 € de transport = 50 € de coût d’achat. Vendue 90 € TTC, soit 75 € HT. Marge 25 €, taux de marge 50 %, taux de marque 33,3 %, coefficient 1,8. <b>Pièges :</b> oublier le transport ; calculer la marge sur le TTC.</p>
    <div data-calc="marge" data-valeurs="pa=50;pv=75;tva=20"></div>
    <p class="situation"><b>Le piège du sac de sport (A6) :</b> coût d’achat 32 €. Taux de <b>marque</b> de 36 % : 32 ÷ 0,64 = <b>50 € HT</b> (60 € TTC). Un vendeur qui comprend taux de <b>marge</b> fixe 32 × 1,36 = 43,52 € : la confusion coûte <b>6,48 € par sac</b>.</p>
    <div data-calc="prixvente"></div>

    <h2>Commenter un résultat en trois temps</h2>
    <ol class="etapes">
      <li><b>Fait</b><p>Ce que disent les chiffres, avec les valeurs : « le coût passe de 2 240 € à 832 €, soit −63 % ».</p></li>
      <li><b>Sens</b><p>Ce que cela signifie et pourquoi : quel coût baisse, quel argent est libéré, quel levier est actionné.</p></li>
      <li><b>Recommandation</b><p>Ce qu’il faut faire, avec un seuil ou une condition : « passer à 10 commandes et vérifier que le fournisseur accepte ».</p></li>
    </ol>
    <p>Toujours écrire <b>le calcul avant le résultat</b>. Par convention, une année compte <b>360 jours</b> et un mois 30 jours.</p>
  `
});

R.fiche({
  id: 'approvisionnements',
  matiere: 'gestion',
  titre: 'Les approvisionnements : rythme, Wilson et cadencier',
  resume: 'Coûts de passation et de possession, stocks minimum, de sécurité et d’alerte, modèle de Wilson, cadencier.',
  date: '2026-11-19',
  contenu: `
    <h2>Les deux coûts d’un approvisionnement</h2>
    <div class="cartes">
      <div><b>Coût de passation</b><p>Ce que coûte le fait de passer une commande (temps, transmission, réception). Total = nombre de commandes × coût d’une commande. Augmente si l’on commande souvent.</p></div>
      <div><b>Coût de possession</b><p>Ce que coûte le stock qui dort (argent immobilisé, place, assurance, péremption). Total = stock moyen en valeur × taux de possession. Augmente si l’on commande rarement.</p></div>
    </div>
    <div class="formule">Q = consommation ÷ N &nbsp;·&nbsp; Stock moyen = Q ÷ 2<br>
    Coût de possession = (Q ÷ 2) × coût d’achat unitaire × taux de possession<br>
    Coût de passation = N × coût d’une commande &nbsp;·&nbsp; <b>Coût total = possession + passation</b></div>
    <p class="exemple"><b>Gourdes Sport Loire</b> (7 200 par an, 8 €, 40 € par commande, 15 %) :</p>
    <table>
      <tr><th>Commandes par an</th><th>2</th><th>6</th><th>10</th><th>12</th><th>24</th></tr>
      <tr><td>Quantité par commande</td><td>3 600</td><td>1 200</td><td>720</td><td>600</td><td>300</td></tr>
      <tr><td>Coût de possession</td><td>2 160 €</td><td>720 €</td><td>432 €</td><td>360 €</td><td>180 €</td></tr>
      <tr><td>Coût de passation</td><td>80 €</td><td>240 €</td><td>400 €</td><td>480 €</td><td>960 €</td></tr>
      <tr><td><b>Coût total</b></td><td>2 240 €</td><td>960 €</td><td><b>832 €</b></td><td>840 €</td><td>1 140 €</td></tr>
    </table>
    <p>La courbe du coût total a une forme de <b>U</b>. Passer de 2 à 10 commandes économise 1 408 € par an (−62,9 %) et libère 11 520 € de trésorerie. Si commander coûte moins cher (40 € → 10 €), on commande plus souvent (20 fois) et on stocke moins : c’est la logique du <b>flux tendu</b>.</p>

    <h2>Quand commander : les stocks de référence</h2>
    <div class="cartes">
      <div><b>Stock minimum</b><p>Ventes par jour × délai de livraison : de quoi tenir jusqu’à l’arrivée de la commande.</p></div>
      <div><b>Stock de sécurité</b><p>Ventes par jour × nombre de jours de sécurité : la réserve contre un retard ou un pic de ventes.</p></div>
      <div><b>Stock d’alerte</b><p>Stock minimum + stock de sécurité : quand on l’atteint, on passe commande.</p></div>
      <div><b>Nombre maximum de commandes</b><p>Consommation ÷ stock minimum : chaque livraison doit couvrir au moins le délai de livraison.</p></div>
    </div>
    <div data-anim="stock"></div>
    <p class="exemple"><b>Gourdes :</b> 7 200 ÷ 360 = 20 par jour. Délai 9 jours : stock minimum 180. Sécurité 3 jours : 60. <b>Stock d’alerte 240</b>. Maximum 7 200 ÷ 180 = 40 commandes par an.</p>

    <h2>Demande régulière : le modèle de Wilson</h2>
    <div class="formule"><b>N = √[ (C × PU × T) ÷ (2 × P) ]</b> &nbsp;·&nbsp; <b>Q = C ÷ N</b><br>
    C : consommation · PU : coût d’achat unitaire · T : taux de possession · P : coût d’une commande</div>
    <p>Le coût total est au plus bas quand <b>coût de passation = coût de possession</b>. La formule donne directement ce point, sans tester les rythmes un par un.</p>
    <p class="situation"><b>Café de l’Épicerie des Halles :</b> 3 600 paquets, 5 € HT, 20 %, 18 € par commande. 3 600 × 5 × 0,20 = 3 600 ; 2 × 18 = 36 ; 3 600 ÷ 36 = 100 ; <b>N = 10</b> commandes de <b>Q = 360</b> paquets. Possession = 180 × 5 × 0,20 = 180 € = passation 10 × 18 = 180 €. Total 360 €, contre 366 € avec 12 commandes.</p>
    <div data-anim="wilson"></div>
    <div data-calc="wilson"></div>
    <p><b>Résultat à virgule</b> (ex. gourdes : N = √108 = 10,39) : à l’examen, on <b>arrondit à l’entier supérieur</b> (11), sauf consigne contraire. En entreprise, on compare les deux entiers voisins (832 € pour 10, 832,73 € pour 11).</p>
    <p><b>Erreurs fréquentes :</b> oublier le 2 au dénominateur, oublier la racine, saisir 15 au lieu de 0,15.</p>
    <h3>Les limites du modèle (à citer après le calcul)</h3>
    <ol class="etapes" data-libre>
      <li><b>Demande régulière</b><p>Inutilisable pour un produit saisonnier, une promotion ou un lancement.</p></li>
      <li><b>Prix constant</b><p>Il ignore les remises par quantité (ex. 3 % dès 1 000 ballons : la remise peut l’emporter).</p></li>
      <li><b>Livraison libre</b><p>Il ignore les lots imposés et les minimums de commande.</p></li>
      <li><b>Stockage illimité</b><p>Il ignore la place en réserve et la péremption.</p></li>
    </ol>
    <p>Wilson donne un <b>ordre de grandeur</b>, pas un ordre de mission. Leviers : baisse des coûts (3) et stocks (7). C’est le stock de sécurité qui protège la fidélité (2).</p>

    <h2>Demande irrégulière : le cadencier</h2>
    <p>Produit saisonnier, promotion, lancement : on construit un tableau période par période.</p>
    <table>
      <tr><th>Ligne</th><th>Calcul</th></tr>
      <tr><td>A. Prévisions de ventes</td><td>Données</td></tr>
      <tr><td>B. Stock de sécurité</td><td>Donné</td></tr>
      <tr><td>C. Besoin</td><td>A + B</td></tr>
      <tr><td>D. Stock initial</td><td>Stock final de la période précédente</td></tr>
      <tr><td>E. Livraison ?</td><td>Oui si stock initial &lt; besoin</td></tr>
      <tr><td>F. Quantité livrée</td><td>Besoin − stock initial, <b>arrondi au lot supérieur</b></td></tr>
      <tr><td>G. Stock final</td><td>D + F − <b>A</b> (les ventes, pas le besoin)</td></tr>
      <tr><td>H. Date de commande</td><td>Date de livraison − délai</td></tr>
    </table>
    <div class="attention">Le stock final se calcule avec les <b>ventes prévues</b> : le stock de sécurité n’est pas vendu, il reste en rayon.</div>

    <h3>1. Le magasin choisit ses dates : le point de commande</h3>
    <p class="exemple"><b>Coffret « Gourmand » :</b> stock au 30/11 = 10, sécurité 5, lots de 12, livraison une semaine après la commande.</p>
    <table>
      <tr><th></th><th>S1 (30/11)</th><th>S2 (07/12)</th><th>S3 (14/12)</th><th>S4 (21/12)</th></tr>
      <tr><td>Ventes prévues</td><td>20</td><td>35</td><td>60</td><td>15</td></tr>
      <tr><td>Besoin</td><td>25</td><td>40</td><td>65</td><td>20</td></tr>
      <tr><td>Stock initial</td><td>10</td><td>14</td><td>15</td><td>15</td></tr>
      <tr><td>Quantité livrée</td><td>24</td><td>36</td><td>60</td><td>12</td></tr>
      <tr><td>Stock final</td><td>14</td><td>15</td><td>15</td><td>12</td></tr>
      <tr><td>Commande le</td><td>23/11</td><td>30/11</td><td>07/12</td><td>14/12</td></tr>
    </table>
    <p>S3 : besoin 65, manque 50, 50 ÷ 12 = 4,17 donc <b>5 lots</b> = 60. Stock final 15 + 60 − 60 = 15.</p>

    <h3>2. Le fournisseur impose ses dates : la gestion calendaire</h3>
    <p>Livraisons en S1 et S3 seulement : chaque livraison couvre les ventes jusqu’à la suivante.</p>
    <table>
      <tr><th></th><th>S1 (30/11)</th><th>S2 (07/12)</th><th>S3 (14/12)</th><th>S4 (21/12)</th></tr>
      <tr><td>Ventes prévues</td><td>20</td><td>35</td><td>60</td><td>15</td></tr>
      <tr><td>Besoin</td><td>60</td><td>—</td><td>80</td><td>—</td></tr>
      <tr><td>Stock initial</td><td>10</td><td>50</td><td>15</td><td>27</td></tr>
      <tr><td>Quantité livrée</td><td>60</td><td>0</td><td>72</td><td>0</td></tr>
      <tr><td>Stock final</td><td>50</td><td>15</td><td>27</td><td>12</td></tr>
    </table>
    <p>S1 : besoin = 20 + 35 + 5 = 60. S3 : 60 + 15 + 5 = 80, manque 65, soit 6 lots = 72.</p>
    <p><b>Comparaison :</b> même total livré (132 coffrets), mais stock final moyen de <b>14</b> contre <b>26</b>. Quand le fournisseur impose son calendrier, le magasin porte plus de stock : la fréquence de livraison <b>se négocie</b>, comme le prix et le délai de paiement (levier 6).</p>
    <p>Leviers : fidélité (2) et chiffre d’affaires (1), le produit est là le bon jour ; stocks (7). Un cadencier ne vaut que ce que valent les prévisions.</p>
    <div class="attention"><b>Erreurs fréquentes :</b> stock final calculé avec le besoin ; arrondi au lot inférieur ; en gestion calendaire, oublier d’ajouter les ventes de la semaine sans livraison.</div>
  `
});

R.fiche({
  id: 'gestion-stocks',
  matiere: 'gestion',
  titre: 'La gestion des stocks',
  resume: 'Inventaire et démarque, fiche de stock et coût moyen pondéré, méthode des 20/80, rotation et durée de stockage.',
  date: '2026-11-19',
  contenu: `
    <h2>L’inventaire : le seul stock vrai</h2>
    <div class="cartes">
      <div><b>Stock théorique</b><p>Calculé par le logiciel : stock de départ + livraisons saisies − ventes en caisse. Il ignore ce qui n’a pas été saisi.</p></div>
      <div><b>Stock réel</b><p>Compté physiquement en rayon et en réserve (l’inventaire). Après l’inventaire, c’est lui qui fait foi : le logiciel est corrigé.</p></div>
      <div><b>Démarque</b><p>Stock réel inférieur au théorique : vol, casse, péremption, erreur de caisse, livraison incomplète non signalée.</p></div>
      <div><b>Surmarque</b><p>Stock réel supérieur au théorique : erreur de saisie, livraison non enregistrée, retour client non saisi.</p></div>
      <div><b>Démarque connue</b><p>On en connaît la cause (produit cassé et noté).</p></div>
      <div><b>Démarque inconnue</b><p>Découverte sans explication ; le vol en est la première cause.</p></div>
    </div>
    <div class="formule">Démarque = stock théorique − stock réel &nbsp;·&nbsp; Valeur = quantité × coût d’achat</div>
    <p class="exemple">Logiciel : 46 coffrets, comptage : 43. Démarque de 3 × 22 € = <b>66 €</b>, logiciel corrigé à 43.<br>
    Rayon running : Trail X −3 × 60 € = 180 € et montre −2 × 50 € = 100 €, soit <b>280 € de démarque</b>. La gourde +3 est une <b>surmarque</b> de 24 € : elle <b>ne se compense pas</b>, c’est une autre erreur à expliquer.</p>
    <table>
      <tr><th>Inventaire</th><th>Principe</th><th>Avantage</th><th>Limite</th></tr>
      <tr><td>Complet</td><td>Tout compter en une fois</td><td>Photographie exacte</td><td>Long, coûteux, souvent magasin fermé</td></tr>
      <tr><td>Tournant</td><td>Quelques références à tour de rôle toute l’année</td><td>Pas de fermeture, erreurs vues vite</td><td>Logiciel et rigueur nécessaires</td></tr>
    </table>
    <p>Au moins <b>un inventaire par an</b> : obligation légale (comptabilité). Leviers : baisse des coûts (3), mesurer la démarque pour la réduire ; fidélité (2), un stock faux fait promettre un produit absent.</p>

    <h2>Valoriser le stock : la fiche de stock et le CMP</h2>
    <div class="formule"><b>CMP</b> = valeur totale (stock initial + entrées) ÷ quantité totale (stock initial + entrées)</div>
    <p>« Pondéré » : chaque prix compte selon la quantité achetée à ce prix. Ce n’est <b>pas</b> la moyenne simple des prix.</p>
    <p class="exemple"><b>Café, novembre</b> (CMP de fin de période) :</p>
    <table>
      <tr><th>Date</th><th>Libellé</th><th>Entrée</th><th>PU</th><th>Valeur</th><th>Sortie</th><th>Valeur</th><th>Stock</th></tr>
      <tr><td>01/11</td><td>Stock initial</td><td>200</td><td>5,00</td><td>1 000</td><td></td><td></td><td>200</td></tr>
      <tr><td>05/11</td><td>BE n° 41</td><td>400</td><td>5,25</td><td>2 100</td><td></td><td></td><td>600</td></tr>
      <tr><td>12/11</td><td>BS n° 87</td><td></td><td></td><td></td><td>300</td><td>1 575</td><td>300</td></tr>
      <tr><td>18/11</td><td>BE n° 42</td><td>200</td><td>5,50</td><td>1 100</td><td></td><td></td><td>500</td></tr>
      <tr><td>26/11</td><td>BS n° 88</td><td></td><td></td><td></td><td>320</td><td>1 680</td><td>180</td></tr>
      <tr><td>30/11</td><td><b>Total</b></td><td>800</td><td><b>5,25</b></td><td>4 200</td><td>620</td><td>3 255</td><td>180</td></tr>
    </table>
    <ol class="etapes">
      <li><b>Remplir les quantités</b><p>Les mouvements dans l’ordre, stock mis à jour après chacun.</p></li>
      <li><b>Valoriser les entrées</b><p>Chaque entrée à son propre coût d’achat.</p></li>
      <li><b>Calculer le CMP</b><p>4 200 ÷ 800 = 5,25 €.</p></li>
      <li><b>Valoriser sorties et stock final</b><p>Sorties 620 × 5,25 = 3 255 € ; stock final 180 × 5,25 = 945 €.</p></li>
      <li><b>Contrôler</b><p>Sorties + stock final = total des entrées : 3 255 + 945 = 4 200 €.</p></li>
    </ol>
    <p><b>Variante :</b> CMP recalculé après chaque entrée (200 à 5,00 € + 300 à 5,50 € : 2 650 ÷ 500 = 5,30 €). L’annexe du sujet précise toujours la méthode : la lire avant de commencer.</p>
    <p class="situation"><b>Du stock à la marge :</b> 620 paquets vendus 8 € HT. Marge réelle = 620 × (8 − 5,25) = <b>1 705 €</b>. Avec l’ancien coût de 5 €, l’épicerie aurait cru gagner 1 860 € : la hausse du prix d’achat lui coûte 155 € de marge, sans que rien ne change en rayon. Il faut renégocier ou revoir le prix de vente.</p>

    <h2>Choisir les articles à surveiller : les 20/80</h2>
    <p>Environ <b>20 % des références font 80 % du chiffre d’affaires</b> (loi de Pareto). Elles reçoivent un suivi serré (stock de sécurité calculé, inventaire fréquent, commande surveillée) ; les autres, un suivi allégé.</p>
    <ol class="etapes">
      <li><b>Classer</b><p>Les références par chiffre d’affaires décroissant.</p></li>
      <li><b>Calculer les parts</b><p>CA de la référence ÷ CA total × 100.</p></li>
      <li><b>Cumuler</b><p>Additionner les parts ligne après ligne.</p></li>
      <li><b>Repérer les 80 %</b><p>Les références qui atteignent environ 80 % du cumul.</p></li>
    </ol>
    <p class="exemple"><b>Rayon thés</b> (10 références, 60 000 €) : Earl Grey 45 % puis thé vert à la menthe 35 %, cumul <b>80 %</b>. 2 références sur 10 = 20 % de l’assortiment : la loi est vérifiée, elles ne doivent jamais manquer.</p>
    <div data-anim="pareto"></div>
    <p>Précautions : le classement peut se faire sur la marge ou la valeur du stock (le sujet le précise) ; un article qui vend peu peut rester indispensable s’il attire des clients. La loi donne un ordre de grandeur : 79 % suffit. Leviers : CA (1), optimisation des ressources (4), stocks (7).</p>

    <h2>Les indicateurs de suivi</h2>
    <table>
      <tr><th>Indicateur</th><th>Formule</th><th>Sens souhaité</th></tr>
      <tr><td>Stock moyen</td><td>(stock début + stock fin) ÷ 2</td><td>À réduire</td></tr>
      <tr><td>Ratio de rotation</td><td>Quantité vendue ÷ stock moyen</td><td>À augmenter</td></tr>
      <tr><td>Durée moyenne de stockage</td><td>(stock moyen ÷ quantité vendue) × nombre de jours, ou jours ÷ rotation</td><td>À réduire</td></tr>
    </table>
    <div class="attention">Ne pas confondre avec le stock moyen <b>Q ÷ 2</b> des approvisionnements : c’est une estimation pour choisir un rythme de commande.</div>
    <table>
      <tr><th>Café</th><th>N-1</th><th>N</th></tr>
      <tr><td>Stocks début / fin</td><td>400 / 200</td><td>200 / 160</td></tr>
      <tr><td>Quantité vendue</td><td>3 300</td><td>3 600</td></tr>
      <tr><td>Stock moyen</td><td>300</td><td>180</td></tr>
      <tr><td>Rotation</td><td>11</td><td>20</td></tr>
      <tr><td>Durée de stockage</td><td>32,7 jours</td><td>18 jours</td></tr>
    </table>
    <div data-calc="rotation"></div>
    <p class="situation"><b>Fait :</b> le stock moyen passe de 300 à 180 paquets alors que les ventes montent de 3 300 à 3 600 ; rotation 20 contre 11, 18 jours en stock au lieu de 33. <b>Sens :</b> l’épicerie vend plus avec moins de stock ; 120 paquets × 5,25 € = 630 € de trésorerie libérée, café plus frais. <b>Recommandation :</b> garder le rythme et surveiller les ruptures ; relever le stock de sécurité si elles apparaissent.</p>
    <p>Un bon stock <b>tourne vite sans jamais manquer</b> : le levier 7 se règle toujours sous la contrainte du levier 2.</p>
  `
});

R.diaporama({
  matiere: 'gestion', groupe: 'Approvisionnements et stocks', prefixe: 'stocks', pdf: 'visuels/gestion/stocks-seance-19-novembre.pdf',
  pages: [
    ['Commander juste, stocker juste'],
    ['Le programme de la séance'],
    ['Les 8 leviers de performance', 'boite-outils'],
    ['Retour sur les exercices A6 et C2', 'boite-outils'],
    ['Le modèle de Wilson', 'approvisionnements'],
    ['Wilson appliqué au café', 'approvisionnements'],
    ['Ce que Wilson suppose', 'approvisionnements'],
    ['Quand les ventes ne sont plus régulières', 'approvisionnements'],
    ['Le point de commande', 'approvisionnements'],
    ['La gestion calendaire', 'approvisionnements'],
    ['Même total livré, plus de stock', 'approvisionnements'],
    ['Stock théorique et stock réel', 'gestion-stocks'],
    ['Inventaire complet ou tournant', 'gestion-stocks'],
    ['Le coût moyen pondéré', 'gestion-stocks'],
    ['La fiche de stock', 'gestion-stocks'],
    ['Du stock à la marge', 'gestion-stocks'],
    ['La méthode des 20/80', 'gestion-stocks'],
    ['Deux références font 80 % des ventes', 'gestion-stocks'],
    ['Trois indicateurs de suivi', 'gestion-stocks'],
    ['Vendre plus avec moins de stock', 'gestion-stocks'],
    ['À retenir'],
    ['Travail noté du 11 janvier']
  ]
});

R.diaporama({
  matiere: 'gestion', groupe: 'Offre commerciale', prefixe: 'offre', pdf: 'visuels/gestion/offre-commerciale.pdf',
  pages: [
    ['Offre commerciale : sommaire'],
    ['Le prix, critère de choix', 'fixation-prix'],
    ['Les contraintes légales', 'fixation-prix'],
    ['Les méthodes de fixation du prix', 'fixation-prix'],
    ['Stratégies face à la concurrence', 'fixation-prix'],
    ['Les modulations de prix du distributeur', 'fixation-prix'],
    ['Sélectionner un fournisseur en 8 étapes', 'fournisseurs'],
    ['Le scoring : choisir avec une note pondérée', 'fournisseurs'],
    ['Les enjeux de la négociation', 'fournisseurs'],
    ['Le cadre juridique des négociations', 'fournisseurs'],
    ['La coopération commerciale', 'fournisseurs']
  ]
});
;

// ===== data/anglais.js =====
// Anglais professionnel (E2), d'après « Fiche de révision : anglais pro » (6 pages).
// Le vocabulaire est en cartes (anglais au recto, français au verso) : il alimente les cartes mémo, le memory et le lexique.

R.fiche({
  id: 'vocabulaire-anglais',
  matiere: 'anglais',
  titre: 'Le vocabulaire du commerce en anglais',
  resume: 'Ventes, marketing, clients, opérations, management : 48 mots clés et les pièges à éviter.',
  date: '2026-10-13',
  contenu: `
    <p>Anglais au recto, français au verso : essaie de traduire avant de retourner la carte.</p>
    <h2>Ventes et performance</h2>
    <div class="cartes">
      <div><b>turnover</b><p>chiffre d'affaires (CA)</p></div>
      <div><b>profit margin</b><p>marge / bénéfice</p></div>
      <div><b>sales target</b><p>objectif de vente</p></div>
      <div><b>sales forecast</b><p>prévision de vente</p></div>
      <div><b>sales performance</b><p>performance commerciale</p></div>
      <div><b>sales volume</b><p>volume des ventes</p></div>
      <div><b>growth rate</b><p>taux de croissance</p></div>
      <div><b>profitability</b><p>rentabilité</p></div>
      <div><b>conversion rate</b><p>taux de conversion</p></div>
      <div><b>average basket value</b><p>panier moyen</p></div>
    </div>

    <h2>Marketing et stratégie</h2>
    <div class="cartes">
      <div><b>market share</b><p>part de marché</p></div>
      <div><b>competitive advantage</b><p>avantage concurrentiel</p></div>
      <div><b>target audience</b><p>clientèle cible</p></div>
      <div><b>market research</b><p>étude de marché</p></div>
      <div><b>competitor</b><p>concurrent</p></div>
      <div><b>benchmark</b><p>analyse comparative / veille concurrentielle</p></div>
      <div><b>brand awareness</b><p>notoriété de marque</p></div>
      <div><b>brand image</b><p>image de marque</p></div>
      <div><b>pricing strategy</b><p>stratégie de prix</p></div>
      <div><b>value proposition</b><p>proposition de valeur</p></div>
    </div>

    <h2>Clients et comportement</h2>
    <div class="cartes">
      <div><b>customer journey</b><p>parcours client</p></div>
      <div><b>customer needs</b><p>besoins clients</p></div>
      <div><b>customer acquisition</b><p>acquisition client</p></div>
      <div><b>customer satisfaction</b><p>satisfaction client</p></div>
      <div><b>consumer behaviour</b><p>comportement du consommateur</p></div>
      <div><b>customer loyalty</b><p>fidélité client</p></div>
      <div><b>customer expectations</b><p>attentes clients</p></div>
      <div><b>customer retention</b><p>rétention client</p></div>
      <div><b>purchasing behaviour</b><p>comportement d'achat</p></div>
      <div><b>customer experience</b><p>expérience client</p></div>
    </div>

    <h2>Commerce et opérations</h2>
    <div class="cartes">
      <div><b>product range</b><p>gamme de produits</p></div>
      <div><b>point of sales</b><p>point de vente</p></div>
      <div><b>merchandising</b><p>merchandising</p></div>
      <div><b>stock management</b><p>gestion des stocks</p></div>
      <div><b>inventory</b><p>stocks / inventaire</p></div>
      <div><b>supply chain</b><p>chaîne d'approvisionnement</p></div>
      <div><b>supplier / provider</b><p>fournisseur</p></div>
      <div><b>omnichannel strategy</b><p>stratégie omnicanale</p></div>
      <div><b>promotional campaign</b><p>campagne promotionnelle</p></div>
      <div><b>advertising campaign</b><p>campagne publicitaire</p></div>
    </div>

    <h2>Management et RH</h2>
    <div class="cartes">
      <div><b>decision-making</b><p>prise de décision</p></div>
      <div><b>recruitment</b><p>recrutement</p></div>
      <div><b>leadership</b><p>leadership</p></div>
      <div><b>delegation</b><p>délégation</p></div>
      <div><b>digitalisation</b><p>digitalisation</p></div>
      <div><b>negotiation</b><p>négociation</p></div>
      <div><b>staff turnover</b><p>rotation du personnel</p></div>
      <div><b>employee engagement</b><p>engagement des employés</p></div>
      <div><b>team management</b><p>gestion d'équipe</p></div>
      <div><b>KPI (Key Performance Indicator)</b><p>indicateur clé de performance</p></div>
    </div>

    <h2>Pièges à retenir</h2>
    <ul>
      <li><b>Adjectif + ness = nom</b> : aware (conscient) → awareness (notoriété, conscience).</li>
      <li><b>to make a decision</b> (et non <i>do</i>) ; a decision maker = un décisionnaire.</li>
      <li><b>through</b> = à travers (en 3D, ex. une forêt) ; <b>across</b> = à travers (en 2D, ex. une rue) ; <b>throughout</b> = tout au long de.</li>
      <li><b>in order to</b> = dans le but de.</li>
      <li><b>relevant</b> = pertinent ; <b>complaint</b> = plainte, réclamation ; <b>retailer</b> = détaillant ; <b>wide range</b> = large gamme.</li>
    </ul>
    <div class="attention"><b>turnover</b> = chiffre d'affaires, mais <b>staff turnover</b> = rotation du personnel (le turn-over).</div>
  `
});

R.fiche({
  id: 'verbes-commerce',
  matiere: 'anglais',
  titre: 'Les verbes du commerce au present simple',
  resume: 'handle, deal with, promote, target, boost, retain, stock, purchase, browse, recommend.',
  date: '2026-10-13',
  contenu: `
    <div class="retenir">Avec <b>he / she / it</b>, et aussi <b>the company, the store, the campaign…</b> : on ajoute un <b>-s</b> au verbe (She handl<b>es</b>).
    Mais avec <b>does / doesn't</b>, le verbe reste à la base, <b>sans s</b> (She doesn't handle, Does she handle?).</div>

    <h2>Les 10 verbes</h2>
    <div class="cartes">
      <div><b>to handle</b><p>traiter (une réclamation, une commande)</p></div>
      <div><b>to deal with</b><p>s'occuper de</p></div>
      <div><b>to promote</b><p>promouvoir</p></div>
      <div><b>to target</b><p>cibler</p></div>
      <div><b>to boost</b><p>stimuler</p></div>
      <div><b>to retain</b><p>fidéliser</p></div>
      <div><b>to stock</b><p>stocker</p></div>
      <div><b>to purchase</b><p>acheter</p></div>
      <div><b>to browse</b><p>parcourir (un site, des rayons)</p></div>
      <div><b>to recommend</b><p>recommander</p></div>
    </div>

    <h2>Positive, négative, question</h2>
    <table>
      <tr><th>Verbe</th><th>Positive (+)</th><th>Négative (−)</th><th>Question (?)</th></tr>
      <tr><td><b>to handle</b></td><td>She handles customer complaints.</td><td>She doesn't handle customer complaints.</td><td>Does she handle customer complaints?</td></tr>
      <tr><td><b>to deal with</b></td><td>Sales assistants deal with customers every day.</td><td>Sales assistants don't deal with suppliers.</td><td>Do sales assistants deal with customers?</td></tr>
      <tr><td><b>to promote</b></td><td>The company promotes its products on social media.</td><td>The company doesn't promote its products on TV.</td><td>Does the company promote its products online?</td></tr>
      <tr><td><b>to target</b></td><td>The campaign targets young consumers.</td><td>The campaign doesn't target older consumers.</td><td>Does the campaign target young consumers?</td></tr>
      <tr><td><b>to boost</b></td><td>The promotion boosts sales.</td><td>The promotion doesn't boost sales.</td><td>Does the promotion boost sales?</td></tr>
      <tr><td><b>to retain</b></td><td>Loyalty cards help retailers retain customers.</td><td>Retailers don't retain customers without loyalty cards.</td><td>Do retailers retain their customers?</td></tr>
      <tr><td><b>to stock</b></td><td>The store stocks a wide range of products.</td><td>The store doesn't stock luxury products.</td><td>Does the store stock a wide range of products?</td></tr>
      <tr><td><b>to purchase</b></td><td>Customers purchase products online.</td><td>Customers don't purchase products in this shop.</td><td>Do customers purchase products online?</td></tr>
      <tr><td><b>to browse</b></td><td>Customers browse the website before buying.</td><td>Customers don't browse the website every day.</td><td>Do customers browse the website before buying?</td></tr>
      <tr><td><b>to recommend</b></td><td>The salesperson recommends a cheaper product.</td><td>The salesperson doesn't recommend this product.</td><td>Does the salesperson recommend a cheaper product?</td></tr>
    </table>
    <p class="exemple"><b>Sujet pluriel</b> (customers, retailers, sales assistants) : pas de -s, et <b>don't / Do</b>.</p>
  `
});

R.fiche({
  id: 'temps-anglais',
  matiere: 'anglais',
  titre: 'Les 4 temps : présent, progressif, passé, present perfect',
  resume: 'Formation, mots-clés et exemples en situation (Federico et ses scooters).',
  date: '2026-10-13',
  contenu: `
    <h2>Le tableau des temps</h2>
    <table>
      <tr><th>Temps</th><th>Formation</th><th>Mots-clés</th></tr>
      <tr><td><b>Present simple</b><br>habitudes, faits, généralités</td><td>S + base verbale (+ s à la 3e pers.)<br>Nég. : don't / doesn't + BV<br>Q : Do / Does + S + BV<br><i>I work / She works</i></td><td>always, often, usually, sometimes, never, every…</td></tr>
      <tr><td><b>Present progressive</b><br>action en cours, situation temporaire</td><td>S + be + V-ing<br>Nég. : S + be not + V-ing<br>Q : Be + S + V-ing<br><i>I am working</i></td><td>now, right now, at the moment, currently</td></tr>
      <tr><td><b>Past simple</b><br>action terminée dans le passé</td><td>S + V-ed ou 2e colonne<br>Nég. : didn't + BV<br>Q : Did + S + BV<br><i>I worked / I made</i></td><td>yesterday, last…, …ago</td></tr>
      <tr><td><b>Present perfect</b><br>passé en lien avec le présent</td><td>S + have / has + participe passé<br>Nég. : haven't / hasn't + PP<br>Q : Have / Has + S + PP<br><i>I have worked / I have written</i></td><td>already (déjà), yet, for (durée), since (date)</td></tr>
    </table>

    <h2>Le bon temps selon le mot-clé</h2>
    <div class="cartes">
      <div><b>usually, always, every day</b><p>Present simple : habitude.</p></div>
      <div><b>now, at the moment, currently</b><p>Present progressive : action en cours.</p></div>
      <div><b>yesterday, last year, two years ago</b><p>Past simple : passé terminé, daté.</p></div>
      <div><b>already, yet, for, since</b><p>Present perfect : passé lié au présent.</p></div>
    </div>

    <h2>Exemples en situation</h2>
    <h3>Present simple (habitudes, faits)</h3>
    <table>
      <tr><th>Positive (+)</th><th>Négative (−)</th><th>Question (?)</th></tr>
      <tr><td>Federico <i>usually</i> takes his scooter to work.</td><td>He doesn't use the Tube <i>every day</i>.</td><td>Does Federico <i>often</i> take his scooter to work?</td></tr>
      <tr><td>The company offers rental scooters in several cities.</td><td>The company doesn't operate in small villages.</td><td>Does the company provide helmets?</td></tr>
      <tr><td>Many commuters <i>always</i> prefer electric transport.</td><td>E-scooters don't cause heavy pollution.</td><td>Do customers <i>usually</i> like this service?</td></tr>
    </table>
    <h3>Present progressive (action en cours)</h3>
    <table>
      <tr><th>Positive (+)</th><th>Négative (−)</th><th>Question (?)</th></tr>
      <tr><td>More people are buying electric scooters <i>at the moment</i>.</td><td>The company isn't expanding in Europe <i>right now</i>.</td><td>Is the government investing in green transport <i>currently</i>?</td></tr>
      <tr><td>The government is testing new mobility solutions this year.</td><td>The city isn't developing new cycling lanes <i>at the moment</i>.</td><td>Are customers changing their habits <i>now</i>?</td></tr>
      <tr><td>I am working <i>right now</i>.</td><td>I am not working <i>at the moment</i>.</td><td>Are you working <i>right now</i>?</td></tr>
    </table>
    <h3>Past simple (passé terminé)</h3>
    <table>
      <tr><th>Positive (+)</th><th>Négative (−)</th><th>Question (?)</th></tr>
      <tr><td>The UK government launched a trial <i>in 2020</i>.</td><td>The trial wasn't permanent.</td><td>When did the trial start?</td></tr>
      <tr><td>Federico stopped using public transport <i>last year</i>.</td><td>Federico didn't buy a car <i>last year</i>.</td><td>Did Federico enjoy the experience?</td></tr>
      <tr><td>Many cities introduced rental scooters <i>two years ago</i>.</td><td>The company didn't launch the service <i>yesterday</i>.</td><td>Was the project successful <i>last year</i>?</td></tr>
    </table>
    <h3>Present perfect (passé lié au présent)</h3>
    <table>
      <tr><th>Positive (+)</th><th>Négative (−)</th><th>Question (?)</th></tr>
      <tr><td>Customers have <i>already</i> become more environmentally conscious.</td><td>The government hasn't changed the law <i>yet</i>.</td><td>Has the city improved its infrastructure <i>since 2020</i>?</td></tr>
      <tr><td>The company has sold more than 10,000 scooters.</td><td>The city hasn't improved its infrastructure.</td><td>Has the government legalised private scooters?</td></tr>
      <tr><td>Federico has saved time thanks to his scooter.</td><td>People haven't reduced car use.</td><td>Have customers tried rental scooters?</td></tr>
      <tr><td>Federico has used his scooter <i>for three years</i>.</td><td>He hasn't used the Tube <i>since 2020</i>.</td><td>Has he used the Tube <i>for a long time</i>?</td></tr>
    </table>

    <div class="attention"><b>Attention</b><br>
      Present simple : avec does / doesn't, le verbe perd son s (He doesn't use).<br>
      <b>Since 2020</b> demande le present perfect : He hasn't used the Tube since 2020.<br>
      Pluriel : Customers have become… ; E-scooters don't cause pollution.</div>
  `
});

R.fiche({
  id: 'verbes-irreguliers',
  matiere: 'anglais',
  titre: 'Verbes irréguliers, réguliers et le verbe LOOK',
  resume: 'be, become, buy, make, sell, take, write au passé et au present perfect ; orthographe ; look at, for, like…',
  date: '2026-10-13',
  contenu: `
    <h2>Les irréguliers vus en exercice</h2>
    <div class="cartes">
      <div><b>be</b><p>was / were · been</p></div>
      <div><b>become</b><p>became · become (devenir)</p></div>
      <div><b>buy</b><p>bought · bought (acheter)</p></div>
      <div><b>make</b><p>made · made (faire, fabriquer)</p></div>
      <div><b>sell</b><p>sold · sold (vendre)</p></div>
      <div><b>take</b><p>took · taken (prendre)</p></div>
      <div><b>write</b><p>wrote · written (écrire)</p></div>
    </div>

    <h2>Au past simple</h2>
    <div class="retenir">Après <b>didn't</b> et <b>did</b>, le verbe revient à la base verbale : <i>Did he buy</i>, pas <i>Did he bought</i>.
    Exception : <b>be</b> ne prend pas did (wasn't / weren't, Was / Were + S).</div>
    <table>
      <tr><th>Verbe</th><th>Positive (+)</th><th>Négative (−)</th><th>Question (?)</th></tr>
      <tr><td><b>be</b></td><td>The project was very successful.</td><td>The project wasn't very successful.</td><td>Was the project successful?</td></tr>
      <tr><td><b>become</b></td><td>Customers became more environmentally conscious.</td><td>Customers didn't become more conscious.</td><td>Did customers become more conscious?</td></tr>
      <tr><td><b>buy</b></td><td>Federico bought a new scooter.</td><td>Federico didn't buy a car.</td><td>Did Federico buy a new scooter?</td></tr>
      <tr><td><b>make</b></td><td>The company made a big profit.</td><td>The company didn't make a profit.</td><td>Did the company make a profit?</td></tr>
      <tr><td><b>sell</b></td><td>The company sold 10,000 scooters.</td><td>The company didn't sell many scooters.</td><td>Did the company sell 10,000 scooters?</td></tr>
      <tr><td><b>take</b></td><td>Federico took the Tube every day.</td><td>Federico didn't take the Tube yesterday.</td><td>Did Federico take the Tube every day?</td></tr>
      <tr><td><b>write</b></td><td>She wrote a report last week.</td><td>She didn't write a report last week.</td><td>Did she write a report last week?</td></tr>
    </table>

    <h2>Au present perfect</h2>
    <div class="retenir"><b>have / has + participe passé</b>. Dans la négative et la question, le verbe reste au participe passé : <i>Has he bought</i>, pas <i>Has he buy</i>.</div>
    <table>
      <tr><th>Verbe</th><th>Positive (+)</th><th>Négative (−)</th><th>Question (?)</th></tr>
      <tr><td><b>been</b></td><td>The project has been very successful.</td><td>The project hasn't been very successful.</td><td>Has the project been successful?</td></tr>
      <tr><td><b>become</b></td><td>Customers have already become more environmentally conscious.</td><td>Customers haven't become more conscious yet.</td><td>Have customers become more conscious?</td></tr>
      <tr><td><b>bought</b></td><td>Federico has bought a new scooter.</td><td>Federico hasn't bought a car yet.</td><td>Has Federico bought a new scooter?</td></tr>
      <tr><td><b>made</b></td><td>The company has made a big profit.</td><td>The company hasn't made a profit this year.</td><td>Has the company made a profit?</td></tr>
      <tr><td><b>sold</b></td><td>The company has sold more than 10,000 scooters.</td><td>The company hasn't sold many scooters yet.</td><td>Has the company sold 10,000 scooters?</td></tr>
      <tr><td><b>taken</b></td><td>Federico has taken his scooter to work for three years.</td><td>Federico hasn't taken the Tube since 2020.</td><td>Has Federico taken the Tube this week?</td></tr>
      <tr><td><b>written</b></td><td>She has written a report.</td><td>She hasn't written the report yet.</td><td>Has she written the report yet?</td></tr>
    </table>

    <h2>Réguliers : attention à l'orthographe</h2>
    <ul>
      <li><b>stop → stopped</b> : la consonne finale est doublée.</li>
      <li><b>try → tried</b> : le y devient ied.</li>
      <li><b>study → studies</b> (3e personne) / <b>studied</b> (passé).</li>
      <li>Autres réguliers des exercices : use, prefer, offer, test, develop, launch, introduce, change, save, improve, reduce, legalise, adopt, invest, consider, continue, remain, create, provide, operate, cause, expand, enjoy, start.</li>
    </ul>

    <h2>Le verbe LOOK</h2>
    <div class="cartes">
      <div><b>look at</b><p>regarder</p></div>
      <div><b>look for</b><p>chercher</p></div>
      <div><b>look like</b><p>ressembler à</p></div>
      <div><b>look</b><p>avoir l'air</p></div>
      <div><b>look up to</b><p>admirer</p></div>
      <div><b>look down on</b><p>mépriser</p></div>
      <div><b>look forward to</b><p>avoir hâte de</p></div>
    </div>
  `
});

R.fiche({
  id: 'passif',
  matiere: 'anglais',
  titre: 'Le passif (et this / that / these / those)',
  resume: 'BE + participe passé à tous les temps, quand l’utiliser, reconnaître actif et passif.',
  date: '2026-10-13',
  contenu: `
    <div class="formule"><b>Passif</b> = BE + participe passé (V-ed ou 3e colonne). Le temps se met sur BE.</div>
    <table>
      <tr><th>Temps</th><th>Actif</th><th>Passif</th></tr>
      <tr><td>Présent simple</td><td>sells</td><td>is sold</td></tr>
      <tr><td>Présent continu</td><td>is selling</td><td>is being sold</td></tr>
      <tr><td>Past simple</td><td>sold</td><td>was sold</td></tr>
      <tr><td>Present perfect</td><td>has sold</td><td>has been sold</td></tr>
      <tr><td>Futur</td><td>will sell</td><td>will be sold</td></tr>
      <tr><td>Modal</td><td>can sell</td><td>can be sold</td></tr>
    </table>

    <h2>La méthode</h2>
    <ol class="etapes">
      <li><b>Trouver le COD de l'actif</b><p>The company sells <b>products</b> online.</p></li>
      <li><b>Il devient le sujet du passif</b><p><b>Products</b> … online.</p></li>
      <li><b>Garder le temps avec BE + participe passé</b><p>Products <b>are sold</b> online (sells → is/are sold).</p></li>
      <li><b>Ajouter BY seulement si c'est utile</b><p>Seulement si on veut préciser qui fait l'action : … by the company.</p></li>
    </ol>

    <h2>Quand utiliser le passif ?</h2>
    <table>
      <tr><th>Situation</th><th>Exemple</th></tr>
      <tr><td>1. On ne sait pas qui a fait l'action</td><td>My order was delivered yesterday.</td></tr>
      <tr><td>2. Peu importe qui l'a fait</td><td>The products are stored in the warehouse (entrepôt).</td></tr>
      <tr><td>3. L'action est évidente</td><td>Customers are asked to show their receipts.</td></tr>
      <tr><td>4. Langage pro / formel : rapports, instructions, politiques (policies), articles, communication pro, descriptions produits</td><td>We offer free delivery → Free delivery is offered.</td></tr>
    </table>

    <h2>Reconnaître actif et passif</h2>
    <table>
      <tr><th>Phrase</th><th>Voix</th></tr>
      <tr><td>The company launched a new product.</td><td>actif</td></tr>
      <tr><td>A new product was launched by the company.</td><td><b>passif</b></td></tr>
      <tr><td>Customers buy these products online.</td><td>actif</td></tr>
      <tr><td>These products are sold online.</td><td><b>passif</b></td></tr>
      <tr><td>The manager has approved the campaign.</td><td>actif</td></tr>
      <tr><td>The campaign has been approved.</td><td><b>passif</b></td></tr>
    </table>

    <h2>Rappel : this / that / these / those</h2>
    <table>
      <tr><th></th><th>Singulier</th><th>Pluriel</th></tr>
      <tr><td>Proche</td><td>this</td><td>these</td></tr>
      <tr><td>Éloigné</td><td>that</td><td>those</td></tr>
    </table>
  `
});

R.diaporama({
  matiere: 'anglais', groupe: 'Fiche de révision : anglais pro', prefixe: 'anglais', pdf: 'visuels/anglais/anglais-pro.pdf',
  pages: [
    ['Vocabulaire : ventes, marketing, clients', 'vocabulaire-anglais'],
    ['Vocabulaire : opérations, RH, pièges ; verbes du commerce', 'vocabulaire-anglais'],
    ['Verbes du commerce ; les temps', 'temps-anglais'],
    ['Past simple et present perfect en situation', 'temps-anglais'],
    ['Verbes irréguliers et réguliers', 'verbes-irreguliers'],
    ['Le verbe LOOK, le passif, this / that', 'passif']
  ]
});
;

// ===== data/cejm.js =====
// CEJM (E3) : culture économique, juridique et managériale
// Chapitre d'économie « Les évolutions économiques liées à la révolution numérique », découpé par partie du cours.
// Le cours est réécrit pour être plus agréable à lire : exemples Sport'Tours, encadrés « Le savais-tu ? », vrai ou faux.
// Les erreurs repérées dans le cours sont signalées dans des encadrés « attention ».

R.matieres.push({ id: 'cejm', code: 'E3', nom: 'CEJM', long: 'Culture économique, juridique et managériale', couleur: '#2e7d4f' });

R.fiche({
  id: 'eco-numerique', sous: 'Économie',
  matiere: 'cejm',
  titre: 'L’économie numérique : 3 piliers et 3 bouleversements',
  resume: 'Partie 1 du cours : ce qu’est l’économie numérique, ses piliers technologique, économique et social, et ce qu’elle change pour les entreprises.',
  date: '2026-11-20',
  contenu: `
    <p class="retenir"><b>L’idée du chapitre :</b> le numérique change notre façon de <b>produire</b>, de <b>consommer</b> et d’<b>échanger</b>. Toutes les entreprises sont concernées, même un petit magasin de sport comme Sport’Tours.</p>

    <h2>C’est quoi, l’économie numérique ?</h2>
    <p>C’est l’ensemble des activités et des acteurs qui reposent sur l’<b>exploitation des données numériques</b>. Le principe : toute information (un texte, une photo, un achat, un trajet) est <b>codée en nombres</b>. Résultat : on peut la stocker, la traiter et l’envoyer très vite et en énorme quantité.</p>
    <div class="cartes">
      <div><b>Donnée numérique</b><p>Une information codée en nombres : elle se copie, se stocke et circule presque sans coût.</p></div>
      <div><b>Big data</b><p>Le stockage et l’analyse d’un énorme volume de données. On dit aussi <b>mégadonnées</b> ou <b>données massives</b>.</p></div>
      <div><b>Intelligence artificielle</b><p>Des programmes qui apprennent à partir des données (machine learning), par exemple via les objets connectés.</p></div>
    </div>
    <p class="exemple"><b>Chez Sport’Tours :</b> chaque passage en caisse avec la carte de fidélité enregistre qui achète quoi, quand et pour combien. Avec ces données, le magasin peut envoyer une offre « running » aux seuls coureurs, au bon moment.</p>

    <h2>Les 3 piliers de l’économie numérique</h2>
    <div data-anim="piliers"></div>
    <div class="cartes">
      <div><b>Pilier technologique</b><p>Le codage en nombres augmente les capacités de <b>stockage, de traitement et de transmission</b> des données. Il fait naître des innovations de <b>produits</b> (objets connectés, e-commerce, services en ligne) et de <b>procédés</b> (logistique, paiement).</p></div>
      <div><b>Pilier économique</b><p>De <b>nouveaux acteurs</b> apparaissent : les GAFAM (Google, Apple, Facebook, Amazon, Microsoft) et les <b>pure players</b>, qui vendent uniquement en ligne. Et de <b>nouveaux secteurs</b> : jeux vidéo, e-commerce, contenus en ligne, hébergement de données…</p></div>
      <div><b>Pilier social</b><p>Les particuliers utilisent le numérique pour tout : loisirs, santé, banque, études, communication. Ils inventent de <b>nouveaux usages</b> : consommation collaborative, réseaux sociaux, partage de connaissances.</p></div>
    </div>
    <details class="correction"><summary>Vrai ou faux ? « Un pure player a des magasins et un site internet. »</summary>
      <p><b>Faux.</b> Un pure player vend <b>uniquement en ligne</b>. Une enseigne qui a des magasins et un site, comme Decathlon, est une enseigne <b>omnicanale</b>.</p>
    </details>

    <h2>Les 3 bouleversements pour les entreprises</h2>
    <ol class="etapes" data-libre>
      <li><b>Des innovations de plus en plus rapides</b><p>Les technologies et les services deviennent vite obsolètes. Les clients réclament de l’innovation et une bonne expérience. Une entreprise qui ne passe pas au numérique risque de perdre ses clients, voire de <b>disparaître</b>.</p></li>
      <li><b>La dématérialisation et la mondialisation des échanges</b><p>Banque, tourisme, transport : les échanges se font en ligne. Les frontières comptent moins, n’importe qui peut vendre à n’importe qui. D’après ton cours, <b>40 %</b> des 15 sites d’e-commerce les plus visités par les Français sont <b>étrangers</b>, surtout américains.</p></li>
      <li><b>De nouvelles formes de concurrence</b><p>Les entreprises traditionnelles affrontent les <b>pure players</b>, mais aussi les <b>consommateurs eux-mêmes</b>, qui vendent ou louent via des plateformes. Le numérique abaisse les <b>barrières à l’entrée</b> et la gratuité bouscule les acteurs historiques.</p></li>
    </ol>
    <div class="savais"><b>Le savais-tu ?</b> On parle d’<b>ubérisation</b> quand une plateforme mobile met directement en contact clients et prestataires, gratuitement et en temps réel, et concurrence de front un secteur classique. Le mot vient d’Uber, face aux taxis.</div>
    <p class="situation"><b>À toi :</b> cite deux concurrents « numériques » de Sport’Tours qui n’existaient pas il y a 20 ans.</p>
    <details class="correction"><summary>Voir une réponse possible</summary>
      <p>Un <b>pure player</b> d’articles de sport qui livre en 24 h, et une <b>plateforme entre particuliers</b> (type Leboncoin ou Vinted) où l’on revend vélos et chaussures d’occasion : ce sont les deux nouvelles concurrences du cours.</p>
    </details>

    <h2>Méthode CEJM : répondre à une question</h2>
    <ol class="etapes">
      <li><b>Définir</b><p>Commence par définir la notion avec les mots du cours (ex. « un pure player est… »).</p></li>
      <li><b>Expliquer</b><p>Explique le mécanisme : cause, puis conséquence pour l’entreprise.</p></li>
      <li><b>Illustrer</b><p>Appuie-toi sur un chiffre ou un exemple tiré des documents du sujet.</p></li>
      <li><b>Conclure</b><p>Réponds clairement à la question posée, en une phrase.</p></li>
    </ol>
  `
});

R.fiche({
  id: 'echanges-numeriques', sous: 'Économie',
  matiere: 'cejm',
  titre: 'Le numérique transforme les échanges',
  resume: 'Partie 2 (A) : relations marchandes et non marchandes, e-commerce et m-commerce, places de marché, désintermédiation et réintermédiation.',
  date: '2026-11-20',
  contenu: `
    <p class="retenir"><b>L’idée :</b> avec les <b>TIC</b> (technologies de l’information et de la communication), les échanges se <b>dématérialisent</b>. De nouveaux modèles économiques naissent, presque tous appuyés sur des <b>plateformes</b>.</p>

    <h2>Qui échange avec qui ? Les relations marchandes</h2>
    <p>Une relation <b>marchande</b> est commerciale : il y a un prix. En ligne, c’est l’<b>e-commerce</b>. Le cours en distingue quatre.</p>
    <table>
      <tr><th>Sigle</th><th>Qui vend à qui ?</th><th>Exemple</th></tr>
      <tr><td><b>BtoB</b></td><td>Une entreprise à une entreprise</td><td>Valeo vend des pièces à un constructeur auto</td></tr>
      <tr><td><b>BtoC</b></td><td>Une entreprise à un particulier</td><td>Amazon, ou le site de Sport’Tours</td></tr>
      <tr><td><b>CtoC</b></td><td>Un particulier à un particulier</td><td>BlaBlaCar, Leboncoin</td></tr>
      <tr><td><b>BtoG</b></td><td>Une entreprise à une administration</td><td>Répondre à l’appel d’offres d’une mairie</td></tr>
    </table>
    <div class="attention"><b>Deux erreurs dans le cours :</b> il annonce « deux points » mais en liste <b>quatre</b> (BtoB, BtoC, CtoC, BtoG). Et BtoG veut dire <b>Business to Government</b>, pas « commerce to gouvernement ». Le B, c’est toujours l’entreprise (business), le C le consommateur.</div>
    <p class="exemple"><b>Chez Sport’Tours :</b> le magasin vend des maillots à un club de foot (BtoB), des baskets aux clients (BtoC) et équipe l’équipe de la mairie de Tours après un appel d’offres (BtoG).</p>

    <h2>Les relations non marchandes</h2>
    <p>Pas de prix, mais de vrais échanges :</p>
    <div class="cartes">
      <div><b>Avec l’administration</b><p>Démarches en ligne, comme les déclarations sociales des entreprises sur net-entreprises.fr.</p></div>
      <div><b>Avec les associations</b><p>Les organisations à but non lucratif, comme la Croix-Rouge française.</p></div>
      <div><b>Prêt et services gratuits</b><p>Prêter un objet ou un canapé : Couchsurfing, prêt d’outils entre voisins.</p></div>
      <div><b>Accès à l’information</b><p>Consulter et partager des contenus, comme sur YouTube.</p></div>
    </div>
    <details class="correction"><summary>Vrai ou faux ? « Un échange sans argent n’est pas un échange économique. »</summary>
      <p><b>Faux.</b> Les relations <b>non marchandes</b> (prêt, information, démarches) sont aussi des échanges. Elles n’ont simplement pas de prix.</p>
    </details>

    <h2>L’e-commerce grimpe, porté par le smartphone</h2>
    <p>Le commerce en ligne aux particuliers (BtoC) progresse fortement. Le moteur : les achats sur smartphone, le <b>m-commerce</b> (mobile commerce). La crise sanitaire a fait bondir les achats en ligne en 2020, et la tendance continue.</p>
    <div class="savais"><b>Le savais-tu ?</b> Un même client achète souvent en <b>plusieurs étapes</b> : il repère le produit sur son téléphone, l’essaie en magasin, puis l’achète là où c’est le plus pratique. Pour Sport’Tours, le site et le magasin travaillent ensemble.</div>

    <h2>Les places de marché (marketplaces)</h2>
    <p>Au départ, c’est un espace d’un site marchand ouvert à des <b>vendeurs extérieurs</b>. Plus largement, c’est une plateforme d’achat et de vente entre professionnels et particuliers.</p>
    <div class="cartes">
      <div><b>Pour le petit commerçant</b><p>Il vend ses articles sur un grand site, profite de son <b>trafic</b> et trouve facilement des clients.</p></div>
      <div><b>Pour le site marchand</b><p>Il prend une <b>commission</b> sur chaque vente et élargit son offre sans acheter de stock.</p></div>
      <div><b>Pour le client</b><p>Plus de choix au même endroit, avec un seul compte et un seul paiement.</p></div>
    </div>
    <p>D’après ton cours, <b>61 %</b> des consommateurs achètent plutôt sur une place de marché que sur le site d’une marque (2025). Decathlon a ouvert sa propre place de marché en <b>2021</b> pour accueillir d’autres vendeurs et élargir son offre.</p>
    <p class="situation"><b>À toi :</b> Sport’Tours peut-il vendre ses raquettes de padel sur la place de marché d’un grand site ? Un avantage, un inconvénient.</p>
    <details class="correction"><summary>Voir une réponse possible</summary>
      <p><b>Avantage :</b> il touche des clients bien au-delà de Tours grâce au trafic du site. <b>Inconvénient :</b> il paie une commission sur chaque vente, et c’est le grand site qui garde la relation avec le client.</p>
    </details>

    <h2>Moins d’intermédiaires… puis un nouveau</h2>
    <div class="cartes">
      <div><b>1. Désintermédiation</b><p>La plateforme met le producteur <b>directement</b> en contact avec le client final : des intermédiaires disparaissent.</p></div>
      <div><b>2. Réintermédiation</b><p>Mais la plateforme devient elle-même un <b>nouvel intermédiaire</b>, incontournable : Amazon, Uber, eBay, Alibaba, Apple, Google.</p></div>
    </div>
    <p><b>L’ubérisation</b> suscite des <b>craintes</b> (emplois précaires) et des <b>promesses</b> (marché élargi, prix plus bas). Quelques plateformes géantes captent aujourd’hui l’essentiel du trafic.</p>
  `
});

R.fiche({
  id: 'plateformes', sous: 'Économie',
  matiere: 'cejm',
  titre: 'L’économie des plateformes',
  resume: 'Partie 2 (B) : les 4 types de plateformes, les plateformes multifaces, les effets de réseau, et les enjeux : un marché plus efficace, mais un risque de monopole.',
  date: '2026-11-20',
  contenu: `
    <p class="retenir"><b>L’idée :</b> la plateforme est au <b>cœur</b> de l’économie numérique. Elle fait se rencontrer des utilisateurs qui ont des besoins différents, et elle vaut d’autant plus qu’elle en attire beaucoup.</p>

    <h2>Les 4 types de plateformes</h2>
    <div class="cartes">
      <div><b>Échange direct</b><p>Places de marché et économie collaborative : Darty, Leboncoin.</p></div>
      <div><b>Audience et contenus</b><p>Google, Spotify, Facebook, Instagram, YouTube.</p></div>
      <div><b>Travail</b><p>Des outils pour travailler ensemble, comme l’ENT de ton lycée.</p></div>
      <div><b>Financement</b><p>Financement participatif et paiement : KissKissBankBank, Ulule, Lydia.</p></div>
    </div>

    <h2>Une plateforme a plusieurs « faces »</h2>
    <p>Une plateforme est <b>multiface</b> : c’est un intermédiaire qui met en relation plusieurs <b>catégories d’utilisateurs</b>.</p>
    <div data-anim="faces"></div>
    <p>Les plateformes de consommation collaborative ont <b>2 faces</b> : l’<b>offre</b> et la <b>demande</b>. On peut être d’un seul côté, ou des deux. Sur Airbnb, très peu d’utilisateurs sont à la fois hôtes et voyageurs : la face <b>demande</b> est bien plus grande.</p>
    <details class="correction"><summary>Vrai ou faux ? « Sur Vinted, on peut être sur les deux faces. »</summary>
      <p><b>Vrai.</b> On peut vendre ses vieilles baskets (face offre) et acheter un sweat (face demande) avec le même compte.</p>
    </details>

    <h2>L’effet de réseau : plus on est, plus ça vaut</h2>
    <p>Un service en réseau rend ses utilisateurs d’autant plus satisfaits qu’ils sont <b>nombreux</b>. C’est l’<b>effet de réseau</b>, ou <b>externalité de réseau</b>. Il peut être direct ou indirect.</p>
    <div data-anim="reseau"></div>
    <p class="exemple"><b>BlaBlaCar :</b> plus il y a de conducteurs, plus un passager trouve un trajet. Et plus il y a de passagers, plus un conducteur partage les frais de son trajet. Chaque face attire l’autre.</p>
    <div class="savais"><b>Le savais-tu ?</b> C’est pour ça que tant d’applications sont <b>gratuites</b> au lancement : il faut vite atteindre beaucoup d’utilisateurs, sinon personne ne vient.</div>

    <h2>Les enjeux : bonne ou mauvaise nouvelle pour le marché ?</h2>
    <table>
      <tr><th></th><th>Le marché fonctionne mieux</th><th>Risque de monopole numérique</th></tr>
      <tr><td>Information</td><td>Les avis et les notes réduisent l’<b>asymétrie d’information</b> (ex. Airbnb)</td><td>La plateforme dominante contrôle les données</td></tr>
      <tr><td>Offre et prix</td><td>Plus d’offre, donc des prix qui baissent et une meilleure qualité</td><td>De nouvelles <b>barrières à l’entrée</b> pour les concurrents</td></tr>
      <tr><td>Concurrence</td><td>Des marchés plus concurrentiels</td><td>Une position dominante qui se renforce toute seule</td></tr>
    </table>
    <h3>Pourquoi le géant devient de plus en plus fort</h3>
    <div data-anim="monopole"></div>
    <p>Sur un site marchand, les coûts sont surtout <b>fixes</b> : une vente de plus ne coûte presque rien. Donc plus la plateforme vend, plus son <b>coût moyen baisse</b> : ce sont des <b>rendements croissants</b>. Ajoutez les effets de réseau, et on obtient un <b>monopole numérique</b>, comme l’écosystème Google (Chrome, Gmail, Drive, Maps, Pay, YouTube).</p>
    <div class="formule"><b>Coût moyen</b> = (coûts fixes + coûts variables) ÷ quantité vendue : avec des coûts fixes énormes et des coûts variables presque nuls, il baisse à chaque vente.</div>
    <p class="situation"><b>À toi :</b> explique en deux phrases pourquoi un nouveau réseau social a du mal à concurrencer Instagram.</p>
    <details class="correction"><summary>Voir une réponse possible</summary>
      <p>Instagram bénéficie d’un fort <b>effet de réseau</b> : on y reste parce que nos amis et les créateurs y sont. Un nouveau réseau, presque vide, apporte peu de valeur à ses premiers utilisateurs : c’est une <b>barrière à l’entrée</b>.</p>
    </details>
  `
});

R.diaporama({
  matiere: 'cejm', groupe: 'Les évolutions économiques liées à la révolution numérique', prefixe: 'numerique', pdf: 'visuels/cejm/cejm-revolution-numerique.pdf',
  pages: [
    ['La révolution numérique', 'eco-numerique'],
    ['L’économie numérique, c’est quoi ?', 'eco-numerique'],
    ['Les 3 piliers', 'eco-numerique'],
    ['Les 3 bouleversements', 'eco-numerique'],
    ['Qui échange avec qui ?', 'echanges-numeriques'],
    ['Les relations non marchandes', 'echanges-numeriques'],
    ['Les places de marché', 'echanges-numeriques'],
    ['Désintermédiation et réintermédiation', 'echanges-numeriques'],
    ['Les 4 types de plateformes', 'plateformes'],
    ['Plateformes multifaces et effets de réseau', 'plateformes'],
    ['Les enjeux des plateformes', 'plateformes'],
    ['À toi de jouer', 'plateformes']
  ]
});

R.fiche({
  id: 'phygital', sous: 'Management',
  matiere: 'cejm',
  titre: 'Le commerce face au numérique : phygital et omnicanal',
  resume: 'Les 10 notions clés (transformation digitale, plateformisation, phygital, pure player, omnicanal, click and collect, marketplace, désintermédiation, réintermédiation), puis la situation : un magasin indépendant face à Amazon passe au phygital et fidélise ses clients.',
  date: '2026-11-28',
  contenu: `
    <div class="situation"><b>La situation</b> Un magasin indépendant perd ses clients au profit d’Amazon. Que faire ? Passer au <b>phygital</b> : un site marchand, le retrait en magasin et le conseil personnalisé que le géant du web ne sait pas offrir.</div>

    <h2>Les 10 notions à maîtriser</h2>
    <div class="cartes">
      <div><b>Transformation digitale</b><p>Intégrer le numérique dans tout le fonctionnement : production, vente, relation client, organisation.</p></div>
      <div><b>Modèle économique réinventé</b><p>Changer la façon de créer, livrer et capter la valeur : nouvelles sources de revenus.</p></div>
      <div><b>Plateformisation</b><p>Devenir une plateforme qui met en relation offreurs et demandeurs, sans forcément produire. Ex. Uber, Airbnb.</p></div>
      <div><b>Phygital</b><p>Physique + digital : une expérience fluide entre le magasin et les outils numériques.</p></div>
      <div><b>Pure player</b><p>Vend uniquement sur Internet, sans magasin. Ex. Amazon à ses débuts, Veepee.</p></div>
      <div><b>Omnicanal</b><p>Tous les canaux (magasin, site, appli, réseaux) reliés : le client passe de l’un à l’autre sans rupture.</p></div>
      <div><b>Click and collect</b><p>Commander et payer en ligne, retirer en magasin.</p></div>
      <div><b>Marketplace</b><p>Plateforme qui héberge des vendeurs tiers et prend une commission, sans posséder le stock.</p></div>
      <div><b>Désintermédiation</b><p>Supprimer des intermédiaires : le producteur vend directement au consommateur.</p></div>
      <div><b>Réintermédiation</b><p>De nouveaux intermédiaires numériques arrivent : plateformes, comparateurs. Ex. Amazon.</p></div>
    </div>
    <div class="attention"><b>Ne confonds pas</b> <b>Multicanal</b> : plusieurs canaux qui fonctionnent chacun de leur côté. <b>Omnicanal</b> : les canaux sont reliés (même stock, même compte client, mêmes prix). Le <b>phygital</b> est la version concrète de l’omnicanal en magasin.</div>

    <h2>Le plan de passage au phygital</h2>
    <ol class="etapes">
      <li><b>Diagnostiquer l’offre</b><p>Quels produits mettre en ligne d’abord ? Les best-sellers et ceux à forte marge.</p></li>
      <li><b>Choisir un outil simple</b><p>Shopify, PrestaShop ou WooCommerce, plutôt qu’un site sur mesure coûteux.</p></li>
      <li><b>Construire le site</b><p>Tout le catalogue, des fiches produits soignées (photos, description, avis), paiement sécurisé, espace client.</p></li>
      <li><b>Livrer de deux façons</b><p>À domicile et en click and collect : le magasin devient un atout face à Amazon.</p></li>
      <li><b>Organiser l’arrière</b><p>Un stock partagé magasin-site pour éviter les ruptures, une zone de retrait, la gestion des retours.</p></li>
      <li><b>Former et déployer pas à pas</b><p>Former l’équipe aux commandes en ligne, tester, ajuster, puis généraliser.</p></li>
    </ol>
    <div class="exemple"><b>Pour gagner en visibilité</b> Référencer quelques produits sur une marketplace (Amazon, Cdiscount) en plus du site, et animer les réseaux sociaux.</div>

    <h2>L’arme du magasin : le conseil</h2>
    <div class="cartes">
      <div><b>Le dire</b><p>Mettre en avant le conseil et le SAV humains, ce qu’Amazon n’offre pas.</p></div>
      <div><b>L’assurer</b><p>Former les vendeurs à l’expertise produit.</p></div>
      <div><b>Le réserver</b><p>Prise de rendez-vous en ligne : essayage, démonstration, retouche.</p></div>
      <div><b>Le prolonger</b><p>Carte de fidélité et suivi après l’achat.</p></div>
    </div>

    <h2>Fidéliser : l’exemple d’un magasin de chaussures</h2>
    <p><b>Le diagnostic</b> : on rachète des chaussures rarement, personne ne recontacte le client, il ne voit pas les nouveautés, rien ne le pousse à revenir ici plutôt qu’ailleurs, et sa pointure n’est pas mémorisée.</p>
    <table>
      <tr><th>Action</th><th>Comment</th><th>Indicateur de suivi</th></tr>
      <tr><td>Carte de fidélité</td><td>Un point par paire, une récompense à la 3e (kit d’entretien, remise)</td><td>Fréquence d’achat avant / après, clients actifs</td></tr>
      <tr><td>Relance au bon moment</td><td>Un SMS 10 à 12 mois après l’achat, quand la paire s’use : −10 % pendant 15 jours</td><td>Clients revenus ÷ messages envoyés</td></tr>
      <tr><td>Événement en magasin</td><td>Avant-première de collection, atelier entretien du cuir, ventes privées</td><td>Participants et panier moyen du jour</td></tr>
    </table>
    <p>Pour garder le contact sans budget publicitaire : Instagram, Facebook, une liste WhatsApp ou SMS. Indicateur global : la part des clients qui achètent au moins 2 paires dans l’année.</p>
    <details class="correction"><summary>Question d’examen : en quoi le phygital permet-il à un indépendant de résister à un pure player ?</summary>
      <p>Le phygital lui permet de vendre en ligne comme le pure player (site, click and collect) tout en gardant ce que celui-ci n’a pas : un lieu physique, le <b>conseil personnalisé</b>, l’essayage et un SAV humain. Le click and collect fait venir le client en magasin, où le vendeur peut le conseiller, lui proposer des produits complémentaires et le fidéliser.</p>
    </details>
    <div class="retenir">Face au numérique, le commerce physique ne disparaît pas : il devient <b>phygital</b>. Le site attire, le magasin conseille, la fidélisation fait revenir.</div>
  `
});

R.diaporama({
  matiere: 'cejm', groupe: 'Le commerce face au numérique : phygital et omnicanal', prefixe: 'phygital', pdf: 'visuels/cejm/cejm-phygital.pdf',
  pages: [
    ['Le commerce passe au phygital', 'phygital'],
    ['Les 10 notions clés', 'phygital'],
    ['Multicanal, omnicanal, phygital', 'phygital'],
    ['Le plan de passage au phygital', 'phygital'],
    ['Fidéliser : le magasin de chaussures', 'phygital']
  ]
});
;

// ===== data/cejm1.js =====
// CEJM · Année 1 (MCO 1) : cours, exercices et cas de l'an dernier, regroupés par thème.
// annee: 1 range la fiche dans la partie « Année 1 » de la matière. Les erreurs repérées dans les copies sont corrigées dans des encadrés « attention ».

// ---------- ÉCONOMIE ----------

R.fiche({
  id: 'a1-agents-marches', annee: 1, sous: 'Économie', matiere: 'cejm',
  titre: 'Les agents économiques et le fonctionnement des marchés',
  resume: 'Les 6 agents, flux réels et monétaires, circuit économique, offre, demande et prix d’équilibre, structures de marché, asymétrie d’information, externalités et rôle de l’État.',
  date: '2025-10-01',
  contenu: `
    <p class="retenir"><b>L’idée :</b> l’économie, c’est un grand réseau d’<b>agents</b> qui produisent, consomment, épargnent et financent. Ils se rencontrent sur des <b>marchés</b> où l’offre et la demande fixent les prix.</p>

    <h2>Les 6 agents économiques</h2>
    <p>Un <b>agent économique</b> est une personne physique ou morale qui prend des décisions économiques : produire, consommer, épargner, investir, financer. Tous sont <b>interdépendants</b>.</p>
    <div class="cartes">
      <div><b>Les ménages</b><p>Consomment, épargnent, offrent leur travail. Ex. une famille, un étudiant.</p></div>
      <div><b>Les entreprises</b><p>Produisent des biens et des services marchands. Ex. Auchan, Decathlon.</p></div>
      <div><b>Les administrations publiques</b><p>Produisent des services non marchands et redistribuent les richesses. Ex. l’État, les collectivités, l’hôpital public.</p></div>
      <div><b>Les institutions financières</b><p>Financent l’économie. Ex. banques, assurances.</p></div>
      <div><b>Les ISBLSM</b><p>Institutions sans but lucratif au service des ménages : services non marchands. Ex. syndicats, associations.</p></div>
      <div><b>Le reste du monde</b><p>Tous les échanges avec l’étranger. Ex. importateurs, exportateurs.</p></div>
    </div>

    <h2>Flux réels et flux monétaires</h2>
    <table>
      <tr><th>Flux réels</th><th>Flux monétaires</th></tr>
      <tr><td>Échange d’un bien ou d’un service (matériel ou immatériel). Ex. l’entreprise livre des produits.</td><td>L’argent versé en contrepartie. Ex. le client paie la facture, l’entreprise paie un salaire.</td></tr>
    </table>
    <p><b>Le circuit économique simplifié :</b> les ménages offrent leur travail aux entreprises, qui leur versent un revenu. Avec ce revenu, les ménages achètent ce que produisent ces mêmes entreprises. La boucle est bouclée.</p>
    <div class="cartes">
      <div><b>Bien ou service marchand</b><p>Vendu sur un marché à un prix qui couvre au moins son coût. Ex. un abonnement Netflix.</p></div>
      <div><b>Non marchand</b><p>Produit par une administration ou une association, gratuit ou presque. Ex. l’école publique.</p></div>
      <div><b>Financement</b><p>Interne (autofinancement) ou externe (emprunt, appel aux actionnaires).</p></div>
    </div>
    <p class="exemple"><b>Exercice de l’agence de voyages sur mesure :</b> agences locales (relation partenariale), clients (relation commerciale), banques et Bpifrance (relation financière), 25 collaborateurs (relation de travail). Flux réel : la prestation de voyage. Flux monétaires : le paiement du voyage, les salaires.</p>

    <h2>Le marché : l’offre rencontre la demande</h2>
    <p>Un <b>marché</b> est un lieu, réel ou virtuel, où l’offre et la demande se rencontrent pour fixer un <b>prix d’équilibre</b>. Ex. la Bourse, Amazon, un supermarché.</p>
    <div class="cartes">
      <div><b>L’offre</b><p>La quantité que les producteurs veulent vendre à un prix donné. Le prix monte : l’offre augmente.</p></div>
      <div><b>La demande</b><p>La quantité que les acheteurs veulent acheter à un prix donné. Le prix monte : la demande baisse.</p></div>
      <div><b>Le prix d’équilibre</b><p>Là où l’offre égale la demande. Trop haut : des invendus. Trop bas : une pénurie.</p></div>
    </div>
    <table>
      <tr><th>Marché</th><th>Ce qui s’échange</th><th>Exemple</th></tr>
      <tr><td>Biens et services</td><td>Des produits</td><td>Automobile, alimentaire</td></tr>
      <tr><td>Travail</td><td>Le travail des salariés</td><td>France Travail, LinkedIn</td></tr>
      <tr><td>Capitaux</td><td>Des fonds</td><td>Banques, Bourse</td></tr>
      <tr><td>Changes</td><td>Des devises</td><td>Euro, dollar, yen</td></tr>
    </table>

    <h2>Les 4 structures de marché</h2>
    <div class="cartes">
      <div><b>Concurrence pure et parfaite</b><p>Beaucoup de vendeurs et d’acheteurs, produits identiques, personne ne fixe le prix. Ex. un marché agricole comme le blé.</p></div>
      <div><b>Monopole</b><p>Un seul vendeur. Ex. SNCF Réseau pour les rails.</p></div>
      <div><b>Oligopole</b><p>Quelques entreprises dominent. Ex. les opérateurs téléphoniques.</p></div>
      <div><b>Concurrence monopolistique</b><p>Des produits différenciés, le marketing compte beaucoup. Ex. les marques de sport.</p></div>
    </div>
    <div class="attention"><b>À corriger dans ta copie :</b> le supermarché n’est pas un bon exemple de concurrence pure et parfaite (les marques sont différenciées), et La Poste n’a plus le monopole du courrier depuis 2011. Préfère le blé et SNCF Réseau.</div>

    <h2>Quand le marché fonctionne mal</h2>
    <div class="cartes">
      <div><b>Asymétrie d’information</b><p>Une partie en sait plus que l’autre. Ex. le vendeur connaît les défauts de la voiture, pas l’acheteur. La confiance chute.</p></div>
      <div><b>Entraves à la concurrence</b><p>Entente entre concurrents, abus de position dominante, barrières à l’entrée (notoriété, coût d’entrée, brevets).</p></div>
      <div><b>Externalités</b><p>Effet sur des tiers extérieurs à l’échange : positif (rénovation d’un parc) ou négatif (pollution d’une usine).</p></div>
      <div><b>Accord de coopération</b><p>Des concurrents peuvent coopérer pour innover, sans créer d’entente illicite.</p></div>
    </div>
    <p>L’<b>État</b> régule : il fait les lois, prélève des impôts, contrôle (la DGCCRF protège les consommateurs) et corrige les défaillances du marché.</p>
    <details class="correction"><summary>Vrai ou faux ? « Quand le prix monte, la demande monte aussi. »</summary>
      <p><b>Faux.</b> C’est l’<b>offre</b> qui monte avec le prix. La demande, elle, baisse.</p>
    </details>
    <p class="situation"><b>À toi :</b> chez Sport’Tours, cite un flux réel et un flux monétaire avec un client, puis avec un salarié.</p>
    <details class="correction"><summary>Voir une réponse possible</summary>
      <p>Client : la paire de baskets (réel) contre 90 € (monétaire). Salarié : son travail (réel) contre son salaire (monétaire).</p>
    </details>
  `
});

R.fiche({
  id: 'a1-croissance', annee: 1, sous: 'Économie', matiere: 'cejm',
  titre: 'La croissance économique et le PIB',
  resume: 'Définition de la croissance, le PIB, les facteurs de croissance, ses limites sociales et écologiques, et des pays en croissance ou en stagnation.',
  date: '2025-11-15',
  contenu: `
    <p class="retenir"><b>La croissance économique</b> est l’augmentation de la production de biens et de services d’un pays sur une période donnée. En France, on la mesure par l’évolution du <b>PIB</b>.</p>

    <h2>Le PIB, le thermomètre de la production</h2>
    <p>Le <b>produit intérieur brut</b> mesure la valeur de tous les biens et services produits dans un pays en un an. Quand il augmente d’une année sur l’autre, il y a croissance.</p>
    <div class="formule">Taux de croissance = (PIB de l’année − PIB de l’année précédente) ÷ PIB de l’année précédente × 100</div>

    <h2>Ce qui fait la croissance</h2>
    <ol class="etapes" data-libre>
      <li><b>Les facteurs de production</b><p>Du travail et du capital disponibles et flexibles.</p></li>
      <li><b>La démographie</b><p>Une population active nombreuse et qualifiée.</p></li>
      <li><b>Le capital technique</b><p>Machines, équipements, infrastructures accumulés.</p></li>
      <li><b>Le progrès technique</b><p>Les innovations produisent plus avec autant.</p></li>
      <li><b>La gouvernance</b><p>Des institutions politiques, économiques et administratives de qualité.</p></li>
    </ol>

    <h2>Les limites de la croissance</h2>
    <div class="cartes">
      <div><b>Limites sociales</b><p>La croissance peut s’accompagner d’inégalités qui augmentent.</p></div>
      <div><b>Limites écologiques</b><p>Externalités négatives, gaz à effet de serre, épuisement des ressources naturelles.</p></div>
    </div>
    <div class="savais"><b>Le savais-tu ?</b> Le PIB ne mesure pas le bien-être. Pour cela, on regarde aussi l’<b>IDH</b> (indice de développement humain), qui combine revenu, santé (espérance de vie) et éducation.</div>

    <h2>Croissance ou stagnation : 4 exemples</h2>
    <table>
      <tr><th>Pays</th><th>Situation</th><th>Pourquoi</th></tr>
      <tr><td>Inde</td><td>Croissance</td><td>Secteur technologique, services, forte consommation intérieure</td></tr>
      <tr><td>Vietnam</td><td>Croissance</td><td>Exportations industrielles, investissements étrangers</td></tr>
      <tr><td>Japon</td><td>Stagnation</td><td>Croissance proche de zéro depuis les années 1990, population vieillissante</td></tr>
      <tr><td>Italie</td><td>Stagnation</td><td>Dette publique élevée, faible dynamisme</td></tr>
    </table>
    <details class="correction"><summary>Vrai ou faux ? « Un PIB qui augmente veut dire que tout le monde vit mieux. »</summary>
      <p><b>Faux.</b> La croissance peut creuser les inégalités et abîmer l’environnement. D’où l’intérêt de l’IDH.</p>
    </details>
  `
});

// ---------- DROIT ----------

R.fiche({
  id: 'a1-contrat', annee: 1, sous: 'Droit', matiere: 'cejm',
  titre: 'La formation du contrat et ses clauses',
  resume: 'Liberté contractuelle et bonne foi, pourparlers et avant-contrat, 3 conditions de validité, vices du consentement, effets du contrat, 5 clauses, et 6 cas pratiques corrigés.',
  date: '2025-12-01',
  contenu: `
    <p class="retenir"><b>Le contrat</b> est un accord de volontés qui crée des obligations. Une fois signé, il a <b>force obligatoire</b> : il s’impose comme une loi entre les parties.</p>

    <h2>Les 3 principes de base</h2>
    <div class="cartes">
      <div><b>L’autonomie de la volonté</b><p>Chacun est libre de contracter ou non, et de choisir avec qui. Ex. une entreprise choisit son fournisseur.</p></div>
      <div><b>La liberté contractuelle</b><p>On fixe librement le contenu, dans le respect des règles d’ordre public (droit du travail, de la consommation).</p></div>
      <div><b>La bonne foi</b><p>Être loyal et honnête avant, pendant et après le contrat. Ex. donner des informations exactes sur le bien vendu.</p></div>
    </div>

    <h2>De la discussion à la signature</h2>
    <ol class="etapes">
      <li><b>Les pourparlers</b><p>Discussions libres : chacun peut y mettre fin, mais pas de façon abusive (brutale, de mauvaise foi).</p></li>
      <li><b>L’avant-contrat</b><p>Un accord qui engage déjà en partie. Ex. la promesse de vente.</p></li>
      <li><b>La conclusion</b><p>La rencontre d’une offre et d’une acceptation. En ligne : le double clic de validation.</p></li>
    </ol>

    <h2>Les 3 conditions de validité</h2>
    <table>
      <tr><th>Condition</th><th>Ce qu’elle veut dire</th><th>Exemple</th></tr>
      <tr><td><b>Consentement</b></td><td>Libre et éclairé</td><td>Validation de la commande par un clic</td></tr>
      <tr><td><b>Capacité</b></td><td>Avoir l’aptitude juridique à contracter</td><td>Un mineur ou un majeur sous tutelle ne signe pas seul</td></tr>
      <tr><td><b>Contenu licite et certain</b></td><td>L’objet est autorisé et bien défini</td><td>Vendre un produit légal qui existe</td></tr>
    </table>
    <p>Si une condition manque, le contrat est <b>nul</b> : il est effacé comme s’il n’avait jamais existé. Nullité <b>absolue</b> (intérêt général) ou <b>relative</b> (protection d’une partie).</p>
    <h3>Les 3 vices du consentement</h3>
    <div class="cartes">
      <div><b>L’erreur</b><p>Se tromper sur une qualité essentielle. Ex. acheter une copie en croyant acheter l’original.</p></div>
      <div><b>Le dol</b><p>Un mensonge ou une manœuvre pour tromper l’autre, y compris en cachant une information décisive.</p></div>
      <div><b>La violence</b><p>Une contrainte physique ou morale pour forcer la signature.</p></div>
    </div>

    <h2>Les effets du contrat</h2>
    <div class="cartes">
      <div><b>Force obligatoire</b><p>Il s’exécute tel qu’il a été signé. On ne le modifie que d’un commun accord.</p></div>
      <div><b>Effet relatif</b><p>Il ne concerne que les parties signataires.</p></div>
      <div><b>Obligations réciproques</b><p>Chaque partie doit quelque chose à l’autre (livrer, payer).</p></div>
    </div>

    <h2>Les 5 clauses à connaître</h2>
    <table>
      <tr><th>Clause</th><th>Elle sert à…</th><th>Exemple</th></tr>
      <tr><td>Réserve de propriété</td><td>Rester propriétaire jusqu’au paiement complet</td><td>Le concessionnaire reste propriétaire de la voiture jusqu’au dernier euro</td></tr>
      <tr><td>Clause pénale</td><td>Fixer d’avance les dommages-intérêts en cas d’inexécution</td><td>200 € par jour de retard de livraison</td></tr>
      <tr><td>Clause résolutoire</td><td>Mettre fin automatiquement au contrat en cas de manquement</td><td>Loyer impayé : bail résilié</td></tr>
      <tr><td>Limitative de responsabilité</td><td>Plafonner la réparation due</td><td>Remboursement du produit seulement</td></tr>
      <tr><td>Renégociation</td><td>Revoir le contrat si les conditions changent</td><td>Flambée des matières premières</td></tr>
    </table>

    <h2>Les 6 cas pratiques, corrigés</h2>
    <details class="correction"><summary>1. Le smartphone défectueux et la clause « aucune responsabilité »</summary>
      <p>Entre un professionnel et un consommateur, cette clause est <b>abusive</b> : elle est réputée non écrite. Camille garde la <b>garantie légale de conformité</b> (2 ans) : réparation, remplacement ou remboursement. Notion : clause limitative de responsabilité, interdite ici.</p>
    </details>
    <details class="correction"><summary>2. Fit&amp;Go : clause pénale de 1 000 € par jour de retard</summary>
      <p>Elle est <b>valable</b> : le fournisseur l’a signée (force obligatoire). Elle fixe d’avance les dommages-intérêts : 5 jours = 5 000 €. Nuance : le juge peut la réduire si elle est <b>manifestement excessive</b>.</p>
    </details>
    <details class="correction"><summary>3. Le local en zone inondable caché par l’agence</summary>
      <p>C’est un <b>dol</b> (dissimulation volontaire d’une information décisive). L’acheteur peut demander la <b>nullité du contrat</b> et des <b>dommages-intérêts</b>.</p>
    </details>
    <div class="attention"><b>À corriger dans ta copie :</b> pour le dol, la sanction n’est pas une « amende » (c’est du pénal) mais la nullité du contrat et des dommages-intérêts (civil).</div>
    <details class="correction"><summary>4. Le prestataire de 17 ans sans autorisation</summary>
      <p>Contrat non valable : il manque la <b>capacité</b>. Le mineur ne peut pas s’engager seul : nullité relative, qui le protège.</p>
    </details>
    <details class="correction"><summary>5. L’annonceur qui se retire la veille de la signature</summary>
      <p>On est au stade des <b>pourparlers</b> : la rupture est libre. Mais se retirer brutalement, sans motif, après deux mois, peut être une <b>rupture abusive</b> : l’agence peut obtenir le remboursement des frais engagés (pas le profit espéré).</p>
    </details>
    <details class="correction"><summary>6. Le transporteur et le prix de l’essence qui double</summary>
      <p>Il ne peut pas changer ses tarifs seul (force obligatoire). Il aurait dû prévoir une <b>clause de renégociation</b>. À défaut, la loi (<b>imprévision</b>) lui permet de demander une renégociation si le changement était imprévisible et rend l’exécution excessivement coûteuse.</p>
    </details>
  `
});

R.fiche({
  id: 'a1-responsabilite', annee: 1, sous: 'Droit', matiere: 'cejm',
  titre: 'Les responsabilités de l’entreprise',
  resume: 'Responsabilité civile contractuelle et extracontractuelle, les 3 conditions, obligation de moyens ou de résultat, responsabilité pénale, et le cas Logisti’Pro en 4 parties.',
  date: '2026-02-01',
  contenu: `
    <p class="retenir"><b>Être responsable</b>, c’est devoir répondre de ses actes. La responsabilité <b>civile</b> répare un dommage (des dommages-intérêts à la victime). La responsabilité <b>pénale</b> punit une infraction (amende, prison, fermeture).</p>

    <h2>Les 3 conditions de la responsabilité civile</h2>
    <ol class="etapes">
      <li><b>Un dommage</b><p>Corporel (blessure), matériel (objet abîmé, perte d’argent) ou moral.</p></li>
      <li><b>Un fait générateur</b><p>Une faute, le fait d’une chose qu’on a sous sa garde, ou l’inexécution d’un contrat.</p></li>
      <li><b>Un lien de causalité</b><p>Le fait générateur a directement causé le dommage.</p></li>
    </ol>

    <h2>Contractuelle ou extracontractuelle ?</h2>
    <div class="cartes">
      <div><b>Contractuelle</b><p>Un contrat existe et n’a pas été bien exécuté. Ex. un retard de livraison.</p></div>
      <div><b>Extracontractuelle</b><p>Pas de contrat entre la victime et l’entreprise. Ex. un client qui glisse dans le magasin.</p></div>
    </div>
    <div class="cartes">
      <div><b>Obligation de moyens</b><p>On promet de tout faire pour réussir. La victime doit prouver une faute. Ex. un médecin.</p></div>
      <div><b>Obligation de résultat</b><p>On promet un résultat. Le simple échec suffit, sauf cause étrangère (force majeure). Ex. un transporteur.</p></div>
    </div>

    <h2>Le cas Logisti’Pro, en 4 situations</h2>
    <table>
      <tr><th>Situation</th><th>Responsabilité</th><th>Pourquoi</th></tr>
      <tr><td>Un client glisse sur une flaque d’huile non signalée et se fracture le poignet</td><td>Civile extracontractuelle</td><td>Dommage corporel, fait générateur (défaut d’entretien), lien direct : l’entreprise indemnise</td></tr>
      <tr><td>Livraison promise en 48 h, livrée en retard</td><td>Civile contractuelle</td><td>Obligation de résultat : le retard suffit, sauf cause étrangère</td></tr>
      <tr><td>Un colis perdu malgré la traçabilité</td><td>Civile contractuelle</td><td>Obligation de résultat ; la victime prouve le contrat (bordereau) et la non-réception</td></tr>
      <tr><td>Pollution par non-respect d’une norme environnementale</td><td>Pénale (et civile)</td><td>Infraction punie même sans intention : la négligence suffit</td></tr>
    </table>
    <div class="savais"><b>Le savais-tu ?</b> Une même faute peut entraîner <b>deux</b> responsabilités : la pénale punit l’atteinte à la société, la civile répare le préjudice des victimes (riverains, associations). La pénale est la plus grave : l’amende ne s’assure pas et l’image en prend un coup.</div>
    <details class="correction"><summary>Vrai ou faux ? « Sans intention de nuire, une entreprise ne peut pas être condamnée pénalement. »</summary>
      <p><b>Faux.</b> Pour les infractions non intentionnelles, une imprudence ou une négligence suffit.</p>
    </details>
    <p class="situation"><b>À toi :</b> un rayon de Sport’Tours mal fixé tombe sur le pied d’une cliente. Quelle responsabilité, et quelles conditions vérifier ?</p>
    <details class="correction"><summary>Voir une réponse possible</summary>
      <p>Responsabilité civile <b>extracontractuelle</b> (fait d’une chose sous la garde du magasin). Dommage corporel, fait générateur (rayon mal fixé), lien de causalité direct : le magasin et son assurance indemnisent.</p>
    </details>
  `
});

R.fiche({
  id: 'a1-propriete', annee: 1, sous: 'Droit', matiere: 'cejm',
  titre: 'La propriété industrielle : brevet, marque, contrefaçon',
  resume: 'Brevet, marque, dessins et modèles, l’INPI et l’Europe, contrefaçon et concurrence déloyale, avec Lidl contre Thermomix, Le Nain Joyeux et Casablanca.',
  date: '2026-03-01',
  contenu: `
    <p class="retenir"><b>La propriété industrielle</b> protège les créations techniques et les signes distinctifs de l’entreprise. Elle donne un <b>monopole d’exploitation</b> : personne d’autre n’a le droit de copier.</p>

    <h2>Les 3 outils de protection</h2>
    <table>
      <tr><th>Outil</th><th>Ce qu’il protège</th><th>Durée</th></tr>
      <tr><td><b>Brevet</b></td><td>Une invention technique nouvelle, inventive et applicable industriellement</td><td>20 ans maximum, non renouvelable</td></tr>
      <tr><td><b>Marque</b></td><td>Un signe distinctif : nom, logo, slogan, son</td><td>10 ans, renouvelable indéfiniment</td></tr>
      <tr><td><b>Dessins et modèles</b></td><td>L’apparence d’un produit (forme, couleurs, design)</td><td>5 ans, renouvelable jusqu’à 25 ans</td></tr>
    </table>
    <p class="exemple"><b>La basket innovante :</b> la technologie de la semelle → <b>brevet</b> ; le logo → <b>marque</b> ; le design unique → <b>dessins et modèles</b>. Sans protection, un concurrent peut copier, voire déposer à sa place.</p>

    <h2>Où déposer ?</h2>
    <div class="cartes">
      <div><b>En France</b><p>L’<b>INPI</b> : il enregistre brevets, marques, dessins, et informe les entreprises.</p></div>
      <div><b>Dans l’Union européenne</b><p>L’<b>EUIPO</b> pour la marque de l’Union européenne (27 pays d’un coup). L’<b>OEB</b> pour le brevet européen.</p></div>
      <div><b>Dans le monde</b><p>L’<b>OMPI</b> pour une protection dans plusieurs pays, en passant par l’INPI.</p></div>
    </div>

    <h2>Contrefaçon ou concurrence déloyale ?</h2>
    <table>
      <tr><th></th><th>Action en contrefaçon</th><th>Action en concurrence déloyale</th></tr>
      <tr><td>Protège</td><td>Un <b>droit déposé</b> (brevet, marque, dessin)</td><td>L’<b>entreprise</b> elle-même, même sans dépôt</td></tr>
      <tr><td>À prouver</td><td>La copie du droit protégé</td><td>Une faute (confusion, dénigrement…), un dommage et un lien</td></tr>
      <tr><td>Sanctions</td><td>Civiles (dommages-intérêts, destruction des copies) et pénales</td><td>Civiles : dommages-intérêts, cessation</td></tr>
    </table>
    <p>Les entreprises exercent souvent les <b>deux actions à la fois</b> : si la contrefaçon n’est pas reconnue, la concurrence déloyale peut l’être, à condition de prouver le détournement fautif de clientèle.</p>

    <h2>Trois affaires célèbres</h2>
    <div class="cartes">
      <div><b>Lidl contre Thermomix</b><p>Le robot de Lidl reprenait la méthode de pesage brevetée par Thermomix : condamné en Espagne pour contrefaçon de brevet. Thermomix va en justice pour protéger ses innovations et son image.</p></div>
      <div><b>Le Nain Joyeux</b><p>Deux sœurs ouvrent un restaurant à Rouen, mais une pâtisserie voisine avait déjà déposé ce nom à l’INPI. Le premier qui dépose gagne : elles doivent changer de nom.</p></div>
      <div><b>Casablanca</b><p>La marque marseillaise attaque une griffe au nom très proche : ses clients tombent sur le site du concurrent. Double action : contrefaçon de la marque déposée et concurrence déloyale.</p></div>
    </div>
    <div class="attention"><b>À corriger dans ta copie (exercice 2) :</b> une entreprise qui n’a pas déposé sa marque n’est pas sans recours. Elle ne peut pas agir en contrefaçon, mais elle peut agir en <b>concurrence déloyale</b> si le concurrent crée la confusion. L’erreur reste de ne pas avoir déposé.</div>
    <details class="correction"><summary>Vrai ou faux ? « Une marque est protégée 20 ans. »</summary>
      <p><b>Faux.</b> 10 ans, renouvelable sans limite. Les 20 ans, c’est le brevet.</p>
    </details>
  `
});

R.fiche({
  id: 'a1-statuts', annee: 1, sous: 'Droit', matiere: 'cejm',
  titre: 'Choisir une structure juridique',
  resume: 'EI, EURL, SARL, SASU, SAS, SA : avantages, limites, critères de choix, l’économie sociale et solidaire et le régime matrimonial.',
  date: '2026-04-01',
  contenu: `
    <p class="retenir"><b>Créer une entreprise</b>, c’est choisir un cadre juridique. Il décide de la <b>responsabilité</b> du dirigeant, du régime fiscal et social, des possibilités de <b>financement</b> et de la transmission.</p>

    <h2>Les 6 formes à connaître</h2>
    <table>
      <tr><th>Forme</th><th>Associés</th><th>Plus</th><th>Moins</th><th>Exemple</th></tr>
      <tr><td><b>EI</b> entreprise individuelle</td><td>1, pas de personne morale distincte</td><td>Création simple, peu de formalités, peu coûteuse</td><td>Difficile de faire entrer des associés, financement limité</td><td>Un plombier seul</td></tr>
      <tr><td><b>EURL</b></td><td>1 associé</td><td>Responsabilité limitée aux apports, peut devenir SARL</td><td>Formalités d’une société</td><td>Un graphiste indépendant</td></tr>
      <tr><td><b>SARL</b></td><td>2 à 100</td><td>Rassurante, stable, adaptée aux PME familiales</td><td>Peu souple</td><td>Un commerce familial</td></tr>
      <tr><td><b>SASU</b></td><td>1 associé</td><td>Très souple, image moderne, devient SAS facilement</td><td>Statuts à rédiger avec soin</td><td>Un créateur de start-up seul</td></tr>
      <tr><td><b>SAS</b></td><td>2 ou plus</td><td>Souple, fait entrer des investisseurs facilement</td><td>Statuts complexes</td><td>Une start-up</td></tr>
      <tr><td><b>SA</b></td><td>2 actionnaires minimum (7 si cotée)</td><td>Accès à la Bourse, forte crédibilité</td><td>Lourde, nombreuses obligations, 37 000 € de capital minimum</td><td>Airbus, Renault</td></tr>
    </table>
    <div class="attention"><b>Bon à savoir :</b> depuis 2022, l’entrepreneur individuel a deux patrimoines séparés par la loi. Ses biens personnels (sa maison) ne répondent plus des dettes professionnelles, sauf exceptions.</div>

    <h2>Comment choisir ? 3 questions</h2>
    <ol class="etapes" data-libre>
      <li><b>Combien d’associés ?</b><p>Un seul : EI, EURL, SASU. Plusieurs : SARL, SAS, SA.</p></li>
      <li><b>Quel besoin de financement ?</b><p>Faible : EI, SARL. Élevé, avec des investisseurs : SAS, SA.</p></li>
      <li><b>Quelle souplesse ?</b><p>Cadre rassurant : SARL. Liberté d’organisation : SAS.</p></li>
    </ol>

    <h2>Les autres formes : l’économie sociale et solidaire</h2>
    <p>L’<b>ESS</b> regroupe des organisations dont le but premier est l’<b>utilité sociale</b>, pas le profit. Gouvernance démocratique (une personne = une voix), solidarité.</p>
    <div class="cartes">
      <div><b>Coopérative</b><p>Détenue collectivement par ses membres, qui participent tous aux décisions.</p></div>
      <div><b>Mutuelle</b><p>Financée par ses adhérents, sans actionnaires ; les bénéfices sont réinvestis.</p></div>
      <div><b>Association</b><p>But non lucratif, très présente dans le social et le sport.</p></div>
    </div>
    <div class="savais"><b>Le savais-tu ?</b> Le <b>régime matrimonial</b> du dirigeant compte aussi : en communauté universelle, tous les biens du couple sont communs, ce qui expose le conjoint. Il influence la protection du conjoint et la transmission du patrimoine.</div>
    <p class="situation"><b>À toi :</b> Léa veut lancer seule une appli de coaching sportif et lever des fonds dans deux ans. Quelle forme ?</p>
    <details class="correction"><summary>Voir une réponse possible</summary>
      <p>Une <b>SASU</b> : seule au départ, responsabilité limitée, très souple, et elle deviendra une <b>SAS</b> facilement quand des investisseurs entreront au capital.</p>
    </details>
  `
});

R.fiche({
  id: 'a1-methode', annee: 1, sous: 'Méthode', matiere: 'cejm',
  titre: 'Méthode CEJM : le cas pratique en droit, éco et management',
  resume: 'Le raisonnement juridique en 5 étapes (syllogisme), appliqué au licenciement, au CDD, au RGPD et à la rétractation, puis les méthodes d’analyse en économie et en management (cas GreenBike).',
  date: '2026-05-01',
  contenu: `
    <p class="retenir"><b>En droit, on raisonne comme un juge :</b> les faits, la question, la règle, l’application, la conclusion. C’est le <b>syllogisme juridique</b>. Une étape oubliée, ce sont des points perdus.</p>

    <h2>Le raisonnement juridique en 5 étapes</h2>
    <ol class="etapes">
      <li><b>Qualifier les faits</b><p>Raconter les faits avec des mots juridiques : « un employeur et une salariée liés par un CDI ».</p></li>
      <li><b>Poser le problème juridique</b><p>Une question générale : « Un employeur peut-il licencier sans entretien préalable ? »</p></li>
      <li><b>Énoncer la règle (majeure)</b><p>L’article ou le principe qui s’applique, avec sa source (Code du travail, RGPD…).</p></li>
      <li><b>Appliquer aux faits (mineure)</b><p>Commencer par « En l’espèce » et confronter la règle à la situation.</p></li>
      <li><b>Conclure</b><p>Répondre clairement : « Par conséquent, le licenciement est irrégulier. »</p></li>
    </ol>

    <h2>Les règles qui reviennent souvent</h2>
    <table>
      <tr><th>Situation</th><th>Règle</th><th>Conclusion type</th></tr>
      <tr><td>Licenciement immédiat ou oral, sans entretien</td><td>Convocation, entretien préalable, lettre recommandée ; cause réelle et sérieuse</td><td>Irrégulier : le salarié saisit les prud’hommes</td></tr>
      <tr><td>Fin d’un CDD à son terme</td><td>Le CDD cesse de plein droit à la date prévue</td><td>Rupture licite, pas de droit au renouvellement</td></tr>
      <tr><td>Client blessé dans un magasin</td><td>Toute faute qui cause un dommage oblige à le réparer</td><td>Responsabilité civile engagée</td></tr>
      <tr><td>Données clients diffusées sans accord</td><td>RGPD : un traitement doit reposer sur une base légale, souvent le consentement</td><td>Infraction, sanctions de la CNIL</td></tr>
      <tr><td>Achat en ligne annulé après 10 jours</td><td>Code de la consommation : 14 jours de rétractation à distance</td><td>Le client est remboursé</td></tr>
    </table>
    <p class="exemple"><b>GreenBike, partie droit :</b> M. Lemaire, vendeur en CDI depuis 3 ans, est licencié oralement pour des retards. Règle : entretien préalable et notification écrite obligatoires. En l’espèce, ni l’un ni l’autre. Par conséquent, le licenciement est irrégulier en la forme.</p>

    <h2>En économie : analyser une situation</h2>
    <ol class="etapes">
      <li><b>Identifier le thème</b><p>Ex. la demande sur un marché en forte croissance.</p></li>
      <li><b>Définir les notions</b><p>Demande, marché… avec les mots du cours.</p></li>
      <li><b>Exploiter les chiffres</b><p>Ex. +18 % de chiffre d’affaires pour GreenBike en deux ans.</p></li>
      <li><b>Relier théorie et situation</b><p>Écologie, prix des carburants (le vélo devient un substitut), aides publiques. Un PESTEL aide à ne rien oublier.</p></li>
      <li><b>Conclure</b><p>Une demande soutenue par des facteurs durables.</p></li>
    </ol>

    <h2>En management : analyser une décision</h2>
    <ol class="etapes">
      <li><b>Identifier la situation</b><p>Ex. une crise de croissance qui désorganise l’entreprise.</p></li>
      <li><b>Repérer les acteurs et les décisions</b><p>La direction, les équipes commerciales.</p></li>
      <li><b>Mobiliser les concepts</b><p>Recrutement, organisation du travail, structure.</p></li>
      <li><b>Analyser les conséquences</b><p>Surcharge, difficulté à recruter, climat social qui se tend.</p></li>
      <li><b>Proposer une réponse argumentée</b><p>Structure plus formelle, plan de recrutement, délégation.</p></li>
    </ol>
    <div class="attention"><b>À compléter dans ta copie (cas de la chute) :</b> la règle se cite précisément : article 1240 du Code civil, « tout fait quelconque de l’homme qui cause à autrui un dommage oblige celui par la faute duquel il est arrivé à le réparer ». Puis les 3 conditions : dommage, faute, lien.</div>
  `
});

// ---------- MANAGEMENT ----------

R.fiche({
  id: 'a1-entreprise', annee: 1, sous: 'Management', matiere: 'cejm',
  titre: 'Finalités de l’entreprise, entrepreneur et parties prenantes',
  resume: 'Finalités économique, sociale et environnementale, l’entrepreneur selon Kirzner, le management selon Drucker, les parties prenantes et l’intervention de l’État, avec Paul et Jeff de Bruges.',
  date: '2025-10-15',
  contenu: `
    <p class="retenir"><b>Une entreprise</b> ne cherche pas que le profit : elle a des finalités <b>économiques</b>, <b>sociales</b> et <b>environnementales</b>. Elle vit au milieu de <b>parties prenantes</b> qui comptent sur elle.</p>

    <h2>Les 3 finalités</h2>
    <div class="cartes">
      <div><b>Économique</b><p>Créer de la valeur, être rentable pour durer.</p></div>
      <div><b>Sociale</b><p>Créer des emplois, bien traiter ses salariés, servir ses clients.</p></div>
      <div><b>Environnementale</b><p>Limiter son impact sur la planète.</p></div>
    </div>

    <h2>Deux auteurs à citer</h2>
    <div class="cartes">
      <div><b>Israël Kirzner : l’entrepreneur</b><p>L’entrepreneur est <b>vigilant</b> : il repère des opportunités que les autres ne voient pas, les <b>découvre</b> et les <b>exploite</b>. Ce faisant, il corrige les déséquilibres du marché.</p></div>
      <div><b>Peter Drucker : le management</b><p>La finalité de l’entreprise est de <b>créer un client</b> et de le garder, par le marketing et l’innovation. Le profit n’est pas le but : c’est la conséquence et la condition de survie.</p></div>
    </div>
    <p class="exemple"><b>Paul, selon Kirzner :</b> Francis Holder, fils de boulanger, est vigilant (il voit le déclin de la boulangerie d’après-guerre), découvre des opportunités (nouveaux besoins, nouvelles techniques) et les exploite : première succursale en 1963, salons de thé en 1981, rachat de Ladurée. Résultat d’après le cas : 770 points de vente, 800 M€ de chiffre d’affaires, 12 000 emplois.<br><b>Paul, selon Drucker :</b> une offre tournée vers le client (pains artisanaux, pâtisseries, salons de thé) ; le profit découle de la qualité.</p>

    <h2>Le manager</h2>
    <p>L’entrepreneur <b>crée</b>, le manager <b>pilote</b> : il fixe des objectifs, organise les ressources, anime les équipes et contrôle les résultats. Une même personne peut être les deux.</p>

    <h2>Les parties prenantes</h2>
    <p>Ce sont tous les acteurs qui influencent l’entreprise ou sont touchés par ses décisions.</p>
    <div class="cartes">
      <div><b>Internes</b><p>Salariés, dirigeants, actionnaires.</p></div>
      <div><b>Externes</b><p>Clients, fournisseurs, banques, concurrents, État, collectivités, associations, riverains.</p></div>
    </div>
    <p class="exemple"><b>Chez Paul :</b> les ménages (clients exigeants), les fournisseurs et les banques (prêts jusqu’à 80 %), les concurrents, l’État, et 12 000 salariés formés au savoir-faire.</p>

    <h2>L’État encadre l’activité : Jeff de Bruges</h2>
    <p>Jeff de Bruges, chocolatier créé en 1986, plus de 510 boutiques, crée des emplois de façon éthique : 70 % de femmes parmi les cadres, des jeunes vite promus (32 ans d’âge moyen).</p>
    <table>
      <tr><th>Activité</th><th>Branche du droit</th><th>Application</th></tr>
      <tr><td>Composition des chocolats</td><td>Droit de la consommation (sécurité)</td><td>L’État peut interdire un additif dangereux, comme le dioxyde de titane</td></tr>
      <tr><td>Fichier du Jeff Club</td><td>Protection des données (loi Informatique et Libertés, RGPD)</td><td>Collecte encadrée, consentement des membres</td></tr>
      <tr><td>Vente en ligne</td><td>Droit de la consommation (vente à distance)</td><td>14 jours de droit de rétractation</td></tr>
    </table>
    <details class="correction"><summary>Vrai ou faux ? « Selon Drucker, la finalité de l’entreprise est de faire du profit. »</summary>
      <p><b>Faux.</b> C’est de créer et garder un client. Le profit en est la conséquence.</p>
    </details>
  `
});

R.fiche({
  id: 'a1-organisation', annee: 1, sous: 'Management', matiere: 'cejm',
  titre: 'L’organisation des ressources et les styles de management',
  resume: 'Les 3 ressources, les 4 styles de Likert, les 3 niveaux de management, les 4 structures, les mécanismes de coordination de Mintzberg, le contrôle, et les grands courants (Taylor, Weber, Maslow).',
  date: '2026-01-15',
  contenu: `
    <p class="retenir"><b>Organiser les ressources</b>, c’est mobiliser, structurer et coordonner tous les moyens de l’entreprise pour atteindre ses objectifs. Bien fait, cela améliore la <b>performance</b>, réduit les <b>coûts</b> et assure la <b>pérennité</b>.</p>

    <h2>Les 3 ressources</h2>
    <div class="cartes">
      <div><b>Humaines</b><p>Salariés, managers, compétences.</p></div>
      <div><b>Matérielles</b><p>Locaux, machines, équipements.</p></div>
      <div><b>Financières</b><p>Capitaux, trésorerie, investissements.</p></div>
    </div>

    <h2>Les 4 styles de management de Likert</h2>
    <ol class="etapes" data-libre>
      <li><b>Autoritaire</b><p>Le manager décide seul, communique peu, climat tendu. Ex. un chef de rayon impose ses objectifs sans expliquer.</p></li>
      <li><b>Paternaliste</b><p>Autorité forte mais bienveillante, récompenses et sanctions, peu d’autonomie.</p></li>
      <li><b>Consultatif</b><p>Le manager consulte avant de décider. Ex. une réunion d’équipe avant de réorganiser.</p></li>
      <li><b>Participatif</b><p>Décisions prises ensemble, forte autonomie, climat de confiance.</p></li>
    </ol>

    <h2>Les 3 niveaux de management</h2>
    <table>
      <tr><th>Niveau</th><th>Qui ?</th><th>Rôle</th><th>Exemple</th></tr>
      <tr><td>Stratégique</td><td>Dirigeants</td><td>Orientations à long terme</td><td>Ouvrir de nouveaux magasins</td></tr>
      <tr><td>Tactique</td><td>Cadres, chefs de service</td><td>Traduire la stratégie en actions</td><td>Organiser les équipes</td></tr>
      <tr><td>Opérationnel</td><td>Managers de proximité</td><td>Superviser le quotidien</td><td>Planning, suivi des ventes</td></tr>
    </table>

    <h2>Les 4 structures</h2>
    <div class="cartes">
      <div><b>Hiérarchique</b><p>Autorité claire, communication verticale. Ex. un commerce de proximité.</p></div>
      <div><b>Fonctionnelle</b><p>Par grandes fonctions : RH, marketing, finance. Ex. une PME.</p></div>
      <div><b>Divisionnelle</b><p>Par produits, zones ou clients. Ex. un groupe international.</p></div>
      <div><b>Matricielle</b><p>Double hiérarchie (fonction et projet) : complexe mais souple.</p></div>
    </div>

    <h2>Les 4 mécanismes de coordination (Mintzberg)</h2>
    <div class="cartes">
      <div><b>Supervision directe</b><p>Un supérieur donne les ordres. Ex. le chef d’équipe en magasin.</p></div>
      <div><b>Standardisation des procédures</b><p>Des règles écrites. Ex. la procédure d’accueil client.</p></div>
      <div><b>Standardisation des résultats</b><p>Des objectifs chiffrés. Ex. le CA mensuel.</p></div>
      <div><b>Ajustement mutuel</b><p>Coordination informelle. Ex. l’entraide pendant le rush.</p></div>
    </div>

    <h2>Le contrôle</h2>
    <p>Contrôler, c’est <b>mesurer les résultats</b> et les comparer aux objectifs. Outils : tableau de bord, indicateurs de performance (KPI), reporting, contrôle budgétaire. Ex. le suivi du CA et du taux d’absentéisme.</p>

    <h2>Les grands courants, en mini-cas</h2>
    <table>
      <tr><th>Situation</th><th>Courant</th><th>Pourquoi</th></tr>
      <tr><td>Tâches décomposées et chronométrées</td><td>Taylorisme (Taylor, Ford)</td><td>Division du travail, standardisation, productivité maximale</td></tr>
      <tr><td>Procédures strictes, hiérarchie claire, contrôle permanent</td><td>Bureaucratie (Weber)</td><td>Règles écrites, fonctions définies, organisation impersonnelle</td></tr>
      <tr><td>Bon salaire mais manque de reconnaissance</td><td>Maslow</td><td>Besoins physiologiques et de sécurité satisfaits, mais pas le besoin d’estime</td></tr>
      <tr><td>Deux services gardent l’information pour eux</td><td>Coordination (Fayol) et jeux de pouvoir (Crozier)</td><td>Chacun protège sa zone d’influence : silos, conflits</td></tr>
      <tr><td>Le dirigeant consulte et encourage l’autonomie</td><td>Style participatif</td><td>Décisions partagées, confiance</td></tr>
    </table>
    <div class="savais"><b>Le savais-tu ?</b> Garder l’information pour avoir du pouvoir, c’est exactement ce que décrivent Crozier et Friedberg : celui qui maîtrise une <b>zone d’incertitude</b> pèse dans l’organisation.</div>

    <h2>Le cas Sport&amp;Co, corrigé</h2>
    <p>8 magasins, 120 salariés : CA qui stagne, absentéisme en hausse, manque de communication, managers qui appliquent les consignes sans consulter.</p>
    <details class="correction"><summary>Voir le corrigé</summary>
      <p><b>Ressources :</b> humaines (120 salariés), matérielles (8 magasins), financières (trésorerie).<br>
      <b>Style actuel :</b> autoritaire (décisions sans consultation, climat tendu, absentéisme). <b>Style conseillé :</b> consultatif ou participatif, pour impliquer les équipes et réduire l’absentéisme.<br>
      <b>Structure :</b> hiérarchique, coordination par supervision directe. Mieux : standardisation des résultats (objectifs par magasin) et ajustement mutuel.<br>
      <b>Contrôle :</b> tableau de bord avec taux d’absentéisme et CA par magasin.<br>
      <b>RSE :</b> horaires aménagés, égalité professionnelle, politique de bien-être.</p>
    </details>
  `
});

R.fiche({
  id: 'a1-rse', annee: 1, sous: 'Management', matiere: 'cejm',
  titre: 'La RSE : responsabilité sociétale des entreprises',
  resume: 'Définition européenne, les 3 dimensions, avantages et défis, effets sur les parties prenantes et la réputation, outils : ISO 26000, labels, CSRD.',
  date: '2026-01-20',
  contenu: `
    <p class="retenir"><b>La RSE</b>, selon la Commission européenne, c’est « l’intégration volontaire, par les entreprises, de préoccupations sociales et environnementales à leurs activités commerciales et leurs relations avec les parties prenantes ».</p>

    <h2>Les 3 dimensions</h2>
    <div class="cartes">
      <div><b>Économique</b><p>Une rentabilité durable et éthique.</p></div>
      <div><b>Sociale</b><p>Le bien-être des salariés et de la société : égalité, sécurité, équilibre vie pro et vie perso.</p></div>
      <div><b>Environnementale</b><p>Protéger la planète et gérer les ressources.</p></div>
    </div>

    <h2>Pourquoi s’y mettre ?</h2>
    <table>
      <tr><th>Avantages</th><th>Défis</th></tr>
      <tr><td>Clients fidélisés, coûts réduits (moins d’énergie, moins de gaspillage), nouveaux marchés, meilleure image</td><td>Coûts de départ élevés, réorganisation, risque de <b>greenwashing</b> si l’on communique plus qu’on n’agit</td></tr>
    </table>

    <h2>Ce que la RSE change pour les parties prenantes</h2>
    <div class="cartes">
      <div><b>Les salariés</b><p>Plus motivés et fiers de leur entreprise ; plus facile de recruter.</p></div>
      <div><b>Les dirigeants</b><p>Gagnent en crédibilité.</p></div>
      <div><b>Les actionnaires</b><p>Un investissement plus sûr : moins de scandales, une vision long terme.</p></div>
      <div><b>Les clients et investisseurs</b><p>Préfèrent une entreprise fiable et responsable : avantage concurrentiel.</p></div>
    </div>

    <h2>Les outils pour structurer et prouver</h2>
    <div class="cartes">
      <div><b>ISO 26000</b><p>Une norme de lignes directrices (pas de certification) pour organiser sa démarche.</p></div>
      <div><b>Les labels</b><p>Lucie, B Corp, Engagé RSE : ils valorisent la démarche auprès des clients.</p></div>
      <div><b>La directive CSRD</b><p>Oblige les grandes entreprises à publier des informations environnementales, sociales et de gouvernance.</p></div>
    </div>
    <p class="exemple"><b>RSE et organisation :</b> conditions de travail, égalité professionnelle, inclusion et diversité, réduction de l’impact environnemental. Ex. horaires aménagés, politique de bien-être au travail.</p>
    <div class="savais"><b>Le savais-tu ?</b> D’après le cours de ton prof, la RSE est « très appréciée à l’examen » : dès qu’une question porte sur l’organisation ou la motivation, une action RSE bien choisie fait la différence.</div>
    <p class="situation"><b>À toi :</b> propose deux actions RSE à Sport’Tours, une sociale et une environnementale.</p>
    <details class="correction"><summary>Voir une réponse possible</summary>
      <p>Sociale : plannings connus 3 semaines à l’avance pour concilier vie pro et vie perso. Environnementale : un atelier de réparation et de reprise des vélos et chaussures d’occasion.</p>
    </details>
  `
});

R.fiche({
  id: 'a1-decisions', annee: 1, sous: 'Management', matiere: 'cejm',
  titre: 'Faire ou faire faire, investir, financer : Spotify et Amazon',
  resume: 'Spotify : squads et ajustement mutuel, parties prenantes, externalisation chez Google, abus de position dominante d’Apple. Amazon : rachat de Whole Foods, emprunt obligataire, notation, risques et forme juridique.',
  date: '2026-05-15',
  contenu: `
    <p class="retenir"><b>Deux grandes décisions</b> reviennent à l’examen : <b>faire ou faire faire</b> (produire soi-même ou externaliser), et <b>investir puis financer</b> (comment payer l’investissement).</p>

    <h2>Spotify : une grande entreprise agile</h2>
    <p>Offre : écoute gratuite avec publicité, abonnement Premium (hors connexion), lien vers un site marchand partenaire.</p>
    <div class="cartes">
      <div><b>Les squads</b><p>Petites équipes autonomes de 4 à 6 personnes, responsables d’un projet de A à Z.</p></div>
      <div><b>Les tribus</b><p>Des squads regroupées par grand projet.</p></div>
      <div><b>Les chapitres</b><p>Les personnes qui ont le même métier, encadrées par un coach.</p></div>
      <div><b>Les guildes</b><p>Des passionnés d’un même sujet, à travers toute l’entreprise.</p></div>
    </div>
    <p>Mode de coordination : l’<b>ajustement mutuel</b>. Chaque squad décide, teste et déploie sans validation hiérarchique lourde. Résultat : 1 500 salariés qui gardent le <b>dynamisme d’une start-up</b>.</p>

    <h2>Faire faire : Spotify confie ses serveurs à Google</h2>
    <div class="cartes">
      <div><b>Pourquoi ?</b><p>Se concentrer sur son cœur de métier (expérience, recommandations), réduire les coûts fixes, profiter de l’expertise de Google, adapter la capacité à la demande.</p></div>
      <div><b>La limite</b><p>Une forte dépendance envers un seul partenaire.</p></div>
    </div>

    <h2>Le risque Apple et la réponse du droit</h2>
    <p>Apple est à la fois <b>concurrent</b> (Apple Music) et <b>passage obligé</b> (l’App Store), avec 30 % de commission sur les abonnements pris sur iPhone. Spotify a porté plainte pour <b>abus de position dominante</b> (article 102 du TFUE). En 2024, la Commission européenne a condamné Apple à environ <b>1,8 milliard d’euros</b> d’amende.</p>
    <table>
      <tr><th>Partie prenante</th><th>Rôle pour Spotify</th></tr>
      <tr><td>Salariés</td><td>Moteur de l’innovation, en squads</td></tr>
      <tr><td>Google</td><td>Partenaire technique (infrastructure cloud)</td></tr>
      <tr><td>Apple</td><td>Concurrent et distributeur incontournable</td></tr>
      <tr><td>Artistes et labels</td><td>Fournisseurs du catalogue</td></tr>
      <tr><td>Abonnés Premium</td><td>Principale source de revenus</td></tr>
      <tr><td>Actionnaires</td><td>Financeurs du développement</td></tr>
    </table>

    <h2>Amazon rachète Whole Foods : investir</h2>
    <p>En 2017, Amazon achète la chaîne bio Whole Foods pour <b>13,7 milliards de dollars</b> : 460 magasins et 87 000 salariés. C’est un investissement de <b>diversification</b> et un choix de « <b>faire</b> » (intégrer plutôt que s’associer).</p>
    <div class="cartes">
      <div><b>Ce que ça apporte</b><p>Des magasins physiques face à Walmart, une entrée dans l’épicerie, un nouveau relais de croissance.</p></div>
      <div><b>L’effet sur le marché</b><p>Un choc concurrentiel : Walmart est attaqué en magasin et en ligne, le marché se concentre.</p></div>
    </div>

    <h2>Financer : l’emprunt obligataire</h2>
    <p>Amazon lève <b>18,5 milliards de dollars</b> en émettant des <b>obligations</b> (des titres de dette achetés par des investisseurs), en 8 tranches remboursables jusqu’en 2062.</p>
    <div class="cartes">
      <div><b>La notation</b><p>AA− chez Standard &amp; Poor’s : « investment grade », risque de défaut très faible, donc des taux d’intérêt bas.</p></div>
      <div><b>Les risques</b><p>De taux (conditions moins favorables que le marché si les taux bougent), d’engagement très long, de dégradation de la note, d’intégration ratée.</p></div>
      <div><b>La forme juridique</b><p>L’emprunt obligataire est réservé aux sociétés par actions qui ont au moins 2 ans et 2 bilans approuvés. Amazon, cotée depuis 1997, coche toutes les cases.</p></div>
    </div>
    <details class="correction"><summary>Vrai ou faux ? « Externaliser, c’est toujours moins risqué. »</summary>
      <p><b>Faux.</b> On réduit ses coûts fixes, mais on devient <b>dépendant</b> du prestataire, comme Spotify avec Google.</p>
    </details>
  `
});

// ---------- Diaporamas Année 1 ----------

R.diaporama({
  matiere: 'cejm', annee: 1, groupe: 'Année 1 · Économie', prefixe: 'a1-eco', pdf: 'visuels/cejm/cejm-annee1-economie.pdf',
  pages: [
    ['Économie, année 1', 'a1-agents-marches'],
    ['Les 6 agents économiques', 'a1-agents-marches'],
    ['Le circuit économique', 'a1-agents-marches'],
    ['Offre, demande et prix d’équilibre', 'a1-agents-marches'],
    ['Les 4 structures de marché', 'a1-agents-marches'],
    ['La croissance et le PIB', 'a1-croissance']
  ]
});
R.diaporama({
  matiere: 'cejm', annee: 1, groupe: 'Année 1 · Droit', prefixe: 'a1-droit', pdf: 'visuels/cejm/cejm-annee1-droit.pdf',
  pages: [
    ['Droit, année 1', 'a1-contrat'],
    ['Les 3 conditions de validité du contrat', 'a1-contrat'],
    ['Les 5 clauses à connaître', 'a1-contrat'],
    ['Les 3 conditions de la responsabilité civile', 'a1-responsabilite'],
    ['Brevet, marque, dessins et modèles', 'a1-propriete'],
    ['Contrefaçon ou concurrence déloyale ?', 'a1-propriete'],
    ['Choisir sa forme juridique', 'a1-statuts'],
    ['Le raisonnement juridique en 5 étapes', 'a1-methode']
  ]
});
R.diaporama({
  matiere: 'cejm', annee: 1, groupe: 'Année 1 · Management', prefixe: 'a1-mana', pdf: 'visuels/cejm/cejm-annee1-management.pdf',
  pages: [
    ['Management, année 1', 'a1-entreprise'],
    ['Kirzner et Drucker', 'a1-entreprise'],
    ['Les 4 styles de Likert', 'a1-organisation'],
    ['Structures et niveaux de management', 'a1-organisation'],
    ['La coordination selon Mintzberg', 'a1-organisation'],
    ['La RSE', 'a1-rse'],
    ['Spotify : faire faire et agilité', 'a1-decisions'],
    ['Amazon : investir et financer', 'a1-decisions']
  ]
});
;

// ===== data/management1.js =====
// Management de l'équipe commerciale, 1re année (cours MCO 1) : recrutement, conflits, crise, performance.
// Les fiches marquées annee: 1 s'affichent dans la partie « Année 1 » de la matière.

R.fiche({
  id: 'm1-recrutement', annee: 1, matiere: 'management',
  titre: 'Recruter un collaborateur : du besoin à l’annonce',
  resume: 'Diagnostiquer le besoin en personnel (heures disponibles contre heures nécessaires, ratio charges/CA), choisir le mode de recrutement et le contrat, diffuser l’offre, rédiger fiche de poste, profil et annonce. Cas Intersport Bergerac.',
  date: '2026-03-15',
  contenu: `
    <div class="situation"><b>Le cas</b> Intersport Bergerac, grande surface spécialisée de 1 800 m², 19 salariés. Mars 2018 : l’apprenti du rayon Chaussures et Sports collectifs s’en va. Le directeur, M. Benouahab, doit-il le remplacer, et comment ?</div>

    <ol class="etapes">
      <li><b>Diagnostiquer</b><p>Combien d’heures manque-t-il ? Le budget le permet-il ?</p></li>
      <li><b>Choisir le mode et le contrat</b><p>Interne ou externe, CDI, CDD, apprentissage, professionnalisation.</p></li>
      <li><b>Préparer les outils</b><p>Fiche de poste, profil du candidat, annonce.</p></li>
      <li><b>Diffuser l’offre</b><p>Sites d’emploi, réseaux, écoles, clubs…</p></li>
      <li><b>Sélectionner puis intégrer</b><p>Tri des CV, entretiens, accueil du nouveau.</p></li>
    </ol>

    <h2>1. Pourquoi recruter ? Les signaux d’alerte</h2>
    <div class="cartes">
      <div><b>Un départ</b><p>Un poste qui se libère (fin de contrat, démission, alternant qui part).</p></div>
      <div><b>Plus d’activité</b><p>Trafic et CA en hausse : +14 % puis +7 % sur le rayon.</p></div>
      <div><b>Des missions qui sautent</b><p>Mise en rayon, signalétique, conseil client ne sont plus assurés.</p></div>
      <div><b>Un ratio trop bas</b><p>Charges de personnel à 13,5 % du CA HT, alors que le réseau conseille 15 à 17 %.</p></div>
    </div>

    <h2>2. Évaluer le besoin en personnel</h2>
    <table>
      <tr><th>Paramètres quantitatifs</th><th>Paramètres qualitatifs</th></tr>
      <tr><td>Heures disponibles par semaine (contrats en place)</td><td>Compétences requises sur le rayon</td></tr>
      <tr><td>Heures nécessaires (planning des besoins par jour)</td><td>Organisation : temps plein, temps partiel, alternants</td></tr>
      <tr><td>Indicateurs : CA, taux de transformation, fréquentation</td><td>Saisonnalité, jours de pointe (le samedi)</td></tr>
      <tr><td>Ratio charges de personnel / CA</td><td>Contraintes légales : contrats, durée du travail</td></tr>
    </table>
    <div class="formule"><b>Écart d’heures</b> = heures nécessaires − heures disponibles</div>
    <div class="exemple"><b>Intersport</b> Disponible : 35 + 35 + 25 + 25 + 25 = <b>145 h</b> par semaine. Il en faudrait environ <b>166 h</b>, comme avant le départ de l’apprenti (21 h). Écart : <b>21 h</b> par semaine à couvrir.</div>
    <div class="formule"><b>Budget de personnel</b> = CA HT × ratio conseillé</div>
    <div class="exemple">CA du rayon 2017 : 1 563 000 €. Mini : 1 563 000 × 15 % = <b>234 450 €</b> ; maxi : × 17 % = <b>265 710 €</b>. À 13,5 %, le rayon ne dépense que 211 005 € : il y a de la marge pour recruter.</div>

    <h2>3. Le mode de recrutement</h2>
    <table>
      <tr><th>Mode</th><th>Principal atout</th><th>Limite</th></tr>
      <tr><td><b>Interne</b> (promotion, mobilité)</td><td>Rapide, la personne connaît déjà l’entreprise ; motive l’équipe</td><td>Il faut remplacer le poste libéré</td></tr>
      <tr><td><b>Externe</b> (annonce, candidature spontanée)</td><td>Des profils et des idées neuves</td><td>Plus long et plus coûteux</td></tr>
      <tr><td><b>Alternance</b> (apprentissage, professionnalisation)</td><td>Coût réduit, formé aux méthodes du magasin</td><td>Absent pendant les périodes d’école</td></tr>
      <tr><td><b>Réseau</b> (clubs, cooptation)</td><td>Candidats passionnés et déjà connus</td><td>Vivier limité</td></tr>
    </table>
    <h3>Le contrat le plus adapté</h3>
    <p>Le besoin est <b>durable</b> (21 h chaque semaine), pas saisonnier : un CDD ou de l’intérim ne conviennent pas. Le directeur choisit un <b>contrat d’apprentissage de 2 ans</b> à 25 h : coût maîtrisé, formation sur mesure, et un CDI possible à la fin.</p>
    <div class="attention"><b>Mise à jour</b> Les « 41 % puis 49 % du SMIC » du cas sont les taux de 2018. Depuis 2019, la rémunération d’un apprenti dépend de son âge et de l’année de contrat (par exemple 18-20 ans : 43 % du SMIC la 1re année, 51 % la 2e). Et Pôle emploi s’appelle <b>France Travail</b> depuis 2024.</div>

    <h2>4. Les 3 outils à rédiger</h2>
    <div class="cartes">
      <div><b>La fiche de poste</b><p>Le poste : intitulé, rayon, responsable, contrat, missions (vente, gestion du rayon, clubs), compétences.</p></div>
      <div><b>Le profil</b><p>La personne idéale : formation (BTS MCO, NDRC), expérience, qualités (sportif, rigoureux, esprit d’équipe).</p></div>
      <div><b>L’annonce</b><p>Ce que le candidat lit : l’entreprise, le poste, le profil, ce qu’on offre, comment postuler.</p></div>
    </div>
    <div class="retenir">Ne mélange pas les trois : la fiche de poste décrit le <b>poste</b>, le profil décrit la <b>personne</b>, l’annonce <b>donne envie</b> de postuler.</div>

    <h2>5. Diffuser l’offre</h2>
    <ul>
      <li><b>Sites d’emploi</b> (Indeed, France Travail…) : le canal n° 1, utilisé par 91 % des recruteurs dans l’enquête du cas.</li>
      <li><b>Clubs sportifs locaux</b> : déjà utilisés avec succès par le directeur, candidats passionnés.</li>
      <li><b>Écoles et CFA</b> : indispensables pour trouver un alternant.</li>
      <li><b>Réseaux sociaux</b> (LinkedIn, Facebook local) : pas encore utilisés, mais à conseiller.</li>
    </ul>

    <details class="correction"><summary>Question d’examen : justifie le recrutement en 3 arguments chiffrés</summary>
      <p>1. Il manque 21 h par semaine depuis le départ de l’apprenti (145 h disponibles contre 166 h). 2. L’activité progresse : +14 % puis +7 % de CA sur le rayon. 3. Les charges de personnel (13,5 % du CA) sont sous le minimum du réseau (15 %) : le budget permet d’embaucher, jusqu’à 234 450 € au minimum conseillé.</p>
    </details>
    <div class="retenir">Recruter = <b>chiffrer le besoin</b> (heures et budget), choisir le <b>bon contrat</b>, rédiger les <b>bons outils</b> et les diffuser sur les <b>bons canaux</b>.</div>
  `
});

R.fiche({
  id: 'm1-conflits', annee: 1, matiere: 'management',
  titre: 'Le climat relationnel et la gestion des conflits',
  resume: 'Bon ou mauvais climat, causes de dégradation, les 5 étapes vers le conflit ouvert, qualifier un conflit, les 5 types, les attitudes, la démarche du manager, médiation, conciliation, arbitrage et méthode DESC.',
  date: '2026-02-10',
  contenu: `
    <div class="retenir">Le <b>climat relationnel</b> est l’ambiance qui ressort des relations dans un groupe. Bon climat : on s’écoute, on s’implique, on est productif. Mauvais climat : motivation, qualité du travail et performances baissent.</div>

    <h2>Ce qui dégrade le climat</h2>
    <div class="cartes">
      <div><b>Le travail lui-même</b><p>Horaires non respectés, tâches désorganisées, salaire jugé injuste.</p></div>
      <div><b>L’environnement</b><p>Conditions difficiles, locaux inadaptés, open space trop petit.</p></div>
      <div><b>Le management</b><p>Style trop rigide, manque de leadership, communication insuffisante.</p></div>
      <div><b>Les personnes</b><p>Attitudes, défense de son territoire, valeurs non partagées.</p></div>
    </div>
    <p>On mesure le climat avec un <b>questionnaire anonyme</b>, des réunions, des entretiens.</p>

    <h2>Comment un conflit grandit</h2>
    <p>« Conflit » vient du latin <i>conflictus</i>, « choc » : un rapport de force qui aboutit à un blocage. Il se construit par étapes :</p>
    <ol class="etapes">
      <li><b>Problème</b><p>Une question sans réponse : « Pourquoi on ne fait rien ? »</p></li>
      <li><b>Malentendu</b><p>On interprète mal un mot ou un geste : « J’ai cru que tu étais en colère contre moi. »</p></li>
      <li><b>Opposition</b><p>Les points de vue s’affrontent ; le dialogue peut encore tout régler.</p></li>
      <li><b>Querelle</b><p>La dispute éclate : le conflit est ouvert, il faut une méthode de résolution.</p></li>
    </ol>
    <p>Du côté des comportements : accumulation, indifférence contrôlée, évitement, guerre froide, puis guerre ouverte.</p>

    <h2>Qualifier un conflit : 5 questions</h2>
    <ol class="etapes" data-libre>
      <li><b>Qui ?</b><p>Les acteurs : statut, rôle, personnalité, intérêts.</p></li>
      <li><b>Ouvert ou latent ?</b><p>Latent : pas encore exprimé, attitude fermée. Ouvert : il s’exprime en mots et en gestes.</p></li>
      <li><b>Quel déclencheur ?</b><p>L’élément apparent, souvent un prétexte.</p></li>
      <li><b>Quel objet réel ?</b><p>La vraie source : personnalité, pouvoir, organisation…</p></li>
      <li><b>Quelles réactions ?</b><p>Les attitudes de chacun et les issues possibles.</p></li>
    </ol>

    <h2>Les 5 types de conflits</h2>
    <table>
      <tr><th>Type</th><th>Ce qui se passe</th></tr>
      <tr><td><b>De pouvoir</b></td><td>Quelqu’un empiète sur le pouvoir d’un autre, qui se sent menacé.</td></tr>
      <tr><td><b>D’intérêt</b></td><td>Un avantage est menacé : salaire, horaires, vacances.</td></tr>
      <tr><td><b>D’identité</b></td><td>On remet en cause ce qui définit la personne : son diplôme, son expérience.</td></tr>
      <tr><td><b>Organisationnel</b></td><td>L’équipe change et l’équilibre des relations bouge.</td></tr>
      <tr><td><b>D’idéologie</b></td><td>Un choc d’idées, de valeurs.</td></tr>
    </table>
    <div class="savais"><b>Le savais-tu ?</b> Un conflit dépassé peut être <b>positif</b> : il révèle des problèmes cachés, ouvre le débat, fait naître des idées et apaise les tensions. Mal traité, il dégrade le climat, démotive, fait baisser la productivité et abîme l’image.</div>

    <h2>Les attitudes face au conflit</h2>
    <table>
      <tr><th>Coopératives</th><th>Non coopératives</th></tr>
      <tr><td><b>Acceptation</b> : on accepte la solution de l’autre.<br><b>Collaboration</b> : on construit ensemble une solution. C’est la meilleure.</td><td><b>Évitement</b> : on ignore, on fuit.<br><b>Contestation</b> : on veut imposer sa solution.<br><b>Manipulation</b> : on séduit ou on culpabilise.<br><b>Confrontation</b> : on devient violent.</td></tr>
    </table>

    <h2>La démarche du manager</h2>
    <p><b>Avant</b> : observer l’équipe, installer le dialogue, entretenir la cohésion, pour repérer les signes avant qu’une querelle éclate.</p>
    <ol class="etapes">
      <li><b>Entretiens individuels</b><p>Chacun donne sa version et son ressenti, séparément.</p></li>
      <li><b>Rencontre avec toutes les parties</b><p>Le manager stoppe les débordements ; une solution est adoptée.</p></li>
      <li><b>Suivi de la solution</b><p>Le manager vérifie qu’elle est appliquée et que les tensions retombent.</p></li>
    </ol>
    <h3>Quand on ne s’en sort pas en interne : un tiers</h3>
    <div class="cartes">
      <div><b>Médiation</b><p>Un médiateur neutre écoute et amène les parties à trouver elles-mêmes la solution.</p></div>
      <div><b>Conciliation</b><p>Des représentants des parties rapprochent les points de vue et proposent une solution.</p></div>
      <div><b>Arbitrage</b><p>Un arbitre spécialiste impose une décision : la « sentence arbitrale ».</p></div>
    </div>
    <div class="retenir">Médiation : les parties <b>trouvent</b>. Conciliation : on leur <b>propose</b>. Arbitrage : on leur <b>impose</b>.</div>

    <h3>La méthode DESC pour recadrer sans agresser</h3>
    <ol class="etapes">
      <li><b>Décrire</b><p>Les faits, concrets et observables : « Hier, tu as coupé la parole trois fois en réunion. »</p></li>
      <li><b>Exprimer</b><p>Son ressenti, en « je » : « Je me suis senti mal à l’aise. »</p></li>
      <li><b>Spécifier</b><p>La solution attendue : « Je te demande de laisser chacun finir. »</p></li>
      <li><b>Conséquences</b><p>Les effets positifs : « Les réunions seront plus courtes et plus utiles. »</p></li>
    </ol>

    <h2>Le cas pratique de l’équipe Cats et Dogs</h2>
    <p>Julien, nouveau et seul diplômé, se met en avant ; Alice (15 ans d’expérience) et Mylène (5 ans) le rejettent ; Laura est épuisée par le manque de personnel. En réunion, les autres se taisent : peur des remarques, aucun médiateur, sentiment de ne pas être écoutés.</p>
    <p>Causes : jalousies sur les résultats, manque de formation (bornes tactiles), mauvaise communication entre pôles, fatigue et absences, et une manageuse qui ne canalise pas les tensions. C’est un conflit <b>d’identité</b> (diplôme contre expérience) doublé d’un problème <b>organisationnel</b>.</p>
    <div class="attention"><b>Attention aux attitudes</b> Dans ta copie, Sébastien qui « préfère ne rien dire » est classé en confrontation : se taire pour ne pas aggraver, c’est de l’<b>évitement</b>. Clémence qui veut suivre une grève relève plutôt de la <b>contestation</b> (imposer une solution par le rapport de force), pas de l’acceptation. Et Mylène, hostile, qui veut faire valoir ses droits, est aussi plutôt en contestation.</div>
  `
});

R.fiche({
  id: 'm1-crise', annee: 1, matiere: 'management',
  titre: 'La crise, la communication managériale et les RPS',
  resume: 'Ce qu’est une crise, ses origines internes et externes, ses enjeux, la gérer avant, pendant et après, communiquer en interne d’abord, et les risques psychosociaux. Cas Air France 2018.',
  date: '2026-02-24',
  contenu: `
    <div class="retenir">Une <b>crise</b> est une situation atypique, chargée d’émotion, née de dysfonctionnements non repérés ou de conflits non gérés. Elle déstabilise l’unité commerciale et peut menacer sa survie.</div>

    <h2>Les 8 traits d’une crise</h2>
    <div class="cartes">
      <div><b>Brutale</b><p>Un événement soudain, parfois annoncé par des signes.</p></div>
      <div><b>Incertaine</b><p>Impossible de prévoir l’issue exactement.</p></div>
      <div><b>Vitale</b><p>La survie de l’entreprise est en jeu.</p></div>
      <div><b>Visible</b><p>Les clients, la presse, les réseaux la voient.</p></div>
      <div><b>Incontrôlée</b><p>Son ampleur dépasse les prévisions.</p></div>
      <div><b>Urgente</b><p>Il faut décider vite.</p></div>
      <div><b>Peu de prise</b><p>On agit difficilement sur ses causes.</p></div>
      <div><b>Marquante</b><p>Elle laisse des traces, surtout si elle naît sur Internet.</p></div>
    </div>

    <h2>D’où vient la crise ?</h2>
    <table>
      <tr><th></th><th>Interne</th><th>Externe</th></tr>
      <tr><td><b>Technique, économique</b></td><td>Panne, bug informatique, produit défectueux, malversation, accident industriel</td><td>Catastrophe naturelle, crise économique, cyberattaque, rachat par un groupe</td></tr>
      <tr><td><b>Humaine, sociale</b></td><td>Grève, conflit non résolu, rumeur, sabotage, harcèlement, départ d’une personne clé, turn-over excessif</td><td>Bad buzz, boycott, contrefaçon, émeutes, attentat</td></tr>
    </table>

    <h2>Les 3 enjeux</h2>
    <div class="cartes">
      <div><b>Commerciaux</b><p>Garder l’activité, la place sur le marché, la confiance des clients, l’image.</p></div>
      <div><b>Humains et managériaux</b><p>Garder la sécurité, la cohésion, l’effectif, la confiance dans le management.</p></div>
      <div><b>Financiers</b><p>Limiter les pertes et le coût des moyens mobilisés.</p></div>
    </div>

    <h2>Gérer la crise : avant, pendant, après</h2>
    <ol class="etapes">
      <li><b>Avant</b><p>Repérer les activités vitales, préparer une « boîte à outils d’urgence » (plans, numéros), nommer un porte-parole, se former à la communication de crise.</p></li>
      <li><b>Clarifier</b><p>Comment en est-on arrivé là ? Qui est impliqué ? Quels moyens, quelles contraintes ?</p></li>
      <li><b>Anticiper</b><p>Comment la crise peut-elle évoluer ? Quelle est notre responsabilité ? Quelles conséquences à court, moyen et long terme ?</p></li>
      <li><b>Agir</b><p>Quelles infos manquent ? Comment impliquer tous les managers ? Comment communiquer, en interne et en externe ?</p></li>
      <li><b>Après</b><p>Faire le bilan, réparer l’image, corriger les dysfonctionnements.</p></li>
    </ol>

    <h2>La communication managériale</h2>
    <div class="cartes">
      <div><b>Interne d’abord</b><p>Les salariés doivent être informés avant les médias. Bien informés, ils deviennent des porte-parole de l’entreprise.</p></div>
      <div><b>À l’écrit</b><p>Note de service, courrier, intranet, affichage : vocabulaire réfléchi et mesuré.</p></div>
      <div><b>À l’oral</b><p>Ralentir (débit, gestes), choisir ses mots, valoriser les attitudes positives.</p></div>
      <div><b>Externe</b><p>Un vrai plan : cibles, objectifs, messages, supports, moments, budget.</p></div>
    </div>
    <div class="attention"><b>Les 4 erreurs à éviter</b> Communiquer à l’extérieur avant d’informer les salariés ; oublier l’histoire de l’entreprise ; faire des « gaffes » faute de maîtriser le message ; rejeter la faute sur les autres ou minimiser.</div>

    <h2>Le cas Air France (2018) : un conflit qui devient une crise</h2>
    <ol class="etapes">
      <li><b>Janvier</b><p>Négociations annuelles : la direction propose +0,6 %, les syndicats demandent environ +6 % (et plus pour les pilotes), après des années de gel des salaires.</p></li>
      <li><b>Février à juin</b><p>Préavis et grèves répétées.</p></li>
      <li><b>Mai</b><p>Le PDG Jean-Marc Janaillac organise un référendum : 55 % de « non ». Il démissionne.</p></li>
      <li><b>Septembre</b><p>Benjamin Smith arrive à la tête du groupe et relance le dialogue.</p></li>
      <li><b>Octobre</b><p>Accord salarial signé par une majorité de syndicats (environ +4 % sur 2 ans).</p></li>
    </ol>
    <p><b>Pourquoi ça s’est enlisé</b> : intransigeance des deux côtés, perte de confiance, conflit long, syndicats divisés. <b>Coût</b> : environ 335 millions d’euros de manque à gagner au premier semestre. C’est un conflit <b>d’intérêt</b> (salaires) devenu une crise <b>sociale et de gouvernance</b>.</p>
    <div class="exemple"><b>Le rôle du médiateur</b> Écouter les deux parties, reformuler les demandes, proposer des pistes, restaurer la confiance. Il doit être <b>neutre</b> : sinon une partie se sent lésée et la méfiance grandit.</div>

    <h2>Les risques psychosociaux (RPS)</h2>
    <p>Le <b>stress</b> naît d’un déséquilibre entre les contraintes perçues et les ressources qu’on pense avoir pour y faire face. L’<b>hyper-stress</b> est son aggravation : la personne ne peut plus le gérer ni se projeter.</p>
    <table>
      <tr><th>Facteurs</th><th>Conséquences pour le salarié</th><th>Conséquences pour l’entreprise</th></tr>
      <tr><td>Plannings donnés la veille, heures sup subies, objectifs en hausse sans formation, effectif réduit, contrôle excessif, aucune reconnaissance, harcèlement</td><td>Fatigue, insomnie, perte de confiance, isolement, burn-out, dépression</td><td>Climat dégradé, conflits, turn-over, erreurs, baisse de productivité, image abîmée</td></tr>
    </table>
    <h3>Les solutions du manager</h3>
    <ul>
      <li><b>Organiser</b> : plannings à l’avance, charge répartie, effectif adapté au flux client.</li>
      <li><b>Communiquer</b> : points réguliers, écoute, rôles clairs.</li>
      <li><b>Reconnaître</b> : feedback positif, respect des pauses et des droits.</li>
      <li><b>Protéger</b> : médecine du travail, droit à la déconnexion, moins de contrôle intrusif.</li>
    </ul>
  `
});

R.fiche({
  id: 'm1-performance', annee: 1, matiere: 'management',
  titre: 'Évaluer la performance : indicateurs et tableau de bord',
  resume: 'Objectif, moyens, résultat ; efficacité et efficience ; les indicateurs commerciaux et managériaux avec leurs formules ; construire et lire un tableau de bord. Cas du magasin de sport de M. Kpakpo.',
  date: '2026-04-08',
  contenu: `
    <div class="retenir">La performance tient en trois mots : <b>objectif → moyens → résultat</b>. Selon Marchesnay, elle réunit l’<b>efficacité</b> (atteindre l’objectif) et l’<b>efficience</b> (l’atteindre sans gaspiller de moyens).</div>

    <h2>Les indicateurs</h2>
    <div class="cartes">
      <div><b>Quantitatifs</b><p>Des chiffres : CA, panier moyen, taux de transformation.</p></div>
      <div><b>Qualitatifs</b><p>La qualité : satisfaction client, ambiance, accueil.</p></div>
      <div><b>Individuels</b><p>Ce que fait chaque vendeur.</p></div>
      <div><b>Collectifs</b><p>Ce que fait toute l’équipe.</p></div>
    </div>
    <p>Un <b>KPI</b> (<i>Key Performance Indicator</i>) est un indicateur clé, choisi parce qu’il mesure un point critique de la stratégie.</p>

    <h2>Les indicateurs commerciaux</h2>
    <table>
      <tr><th>Indicateur</th><th>Formule</th></tr>
      <tr><td>Chiffre d’affaires</td><td>Quantités vendues × prix de vente unitaire</td></tr>
      <tr><td>Évolution du CA</td><td>(CA N − CA N-1) ÷ CA N-1 × 100</td></tr>
      <tr><td>Contribution au CA</td><td>CA du vendeur ÷ CA total × 100</td></tr>
      <tr><td>Panier moyen</td><td>CA ÷ nombre de tickets (ou de clients)</td></tr>
      <tr><td>Indice de vente</td><td>Nombre d’articles vendus ÷ nombre de tickets</td></tr>
      <tr><td>Taux de transformation</td><td>Nombre d’acheteurs ÷ nombre de visiteurs × 100</td></tr>
      <tr><td>Marge commerciale unitaire</td><td>Prix de vente HT − coût d’achat HT</td></tr>
      <tr><td>Taux de marge</td><td>Marge ÷ coût d’achat HT × 100</td></tr>
      <tr><td>Taux de marque</td><td>Marge ÷ prix de vente HT × 100</td></tr>
      <tr><td>Taux de réalisation de l’objectif</td><td>Réalisé ÷ objectif × 100</td></tr>
      <tr><td>Satisfaction</td><td>Réponses positives ÷ réponses totales × 100</td></tr>
    </table>

    <h2>Les indicateurs managériaux</h2>
    <table>
      <tr><th>Indicateur</th><th>Formule</th></tr>
      <tr><td>Taux de turn-over</td><td>Nombre de départs dans l’année ÷ effectif moyen × 100</td></tr>
      <tr><td>Taux d’absentéisme</td><td>Heures d’absence ÷ heures de travail prévues × 100</td></tr>
    </table>
    <div class="attention"><b>Attention aux unités</b> Le cours écrit « jours d’absence ÷ heures de travail » : il faut la <b>même unité</b> en haut et en bas (des heures et des heures, ou des jours et des jours). Pour le turn-over, une autre formule existe : ((entrées + sorties) ÷ 2) ÷ effectif moyen × 100. Utilise celle donnée par le sujet.</div>

    <h2>Le tableau de bord</h2>
    <p>Un outil de <b>pilotage</b> et d’<b>aide à la décision</b> : quelques indicateurs bien choisis, comparés aux objectifs, mis à jour souvent.</p>
    <h3>À quoi il sert</h3>
    <ul>
      <li><b>Piloter</b> : voir tout de suite si les objectifs sont atteints.</li>
      <li><b>Décider</b> : repérer un point faible et agir (formation, coaching).</li>
      <li><b>Motiver</b> : valoriser les réussites, lancer des défis.</li>
      <li><b>Comparer</b> : avec N-1, entre vendeurs, entre magasins du réseau.</li>
      <li><b>Alerter</b> : réagir vite quand ça dérape.</li>
    </ul>
    <h3>Les 5 qualités d’un bon tableau de bord</h3>
    <div class="cartes">
      <div><b>Synthétique</b><p>Une dizaine d’indicateurs au maximum.</p></div>
      <div><b>Pertinent</b><p>Les indicateurs qui comptent vraiment pour l’activité.</p></div>
      <div><b>Lisible</b><p>Couleurs (vert, orange, rouge), graphiques, pictos.</p></div>
      <div><b>Réactif</b><p>Mis à jour chaque semaine ou chaque mois.</p></div>
      <div><b>Compris</b><p>Connu et utilisable par toute l’équipe.</p></div>
    </div>
    <ol class="etapes">
      <li><b>Prévoir</b><p>Fixer les objectifs et choisir les indicateurs.</p></li>
      <li><b>Mesurer</b><p>Collecter les données (caisse, compteur d’entrées, SIC) et calculer.</p></li>
      <li><b>Réagir</b><p>Analyser les écarts et lancer des actions correctrices.</p></li>
    </ol>

    <h2>Le cas Kpakpo : lire un tableau de bord</h2>
    <p>Magasin de sport, trois rayons : running, cycle, fitness. Taux de transformation : 79 520 acheteurs ÷ 211 850 visiteurs = <b>37,5 %</b>, stable malgré un trafic en hausse.</p>
    <ul>
      <li><b>Running</b> : tous dépassent l’objectif en articles, mais seule Chantal approche celui de CA. Beaucoup d’articles peu chers.</li>
      <li><b>Cycle</b> : Sébastien et Sybille explosent leurs objectifs ; Nathalie chute de 32 % : point d’alerte.</li>
      <li><b>Fitness</b> : Patrick est proche de l’objectif ; Bertrand, nouveau, monte en puissance.</li>
    </ul>
    <p>Les vendeurs les plus formés (Chantal, Philippe) progressent le plus.</p>
    <div class="exemple"><b>Pour mieux fixer les objectifs</b> S’appuyer sur l’historique (N-1, N-2) et la saisonnalité, la fréquentation, la zone de chalandise, les entretiens individuels et le calendrier des promotions.</div>
    <details class="correction"><summary>Entraîne-toi : un vendeur réalise 15 600 € pour un objectif de 20 000 €</summary>
      <p>Taux de réalisation = 15 600 ÷ 20 000 × 100 = <b>78 %</b>. L’objectif n’est pas atteint : il manque 4 400 €. Avant de conclure, regarde le nombre d’articles et le panier moyen : il vend peut-être beaucoup, mais des produits peu chers.</p>
    </details>
  `
});

R.diaporama({
  matiere: 'management', annee: 1, groupe: 'Année 1 · Management de l’équipe',
  prefixe: 'm1', pdf: 'visuels/management/management-annee1.pdf',
  pages: [
    ['Management, année 1', 'm1-recrutement'],
    ['Recruter : le diagnostic Intersport', 'm1-recrutement'],
    ['Fiche de poste, profil, annonce', 'm1-recrutement'],
    ['Du problème à la querelle', 'm1-conflits'],
    ['Types de conflits et attitudes', 'm1-conflits'],
    ['Médiation, conciliation, arbitrage, DESC', 'm1-conflits'],
    ['La crise : avant, pendant, après', 'm1-crise'],
    ['Les risques psychosociaux', 'm1-crise'],
    ['Les indicateurs clés', 'm1-performance'],
    ['Le tableau de bord', 'm1-performance']
  ]
});
;

// ===== data/drcv1.js =====
// DRCV, 1re année (cours MCO 1) : veille informationnelle, PESTEL, étude de la concurrence, épreuve E5.

R.fiche({
  id: 'd1-veille', annee: 1, matiere: 'drcv',
  titre: 'La veille informationnelle et ses enjeux',
  resume: 'Définition, les 3 veilles (demande, offre, environnement), la démarche mercatique, la veille omnicanale, les enjeux avec BlackBerry, Kodak et Aldi, les sources et l’automatisation.',
  date: '2025-09-10',
  contenu: `
    <div class="retenir">La <b>veille informationnelle</b> est l’ensemble des actions pour rester informé, en y passant le moins de temps possible, grâce à des alertes automatiques. Elle est <b>régulière</b>, jamais ponctuelle.</div>

    <h2>Les 3 veilles</h2>
    <div class="cartes">
      <div><b>Commerciale</b><p>La demande : les clients, leurs attentes, leurs habitudes.</p></div>
      <div><b>Concurrentielle</b><p>L’offre : les concurrents directs et indirects.</p></div>
      <div><b>Environnementale</b><p>Le macro-environnement : économie, lois, technologies… (le PESTEL).</p></div>
    </div>
    <div class="savais"><b>Le savais-tu ?</b> Le cours de DRCV compte 11 chapitres. En 1re année : veille, système d’information commercial (SIC), enquêtes, étude de concurrence, zone de chalandise. En 2e année : omnicanal, connaissance client, vente B to C et B to B, relation client, fidélisation.</div>

    <h2>La veille dans la démarche mercatique</h2>
    <p>La <b>mercatique</b> (marketing) cherche à construire l’offre à partir des attentes des consommateurs, et à la vendre avec profit. La veille intervient surtout au début, lors de l’analyse du marché.</p>
    <ol class="etapes">
      <li><b>Analyser le marché</b><p>La demande (attentes, motivations, freins), l’offre (concurrents : leader, challenger, suiveur), l’environnement (PESTEL).</p></li>
      <li><b>Segmenter</b><p>Découper la population en groupes homogènes.</p></li>
      <li><b>Cibler et se positionner</b><p>Donner à l’offre une place crédible dans l’esprit du client.</p></li>
      <li><b>Le marketing mix (4P)</b><p>Produit, prix, distribution (place), communication (promotion).</p></li>
    </ol>

    <h2>Une veille omnicanale</h2>
    <p>L’entreprise vend et communique sur plusieurs canaux : magasin, site, application, réseaux sociaux. La veille doit les couvrir <b>tous</b> pour être complète.</p>

    <h2>Pourquoi veiller ? Les 3 grands enjeux</h2>
    <h3>1. Anticiper les tendances</h3>
    <div class="exemple"><b>BlackBerry</b> En 2008, environ 20 % du marché américain des smartphones. Il rate le virage de l’écran tactile lancé par l’iPhone (2007) : 14 % en 2010, 8 % en 2011, <b>0,3 % en 2015</b>. En 2016, il arrête de fabriquer des téléphones.</div>
    <div class="exemple"><b>Kodak</b> Leader mondial de la photo : 90 % des pellicules aux États-Unis à la fin des années 1970. Il invente même l’appareil photo numérique en 1975, mais ne le développe pas, de peur de tuer la pellicule. Faillite en <b>2012</b>.</div>
    <h3>2. Détecter opportunités et menaces</h3>
    <p>Le marché grandit-il ? Un nouvel entrant arrive-t-il ? Une loi va-t-elle changer les règles ?</p>
    <h3>3. Surveiller sa notoriété et son image</h3>
    <p>Avis clients, réseaux sociaux, e-réputation. <i>Exemple : Aldi rénove ses magasins pour paraître plus moderne et accueillant.</i></p>
    <ul>
      <li>Rester compétitif et se différencier ;</li>
      <li>adapter l’offre et les prix, retirer ce qui ne plaît plus ;</li>
      <li>innover, trouver de nouvelles idées ;</li>
      <li>fidéliser, garder ou gagner des parts de marché ;</li>
      <li>assurer la pérennité de l’entreprise.</li>
    </ul>

    <h2>Les sources d’information</h2>
    <div class="cartes">
      <div><b>Presse</b><p>Presse spécialisée : LSA, Linéaires.</p></div>
      <div><b>Études</b><p>Insee, Ipsos, Nielsen, statistiques.</p></div>
      <div><b>Sites publics</b><p>Ministères, service-public.fr.</p></div>
      <div><b>Web</b><p>Sites spécialisés, blogs, forums, avis clients.</p></div>
    </div>
    <div class="retenir">Automatise ta veille avec des alertes (Google Alerts, abonnements, flux) : c’est le « moins de temps possible » de la définition.</div>
  `
});

R.fiche({
  id: 'd1-pestel', annee: 1, matiere: 'drcv',
  titre: 'La veille du macro-environnement : le PESTEL',
  resume: 'Les 6 facteurs du PESTEL avec opportunités et menaces, comment le construire, et le cas de l’hypermarché Auchan de Saint-Herblain (attentes clients, Auchan Piéton, e-réputation).',
  date: '2025-09-12',
  contenu: `
    <div class="retenir">Le <b>macro-environnement</b>, c’est le contexte général dans lequel évolue l’entreprise, qu’elle ne contrôle pas. Le <b>PESTEL</b> repère ce qui peut l’aider (<b>opportunités</b>) ou la gêner (<b>menaces</b>).</div>

    <h2>Les 6 facteurs</h2>
    <table>
      <tr><th>Facteur</th><th>Opportunités</th><th>Menaces</th></tr>
      <tr><td><b>P</b>olitique</td><td>Stabilité, aides de l’État, subventions</td><td>Tensions internationales, guerres</td></tr>
      <tr><td><b>É</b>conomique</td><td>Croissance, baisse des taux d’intérêt</td><td>Inflation, chômage, prix de l’énergie</td></tr>
      <tr><td><b>S</b>ociologique</td><td>Nouvelles habitudes de consommation, pouvoir d’achat</td><td>Baisse de la natalité, changement de goûts</td></tr>
      <tr><td><b>T</b>echnologique</td><td>IA, automatisation, nouvelles applications</td><td>Dépendance technique, fuite de données</td></tr>
      <tr><td><b>E</b>nvironnemental</td><td>Énergies renouvelables, produits locaux</td><td>Catastrophes, crises sanitaires, climat</td></tr>
      <tr><td><b>L</b>égal</td><td>Lois qui protègent le secteur</td><td>Normes, taxe carbone, RGPD, ouverture du dimanche</td></tr>
    </table>
    <div class="attention"><b>Piège classique</b> Le PESTEL ne parle que de l’<b>extérieur</b>. « Nos vendeurs sont bien formés » est une force interne : elle va dans un SWOT, pas dans un PESTEL. Et un même fait peut être une opportunité pour une entreprise et une menace pour une autre.</div>

    <h2>Construire un PESTEL en 4 étapes</h2>
    <ol class="etapes">
      <li><b>Chercher</b><p>Dans les bonnes sources : Insee, presse spécialisée, sites officiels.</p></li>
      <li><b>Trier</b><p>Ne garder que ce qui concerne vraiment l’entreprise et son secteur.</p></li>
      <li><b>Classer</b><p>Chaque fait dans sa lettre, en opportunité ou en menace.</p></li>
      <li><b>Conclure</b><p>Quelles actions pour profiter des opportunités et se protéger des menaces ?</p></li>
    </ol>

    <h2>Le cas Auchan Saint-Herblain</h2>
    <div class="situation"><b>Le contexte</b> Tu es directeur adjoint d’un hypermarché Auchan près de Nantes. Tu dois faire une veille du macro-environnement et de la clientèle.</div>
    <h3>Les nouvelles attentes des clients</h3>
    <p>Proximité, gain de temps, digital, consommation responsable. Le format <b>Auchan Piéton</b> y répond : magasins de centre-ville sans voiture, commande en ligne et retrait rapide.</p>
    <h3>Ce que le groupe a déjà fait</h3>
    <div class="cartes">
      <div><b>Digital</b><p>Drive, click and collect, Scan and Go, magasins autonomes.</p></div>
      <div><b>Nouveaux formats</b><p>Auchan Piéton, magasins rénovés.</p></div>
      <div><b>Fidélité</b><p>Carte et application avec promotions ciblées.</p></div>
      <div><b>Responsable</b><p>Moins de plastique, produits locaux, anti-gaspillage, seconde main.</p></div>
    </div>
    <h3>L’e-réputation</h3>
    <p>3,5 sur 5 pour environ 4 000 avis : des clients se plaignent de la propreté et de l’entretien. Une veille régulière permet de le voir et de réagir.</p>
    <div class="exemple"><b>Pour Saint-Herblain</b> Renforcer le Scan and Go pour réduire l’attente, créer un rayon de producteurs de Loire-Atlantique, organiser des dégustations, améliorer le service après-vente.</div>
    <details class="correction"><summary>Question d’examen : l’ouverture du dimanche, opportunité ou menace ?</summary>
      <p>C’est un facteur <b>légal</b> (et sociologique). Si les concurrents proches ouvrent le dimanche et pas Auchan, c’est une menace : les clients partent. Si Auchan peut ouvrir, c’est une opportunité de CA, à condition de respecter la réglementation (volontariat, majoration de salaire). Il faut une veille régulière, car les règles et les horaires des concurrents changent.</p>
    </details>
  `
});

R.fiche({
  id: 'd1-concurrence', annee: 1, matiere: 'drcv',
  titre: 'Réaliser une étude de la concurrence',
  resume: 'Concurrents directs et indirects, les critères à observer, la grille de visite, le tableau comparatif, la carte perceptuelle, le radar et le SWOT. Exemples Auchan face à Leclerc et Devin Collection à Tours.',
  date: '2025-10-15',
  contenu: `
    <div class="retenir">Étudier la concurrence, c’est savoir <b>qui</b> sont les concurrents, <b>ce qu’ils font mieux ou moins bien</b>, et en tirer des <b>actions</b> pour son unité commerciale.</div>

    <h2>Direct ou indirect ?</h2>
    <div class="cartes">
      <div><b>Concurrent direct</b><p>Même type de produits, même clientèle. Ex. Leclerc face à Auchan.</p></div>
      <div><b>Concurrent indirect</b><p>Répond au même besoin autrement. Ex. Amazon ou un drive face à l’hypermarché.</p></div>
    </div>
    <div class="exemple"><b>Auchan Saint-Herblain</b> Le plus dangereux est <b>Leclerc Atlantis</b> : un CA local proche (environ 146 M€), autant de salariés, des prix agressifs et un drive très développé. Les e-commerçants (Amazon, Cdiscount) sont des concurrents indirects, et les enseignes physiques lancent leurs propres sites : les deux mondes se mélangent.</div>

    <h2>Ce qu’on observe</h2>
    <table>
      <tr><th>Critère</th><th>Questions à se poser</th></tr>
      <tr><td>Offre</td><td>Largeur et profondeur de gamme, qualité, nouveautés</td></tr>
      <tr><td>Prix</td><td>Rapport qualité-prix, promotions, abonnements</td></tr>
      <tr><td>Services</td><td>Conseil, livraison, SAV, coaching</td></tr>
      <tr><td>Accueil et ambiance</td><td>Propreté, amabilité, attente</td></tr>
      <tr><td>Emplacement</td><td>Accès, parking, transports</td></tr>
      <tr><td>Communication</td><td>Réseaux sociaux, site, publicité, visibilité</td></tr>
      <tr><td>Clientèle et avis</td><td>Cible, segmentation, notes Google</td></tr>
    </table>

    <h2>Les outils de collecte et d’analyse</h2>
    <ol class="etapes" data-libre>
      <li><b>La grille de visite</b><p>Une fiche par concurrent, remplie sur place ou en client mystère : critère, description, observation.</p></li>
      <li><b>Le tableau comparatif</b><p>Les concurrents en colonnes, les critères en lignes : on voit d’un coup d’œil où on se situe.</p></li>
      <li><b>La carte perceptuelle</b><p>Deux axes (prix et qualité, par exemple) : on place chaque enseigne et on repère les places libres.</p></li>
      <li><b>Le graphique radar</b><p>Une note sur chaque critère, une forme par enseigne : les forces sautent aux yeux.</p></li>
      <li><b>Le SWOT</b><p>Forces et faiblesses (internes), opportunités et menaces (externes) de son unité commerciale.</p></li>
    </ol>

    <h2>Exemple : Devin Collection, bijouterie de luxe à Tours</h2>
    <table>
      <tr><th>Critère</th><th>Devin Collection</th><th>Directs : Boucheron, Chopard</th><th>Indirects : Maty, Morellato</th></tr>
      <tr><td>Prix</td><td>Haut de gamme</td><td>Très haut de gamme</td><td>Moyenne gamme</td></tr>
      <tr><td>Distribution</td><td>Une boutique à Tours</td><td>Grandes villes</td><td>Réseau national</td></tr>
      <tr><td>Communication</td><td>Personnalisée, locale</td><td>Institutionnelle</td><td>Publicité de masse</td></tr>
      <tr><td>Cible</td><td>Amateurs de luxe locaux</td><td>Clients en quête d’exclusivité</td><td>Large public, plus jeune</td></tr>
    </table>
    <div class="attention"><b>Petite correction</b> Dans ta copie, Omega est d’abord rangé avec les concurrents directs puis appelé « concurrent indirect important ». Choisis : c’est une marque horlogère de luxe, donc un concurrent <b>direct</b>, même s’il est surtout présent dans d’autres villes.</div>

    <h2>Le SWOT en un coup d’œil</h2>
    <table>
      <tr><th></th><th>Positif</th><th>Négatif</th></tr>
      <tr><td><b>Interne</b></td><td>Forces</td><td>Faiblesses</td></tr>
      <tr><td><b>Externe</b></td><td>Opportunités (souvent tirées du PESTEL)</td><td>Menaces (concurrents, PESTEL)</td></tr>
    </table>
    <div class="retenir">Une étude de concurrence se termine toujours par des <b>préconisations</b> : ce que ton magasin va changer.</div>
  `
});

R.fiche({
  id: 'd1-epreuve', annee: 1, matiere: 'drcv',
  titre: 'L’épreuve E5 et la fiche d’activité',
  resume: 'Les 4 compétences du DRCV, l’oral de 30 minutes, les règles du diaporama, et les rubriques d’une fiche d’activité avec un exemple d’objectifs pour chaque compétence.',
  date: '2025-09-05',
  contenu: `
    <div class="retenir">Les deux oraux professionnels : <b>E5</b> (DRCV, relation client et vente conseil) et <b>E6</b> (ADOC, animation de l’offre). Chacun compte coefficient 3. (Avant la rénovation de 2024, ils s’appelaient E41 et E42.)</div>

    <h2>Les 4 compétences du DRCV</h2>
    <ol class="etapes">
      <li><b>Assurer la veille informationnelle</b><p>Activité conseillée : une analyse de marché.</p></li>
      <li><b>Réaliser et exploiter des études</b><p>Activité conseillée : une étude de la concurrence.</p></li>
      <li><b>Vendre dans un contexte omnicanal</b><p>Activité conseillée : la vente d’un produit ou service, en magasin et en ligne.</p></li>
      <li><b>Entretenir la relation client</b><p>Activité conseillée : une étude de satisfaction.</p></li>
    </ol>
    <p>Chaque compétence doit être illustrée par <b>au moins une fiche d’activité</b>, remise en PDF.</p>

    <h2>L’oral : 30 minutes</h2>
    <div class="cartes">
      <div><b>10 minutes</b><p>Tu présentes l’entreprise (activité, organisation, clients, concurrents), puis tes activités et les compétences mobilisées.</p></div>
      <div><b>20 minutes</b><p>Questions et échanges avec le jury.</p></div>
    </div>
    <h3>Le diaporama</h3>
    <ul>
      <li>Visuel : graphiques, logos, photos, quelques mots-clés, jamais des paragraphes.</li>
      <li>Une diapo d’introduction (ton nom, l’entreprise et son logo), un sommaire, un titre par diapo.</li>
      <li>Une charte graphique unique, en lien avec l’entreprise ; même police et même taille partout.</li>
      <li>On commence par le réseau et l’entreprise, puis les activités.</li>
      <li>On ne lit pas : on regarde le jury, sans fiches.</li>
    </ul>
    <div class="attention"><b>Le jour J</b> Un PC chargé avec une sortie HDMI, le fichier en local (pas d’Internet, donc pas de Canva en ligne), une tenue et un langage professionnels, le sourire.</div>

    <h2>Les rubriques d’une fiche d’activité</h2>
    <ol class="etapes" data-libre>
      <li><b>La compétence</b><p>Celle que l’activité illustre.</p></li>
      <li><b>Date et durée</b><p>Quand, et combien de temps (recherche, tri, analyse).</p></li>
      <li><b>Le contexte</b><p>Où tu travailles et pourquoi on t’a confié cette mission.</p></li>
      <li><b>Les objectifs</b><p>Avec des verbes d’action, séparés en quantitatifs (chiffrés) et qualitatifs.</p></li>
      <li><b>Le degré d’autonomie</b><p>Total, ou assisté pour certaines étapes.</p></li>
      <li><b>La méthode et les moyens</b><p>Comment tu as fait, avec quels outils.</p></li>
      <li><b>Les résultats</b><p>Comparés aux objectifs, analysés, avec des pistes d’amélioration.</p></li>
    </ol>

    <h2>Des objectifs bien rédigés</h2>
    <table>
      <tr><th>Compétence</th><th>Quantitatif</th><th>Qualitatif</th></tr>
      <tr><td>Veille</td><td>Évolution du marché : parts de marché, ventes</td><td>Comportement d’achat, offre, PESTEL</td></tr>
      <tr><td>Études</td><td>Analyser 3 concurrents directs et 2 indirects</td><td>En tirer des pistes de progrès</td></tr>
      <tr><td>Vente</td><td>CA ou nombre de ventes à atteindre</td><td>Prise en charge du client, étapes de la vente</td></tr>
      <tr><td>Relation client</td><td>Mesurer la satisfaction (prix, choix, qualité)</td><td>Identifier freins et motivations</td></tr>
    </table>
    <div class="retenir">Les annexes (photos, graphiques, tableau de bord, questionnaire) prouvent ce que tu dis : mets-en, mais visuelles.</div>
  `
});

R.diaporama({
  matiere: 'drcv', annee: 1, groupe: 'Année 1 · Veille et études', prefixe: 'd1', pdf: 'visuels/drcv/drcv-annee1.pdf',
  pages: [
    ['DRCV, année 1', 'd1-veille'],
    ['Les 3 veilles', 'd1-veille'],
    ['BlackBerry et Kodak', 'd1-veille'],
    ['Le PESTEL', 'd1-pestel'],
    ['Le cas Auchan Saint-Herblain', 'd1-pestel'],
    ['Directs, indirects et critères', 'd1-concurrence'],
    ['Les outils d’analyse', 'd1-concurrence'],
    ['L’épreuve E5', 'd1-epreuve']
  ]
});
;

// ===== data/adoc1.js =====
// ADOC, nouvelles fiches : 1re année (marché, gamme et assortiment, e-merchandising) et 2e année (espace commercial, prix Ethic Valley).

R.fiche({
  id: 'o1-marche', annee: 1, matiere: 'adoc',
  titre: 'Le marché : offre, demande et part de marché',
  resume: 'Les différents marchés (principal, environnant, support, générique), les structures de marché, le taux d’évolution, les niveaux de concurrence, les 3 parts de marché, la structure de la demande et ses acteurs.',
  date: '2025-10-01',
  contenu: `
    <div class="retenir">Un <b>marché</b>, c’est la rencontre entre une <b>offre</b> (ceux qui vendent) et une <b>demande</b> (ceux qui achètent) pour un produit ou un service.</div>

    <h2>Les différents marchés autour d’un produit</h2>
    <p>Exemple : une salle de sport.</p>
    <table>
      <tr><th>Marché</th><th>Définition</th><th>Pour la salle de sport</th></tr>
      <tr><td><b>Principal</b></td><td>Les produits semblables : l’entreprise et ses concurrents directs</td><td>Les autres salles de fitness</td></tr>
      <tr><td><b>Environnant</b> (substituable)</td><td>Des produits différents qui satisfont le même besoin</td><td>Clubs de sport, coach à domicile, applis de sport</td></tr>
      <tr><td><b>Support</b></td><td>Les produits nécessaires pour utiliser le produit</td><td>Tenues, chaussures, compléments</td></tr>
      <tr><td><b>Générique</b></td><td>Tout ce qui répond au besoin de fond</td><td>« Être en forme » : sport, alimentation, bien-être</td></tr>
      <tr><td><b>Complémentaire</b></td><td>Les produits achetés en même temps</td><td>Une boutique de matériel de sport à côté</td></tr>
      <tr><td><b>Amont et aval</b></td><td>Avant la vente (fournisseurs) et après (services)</td><td>Fabricants de machines ; nutritionnistes</td></tr>
    </table>

    <h2>Les structures de marché</h2>
    <div class="cartes">
      <div><b>Concurrence</b><p>Beaucoup de vendeurs et d’acheteurs : personne ne peut fixer le prix seul.</p></div>
      <div><b>Oligopole</b><p>Quelques entreprises se partagent le marché. Ex. les opérateurs téléphoniques.</p></div>
      <div><b>Monopole</b><p>Une seule entreprise, sans vraie alternative.</p></div>
    </div>
    <div class="attention"><b>Correction</b> Dans ta copie, les définitions de la concurrence et du monopole sont inversées : « une seule entreprise sans alternative », c’est le <b>monopole</b> ; « vendeurs et acheteurs assez nombreux pour qu’aucun n’influence le prix », c’est la <b>concurrence</b>.</div>

    <h2>Le taux d’évolution</h2>
    <div class="formule"><b>Taux d’évolution</b> = (valeur d’arrivée − valeur de départ) ÷ valeur de départ × 100</div>
    <div class="exemple">Le marché passe de 380 à 395 : (395 − 380) ÷ 380 × 100 = <b>+3,95 %</b>. Puis de 425 à 450 : 25 ÷ <b>425</b> × 100 = <b>+5,88 %</b>. On divise toujours par la valeur de <b>départ</b>.</div>

    <h2>L’offre et les niveaux de concurrence</h2>
    <table>
      <tr><th>Niveau</th><th>Exemple</th></tr>
      <tr><td><b>Intramarque</b> : produits d’une même marque</td><td>iPhone 15 contre iPhone 15 Pro</td></tr>
      <tr><td><b>Intermarque</b> : marques différentes, produits semblables</td><td>Nike contre Adidas, Coca-Cola contre Pepsi</td></tr>
      <tr><td><b>Interproduit</b> : produits différents, même besoin</td><td>Une citadine contre un vélo électrique pour aller en ville</td></tr>
      <tr><td><b>Intersectorielle</b> : secteurs différents, même besoin de fond</td><td>Une salle de sport contre un spa</td></tr>
    </table>
    <div class="attention"><b>Petite correction</b> Coca-Cola contre Pepsi, ce sont deux <b>marques</b> qui vendent le même produit : c’est de la concurrence <b>intermarque</b>, pas interproduit.</div>

    <h2>Les 3 parts de marché</h2>
    <div class="formule"><b>PDM en volume</b> = quantités vendues par l’entreprise ÷ quantités vendues sur le marché × 100</div>
    <div class="formule"><b>PDM en valeur</b> = CA de l’entreprise ÷ CA du marché × 100</div>
    <div class="formule"><b>PDM relative</b> = PDM de l’entreprise ÷ PDM du principal concurrent</div>
    <div class="exemple">5 000 téléphones vendus sur un marché de 20 000 : PDM en volume = <b>25 %</b>. Si le leader a 50 % : PDM relative = 25 ÷ 50 = <b>0,5</b>. Supérieure à 1, l’entreprise est leader.</div>

    <h2>La demande</h2>
    <h3>Qui achète, qui n’achète pas ?</h3>
    <div class="cartes">
      <div><b>Consommateurs</b><p>Ils achètent déjà le produit.</p></div>
      <div><b>Non-consommateurs relatifs</b><p>Ils pourraient l’acheter, mais ne le font pas encore (prix, habitude, manque d’info).</p></div>
      <div><b>Non-consommateurs absolus</b><p>Ils n’achèteront jamais (impossibilité physique, morale, religieuse).</p></div>
    </div>
    <div class="formule"><b>Marché potentiel</b> = consommateurs actuels + non-consommateurs relatifs</div>
    <p>On distingue la demande <b>théorique</b> (toute la population), <b>potentielle</b> (ceux qui pourraient acheter) et <b>effective</b> (ceux qui achètent vraiment).</p>
    <h3>Les acteurs de l’achat</h3>
    <ul>
      <li><b>Prescripteur</b> : il recommande (un coach conseille une marque).</li>
      <li><b>Influenceur</b> : il pèse sur le choix (un ami, un créateur de contenu).</li>
      <li><b>Décideur</b> : il choisit.</li>
      <li><b>Acheteur</b> : il paie.</li>
      <li><b>Consommateur</b> (utilisateur) : il utilise le produit.</li>
    </ul>
    <div class="exemple">Un abonnement de sport pour un ado de 15 ans : l’ado est consommateur et influenceur, le parent est décideur et acheteur, le médecin qui conseille le sport est prescripteur.</div>
  `
});

R.fiche({
  id: 'o1-gamme', annee: 1, matiere: 'adoc',
  titre: 'Gamme et assortiment',
  resume: 'Gamme, ligne, référence ; assortiment, largeur et profondeur ; justifier un assortiment adapté à sa clientèle. Exemple : la nutrition sportive chez MyGym360.',
  date: '2025-11-05',
  contenu: `
    <div class="cartes">
      <div><b>Gamme</b><p>Les produits ou services qui répondent à un même besoin ou usage.</p></div>
      <div><b>Ligne</b><p>Une sous-partie de la gamme : des produits proches.</p></div>
      <div><b>Référence</b><p>Un article précis, avec son code : barre protéinée chocolat 60 g.</p></div>
      <div><b>Assortiment</b><p>Toutes les références réellement proposées dans le point de vente.</p></div>
    </div>

    <h2>Mesurer un assortiment</h2>
    <table>
      <tr><th>Dimension</th><th>Ce qu’on compte</th><th>Un assortiment…</th></tr>
      <tr><td><b>Largeur</b></td><td>Le nombre de besoins couverts (de familles)</td><td>Large ou étroit</td></tr>
      <tr><td><b>Profondeur</b></td><td>Le nombre de références par besoin</td><td>Profond ou court</td></tr>
    </table>
    <div class="exemple">Un hypermarché : large et profond. Une supérette de proximité : large mais court. Un magasin spécialisé : étroit et profond.</div>

    <h2>L’exemple MyGym360</h2>
    <p>Salle de 1 200 m², clients de 14 à 80 ans, autant d’hommes que de femmes. Trois gammes :</p>
    <ul>
      <li><b>Services</b> (la principale) : abonnements, coaching, programmes personnalisés ;</li>
      <li><b>Nutrition sportive</b> : barres et boissons protéinées, pré-workout, eau ;</li>
      <li><b>Textile et accessoires</b> : t-shirts, gourdes, shakers, gants.</li>
    </ul>
    <table>
      <tr><th>Produit</th><th>Références</th><th>Prix</th></tr>
      <tr><td>Boissons protéinées</td><td>2 parfums</td><td>3 €</td></tr>
      <tr><td>Barres protéinées</td><td>4 goûts</td><td>3 €</td></tr>
      <tr><td>Pré-workout</td><td>2 parfums</td><td>3 €</td></tr>
      <tr><td>Eau</td><td>1</td><td>1 €</td></tr>
      <tr><td>Serviette</td><td>1</td><td>12,90 €</td></tr>
    </table>

    <h2>Pourquoi cet assortiment est adapté</h2>
    <ol class="etapes" data-libre>
      <li><b>Il répond au besoin</b><p>Nutrition, hydratation, accessoires : ce dont un sportif a besoin pendant sa séance.</p></li>
      <li><b>Il est à la taille du lieu</b><p>Peu de références, car la vente de produits reste un complément à l’abonnement.</p></li>
      <li><b>Les prix sont cohérents</b><p>Petits prix pour des achats d’impulsion à l’accueil.</p></li>
      <li><b>Il reste simple à gérer</b><p>Assez de choix pour varier, sans surcharger le stock.</p></li>
    </ol>
    <div class="retenir">Pour justifier un assortiment, relie-le toujours à la <b>clientèle</b>, à la <b>taille du point de vente</b>, aux <b>prix</b> et à la <b>gestion du stock</b>.</div>
  `
});

R.fiche({
  id: 'o1-emerch', annee: 1, matiere: 'adoc',
  titre: 'L’e-merchandising et l’animation commerciale',
  resume: 'Mettre en valeur les produits en ligne : objectifs, tunnel de conversion en 6 étapes, taux de conversion, abandon de panier ; les objectifs d’une animation commerciale.',
  date: '2025-12-03',
  contenu: `
    <div class="retenir">L’<b>e-merchandising</b> regroupe les techniques pour mettre en valeur les produits <b>en ligne</b>, comme le merchandising le fait en magasin.</div>

    <h2>Ses 4 objectifs</h2>
    <div class="cartes">
      <div><b>Expérience</b><p>Rendre la visite agréable.</p></div>
      <div><b>Navigation</b><p>Trouver vite : menus clairs, filtres, recherche.</p></div>
      <div><b>Confiance</b><p>Rassurer : avis, paiement sécurisé, retours faciles.</p></div>
      <div><b>Conversion</b><p>Transformer plus de visiteurs en acheteurs.</p></div>
    </div>

    <h2>Le tunnel de conversion</h2>
    <p>Le parcours du visiteur, de l’arrivée sur le site jusqu’au paiement.</p>
    <ol class="etapes">
      <li><b>Attraction</b><p>Il arrive : publicité, réseaux sociaux, moteur de recherche.</p></li>
      <li><b>Découverte</b><p>Il parcourt les catégories et les produits.</p></li>
      <li><b>Intérêt</b><p>Il lit la fiche produit : photos, description, avis.</p></li>
      <li><b>Décision</b><p>Il met dans le panier.</p></li>
      <li><b>Paiement</b><p>Il paie.</p></li>
      <li><b>Confirmation</b><p>Il reçoit la confirmation et le suivi.</p></li>
    </ol>
    <div class="formule"><b>Taux de conversion</b> = nombre de commandes ÷ nombre de visiteurs × 100</div>
    <div class="exemple">2 000 visiteurs, 50 commandes : 50 ÷ 2 000 × 100 = <b>2,5 %</b>. C’est l’équivalent en ligne du taux de transformation en magasin.</div>

    <h2>Les leviers à chaque étape</h2>
    <table>
      <tr><th>Étape</th><th>Leviers</th></tr>
      <tr><td>Fiche produit</td><td>Belles photos, vidéo, description claire, avis clients, stock affiché</td></tr>
      <tr><td>Panier</td><td>Pas de mauvaise surprise : frais de livraison annoncés tôt, produits complémentaires proposés</td></tr>
      <tr><td>Paiement</td><td>Peu d’étapes, plusieurs moyens de paiement, logos de sécurité</td></tr>
      <tr><td>Assistance</td><td>Chat, FAQ, numéro visible : la confiance augmente</td></tr>
    </table>
    <div class="attention"><b>L’abandon de panier</b> Beaucoup de clients remplissent un panier puis partent, souvent à cause de frais de port découverts au dernier moment. On les relance par e-mail.</div>

    <h2>L’animation commerciale</h2>
    <p>Un événement attractif (dégustation, démonstration, jeu, journée à thème) pour donner envie d’acheter.</p>
    <ul>
      <li>Créer du <b>trafic</b> dans le point de vente ;</li>
      <li>susciter l’<b>envie d’acheter</b> ;</li>
      <li>renforcer l’<b>image</b> de l’enseigne ;</li>
      <li>améliorer la <b>satisfaction</b> des clients.</li>
    </ul>
  `
});

R.fiche({
  id: 'o2-espace', matiere: 'adoc',
  titre: 'Organiser l’espace commercial : 5 applications',
  resume: 'Plan de masse d’une supérette, choix du mobilier dans un budget, carte de chaleur (IVStore), marketing olfactif (Kiabi), facteurs d’ambiance et vitrine (Petit Bateau), implantation libre et théâtralisation (Maisons du Monde).',
  date: '2026-10-21',
  contenu: `
    <h2>1. Aménager une supérette</h2>
    <div class="situation"><b>La contrainte</b> 400 m² : 300 m² de vente et 100 m² de réserve, une seule caisse en sortie, les fruits et légumes juste après l’entrée.</div>
    <div class="cartes">
      <div><b>Près de la réserve</b><p>Les produits lourds et ceux qu’on réapprovisionne souvent.</p></div>
      <div><b>En zone chaude</b><p>Les produits locaux, près de l’entrée et de la caisse, pour les mettre en avant.</p></div>
      <div><b>Près de la caisse</b><p>Les produits d’impulsion.</p></div>
      <div><b>Au fond, en zone froide</b><p>Les produits de nécessité (crèmerie, épicerie) : le client traverse tout le magasin.</p></div>
    </div>
    <p>On sépare l’hygiène-beauté de l’alimentaire (produits incompatibles) et on rapproche les produits complémentaires.</p>
    <h3>Le mobilier, dans un budget de 3 000 € HT</h3>
    <table>
      <tr><th>Rayon</th><th>Mobilier</th><th>Coût HT</th></tr>
      <tr><td>Fruits et légumes</td><td>8 cubes en bois (8 × 33,95) et 2 présentoirs en pin (2 × 117)</td><td>505,60 €</td></tr>
      <tr><td>Épicerie</td><td>12 gondoles (12 × 100)</td><td>1 200,00 €</td></tr>
      <tr><td>Produits locaux</td><td>2 présentoirs bois et métal, 1 étagère en pin, 1 présentoir personnalisable</td><td>724,96 €</td></tr>
      <tr><td><b>Total</b></td><td>Il reste 569,44 € de marge</td><td><b>2 430,56 €</b></td></tr>
    </table>
    <p>Les gondoles sont solides, modulables et peu chères pour une épicerie aux nombreuses références ; le bois donne un côté « boutique d’antan » ; un mobilier plus soigné valorise les produits locaux.</p>

    <h2>2. La carte de chaleur</h2>
    <p><b>IVStore</b> : un boîtier avec une caméra au plafond qui suit le parcours des clients, et une caméra qui compte les entrées. L’application donne la fréquentation, le temps en caisse, l’attractivité de la vitrine et une <b>carte de chaleur</b> (rouge = zone chaude, bleu = zone froide).</p>
    <div class="exemple"><b>Réchauffer une zone froide</b> Y placer des produits d’appel ou des best-sellers, des animations et dégustations, de la PLV et une signalétique visible, un meilleur éclairage.</div>

    <h2>3. Le marketing olfactif</h2>
    <p>Kiabi diffuse une <b>signature olfactive</b> fraîche (pomme, bambou) pour transmettre de l’énergie et créer un souvenir de la marque. Une odeur agréable fait rester le client plus longtemps et favorise les achats d’impulsion.</p>
    <div class="exemple">Dans l’enquête, « accueillant » arrive en tête (37 %) : le parfum « Sweet Comfort », chaleureux, « comme à la maison », correspond à cette image.</div>

    <h2>4. Facteurs d’ambiance et vitrine</h2>
    <p>Petit Bateau crée un univers ludique pour les enfants (mobilier façon jeu de construction, tablettes, miroir déformant) et vintage pour les parents. Avec ses écrans de commande et la livraison à vélo en 1 heure, c’est un magasin <b>phygital</b>.</p>
    <ul>
      <li>Les 5 sens : vue (couleurs, lumière), ouïe (musique douce), odorat (fleur d’oranger), toucher (produits à manipuler), goût (dégustations).</li>
      <li>Une vitrine de <b>séduction</b> : mannequins, couleurs vives, utiliser hauteur, longueur et profondeur, surélever les accessoires, des prix cohérents avec le positionnement.</li>
    </ul>

    <h2>5. Implantation libre et théâtralisation</h2>
    <p>Maisons du Monde choisit l’<b>implantation libre</b> : des univers répartis le long d’un parcours sinueux. Inconvénient : on peut s’y perdre et mettre longtemps à trouver un produit précis.</p>
    <p>Ses univers mis en scène, renouvelés presque chaque semaine, servent à inspirer, à faire revenir, à vendre plusieurs produits d’un même univers et à écouler les moins vendus en les plaçant près des best-sellers.</p>
    <div class="retenir">Organiser l’espace = placer les produits selon les <b>flux</b> (zones chaudes et froides), choisir un <b>mobilier</b> adapté au budget et à l’image, et créer une <b>ambiance</b> qui donne envie de rester.</div>
  `
});

R.fiche({
  id: 'o2-ethic', matiere: 'adoc',
  titre: 'Fixer un prix : le cas Ethic Valley',
  resume: 'Trois méthodes pour fixer le prix d’un coffret d’épices : par les coûts, par la concurrence (ramener à la même quantité), par le prix psychologique. Puis les contraintes juridiques.',
  date: '2026-10-14',
  contenu: `
    <div class="situation"><b>Le cas</b> Ethic Valley vend des coffrets de 4 pots d’épices de 40 g. M. Venet veut fixer le prix. On croise 3 méthodes.</div>

    <h2>1. Par les coûts</h2>
    <ol class="etapes">
      <li><b>Coût de revient</b><p>18,46 € avant remise, −10 % : 18,46 × 0,90 = <b>16,61 €</b>.</p></li>
      <li><b>Marge voulue</b><p>27,6 % du coût : 16,61 × 0,276 = <b>4,58 €</b>.</p></li>
      <li><b>Prix de vente HT</b><p>16,61 + 4,58 = <b>21,19 €</b>.</p></li>
      <li><b>Prix TTC</b><p>Épices : TVA à 5,5 %. 21,19 × 1,055 = <b>22,36 €</b>.</p></li>
    </ol>

    <h2>2. Par la concurrence : l’alignement</h2>
    <p>Pour comparer, on ramène chaque prix à la <b>même quantité</b> (40 g) :</p>
    <div class="formule">Prix pour 40 g = prix du pot × 40 ÷ poids du pot</div>
    <div class="exemple">Un pot de 60 g à 6,50 € : 6,50 × 40 ÷ 60 = <b>4,33 €</b>. Coffret de 4 pots : Terre exotique 16,33 €, La cuisine des épices 11,60 €, Roellinger 35,20 €.</div>
    <p>Ethic Valley pratique l’<b>alignement</b> : sa marge varie de 20 à 33 % selon les prix des concurrents. Ce n’est ni de l’écrémage (prix élevé pour une image de luxe) ni de la pénétration (prix cassé pour toucher le plus de monde).</p>

    <h2>3. Le prix psychologique</h2>
    <p>On interroge 150 personnes : « À partir de quel prix est-ce trop cher ? » et « En dessous de quel prix doutez-vous de la qualité ? ». On cumule les réponses, puis on additionne les deux pourcentages de refus.</p>
    <table>
      <tr><th>Prix</th><th>19 €</th><th>20 €</th><th>21 €</th><th>22 €</th><th>23 €</th><th>24 €</th></tr>
      <tr><td>Trop cher</td><td>11,3 %</td><td>22,7 %</td><td>35,3 %</td><td>48,7 %</td><td>62,7 %</td><td>80 %</td></tr>
      <tr><td>Trop bon marché</td><td>74,7 %</td><td>53,3 %</td><td>36,7 %</td><td>22 %</td><td>10 %</td><td>3,3 %</td></tr>
      <tr><td><b>Refus total</b></td><td>86 %</td><td>76 %</td><td>72 %</td><td><b>70,7 %</b></td><td>72,7 %</td><td>83,3 %</td></tr>
    </table>
    <div class="attention"><b>Correction</b> Le prix psychologique est celui où le <b>refus total est le plus faible</b> : ici <b>22 €</b> (70,7 % de refus, donc 29,3 % d’acheteurs). Ce n’est pas le point où les deux courbes se croisent (vers 21 €).</div>
    <p>Limite de la méthode : les personnes interrogées ne sont pas en vraie situation d’achat.</p>

    <h2>La décision</h2>
    <p>Coûts : 22,36 € TTC. Psychologique : 22 €. Concurrence : de 11,60 à 35,20 €. Un prix de <b>21,90 € TTC</b> couvre le coût de revient, garde à peu près la marge voulue et reste dans la zone acceptée. Pour toucher plus de clients, 19,90 € en jouant sur le rapport qualité-prix.</p>

    <h2>Les contraintes juridiques</h2>
    <ul>
      <li><b>Pas de revente à perte</b> : un distributeur ne peut pas revendre en dessous de son prix d’achat.</li>
      <li><b>Pas de prix imposé</b> : Ethic Valley peut seulement <b>conseiller</b> un prix aux épiceries qui revendent ses coffrets.</li>
      <li><b>Pas de prix d’appel abusif</b> : un prix bas annoncé doit être disponible en stock suffisant.</li>
    </ul>
  `
});

R.diaporama({
  matiere: 'adoc', annee: 1, groupe: 'Année 1 · Marché, assortiment, e-merchandising', prefixe: 'o1', pdf: 'visuels/adoc/adoc-annee1-marche.pdf',
  pages: [
    ['ADOC, année 1', 'o1-marche'],
    ['Les marchés autour d’un produit', 'o1-marche'],
    ['Les 3 parts de marché', 'o1-marche'],
    ['La demande et ses acteurs', 'o1-marche'],
    ['Gamme et assortiment', 'o1-gamme'],
    ['Le tunnel de conversion', 'o1-emerch']
  ]
});

R.diaporama({
  matiere: 'adoc', groupe: 'Espace commercial et prix', prefixe: 'o2', pdf: 'visuels/adoc/adoc-espace-prix.pdf',
  pages: [
    ['Organiser l’espace et fixer le prix', 'o2-espace'],
    ['Aménager une supérette', 'o2-espace'],
    ['Carte de chaleur et ambiance', 'o2-espace'],
    ['Prix : coûts et concurrence', 'o2-ethic'],
    ['Le prix psychologique', 'o2-ethic']
  ]
});
;

// ===== data/gestion1.js =====
// Gestion opérationnelle · Année 1 : cycles et documents commerciaux, bilan fonctionnel (FRNG, BFR, trésorerie), exercices de marge.

R.fiche({
  id: 'g1-cycles', annee: 1, matiere: 'gestion',
  titre: 'Les cycles de l’unité commerciale et les documents commerciaux',
  resume: 'Cycles de financement, d’investissement et d’exploitation ; cycle d’exploitation selon l’activité ; flux physiques et financiers ; moyens de paiement ; devis, bon de commande, bon de livraison, facture, avoir ; mentions obligatoires.',
  date: '2025-09-24',
  contenu: `
    <div class="retenir">Une unité commerciale (UC) répète sans cesse les mêmes opérations : on les regroupe en <b>3 cycles</b>.</div>
    <div class="cartes">
      <div><b>Cycle de financement</b><p>Long terme. Trouver l’argent : emprunts, augmentation de capital.</p></div>
      <div><b>Cycle d’investissement</b><p>Long terme. Acheter ce qui dure : véhicule, machine, locaux.</p></div>
      <div><b>Cycle d’exploitation</b><p>Court terme. L’activité courante : acheter, stocker, vendre.</p></div>
    </div>
    <p>Étudier le cycle d’exploitation permet de vérifier la bonne marche de l’UC, indépendamment de sa façon de se financer et d’investir.</p>

    <h2>Le cycle d’exploitation selon l’activité</h2>
    <table>
      <tr><th>Activité</th><th>Cycle</th><th>Exemple</th></tr>
      <tr><td><b>Industrielle</b></td><td>Achat de matières premières → stockage → transformation → stockage des produits finis → vente</td><td>Une fabrique de meubles</td></tr>
      <tr><td><b>Commerciale</b></td><td>Achat de marchandises → stockage → revente <b>sans transformation</b></td><td>Une concession automobile, un supermarché</td></tr>
      <tr><td><b>Services</b></td><td>Pas de stock : le service est produit au moment où il est vendu</td><td>Une agence de location de voitures</td></tr>
    </table>

    <h2>Flux physiques et flux financiers</h2>
    <div class="cartes">
      <div><b>Flux physique</b><p>Le mouvement réel d’un bien ou d’un service : la marchandise livrée.</p></div>
      <div><b>Flux financier</b><p>La contrepartie en argent : le paiement de la marchandise.</p></div>
    </div>
    <div class="exemple">Le fournisseur livre 100 cartons (flux physique, du fournisseur vers le magasin) ; le magasin le paie à 30 jours (flux financier, dans l’autre sens, et plus tard).</div>

    <h2>Les moyens de paiement</h2>
    <table>
      <tr><th>Comptant</th><th>À crédit (paiement différé)</th></tr>
      <tr><td>Espèces, carte bancaire, chèque, virement</td><td>Lettre de change (traite), billet à ordre, virement à échéance</td></tr>
    </table>

    <h2>Les documents commerciaux</h2>
    <ol class="etapes">
      <li><b>Devis</b><p>Du fournisseur au client : le prix proposé. Obligatoire dans certains cas (travaux, dépannage à domicile, prestations dont le prix n’est pas connu d’avance).</p></li>
      <li><b>Bon de commande</b><p>Du client au fournisseur : il confirme sa commande. Non obligatoire.</p></li>
      <li><b>Bon de livraison</b><p>Du fournisseur au client : il prouve la livraison. Signé, il sert de preuve en cas de litige ; on y note la date de réception.</p></li>
      <li><b>Facture</b><p>Du fournisseur au client : elle constate la vente et demande le paiement. <b>Obligatoire entre professionnels.</b></p></li>
      <li><b>Avoir</b><p>Du fournisseur au client : il annule tout ou partie d’une facture (retour, erreur, remise accordée après coup).</p></li>
    </ol>

    <h2>La facture : mentions et calcul</h2>
    <ul>
      <li>Identité du vendeur et de l’acheteur, <b>SIREN</b>, numéro de TVA intracommunautaire, numéro de facture, date ;</li>
      <li>désignation, quantités, prix unitaire HT, réductions, taux de TVA ;</li>
      <li>date d’échéance et mode de paiement, conditions d’escompte ;</li>
      <li>taux des pénalités de retard et <b>indemnité forfaitaire de 40 €</b> pour frais de recouvrement.</li>
    </ul>
    <div class="formule">Total HT brut − réductions + frais = <b>net HT</b> ; + TVA = <b>TTC</b> ; − acompte = <b>net à payer</b></div>
    <div class="attention"><b>Correction</b> L’indemnité forfaitaire pour frais de recouvrement est de <b>40 €</b>, pas 30 €. Et la facture se conserve <b>10 ans</b> (papier ou numérique).</div>
    <table>
      <tr><th>Sanctions pénales</th><th>Sanctions fiscales</th><th>Sanctions civiles</th></tr>
      <tr><td>Amende si une mention manque</td><td>La facture sert à calculer la TVA</td><td>La vente peut être annulée si le client a été induit en erreur</td></tr>
    </table>
  `
});

R.fiche({
  id: 'g1-bilan', annee: 1, matiere: 'gestion',
  titre: 'Le bilan fonctionnel : FRNG, BFR et trésorerie nette',
  resume: 'Bilan comptable et bilan fonctionnel ; calculer le FRNG, le BFR et la trésorerie nette ; les 4 situations ; ratios de financement des immobilisations et d’autonomie financière ; le cas Toutfaitmat corrigé.',
  date: '2025-11-19',
  contenu: `
    <table>
      <tr><th></th><th>Bilan comptable</th><th>Bilan fonctionnel</th></tr>
      <tr><td><b>Objectif</b></td><td>Évaluer le patrimoine</td><td>Voir d’où vient l’argent et comment il est utilisé, détecter les déséquilibres</td></tr>
      <tr><td><b>Présentation</b></td><td>Actif et passif</td><td>Emplois et ressources</td></tr>
      <tr><td><b>Approche</b></td><td>Le patrimoine</td><td>Les 3 cycles (financement, investissement, exploitation)</td></tr>
    </table>

    <h2>Les 3 indicateurs</h2>
    <div class="formule"><b>FRNG</b> = ressources stables − emplois stables</div>
    <p>Ressources stables : capitaux propres, amortissements et dépréciations, dettes financières (emprunts). Emplois stables : immobilisations incorporelles, corporelles et financières (en valeur brute).</p>
    <div class="formule"><b>BFR</b> = actif circulant (stocks + créances clients + autres créances) − passif circulant (dettes fournisseurs + autres dettes)</div>
    <p>Le BFR est l’argent que l’UC doit avancer parce qu’elle paie ses fournisseurs et ses stocks avant d’être payée par ses clients.</p>
    <div class="formule"><b>Trésorerie nette</b> = FRNG − BFR (= disponibilités − concours bancaires courants)</div>
    <div class="exemple"><b>Impact sur le BFR</b> Créances clients 60 k€ (l’augmentent), stock 40 k€ (l’augmente), dettes fournisseurs 20 k€ (le diminuent) : BFR = 60 + 40 − 20 = <b>80 k€</b>.</div>

    <h2>Les 4 situations</h2>
    <table>
      <tr><th>Situation</th><th>Trésorerie</th><th>Ce que ça veut dire</th></tr>
      <tr><td>FRNG &gt; 0 et FRNG &gt; BFR</td><td>Positive</td><td>Saine : le FRNG finance tout le BFR</td></tr>
      <tr><td>FRNG &gt; 0 et BFR &lt; 0 (une <b>ressource</b> en fonds de roulement)</td><td>Positive</td><td>Très confortable : les clients paient avant que l’UC paie ses fournisseurs (la grande distribution)</td></tr>
      <tr><td>FRNG &gt; 0 mais FRNG &lt; BFR</td><td>Négative</td><td>Équilibre à long terme, mais découvert bancaire à court terme, coûteux en agios</td></tr>
      <tr><td>FRNG &lt; 0</td><td>Négative</td><td>Déséquilibre : les investissements ne sont même pas couverts par des ressources stables</td></tr>
    </table>

    <h2>Deux ratios</h2>
    <div class="formule"><b>Financement des immobilisations</b> = ressources stables ÷ emplois stables, à garder <b>supérieur à 1</b> (c’est un FRNG positif)</div>
    <div class="formule"><b>Autonomie financière</b> = dettes financières ÷ capitaux propres, à garder <b>inférieur à 1</b> : l’UC doit moins aux banques qu’elle ne possède en propre</div>

    <h2>Le cas Toutfaitmat</h2>
    <div class="situation"><b>Le contexte</b> Le magasin veut investir 6 M€ dans de nouveaux locaux et doit convaincre son banquier. Chiffres en k€.</div>
    <table>
      <tr><th></th><th>N</th><th>N-1</th></tr>
      <tr><td>Ressources stables (capitaux propres + emprunts)</td><td>7 885 + 3 034 = 10 919</td><td>7 648 + 3 345 = 10 993</td></tr>
      <tr><td>Emplois stables (immobilisations)</td><td>6 630</td><td>6 676</td></tr>
      <tr><td><b>FRNG</b></td><td><b>4 289</b></td><td><b>4 317</b></td></tr>
      <tr><td>Stocks + créances clients − dettes fournisseurs</td><td>2 886 + 173 − 1 099</td><td>2 945 + 57 − 2 445</td></tr>
      <tr><td><b>BFR</b></td><td><b>1 960</b></td><td><b>557</b></td></tr>
      <tr><td><b>Trésorerie nette</b></td><td><b>2 329</b></td><td><b>3 760</b></td></tr>
    </table>
    <div class="attention"><b>Correction</b> Dans ta copie, le BFR de N est de 2 960 : c’est une erreur de calcul. 2 886 + 173 − 1 099 = <b>1 960</b>. La trésorerie nette de N est donc de 4 289 − 1 960 = <b>2 329 k€</b>, et le BFR augmente de <b>1 403 k€</b>, ce qui colle avec le détail poste par poste (−59 + 116 + 1 346).</div>
    <details class="correction"><summary>L’analyse</summary>
      <p><b>Long terme : sain.</b> Ressources stables ÷ emplois stables = 10 919 ÷ 6 630 = <b>1,65</b> (supérieur à 1). Dettes financières ÷ capitaux propres = 3 034 ÷ 7 885 = <b>0,38</b> (inférieur à 1) : l’UC peut encore emprunter.</p>
      <p><b>Court terme : ça se dégrade.</b> La trésorerie nette baisse de 1 431 k€ (−38 %) parce que le BFR grimpe de 1 403 k€. La cause principale : les fournisseurs sont payés en 29 jours au lieu de 90 (dettes fournisseurs −1 346 k€). Les stocks tournent aussi beaucoup plus lentement (115 jours contre 40).</p>
      <p><b>Pour rassurer le banquier :</b> renégocier les délais fournisseurs, réduire les stocks (meilleures prévisions), garder un recouvrement rapide des créances, financer les 6 M€ par un emprunt long (5 à 7 ans, comme la durée de l’investissement) et suivre un plan de trésorerie mensuel.</p>
    </details>
    <div class="retenir">Le long terme finance le long terme (FRNG positif), le FRNG finance le BFR, et ce qui reste est la trésorerie.</div>
  `
});

R.fiche({
  id: 'g1-marge', annee: 1, matiere: 'gestion',
  titre: 'Exercices de marge corrigés : chemise, gâteau, tarte',
  resume: 'Marge unitaire et globale, taux de marge, taux de marque, prix TTC et CA TTC sur trois exercices ; retrouver le prix de vente pour un taux de marge visé.',
  date: '2025-10-08',
  contenu: `
    <div class="formule"><b>Marge unitaire</b> = PV HT − PA HT</div>
    <div class="formule"><b>Taux de marge</b> = marge ÷ <b>PA HT</b> × 100 &nbsp;·&nbsp; <b>Taux de marque</b> = marge ÷ <b>PV HT</b> × 100</div>
    <div class="formule"><b>PV TTC</b> = PV HT × (1 + taux de TVA)</div>
    <div class="attention"><b>Le piège</b> Taux de marge : on divise par le prix d’<b>achat</b>. Taux de marque : par le prix de <b>vente</b>. Le taux de marque est toujours plus petit.</div>

    <h2>1. La chemise en satin</h2>
    <p>PA HT 20 €, PV HT 35 €, TVA 20 %, 100 chemises vendues.</p>
    <ol class="etapes" data-libre>
      <li><b>Marge unitaire</b><p>35 − 20 = <b>15 €</b></p></li>
      <li><b>Taux de marge</b><p>15 ÷ 20 × 100 = <b>75 %</b></p></li>
      <li><b>Taux de marque</b><p>15 ÷ 35 × 100 = <b>42,86 %</b></p></li>
      <li><b>PV TTC</b><p>35 × 1,20 = <b>42 €</b></p></li>
      <li><b>Marge globale</b><p>15 × 100 = <b>1 500 €</b></p></li>
    </ol>

    <h2>2. Le gâteau au chocolat</h2>
    <p>PA HT 14 €, PV HT 28 €, TVA 5,5 %, 550 gâteaux vendus.</p>
    <ol class="etapes" data-libre>
      <li><b>Marge globale</b><p>(28 − 14) × 550 = <b>7 700 €</b></p></li>
      <li><b>Taux de marge</b><p>14 ÷ 14 × 100 = <b>100 %</b></p></li>
      <li><b>Taux de marque</b><p>14 ÷ 28 × 100 = <b>50 %</b></p></li>
      <li><b>PV TTC</b><p>28 × 1,055 = <b>29,54 €</b></p></li>
      <li><b>CA TTC</b><p>28 × 550 × 1,055 = <b>16 247 €</b></p></li>
    </ol>

    <h2>3. La tarte aux cerises</h2>
    <p>1 kg de cerises par tarte à 5 € HT le kilo, PV HT 12 €, TVA 5,5 %.</p>
    <ol class="etapes" data-libre>
      <li><b>Marge unitaire</b><p>12 − 5 = <b>7 €</b></p></li>
      <li><b>Taux de marge</b><p>7 ÷ 5 × 100 = <b>140 %</b></p></li>
      <li><b>Taux de marque</b><p>7 ÷ 12 × 100 = <b>58,33 %</b></p></li>
      <li><b>PV TTC</b><p>12 × 1,055 = <b>12,66 €</b></p></li>
    </ol>
    <h3>Quel PV HT pour un taux de marge de 80 % ?</h3>
    <div class="formule">PV HT = PA HT × (1 + taux de marge)</div>
    <div class="exemple">5 × 1,80 = <b>9 € HT</b>. Vérification : marge 4 €, 4 ÷ 5 = 80 %. (Ici, le prix baisse : passer de 140 % à 80 % de taux de marge, c’est vendre moins cher.)</div>
    <div class="attention"><b>Correction</b> Dans ta copie, le calcul « 80 × 7 ÷ 140 » ne donne pas le prix : on part toujours du <b>prix d’achat</b> et on le multiplie par (1 + taux de marge).</div>
  `
});

R.diaporama({
  matiere: 'gestion', annee: 1, groupe: 'Année 1 · Cycles, bilan fonctionnel, marges', prefixe: 'g1', pdf: 'visuels/gestion/gestion-annee1.pdf',
  pages: [
    ['Gestion, année 1', 'g1-cycles'],
    ['Les 3 cycles de l’UC', 'g1-cycles'],
    ['Les documents commerciaux', 'g1-cycles'],
    ['FRNG, BFR, trésorerie', 'g1-bilan'],
    ['Les 4 situations', 'g1-bilan'],
    ['Le cas Toutfaitmat', 'g1-bilan'],
    ['Marge et marque', 'g1-marge']
  ]
});
;

// ===== data/anglais1.js =====
// Anglais · Année 1 : accueil en magasin et au téléphone, recrutement, réseaux professionnels, la France et l'IA au travail.
// Contenu réécrit (les supports STUDI ne sont pas reproduits). Cartes : anglais au recto, français au verso.

R.fiche({
  id: 'an1-accueil', annee: 1, matiere: 'anglais',
  titre: 'Accueillir un client en anglais : en magasin et au téléphone',
  resume: 'Décrocher, se présenter, faire patienter, transférer, prendre un message, faire épeler ; accueillir en magasin, comprendre le besoin, rassurer, indiquer le chemin.',
  date: '2025-10-15',
  contenu: `
    <h2>Au téléphone</h2>
    <div class="exemple"><b>Dialogue</b><br>
      — <i>Good morning, SportCity, Léa speaking. How may I help you?</i><br>
      — <i>Hello, I’d like to speak to the store manager, please.</i><br>
      — <i>May I ask who’s calling?</i> … <i>Hold on, please, I’ll put you through.</i><br>
      — <i>I’m sorry, he’s in a meeting. Would you like to leave a message?</i><br>
      — <i>Could you spell your name, please?</i> … <i>I’ll make sure he gets your message.</i></div>
    <div class="cartes">
      <div><b>… speaking</b><p>… à l’appareil</p></div>
      <div><b>How may I help you?</b><p>Comment puis-je vous aider ?</p></div>
      <div><b>May I ask who’s calling?</b><p>C’est de la part de qui ?</p></div>
      <div><b>Hold on, please</b><p>Ne quittez pas</p></div>
      <div><b>I’ll put you through</b><p>Je vous le passe</p></div>
      <div><b>The line is busy</b><p>La ligne est occupée</p></div>
      <div><b>to leave a message</b><p>laisser un message</p></div>
      <div><b>Could you spell that?</b><p>Pouvez-vous épeler ?</p></div>
      <div><b>to call back</b><p>rappeler</p></div>
      <div><b>an appointment</b><p>un rendez-vous</p></div>
    </div>
    <div class="attention"><b>Piège</b> Au téléphone, on dit <b>« This is Léa »</b> ou <b>« Léa speaking »</b>, jamais « I am Léa ». Et <i>appointment</i> = rendez-vous ; <i>meeting</i> = réunion.</div>

    <h2>L’alphabet qui piège</h2>
    <table>
      <tr><th>Lettre</th><th>Se prononce</th><th>Lettre</th><th>Se prononce</th></tr>
      <tr><td>A</td><td>« eï »</td><td>E</td><td>« i »</td></tr>
      <tr><td>I</td><td>« aï »</td><td>J</td><td>« djeï »</td></tr>
      <tr><td>G</td><td>« dji »</td><td>R</td><td>« ar »</td></tr>
    </table>

    <h2>En magasin</h2>
    <ol class="etapes">
      <li><b>Accueillir</b><p><i>Good afternoon, welcome to SportCity! Are you looking for anything in particular?</i></p></li>
      <li><b>Comprendre le besoin</b><p><i>What will you use it for? What size are you? What’s your budget?</i></p></li>
      <li><b>Rassurer</b><p><i>Don’t worry, you can exchange it within 30 days. Take your time.</i></p></li>
      <li><b>Orienter</b><p><i>The fitting rooms are at the back, on your left. The tills are next to the entrance.</i></p></li>
      <li><b>Prendre congé</b><p><i>Thank you for coming, have a nice day!</i></p></li>
    </ol>
    <div class="cartes">
      <div><b>fitting room</b><p>cabine d’essayage</p></div>
      <div><b>till / checkout</b><p>caisse</p></div>
      <div><b>on your left / right</b><p>à votre gauche / droite</p></div>
      <div><b>straight ahead</b><p>tout droit</p></div>
      <div><b>upstairs / downstairs</b><p>à l’étage / en bas</p></div>
      <div><b>next to / opposite</b><p>à côté de / en face de</p></div>
      <div><b>receipt</b><p>ticket de caisse</p></div>
      <div><b>refund / exchange</b><p>remboursement / échange</p></div>
    </div>
    <div class="retenir">Être poli en anglais, c’est surtout <b>could</b>, <b>would</b>, <b>may</b> et <b>please</b> : <i>Could you…? Would you like…? May I…?</i></div>
  `
});

R.fiche({
  id: 'an1-recrutement', annee: 1, matiere: 'anglais',
  titre: 'Le recrutement en anglais : RH, annonce et entretien',
  resume: 'Le vocabulaire des ressources humaines, les étapes d’un recrutement, les questions d’entretien et comment y répondre.',
  date: '2025-11-26',
  contenu: `
    <h2>Les étapes d’un recrutement</h2>
    <ol class="etapes">
      <li><b>Define the job</b><p>Rédiger la fiche de poste (<i>job description</i>) et le profil recherché.</p></li>
      <li><b>Advertise</b><p>Publier l’annonce (<i>job ad</i>) sur un site, LinkedIn, en magasin.</p></li>
      <li><b>Screen</b><p>Trier les candidatures (<i>applications</i>) et faire une liste restreinte (<i>shortlist</i>).</p></li>
      <li><b>Interview</b><p>Faire passer les entretiens.</p></li>
      <li><b>Hire</b><p>Choisir, faire une offre, puis accueillir la recrue (<i>onboarding</i>).</p></li>
    </ol>
    <div class="cartes">
      <div><b>Human Resources (HR)</b><p>ressources humaines</p></div>
      <div><b>to recruit / to hire</b><p>recruter / embaucher</p></div>
      <div><b>applicant / candidate</b><p>candidat</p></div>
      <div><b>to apply for a job</b><p>postuler à un emploi</p></div>
      <div><b>CV (UK) / résumé (US)</b><p>CV</p></div>
      <div><b>cover letter</b><p>lettre de motivation</p></div>
      <div><b>job interview</b><p>entretien d’embauche</p></div>
      <div><b>skills</b><p>compétences</p></div>
      <div><b>soft skills</b><p>savoir-être</p></div>
      <div><b>work experience</b><p>expérience professionnelle</p></div>
      <div><b>salary / wage</b><p>salaire (mensuel) / salaire (horaire)</p></div>
      <div><b>full-time / part-time</b><p>temps plein / temps partiel</p></div>
      <div><b>fixed-term contract</b><p>CDD</p></div>
      <div><b>permanent contract</b><p>CDI</p></div>
      <div><b>trial period</b><p>période d’essai</p></div>
      <div><b>to dismiss / to fire</b><p>licencier</p></div>
    </div>
    <div class="attention"><b>Faux amis</b> <i>Résumé</i> (US) = CV, pas un résumé. <i>Actually</i> = en fait, pas « actuellement » (<i>currently</i>). <i>Formation</i> se dit <i>training</i>.</div>

    <h2>Les questions d’entretien</h2>
    <table>
      <tr><th>Question</th><th>Une réponse possible</th></tr>
      <tr><td>Tell me about yourself.</td><td>I’m a second-year BTS MCO student and I work part-time in a sports store.</td></tr>
      <tr><td>Why do you want this job?</td><td>I enjoy advising customers and I’d like to manage a team one day.</td></tr>
      <tr><td>What are your strengths?</td><td>I’m reliable, I’m good with people and I learn fast.</td></tr>
      <tr><td>What is your main weakness?</td><td>I can be impatient, so I’m learning to plan my tasks better.</td></tr>
      <tr><td>Where do you see yourself in five years?</td><td>I’d like to be an assistant store manager.</td></tr>
    </table>
    <div class="retenir">Pour une faiblesse, montre toujours <b>ce que tu fais pour t’améliorer</b>. Et utilise <b>I’d like to</b> (le conditionnel) pour parler de tes projets.</div>
  `
});

R.fiche({
  id: 'an1-reseau', annee: 1, matiere: 'anglais',
  titre: 'Échanger en anglais sur les réseaux professionnels',
  resume: 'Choisir le bon réseau, les formules de politesse d’un message, poser une question claire, présenter son entreprise, utiliser le conditionnel.',
  date: '2026-01-14',
  contenu: `
    <h2>Le bon réseau</h2>
    <div class="cartes">
      <div><b>LinkedIn</b><p>Le réseau professionnel : recruter, trouver un emploi, contacter un partenaire.</p></div>
      <div><b>Forums spécialisés</b><p>Poser une question technique à des pros du métier.</p></div>
      <div><b>Groupes pros</b><p>Échanger dans une communauté (Facebook, Slack, Discord).</p></div>
    </div>

    <h2>Un message bien construit</h2>
    <ol class="etapes">
      <li><b>Greeting</b><p><i>Dear Mr Smith,</i> (formel) ou <i>Hi Sarah,</i> (plus détendu)</p></li>
      <li><b>Introduce yourself</b><p><i>My name is Léo, I’m a sales assistant at SportCity in Lyon.</i></p></li>
      <li><b>Reason</b><p><i>I’m contacting you because…</i> / <i>I came across your profile and…</i></p></li>
      <li><b>Request</b><p><i>Would you be available for a short call next week?</i></p></li>
      <li><b>Closing</b><p><i>Thank you in advance. Best regards, Léo</i> (ou <i>Kind regards</i>)</p></li>
    </ol>
    <div class="attention"><b>Poser une question</b> Une seule question claire, avec le contexte, ce que tu as déjà essayé, et un remerciement. Évite les majuscules partout : en ligne, ça veut dire crier.</div>

    <h2>Le conditionnel : would, could, should</h2>
    <table>
      <tr><th>Pour…</th><th>Exemple</th></tr>
      <tr><td>Demander poliment</td><td><i>Could you send me the price list?</i></td></tr>
      <tr><td>Proposer</td><td><i>Would you like to join our team?</i></td></tr>
      <tr><td>Exprimer un souhait</td><td><i>I would like to work in sales.</i></td></tr>
      <tr><td>Conseiller</td><td><i>You should update your profile.</i></td></tr>
      <tr><td>Une condition</td><td><i>If you were interested, we would offer you a trial day.</i></td></tr>
    </table>
    <div class="retenir"><b>would / could / should + verbe sans to</b> : <i>I would like</i>, jamais « I would to like ». Après <i>if</i> au prétérit, pas de <i>would</i> : <i>If I had time, I would come.</i></div>

    <h2>Présenter son entreprise</h2>
    <div class="exemple"><i>Our company sells premium football jerseys that mix performance and streetwear. Our target customers are football fans. What makes us different is our design and the quality of our fabrics. Our values are family and trust.</i></div>
    <div class="cartes">
      <div><b>sector / field</b><p>secteur</p></div>
      <div><b>target customers</b><p>clientèle cible</p></div>
      <div><b>What makes us different</b><p>Ce qui nous distingue</p></div>
      <div><b>values</b><p>valeurs</p></div>
      <div><b>slogan / tagline</b><p>slogan</p></div>
    </div>
  `
});

R.fiche({
  id: 'an1-business', annee: 1, matiere: 'anglais',
  titre: 'Doing business in France, and AI at work',
  resume: 'Les atouts et les freins de la France pour les investisseurs ; le vocabulaire de l’IA et du travail de demain ; débattre en anglais (pour, contre, répondre).',
  date: '2025-12-02',
  contenu: `
    <h2>France as a business location</h2>
    <table>
      <tr><th>Advantages</th><th>Challenges</th></tr>
      <tr><td>A central location in Europe: easy to sell to other countries</td><td>High costs: wages and taxes</td></tr>
      <tr><td>Good infrastructure: airports, high-speed trains, ports</td><td>Red tape: a lot of paperwork to start a business</td></tr>
      <tr><td>Skilled workers: engineers, managers, technicians</td><td>Strikes that can stop transport</td></tr>
      <tr><td>Tax credits for research and innovation</td><td>French is often needed for official documents</td></tr>
    </table>
    <p>Big French companies: LVMH, L’Oréal, TotalEnergies, BNP Paribas, Carrefour, Sanofi, Orange, Engie, Air Liquide. Emerging industries: green hydrogen, biogas, wind energy.</p>
    <div class="attention"><b>Petite correction</b> L’entreprise s’appelle <b>Air Liquide</b> (nom propre, on ne le traduit pas en « Air liquid »).</div>

    <h2>AI, work and human potential</h2>
    <div class="cartes">
      <div><b>automation</b><p>automatisation</p></div>
      <div><b>productivity</b><p>productivité</p></div>
      <div><b>adaptability</b><p>capacité d’adaptation</p></div>
      <div><b>obsolescence</b><p>le fait de devenir dépassé</p></div>
      <div><b>upskilling</b><p>montée en compétences</p></div>
      <div><b>emotional intelligence</b><p>intelligence émotionnelle</p></div>
      <div><b>ethical concerns</b><p>questions éthiques</p></div>
      <div><b>job insecurity</b><p>peur de perdre son emploi</p></div>
    </div>
    <p>L’idée de la vidéo : les tâches répétitives vont disparaître, l’intelligence émotionnelle va compter plus que la technique, il faudra se former en continu, et l’IA créera de nouvelles occasions plutôt que de remplacer complètement les humains.</p>

    <h2>Débattre en anglais</h2>
    <table>
      <tr><th>Pour</th><th>Contre</th><th>Répondre</th></tr>
      <tr><td><i>On the one hand, AI can replace dangerous tasks.</i></td><td><i>On the other hand, it may create stress at work.</i></td><td><i>I understand your point, but I believe that…</i></td></tr>
      <tr><td><i>For example, robots work in hazardous places.</i></td><td><i>Some workers might struggle to adapt.</i></td><td><i>I partly agree with you…</i></td></tr>
    </table>
    <div class="retenir">Pour débattre : <b>In my opinion</b>, <b>On the one hand / On the other hand</b>, <b>For example</b>, <b>However</b>, <b>To sum up</b>.</div>
  `
});

R.diaporama({
  matiere: 'anglais', annee: 1, groupe: 'Année 1 · Accueil, recrutement, réseaux', prefixe: 'an1', pdf: 'visuels/anglais/anglais-annee1.pdf',
  pages: [
    ['Anglais, année 1', 'an1-accueil'],
    ['Au téléphone', 'an1-accueil'],
    ['En magasin', 'an1-accueil'],
    ['Le recrutement', 'an1-recrutement'],
    ['Un message sur LinkedIn', 'an1-reseau'],
    ['La France et l’IA au travail', 'an1-business']
  ]
});
;

// ===== data/cultureg.js =====
// Culture générale et expression (E1). Année 2 : thème « Le vrai du faux » (5 concepts, The Truman Show, l'information, la méthode).
// Année 1 : l'art peut-il tout dire ? (Kim d'Eminem, Freeze Corleone). Les articles de presse ne sont pas reproduits : idées résumées.

R.matieres.push({ id: 'cultureg', code: 'E1', nom: 'Culture G', long: 'Culture générale et expression : le vrai du faux', couleur: '#a04a7a' });

R.fiche({
  id: 'cg-concepts', matiere: 'cultureg',
  titre: 'Le vrai du faux : 5 concepts pour créer du faux',
  resume: 'Le mentir-vrai (Aragon), la vraisemblance (Boileau), l’effet de réel (Barthes), la suspension consentie de l’incrédulité (Coleridge), le canular (Welles, Gary-Ajar).',
  date: '2026-09-30',
  contenu: `
    <div class="retenir">Les 5 concepts répondent à 5 questions : <b>pourquoi</b> créer du faux ? Qu’est-ce qui doit <b>paraître crédible</b> ? <b>Comment</b> rendre crédible ? <b>Pour qui</b> ? <b>Jusqu’où</b> ?</div>
    <div class="cartes">
      <div><b>Le mentir-vrai</b><p>Aragon (1980) : inventer pour dire une vérité. Le faux est le moyen, le vrai est le but.</p></div>
      <div><b>La vraisemblance</b><p>Boileau (1674) : une œuvre doit paraître possible. Crédible ne veut pas dire vrai.</p></div>
      <div><b>L’effet de réel</b><p>Barthes (1968) : le petit détail inutile à l’histoire qui fait « réel » (le baromètre de Flaubert).</p></div>
      <div><b>La suspension consentie de l’incrédulité</b><p>Coleridge (1817) : je sais que c’est faux, mais j’accepte d’y croire.</p></div>
      <div><b>Le canular</b><p>Welles (1938), Gary-Ajar (1975) : les outils de la fiction, mais sans l’accord du public.</p></div>
    </div>

    <h2>1. Le mentir-vrai</h2>
    <p>L’écrivain invente des personnages et des lieux, mais pour dire une vérité sur l’humain ou la société. Les animaux ne parlent pas, mais <i>Le Loup et l’Agneau</i> de La Fontaine montre la loi du plus fort.</p>
    <div class="exemple"><b>Commerce</b> Une pub raconte une histoire inventée pour faire passer une valeur réelle de la marque.</div>

    <h2>2. La vraisemblance</h2>
    <p>« Le vrai peut quelquefois n’être pas vraisemblable » (Boileau). « Un cerf a bloqué mon bus » est vrai, mais ton manager n’y croit pas ; « il y avait des bouchons » est faux, mais il te croit.</p>
    <div class="exemple"><b>Commerce</b> Une promo à −90 % paraît suspecte : « trop beau pour être vrai ».</div>

    <h2>3. L’effet de réel</h2>
    <p>« Super veste » : on n’y croit pas. « Coutures doubles, poche intérieure pour le téléphone » : on la voit, on y croit.</p>
    <div class="exemple"><b>Commerce</b> L’avis client très précis (« reçu en 2 jours, emballage un peu abîmé, mais… ») convainc plus qu’un « top ! ».</div>

    <h2>4. La suspension consentie de l’incrédulité</h2>
    <p>Devant un film d’horreur, tu sais que le monstre est un effet spécial, et pourtant tu sursautes : en achetant ton billet, tu as accepté de jouer le jeu. C’est un <b>contrat</b> entre l’œuvre et son public.</p>

    <h2>5. Le canular</h2>
    <p>En 1938, Orson Welles joue à la radio une invasion martienne en faux flashs d’information. En 1975, Romain Gary obtient un second Goncourt sous le nom d’Émile Ajar. Mêmes techniques que la fiction, mais le public n’a rien accepté.</p>
    <div class="savais"><b>Le savais-tu ?</b> La « panique » de 1938 a été largement exagérée par la presse de l’époque : un canular sur le canular.</div>
    <div class="attention"><b>La frontière</b> Entre création et manipulation, ce qui compte est le <b>consentement du public</b>.</div>
  `
});

R.fiche({
  id: 'cg-truman', matiere: 'cultureg',
  titre: 'The Truman Show (1998) : les 5 concepts dans un film',
  resume: 'Une citation de Christof ou de Truman par concept, ce qu’elle montre, et des exemples personnels pour l’écriture personnelle.',
  date: '2026-10-07',
  contenu: `
    <div class="situation"><b>Le film</b> Truman Burbank vit depuis sa naissance à Seahaven, une ville qui est en réalité un immense plateau de télévision. Tout le monde est acteur, sauf lui. Christof, le créateur de l’émission, le filme 24 heures sur 24.</div>
    <table>
      <tr><th>Concept</th><th>Dans le film</th><th>Ce que ça montre</th></tr>
      <tr><td><b>Mentir-vrai</b></td><td>« Il n’y a rien de faux chez Truman lui-même. »</td><td>Tout le décor est faux, mais le film dit une vérité : notre goût pour la vie des autres devant une caméra.</td></tr>
      <tr><td><b>Vraisemblance</b></td><td>« Nous acceptons la réalité du monde qui nous est présenté. »</td><td>Seahaven paraît possible, donc Truman y croit. Mais trop de perfection (sourires, phrases répétées) finit par l’alerter.</td></tr>
      <tr><td><b>Effet de réel</b></td><td>« Au cas où je ne vous reverrais pas : bonjour, bonsoir et bonne nuit ! »</td><td>Un tic de langage inutile à l’histoire qui fait de Truman un vrai personnage. À l’inverse, un projecteur qui tombe du ciel trahit le décor.</td></tr>
      <tr><td><b>Suspension consentie</b></td><td>« Tu étais vrai. C’est ce qui te rendait si bon à regarder. »</td><td>Les téléspectateurs savent que c’est mis en scène, et pleurent quand même pour Truman.</td></tr>
      <tr><td><b>Canular</b></td><td>« Il n’y a pas plus de vérité là-dehors que dans le monde que j’ai créé pour toi. »</td><td>Truman n’a jamais signé : Christof est-il un artiste ou un manipulateur ?</td></tr>
    </table>

    <h2>Des exemples personnels, prêts à l’emploi</h2>
    <div class="cartes">
      <div><b>Mentir-vrai</b><p>Un jeu vidéo ou 1984 d’Orwell : un monde inventé pour critiquer la surveillance, l’IA ou le capitalisme.</p></div>
      <div><b>Vraisemblance</b><p>Cyberpunk 2077 : annoncé comme une révolution, crédible, mais si bugué à sa sortie que Sony l’a retiré du PlayStation Store.</p></div>
      <div><b>Effet de réel</b><p>Un téléphone reconditionné en ligne : vraies photos, prix raisonnable, avis positifs… et un produit décevant à l’arrivée.</p></div>
      <div><b>Suspension consentie</b><p>À Halloween, les adultes font semblant d’avoir peur des enfants déguisés pour jouer le jeu.</p></div>
      <div><b>Canular</b><p>Un faux site marchand parfait : on paie, on ne reçoit jamais rien, sans avoir accepté de jouer.</p></div>
    </div>
    <div class="retenir">Un bon exemple personnel : <b>une situation précise</b>, puis <b>le lien avec le concept</b> en une phrase.</div>
  `
});

R.fiche({
  id: 'cg-information', matiere: 'cultureg',
  titre: 'Démêler le vrai du faux dans l’information',
  resume: 'Réseaux sociaux, deepfakes, greenwashing, faux avis ; le cas du Listenbourg ; pourquoi vérifier avant de partager et comment vérifier une information.',
  date: '2026-09-15',
  contenu: `
    <h2>Où le faux se cache aujourd’hui</h2>
    <div class="cartes">
      <div><b>Les réseaux sociaux</b><p>Une rumeur choquante fait le tour du monde en une journée ; on partage sans vérifier.</p></div>
      <div><b>L’IA et les deepfakes</b><p>On peut faire dire n’importe quoi à n’importe qui, avec sa voix et son visage.</p></div>
      <div><b>Le greenwashing</b><p>Une marque se donne une image écologique qu’elle ne mérite pas.</p></div>
      <div><b>Les faux avis</b><p>Écrits par des robots ou des personnes payées pour.</p></div>
    </div>

    <h2>Le cas du Listenbourg (2022)</h2>
    <ol class="etapes">
      <li><b>La blague</b><p>Le 30 octobre 2022, un internaute publie une carte de l’Europe avec un pays en plus, à côté de l’Espagne et du Portugal, pour se moquer des Américains.</p></li>
      <li><b>L’emballement</b><p>En quelques jours : un nom, une capitale, un drapeau, un hymne, de faux comptes « officiels », une fausse page Wikipédia.</p></li>
      <li><b>La reprise</b><p>Des marques en font des pubs, un JT présente sa météo, le compte des JO de Paris 2024 annonce une délégation de plus.</p></li>
      <li><b>La leçon</b><p>Beaucoup ont cru que le pays existait. Avec assez de partages et de faux comptes « officiels », on fait passer n’importe quoi pour vrai.</p></li>
    </ol>

    <h2>Pourquoi vérifier avant de partager ?</h2>
    <p>Partager une fausse information, c’est aider le mensonge à se répandre, même sans le vouloir : une personne accusée à tort, une panique, un faux décès de célébrité. Et plus une info circule, plus elle paraît crédible : c’est une boucle.</p>

    <h2>Vérifier en 4 réflexes</h2>
    <ol class="etapes">
      <li><b>La source</b><p>Qui publie ? Un média connu, un journaliste, un compte anonyme ?</p></li>
      <li><b>Le recoupement</b><p>D’autres médias sérieux en parlent-ils ? (au moins 3 sources)</p></li>
      <li><b>L’image</b><p>Une recherche d’image inversée retrouve la photo d’origine et sa date.</p></li>
      <li><b>Le doute</b><p>Si c’est trop choquant ou trop beau, on ne partage pas.</p></li>
    </ol>
    <div class="retenir">Peut-on encore faire confiance à l’information ? <b>Oui, mais pas les yeux fermés</b> : le faux circule plus vite, mais des journalistes vérifient encore, et vérifier ne prend que deux minutes.</div>
  `
});

R.fiche({
  id: 'cg-methode', matiere: 'cultureg',
  titre: 'L’épreuve E1 : questions sur corpus et essai',
  resume: 'La nouvelle épreuve en 3 heures (questions sur un corpus, puis un essai), répondre à une question sur documents, les deux types de plans (dialectique et thématique), une introduction, des transitions ; exemple : les réseaux sociaux nous rapprochent-ils ?',
  date: '2026-11-04',
  contenu: `
    <div class="cartes">
      <div><b>Partie 1 : questions sur corpus</b><p>2 à 4 questions sur un corpus de 2 ou 3 documents. Notée sur 10.</p></div>
      <div><b>Partie 2 : l’essai</b><p>Un sujet au choix parmi deux : prendre position et argumenter avec ses exemples. Noté sur 10.</p></div>
    </div>
    <p>L’épreuve est écrite et dure <b>3 heures</b> : environ 1 h 15 par partie et 30 minutes pour lire le sujet et se relire. Les sources ne s’accordent pas tout à fait (certains guides parlent de 1 h 20 par partie) : demande la répartition exacte à ton prof.</p>
    <div class="attention"><b>Attention, l’épreuve a changé</b> L’ancienne « synthèse de documents » (4 heures) a été supprimée par la réforme de 2023. Les vieilles annales avec une synthèse servent encore pour la culture du thème, pas pour la méthode.</div>

    <h2>Répondre à une question sur le corpus</h2>
    <ol class="etapes">
      <li><b>Comprendre la question</b><p>Souligner le verbe (analysez, comparez, expliquez) et les mots clés.</p></li>
      <li><b>Chercher dans les documents</b><p>Relever les passages utiles, dans chaque document concerné.</p></li>
      <li><b>Rédiger</b><p>Une phrase de réponse directe, puis l’explication avec de courtes citations entre guillemets et la référence du document.</p></li>
    </ol>
    <div class="exemple"><b>Exemple</b> « Comment le film rend-il Seahaven crédible ? » Réponse directe (par des détails du quotidien), puis citation (« bonjour, bonsoir et bonne nuit ! »), puis le concept (l’effet de réel).</div>

    <h2>L’essai : choisir son plan</h2>
    <table>
      <tr><th>Question</th><th>Plan</th><th>Exemple</th></tr>
      <tr><td>Fermée : « Faut-il… ? », « Peut-on… ? »</td><td><b>Dialectique</b> : oui / mais / dépassement</td><td>Faut-il voir dans les réseaux sociaux un vrai moyen de se rapprocher des autres ?</td></tr>
      <tr><td>Ouverte : « En quoi… ? », « Comment… ? »</td><td><b>Thématique</b> : plusieurs aspects</td><td>En quoi les réseaux sociaux transforment-ils notre façon d’être en lien ?</td></tr>
    </table>

    <h2>L’introduction en 3 temps</h2>
    <ol class="etapes">
      <li><b>L’accroche</b><p>Un chiffre ou un fait : plus de 5 milliards de personnes utilisent les réseaux sociaux, plus de 2 heures par jour.</p></li>
      <li><b>La problématique</b><p>Faut-il y voir un vrai moyen de se rapprocher des autres, ou une illusion de lien ?</p></li>
      <li><b>L’annonce du plan</b><p>Nous verrons d’abord…, puis…, avant de montrer que…</p></li>
    </ol>

    <h2>Le plan dialectique, exemple</h2>
    <table>
      <tr><th>Partie</th><th>Argument</th><th>Exemple</th></tr>
      <tr><td>1. Ils rapprochent</td><td>Rester en contact à distance ; rencontrer des passionnés</td><td>Confinement 2020 : appels quotidiens aux grands-parents ; groupes de fans</td></tr>
      <tr><td>2. Des liens fragiles</td><td>Un like n’est pas une amitié ; les réseaux sont faits pour capter l’attention</td><td>Les « flammes » Snapchat ; <i>The Social Dilemma</i> (2020)</td></tr>
      <tr><td>3. Tout dépend de l’usage</td><td>Ils rapprochent s’ils mènent à une vraie rencontre ; garder le contrôle</td><td>Rassemblements organisés sur Instagram ; la fonction « Temps d’écran »</td></tr>
    </table>
    <div class="exemple"><b>Une transition</b> « Si les réseaux sociaux facilitent le contact avec ses proches, il ne faut pas oublier pour autant que ces liens sont souvent plus fragiles qu’ils n’en ont l’air. »</div>
    <div class="retenir">Un paragraphe = <b>une idée</b> (première phrase), <b>une explication</b>, <b>un exemple précis</b>, <b>une mini-conclusion</b>.</div>
  `
});

R.fiche({
  id: 'cg1-art', annee: 1, matiere: 'cultureg',
  titre: 'L’art peut-il tout dire ? Fiction ou provocation',
  resume: 'Liberté de création et ses limites : Kim d’Eminem, L’Adversaire de Carrère, les morceaux de Freeze Corleone ; fiction, tribune et limite pénale.',
  date: '2026-06-09',
  contenu: `
    <div class="situation"><b>La question</b> Faut-il laisser aux artistes une liberté totale, même quand leurs paroles choquent ?</div>
    <h2>Oui : la fiction n’est pas une apologie</h2>
    <p>Dans <i>Kim</i> (2000), Eminem se met en scène en train de tuer sa femme. Censurer ce titre, c’est confondre <b>fiction</b> et <b>réalité</b> : la chanson fait entrer dans la tête d’un criminel pour comprendre l’horreur, pas pour la justifier. Emmanuel Carrère fait la même chose dans <i>L’Adversaire</i>.</p>
    <div class="cartes">
      <div><b>Fiction</b><p>Une histoire racontée : l’artiste montre le mal pour le comprendre.</p></div>
      <div><b>Tribune</b><p>Un message direct de l’artiste : il parle en son nom et défend une opinion.</p></div>
    </div>
    <h2>Mais : la loi fixe une limite</h2>
    <p>Quand l’artiste ne raconte plus une histoire mais parle en son nom, ses paroles peuvent tomber sous le coup de la loi. En avril 2026, le rappeur Freeze Corleone a été condamné par le tribunal correctionnel de Nice à 15 mois de prison avec sursis et 50 000 € d’amende pour <b>apologie du terrorisme</b>, pour des paroles faisant référence à l’attentat de Nice du 14 juillet 2016.</p>
    <div class="attention"><b>La limite</b> La liberté d’expression est large, mais pas absolue : l’apologie du terrorisme, l’incitation à la haine, la diffamation sont punies.</div>
    <h2>Le lien avec « le vrai du faux »</h2>
    <p>C’est encore une question de contrat avec le public : dans une fiction, on sait que « ce n’est pas vrai ». Une provocation qui se cache derrière l’étiquette « c’est de l’art » joue sur la frontière entre le faux (la fiction) et le vrai (ce que l’artiste pense vraiment).</p>
    <div class="retenir">Pour argumenter : distinguer <b>l’œuvre</b> (fiction) de <b>la tribune</b> (opinion), puis rappeler que <b>la loi</b> fixe la limite.</div>
  `
});

R.diaporama({
  matiere: 'cultureg', groupe: 'Le vrai du faux', prefixe: 'cg', pdf: 'visuels/cultureg/cultureg-vrai-du-faux.pdf',
  pages: [
    ['Le vrai du faux', 'cg-concepts'],
    ['Les 5 concepts', 'cg-concepts'],
    ['The Truman Show', 'cg-truman'],
    ['Vérifier une information', 'cg-information'],
    ['L’épreuve E1 : choisir son plan', 'cg-methode']
  ]
});

R.diaporama({
  matiere: 'cultureg', annee: 1, groupe: 'Année 1 · L’art peut-il tout dire ?', prefixe: 'cg1', pdf: 'visuels/cultureg/cultureg-annee1.pdf',
  pages: [
    ['L’art peut-il tout dire ?', 'cg1-art']
  ]
});
;

// ===== data/formules.js =====
// Page « Formules à retenir » : le tableau récapitulatif, puis chaque calcul mis en situation
// avec le même fil rouge (le magasin Sport'Tours). Les calculatrices des fiches reprennent les mêmes chiffres.
R.formules = `
  <div class="fil-rouge">
    <b>Le fil rouge : Sport'Tours</b>
    <p>Sport'Tours est un magasin de sport indépendant du centre de Tours. <b>Léa</b> en est la manager.
    <b>Hugo</b> est vendeur, payé 1 820 € brut par mois plus 2 % de commission sur ses ventes.
    Tous les calculs ci-dessous suivent une journée de décisions de Léa.</p>
  </div>

  <h2>Le récapitulatif</h2>
  <table>
    <tr><th>Calcul</th><th>Formule</th></tr>
    <tr><td>% de variation</td><td>(valeur finale − valeur initiale) ÷ valeur initiale × 100</td></tr>
    <tr><td>Élasticité</td><td>E = % variation demande ÷ % variation prix (valeur absolue)</td></tr>
    <tr><td>Note pondérée (scoring)</td><td>Σ (note × coefficient)</td></tr>
    <tr><td>Taux horaire</td><td>Salaire mensuel ÷ 151,67</td></tr>
    <tr><td>Heure supplémentaire</td><td>Taux horaire × (1 + 25 % ou 50 %)</td></tr>
    <tr><td>Salaire net</td><td>Brut − cotisations salariales</td></tr>
    <tr><td>Coût employeur</td><td>Brut + cotisations patronales</td></tr>
    <tr><td>Marge</td><td>Prix de vente HT − coût d'achat HT</td></tr>
    <tr><td>Taux de marge</td><td>Marge ÷ coût d'achat HT × 100</td></tr>
    <tr><td>Taux de marque</td><td>Marge ÷ prix de vente HT × 100</td></tr>
    <tr><td>Coefficient multiplicateur</td><td>Prix de vente TTC ÷ coût d'achat HT</td></tr>
    <tr><td>PV HT avec un taux de marque</td><td>Coût d'achat HT ÷ (1 − taux de marque)</td></tr>
    <tr><td>Prix HT</td><td>Prix TTC ÷ (1 + taux de TVA)</td></tr>
    <tr><td>Coût de possession</td><td>(Q ÷ 2) × coût d'achat unitaire × taux de possession</td></tr>
    <tr><td>Coût de passation</td><td>Nombre de commandes × coût d'une commande</td></tr>
    <tr><td>Modèle de Wilson</td><td>N = √[(C × PU × T) ÷ (2 × P)], puis Q = C ÷ N</td></tr>
    <tr><td>Stock d'alerte</td><td>Stock minimum (ventes/jour × délai) + stock de sécurité</td></tr>
    <tr><td>Cadencier</td><td>Besoin = ventes + sécurité ; stock final = initial + livraison − ventes</td></tr>
    <tr><td>Coût moyen pondéré</td><td>Valeur (stock initial + entrées) ÷ quantité (stock initial + entrées)</td></tr>
    <tr><td>Stock moyen</td><td>(Stock début + stock fin) ÷ 2</td></tr>
    <tr><td>Ratio de rotation</td><td>Quantité vendue ÷ stock moyen</td></tr>
    <tr><td>Durée moyenne de stockage</td><td>(Stock moyen ÷ quantité vendue) × nombre de jours</td></tr>
  </table>
  <p>Les calculs d'approvisionnement et de stock sont détaillés, avec leurs calculatrices, dans les fiches <a href="#/gestion/approvisionnements">Approvisionnements</a> et <a href="#/gestion/gestion-stocks">Gestion des stocks</a>.</p>

  <h2>Les calculs en situation</h2>
  <p>Lis la situation, fais le calcul de ton côté, puis ouvre la correction.</p>

  <div class="cas">
    <h3><span>1</span> Le pourcentage de variation</h3>
    <div class="formule">% variation = (valeur finale − valeur initiale) ÷ valeur initiale × 100</div>
    <p class="situation">Léa ouvre son tableau de bord. Le CA du magasin est passé de <b>48 000 €</b> en septembre à <b>52 800 €</b> en octobre. De combien a-t-il progressé ?</p>
    <details class="correction"><summary>Voir la correction</summary>
      <p>(52 800 − 48 000) ÷ 48 000 × 100 = 4 800 ÷ 48 000 × 100 = <b>+10 %</b>.</p>
      <p>Le CA a augmenté de 10 % en un mois.</p>
    </details>
  </div>

  <div class="cas">
    <h3><span>2</span> L'élasticité-prix de la demande</h3>
    <div class="formule">E = % variation demande ÷ % variation prix (valeur absolue)</div>
    <p class="situation">Pour gagner plus, Léa a monté le prix des gourdes de <b>10 €</b> à <b>10,50 €</b>. Sur le trimestre suivant, les ventes sont passées de <b>1 000</b> à <b>850</b> gourdes. Les clients sont-ils sensibles au prix ?</p>
    <details class="correction"><summary>Voir la correction</summary>
      <p>% variation du prix = (10,50 − 10) ÷ 10 × 100 = <b>+5 %</b>.</p>
      <p>% variation de la demande = (850 − 1 000) ÷ 1 000 × 100 = <b>−15 %</b>.</p>
      <p>E = |−15 ÷ 5| = <b>3</b>. E &gt; 1 : la demande est très élastique.</p>
      <p>Les clients réagissent fort au prix : Léa a perdu beaucoup de ventes pour 50 centimes. Elle a intérêt à revenir à 10 €.</p>
    </details>
  </div>

  <div class="cas">
    <h3><span>3</span> La note pondérée (scoring)</h3>
    <div class="formule">Note pondérée = Σ (note × coefficient)</div>
    <p class="situation">Léa cherche un nouveau fournisseur de ballons. Elle juge sur la <b>qualité (60 %)</b> et le <b>prix (40 %)</b>, notés sur 5.
    Le fournisseur C a <b>5</b> en qualité et <b>2</b> en prix. Le fournisseur D a <b>4</b> partout. Lequel choisir ?</p>
    <details class="correction"><summary>Voir la correction</summary>
      <p>C : 5 × 0,6 + 2 × 0,4 = 3 + 0,8 = <b>3,8</b>.</p>
      <p>D : 4 × 0,6 + 4 × 0,4 = 2,4 + 1,6 = <b>4,0</b>.</p>
      <p>Léa retient <b>D</b> : C est meilleur en qualité, mais son prix trop élevé lui fait perdre des points.</p>
    </details>
  </div>

  <div class="cas">
    <h3><span>4</span> Le taux horaire</h3>
    <div class="formule">Taux horaire = salaire mensuel ÷ 151,67</div>
    <p class="situation">Hugo est payé <b>1 820 € brut</b> par mois pour 35 h par semaine. Combien gagne-t-il de l'heure ?</p>
    <details class="correction"><summary>Voir la correction</summary>
      <p>1 820 ÷ 151,67 = <b>12,00 € brut de l'heure</b>.</p>
      <p>151,67 h, c'est 35 h × 52 semaines ÷ 12 mois.</p>
    </details>
  </div>

  <div class="cas">
    <h3><span>5</span> Les heures supplémentaires</h3>
    <div class="formule">Heure sup = taux horaire × (1 + 25 %) de la 36<sup>e</sup> à la 43<sup>e</sup> heure, × (1 + 50 %) à partir de la 44<sup>e</sup></div>
    <p class="situation">Semaine d'inventaire : Hugo travaille <b>46 h</b> au lieu de 35. Combien lui rapportent ses heures sup ?</p>
    <details class="correction"><summary>Voir la correction</summary>
      <p>Il fait 11 heures sup : 8 h à +25 % (36<sup>e</sup> à 43<sup>e</sup>) et 3 h à +50 % (44<sup>e</sup> à 46<sup>e</sup>).</p>
      <p>8 × 12 × 1,25 = 8 × 15 = <b>120 €</b>.</p>
      <p>3 × 12 × 1,5 = 3 × 18 = <b>54 €</b>.</p>
      <p>Total : <b>174 €</b> brut d'heures sup.</p>
    </details>
  </div>

  <div class="cas">
    <h3><span>6</span> Du brut au net</h3>
    <div class="formule">Salaire net = brut − cotisations salariales</div>
    <p class="situation">En octobre, Hugo a vendu pour <b>8 000 €</b>. Il touche son fixe de 1 820 € et <b>2 %</b> de commission.
    Les cotisations salariales sont de <b>22 %</b>. Quel est son brut, puis son net ?</p>
    <details class="correction"><summary>Voir la correction</summary>
      <p>Commission : 8 000 × 2 % = <b>160 €</b>.</p>
      <p>Brut : 1 820 + 160 = <b>1 980 €</b>.</p>
      <p>Cotisations salariales : 1 980 × 22 % = 435,60 €, <b>retenues sur le salaire d'Hugo</b>.</p>
      <p>Net : 1 980 − 435,60 = <b>1 544,40 €</b>.</p>
    </details>
  </div>

  <div class="cas">
    <h3><span>7</span> Le coût employeur</h3>
    <div class="formule">Coût employeur = brut + cotisations patronales</div>
    <p class="situation">Léa prépare son budget. Combien Hugo coûte-t-il vraiment au magasin en octobre, avec <b>42 %</b> de cotisations patronales ?</p>
    <details class="correction"><summary>Voir la correction</summary>
      <p>Cotisations patronales : 1 980 × 42 % = <b>831,60 €</b>, payées par le magasin.</p>
      <p>Coût employeur : 1 980 + 831,60 = <b>2 811,60 €</b>.</p>
      <p>Hugo touche 1 544,40 € net, mais il coûte 2 811,60 € au magasin.</p>
    </details>
  </div>

  <div class="cas">
    <h3><span>8</span> La marge, le taux de marge et le taux de marque</h3>
    <div class="formule">Marge = PV HT − coût d'achat HT<br>Taux de marge = marge ÷ coût d'achat HT × 100<br>Taux de marque = marge ÷ PV HT × 100</div>
    <p class="situation">Léa référence une nouvelle paire de chaussures de running. Elle l'achète <b>40 € HT</b> et la vend <b>60 € HT</b>. Quels sont sa marge, son taux de marge et son taux de marque ?</p>
    <details class="correction"><summary>Voir la correction</summary>
      <p>Marge : 60 − 40 = <b>20 €</b> par paire.</p>
      <p>Taux de marge : 20 ÷ 40 × 100 = <b>50 %</b> (on divise par le coût d'achat).</p>
      <p>Taux de marque : 20 ÷ 60 × 100 = <b>33,33 %</b> (on divise par le prix de vente).</p>
      <p>Même marge, deux taux différents : tout dépend de ce par quoi on divise.</p>
    </details>
  </div>

  <div class="cas">
    <h3><span>9</span> Le coefficient multiplicateur</h3>
    <div class="formule">Coefficient = prix de vente TTC ÷ coût d'achat HT</div>
    <p class="situation">Avec 20 % de TVA, les chaussures sont affichées <b>72 € TTC</b>. Quel coefficient Léa applique-t-elle à son prix d'achat ?</p>
    <details class="correction"><summary>Voir la correction</summary>
      <p>PV TTC : 60 × 1,2 = 72 €.</p>
      <p>Coefficient : 72 ÷ 40 = <b>1,8</b>.</p>
      <p>Pour fixer le prix d'un autre article, Léa peut multiplier directement son coût d'achat HT par 1,8.</p>
    </details>
  </div>
`;
;

// ===== data/qcm.js =====
// Banques de QCM, une par fiche (clé = id de la fiche).
// Chaque question : [énoncé, [BONNE réponse, fausse, fausse, fausse], explication].
// La bonne réponse est toujours écrite en premier : l'ordre est mélangé à l'affichage.
R.qcm = {

  // ---------- DRCV ----------

  'vente-conseil': [
    ['Dans SONCASE, que signifie le « O » ?', ['Orgueil', 'Offre', 'Opportunité', 'Organisation'], 'Orgueil : le client veut se valoriser, être reconnu.'],
    ['Un client veut « faire une bonne affaire ». Quel mobile SONCASE ?', ['Argent', 'Confort', 'Sécurité', 'Sympathie'], 'Le A de SONCASE : Argent.'],
    ['Un client demande surtout si le produit est fiable et sans risque. Quel mobile ?', ['Sécurité', 'Nouveauté', 'Orgueil', 'Écologie'], 'Sécurité : être rassuré, éviter un risque.'],
    ['Que signifie le « E » de SONCASE ?', ['Écologie', 'Économie', 'Efficacité', 'Estime'], 'Écologie : faire un achat responsable.'],
    ['Quelle est la 2e étape du cycle de vente ?', ['La découverte des besoins', 'L’argumentation', 'La prise de contact', 'La conclusion'], 'Prise de contact, découverte des besoins, argumentation, objections, conclusion.'],
    ['Quelle méthode sert à construire un argument ?', ['CAP', 'REPO', 'SONCASE', 'SMART'], 'CAP : Caractéristique, Avantage, Preuve.'],
    ['« Regardez, l’eau glisse dessus. » Dans CAP, c’est…', ['La preuve', 'La caractéristique', 'L’avantage', 'Une objection'], 'La preuve démontre ce qu’on avance : test, démonstration, avis, label.'],
    ['Selon ton cours, en E5 (DRCV), SONCASE sert surtout à…', ['Analyser la clientèle et justifier ses choix', 'Vendre en direct au client', 'Fixer le prix de vente', 'Recruter un vendeur'], 'En E6 (ADOC), il s’utilise en direct avec le client ; en E5, il sert à analyser.'],
    ['Quelle étape peut s’ajouter après la conclusion ?', ['Le suivi et la fidélisation', 'La prise de contact', 'La découverte des besoins', 'Le traitement des objections'], 'C’est la 6e étape possible du cycle de vente.']
  ],

  'repo': [
    ['Que signifie le « R » de REPO ?', ['Reformuler', 'Répondre', 'Rassurer', 'Relancer'], 'Reformuler, Énoncer, Prouver, Ouvrir.'],
    ['Face à une objection, que fait-on en premier ?', ['On reformule l’objection', 'On baisse le prix', 'On conclut la vente', 'On change de produit'], 'Reformuler montre au client qu’on l’a compris.'],
    ['« Il est garanti 5 ans au lieu de 2. » Quelle étape de REPO ?', ['Énoncer', 'Reformuler', 'Ouvrir', 'Prouver'], 'Énoncer, c’est donner l’argument qui lève le frein.'],
    ['À quoi sert l’étape « Ouvrir » ?', ['Vérifier que le client est convaincu et relancer la vente', 'Présenter un nouveau produit', 'Ouvrir le dossier client', 'Saluer le client'], 'Ex. « Ça vous rassure ? »'],
    ['Laquelle de ces réponses est une vraie preuve ?', ['Un avis client ou une démonstration', 'L’avis personnel du vendeur', 'Une promesse orale', 'Un prix plus bas'], 'Une preuve s’appuie sur un chiffre, une démonstration, un avis, un document.'],
    ['À quoi sert la méthode REPO ?', ['Répondre à une question ou une objection', 'Construire un argument', 'Découvrir les besoins', 'Fixer un prix'], 'Pour construire un argument, on utilise CAP.']
  ],

  'reclamations': [
    ['Quelle est la première étape du traitement d’une réclamation ?', ['Accueillir', 'Proposer une solution', 'S’excuser', 'Clôturer'], 'Accueillir, écouter, reformuler, s’excuser, proposer, corriger, clôturer.'],
    ['Un écart entre le prix en rayon et le prix en caisse est une réclamation…', ['De prix', 'De produit', 'De service', 'De garantie'], 'Les 3 types : produit, prix, service.'],
    ['Pourquoi « corriger la cause » ?', ['Pour que le problème ne se reproduise pas', 'Pour trouver le collègue fautif', 'Pour rembourser le client', 'Pour clôturer plus vite'], 'Ex. retirer le produit périmé, corriger l’étiquette.'],
    ['Un client cite la loi et exige des écrits. Quel profil ?', ['Procédurier', 'Affectif', 'Sincère', 'Opportuniste'], 'Il veut le respect strict des règles.'],
    ['Un client émotif, qui se sent personnellement touché, est…', ['Affectif', 'Procédurier', 'Opportuniste', 'Sincère'], 'Il veut être écouté, compris, rassuré.'],
    ['Comment réagir face à un client opportuniste ?', ['Rester ferme et poli, appliquer les règles du magasin', 'Accepter toutes ses demandes', 'L’ignorer', 'Lui offrir le double'], 'Il exagère pour obtenir le geste commercial maximum.'],
    ['Combien de temps dure la garantie légale de conformité ?', ['2 ans', '6 mois', '1 an', '5 ans'], 'C’est une garantie légale, donc obligatoire.'],
    ['Une garantie commerciale…', ['S’ajoute à la garantie légale', 'Remplace la garantie légale', 'Est obligatoire', 'Ne concerne que les produits de marque'], 'Elle sert à rassurer, se différencier et fidéliser.'],
    ['Lequel est un exemple de garantie commerciale chez Carrefour ?', ['La garantie fraîcheur', 'La garantie de conformité', 'La garantie des vices cachés', 'Le droit de rétractation'], 'Aussi : satisfait ou remboursé sur les MDD, Filière Qualité Carrefour.']
  ],

  'numerique': [
    ['Un « pure player » est une entreprise…', ['Présente uniquement en ligne', 'Présente uniquement en magasin', 'Qui fabrique ses produits', 'Qui vend aux professionnels'], 'Ex. une enseigne qui n’a pas de magasin physique.'],
    ['Le « phygital », c’est…', ['Le mélange du magasin physique et des outils digitaux', 'La vente uniquement sur Internet', 'Le paiement en espèces', 'La publicité à la télévision'], 'Ex. bornes, tablettes vendeurs, écrans en magasin.'],
    ['Le « click and collect », c’est…', ['Commander en ligne et retirer en magasin', 'Être livré à domicile', 'Payer avec son téléphone en caisse', 'Commander en magasin et être livré'], ''],
    ['La désintermédiation, c’est…', ['La suppression des intermédiaires', 'L’arrivée de nouveaux intermédiaires', 'La fusion de deux magasins', 'La délocalisation de la production'], 'Le producteur vend directement au client.'],
    ['La réintermédiation, c’est…', ['Le retour de nouveaux intermédiaires, comme les plateformes', 'La suppression des intermédiaires', 'Le retour au magasin physique', 'La baisse des prix'], ''],
    ['Une marketplace est…', ['Une place de marché en ligne qui regroupe des vendeurs', 'Un magasin physique', 'Un réseau social', 'Un entrepôt logistique'], ''],
    ['Une stratégie omnicanale, c’est…', ['Des canaux connectés pour un parcours client fluide', 'Un seul canal de vente', 'Des canaux qui fonctionnent séparément', 'La vente uniquement en ligne'], ''],
    ['La transformation digitale, c’est…', ['Intégrer le numérique dans toute l’entreprise', 'Créer un site Internet', 'Supprimer les magasins', 'Vendre sur les réseaux sociaux'], '']
  ],

  'experience-achat': [
    ['Laquelle n’est PAS une des 4 tendances de l’expérience d’achat ?', ['La baisse généralisée des prix', 'La personnalisation', 'L’autonomie du client', 'L’IA de plus en plus présente'], 'Les 4 : parcours optimisé, IA, personnalisation, autonomie.'],
    ['Le self-scanning et les bornes illustrent…', ['L’autonomie du client', 'La personnalisation', 'L’IA', 'La baisse des prix'], 'Le client avance seul quand il le veut.'],
    ['Les chatbots et les recommandations automatiques illustrent…', ['L’IA de plus en plus présente et performante', 'L’autonomie du client', 'L’optimisation du parcours', 'La fidélisation'], ''],
    ['Proposer des offres adaptées à chaque client, c’est…', ['La personnalisation', 'L’autonomie', 'L’omnicanal', 'La désintermédiation'], ''],
    ['Réduire les frictions entre le web et le magasin, c’est…', ['Optimiser le parcours d’achat', 'Personnaliser l’offre', 'Rendre le client autonome', 'Utiliser l’IA'], ''],
    ['Quel est l’atout de fidélisation de Nespresso étudié en cours ?', ['Le Club Nespresso', 'Des prix très bas', 'La livraison gratuite', 'La publicité à la télévision'], 'À analyser avec les 4 tendances.']
  ],

  // ---------- Management ----------

  'formation': [
    ['Quel article du Code du travail oblige l’employeur à former ses salariés ?', ['L6321-1', 'L1234-1', 'L3121-27', 'L441-10'], 'Adapter les salariés à leur poste et maintenir leur capacité à occuper un emploi.'],
    ['Dans quel ordre se déroulent les 4 étapes de la formation ?', ['Besoins, modalités, plan, évaluation', 'Plan, besoins, évaluation, modalités', 'Modalités, besoins, plan, évaluation', 'Évaluation, plan, besoins, modalités'], ''],
    ['Matrice des compétences : une compétence « partiellement maîtrisée » demande…', ['Une formation ou un accompagnement ciblé', 'Aucune formation', 'Un licenciement', 'Un changement de poste'], 'Non maîtrisée : formation à prévoir. Maîtrisée : pas de formation prioritaire.'],
    ['Une formation à distance asynchrone, c’est…', ['Se former quand on le souhaite (vidéos, serious game)', 'Tous connectés au même moment', 'Un organisme en présentiel', 'Un formateur salarié de l’entreprise'], 'Synchrone : tous connectés en même temps.'],
    ['L’évaluation « à froid » a lieu…', ['Quelque temps après, pour mesurer l’efficacité réelle', 'À la fin de la formation', 'Avant la formation', 'Pendant la formation'], 'À chaud : à la fin, sur l’organisation, le matériel, les contenus.'],
    ['Que comprend le coût d’une formation interne ?', ['Le salaire du formateur et les frais d’organisation', 'Le transport et l’hébergement des stagiaires', 'Uniquement l’achat des supports', 'Rien, elle est gratuite'], 'Transport, hébergement, repas : coûts d’une formation externe.'],
    ['Qui établit le plan de formation de l’unité commerciale ?', ['Le manager de l’unité commerciale', 'L’organisme de formation', 'L’inspection du travail', 'Chaque vendeur seul'], 'C’est un tableau annuel.'],
    ['Lequel de ces événements crée un besoin de formation ?', ['Le lancement d’un nouveau produit', 'Les congés d’été', 'L’inventaire annuel', 'Un changement d’horaires'], 'Aussi : nouvelle concurrence, nouvelle méthode de vente, nouveaux modes de consommation.'],
    ['Quel est l’avantage d’une formation interne ?', ['Le formateur connaît l’entreprise et le coût est modéré', 'Les formateurs sont des experts pédagogues extérieurs', 'Elle se fait toujours à distance', 'Elle n’a pas besoin d’être évaluée'], '']
  ],

  'evaluer-motivation': [
    ['Lequel est un indicateur social ?', ['L’absentéisme', 'Le chiffre d’affaires', 'Le panier moyen', 'Le taux de marge'], 'Aussi : arrêts maladie, accidents du travail, retards, conflits, turn-over.'],
    ['Quel outil repère les vendeurs motivés et ceux en difficulté ?', ['Le tableau de bord des ventes par vendeur', 'Le bulletin de salaire', 'Le plan de formation', 'Le règlement intérieur'], 'C’est un indicateur de performance.'],
    ['Lequel est un label de bien-être au travail ?', ['Great Place to Work', 'Label Rouge', 'Origine France Garantie', 'AB Agriculture biologique'], 'Aussi : Happywork.'],
    ['À quelle fréquence a lieu l’entretien individuel d’évaluation ?', ['Une fois par an', 'Chaque semaine', 'Chaque mois', 'Tous les 5 ans'], 'Bilan, salaire, futurs objectifs, état de la motivation.'],
    ['Pourquoi mesurer la motivation de l’équipe ?', ['Pour fidéliser et limiter le turn-over', 'Pour augmenter les prix', 'Pour réduire les stocks', 'Pour choisir un fournisseur'], ''],
    ['Quelle est la définition de la motivation ?', ['Une force plus ou moins consciente qui pousse à agir', 'Le salaire versé chaque mois', 'Le nombre d’heures travaillées', 'Une prime de fin d’année'], '']
  ],

  'facteurs-motivation': [
    ['Lequel est un facteur intrinsèque (interne) ?', ['La reconnaissance', 'Le salaire', 'L’ambiance', 'Les avantages en nature'], 'Les intrinsèques sont liés au travail lui-même.'],
    ['Lequel est un facteur extrinsèque (externe) ?', ['La stabilité de l’emploi', 'Le contenu du travail', 'Les promotions', 'Le sentiment de participer au développement de l’unité'], ''],
    ['Pour Herzberg, les facteurs extrinsèques sont…', ['Des facteurs d’hygiène', 'Des facteurs moteurs', 'Des besoins d’accomplissement', 'Des incentives'], 'Les intrinsèques sont les facteurs moteurs.'],
    ['Que se passe-t-il si les facteurs extrinsèques manquent ?', ['Ils démotivent', 'Ils motivent davantage', 'Rien ne change', 'Les ventes augmentent'], 'Ils ne motivent pas vraiment, mais leur absence démotive.'],
    ['Quel est le sommet de la pyramide de Maslow ?', ['L’accomplissement', 'L’estime', 'L’appartenance', 'La sécurité'], 'De bas en haut : physiologiques, sécurité, appartenance, estime, accomplissement.'],
    ['Quelle est la base de la pyramide de Maslow ?', ['Les besoins physiologiques', 'La sécurité', 'L’estime', 'L’appartenance'], 'Au travail : une rémunération suffisante pour vivre.'],
    ['La bonne ambiance entre collègues répond à quel besoin de Maslow ?', ['L’appartenance', 'La sécurité', 'L’estime', 'L’accomplissement'], ''],
    ['Un CDI répond surtout à quel besoin de Maslow ?', ['La sécurité', 'L’estime', 'L’accomplissement', 'L’appartenance'], 'Stabilité de l’emploi = sécurité.']
  ],

  'stimuler-animer': [
    ['Dans un challenge, qui est récompensé ?', ['Tous ceux qui atteignent l’objectif', 'Seulement les meilleurs', 'Un vendeur tiré au sort', 'Le plus ancien'], 'Limite : budget variable, difficile à prévoir.'],
    ['Quel est le risque d’un concours ?', ['Démotiver s’il y a peu de gagnants', 'Un budget impossible à prévoir', 'Trop de gagnants', 'Il est interdit par la loi'], 'Seuls les meilleurs gagnent, selon un règlement.'],
    ['L’intéressement fait partie de la rémunération…', ['Variable collective', 'Fixe', 'Variable individuelle', 'En nature'], 'Avec les primes d’objectifs collectifs.'],
    ['Une commission sur les ventes est une rémunération…', ['Variable individuelle', 'Variable collective', 'Fixe', 'Périphérique'], 'Elle récompense la performance individuelle.'],
    ['Le rôle du fixe dans la rémunération, c’est…', ['Sécuriser et rémunérer les compétences', 'Récompenser la performance collective', 'Fidéliser par l’actionnariat', 'Remplacer les primes'], ''],
    ['La délégation (management participatif), c’est…', ['Confier des responsabilités aux vendeurs', 'Surveiller chaque vendeur', 'Supprimer les réunions', 'Baisser les salaires'], 'Elle motive et favorise la créativité.'],
    ['La communication ascendante va…', ['Des vendeurs vers le manager', 'Du manager vers les vendeurs', 'Du magasin vers les clients', 'Du fournisseur vers le magasin'], 'Descendante : du manager vers les vendeurs.'],
    ['Un séminaire fédérateur correspond à quel levier d’animation ?', ['Les événements', 'La délégation', 'Le bien-être', 'La rémunération'], 'Il renforce l’esprit d’équipe et la cohésion.'],
    ['Une bonne récompense de challenge doit surtout…', ['Avoir de la valeur et faire rêver le vendeur', 'Coûter le moins cher possible', 'Être la même chaque année', 'Être un simple stylo'], 'Ex. voyage, spa, match.']
  ],

  'remuneration': [
    ['Un système de rémunération « sécurisant »…', ['Assure un revenu minimum', 'Pousse à vendre plus', 'Est facile à comprendre', 'Respecte tous les commerciaux'], 'Les 6 qualités : motivant, sécurisant, équitable, adapté, stimulant, simple.'],
    ['Quelle est la limite du fixe ?', ['Il ne favorise pas les meilleurs vendeurs', 'Il est trop compliqué à calculer', 'Il n’est pas obligatoire', 'Il est versé seulement si l’objectif est atteint'], ''],
    ['La commission est calculée…', ['En % sur les ventes, donc sur le chiffre d’affaires', 'Selon l’ancienneté', 'Selon le bénéfice de l’entreprise', 'Une fois par an'], ''],
    ['À partir de combien de salariés la participation est-elle obligatoire ?', ['50', '11', '250', '10'], 'C’est une part du bénéfice net.'],
    ['Quelle est la base mensuelle du temps de travail ?', ['151,67 h', '140 h', '160 h', '169 h'], '35 h × 52 semaines ÷ 12 mois.'],
    ['Quelle majoration pour la 40e heure de la semaine ?', ['25 %', '50 %', '10 %', 'Aucune'], '+25 % de la 36e à la 43e heure.'],
    ['Quelle majoration pour la 45e heure de la semaine ?', ['50 %', '25 %', '75 %', '100 %'], '+50 % à partir de la 44e heure (ou repos compensateur).'],
    ['Un vendeur à 12 € de l’heure travaille 38 h. Quel est son brut de la semaine ?', ['465 €', '456 €', '474 €', '480 €'], '35 × 12 = 420 € ; 3 × 12 × 1,25 = 45 € ; total 465 €.'],
    ['Salaire net =', ['Brut − cotisations salariales', 'Brut + cotisations patronales', 'Brut − cotisations patronales', 'Brut + cotisations salariales'], ''],
    ['Coût employeur =', ['Brut + cotisations patronales', 'Brut − cotisations salariales', 'Net + cotisations salariales', 'Brut seul'], ''],
    ['Les cotisations salariales sont…', ['Retenues sur le salaire du salarié', 'Payées en plus par l’entreprise', 'Versées par l’État', 'Facultatives'], 'Attention à l’erreur du cours : l’entreprise ne fait que les reverser.'],
    ['Un remboursement de frais est…', ['Exonéré de cotisations', 'Soumis aux cotisations et imposable', 'Un avantage en nature', 'Interdit'], 'Les avantages en nature, eux, sont soumis aux cotisations et imposables.'],
    ['À quoi sert l’avance sur commission ?', ['À garantir le SMIC au vendeur payé à la commission', 'À payer les heures sup', 'À verser la participation', 'À rembourser les frais'], 'Avec une régularisation périodique.']
  ],

  // ---------- ADOC ----------

  'adoc-offre': [
    ['Quels sont les 3 savoir-faire de « Élaborer et adapter l’offre » ?', ['Analyser la demande, analyser l’offre existante, construire et adapter l’offre', 'Agencer, réapprovisionner, nettoyer', 'Communiquer, promouvoir, évaluer', 'Recruter, former, motiver'], ''],
    ['La demande de vêtements de sport haut de gamme augmente. Première chose à faire ?', ['Collecter les données de ventes passées', 'Baisser tous les prix', 'Supprimer les autres rayons', 'Lancer une publicité télé'], 'Puis tendances de la mode sportive et enquêtes clients.'],
    ['Analyser l’offre existante sert à repérer…', ['Les points forts, les faiblesses et les pistes d’amélioration', 'Les concurrents à racheter', 'Le salaire des vendeurs', 'Les horaires d’ouverture'], ''],
    ['Un article se vend mal malgré des promotions. Une décision possible ?', ['Le retirer ou le remplacer pour libérer de l’espace', 'Doubler son stock', 'Le mettre au niveau des yeux sans rien changer', 'Augmenter son prix'], 'Exemple du cours.'],
    ['Quel axe consiste à ajuster l’assortiment selon les performances et les retours clients ?', ['L’adaptation de l’offre', 'L’analyse de l’environnement', 'La définition de l’offre', 'Le pilotage de l’offre'], ''],
    ['Optimiser les ventes avec du merchandising et des stratégies de prix, c’est…', ['Le pilotage de l’offre', 'La définition de l’offre', 'L’analyse de la demande', 'L’adaptation de l’offre'], ''],
    ['La profondeur d’un assortiment, c’est…', ['Le nombre de références pour un même besoin', 'Le nombre de familles de produits', 'La taille du magasin', 'Le nombre de fournisseurs'], 'La largeur, c’est le nombre de besoins couverts.'],
    ['Laquelle est une source d’information interne ?', ['La carte de fidélité', 'L’INSEE', 'Un panel', 'La presse professionnelle'], '']
  ],

  'adoc-organiser': [
    ['Combien de savoir-faire compte « Organiser l’espace commercial » ?', ['5', '3', '2', '8'], 'Agencer, disponibilité, espace attractif, préconisations de l’enseigne, réglementation.'],
    ['Garantir la disponibilité de l’offre implique surtout…', ['La gestion des stocks, des réapprovisionnements et des prévisions', 'La décoration de la vitrine', 'Les publications sur Instagram', 'Le recrutement'], ''],
    ['Ajuster l’agencement selon les promotions et les saisons relève de…', ['Maintenir un espace opérationnel et attractif', 'Agencer l’espace pour la première fois', 'Respecter la réglementation', 'Analyser la demande'], ''],
    ['Respecter les préconisations de l’enseigne, c’est…', ['Appliquer ses directives, ses valeurs et ses standards', 'Choisir librement sa déco', 'Fixer ses propres prix sans règle', 'Ignorer le siège'], ''],
    ['Vêtements durables très demandés : quelle réorganisation propose le cours ?', ['Une zone dédiée, bien étiquetée, avec une signalétique sur les qualités éthiques', 'Les ranger en réserve', 'Les mélanger avec les soldes', 'Les placer en fond de magasin sans affichage'], ''],
    ['Une zone froide, c’est…', ['Un endroit peu fréquenté du magasin', 'Le rayon surgelés', 'L’entrée du magasin', 'La zone des caisses'], 'On la réchauffe avec des produits d’appel ou de l’éclairage.'],
    ['À quel niveau de présentation vend-on le plus ?', ['Le niveau des yeux', 'Le niveau du sol', 'Le haut du rayon', 'Derrière le comptoir'], ''],
    ['Une issue de secours encombrée par des cartons, c’est…', ['Un manquement aux règles de sécurité', 'Une bonne façon de stocker', 'Une préconisation de l’enseigne', 'Une animation'], '']
  ],

  'adoc-performances': [
    ['Présenter les produits de façon attractive avec des infos utiles, c’est…', ['Mettre en valeur les produits', 'Optimiser l’implantation', 'Une opération promotionnelle', 'Évaluer l’action'], ''],
    ['Disposer stratégiquement les produits pour la visibilité et la circulation, c’est…', ['Optimiser l’implantation de l’offre', 'Une animation commerciale', 'La communication externe', 'Analyser la demande'], ''],
    ['Une dégustation en magasin est…', ['Une animation commerciale', 'Une opération promotionnelle', 'Une ILV', 'Une communication externe'], 'L’animation crée un événement ; la promotion donne un avantage concret.'],
    ['« Le 2e à moitié prix » est…', ['Une opération promotionnelle', 'Une animation commerciale', 'Une signalétique', 'Un agencement'], ''],
    ['Selon le cours, les opérations promotionnelles servent à…', ['Stimuler les ventes et fidéliser la clientèle', 'Réduire le personnel', 'Remplacer le merchandising', 'Fermer les zones froides'], 'Réductions, offres spéciales, programmes de fidélité.'],
    ['Une tête de gondole est…', ['L’extrémité très visible d’un rayon', 'Le chef de rayon', 'Le fond du magasin', 'La réserve'], ''],
    ['Le CA au m² mesure…', ['La performance de la surface de vente', 'Le panier moyen', 'La fréquentation', 'La marge par produit'], 'CA ÷ surface de vente.']
  ],

  'adoc-communication': [
    ['Affiches, étiquettes, présentoirs : quel type de communication ?', ['Sur le lieu de vente', 'Externe', 'Numérique', 'Interne au personnel'], ''],
    ['Une campagne publicitaire dans la presse locale, c’est…', ['De la communication externe', 'De la PLV', 'De l’ILV', 'Du merchandising'], 'Elle touche un public hors du magasin.'],
    ['À quoi servent les réseaux sociaux selon le cours ?', ['Créer du contenu attrayant et interagir avec les clients', 'Gérer les stocks', 'Calculer les marges', 'Recruter des fournisseurs'], ''],
    ['PLV signifie…', ['Publicité sur le lieu de vente', 'Prix le plus vendu', 'Plan de livraison', 'Promotion limitée en volume'], ''],
    ['ILV signifie…', ['Information sur le lieu de vente', 'Implantation linéaire', 'Indice de livraison', 'Image locale de la vitrine'], ''],
    ['Première étape pour construire une action de communication ?', ['Fixer l’objectif', 'Choisir les couleurs', 'Imprimer les affiches', 'Mesurer les retombées'], 'Puis cible, message, supports, planning et budget, évaluation.'],
    ['Pour envoyer une newsletter commerciale à un particulier, il faut en principe…', ['Son consentement préalable', 'Rien du tout', 'L’accord du fournisseur', 'Une carte de fidélité payante'], 'RGPD et règles de prospection.']
  ],

  'adoc-evaluer': [
    ['Quels sont les 2 savoir-faire de « Évaluer l’action commerciale » ?', ['Analyser l’impact des actions et proposer des axes d’amélioration', 'Agencer et réapprovisionner', 'Communiquer et promouvoir', 'Recruter et former'], ''],
    ['Selon le cours, on analyse les retombées en termes de…', ['Ventes, notoriété et satisfaction client', 'Salaires et horaires', 'Stocks et réserves', 'Loyer et charges'], ''],
    ['Proposer des axes d’amélioration, c’est par exemple ajuster…', ['Les méthodes, les canaux de communication ou les offres promotionnelles', 'Le Code du travail', 'Les prix des concurrents', 'La TVA'], ''],
    ['Taux de transformation =', ['Acheteurs ÷ visiteurs × 100', 'Visiteurs ÷ acheteurs', 'CA ÷ nombre de tickets', 'CA ÷ surface'], ''],
    ['Panier moyen =', ['CA ÷ nombre de tickets', 'CA ÷ nombre de visiteurs', 'Acheteurs ÷ visiteurs', 'Marge ÷ CA'], ''],
    ['200 visiteurs, 50 acheteurs. Taux de transformation ?', ['25 %', '4 %', '50 %', '400 %'], '50 ÷ 200 × 100.'],
    ['Pour juger un résultat, on le compare…', ['À l’objectif et à une période de référence', 'À rien, il parle seul', 'Au salaire du manager', 'Au chiffre d’un autre secteur'], ''],
    ['Une action rapporte 1 200 € de marge en plus et coûte 1 500 €. Elle est…', ['Non rentable (−300 €)', 'Rentable (+1 200 €)', 'Rentable (+2 700 €)', 'Impossible à juger'], 'Marge supplémentaire − coût de l’action.']
  ],

  // ---------- Gestion opérationnelle ----------

  'fixation-prix': [
    ['Le prix imposé par un fournisseur est…', ['Interdit, seul un prix conseillé est permis', 'Autorisé partout', 'Obligatoire pour les MDD', 'Autorisé pendant les soldes'], ''],
    ['Le prix augmente de 10 % et les ventes baissent de 5 %. La demande est…', ['Peu élastique (E = 0,5)', 'Très élastique (E = 2)', 'Unitaire (E = 1)', 'Très élastique (E = 5)'], 'E = 5 ÷ 10 = 0,5 < 1.'],
    ['Une élasticité E = 3 signifie que la demande est…', ['Très élastique', 'Peu élastique', 'Unitaire', 'Nulle'], 'E > 1 : les clients réagissent fort au prix.'],
    ['Prix bas pour vendre de gros volumes : quelle stratégie ?', ['La pénétration', 'L’écrémage', 'L’alignement', 'Le yield management'], 'Ex. Free Mobile.'],
    ['Prix élevé, forte marge, petits volumes : quelle stratégie ?', ['L’écrémage', 'La pénétration', 'L’alignement', 'Le bundling'], 'Ex. Red Bull ; luxe ou avance technologique.'],
    ['Quel exemple illustre le yield management ?', ['La SNCF', 'Free Mobile', 'Red Bull', 'Fnac Darty'], 'Le prix change en temps réel selon la demande.'],
    ['Une réduction pour paiement comptant s’appelle…', ['Un escompte', 'Une ristourne', 'Un rabais', 'Une remise'], ''],
    ['Une réduction selon le volume acheté sur une période s’appelle…', ['Une ristourne', 'Un escompte', 'Un rabais', 'Un prix promo'], ''],
    ['Un rabais est accordé…', ['Pour un produit défectueux ou déclassé', 'Pour un paiement comptant', 'Selon le statut du client', 'Selon le volume sur l’année'], ''],
    ['Taux de marque =', ['Marge ÷ prix de vente HT × 100', 'Marge ÷ coût d’achat HT × 100', 'Prix TTC ÷ coût d’achat HT', 'Coût d’achat ÷ prix de vente'], 'Le taux de marge, lui, se divise par le coût d’achat.'],
    ['Achat 40 € HT, vente 60 € HT. Quel est le taux de marge ?', ['50 %', '33,3 %', '20 %', '150 %'], 'Marge 20 € ÷ 40 € × 100 = 50 %.'],
    ['Un prix d’appel est interdit quand…', ['Le stock est insuffisant', 'Le prix est trop bas', 'C’est un produit alimentaire', 'C’est pendant les soldes'], 'Ex. cité en cours : Lidl.'],
    ['Quelle est une limite du prix d’acceptabilité ?', ['Les réponses sont déclaratives, hors situation d’achat', 'Il est trop cher à calculer', 'Il est interdit par la loi', 'Il ne tient compte que de la marge'], 'Il regarde le CA mais pas la marge.'],
    ['Dans l’exemple du paquet de pâtes, quelle est la part de la TVA ?', ['5,5 %', '20 %', '10 %', '1 %'], 'Taux réduit des produits alimentaires.']
  ],

  'fournisseurs': [
    ['Quelle est la première étape pour sélectionner un fournisseur ?', ['Définir les critères de sélection', 'Négocier', 'Lancer un appel d’offres', 'Signer le contrat'], 'Puis cahier des charges, appel d’offres, examen, négociation, choix, contrat, relation.'],
    ['Quel document décrit précisément le besoin ?', ['Le cahier des charges', 'L’appel d’offres', 'Les CGV', 'Le bon de livraison'], ''],
    ['Fournisseur C : qualité (60 %) notée 5, prix (40 %) noté 2. Sa note pondérée ?', ['3,8', '3,5', '7', '4,2'], '5 × 0,6 + 2 × 0,4 = 3 + 0,8 = 3,8.'],
    ['Comment calcule-t-on une note pondérée ?', ['Σ (note × coefficient)', 'Somme des notes', 'Moyenne des coefficients', 'Note la plus haute × 2'], ''],
    ['Que signifie MDD ?', ['Marque de distributeur', 'Marge de distribution', 'Mise en avant du distributeur', 'Marché de détail'], ''],
    ['Sur les retours, le distributeur veut…', ['La reprise des invendus', 'Une vente définitive', 'Payer plus vite', 'Moins de références'], 'Le fournisseur, lui, veut une vente définitive.'],
    ['Promotions alimentaires (loi Egalim) : quel plafond ?', ['34 % du prix et 25 % du volume', '50 % du prix et 50 % du volume', '20 % du prix et 10 % du volume', 'Aucun plafond'], ''],
    ['Quel mot est interdit dans les promotions alimentaires ?', ['« Gratuit »', '« Offert »', '« Promo »', '« Remise »'], 'On dit « offert ».'],
    ['L’EDI, c’est…', ['L’échange de données informatisé', 'Une étude de marché', 'Un contrat de distribution', 'Un logiciel de caisse'], 'Commandes et factures automatisées, moins d’erreurs et de coûts.'],
    ['L’ECR, c’est…', ['Le bon produit, au bon moment, au bon prix', 'La gestion de la chaîne logistique', 'Un échange de factures', 'Une promotion en magasin'], 'Réponse optimale au consommateur.'],
    ['Le category management consiste à…', ['Regrouper les produits par univers', 'Choisir le fournisseur le moins cher', 'Baisser tous les prix', 'Supprimer les MDD'], 'À partir d’une segmentation (lieu, cible).'],
    ['Délai de paiement selon ton cours :', ['30 jours après réception, ou 45 jours fin de mois', '90 jours dans tous les cas', '7 jours après réception', 'Aucun délai légal'], 'Version du cours ; vérifie celle attendue par ton prof.']
  ],

  'boite-outils': [
    ['Le CA passe de 380 000 € à 408 500 €. Taux d’évolution ?', ['+7,5 %', '+7 %', '+28,5 %', '+6,98 %'], '28 500 ÷ 380 000 = 0,075. On divise par la valeur de départ.'],
    ['Lucas vend 27 000 €, soit 18 % du CA de son magasin. CA du magasin ?', ['150 000 €', '4 860 €', '31 860 €', '48 600 €'], '27 000 ÷ 0,18. Le total est forcément plus grand que la partie.'],
    ['126,60 € TTC avec une TVA de 5,5 %. Prix HT ?', ['120 €', '119,64 €', '133,56 €', '121,10 €'], '126,60 ÷ 1,055. On ne retire pas 5,5 % au TTC.'],
    ['Un client paie 391 € après une remise de 15 %. Prix avant remise ?', ['460 €', '449,65 €', '450 €', '332,35 €'], '391 ÷ 0,85 = 460.'],
    ['Remises successives de 10 % puis 5 % : remise globale ?', ['14,5 %', '15 %', '15,5 %', '5 %'], '0,90 × 0,95 = 0,855 : la 2e remise porte sur un montant déjà réduit.'],
    ['Coût d’achat 32 €, taux de marque voulu 36 %. Prix de vente HT ?', ['50 €', '43,52 €', '44,44 €', '60 €'], '32 ÷ (1 − 0,36) = 32 ÷ 0,64.'],
    ['Coût d’achat 32 €, taux de marge 36 %. Prix de vente HT ?', ['43,52 €', '50 €', '20,48 €', '36 €'], '32 × 1,36.'],
    ['Montre achetée 48 € + 2 € de transport, vendue 75 € HT. Taux de marge ?', ['50 %', '56,25 %', '33,3 %', '25 %'], 'Coût d’achat 50 € (avec le transport), marge 25 €, 25 ÷ 50.'],
    ['Quel est le levier 7 de performance ?', ['Les stocks', 'La fidélité des clients', 'Les créances clients', 'Investir intelligemment'], '1 CA, 2 fidélité, 3 baisse des coûts, 4 ressources, 5 créances, 6 dettes fournisseurs, 7 stocks, 8 investir.'],
    ['Choisir un fournisseur qui accorde un long délai de paiement actionne le levier…', ['6, les dettes fournisseurs', '5, les créances clients', '1, le chiffre d’affaires', '4, les ressources'], 'On paie plus tard : la trésorerie respire.'],
    ['Dans quel ordre rédige-t-on un commentaire de gestion ?', ['Fait, sens, recommandation', 'Sens, fait, conclusion', 'Recommandation, fait, sens', 'Calcul, résultat, fin'], 'Fait chiffré, explication, action avec une condition.'],
    ['Par convention en gestion, une année compte…', ['360 jours', '365 jours', '52 semaines de 7 jours', '300 jours'], 'Et un mois 30 jours.']
  ],

  'approvisionnements': [
    ['Le coût de possession augmente quand on…', ['Commande rarement, en grosses quantités', 'Commande souvent, en petites quantités', 'Baisse le stock de sécurité', 'Négocie le prix'], 'Gros stock moyen = plus d’argent immobilisé.'],
    ['Avec Q = 720, PU = 8 € et un taux de 15 %, le coût de possession vaut…', ['432 €', '864 €', '108 €', '5 760 €'], '(720 ÷ 2) × 8 × 0,15.'],
    ['Wilson : N = √[(C × PU × T) ÷ ?]', ['2 × P', 'P', 'P ÷ 2', '2 × C'], 'P = coût de passation d’une commande.'],
    ['Café : C = 3 600, PU = 5 €, T = 20 %, P = 18 €. Nombre optimal de commandes ?', ['10', '12', '100', '6'], '√(3 600 ÷ 36) = √100.'],
    ['À l’optimum de Wilson…', ['Coût de passation = coût de possession', 'Le coût de passation est nul', 'Le stock de sécurité est nul', 'On commande une fois par mois'], 'C’est l’égalité que résout la formule.'],
    ['Wilson donne N = 10,39. Règle d’examen ?', ['Arrondir à l’entier supérieur : 11', 'Garder 10,39', 'Arrondir à 10', 'Recalculer sans racine'], 'Sauf consigne contraire. En entreprise, on compare 10 et 11.'],
    ['Quelle hypothèse le modèle de Wilson fait-il ?', ['La demande est régulière et connue', 'Les remises par quantité sont prises en compte', 'Le fournisseur livre par lots', 'Le stock est périssable'], 'Ses limites : saisonnalité, remises, lots, place et péremption.'],
    ['20 ventes par jour, délai de livraison 9 jours, sécurité 3 jours. Stock d’alerte ?', ['240', '180', '60', '200'], 'Minimum 180 + sécurité 60.'],
    ['Dans un cadencier, le besoin d’une période =', ['Ventes prévues + stock de sécurité', 'Ventes prévues − stock initial', 'Stock initial + livraison', 'Ventes prévues × délai'], ''],
    ['Le stock final d’une période se calcule avec…', ['Les ventes prévues', 'Le besoin', 'Le stock de sécurité seul', 'La quantité commandée seule'], 'Stock initial + livraison − ventes : la sécurité reste en rayon.'],
    ['Il manque 50 coffrets, le fournisseur livre par lots de 12. On fait livrer…', ['60 coffrets', '48 coffrets', '50 coffrets', '62 coffrets'], '50 ÷ 12 = 4,17 : toujours au lot supérieur, 5 lots.'],
    ['Le fournisseur impose ses dates de livraison : c’est…', ['La gestion calendaire', 'Le point de commande', 'Le modèle de Wilson', 'L’inventaire tournant'], 'Chaque livraison couvre les ventes jusqu’à la suivante.'],
    ['Pourquoi la gestion calendaire coûte-t-elle plus cher en stock ?', ['Chaque livraison doit couvrir plusieurs périodes', 'Les lots sont plus petits', 'Le stock de sécurité disparaît', 'Les ventes baissent'], 'Coffrets : stock final moyen de 26 au lieu de 14.'],
    ['Le coût de passation baisse (commande automatique). On va…', ['Commander plus souvent et stocker moins', 'Commander moins souvent', 'Augmenter le stock moyen', 'Ne rien changer'], 'Logique du flux tendu : de 10 à 20 commandes.']
  ],

  'gestion-stocks': [
    ['Le stock réel est inférieur au stock théorique : c’est…', ['Une démarque', 'Une surmarque', 'Une rupture', 'Une rotation'], 'Vol, casse, péremption, erreur de caisse…'],
    ['Une livraison reçue mais non enregistrée provoque…', ['Une surmarque', 'Une démarque', 'Une démarque connue', 'Rien'], 'Le réel dépasse le théorique.'],
    ['Après un inventaire, quelle quantité fait foi ?', ['Le stock compté', 'Le stock du logiciel', 'La moyenne des deux', 'Le stock de sécurité'], 'Le logiciel est corrigé.'],
    ['Logiciel 46 coffrets, comptage 43, coût d’achat 22 €. Démarque en valeur ?', ['66 €', '946 €', '22 €', '129 €'], '3 × 22.'],
    ['Quelle est la première cause de démarque inconnue ?', ['Le vol', 'La casse notée', 'Les soldes', 'Les retours'], 'La casse notée est une démarque connue.'],
    ['L’inventaire tournant, c’est…', ['Compter quelques références à tour de rôle toute l’année', 'Tout compter en une fois', 'Compter seulement la réserve', 'Compter une fois tous les 5 ans'], 'Pas de fermeture, mais logiciel et rigueur nécessaires.'],
    ['Stock initial 200 à 5 €, entrées 400 à 5,25 € et 200 à 5,50 €. CMP ?', ['5,25 €', '5,30 €', '5,00 €', '5,50 €'], '4 200 ÷ 800 = 5,25 €.'],
    ['Pourquoi (48 + 50 + 51) ÷ 3 n’est-il pas le CMP ?', ['Il ne tient pas compte des quantités achetées à chaque prix', 'Il faut diviser par 2', 'Il faut prendre le dernier prix', 'Il faut ajouter la TVA'], 'Le CMP est pondéré par les quantités.'],
    ['Contrôle d’une fiche de stock :', ['Sorties + stock final = total des entrées', 'Entrées = sorties', 'Stock final = stock initial', 'CMP × 2 = total'], 'Café : 3 255 + 945 = 4 200 €.'],
    ['La loi des 20/80 dit qu’environ…', ['20 % des références font 80 % du CA', '80 % des références font 80 % du CA', '20 % des clients font 20 % du CA', '20 % du stock est perdu'], 'Loi de Pareto.'],
    ['Première étape de la méthode des 20/80 ?', ['Classer les références par CA décroissant', 'Calculer le cumul', 'Supprimer les petites références', 'Calculer le CMP'], 'Puis parts, cumul, repérer les 80 %.'],
    ['Stock début 200, fin 160, 3 600 vendus. Rotation ?', ['20', '18', '11', '22,5'], 'Stock moyen 180, 3 600 ÷ 180.'],
    ['Rotation de 20 sur 360 jours : durée moyenne de stockage ?', ['18 jours', '20 jours', '7 200 jours', '36 jours'], '360 ÷ 20.'],
    ['Le ratio de rotation, on souhaite qu’il…', ['Augmente, sans provoquer de ruptures', 'Baisse', 'Reste à 1', 'Soit égal au stock moyen'], 'Le levier 7 sous la contrainte du levier 2.']
  ],

  // ---------- Anglais ----------

  'vocabulaire-anglais': [
    ['« Turnover » signifie…', ['Chiffre d’affaires', 'Rotation du personnel', 'Bénéfice net', 'Retournement de situation'], 'Attention : staff turnover = rotation du personnel.'],
    ['Comment dit-on « panier moyen » ?', ['Average basket value', 'Middle basket', 'Medium cart price', 'Mean shopping bag'], ''],
    ['« Brand awareness » signifie…', ['Notoriété de marque', 'Image de marque', 'Fidélité à la marque', 'Prix de la marque'], 'Aware (adjectif) + ness = awareness (nom).'],
    ['Comment dit-on « part de marché » ?', ['Market share', 'Market part', 'Sales share', 'Market research'], 'Market research = étude de marché.'],
    ['« Customer retention » signifie…', ['Rétention client (garder ses clients)', 'Acquisition client', 'Réclamation client', 'Attente du client'], ''],
    ['« Supply chain » signifie…', ['Chaîne d’approvisionnement', 'Chaîne de magasins', 'Gestion des ventes', 'Service client'], ''],
    ['Comment dit-on « prendre une décision » ?', ['To make a decision', 'To do a decision', 'To take a decide', 'To have decision'], 'Make, pas do. A decision maker = un décisionnaire.'],
    ['« Retailer » signifie…', ['Détaillant', 'Fournisseur', 'Grossiste', 'Client'], 'Supplier / provider = fournisseur.'],
    ['« Relevant » signifie…', ['Pertinent', 'Relevé', 'Important', 'Relancé'], 'Faux ami : relevant ≠ relevé.'],
    ['« Throughout the year » signifie…', ['Tout au long de l’année', 'À travers l’année', 'Après l’année', 'Avant la fin de l’année'], 'Through = à travers (3D), across = à travers (2D).'],
    ['Comment dit-on « clientèle cible » ?', ['Target audience', 'Target customer service', 'Aimed public', 'Customer goal'], ''],
    ['« Complaint » signifie…', ['Plainte, réclamation', 'Compliment', 'Achat complet', 'Remboursement'], '']
  ],

  'verbes-commerce': [
    ['« To retain customers » signifie…', ['Fidéliser les clients', 'Retenir les clients de force', 'Rembourser les clients', 'Recruter des clients'], ''],
    ['« To browse » signifie…', ['Parcourir (un site, des rayons)', 'Acheter', 'Comparer les prix', 'Réclamer'], ''],
    ['Quelle phrase est correcte ?', ['She doesn’t handle complaints.', 'She doesn’t handles complaints.', 'She don’t handle complaints.', 'She not handle complaints.'], 'Avec doesn’t, le verbe perd son s.'],
    ['Quelle question est correcte ?', ['Does the company promote its products online?', 'Does the company promotes its products online?', 'Do the company promote its products online?', 'The company does promote its products online?'], 'The company = it : Does + base verbale.'],
    ['« The promotion ___ sales. »', ['boosts', 'boost', 'boosting', 'are boost'], 'The promotion = it : -s au present simple.'],
    ['« Sales assistants ___ deal with suppliers. »', ['don’t', 'doesn’t', 'isn’t', 'not'], 'Sujet pluriel : don’t.'],
    ['« To purchase » signifie…', ['Acheter', 'Poursuivre', 'Vendre', 'Promouvoir'], ''],
    ['« The campaign targets young consumers » : « targets » signifie…', ['Cible', 'Vise à vendre', 'Recrute', 'Interroge'], '']
  ],

  'temps-anglais': [
    ['Quel temps avec « at the moment » ?', ['Present progressive', 'Present simple', 'Past simple', 'Present perfect'], 'Action en cours : be + V-ing.'],
    ['Quel temps avec « since 2020 » ?', ['Present perfect', 'Past simple', 'Present simple', 'Present progressive'], 'He hasn’t used the Tube since 2020.'],
    ['Quel temps avec « two years ago » ?', ['Past simple', 'Present perfect', 'Present progressive', 'Present simple'], 'Passé terminé et daté.'],
    ['« Federico usually ___ his scooter to work. »', ['takes', 'is taking', 'took', 'has taken'], 'Usually = habitude → present simple, -s à la 3e personne.'],
    ['« The government ___ the law yet. »', ['hasn’t changed', 'didn’t change', 'doesn’t change', 'isn’t changing'], 'Yet → present perfect.'],
    ['« More people ___ electric scooters at the moment. »', ['are buying', 'buy', 'bought', 'have bought'], ''],
    ['« The UK government ___ a trial in 2020. »', ['launched', 'has launched', 'launches', 'is launching'], 'Date précise du passé → past simple.'],
    ['Comment se forme la question au past simple ?', ['Did + sujet + base verbale', 'Did + sujet + V-ed', 'Have + sujet + participe passé', 'Do + sujet + V-ed'], 'Did Federico enjoy the experience?'],
    ['« Federico has used his scooter ___ three years. »', ['for', 'since', 'ago', 'during'], 'For + durée, since + date.'],
    ['Quelle phrase est au present perfect ?', ['The company has sold more than 10,000 scooters.', 'The company sold 10,000 scooters.', 'The company sells scooters.', 'The company is selling scooters.'], 'Have / has + participe passé.']
  ],

  'verbes-irreguliers': [
    ['Le past simple de « buy » est…', ['bought', 'buyed', 'brought', 'buy'], 'buy, bought, bought.'],
    ['Le participe passé de « write » est…', ['written', 'wrote', 'writed', 'writen'], 'write, wrote, written.'],
    ['Le participe passé de « take » est…', ['taken', 'took', 'taked', 'take'], 'take, took, taken.'],
    ['Quelle question est correcte ?', ['Did he buy a car?', 'Did he bought a car?', 'Does he bought a car?', 'Did he buys a car?'], 'Après did, base verbale.'],
    ['Quelle question est correcte ?', ['Has she written the report?', 'Has she wrote the report?', 'Has she write the report?', 'Did she written the report?'], 'Have / has + participe passé, même dans la question.'],
    ['Le past simple de « stop » s’écrit…', ['stopped', 'stoped', 'stopt', 'stopping'], 'Consonne finale doublée.'],
    ['Le past simple de « try » s’écrit…', ['tried', 'tryed', 'tryd', 'trys'], 'Le y devient ied.'],
    ['« Look forward to » signifie…', ['Avoir hâte de', 'Regarder devant', 'Chercher', 'Admirer'], ''],
    ['« Look for » signifie…', ['Chercher', 'Regarder', 'Ressembler à', 'Mépriser'], 'Look at = regarder.'],
    ['« Look up to someone » signifie…', ['Admirer quelqu’un', 'Mépriser quelqu’un', 'Chercher quelqu’un', 'Ressembler à quelqu’un'], 'Look down on = mépriser.'],
    ['La négation de « The project was successful » est…', ['The project wasn’t successful.', 'The project didn’t be successful.', 'The project didn’t was successful.', 'The project not was successful.'], 'Be ne prend pas did.']
  ],

  'passif': [
    ['Comment se forme le passif ?', ['BE + participe passé', 'HAVE + participe passé', 'BE + V-ing', 'DO + base verbale'], 'Le temps se met sur BE.'],
    ['Le passif de « sells » est…', ['is sold', 'was sold', 'has sold', 'is selling'], ''],
    ['Le passif de « is selling » est…', ['is being sold', 'is sold', 'has been sold', 'was selling'], ''],
    ['Le passif de « has sold » est…', ['has been sold', 'has be sold', 'was sold', 'is sold'], ''],
    ['« We offer free delivery » au passif :', ['Free delivery is offered.', 'Free delivery was offer.', 'Free delivery is offering.', 'Free delivery has offer.'], 'Le COD devient sujet ; présent → is + PP.'],
    ['Quelle phrase est au passif ?', ['The campaign has been approved.', 'The manager has approved the campaign.', 'The company launched a new product.', 'Customers buy these products online.'], ''],
    ['Quand utilise-t-on « by » au passif ?', ['Seulement si préciser qui fait l’action est utile', 'Toujours', 'Jamais', 'Seulement au futur'], ''],
    ['« My order was delivered yesterday » : pourquoi le passif ?', ['On ne sait pas qui a fait l’action', 'C’est une habitude', 'C’est une action en cours', 'Le sujet est pluriel'], ''],
    ['Le pluriel de « that » est…', ['those', 'these', 'thats', 'this'], 'This / these (proche), that / those (éloigné).'],
    ['Le passif de « can sell » est…', ['can be sold', 'can sold', 'can been sold', 'can is sold'], '']
  ]
};

// ---------- CEJM ----------

R.qcm['eco-numerique'] = [
  ['Sur quoi repose l’économie numérique ?', ['L’exploitation des données codées en nombres', 'La vente en magasin uniquement', 'L’industrie lourde', 'Le commerce de gros'], 'Toute information est codée en nombres : on peut la stocker, la traiter et la transmettre en masse.'],
  ['Comment appelle-t-on le stockage et l’analyse d’un énorme volume de données ?', ['Le big data', 'Le m-commerce', 'Le CtoC', 'L’ubérisation'], 'On dit aussi mégadonnées ou données massives.'],
  ['Quels sont les 3 piliers de l’économie numérique ?', ['Technologique, économique, social', 'Juridique, fiscal, social', 'Produit, prix, place', 'Local, national, mondial'], 'Les outils, les acteurs et secteurs, les usages.'],
  ['Un pure player, c’est une entreprise qui…', ['Vend uniquement en ligne', 'Vend uniquement en magasin', 'Fabrique des ordinateurs', 'N’a pas de concurrents'], 'Elle n’a pas de magasin physique.'],
  ['L’apparition des GAFAM relève de quel pilier ?', ['Économique', 'Technologique', 'Social', 'Juridique'], 'Le pilier économique : nouveaux acteurs et nouveaux secteurs.'],
  ['Les réseaux sociaux et la consommation collaborative relèvent de quel pilier ?', ['Social', 'Économique', 'Technologique', 'Financier'], 'Ce sont de nouveaux usages des particuliers.'],
  ['Pourquoi une entreprise qui ne passe pas au numérique risque-t-elle de disparaître ?', ['Ses clients partent vers des concurrents plus innovants', 'L’État l’interdit', 'Ses coûts fixes baissent', 'Ses fournisseurs refusent de la livrer'], 'Les cycles d’innovation s’accélèrent et les clients réclament une bonne expérience.'],
  ['Qu’est-ce que l’ubérisation ?', ['Une plateforme qui met en contact direct clients et prestataires et bouscule un secteur classique', 'La vente de voitures en ligne', 'La fermeture des magasins le dimanche', 'Un impôt sur le numérique'], 'Le mot vient d’Uber, face aux taxis.'],
  ['Quelles sont les 2 nouvelles concurrences des entreprises traditionnelles ?', ['Les pure players et les consommateurs eux-mêmes', 'Les banques et les assurances', 'L’État et les syndicats', 'Les fournisseurs et les transporteurs'], 'Les particuliers vendent ou louent aussi via des plateformes.']
];
R.qcm['echanges-numeriques'] = [
  ['Un particulier vend son vélo à un autre particulier sur Leboncoin. C’est du…', ['CtoC', 'BtoC', 'BtoB', 'BtoG'], 'Consumer to Consumer : entre particuliers.'],
  ['Valeo vend des pièces à un constructeur automobile. C’est du…', ['BtoB', 'BtoC', 'CtoC', 'BtoG'], 'Business to Business : entre entreprises.'],
  ['Que signifie BtoG ?', ['Business to Government', 'Business to Group', 'Buy to Give', 'Commerce to gouvernement'], 'Une entreprise vend à une administration, par exemple après un appel d’offres.'],
  ['Qu’est-ce que le m-commerce ?', ['Les achats en ligne faits sur smartphone', 'Le commerce de marchandises lourdes', 'Le commerce en magasin', 'Le commerce entre mairies'], 'm comme mobile.'],
  ['Laquelle de ces relations est non marchande ?', ['Regarder une vidéo gratuite sur YouTube', 'Acheter des baskets sur Amazon', 'Vendre un vélo sur Leboncoin', 'Répondre à un appel d’offres'], 'Pas de prix : c’est un accès à l’information.'],
  ['Comment se rémunère un site qui accueille une place de marché ?', ['Par une commission sur chaque vente', 'En achetant le stock des vendeurs', 'Par une subvention publique', 'Il ne gagne rien'], 'Il prélève un pourcentage sur chaque vente des vendeurs extérieurs.'],
  ['Quel est l’avantage d’une place de marché pour un petit commerçant ?', ['Profiter du trafic d’un grand site', 'Ne payer aucune commission', 'Garder seul la relation client', 'Supprimer toute concurrence'], 'Il trouve des clients grâce à la fréquentation du site.'],
  ['Selon ton cours, quelle part des consommateurs achète plutôt sur une marketplace que sur le site d’une marque ?', ['61 %', '16 %', '40 %', '90 %'], '61 % en 2025, d’après le cours.'],
  ['La désintermédiation, c’est…', ['Supprimer des intermédiaires entre producteur et client', 'Ajouter des grossistes', 'Fermer un site internet', 'Augmenter les prix'], 'La plateforme met directement en contact le producteur et le client final.'],
  ['Pourquoi parle-t-on ensuite de réintermédiation ?', ['La plateforme devient elle-même un nouvel intermédiaire incontournable', 'Les grossistes reviennent', 'Les clients retournent en magasin', 'L’État reprend le contrôle'], 'Amazon, Uber ou Google sont devenus les nouveaux intermédiaires.']
];
R.qcm['plateformes'] = [
  ['Spotify et YouTube sont des plateformes…', ['d’audience et de contenus', 'de financement', 'de travail', 'd’échange direct'], 'Elles diffusent des contenus à un large public.'],
  ['Ulule et KissKissBankBank sont des plateformes…', ['de financement', 'de travail', 'd’audience', 'd’échange direct'], 'Financement participatif.'],
  ['L’ENT de ton lycée est une plateforme…', ['de travail', 'de financement', 'd’audience', 'de place de marché'], 'Un outil pour travailler ensemble.'],
  ['Une plateforme « multiface », c’est une plateforme qui…', ['Met en relation plusieurs catégories d’utilisateurs', 'A plusieurs sites internet', 'Vend plusieurs produits', 'Appartient à plusieurs entreprises'], 'Ex. YouTube : spectateurs, créateurs, annonceurs.'],
  ['Combien de faces a YouTube selon ton cours ?', ['3', '2', '1', '4'], 'Ceux qui cherchent du contenu, ceux qui en publient, les annonceurs.'],
  ['Sur Airbnb, quelle face est la plus grande ?', ['La demande (les voyageurs)', 'L’offre (les hôtes)', 'Les annonceurs', 'Les deux sont égales'], 'Très peu d’utilisateurs sont à la fois hôtes et voyageurs.'],
  ['Qu’est-ce qu’un effet de réseau ?', ['La satisfaction augmente avec le nombre d’utilisateurs', 'Une panne d’internet', 'Une hausse des prix', 'La baisse du nombre de clients'], 'On parle aussi d’externalité de réseau.'],
  ['Comment les avis clients améliorent-ils le marché ?', ['Ils réduisent l’asymétrie d’information', 'Ils augmentent les prix', 'Ils suppriment la concurrence', 'Ils remplacent les vendeurs'], 'Le futur client dispose de plus d’informations.'],
  ['Pourquoi le coût moyen d’une plateforme baisse-t-il quand elle vend plus ?', ['Ses coûts sont surtout fixes', 'Ses coûts variables sont très élevés', 'L’État paie ses salariés', 'Elle augmente ses prix'], 'Une vente de plus ne coûte presque rien : ce sont des rendements croissants.'],
  ['Effets de réseau et rendements croissants peuvent mener à…', ['Un monopole numérique', 'Une concurrence parfaite', 'La disparition de la plateforme', 'Une baisse du trafic'], 'Ex. l’écosystème Google.']
];
;

// ===== data/entrainement.js =====
// Contenus d'entraînement par fiche (clé = id de la fiche).
// R.essentiel : les 3 choses à retenir (encadré en haut de la fiche et page « L'essentiel en 1 minute »).
// R.trous : [phrase avec ___, bonne réponse, [3 mauvaises réponses]].
// Les cartes mémo et les listes à remettre dans l'ordre sont tirées directement du contenu des fiches.

R.essentiel = {
  'vente-conseil': [
    'Cycle de vente : prise de contact, découverte des besoins, argumentation, objections, conclusion (+ suivi).',
    'SONCASE = Sécurité, Orgueil, Nouveauté, Confort, Argent, Sympathie, Écologie : les mobiles d’achat.',
    'CAP pour argumenter : Caractéristique → Avantage pour le client → Preuve.'
  ],
  'repo': [
    'REPO répond à une objection : Reformuler, Énoncer, Prouver, Ouvrir.',
    'On commence toujours par reformuler, pour montrer qu’on a compris.',
    'On finit en vérifiant que le client est convaincu, puis on relance la vente.'
  ],
  'reclamations': [
    '7 étapes : accueillir, écouter, reformuler, s’excuser, proposer une solution, corriger la cause, clôturer.',
    '4 profils : affectif, sincère, procédurier, opportuniste (rester ferme et poli).',
    'La garantie commerciale s’ajoute à la garantie légale (conformité 2 ans), jamais à la place.'
  ],
  'numerique': [
    'Pure player = uniquement en ligne ; phygital = magasin physique + outils digitaux.',
    'Omnicanal = canaux connectés pour un parcours fluide (ex. click and collect).',
    'Désintermédiation = moins d’intermédiaires ; réintermédiation = arrivée des plateformes.'
  ],
  'experience-achat': [
    '4 tendances : parcours optimisé, IA, personnalisation, autonomie du client.',
    'Autonomie : self-scanning, bornes, click and collect.',
    'Exemple à connaître : le Club Nespresso pour fidéliser.'
  ],
  'formation': [
    'Former ses salariés est une obligation de l’employeur (art. L6321-1).',
    '4 étapes : besoins (matrice des compétences), modalités, plan annuel, évaluation.',
    'On évalue à chaud (fin de formation) puis à froid (efficacité réelle au poste).'
  ],
  'evaluer-motivation': [
    'Motivation = force qui pousse à agir, donc à s’impliquer dans son travail.',
    'Indicateurs de performance (tableau de bord) et sociaux (absentéisme, retards, turn-over…).',
    'Aussi : enquêtes de satisfaction, labels (Great Place to Work) et entretien annuel.'
  ],
  'facteurs-motivation': [
    'Intrinsèques (contenu, reconnaissance) motivent ; extrinsèques (salaire, ambiance) évitent la démotivation.',
    'Herzberg : facteurs d’hygiène = extrinsèques, facteurs moteurs = intrinsèques.',
    'Maslow, de bas en haut : physiologiques, sécurité, appartenance, estime, accomplissement.'
  ],
  'stimuler-animer': [
    'Stimuler : fixe, variable individuelle (commissions), variable collective (intéressement).',
    'Challenge : tous ceux qui atteignent l’objectif gagnent. Concours : seuls les meilleurs.',
    'Animer : esprit du manager, bien-être, communication, réunions, événements, délégation.'
  ],
  'remuneration': [
    'Brut − cotisations salariales = net ; brut + cotisations patronales = coût employeur.',
    '35 h/semaine = 151,67 h/mois ; heures sup +25 % (36e à 43e), +50 % dès la 44e.',
    'Un bon système est motivant, sécurisant, équitable, adapté, stimulant et simple.'
  ],
  'adoc-offre': [
    '3 savoir-faire : analyser la demande, analyser l’offre existante, construire et adapter l’offre.',
    'Analyser la demande : ventes passées, tendances, enquêtes clients.',
    '4 axes : environnement, définition, adaptation, pilotage de l’offre.'
  ],
  'adoc-organiser': [
    '5 savoir-faire : agencer, garantir la disponibilité, maintenir un espace attractif, enseigne, réglementation.',
    'L’agencement optimise la visibilité, la circulation des clients et la mise en valeur des produits.',
    'Sans stock en rayon, pas de vente : la disponibilité passe par les stocks, les réassorts et les prévisions.'
  ],
  'adoc-performances': [
    'Mettre en valeur, optimiser l’implantation, animer, promouvoir.',
    'Animation = un événement et une ambiance ; promotion = un avantage concret pour le client.',
    'Toujours dans le respect de l’enseigne, de la réglementation, de l’hygiène et de la sécurité.'
  ],
  'adoc-communication': [
    'Trois terrains : le lieu de vente, l’externe, le numérique.',
    'Message clair et percutant, bons supports, bons canaux, au service d’un objectif.',
    'Démarche : objectif, cible, message, supports, planning et budget, évaluation.'
  ],
  'adoc-evaluer': [
    'Analyser l’impact (ventes, notoriété, satisfaction), puis proposer des améliorations.',
    'Taux de transformation = acheteurs ÷ visiteurs ; panier moyen = CA ÷ tickets.',
    'Comparer à l’objectif et à une période de référence, puis fait, sens, recommandation.'
  ],
  'fixation-prix': [
    'Prix public = coût d’achat + transport + démarque + marge + taxes.',
    'Élasticité E = % var. demande ÷ % var. prix ; E > 1 = très élastique.',
    'Taux de marge : on divise par le coût d’achat. Taux de marque : par le prix de vente.'
  ],
  'fournisseurs': [
    'Sélection en 8 étapes, des critères jusqu’au début de la relation.',
    'Scoring : note pondérée = Σ (note × coefficient), la plus haute gagne.',
    'Interdits : revente à perte, prix imposés, refus de vente à un particulier.'
  ],
  'boite-outils': [
    'Évolution = (arrivée − départ) ÷ départ ; HT = TTC ÷ (1 + TVA) ; brut = net ÷ (1 − remise).',
    'Taux de marque → PV = coût ÷ (1 − taux). Taux de marge → PV = coût × (1 + taux).',
    'Après chaque calcul : fait, sens, recommandation, et le levier de performance concerné.'
  ],
  'approvisionnements': [
    'Coût total = possession (Q ÷ 2 × PU × T) + passation (N × P), minimal quand les deux sont égaux.',
    'Wilson : N = √[(C × PU × T) ÷ 2P], Q = C ÷ N, seulement si la demande est régulière.',
    'Demande irrégulière : cadencier. Besoin = ventes + sécurité, livraison au lot supérieur, stock final = initial + livraison − ventes.'
  ],
  'gestion-stocks': [
    'Seul l’inventaire dit la vérité : réel < théorique = démarque, réel > théorique = surmarque.',
    'CMP = valeur (stock initial + entrées) ÷ quantité ; contrôle : sorties + stock final = entrées.',
    'Rotation = ventes ÷ stock moyen (à augmenter) ; durée = jours ÷ rotation ; 20 % des références font 80 % du CA.'
  ],
  'vocabulaire-anglais': [
    'turnover = chiffre d’affaires ; staff turnover = rotation du personnel ; market share = part de marché.',
    'Clients : customer journey (parcours), loyalty (fidélité), retention (rétention), expectations (attentes).',
    'Pièges : to MAKE a decision ; adjectif + ness = nom (awareness) ; relevant = pertinent.'
  ],
  'verbes-commerce': [
    'handle (traiter), deal with (s’occuper de), promote, target (cibler), boost (stimuler), retain (fidéliser).',
    'He / she / it, the company, the store : verbe + s (The store stocks…).',
    'Avec does / doesn’t, le verbe perd son s : Does she handle? She doesn’t handle.'
  ],
  'temps-anglais': [
    'Present simple = habitude (usually) ; present progressive = en cours (now, at the moment).',
    'Past simple = passé terminé et daté (yesterday, last, ago) : didn’t / Did + base verbale.',
    'Present perfect = have / has + participe passé, avec already, yet, for (durée), since (date).'
  ],
  'verbes-irreguliers': [
    'buy-bought-bought, make-made-made, sell-sold-sold, take-took-taken, write-wrote-written, become-became-become, be-was/were-been.',
    'Après did : base verbale (Did he buy). Après have / has : participe passé (Has he bought).',
    'Orthographe : stopped, tried, studies / studied. LOOK : at (regarder), for (chercher), forward to (avoir hâte).'
  ],
  'passif': [
    'Passif = BE + participe passé ; le temps se met sur BE (is sold, was sold, has been sold, will be sold).',
    'Le COD de l’actif devient le sujet ; « by » seulement si c’est utile.',
    'On l’utilise quand l’auteur est inconnu, sans importance, évident, ou en langage pro (Free delivery is offered).'
  ]
};

R.trous = {
  'vente-conseil': [
    ['Dans SONCASE, le « C » signifie ___.', 'Confort', ['Conseil', 'Crédit', 'Commerce']],
    ['La méthode ___ sert à construire un argument.', 'CAP', ['REPO', 'SONCASE', 'SMART']],
    ['La 2e étape du cycle de vente est la ___.', 'découverte des besoins', ['prise de contact', 'conclusion', 'argumentation']],
    ['Dans CAP, le « P » signifie ___.', 'Preuve', ['Prix', 'Produit', 'Promesse']]
  ],
  'repo': [
    ['Face à une objection, on commence par ___ ce que dit le client.', 'reformuler', ['contredire', 'ignorer', 'chiffrer']],
    ['L’étape « ___ » vérifie que le client est convaincu.', 'Ouvrir', ['Prouver', 'Énoncer', 'Reformuler']],
    ['Un avis client ou une démonstration servent à ___.', 'prouver', ['reformuler', 'ouvrir', 'conclure']],
    ['REPO sert à répondre à une question ou à une ___.', 'objection', ['commande', 'facture', 'livraison']]
  ],
  'reclamations': [
    ['Un client qui cite la loi et exige des écrits est ___.', 'procédurier', ['affectif', 'sincère', 'opportuniste']],
    ['La garantie légale de conformité dure ___.', '2 ans', ['6 mois', '1 an', '5 ans']],
    ['La première étape d’une réclamation est d’___ le client.', 'accueillir', ['rembourser', 'ignorer', 'facturer']],
    ['Après avoir proposé une solution, on ___ la cause du problème.', 'corrige', ['cache', 'ignore', 'facture']]
  ],
  'numerique': [
    ['Une entreprise présente uniquement en ligne est un ___.', 'pure player', ['magasin phygital', 'grossiste', 'franchisé']],
    ['Commander en ligne et retirer en magasin, c’est le ___.', 'click and collect', ['dropshipping', 'e-mailing', 'self-scanning']],
    ['La suppression des intermédiaires s’appelle la ___.', 'désintermédiation', ['réintermédiation', 'plateformisation', 'digitalisation']],
    ['Des canaux connectés pour un parcours fluide : c’est une stratégie ___.', 'omnicanale', ['monocanale', 'verticale', 'low cost']]
  ],
  'experience-achat': [
    ['Le self-scanning illustre l’___ du client.', 'autonomie', ['fidélisation', 'insatisfaction', 'segmentation']],
    ['Des offres adaptées à chaque client : c’est la ___.', 'personnalisation', ['standardisation', 'massification', 'désintermédiation']],
    ['Nespresso fidélise ses clients grâce au ___.', 'Club Nespresso', ['prix cassés', 'catalogue papier', 'magasin d’usine']],
    ['Les chatbots illustrent la place croissante de l’___.', 'IA', ['autonomie', 'omnicanal', 'écologie']]
  ],
  'formation': [
    ['Former les salariés est une obligation de l’___.', 'employeur', ['salarié', 'État', 'client']],
    ['L’évaluation à ___ mesure l’efficacité réelle au poste.', 'froid', ['chaud', 'mi-parcours', 'l’embauche']],
    ['Une formation ___ permet de se former quand on le souhaite.', 'asynchrone', ['synchrone', 'interne', 'présentielle']],
    ['La matrice des ___ sert à hiérarchiser les besoins de formation.', 'compétences', ['salaires', 'ventes', 'horaires']]
  ],
  'evaluer-motivation': [
    ['L’absentéisme est un indicateur ___.', 'social', ['de performance', 'financier', 'commercial']],
    ['L’entretien individuel d’évaluation a lieu une fois par ___.', 'an', ['mois', 'semaine', 'trimestre']],
    ['Great Place to Work est un ___ de bien-être au travail.', 'label', ['contrat', 'logiciel', 'syndicat']],
    ['Mesurer la motivation aide à limiter le ___.', 'turn-over', ['chiffre d’affaires', 'panier moyen', 'stock']]
  ],
  'facteurs-motivation': [
    ['Pour Herzberg, le salaire est un facteur d’___.', 'hygiène', ['motivation', 'accomplissement', 'estime']],
    ['Le sommet de la pyramide de Maslow est l’___.', 'accomplissement', ['estime', 'appartenance', 'argent']],
    ['La reconnaissance est un facteur ___.', 'intrinsèque', ['extrinsèque', 'financier', 'collectif']],
    ['La bonne ambiance entre collègues répond au besoin d’___.', 'appartenance', ['accomplissement', 'estime', 'sécurité']]
  ],
  'stimuler-animer': [
    ['Dans un ___, tous ceux qui atteignent l’objectif gagnent.', 'challenge', ['concours', 'tirage au sort', 'séminaire']],
    ['L’intéressement est une rémunération variable ___.', 'collective', ['individuelle', 'fixe', 'en nature']],
    ['La communication ___ va des vendeurs vers le manager.', 'ascendante', ['descendante', 'latérale', 'externe']],
    ['Confier des responsabilités aux vendeurs, c’est la ___.', 'délégation', ['sanction', 'surveillance', 'mutation']]
  ],
  'remuneration': [
    ['Salaire net = brut − cotisations ___.', 'salariales', ['patronales', 'fiscales', 'commerciales']],
    ['La base mensuelle du temps de travail est de ___ heures.', '151,67', ['140', '160', '169']],
    ['La 44e heure de la semaine est majorée de ___.', '50 %', ['25 %', '10 %', '100 %']],
    ['La participation est obligatoire à partir de ___ salariés.', '50', ['11', '250', '20']]
  ],
  'adoc-offre': [
    ['Analyser l’offre ___ permet de repérer ses points forts et ses faiblesses.', 'existante', ['future', 'concurrente', 'promotionnelle']],
    ['Ajuster l’assortiment selon les performances et les retours clients : c’est l’___ de l’offre.', 'adaptation', ['analyse', 'évaluation', 'communication']],
    ['La ___ de l’assortiment est le nombre de références pour un même besoin.', 'profondeur', ['largeur', 'longueur', 'hauteur']]
  ],
  'adoc-organiser': [
    ['Garantir la ___ de l’offre, c’est avoir les produits en stock et en rayon.', 'disponibilité', ['visibilité', 'rentabilité', 'qualité']],
    ['Un endroit peu fréquenté du magasin est une zone ___.', 'froide', ['chaude', 'morte', 'neutre']],
    ['On applique les directives et standards de l’___.', 'enseigne', ['INSEE', 'fournisseur', 'client']]
  ],
  'adoc-performances': [
    ['Une démonstration en magasin est une ___ commerciale.', 'animation', ['promotion', 'implantation', 'évaluation']],
    ['Les opérations promotionnelles servent à stimuler les ventes et à ___ la clientèle.', 'fidéliser', ['recruter', 'compter', 'former']],
    ['L’extrémité très visible d’un rayon s’appelle la tête de ___.', 'gondole', ['rayon', 'linéaire', 'caisse']]
  ],
  'adoc-communication': [
    ['Les affiches et présentoirs en magasin relèvent de la communication sur le ___.', 'lieu de vente', ['web', 'terrain externe', 'personnel']],
    ['PLV signifie publicité sur le lieu de ___.', 'vente', ['vie', 'livraison', 'valeur']],
    ['Une action de communication commence par fixer l’___.', 'objectif', ['affiche', 'budget', 'évaluation']]
  ],
  'adoc-evaluer': [
    ['On analyse l’impact en termes de ventes, de notoriété et de ___ client.', 'satisfaction', ['fidélité', 'fréquentation', 'réclamation']],
    ['Taux de transformation = acheteurs ÷ ___ × 100.', 'visiteurs', ['tickets', 'vendeurs', 'produits']],
    ['Panier moyen = CA ÷ nombre de ___.', 'tickets', ['visiteurs', 'vendeurs', 'jours']]
  ],
  'fixation-prix': [
    ['Le taux de marque se calcule en divisant la marge par le ___.', 'prix de vente HT', ['coût d’achat HT', 'prix TTC', 'chiffre d’affaires']],
    ['Une élasticité supérieure à 1 indique une demande ___.', 'très élastique', ['peu élastique', 'stable', 'nulle']],
    ['Prix bas pour vendre de gros volumes : stratégie de ___.', 'pénétration', ['écrémage', 'alignement', 'prestige']],
    ['Une réduction pour paiement comptant est un ___.', 'escompte', ['rabais', 'ristourne', 'remise']]
  ],
  'fournisseurs': [
    ['Le ___ décrit précisément le besoin du distributeur.', 'cahier des charges', ['appel d’offres', 'bon de commande', 'contrat']],
    ['Note pondérée = somme des (notes × ___).', 'coefficients', ['prix', 'quantités', 'délais']],
    ['Dans les promotions alimentaires, on dit « offert » et pas « ___ ».', 'gratuit', ['remise', 'promo', 'réduit']],
    ['L’___ automatise l’échange des commandes et des factures.', 'EDI', ['ECR', 'SCM', 'SRM']]
  ],
  'boite-outils': [
    ['Pour passer du TTC au HT, on ___ par (1 + taux de TVA).', 'divise', ['multiplie', 'soustrait', 'ajoute']],
    ['Avec un taux de marque, PV HT = coût d’achat ÷ (1 ___ taux).', '−', ['+', '×', '÷']],
    ['Deux remises successives de 10 % et 5 % font une remise globale de ___.', '14,5 %', ['15 %', '15,5 %', '5 %']],
    ['Un commentaire de gestion suit trois temps : fait, sens, ___.', 'recommandation', ['conclusion', 'calcul', 'hypothèse']],
    ['Le levier 6 de performance, ce sont les ___.', 'dettes fournisseurs', ['créances clients', 'stocks', 'investissements']]
  ],
  'approvisionnements': [
    ['Le coût de ___ augmente quand on commande souvent.', 'passation', ['possession', 'stockage', 'achat']],
    ['Stock d’alerte = stock minimum + stock de ___.', 'sécurité', ['réserve', 'rotation', 'commande']],
    ['Dans la formule de Wilson, le dénominateur est 2 × ___.', 'P', ['C', 'PU', 'T']],
    ['Dans un cadencier, on arrondit toujours au lot ___.', 'supérieur', ['inférieur', 'le plus proche', 'précédent']],
    ['Quand le fournisseur impose ses dates, on parle de gestion ___.', 'calendaire', ['à point de commande', 'tournante', 'en flux tendu']]
  ],
  'gestion-stocks': [
    ['Un stock réel supérieur au stock théorique est une ___.', 'surmarque', ['démarque', 'rupture', 'rotation']],
    ['Le CMP est une moyenne ___ par les quantités.', 'pondérée', ['simple', 'mobile', 'arrondie']],
    ['Ratio de rotation = quantité vendue ÷ ___.', 'stock moyen', ['stock final', 'stock initial', 'CA']],
    ['Compter quelques références à tour de rôle toute l’année : inventaire ___.', 'tournant', ['complet', 'annuel', 'théorique']],
    ['Environ 20 % des références réalisent ___ du chiffre d’affaires.', '80 %', ['20 %', '50 %', '100 %']]
  ],
  'vocabulaire-anglais': [
    ['« Part de marché » se dit market ___.', 'share', ['part', 'research', 'target']],
    ['« Notoriété de marque » se dit brand ___.', 'awareness', ['image', 'loyalty', 'value']],
    ['« Prendre une décision » se dit to ___ a decision.', 'make', ['do', 'take', 'have']],
    ['« Panier moyen » se dit average ___ value.', 'basket', ['cart', 'bag', 'price']],
    ['« Chaîne d’approvisionnement » se dit supply ___.', 'chain', ['line', 'channel', 'road']]
  ],
  'verbes-commerce': [
    ['She ___ customer complaints. (handle)', 'handles', ['handle', 'handling', 'is handle']],
    ['___ the store stock a wide range of products?', 'Does', ['Do', 'Is', 'Has']],
    ['The company doesn’t ___ its products on TV.', 'promote', ['promotes', 'promoting', 'promoted']],
    ['Loyalty cards help retailers ___ customers (fidéliser).', 'retain', ['remain', 'return', 'refund']]
  ],
  'temps-anglais': [
    ['He hasn’t used the Tube ___ 2020.', 'since', ['for', 'ago', 'during']],
    ['Many cities introduced rental scooters two years ___.', 'ago', ['since', 'for', 'yet']],
    ['I am ___ right now. (work)', 'working', ['work', 'worked', 'works']],
    ['___ Federico enjoy the experience?', 'Did', ['Does', 'Has', 'Is']],
    ['The government hasn’t changed the law ___.', 'yet', ['already', 'ago', 'since']]
  ],
  'verbes-irreguliers': [
    ['Federico ___ a new scooter last year. (buy)', 'bought', ['buyed', 'buy', 'brought']],
    ['She has ___ the report. (write)', 'written', ['wrote', 'write', 'writed']],
    ['Did the company ___ a profit?', 'make', ['made', 'makes', 'making']],
    ['I’m looking ___ to meeting you (avoir hâte).', 'forward', ['for', 'at', 'up']]
  ],
  'passif': [
    ['These products ___ sold online.', 'are', ['is', 'have', 'do']],
    ['A new product ___ launched by the company last year.', 'was', ['is', 'has', 'were']],
    ['The campaign has ___ approved.', 'been', ['be', 'being', 'was']],
    ['Products are sold online ___ the company.', 'by', ['from', 'with', 'of']]
  ]
};

// R.chasse : [affirmation vraie, la même rendue fausse]. La chasse à l'erreur en truque quelques-unes.
R.chasse = {
  'vente-conseil': [
    ['Dans SONCASE, le « O » signifie Orgueil.', 'Dans SONCASE, le « O » signifie Offre.'],
    ['Le cycle de vente commence par la prise de contact.', 'Le cycle de vente commence par l’argumentation.'],
    ['CAP signifie Caractéristique, Avantage, Preuve.', 'CAP signifie Client, Argument, Prix.'],
    ['La découverte des besoins se fait avec des questions ouvertes.', 'La découverte des besoins se fait surtout avec des questions fermées.']
  ],
  'repo': [
    ['REPO commence par reformuler l’objection.', 'REPO commence par baisser le prix.'],
    ['« Ouvrir » sert à vérifier que le client est convaincu.', '« Ouvrir » sert à présenter un autre produit.'],
    ['Une démonstration peut servir de preuve.', 'L’avis personnel du vendeur suffit comme preuve.']
  ],
  'reclamations': [
    ['La garantie légale de conformité dure 2 ans.', 'La garantie légale de conformité dure 6 mois.'],
    ['Face à un client opportuniste, on reste ferme et poli.', 'Face à un client opportuniste, on accepte toutes ses demandes.'],
    ['Une garantie commerciale s’ajoute à la garantie légale.', 'Une garantie commerciale remplace la garantie légale.'],
    ['On s’excuse pour la gêne sans accuser un collègue.', 'On s’excuse en expliquant que c’est la faute d’un collègue.']
  ],
  'numerique': [
    ['Un pure player vend uniquement en ligne.', 'Un pure player vend uniquement en magasin.'],
    ['Le click and collect : commande en ligne, retrait en magasin.', 'Le click and collect : commande en magasin, livraison à domicile.'],
    ['La désintermédiation supprime des intermédiaires.', 'La désintermédiation ajoute de nouveaux intermédiaires.']
  ],
  'experience-achat': [
    ['Le self-scanning illustre l’autonomie du client.', 'Le self-scanning illustre la baisse des prix.'],
    ['Le Club Nespresso est un outil de fidélisation.', 'Le Club Nespresso est une stratégie de prix bas.'],
    ['Les chatbots illustrent la place croissante de l’IA.', 'Les chatbots illustrent le recul du numérique.']
  ],
  'formation': [
    ['Former ses salariés est une obligation de l’employeur.', 'Former ses salariés est facultatif pour l’employeur.'],
    ['L’évaluation à froid a lieu quelque temps après la formation.', 'L’évaluation à froid a lieu à la toute fin de la formation.'],
    ['Une formation asynchrone se suit quand on le souhaite.', 'Une formation asynchrone impose que tous soient connectés en même temps.'],
    ['Le plan de formation est établi par le manager de l’unité.', 'Le plan de formation est établi par l’inspection du travail.']
  ],
  'evaluer-motivation': [
    ['L’absentéisme est un indicateur social.', 'L’absentéisme est un indicateur de performance commerciale.'],
    ['L’entretien individuel d’évaluation a lieu une fois par an.', 'L’entretien individuel d’évaluation a lieu chaque semaine.'],
    ['Great Place to Work est un label de bien-être au travail.', 'Great Place to Work est un indicateur de chiffre d’affaires.']
  ],
  'facteurs-motivation': [
    ['Pour Herzberg, le salaire est un facteur d’hygiène.', 'Pour Herzberg, le salaire est le principal facteur moteur.'],
    ['Le sommet de la pyramide de Maslow est l’accomplissement.', 'Le sommet de la pyramide de Maslow est la sécurité.'],
    ['La reconnaissance est un facteur intrinsèque.', 'La reconnaissance est un facteur extrinsèque.']
  ],
  'stimuler-animer': [
    ['Dans un challenge, tous ceux qui atteignent l’objectif gagnent.', 'Dans un challenge, seul le meilleur vendeur gagne.'],
    ['L’intéressement est une rémunération variable collective.', 'L’intéressement est une rémunération fixe.'],
    ['La communication ascendante va des vendeurs vers le manager.', 'La communication ascendante va du manager vers les vendeurs.'],
    ['Un concours peut démotiver s’il y a peu de gagnants.', 'Un concours ne présente aucun risque de démotivation.']
  ],
  'remuneration': [
    ['Les cotisations salariales sont retenues sur le salaire.', 'Les cotisations salariales sont payées en plus par l’entreprise.'],
    ['La base mensuelle est de 151,67 heures.', 'La base mensuelle est de 160 heures.'],
    ['La 40e heure de la semaine est majorée de 25 %.', 'La 40e heure de la semaine est majorée de 50 %.'],
    ['La participation est obligatoire à partir de 50 salariés.', 'La participation est obligatoire dans toutes les entreprises.']
  ],
  'adoc-offre': [
    ['Analyser la demande commence par collecter des données, comme les ventes passées.', 'Analyser la demande commence par baisser les prix.'],
    ['Le pilotage de l’offre passe par le merchandising et les stratégies de prix.', 'Le pilotage de l’offre passe par le recrutement des vendeurs.']
  ],
  'adoc-organiser': [
    ['Organiser l’espace commercial compte 5 savoir-faire.', 'Organiser l’espace commercial compte 2 savoir-faire.'],
    ['L’agencement doit suivre les promotions et les saisons.', 'L’agencement ne doit jamais changer pendant l’année.']
  ],
  'adoc-performances': [
    ['Une dégustation est une animation commerciale.', 'Une dégustation est une communication externe.'],
    ['Un programme de fidélité est une opération promotionnelle.', 'Un programme de fidélité est une règle d’hygiène.']
  ],
  'adoc-communication': [
    ['Une campagne dans la presse locale est de la communication externe.', 'Une campagne dans la presse locale est de la communication sur le lieu de vente.'],
    ['L’ILV informe le client dans le magasin.', 'L’ILV est un réseau social.']
  ],
  'adoc-evaluer': [
    ['On évalue une action en la comparant à son objectif.', 'Une action s’évalue sans objectif ni comparaison.'],
    ['Le panier moyen se calcule en divisant le CA par le nombre de tickets.', 'Le panier moyen se calcule en divisant le CA par le nombre de visiteurs.']
  ],
  'fixation-prix': [
    ['Le taux de marge se calcule sur le coût d’achat.', 'Le taux de marge se calcule sur le prix de vente.'],
    ['Une élasticité de 3 indique une demande très élastique.', 'Une élasticité de 3 indique une demande peu élastique.'],
    ['L’écrémage pratique un prix élevé pour de petits volumes.', 'L’écrémage pratique un prix bas pour de gros volumes.'],
    ['Le prix imposé par un fournisseur est interdit.', 'Le prix imposé par un fournisseur est autorisé.']
  ],
  'fournisseurs': [
    ['La sélection d’un fournisseur commence par le choix des critères.', 'La sélection d’un fournisseur commence par la signature du contrat.'],
    ['Les promotions alimentaires sont limitées à 34 % du prix.', 'Les promotions alimentaires peuvent atteindre 70 % du prix.'],
    ['Le mot « gratuit » est interdit dans les promotions alimentaires.', 'Le mot « offert » est interdit dans les promotions alimentaires.'],
    ['L’ECR vise le bon produit, au bon moment, au bon prix.', 'L’ECR est un logiciel de caisse.']
  ],
  'boite-outils': [
    ['Un taux d’évolution se calcule en divisant par la valeur de départ.', 'Un taux d’évolution se calcule en divisant par la valeur d’arrivée.'],
    ['Avec un coût d’achat de 32 € et un taux de marque de 36 %, le prix HT est de 50 €.', 'Avec un coût d’achat de 32 € et un taux de marque de 36 %, le prix HT est de 43,52 €.'],
    ['Le transport fait partie du coût d’achat.', 'Le transport ne fait pas partie du coût d’achat.'],
    ['Deux remises de 10 % et 5 % ne font pas 15 % de remise globale.', 'Deux remises de 10 % et 5 % font exactement 15 % de remise globale.']
  ],
  'approvisionnements': [
    ['À l’optimum de Wilson, coût de passation et coût de possession sont égaux.', 'À l’optimum de Wilson, le coût de passation est nul.'],
    ['Le modèle de Wilson ne convient pas à un produit saisonnier.', 'Le modèle de Wilson est idéal pour un produit saisonnier.'],
    ['Dans un cadencier, le stock final se calcule avec les ventes prévues.', 'Dans un cadencier, le stock final se calcule avec le besoin.'],
    ['Quand commander coûte moins cher, on commande plus souvent.', 'Quand commander coûte moins cher, on commande moins souvent.']
  ],
  'gestion-stocks': [
    ['Après l’inventaire, le logiciel est corrigé avec le stock compté.', 'Après l’inventaire, on garde le stock du logiciel.'],
    ['Une surmarque ne compense pas une démarque.', 'Une surmarque compense une démarque.'],
    ['Le CMP n’est pas la moyenne simple des prix d’achat.', 'Le CMP est la moyenne simple des prix d’achat.'],
    ['Une rotation plus élevée signifie un stock qui se renouvelle plus vite.', 'Une rotation plus élevée signifie un stock qui dort plus longtemps.']
  ],
  'vocabulaire-anglais': [
    ['« Turnover » signifie chiffre d’affaires.', '« Turnover » signifie bénéfice net.'],
    ['On dit « to make a decision ».', 'On dit « to do a decision ».'],
    ['« Retailer » signifie détaillant.', '« Retailer » signifie fournisseur.'],
    ['« Relevant » signifie pertinent.', '« Relevant » signifie relevé.']
  ],
  'verbes-commerce': [
    ['She doesn’t handle customer complaints.', 'She doesn’t handles customer complaints.'],
    ['Does the campaign target young consumers?', 'Do the campaign target young consumers?'],
    ['The store stocks a wide range of products.', 'The store stock a wide range of products.']
  ],
  'temps-anglais': [
    ['He hasn’t used the Tube since 2020.', 'He didn’t use the Tube since 2020.'],
    ['More people are buying electric scooters at the moment.', 'More people buys electric scooters at the moment.'],
    ['The UK government launched a trial in 2020.', 'The UK government has launched a trial in 2020.'],
    ['Did Federico enjoy the experience?', 'Did Federico enjoyed the experience?']
  ],
  'verbes-irreguliers': [
    ['Did Federico buy a new scooter?', 'Did Federico bought a new scooter?'],
    ['Has she written the report yet?', 'Has she wrote the report yet?'],
    ['The project wasn’t very successful.', 'The project didn’t be very successful.'],
    ['Federico stopped using public transport.', 'Federico stoped using public transport.']
  ],
  'passif': [
    ['Free delivery is offered.', 'Free delivery is offer.'],
    ['The products are being sold.', 'The products are be sold.'],
    ['The campaign has been approved.', 'The campaign has be approved.']
  ]
};

// R.lexique : notions-clés en plus des cartes des fiches [terme, définition courte, id de la fiche].
R.lexique = [
  ['SONCASE', 'Les mobiles d’achat : Sécurité, Orgueil, Nouveauté, Confort, Argent, Sympathie, Écologie.', 'vente-conseil'],
  ['CAP', 'Méthode pour construire un argument : Caractéristique, Avantage, Preuve.', 'vente-conseil'],
  ['REPO', 'Méthode pour traiter une objection : Reformuler, Énoncer, Prouver, Ouvrir.', 'repo'],
  ['Cycle de vente', 'Prise de contact, découverte des besoins, argumentation, objections, conclusion.', 'vente-conseil'],
  ['Garantie légale de conformité', 'Garantie obligatoire de 2 ans pour le consommateur.', 'reclamations'],
  ['Garantie commerciale', 'Garantie facultative de l’enseigne, qui s’ajoute à la garantie légale.', 'reclamations'],
  ['Élasticité-prix', 'Sensibilité de la demande au prix : % variation demande ÷ % variation prix.', 'fixation-prix'],
  ['Taux de marge', 'Marge ÷ coût d’achat HT × 100.', 'fixation-prix'],
  ['Taux de marque', 'Marge ÷ prix de vente HT × 100.', 'fixation-prix'],
  ['Coefficient multiplicateur', 'Prix de vente TTC ÷ coût d’achat HT.', 'fixation-prix'],
  ['Démarque', 'Perte de marchandise, connue (casse, péremption) ou inconnue (vol, erreurs).', 'fixation-prix'],
  ['Prix d’acceptabilité', 'Prix accepté par le plus de clients, mesuré par un sondage à deux questions.', 'fixation-prix'],
  ['Vente à perte', 'Revente sous le prix d’achat : interdite, sauf soldes, produits périssables ou saisonniers.', 'fixation-prix'],
  ['MDD', 'Marque de distributeur : produits vendus sous la marque de l’enseigne.', 'fournisseurs'],
  ['CGV', 'Conditions générales de vente du fournisseur, base de la négociation annuelle.', 'fournisseurs'],
  ['Cahier des charges', 'Document qui décrit précisément le besoin avant l’appel d’offres.', 'fournisseurs'],
  ['Appel d’offres', 'Mise en concurrence de plusieurs fournisseurs à partir du cahier des charges.', 'fournisseurs'],
  ['Scoring', 'Choix d’un fournisseur par note pondérée : Σ (note × coefficient).', 'fournisseurs'],
  ['Coût de passation', 'Coût de l’ensemble des commandes : nombre de commandes × coût d’une commande.', 'approvisionnements'],
  ['Coût de possession', 'Coût du stock qui dort : stock moyen en valeur × taux de possession.', 'approvisionnements'],
  ['Stock d’alerte', 'Stock minimum + stock de sécurité : niveau qui déclenche la commande.', 'approvisionnements'],
  ['Modèle de Wilson', 'N = √[(C × PU × T) ÷ 2P] : nombre de commandes le moins coûteux, en demande régulière.', 'approvisionnements'],
  ['Cadencier', 'Tableau d’approvisionnement période par période, pour une demande irrégulière.', 'approvisionnements'],
  ['Gestion calendaire', 'Le fournisseur impose ses dates : chaque livraison couvre les ventes jusqu’à la suivante.', 'approvisionnements'],
  ['Flux tendu', 'Petites livraisons fréquentes pour stocker le moins possible.', 'approvisionnements'],
  ['Surmarque', 'Stock réel supérieur au stock théorique (saisie oubliée, livraison non enregistrée).', 'gestion-stocks'],
  ['Inventaire tournant', 'Comptage de quelques références à tour de rôle, toute l’année, sans fermer.', 'gestion-stocks'],
  ['CMP', 'Coût moyen pondéré : valeur (stock initial + entrées) ÷ quantité (stock initial + entrées).', 'gestion-stocks'],
  ['Fiche de stock', 'Registre chronologique des entrées (BE) et sorties (BS) d’un article.', 'gestion-stocks'],
  ['Loi de Pareto (20/80)', 'Environ 20 % des références réalisent 80 % du chiffre d’affaires.', 'gestion-stocks'],
  ['Ratio de rotation', 'Quantité vendue ÷ stock moyen : nombre de renouvellements du stock.', 'gestion-stocks'],
  ['Durée moyenne de stockage', '(Stock moyen ÷ quantité vendue) × jours : temps passé en stock.', 'gestion-stocks'],
  ['Leviers de performance', '1 CA, 2 fidélité, 3 baisse des coûts, 4 ressources, 5 créances, 6 dettes fournisseurs, 7 stocks, 8 investir.', 'boite-outils'],
  ['Turn-over', 'Rotation du personnel : départs et remplacements de salariés.', 'evaluer-motivation'],
  ['Facteurs d’hygiène', 'Selon Herzberg : éléments externes (salaire, ambiance) dont l’absence démotive.', 'facteurs-motivation'],
  ['Facteurs moteurs', 'Selon Herzberg : éléments liés au travail (reconnaissance, contenu) qui motivent vraiment.', 'facteurs-motivation'],
  ['Pyramide de Maslow', 'Besoins de bas en haut : physiologiques, sécurité, appartenance, estime, accomplissement.', 'facteurs-motivation'],
  ['SMIC', 'Salaire minimum légal : aucun salaire ne peut être inférieur.', 'remuneration'],
  ['Salaire brut', 'Fixe + commissions + primes, avant cotisations.', 'remuneration'],
  ['Salaire net', 'Brut − cotisations salariales.', 'remuneration'],
  ['Coût employeur', 'Brut + cotisations patronales : ce que le salarié coûte à l’entreprise.', 'remuneration'],
  ['Heures supplémentaires', 'Au-delà de 35 h : +25 % de la 36e à la 43e heure, +50 % ensuite.', 'remuneration'],
  ['Plan de formation', 'Tableau annuel des actions de formation, avec public, durée et coût.', 'formation'],
  ['Matrice des compétences', 'Outil qui hiérarchise les besoins de formation selon le niveau de maîtrise.', 'formation'],
  ['Évaluation à froid', 'Mesure de l’efficacité réelle d’une formation, quelque temps après.', 'formation'],
  ['Self-scanning', 'Le client scanne lui-même ses articles : illustre son autonomie.', 'experience-achat'],
  ['Omnicanal', 'Stratégie où tous les canaux sont connectés pour un parcours client fluide.', 'numerique']
];

// ---------- CEJM ----------

R.essentiel['eco-numerique'] = [
  'Économie numérique = activités fondées sur les données codées en nombres (big data, IA).',
  '3 piliers : technologique (outils), économique (GAFAM, pure players, nouveaux secteurs), social (nouveaux usages).',
  '3 bouleversements : innovations plus rapides, dématérialisation et mondialisation, nouvelles concurrences (pure players, particuliers, ubérisation).'
];
R.essentiel['echanges-numeriques'] = [
  'Relations marchandes : BtoB, BtoC, CtoC, BtoG (Business to Government). Non marchandes : administration, associations, prêt, information.',
  'L’e-commerce BtoC grimpe grâce au smartphone (m-commerce) ; les places de marché prennent une commission sur chaque vente.',
  'Désintermédiation (moins d’intermédiaires) puis réintermédiation : la plateforme devient le nouvel intermédiaire incontournable.'
];
R.essentiel['plateformes'] = [
  '4 types de plateformes : échange direct, audience et contenus, travail, financement.',
  'Plateforme multiface (YouTube : 3 faces) ; effet de réseau : plus il y a d’utilisateurs, plus le service a de valeur.',
  'Enjeux : marché plus transparent et concurrentiel, mais rendements croissants + effets de réseau = risque de monopole numérique.'
];
R.trous['eco-numerique'] = [
  ['Le stockage d’un énorme volume de données s’appelle le ___.', 'big data', ['m-commerce', 'pure player', 'CtoC']],
  ['Une entreprise qui vend uniquement en ligne est un ___.', 'pure player', ['grossiste', 'franchisé', 'GAFAM']],
  ['Les GAFAM relèvent du pilier ___ de l’économie numérique.', 'économique', ['social', 'technologique', 'juridique']],
  ['L’arrivée d’une plateforme qui bouscule un secteur classique s’appelle l’___.', 'ubérisation', ['inflation', 'externalisation', 'intermédiation']]
];
R.trous['echanges-numeriques'] = [
  ['Une vente entre deux particuliers relève du ___.', 'CtoC', ['BtoB', 'BtoC', 'BtoG']],
  ['Les achats faits sur smartphone s’appellent le ___.', 'm-commerce', ['e-mailing', 'big data', 'drive']],
  ['Le site qui accueille une place de marché prend une ___ sur chaque vente.', 'commission', ['subvention', 'taxe', 'remise']],
  ['Quand la plateforme devient le nouvel intermédiaire, on parle de ___.', 'réintermédiation', ['désintermédiation', 'mondialisation', 'dématérialisation']]
];
R.trous['plateformes'] = [
  ['Une plateforme qui met en relation plusieurs catégories d’utilisateurs est dite ___.', 'multiface', ['monopole', 'pure player', 'collaborative']],
  ['La satisfaction qui augmente avec le nombre d’utilisateurs s’appelle l’effet de ___.', 'réseau', ['levier', 'mode', 'prix']],
  ['Les avis clients réduisent l’asymétrie d’___.', 'information', ['offre', 'emploi', 'impôt']],
  ['Un coût moyen qui baisse quand les ventes augmentent traduit des rendements ___.', 'croissants', ['décroissants', 'constants', 'négatifs']]
];
R.chasse['eco-numerique'] = [
  ['Un pure player vend uniquement en ligne.', 'Un pure player vend uniquement en magasin.'],
  ['Le big data désigne le stockage d’un énorme volume de données.', 'Le big data désigne un très gros ordinateur.'],
  ['Les 3 piliers sont technologique, économique et social.', 'Les 3 piliers sont technologique, juridique et fiscal.'],
  ['Le numérique abaisse les barrières à l’entrée sur les marchés.', 'Le numérique augmente toujours les barrières à l’entrée sur les marchés.']
];
R.chasse['echanges-numeriques'] = [
  ['BtoG signifie Business to Government.', 'BtoG signifie Business to Group.'],
  ['BlaBlaCar est un exemple de CtoC.', 'BlaBlaCar est un exemple de BtoB.'],
  ['Une place de marché se rémunère par une commission sur chaque vente.', 'Une place de marché se rémunère en achetant le stock des vendeurs.'],
  ['La crise sanitaire a fait bondir les achats en ligne en 2020.', 'La crise sanitaire a fait chuter les achats en ligne en 2020.']
];
R.chasse['plateformes'] = [
  ['YouTube a 3 faces selon le cours.', 'YouTube a une seule face selon le cours.'],
  ['Sur Airbnb, la face demande est bien plus grande que la face offre.', 'Sur Airbnb, la face offre est bien plus grande que la face demande.'],
  ['Sur un site marchand, les coûts sont surtout fixes.', 'Sur un site marchand, les coûts sont surtout variables.'],
  ['Les avis clients réduisent l’asymétrie d’information.', 'Les avis clients augmentent l’asymétrie d’information.']
];
R.lexique.push(
  ['Économie numérique', 'Ensemble des activités et des acteurs fondés sur l’exploitation des données numériques.', 'eco-numerique'],
  ['Big data', 'Stockage et analyse d’un énorme volume de données (mégadonnées, données massives).', 'eco-numerique'],
  ['Pure player', 'Entreprise qui exerce son activité commerciale uniquement en ligne.', 'eco-numerique'],
  ['GAFAM', 'Google, Apple, Facebook, Amazon, Microsoft : les géants du numérique.', 'eco-numerique'],
  ['Ubérisation', 'Arrivée d’une plateforme qui met en contact direct clients et prestataires et bouscule un secteur classique.', 'eco-numerique'],
  ['BtoB, BtoC, CtoC, BtoG', 'Entre entreprises ; entreprise vers particulier ; entre particuliers ; entreprise vers administration.', 'echanges-numeriques'],
  ['M-commerce', 'Commerce en ligne réalisé sur smartphone.', 'echanges-numeriques'],
  ['Place de marché', 'Plateforme qui accueille des vendeurs extérieurs, rémunérée par une commission sur chaque vente.', 'echanges-numeriques'],
  ['Désintermédiation', 'Suppression d’intermédiaires entre le producteur et le client final.', 'echanges-numeriques'],
  ['Réintermédiation', 'La plateforme devient elle-même un nouvel intermédiaire incontournable.', 'echanges-numeriques'],
  ['Plateforme multiface', 'Intermédiaire qui met en relation plusieurs catégories d’utilisateurs.', 'plateformes'],
  ['Effet de réseau', 'La valeur d’un service augmente avec le nombre de ses utilisateurs (externalité de réseau).', 'plateformes'],
  ['Asymétrie d’information', 'Situation où une partie à l’échange en sait plus que l’autre.', 'plateformes'],
  ['Rendements croissants', 'Le coût moyen baisse quand la quantité produite ou vendue augmente.', 'plateformes']
);
;

// ===== data/cejm1-entrainement.js =====
// CEJM · Année 1 : QCM, essentiel, textes à trous, chasse à l'erreur et lexique (chargé après qcm.js et entrainement.js).

Object.assign(R.qcm, {
  'a1-agents-marches': [
    ['Quel agent produit des services non marchands et redistribue les richesses ?', ['Les administrations publiques', 'Les ménages', 'Les institutions financières', 'Le reste du monde'], 'Ex. l’État, les collectivités, l’hôpital public.'],
    ['Un salarié reçoit son salaire. C’est un flux…', ['Monétaire', 'Réel', 'Non marchand', 'Extérieur'], 'De l’argent en contrepartie du travail (le flux réel).'],
    ['Que se passe-t-il si le prix est fixé au-dessus du prix d’équilibre ?', ['Des invendus : l’offre dépasse la demande', 'Une pénurie', 'La demande augmente', 'Rien ne change'], 'Trop cher : les vendeurs proposent plus que ce que les acheteurs veulent.'],
    ['Quelques opérateurs se partagent la téléphonie mobile : c’est…', ['Un oligopole', 'Un monopole', 'Une concurrence pure et parfaite', 'Une asymétrie d’information'], 'Quelques entreprises dominent le marché.'],
    ['Le vendeur d’une voiture d’occasion connaît ses défauts, pas l’acheteur. C’est…', ['Une asymétrie d’information', 'Une externalité', 'Une barrière à l’entrée', 'Un oligopole'], 'Une partie en sait plus que l’autre : la confiance baisse.'],
    ['La pollution d’une usine qui gêne les riverains est…', ['Une externalité négative', 'Un flux monétaire', 'Un monopole', 'Un bien marchand'], 'Un effet sur des tiers extérieurs à l’échange.'],
    ['Quel organisme protège les consommateurs en France ?', ['La DGCCRF', 'L’INPI', 'La CNIL', 'L’URSSAF'], 'Direction générale de la concurrence, de la consommation et de la répression des fraudes.']
  ],
  'a1-croissance': [
    ['La croissance économique, c’est…', ['L’augmentation de la production de biens et services', 'La hausse des prix', 'La baisse du chômage', 'L’augmentation des impôts'], 'Sur une période donnée, mesurée par le PIB.'],
    ['Que mesure le PIB ?', ['La valeur de tous les biens et services produits dans un pays en un an', 'Le niveau de bonheur', 'Les exportations seulement', 'La dette publique'], 'Produit intérieur brut.'],
    ['Lequel n’est PAS un facteur de croissance ?', ['La hausse des inégalités', 'Le progrès technique', 'Le capital technique', 'Une main-d’œuvre qualifiée'], 'Les inégalités sont une limite sociale de la croissance.'],
    ['Quel indicateur ajoute la santé et l’éducation au revenu ?', ['L’IDH', 'Le PIB', 'Le CA', 'Le taux de marge'], 'Indice de développement humain.'],
    ['Quel pays est cité comme exemple de stagnation depuis les années 1990 ?', ['Le Japon', 'L’Inde', 'Le Vietnam', 'La Chine'], 'Croissance proche de zéro, population vieillissante.']
  ],
  'a1-contrat': [
    ['Quelles sont les 3 conditions de validité d’un contrat ?', ['Consentement, capacité, contenu licite et certain', 'Signature, date, prix', 'Offre, acceptation, livraison', 'Bonne foi, écrit, témoin'], 'Si l’une manque, le contrat est nul.'],
    ['Cacher volontairement qu’un local est inondable, c’est…', ['Un dol', 'Une erreur', 'Une violence', 'Une clause pénale'], 'Mensonge ou dissimulation pour tromper l’autre partie.'],
    ['Quelle clause fixe d’avance les dommages-intérêts en cas de retard ?', ['La clause pénale', 'La clause résolutoire', 'La réserve de propriété', 'La clause de renégociation'], 'Ex. 200 € par jour de retard.'],
    ['Le vendeur reste propriétaire jusqu’au paiement complet grâce à…', ['La clause de réserve de propriété', 'La clause pénale', 'La force obligatoire', 'L’effet relatif'], 'Utile en cas d’impayé.'],
    ['Le contrat ne concerne que ceux qui l’ont signé : c’est…', ['L’effet relatif', 'La force obligatoire', 'La bonne foi', 'La nullité'], 'Les tiers ne sont pas engagés.'],
    ['Un mineur de 17 ans signe seul un contrat de prestation. Qu’est-ce qui manque ?', ['La capacité', 'Le consentement', 'Un contenu licite', 'La bonne foi'], 'Nullité relative, qui protège le mineur.'],
    ['Pendant les pourparlers, peut-on se retirer ?', ['Oui, mais pas de façon abusive', 'Non, jamais', 'Seulement avec un avocat', 'Oui, et sans aucun risque'], 'Une rupture brutale et de mauvaise foi peut être sanctionnée.']
  ],
  'a1-responsabilite': [
    ['Quelles sont les 3 conditions de la responsabilité civile ?', ['Dommage, fait générateur, lien de causalité', 'Contrat, faute, amende', 'Intention, dommage, plainte', 'Témoin, preuve, juge'], 'Les trois doivent être réunies.'],
    ['Un client glisse dans un magasin sans avoir rien acheté. Responsabilité…', ['Civile extracontractuelle', 'Civile contractuelle', 'Pénale uniquement', 'Aucune'], 'Pas de contrat entre la victime et le magasin.'],
    ['Un transporteur s’engage à livrer le colis. C’est une obligation…', ['De résultat', 'De moyens', 'Morale', 'Facultative'], 'L’échec suffit à engager sa responsabilité, sauf cause étrangère.'],
    ['Une entreprise peut-elle être condamnée pénalement sans avoir voulu nuire ?', ['Oui, une négligence suffit pour une infraction non intentionnelle', 'Non, jamais', 'Seulement si elle récidive', 'Seulement à l’étranger'], 'Ex. non-respect d’une norme environnementale.'],
    ['La responsabilité civile sert à…', ['Réparer le dommage de la victime', 'Punir l’auteur par la prison', 'Fermer l’entreprise', 'Percevoir des impôts'], 'Par des dommages-intérêts. La pénale, elle, punit.']
  ],
  'a1-propriete': [
    ['Combien de temps dure au maximum un brevet ?', ['20 ans', '10 ans', '25 ans', 'Sans limite'], 'Non renouvelable.'],
    ['Une marque est protégée…', ['10 ans, renouvelable indéfiniment', '20 ans', '5 ans', 'À vie sans démarche'], 'Il suffit de la renouveler.'],
    ['Que protègent les dessins et modèles ?', ['L’apparence d’un produit', 'Une invention technique', 'Un nom commercial', 'Un logiciel'], 'Forme, couleurs, design.'],
    ['Où dépose-t-on une marque en France ?', ['À l’INPI', 'À la CNIL', 'À la DGCCRF', 'Au tribunal'], 'Institut national de la propriété industrielle.'],
    ['Une entreprise n’a pas déposé sa marque et un concurrent la copie. Que peut-elle faire ?', ['Agir en concurrence déloyale', 'Agir en contrefaçon', 'Rien du tout', 'Porter plainte à la CNIL'], 'Sans dépôt, pas de contrefaçon, mais la concurrence déloyale reste possible.'],
    ['Pourquoi les entreprises engagent-elles souvent les deux actions ?', ['Si la contrefaçon échoue, la concurrence déloyale peut aboutir', 'C’est obligatoire', 'Pour payer moins d’impôts', 'Pour protéger leurs salariés'], 'Ex. Casablanca : contrefaçon de marque et concurrence déloyale.']
  ],
  'a1-statuts': [
    ['Un créateur seul veut une structure très souple et lever des fonds plus tard. Il choisit…', ['Une SASU', 'Une SARL', 'Une SA', 'Une coopérative'], 'Elle deviendra une SAS quand des investisseurs entreront.'],
    ['Combien d’associés dans une SARL ?', ['De 2 à 100', '1 seul', 'Au moins 7', 'Sans limite'], 'Avec un seul associé, c’est une EURL.'],
    ['Quelle forme donne accès à la Bourse ?', ['La SA', 'L’EI', 'L’EURL', 'La SARL'], 'Société anonyme : forte crédibilité, mais lourde.'],
    ['Dans l’ESS, le but premier est…', ['L’utilité sociale', 'Le profit maximal', 'La cotation en Bourse', 'L’export'], 'Gouvernance démocratique, bénéfices réinvestis.'],
    ['Depuis 2022, l’entrepreneur individuel…', ['A un patrimoine personnel séparé du patrimoine professionnel', 'Doit avoir 2 associés', 'Ne paie plus d’impôts', 'Doit être coté en Bourse'], 'Ses biens personnels sont protégés, sauf exceptions.']
  ],
  'a1-methode': [
    ['Dans quel ordre raisonne-t-on en droit ?', ['Faits, problème, règle, application, conclusion', 'Règle, conclusion, faits', 'Conclusion, faits, règle', 'Problème, conclusion, règle'], 'C’est le syllogisme juridique.'],
    ['Comment commence l’application aux faits ?', ['« En l’espèce »', '« Il était une fois »', '« Selon moi »', '« Par conséquent »'], '« Par conséquent » ouvre la conclusion.'],
    ['Un CDD de 18 mois arrive à son terme. L’employeur doit-il le renouveler ?', ['Non, il cesse de plein droit', 'Oui, toujours', 'Oui, en CDI', 'Seulement si le salarié le demande'], 'Aucune obligation de renouvellement.'],
    ['De combien de jours dispose un consommateur pour se rétracter d’un achat en ligne ?', ['14 jours', '7 jours', '30 jours', 'Aucun'], 'À compter de la réception du bien.'],
    ['Un licenciement annoncé oralement, sans entretien préalable, est…', ['Irrégulier en la forme', 'Parfaitement valable', 'Un CDD', 'Une démission'], 'Il faut un entretien préalable et une lettre recommandée.'],
    ['Quelle autorité sanctionne le non-respect du RGPD ?', ['La CNIL', 'L’INPI', 'Les prud’hommes', 'La DGCCRF'], 'Commission nationale de l’informatique et des libertés.']
  ],
  'a1-entreprise': [
    ['Selon Drucker, la finalité de l’entreprise est de…', ['Créer et garder un client', 'Maximiser le profit', 'Payer moins d’impôts', 'Grossir le plus vite possible'], 'Le profit est la conséquence, pas le but.'],
    ['Selon Kirzner, l’entrepreneur est avant tout…', ['Vigilant aux opportunités', 'Un gestionnaire de stocks', 'Un salarié de l’État', 'Un actionnaire passif'], 'Vigilance, découverte, exploitation.'],
    ['Quelles sont les 3 finalités de l’entreprise ?', ['Économique, sociale, environnementale', 'Fiscale, juridique, sociale', 'Locale, nationale, mondiale', 'Produit, prix, place'], 'Pas seulement le profit.'],
    ['Lequel est une partie prenante interne ?', ['Les salariés', 'Les clients', 'Les fournisseurs', 'L’État'], 'Avec les dirigeants et les actionnaires.'],
    ['Pourquoi l’État peut-il interdire un additif dans des chocolats ?', ['Pour protéger la santé des consommateurs', 'Pour aider les concurrents', 'Pour baisser les prix', 'Pour protéger les marques'], 'Ex. le dioxyde de titane.']
  ],
  'a1-organisation': [
    ['Le manager décide seul et communique peu. Style de Likert ?', ['Autoritaire', 'Participatif', 'Consultatif', 'Paternaliste'], 'Climat tendu, peu d’implication.'],
    ['Le manager consulte l’équipe avant de décider seul. Style ?', ['Consultatif', 'Participatif', 'Autoritaire', 'Paternaliste'], 'Participatif : on décide ensemble.'],
    ['L’entraide spontanée pendant le rush relève de…', ['L’ajustement mutuel', 'La supervision directe', 'La standardisation des résultats', 'La structure matricielle'], 'Coordination informelle (Mintzberg).'],
    ['Une structure avec double hiérarchie (fonction et projet) est…', ['Matricielle', 'Hiérarchique', 'Fonctionnelle', 'Divisionnelle'], 'Complexe mais souple.'],
    ['Tâches décomposées et chronométrées : quel courant ?', ['Le taylorisme', 'La bureaucratie', 'Les relations humaines', 'La RSE'], 'Organisation scientifique du travail.'],
    ['Contrôler, c’est…', ['Comparer les résultats aux objectifs', 'Punir les salariés', 'Recruter', 'Fixer les prix'], 'Outils : tableau de bord, KPI, reporting.'],
    ['Qui fixe les orientations à long terme ?', ['Le management stratégique', 'Le management opérationnel', 'Le management tactique', 'Les clients'], 'La direction générale.']
  ],
  'a1-rse': [
    ['Quelles sont les 3 dimensions de la RSE ?', ['Économique, sociale, environnementale', 'Juridique, fiscale, sociale', 'Prix, produit, place', 'Locale, nationale, européenne'], 'Une rentabilité durable, l’humain, la planète.'],
    ['Communiquer sur l’écologie sans vraiment agir s’appelle…', ['Le greenwashing', 'Le benchmarking', 'Le reporting', 'Le marketing direct'], 'Un vrai risque pour la réputation.'],
    ['ISO 26000, c’est…', ['Une norme de lignes directrices RSE', 'Une loi pénale', 'Un label bio', 'Un impôt'], 'Elle ne donne pas de certification.'],
    ['La directive CSRD oblige les grandes entreprises à…', ['Publier des informations environnementales, sociales et de gouvernance', 'Embaucher des stagiaires', 'Fermer le dimanche', 'Baisser leurs prix'], 'Reporting de durabilité.'],
    ['Lequel est un avantage de la RSE ?', ['Fidéliser clients et salariés', 'Supprimer toutes les dépenses', 'Éviter tout contrôle', 'Interdire la concurrence'], 'Elle réduit aussi certains coûts (énergie, gaspillage).']
  ],
  'a1-decisions': [
    ['Spotify confie ses serveurs à Google. C’est…', ['Faire faire (externaliser)', 'Faire (intégrer)', 'Un rachat', 'Un emprunt'], 'Il se concentre sur son cœur de métier.'],
    ['Comment s’appellent les petites équipes autonomes de Spotify ?', ['Les squads', 'Les guildes', 'Les chapitres', 'Les divisions'], '4 à 6 personnes, un projet de A à Z.'],
    ['Quel mode de coordination domine chez Spotify ?', ['L’ajustement mutuel', 'La supervision directe', 'La standardisation des procédures', 'La bureaucratie'], 'Les squads s’organisent sans validation hiérarchique lourde.'],
    ['Pour quoi Apple a-t-il été condamné après la plainte de Spotify ?', ['Abus de position dominante', 'Contrefaçon', 'Dol', 'Publicité mensongère'], 'Environ 1,8 milliard d’euros en 2024.'],
    ['Comment Amazon a-t-il financé le rachat de Whole Foods ?', ['Par un emprunt obligataire', 'Par une subvention', 'Par une augmentation de salaire', 'Par crowdfunding'], '18,5 milliards de dollars d’obligations.'],
    ['Une note AA− signifie…', ['Un risque de défaut très faible', 'Une entreprise en faillite', 'Une amende', 'Une forte inflation'], '« Investment grade » : Amazon emprunte à taux bas.']
  ]
});

Object.assign(R.essentiel, {
  'a1-agents-marches': [
    '6 agents interdépendants : ménages, entreprises, administrations, institutions financières, ISBLSM, reste du monde.',
    'Flux réels (biens, services, travail) contre flux monétaires ; le marché fixe un prix d’équilibre où l’offre égale la demande.',
    'Défaillances : asymétrie d’information, entraves, externalités. L’État régule et protège (DGCCRF).'
  ],
  'a1-croissance': [
    'Croissance = hausse de la production, mesurée par l’évolution du PIB.',
    'Facteurs : travail, capital, démographie, progrès technique, bonne gouvernance.',
    'Limites sociales (inégalités) et écologiques (pollution, ressources) : l’IDH complète le PIB.'
  ],
  'a1-contrat': [
    '3 conditions : consentement libre et éclairé, capacité, contenu licite et certain. Sinon : nullité.',
    'Vices du consentement : erreur, dol, violence. Le contrat a force obligatoire et effet relatif.',
    '5 clauses : réserve de propriété, pénale, résolutoire, limitative de responsabilité, renégociation.'
  ],
  'a1-responsabilite': [
    'Responsabilité civile = réparer ; 3 conditions : dommage, fait générateur, lien de causalité.',
    'Contractuelle (contrat mal exécuté) ou extracontractuelle (pas de contrat) ; obligation de moyens ou de résultat.',
    'Responsabilité pénale = punir une infraction, même sans intention ; elle peut se cumuler avec la civile.'
  ],
  'a1-propriete': [
    'Brevet 20 ans ; marque 10 ans renouvelable ; dessins et modèles jusqu’à 25 ans. Dépôt à l’INPI.',
    'Contrefaçon = copie d’un droit déposé ; concurrence déloyale = faute qui détourne la clientèle, même sans dépôt.',
    'On cumule souvent les deux actions (Casablanca) ; le premier qui dépose gagne (Le Nain Joyeux).'
  ],
  'a1-statuts': [
    'Seul : EI, EURL, SASU. À plusieurs : SARL (2 à 100), SAS, SA (Bourse).',
    'Critères : nombre d’associés, besoin de financement, souplesse souhaitée.',
    'ESS : utilité sociale avant le profit (coopératives, mutuelles, associations).'
  ],
  'a1-methode': [
    'Syllogisme : faits qualifiés, problème juridique, règle (majeure), « en l’espèce » (mineure), conclusion.',
    'Règles phares : procédure de licenciement, fin du CDD, article 1240, RGPD, 14 jours de rétractation.',
    'Éco : thème, notions, chiffres, théorie, conclusion. Management : situation, acteurs, concepts, conséquences, proposition.'
  ],
  'a1-entreprise': [
    'Finalités économique, sociale et environnementale ; parties prenantes internes et externes.',
    'Kirzner : l’entrepreneur vigilant découvre et exploite des opportunités (Francis Holder, Paul).',
    'Drucker : créer et garder un client, le profit n’est qu’une conséquence. L’État encadre (Jeff de Bruges).'
  ],
  'a1-organisation': [
    'Ressources humaines, matérielles, financières ; 3 niveaux : stratégique, tactique, opérationnel.',
    'Likert : autoritaire, paternaliste, consultatif, participatif. Structures : hiérarchique, fonctionnelle, divisionnelle, matricielle.',
    'Mintzberg : supervision directe, standardisation des procédures et des résultats, ajustement mutuel. Contrôle : tableau de bord, KPI.'
  ],
  'a1-rse': [
    'RSE = intégration volontaire des préoccupations sociales et environnementales (Commission européenne).',
    'Avantages : fidélité, coûts réduits, image. Défis : coût de départ, greenwashing.',
    'Outils : ISO 26000, labels, directive CSRD.'
  ],
  'a1-decisions': [
    'Spotify : squads autonomes, ajustement mutuel ; faire faire (Google) = moins de coûts fixes mais dépendance.',
    'Apple condamné pour abus de position dominante après la plainte de Spotify (article 102 du TFUE).',
    'Amazon rachète Whole Foods (faire, diversification), financé par un emprunt obligataire noté AA−.'
  ]
});

Object.assign(R.trous, {
  'a1-agents-marches': [
    ['Le prix où l’offre égale la demande est le prix d’___.', 'équilibre', ['achat', 'revient', 'vente']],
    ['Quand une partie en sait plus que l’autre, on parle d’asymétrie d’___.', 'information', ['offre', 'emploi', 'impôt']],
    ['La pollution subie par les riverains est une ___ négative.', 'externalité', ['entente', 'offre', 'barrière']],
    ['Quelques entreprises qui dominent un marché forment un ___.', 'oligopole', ['monopole', 'circuit', 'ménage']]
  ],
  'a1-croissance': [
    ['La croissance se mesure par l’évolution du ___.', 'PIB', ['IDH', 'CA', 'SMIC']],
    ['L’indicateur qui ajoute santé et éducation est l’___.', 'IDH', ['INPI', 'ESS', 'OEB']],
    ['Les innovations relèvent du progrès ___.', 'technique', ['social', 'fiscal', 'juridique']]
  ],
  'a1-contrat': [
    ['Un mensonge pour tromper l’autre partie est un ___.', 'dol', ['dommage', 'devis', 'droit']],
    ['Le contrat s’impose aux parties : c’est sa force ___.', 'obligatoire', ['relative', 'majeure', 'pénale']],
    ['La clause ___ fixe d’avance les dommages-intérêts.', 'pénale', ['résolutoire', 'limitative', 'abusive']],
    ['Un mineur n’a pas la ___ de contracter seul.', 'capacité', ['liberté', 'bonne foi', 'force']]
  ],
  'a1-responsabilite': [
    ['La responsabilité sans contrat est dite ___.', 'extracontractuelle', ['contractuelle', 'pénale', 'morale']],
    ['Le transporteur a une obligation de ___.', 'résultat', ['moyens', 'conseil', 'discrétion']],
    ['Le lien entre la faute et le dommage s’appelle le lien de ___.', 'causalité', ['parenté', 'subordination', 'confiance']]
  ],
  'a1-propriete': [
    ['Une invention technique se protège par un ___.', 'brevet', ['logo', 'contrat', 'label']],
    ['En France, on dépose une marque à l’___.', 'INPI', ['URSSAF', 'CNIL', 'ESS']],
    ['Copier un droit déposé sans autorisation, c’est la ___.', 'contrefaçon', ['concurrence', 'franchise', 'rétractation']]
  ],
  'a1-statuts': [
    ['Une SARL avec un seul associé s’appelle une ___.', 'EURL', ['SASU', 'SA', 'EI']],
    ['La forme qui permet d’entrer en Bourse est la ___.', 'SA', ['SARL', 'EURL', 'EI']],
    ['Les coopératives et mutuelles font partie de l’___.', 'ESS', ['INPI', 'OEB', 'IDH']]
  ],
  'a1-methode': [
    ['L’application aux faits commence par « En l’___ ».', 'espèce', ['occurrence', 'état', 'absence']],
    ['La règle de droit est aussi appelée la ___.', 'majeure', ['mineure', 'conclusion', 'clause']],
    ['Pour un achat à distance, le délai de rétractation est de ___ jours.', '14', ['7', '30', '10']]
  ],
  'a1-entreprise': [
    ['Pour Drucker, la finalité de l’entreprise est de créer un ___.', 'client', ['profit', 'produit', 'brevet']],
    ['Selon Kirzner, l’entrepreneur est ___ aux opportunités.', 'vigilant', ['indifférent', 'hostile', 'aveugle']],
    ['Salariés, clients, fournisseurs et État sont des parties ___.', 'prenantes', ['civiles', 'adverses', 'publiques']]
  ],
  'a1-organisation': [
    ['Le style où l’on décide ensemble est le style ___.', 'participatif', ['autoritaire', 'paternaliste', 'consultatif']],
    ['La coordination informelle entre collègues est l’ajustement ___.', 'mutuel', ['direct', 'standard', 'final']],
    ['Mesurer les résultats et les comparer aux objectifs, c’est le ___.', 'contrôle', ['recrutement', 'marketing', 'budget']]
  ],
  'a1-rse': [
    ['Communiquer sur l’écologie sans agir, c’est du ___.', 'greenwashing', ['benchmarking', 'merchandising', 'reporting']],
    ['La norme de lignes directrices RSE est l’ISO ___.', '26000', ['9001', '14001', '27001']]
  ],
  'a1-decisions': [
    ['Confier une activité à un prestataire, c’est ___.', 'faire faire', ['faire', 'investir', 'fusionner']],
    ['Amazon a financé Whole Foods par un emprunt ___.', 'obligataire', ['bancaire', 'familial', 'public']],
    ['Apple a été condamné pour abus de position ___.', 'dominante', ['fragile', 'neutre', 'minoritaire']]
  ]
});

Object.assign(R.chasse, {
  'a1-agents-marches': [
    ['Quand le prix monte, l’offre augmente.', 'Quand le prix monte, la demande augmente.'],
    ['Le salaire versé est un flux monétaire.', 'Le salaire versé est un flux réel.'],
    ['Les ISBLSM sont sans but lucratif.', 'Les ISBLSM cherchent à maximiser leur profit.']
  ],
  'a1-croissance': [
    ['Le PIB mesure la production d’un pays sur un an.', 'Le PIB mesure le bonheur d’un pays sur un an.'],
    ['La croissance peut augmenter les inégalités.', 'La croissance supprime toujours les inégalités.']
  ],
  'a1-contrat': [
    ['Le dol est une manœuvre pour tromper l’autre partie.', 'Le dol est une erreur involontaire sur le prix.'],
    ['Le contrat ne concerne que les parties signataires.', 'Le contrat engage toutes les personnes qui en ont entendu parler.'],
    ['Le juge peut réduire une clause pénale manifestement excessive.', 'Le juge ne peut jamais modifier une clause pénale.']
  ],
  'a1-responsabilite': [
    ['La responsabilité civile répare un dommage.', 'La responsabilité civile envoie l’auteur en prison.'],
    ['Le transporteur a une obligation de résultat.', 'Le transporteur a seulement une obligation de moyens.']
  ],
  'a1-propriete': [
    ['Le brevet protège 20 ans au maximum.', 'Le brevet protège 10 ans, renouvelable sans limite.'],
    ['Sans dépôt, on peut encore agir en concurrence déloyale.', 'Sans dépôt, on peut encore agir en contrefaçon.']
  ],
  'a1-statuts': [
    ['La SARL compte de 2 à 100 associés.', 'La SARL compte au moins 7 associés.'],
    ['La SAS permet de faire entrer facilement des investisseurs.', 'La SAS interdit l’entrée de nouveaux investisseurs.']
  ],
  'a1-methode': [
    ['La conclusion commence par « Par conséquent ».', 'La conclusion commence par « En l’espèce ».'],
    ['Le délai de rétractation à distance est de 14 jours.', 'Le délai de rétractation à distance est de 7 jours.']
  ],
  'a1-entreprise': [
    ['Pour Drucker, le profit est une conséquence.', 'Pour Drucker, le profit est la finalité de l’entreprise.'],
    ['Les salariés sont une partie prenante interne.', 'Les salariés sont une partie prenante externe.']
  ],
  'a1-organisation': [
    ['Le style autoritaire crée souvent un climat tendu.', 'Le style autoritaire crée toujours un climat de confiance.'],
    ['La structure matricielle a une double hiérarchie.', 'La structure matricielle n’a aucune hiérarchie.']
  ],
  'a1-rse': [
    ['La RSE est d’abord une démarche volontaire.', 'La RSE est une taxe obligatoire sur les bénéfices.'],
    ['ISO 26000 ne délivre pas de certification.', 'ISO 26000 délivre une certification obligatoire.']
  ],
  'a1-decisions': [
    ['Externaliser crée une dépendance envers le prestataire.', 'Externaliser supprime toute dépendance.'],
    ['Amazon a acheté Whole Foods pour 13,7 milliards de dollars.', 'Amazon a acheté Whole Foods pour 13,7 millions de dollars.']
  ]
});

R.lexique.push(
  ['Agent économique', 'Personne physique ou morale qui prend des décisions économiques (produire, consommer, épargner, investir, financer).', 'a1-agents-marches'],
  ['Prix d’équilibre', 'Prix auquel la quantité offerte égale la quantité demandée.', 'a1-agents-marches'],
  ['Externalité', 'Effet positif ou négatif d’une activité sur des tiers extérieurs à l’échange.', 'a1-agents-marches'],
  ['Oligopole', 'Marché dominé par quelques entreprises.', 'a1-agents-marches'],
  ['PIB', 'Produit intérieur brut : valeur des biens et services produits dans un pays en un an.', 'a1-croissance'],
  ['IDH', 'Indice de développement humain : revenu, santé et éducation.', 'a1-croissance'],
  ['Dol', 'Manœuvre ou mensonge destiné à tromper une partie pour la faire contracter.', 'a1-contrat'],
  ['Clause pénale', 'Clause qui fixe à l’avance les dommages-intérêts en cas d’inexécution.', 'a1-contrat'],
  ['Force obligatoire', 'Le contrat s’impose aux parties comme une loi.', 'a1-contrat'],
  ['Obligation de résultat', 'Engagement à atteindre un résultat : l’échec suffit à engager la responsabilité.', 'a1-responsabilite'],
  ['Responsabilité extracontractuelle', 'Obligation de réparer un dommage causé hors de tout contrat.', 'a1-responsabilite'],
  ['Brevet', 'Titre qui protège une invention technique pendant 20 ans au maximum.', 'a1-propriete'],
  ['Contrefaçon', 'Reproduction ou utilisation sans autorisation d’un droit de propriété industrielle déposé.', 'a1-propriete'],
  ['Concurrence déloyale', 'Faute qui détourne la clientèle d’un concurrent (confusion, dénigrement…).', 'a1-propriete'],
  ['SAS', 'Société par actions simplifiée : très souple, adaptée aux projets qui lèvent des fonds.', 'a1-statuts'],
  ['ESS', 'Économie sociale et solidaire : organisations à finalité d’utilité sociale.', 'a1-statuts'],
  ['Syllogisme juridique', 'Raisonnement : faits, problème, règle (majeure), application (mineure), conclusion.', 'a1-methode'],
  ['Partie prenante', 'Acteur qui influence l’entreprise ou est touché par ses décisions.', 'a1-entreprise'],
  ['Style de management', 'Manière dont un manager dirige, communique et motive (Likert : 4 styles).', 'a1-organisation'],
  ['Ajustement mutuel', 'Coordination informelle entre collègues (Mintzberg).', 'a1-organisation'],
  ['RSE', 'Responsabilité sociétale des entreprises : intégration volontaire des enjeux sociaux et environnementaux.', 'a1-rse'],
  ['Greenwashing', 'Communication écologique trompeuse, sans actions réelles.', 'a1-rse'],
  ['Externalisation', 'Faire faire : confier une activité à un prestataire extérieur.', 'a1-decisions'],
  ['Emprunt obligataire', 'Financement par l’émission de titres de dette (obligations) auprès d’investisseurs.', 'a1-decisions'],
  ['Abus de position dominante', 'Une entreprise dominante impose des conditions abusives (interdit par l’article 102 du TFUE).', 'a1-decisions']
);

// CEJM · Année 2 : fiche « Le commerce face au numérique : phygital et omnicanal ».
R.qcm['phygital'] = [
  ['Commander en ligne et retirer en magasin, c’est…', ['Le click and collect', 'La désintermédiation', 'Le pure player', 'La plateformisation'], 'Le magasin devient un point de retrait.'],
  ['Une entreprise qui vend uniquement sur Internet est…', ['Un pure player', 'Un magasin phygital', 'Une marketplace', 'Un grossiste'], 'Ex. Veepee, Amazon à ses débuts.'],
  ['Des canaux reliés (même stock, même compte client) : c’est une stratégie…', ['Omnicanale', 'Multicanale', 'Monocanale', 'De pénétration'], 'En multicanal, les canaux vivent chacun de leur côté.'],
  ['Une marketplace…', ['Héberge des vendeurs tiers et prend une commission', 'Possède tout le stock qu’elle vend', 'Vend uniquement en magasin', 'Supprime tous les intermédiaires'], 'Ex. Amazon Marketplace, Cdiscount.'],
  ['Le principal atout d’un indépendant face à Amazon ?', ['Le conseil personnalisé et le SAV humain', 'Des prix toujours plus bas', 'Une livraison plus rapide', 'Un catalogue plus large'], 'C’est ce que le pure player ne sait pas offrir.'],
  ['Pour un indépendant, quel outil de site choisir ?', ['Une solution prête à l’emploi (Shopify, WooCommerce)', 'Un développement sur mesure très coûteux', 'Aucun site, seulement des affiches', 'Une marketplace uniquement'], 'Simple, rapide, peu coûteux.'],
  ['Indicateur pour mesurer une relance par SMS ?', ['Clients revenus ÷ messages envoyés', 'Nombre de vendeurs', 'Surface du magasin', 'Taux de TVA'], 'Le taux de retour de la relance.'],
  ['Le phygital mélange…', ['Le magasin physique et les outils numériques', 'Le gros et le détail', 'Les produits et les services', 'Le B to B et le B to C'], 'Physique + digital.']
];
R.essentiel['phygital'] = [
  'Transformation digitale, plateformisation, pure player, omnicanal, click and collect, marketplace, désintermédiation et réintermédiation : le vocabulaire du commerce numérique.',
  'Face à Amazon, un indépendant passe au phygital : site simple, click and collect, stock partagé, équipe formée, déploiement progressif.',
  'Son arme : le conseil personnalisé. Puis il fidélise (carte, relance au bon moment, événements) et mesure chaque action avec un indicateur.'
];
R.trous['phygital'] = [
  ['Une entreprise qui vend seulement sur Internet est un ___ player.', 'pure', ['big', 'multi', 'phygital']],
  ['Commander en ligne et retirer en magasin : le click and ___.', 'collect', ['drive', 'pay', 'delivery']],
  ['Quand les canaux sont reliés sans rupture, la stratégie est ___.', 'omnicanale', ['multicanale', 'monocanale', 'locale']],
  ['L’arrivée de nouveaux intermédiaires numériques s’appelle la ___.', 'réintermédiation', ['désintermédiation', 'délocalisation', 'digitalisation']]
];
R.chasse['phygital'] = [
  ['Une marketplace prend une commission sans posséder le stock.', 'Une marketplace achète tout le stock de ses vendeurs.'],
  ['En omnicanal, les canaux sont reliés entre eux.', 'En omnicanal, chaque canal fonctionne de son côté.'],
  ['Le conseil personnalisé est l’atout du magasin face au pure player.', 'Les prix bas sont l’atout du magasin face au pure player.']
];
R.lexique.push(
  ['Transformation digitale', 'Intégration du numérique dans tout le fonctionnement de l’entreprise pour s’adapter aux nouveaux usages.', 'phygital'],
  ['Phygital', 'Stratégie qui relie le magasin physique et les outils numériques pour une expérience client fluide.', 'phygital'],
  ['Click and collect', 'Commande et paiement en ligne, retrait en magasin.', 'phygital'],
  ['Plateformisation', 'Transformation d’une activité en plateforme qui met en relation offreurs et demandeurs.', 'phygital']
);
;

// ===== data/management1-entrainement.js =====
// Management · Année 1 : QCM, essentiel, textes à trous, chasse à l'erreur et lexique (chargé après qcm.js et entrainement.js).

Object.assign(R.qcm, {
  'm1-recrutement': [
    ['Un rayon dispose de 145 h par semaine et en a besoin de 166 h. Quel est l’écart ?', ['21 h à couvrir', '311 h', '145 h', 'Aucun écart'], 'Heures nécessaires − heures disponibles = 166 − 145.'],
    ['CA HT 1 563 000 €, ratio conseillé 15 %. Budget minimum de personnel ?', ['234 450 €', '265 710 €', '211 005 €', '156 300 €'], '1 563 000 × 0,15.'],
    ['Le besoin est durable (21 h chaque semaine). Quel contrat écarter ?', ['Un CDD saisonnier', 'Un CDI à temps partiel', 'Un contrat d’apprentissage', 'Un contrat de professionnalisation'], 'Le CDD répond à un besoin temporaire, pas structurel.'],
    ['Principal atout du recrutement interne ?', ['Rapide, la personne connaît déjà l’entreprise', 'Apporter des idées neuves', 'Trouver un profil rare', 'Ne rien coûter du tout'], 'Mais il faut ensuite remplacer le poste libéré.'],
    ['Quel document décrit la personne idéale (formation, qualités) ?', ['Le profil de poste', 'La fiche de poste', 'L’annonce', 'Le contrat de travail'], 'La fiche de poste décrit le poste ; le profil, la personne.'],
    ['Le canal le plus utilisé par les recruteurs dans le cas Intersport ?', ['Les sites d’emploi', 'La presse papier', 'Les salons', 'Le bouche-à-oreille'], '91 % des recruteurs dans l’enquête citée.'],
    ['Depuis 2024, Pôle emploi s’appelle…', ['France Travail', 'APEC', 'Indeed', 'URSSAF'], 'Même mission : accompagner les demandeurs d’emploi et les recruteurs.']
  ],
  'm1-conflits': [
    ['Dans l’ordre, un conflit passe par…', ['Problème, malentendu, opposition, querelle', 'Querelle, opposition, problème, malentendu', 'Malentendu, problème, querelle, opposition', 'Opposition, problème, querelle, malentendu'], 'Plus on intervient tôt, plus c’est simple.'],
    ['Julien (diplômé) et Alice (15 ans d’expérience) se rejettent mutuellement. Type de conflit ?', ['D’identité', 'D’idéologie', 'De pouvoir', 'D’intérêt'], 'Ce qui définit chacun (diplôme, expérience) est remis en cause.'],
    ['Un conflit sur les horaires ou les vacances est un conflit…', ['D’intérêt', 'D’identité', 'D’idéologie', 'Organisationnel'], 'Un avantage est menacé.'],
    ['Un salarié se tait pour ne pas aggraver les choses. Son attitude ?', ['L’évitement', 'La confrontation', 'La collaboration', 'La manipulation'], 'Une attitude non coopérative : on fuit le conflit.'],
    ['L’attitude la plus favorable pour tous ?', ['La collaboration', 'L’acceptation', 'L’évitement', 'La contestation'], 'On construit ensemble une solution.'],
    ['Un tiers impose sa décision aux parties : c’est…', ['L’arbitrage', 'La médiation', 'La conciliation', 'L’entretien individuel'], 'La « sentence arbitrale » s’impose.'],
    ['Dans la méthode DESC, le S signifie…', ['Spécifier la solution', 'Sanctionner', 'Synthétiser', 'Se taire'], 'Décrire, Exprimer, Spécifier, Conséquences.'],
    ['Première étape de la démarche du manager face à un conflit ouvert ?', ['Des entretiens individuels', 'Une sanction', 'Une réunion avec toute l’équipe', 'Appeler un arbitre'], 'Chacun donne sa version séparément.']
  ],
  'm1-crise': [
    ['Une crise se distingue d’un conflit parce qu’elle…', ['Peut menacer la survie de l’entreprise', 'Ne concerne que deux salariés', 'Est toujours prévisible', 'Reste toujours interne'], 'Brutale, visible, urgente, vitale.'],
    ['Un bad buzz sur les réseaux sociaux est une crise…', ['Humaine, d’origine externe', 'Technique, d’origine interne', 'Financière, interne', 'Juridique, interne'], 'Elle vient de l’extérieur et touche l’image.'],
    ['Qui doit être informé en premier pendant une crise ?', ['Les salariés', 'Les journalistes', 'Les concurrents', 'Les fournisseurs'], 'Interne d’abord : informés, ils deviennent porte-parole.'],
    ['Air France 2018 : que se passe-t-il après le « non » au référendum ?', ['Le PDG démissionne', 'Les salaires baissent', 'L’entreprise est rachetée', 'Les grèves s’arrêtent aussitôt'], 'Jean-Marc Janaillac démissionne en mai 2018.'],
    ['Le médiateur doit avant tout être…', ['Neutre', 'Le supérieur des deux parties', 'Avocat de l’entreprise', 'Choisi par la direction seule'], 'Sans neutralité, une partie se sent lésée.'],
    ['Le stress naît d’un déséquilibre entre…', ['Contraintes perçues et ressources perçues', 'Salaire et prix', 'Clients et vendeurs', 'Objectif et CA'], 'Quand les contraintes dépassent les ressources qu’on pense avoir.'],
    ['Quelle mesure réduit les RPS ?', ['Donner les plannings à l’avance', 'Multiplier les contrôles', 'Supprimer les pauses', 'Augmenter les objectifs sans former'], 'La prévisibilité réduit le stress.']
  ],
  'm1-performance': [
    ['Atteindre l’objectif en utilisant peu de moyens, c’est être…', ['Efficient', 'Efficace seulement', 'Rentable', 'Productif'], 'Efficacité : atteindre l’objectif ; efficience : sans gaspiller.'],
    ['79 520 acheteurs pour 211 850 visiteurs. Taux de transformation ?', ['37,5 %', '26,6 %', '62,5 %', '2,66 %'], '79 520 ÷ 211 850 × 100.'],
    ['CA 12 000 € pour 400 tickets. Panier moyen ?', ['30 €', '48 €', '3 €', '300 €'], 'CA ÷ nombre de tickets.'],
    ['Taux de marque =', ['Marge ÷ prix de vente HT × 100', 'Marge ÷ coût d’achat HT × 100', 'PV HT ÷ coût d’achat', 'Marge ÷ CA TTC'], 'Le taux de marge se calcule sur le coût d’achat.'],
    ['Combien d’indicateurs au maximum dans un tableau de bord ?', ['Une dizaine', 'Une cinquantaine', 'Deux', 'Autant que possible'], 'Il doit rester synthétique.'],
    ['Les 3 temps du tableau de bord ?', ['Prévoir, mesurer, réagir', 'Vendre, encaisser, livrer', 'Recruter, former, évaluer', 'Lire, copier, archiver'], 'Objectifs, données, actions correctrices.'],
    ['3 départs dans l’année pour un effectif moyen de 12. Turn-over ?', ['25 %', '4 %', '36 %', '12 %'], '3 ÷ 12 × 100.']
  ]
});

Object.assign(R.essentiel, {
  'm1-recrutement': [
    'Chiffrer le besoin : heures nécessaires − heures disponibles, et budget = CA HT × ratio de charges de personnel conseillé.',
    'Choisir le mode (interne, externe, alternance, réseau) et un contrat adapté : besoin durable = CDI ou alternance, pas un CDD.',
    'Rédiger trois outils distincts : la fiche de poste (le poste), le profil (la personne), l’annonce (donner envie), puis diffuser sur les bons canaux.'
  ],
  'm1-conflits': [
    'Un conflit grandit : problème, malentendu, opposition, querelle. Il faut agir tôt.',
    '5 types : pouvoir, intérêt, identité, organisationnel, idéologie. Attitudes coopératives (acceptation, collaboration) ou non (évitement, contestation, manipulation, confrontation).',
    'Le manager mène des entretiens individuels, une rencontre commune, puis suit la solution. Sinon : médiation (les parties trouvent), conciliation (on propose), arbitrage (on impose). Pour recadrer : DESC.'
  ],
  'm1-crise': [
    'Une crise est brutale, incertaine, visible, urgente, et peut menacer la survie de l’entreprise.',
    'Elle se gère avant (préparer), pendant (clarifier, anticiper, agir) et après (bilan, image). On communique d’abord en interne.',
    'Les RPS naissent quand les contraintes dépassent les ressources : plannings tardifs, effectif réduit, pas de reconnaissance. Solutions : organiser, écouter, reconnaître, protéger.'
  ],
  'm1-performance': [
    'Performance = efficacité (atteindre l’objectif) + efficience (sans gaspiller). Objectif, moyens, résultat.',
    'Formules clés : panier moyen = CA ÷ tickets ; transformation = acheteurs ÷ visiteurs × 100 ; taux de marque = marge ÷ PV HT × 100 ; turn-over = départs ÷ effectif moyen × 100.',
    'Un tableau de bord est synthétique, pertinent, lisible, réactif et compris. Il sert à prévoir, mesurer et réagir.'
  ]
});

Object.assign(R.trous, {
  'm1-recrutement': [
    ['La fiche de poste décrit le ___, le profil décrit la personne.', 'poste', ['salaire', 'client', 'contrat']],
    ['Un besoin durable de 21 h par semaine justifie un contrat d’___ plutôt qu’un CDD.', 'apprentissage', ['intérim', 'essai', 'stage']],
    ['Le budget de personnel = CA HT × ___ de charges conseillé.', 'ratio', ['taux de TVA', 'panier', 'coefficient']]
  ],
  'm1-conflits': [
    ['Un conflit d’___ remet en cause ce qui définit la personne.', 'identité', ['intérêt', 'idéologie', 'pouvoir']],
    ['En ___, un tiers neutre aide les parties à trouver elles-mêmes la solution.', 'médiation', ['arbitrage', 'conciliation', 'sanction']],
    ['La méthode DESC : Décrire, Exprimer, Spécifier, ___.', 'Conséquences', ['Conclure', 'Sanctionner', 'Supprimer']]
  ],
  'm1-crise': [
    ['Pendant une crise, on informe d’abord les ___.', 'salariés', ['journalistes', 'concurrents', 'banques']],
    ['L’hyper-stress est l’aggravation du ___.', 'stress', ['conflit', 'chiffre d’affaires', 'turn-over']],
    ['Air France 2018 : après le référendum, le ___ démissionne.', 'PDG', ['syndicat', 'médiateur', 'pilote']]
  ],
  'm1-performance': [
    ['Atteindre l’objectif sans gaspiller de moyens, c’est l’___.', 'efficience', ['efficacité', 'effectif', 'évolution']],
    ['Taux de transformation = acheteurs ÷ ___ × 100.', 'visiteurs', ['tickets', 'vendeurs', 'articles']],
    ['Un bon tableau de bord est synthétique : une ___ d’indicateurs au plus.', 'dizaine', ['centaine', 'paire', 'cinquantaine']]
  ]
});

Object.assign(R.chasse, {
  'm1-recrutement': [
    ['Un besoin durable se couvre par un CDI ou une alternance.', 'Un besoin durable se couvre par un CDD saisonnier.'],
    ['Le profil de poste décrit les qualités du candidat idéal.', 'La fiche de poste décrit les qualités du candidat idéal.']
  ],
  'm1-conflits': [
    ['L’arbitre impose une décision aux parties.', 'Le médiateur impose une décision aux parties.'],
    ['Se taire pour ne pas aggraver, c’est de l’évitement.', 'Se taire pour ne pas aggraver, c’est de la confrontation.']
  ],
  'm1-crise': [
    ['En crise, on informe les salariés avant les médias.', 'En crise, on informe les médias avant les salariés.'],
    ['Le médiateur doit rester neutre.', 'Le médiateur défend la direction.']
  ],
  'm1-performance': [
    ['Le taux de marque se calcule sur le prix de vente HT.', 'Le taux de marque se calcule sur le coût d’achat HT.'],
    ['L’efficience, c’est atteindre l’objectif sans gaspiller.', 'L’efficience, c’est seulement atteindre l’objectif.']
  ]
});

R.lexique.push(
  ['Fiche de poste', 'Description du poste : intitulé, rattachement, missions, compétences, contrat.', 'm1-recrutement'],
  ['Profil de poste', 'Portrait du candidat idéal : formation, expérience, qualités.', 'm1-recrutement'],
  ['Climat relationnel', 'Ambiance qui ressort des relations et des interactions dans un groupe.', 'm1-conflits'],
  ['Médiation', 'Un tiers neutre aide les parties à trouver elles-mêmes une solution.', 'm1-conflits'],
  ['Conciliation', 'Des représentants des parties rapprochent les points de vue et proposent une solution.', 'm1-conflits'],
  ['Arbitrage', 'Un arbitre désigné impose une décision aux parties (sentence arbitrale).', 'm1-conflits'],
  ['Méthode DESC', 'Recadrer sans agresser : Décrire les faits, Exprimer son ressenti, Spécifier la solution, Conséquences positives.', 'm1-conflits'],
  ['Crise', 'Situation brutale et atypique, née de dysfonctionnements ou de conflits non gérés, qui peut menacer la survie de l’entreprise.', 'm1-crise'],
  ['RPS', 'Risques psychosociaux : stress, épuisement, harcèlement… qui menacent la santé mentale et physique des salariés.', 'm1-crise'],
  ['Efficience', 'Atteindre ses objectifs en utilisant le moins de moyens possible.', 'm1-performance'],
  ['KPI', 'Key Performance Indicator : indicateur clé de performance.', 'm1-performance'],
  ['Tableau de bord', 'Outil de pilotage qui rassemble une dizaine d’indicateurs comparés aux objectifs.', 'm1-performance']
);
;

// ===== data/drcv1-entrainement.js =====
// DRCV · Année 1 : QCM, essentiel, textes à trous, chasse à l'erreur et lexique (chargé après qcm.js et entrainement.js).

Object.assign(R.qcm, {
  'd1-veille': [
    ['La veille informationnelle est une démarche…', ['Régulière', 'Ponctuelle', 'Annuelle seulement', 'Réservée aux grandes entreprises'], 'On reste informé en continu, grâce à des alertes.'],
    ['La veille concurrentielle surveille…', ['L’offre : les concurrents', 'La demande : les clients', 'Les lois et l’économie', 'Les salariés'], 'Commerciale = demande, concurrentielle = offre, environnementale = PESTEL.'],
    ['BlackBerry est passé de 20 % à 0,3 % de parts de marché parce qu’il…', ['A raté le virage de l’écran tactile', 'A baissé ses prix', 'A été racheté par Apple', 'A arrêté la publicité'], 'L’iPhone sort en 2007, BlackBerry réagit trop tard.'],
    ['Kodak a fait faillite en…', ['2012', '1975', '1996', '2020'], 'Il avait pourtant inventé l’appareil photo numérique en 1975.'],
    ['Quel outil permet d’automatiser une veille ?', ['Google Alerts', 'Un SWOT', 'Une carte perceptuelle', 'Un tableau de bord'], 'Des alertes par mots-clés, reçues automatiquement.'],
    ['Dans la démarche mercatique, la veille intervient surtout lors de…', ['L’analyse du marché', 'La fixation du prix', 'L’encaissement', 'Le recrutement'], 'Avant de segmenter, de cibler et de bâtir le mix.']
  ],
  'd1-pestel': [
    ['Dans PESTEL, le L signifie…', ['Légal', 'Logistique', 'Local', 'Leader'], 'Les lois et les normes.'],
    ['L’inflation est une menace de type…', ['Économique', 'Politique', 'Sociologique', 'Légal'], 'Elle réduit le pouvoir d’achat.'],
    ['« Nos vendeurs sont bien formés » va dans…', ['Les forces d’un SWOT', 'Le PESTEL', 'Les opportunités', 'Les menaces'], 'C’est interne : le PESTEL ne parle que de l’extérieur.'],
    ['Le RGPD est un facteur…', ['Légal', 'Technologique', 'Environnemental', 'Économique'], 'Un règlement européen sur les données personnelles.'],
    ['Auchan Piéton répond surtout à l’attente de…', ['Proximité et gain de temps', 'Prix les plus bas', 'Grand parking', 'Ouverture la nuit'], 'Centre-ville, sans voiture, retrait rapide.'],
    ['Le PESTEL sert à repérer…', ['Les opportunités et les menaces externes', 'Les forces et faiblesses internes', 'Le CA des vendeurs', 'Les prix des fournisseurs'], 'Le contexte qu’on ne contrôle pas.']
  ],
  'd1-concurrence': [
    ['Pour un hypermarché, Amazon est un concurrent…', ['Indirect', 'Direct', 'Fournisseur', 'Partenaire'], 'Même besoin, autre façon de vendre.'],
    ['Quel outil place les enseignes sur deux axes (prix, qualité) ?', ['La carte perceptuelle', 'Le radar', 'Le SWOT', 'La grille de visite'], 'On y repère les places libres.'],
    ['Dans un SWOT, les opportunités sont…', ['Externes et positives', 'Internes et positives', 'Internes et négatives', 'Externes et négatives'], 'Souvent tirées du PESTEL.'],
    ['Visiter un concurrent en se faisant passer pour un client, c’est…', ['Le client mystère', 'Le benchmarking interne', 'Le merchandising', 'La prospection'], 'On remplit ensuite une grille de visite.'],
    ['Le concurrent le plus dangereux pour Auchan Saint-Herblain est…', ['Leclerc Atlantis', 'Super U', 'Maty', 'Boucheron'], 'CA local proche, prix agressifs, drive développé.'],
    ['Une étude de concurrence se termine par…', ['Des préconisations', 'Une facture', 'Un recrutement', 'Un inventaire'], 'Ce que ton magasin va changer.']
  ],
  'd1-epreuve': [
    ['Combien dure l’oral E5 ?', ['30 minutes', '10 minutes', '1 heure', '45 minutes'], '10 min de présentation, 20 min d’échanges.'],
    ['Combien de compétences doit-on illustrer en DRCV ?', ['4', '2', '6', '11'], 'Veille, études, vente omnicanale, relation client.'],
    ['Un objectif quantitatif est…', ['Chiffré', 'Une impression du client', 'Une qualité du vendeur', 'Toujours en euros'], 'Ex. analyser 3 concurrents, réaliser 20 ventes.'],
    ['Que faut-il éviter dans le diaporama ?', ['Des paragraphes à lire', 'Des logos', 'Un sommaire', 'Une charte graphique'], 'Le diaporama est visuel ; on regarde le jury.'],
    ['Quelle activité est conseillée pour la compétence « relation client » ?', ['Une étude de satisfaction', 'Un inventaire', 'Un plan de masse', 'Un calcul de TVA'], 'Questionnaire, analyse, préconisations.']
  ]
});

Object.assign(R.essentiel, {
  'd1-veille': [
    'La veille informationnelle est régulière et automatisée : rester informé en y passant le moins de temps possible.',
    '3 veilles : commerciale (la demande), concurrentielle (l’offre), environnementale (le PESTEL), sur tous les canaux.',
    'Enjeux : anticiper (BlackBerry, Kodak ont raté le virage), détecter opportunités et menaces, surveiller sa notoriété.'
  ],
  'd1-pestel': [
    'PESTEL : Politique, Économique, Sociologique, Technologique, Environnemental, Légal.',
    'On classe chaque fait externe en opportunité ou en menace, puis on en tire des actions.',
    'Le PESTEL ne parle que de l’extérieur ; les forces et faiblesses internes vont dans le SWOT.'
  ],
  'd1-concurrence': [
    'Concurrent direct : même offre, même clientèle. Indirect : même besoin, autre réponse.',
    'Outils : grille de visite, tableau comparatif, carte perceptuelle, radar, SWOT.',
    'Une étude de concurrence se conclut par des préconisations pour son unité commerciale.'
  ],
  'd1-epreuve': [
    'E5 (DRCV) et E6 (ADOC) : coefficient 3 chacune ; oral de 30 minutes, 10 de présentation et 20 d’échanges.',
    '4 compétences, au moins une fiche d’activité chacune : veille, études, vente omnicanale, relation client.',
    'Fiche : compétence, date et durée, contexte, objectifs quanti et quali, autonomie, méthode, résultats analysés.'
  ]
});

Object.assign(R.trous, {
  'd1-veille': [
    ['La veille concurrentielle porte sur l’___.', 'offre', ['demande', 'environnement', 'équipe']],
    ['Kodak a fait faillite en ___ après avoir raté le numérique.', '2012', ['1975', '2008', '2020']],
    ['La veille doit couvrir tous les canaux : on parle de veille ___.', 'omnicanale', ['locale', 'ponctuelle', 'interne']]
  ],
  'd1-pestel': [
    ['Le PESTEL repère les opportunités et les ___ externes.', 'menaces', ['forces', 'faiblesses', 'ventes']],
    ['La hausse des prix de l’énergie est un facteur ___.', 'économique', ['politique', 'légal', 'sociologique']],
    ['Les forces internes vont dans un ___, pas dans un PESTEL.', 'SWOT', ['radar', 'bilan', 'planning']]
  ],
  'd1-concurrence': [
    ['Un concurrent qui répond au même besoin autrement est ___.', 'indirect', ['direct', 'fournisseur', 'leader']],
    ['La carte ___ place les enseignes sur deux axes.', 'perceptuelle', ['mentale', 'de fidélité', 'routière']],
    ['On remplit une grille de ___ chez chaque concurrent.', 'visite', ['salaire', 'stock', 'caisse']]
  ],
  'd1-epreuve': [
    ['L’oral E5 dure ___ minutes.', '30', ['10', '20', '60']],
    ['Un objectif chiffré est un objectif ___.', 'quantitatif', ['qualitatif', 'personnel', 'collectif']],
    ['Chaque compétence est illustrée par au moins une fiche d’___.', 'activité', ['identité', 'inventaire', 'adhésion']]
  ]
});

Object.assign(R.chasse, {
  'd1-veille': [
    ['La veille est une démarche régulière.', 'La veille est une démarche ponctuelle.'],
    ['La veille commerciale surveille la demande.', 'La veille commerciale surveille les lois.']
  ],
  'd1-pestel': [
    ['Le PESTEL analyse l’environnement externe.', 'Le PESTEL analyse les forces internes.'],
    ['Le L de PESTEL signifie légal.', 'Le L de PESTEL signifie logistique.']
  ],
  'd1-concurrence': [
    ['Leclerc est un concurrent direct d’Auchan.', 'Leclerc est un concurrent indirect d’Auchan.'],
    ['Les menaces du SWOT sont externes.', 'Les menaces du SWOT sont internes.']
  ],
  'd1-epreuve': [
    ['La présentation dure 10 minutes, les questions 20.', 'La présentation dure 20 minutes, les questions 10.'],
    ['Le diaporama doit être visuel.', 'Le diaporama doit reprendre tout le texte de l’oral.']
  ]
});

R.lexique.push(
  ['Veille informationnelle', 'Actions régulières et automatisées pour rester informé sur le marché en y passant le moins de temps possible.', 'd1-veille'],
  ['Mercatique', 'Méthodes pour construire l’offre selon les attentes des consommateurs et la vendre avec profit (marketing).', 'd1-veille'],
  ['Macro-environnement', 'Contexte général (économie, lois, technologies, société) que l’entreprise ne contrôle pas.', 'd1-pestel'],
  ['PESTEL', 'Analyse des facteurs Politiques, Économiques, Sociologiques, Technologiques, Environnementaux et Légaux.', 'd1-pestel'],
  ['E-réputation', 'Image d’une entreprise sur Internet : avis, notes, réseaux sociaux.', 'd1-pestel'],
  ['Concurrent indirect', 'Entreprise qui répond au même besoin avec une offre ou un mode de vente différent.', 'd1-concurrence'],
  ['Carte perceptuelle', 'Graphique à deux axes qui positionne les enseignes selon la perception des clients.', 'd1-concurrence'],
  ['SWOT', 'Forces, faiblesses (internes), opportunités, menaces (externes).', 'd1-concurrence'],
  ['Fiche d’activité', 'Compte rendu d’une activité menée en entreprise pour prouver une compétence à l’examen.', 'd1-epreuve']
);
;

// ===== data/adoc1-entrainement.js =====
// ADOC · nouvelles fiches (année 1 et année 2) : QCM, essentiel, textes à trous, chasse à l'erreur et lexique (chargé après qcm.js et entrainement.js).

Object.assign(R.qcm, {
  'o1-marche': [
    ['Les autres salles de fitness forment, pour une salle de sport, le marché…', ['Principal', 'Environnant', 'Support', 'Générique'], 'Des produits semblables : les concurrents directs.'],
    ['Les tenues et chaussures de sport forment le marché…', ['Support', 'Principal', 'Générique', 'Amont'], 'Les produits nécessaires pour utiliser le produit.'],
    ['Une seule entreprise sans vraie alternative, c’est…', ['Un monopole', 'Une concurrence', 'Un oligopole', 'Un marché support'], 'Quelques entreprises = oligopole ; beaucoup = concurrence.'],
    ['Le marché passe de 425 à 450. Le taux d’évolution est de…', ['+5,88 %', '+5,56 %', '+25 %', '+0,94 %'], '25 ÷ 425 × 100 : on divise par la valeur de départ.'],
    ['Coca-Cola contre Pepsi, c’est une concurrence…', ['Intermarque', 'Intramarque', 'Interproduit', 'Intersectorielle'], 'Deux marques, le même produit.'],
    ['PDM de l’entreprise 25 %, PDM du leader 50 %. La PDM relative vaut…', ['0,5', '2', '25 %', '75 %'], '25 ÷ 50. Supérieure à 1, on est leader.'],
    ['Le marché potentiel = consommateurs actuels +…', ['Non-consommateurs relatifs', 'Non-consommateurs absolus', 'Concurrents', 'Prescripteurs'], 'Ceux qui pourraient acheter mais ne le font pas encore.'],
    ['Le médecin qui conseille de faire du sport est…', ['Prescripteur', 'Acheteur', 'Décideur', 'Consommateur'], 'Il recommande, sans acheter.']
  ],
  'o1-gamme': [
    ['Toutes les références proposées dans un point de vente, c’est…', ['L’assortiment', 'La gamme', 'La ligne', 'Le linéaire'], 'La gamme est côté fabricant, l’assortiment côté magasin.'],
    ['La largeur d’un assortiment, c’est le nombre de…', ['Besoins (familles) couverts', 'Références par besoin', 'Clients', 'Rayons vides'], 'La profondeur = le nombre de références par besoin.'],
    ['Un magasin spécialisé a un assortiment plutôt…', ['Étroit et profond', 'Large et court', 'Large et profond', 'Étroit et court'], 'Peu de familles, beaucoup de choix dans chacune.'],
    ['Une barre protéinée chocolat 60 g est…', ['Une référence', 'Une gamme', 'Une ligne', 'Un assortiment'], 'Un article précis avec son code.'],
    ['Chez MyGym360, la gamme principale est…', ['Les services', 'La nutrition', 'Le textile', 'Les accessoires'], 'Abonnements, coaching, programmes : les produits sont un complément.']
  ],
  'o1-emerch': [
    ['L’e-merchandising sert à…', ['Mettre en valeur les produits en ligne', 'Ranger la réserve', 'Calculer la TVA', 'Recruter des vendeurs'], 'Le merchandising du site.'],
    ['2 000 visiteurs, 50 commandes : le taux de conversion est de…', ['2,5 %', '25 %', '40 %', '0,25 %'], '50 ÷ 2 000 × 100.'],
    ['Quelle est la première étape du tunnel de conversion ?', ['Attraction', 'Paiement', 'Décision', 'Confirmation'], 'Le visiteur arrive par une pub, un réseau social, un moteur.'],
    ['Cause fréquente d’abandon de panier :', ['Des frais de port découverts à la fin', 'Trop de photos', 'Des avis clients', 'Un paiement sécurisé'], 'Il faut annoncer les frais tôt.'],
    ['Une animation commerciale vise d’abord à…', ['Créer du trafic et donner envie d’acheter', 'Baisser les prix', 'Réduire le stock de sécurité', 'Remplacer les vendeurs'], 'Elle renforce aussi l’image et la satisfaction.']
  ],
  'o2-espace': [
    ['Dans une supérette, les produits de nécessité se placent plutôt…', ['Au fond, en zone froide', 'À l’entrée', 'À la caisse', 'En vitrine'], 'Le client traverse tout le magasin pour les trouver.'],
    ['Près de la caisse, on place…', ['Les produits d’impulsion', 'Les produits lourds', 'La crèmerie', 'L’hygiène'], 'Bonbons, piles, petits prix.'],
    ['Sur une carte de chaleur, le bleu indique…', ['Une zone froide, peu visitée', 'Une zone très visitée', 'La caisse', 'La réserve'], 'Rouge = zone chaude.'],
    ['Kiabi utilise un parfum propre à la marque : c’est…', ['Une signature olfactive', 'Une PLV', 'Un facing', 'Une tête de gondole'], 'Le marketing olfactif crée un souvenir.'],
    ['Maisons du Monde a choisi une implantation…', ['Libre', 'En épi', 'En grille', 'En ligne droite'], 'Des univers le long d’un parcours sinueux.'],
    ['Le mobilier de la supérette coûte 2 430,56 € HT pour un budget de 3 000 €. Il reste…', ['569,44 €', '430,56 €', '669,44 €', '0 €'], '3 000 − 2 430,56.']
  ],
  'o2-ethic': [
    ['Coût de revient 16,61 €, marge 27,6 % du coût. Le prix HT est de…', ['21,19 €', '20,19 €', '22,36 €', '4,58 €'], '16,61 + 16,61 × 0,276.'],
    ['Les épices sont soumises à une TVA de…', ['5,5 %', '20 %', '10 %', '2,1 %'], 'Produits alimentaires : taux réduit.'],
    ['Un pot de 60 g à 6,50 €, ramené à 40 g, coûte…', ['4,33 €', '9,75 €', '4,50 €', '2,60 €'], '6,50 × 40 ÷ 60.'],
    ['Le prix psychologique est le prix où…', ['Le refus total est le plus faible', 'Les deux courbes se croisent', 'Le prix est le plus bas', 'La marge est la plus forte'], 'Ici 22 € : 70,7 % de refus.'],
    ['Fixer un prix proche de celui des concurrents, c’est…', ['L’alignement', 'L’écrémage', 'La pénétration', 'Le prix d’appel'], 'Écrémage = prix haut ; pénétration = prix bas.'],
    ['Un fabricant peut, pour le prix de revente en épicerie,…', ['Seulement conseiller un prix', 'Imposer un prix', 'Interdire les promotions', 'Fixer un prix minimum'], 'Le prix imposé est interdit.']
  ]
});

Object.assign(R.essentiel, {
  'o1-marche': [
    'Autour d’un produit : marché principal (concurrents directs), environnant, support, générique, complémentaire, amont et aval.',
    'Taux d’évolution = (arrivée − départ) ÷ départ × 100. PDM en volume, en valeur, et relative (÷ PDM du leader).',
    'Marché potentiel = consommateurs + non-consommateurs relatifs. Acteurs : prescripteur, influenceur, décideur, acheteur, consommateur.'
  ],
  'o1-gamme': [
    'Gamme > ligne > référence. L’assortiment = les références réellement proposées par le magasin.',
    'Largeur = nombre de besoins couverts ; profondeur = nombre de références par besoin.',
    'Justifier un assortiment : la clientèle, la taille du point de vente, les prix, la gestion du stock.'
  ],
  'o1-emerch': [
    'L’e-merchandising met en valeur les produits en ligne : expérience, navigation, confiance, conversion.',
    'Tunnel : attraction, découverte, intérêt, décision, paiement, confirmation.',
    'Taux de conversion = commandes ÷ visiteurs × 100 ; on lutte contre l’abandon de panier.'
  ],
  'o2-espace': [
    'Placer selon les flux : nécessité au fond, impulsion à la caisse, produits à valoriser en zone chaude.',
    'La carte de chaleur repère les zones froides ; on les réchauffe avec produits d’appel, animation, PLV, lumière.',
    'L’ambiance joue sur les 5 sens ; l’implantation libre et la théâtralisation inspirent et font revenir.'
  ],
  'o2-ethic': [
    'Par les coûts : coût de revient + marge = prix HT, puis la TVA (5,5 % pour les épices).',
    'Par la concurrence : ramener à la même quantité ; alignement, écrémage ou pénétration.',
    'Prix psychologique : là où le refus total est le plus faible. Interdits : revente à perte, prix imposé.'
  ]
});

Object.assign(R.trous, {
  'o1-marche': [
    ['Pour un taux d’évolution, on divise toujours par la valeur de ___.', 'départ', ['arrivée', 'moyenne', 'référence']],
    ['Quelques entreprises qui se partagent un marché forment un ___.', 'oligopole', ['monopole', 'cartel', 'réseau']],
    ['Une PDM relative supérieure à 1 signifie que l’entreprise est ___.', 'leader', ['suiveuse', 'en perte', 'nouvelle']]
  ],
  'o1-gamme': [
    ['Le nombre de références par besoin mesure la ___ de l’assortiment.', 'profondeur', ['largeur', 'longueur', 'hauteur']],
    ['Une supérette a un assortiment large mais ___.', 'court', ['profond', 'étroit', 'vide']]
  ],
  'o1-emerch': [
    ['Le taux de ___ = commandes ÷ visiteurs × 100.', 'conversion', ['marque', 'remise', 'rotation']],
    ['Un client qui remplit son panier puis part sans payer : c’est l’___ de panier.', 'abandon', ['oubli', 'erreur', 'annulation']]
  ],
  'o2-espace': [
    ['Sur une carte de chaleur, le rouge indique une zone ___.', 'chaude', ['froide', 'interdite', 'vide']],
    ['Un parfum propre à une marque est une signature ___.', 'olfactive', ['visuelle', 'sonore', 'graphique']]
  ],
  'o2-ethic': [
    ['Le prix psychologique est là où le refus total est le plus ___.', 'faible', ['élevé', 'stable', 'variable']],
    ['Un distributeur ne peut pas revendre en dessous de son prix d’achat : c’est l’interdiction de la revente à ___.', 'perte', ['crédit', 'prime', 'domicile']]
  ]
});

Object.assign(R.chasse, {
  'o1-marche': [
    ['Un monopole : une seule entreprise sur le marché.', 'Un monopole : beaucoup de vendeurs et d’acheteurs.'],
    ['Coca-Cola contre Pepsi est une concurrence intermarque.', 'Coca-Cola contre Pepsi est une concurrence interproduit.']
  ],
  'o1-gamme': [
    ['La largeur compte le nombre de besoins couverts.', 'La largeur compte le nombre de références par besoin.']
  ],
  'o1-emerch': [
    ['Le taux de conversion divise les commandes par les visiteurs.', 'Le taux de conversion divise les visiteurs par les commandes.']
  ],
  'o2-espace': [
    ['Les produits de nécessité se placent au fond du magasin.', 'Les produits de nécessité se placent juste à l’entrée.']
  ],
  'o2-ethic': [
    ['Le prix psychologique minimise le refus total.', 'Le prix psychologique est le croisement des deux courbes.'],
    ['Un fabricant peut conseiller un prix de revente.', 'Un fabricant peut imposer un prix de revente.']
  ]
});

R.lexique.push(
  ['Marché environnant', 'Produits différents qui répondent au même besoin que le produit étudié.', 'o1-marche'],
  ['Marché support', 'Produits nécessaires pour utiliser le produit étudié.', 'o1-marche'],
  ['Part de marché relative', 'PDM de l’entreprise divisée par celle de son principal concurrent ; au-dessus de 1, elle est leader.', 'o1-marche'],
  ['Non-consommateur relatif', 'Personne qui pourrait acheter le produit mais ne le fait pas encore.', 'o1-marche'],
  ['Profondeur d’assortiment', 'Nombre de références proposées pour un même besoin.', 'o1-gamme'],
  ['Largeur d’assortiment', 'Nombre de besoins (familles) couverts par l’assortiment.', 'o1-gamme'],
  ['Tunnel de conversion', 'Parcours du visiteur d’un site, de son arrivée jusqu’au paiement.', 'o1-emerch'],
  ['Taux de conversion', 'Commandes divisées par visiteurs, × 100 : l’équivalent en ligne du taux de transformation.', 'o1-emerch'],
  ['Carte de chaleur', 'Image du magasin colorée selon le passage des clients : rouge = zone chaude, bleu = zone froide.', 'o2-espace'],
  ['Marketing olfactif', 'Diffusion d’odeurs en magasin pour créer une ambiance et un souvenir de marque.', 'o2-espace'],
  ['Implantation libre', 'Univers répartis le long d’un parcours sinueux, sans allées droites.', 'o2-espace'],
  ['Prix psychologique', 'Prix pour lequel la part de clients qui refusent d’acheter (trop cher ou trop bon marché) est la plus faible.', 'o2-ethic'],
  ['Prix d’alignement', 'Prix fixé au niveau de celui des concurrents.', 'o2-ethic']
);
;

// ===== data/gestion1-entrainement.js =====
// Gestion · Année 1 : QCM, essentiel, textes à trous, chasse à l'erreur et lexique (chargé après qcm.js et entrainement.js).

Object.assign(R.qcm, {
  'g1-cycles': [
    ['Un emprunt bancaire relève du cycle…', ['De financement', 'D’investissement', 'D’exploitation', 'De vente'], 'Trouver l’argent : long terme.'],
    ['Acheter, stocker et vendre, c’est le cycle…', ['D’exploitation', 'D’investissement', 'De financement', 'De vie'], 'L’activité courante, à court terme.'],
    ['Une activité commerciale revend ses marchandises…', ['Sans les transformer', 'Après transformation', 'Sans jamais les stocker', 'Uniquement en ligne'], 'L’industrie transforme ; le commerce revend en l’état.'],
    ['Le paiement d’une livraison est un flux…', ['Financier', 'Physique', 'Logistique', 'Commercial'], 'La contrepartie en argent du flux physique.'],
    ['Quel document prouve la livraison ?', ['Le bon de livraison', 'Le devis', 'Le bon de commande', 'L’avoir'], 'Signé, il sert de preuve en cas de litige.'],
    ['Quel document annule tout ou partie d’une facture ?', ['L’avoir', 'Le devis', 'Le bon de livraison', 'La traite'], 'Retour, erreur ou remise après coup.'],
    ['L’indemnité forfaitaire pour frais de recouvrement est de…', ['40 €', '30 €', '15 €', '100 €'], 'Obligatoire sur les factures entre professionnels.'],
    ['Une facture se conserve…', ['10 ans', '1 an', '3 ans', '30 ans'], 'Sur papier ou en numérique.']
  ],
  'g1-bilan': [
    ['FRNG =', ['Ressources stables − emplois stables', 'Actif circulant − passif circulant', 'FRNG − BFR', 'Capitaux propres ÷ dettes'], 'Ce qui reste du long terme pour financer l’exploitation.'],
    ['BFR =', ['Stocks + créances − dettes fournisseurs', 'Ressources stables − emplois stables', 'Disponibilités − découverts', 'CA − achats'], 'L’argent avancé pour le cycle d’exploitation.'],
    ['FRNG 4 289, BFR 1 960. La trésorerie nette vaut…', ['2 329', '6 249', '−2 329', '1 960'], 'TN = FRNG − BFR.'],
    ['Une hausse des dettes fournisseurs fait…', ['Baisser le BFR', 'Monter le BFR', 'Monter le FRNG', 'Baisser la trésorerie'], 'Payer plus tard, c’est avancer moins d’argent.'],
    ['FRNG positif mais inférieur au BFR : la trésorerie est…', ['Négative : découvert', 'Positive', 'Nulle', 'Impossible à calculer'], 'Équilibre à long terme, mais tension à court terme.'],
    ['Le ratio ressources stables ÷ emplois stables doit être…', ['Supérieur à 1', 'Inférieur à 1', 'Égal à 0', 'Négatif'], 'Les investissements doivent être financés par du long terme.'],
    ['Le bilan fonctionnel classe les postes en…', ['Emplois et ressources', 'Actif et passif seulement', 'Charges et produits', 'Ventes et achats'], 'Pour voir d’où vient l’argent et à quoi il sert.']
  ],
  'g1-marge': [
    ['PA HT 20 €, PV HT 35 €. Le taux de marge est de…', ['75 %', '42,86 %', '15 %', '175 %'], '15 ÷ 20 × 100.'],
    ['PA HT 20 €, PV HT 35 €. Le taux de marque est de…', ['42,86 %', '75 %', '57 %', '15 %'], '15 ÷ 35 × 100.'],
    ['PV HT 28 €, TVA 5,5 %. Le PV TTC est de…', ['29,54 €', '33,60 €', '28,55 €', '26,54 €'], '28 × 1,055.'],
    ['PA HT 5 €, taux de marge visé 80 %. Le PV HT est de…', ['9 €', '4 €', '6,25 €', '25 €'], '5 × 1,80.'],
    ['Le taux de marque se calcule sur…', ['Le prix de vente HT', 'Le prix d’achat HT', 'Le prix TTC', 'La marge globale'], 'Taux de marge : sur le prix d’achat.']
  ]
});

Object.assign(R.essentiel, {
  'g1-cycles': [
    '3 cycles : financement et investissement (long terme), exploitation (court terme).',
    'Commerce : acheter, stocker, revendre sans transformer. Services : pas de stock.',
    'Devis, bon de commande, bon de livraison, facture (obligatoire entre pros, gardée 10 ans), avoir.'
  ],
  'g1-bilan': [
    'FRNG = ressources stables − emplois stables ; BFR = stocks + créances − dettes fournisseurs.',
    'Trésorerie nette = FRNG − BFR : positive si le FRNG couvre le BFR, sinon découvert.',
    'Ressources stables ÷ emplois stables supérieur à 1 ; dettes financières ÷ capitaux propres inférieur à 1.'
  ],
  'g1-marge': [
    'Marge = PV HT − PA HT ; taux de marge = marge ÷ PA HT ; taux de marque = marge ÷ PV HT.',
    'PV TTC = PV HT × (1 + TVA) ; PV HT pour un taux de marge visé = PA HT × (1 + taux).',
    'Le taux de marque est toujours plus petit que le taux de marge.'
  ]
});

Object.assign(R.trous, {
  'g1-cycles': [
    ['Le cycle d’___ regroupe les achats, le stockage et les ventes.', 'exploitation', ['investissement', 'financement', 'production']],
    ['Le document qui annule une facture est l’___.', 'avoir', ['acompte', 'escompte', 'agio']],
    ['La facture est obligatoire entre ___.', 'professionnels', ['particuliers', 'voisins', 'salariés']]
  ],
  'g1-bilan': [
    ['Trésorerie nette = FRNG − ___.', 'BFR', ['CA', 'TVA', 'stocks']],
    ['Quand le BFR est négatif, on parle de ___ en fonds de roulement.', 'ressource', ['besoin', 'dette', 'perte']],
    ['Une trésorerie négative oblige à un ___ bancaire.', 'découvert', ['virement', 'dépôt', 'chèque']]
  ],
  'g1-marge': [
    ['Le taux de marge se calcule sur le prix d’___ HT.', 'achat', ['vente', 'appel', 'usine']],
    ['Avec 15 € de marge sur 35 € de PV HT, le taux de marque est de ___ %.', '42,86', ['75', '57,14', '15']]
  ]
});

Object.assign(R.chasse, {
  'g1-cycles': [
    ['Le cycle d’investissement est un cycle long.', 'Le cycle d’investissement est un cycle court.'],
    ['L’indemnité forfaitaire de recouvrement est de 40 €.', 'L’indemnité forfaitaire de recouvrement est de 30 €.']
  ],
  'g1-bilan': [
    ['Une hausse des stocks augmente le BFR.', 'Une hausse des stocks diminue le BFR.'],
    ['Trésorerie nette = FRNG − BFR.', 'Trésorerie nette = BFR − FRNG.']
  ],
  'g1-marge': [
    ['Taux de marque = marge ÷ PV HT × 100.', 'Taux de marque = marge ÷ PA HT × 100.']
  ]
});

R.lexique.push(
  ['Cycle d’exploitation', 'Opérations courantes de l’UC (achats, stockage, ventes) : cycle court.', 'g1-cycles'],
  ['Flux financier', 'Mouvement d’argent, contrepartie d’un flux physique de biens ou de services.', 'g1-cycles'],
  ['Avoir', 'Document du fournisseur qui annule tout ou partie d’une facture.', 'g1-cycles'],
  ['Lettre de change', 'Traite : le fournisseur ordonne au client de payer à une date fixée (paiement à crédit).', 'g1-cycles'],
  ['Bilan fonctionnel', 'Bilan classé en emplois et ressources selon les cycles, pour analyser le financement.', 'g1-bilan'],
  ['FRNG', 'Fonds de roulement net global : ressources stables − emplois stables.', 'g1-bilan'],
  ['BFR', 'Besoin en fonds de roulement : stocks + créances − dettes d’exploitation ; l’argent avancé pour l’exploitation.', 'g1-bilan'],
  ['Trésorerie nette', 'FRNG − BFR, ou disponibilités − concours bancaires courants.', 'g1-bilan'],
  ['Autonomie financière', 'Dettes financières ÷ capitaux propres : à garder sous 1.', 'g1-bilan']
);
;

// ===== data/cultureg-entrainement.js =====
// Culture G et Anglais année 1 : QCM, essentiel, textes à trous, chasse à l'erreur et lexique (chargé après qcm.js et entrainement.js).

Object.assign(R.qcm, {
  'cg-concepts': [
    ['« Inventer pour dire une vérité » : c’est…', ['Le mentir-vrai', 'Le canular', 'L’effet de réel', 'La vraisemblance'], 'Aragon, 1980 : le faux est le moyen, le vrai est le but.'],
    ['« Le vrai peut quelquefois n’être pas vraisemblable » est de…', ['Boileau', 'Barthes', 'Coleridge', 'Aragon'], 'L’Art poétique, 1674.'],
    ['Le baromètre de Flaubert illustre…', ['L’effet de réel', 'Le canular', 'Le mentir-vrai', 'La suspension consentie'], 'Barthes, 1968 : un détail inutile qui fait « réel ».'],
    ['« Je sais que c’est faux, mais j’accepte d’y croire » : c’est…', ['La suspension consentie de l’incrédulité', 'La vraisemblance', 'Le canular', 'L’effet de réel'], 'Coleridge, 1817 : un contrat avec le public.'],
    ['Ce qui distingue un canular d’une fiction, c’est…', ['L’absence de consentement du public', 'Le nombre de spectateurs', 'Le support (radio)', 'La durée'], 'Mêmes outils, mais le public n’a rien accepté.'],
    ['Romain Gary a obtenu un second Goncourt sous le nom de…', ['Émile Ajar', 'Orson Welles', 'Louis Aragon', 'Christof'], 'En 1975, révélé après sa mort.'],
    ['Une promo à −90 % qui paraît suspecte illustre…', ['La vraisemblance', 'Le mentir-vrai', 'L’effet de réel', 'Le canular'], 'Trop beau pour être crédible.']
  ],
  'cg-truman': [
    ['Seahaven est en réalité…', ['Un plateau de télévision', 'Une île réelle', 'Un rêve de Truman', 'Une ville abandonnée'], 'Tout le monde est acteur, sauf Truman.'],
    ['« Bonjour, bonsoir et bonne nuit ! » illustre…', ['L’effet de réel', 'Le canular', 'La vraisemblance', 'Le mentir-vrai'], 'Un tic de langage inutile à l’histoire qui rend Truman réel.'],
    ['Ce qui finit par alerter Truman, c’est…', ['L’excès de perfection de Seahaven', 'Une lettre anonyme', 'Un journal télévisé', 'Sa femme qui avoue'], 'Sourires permanents, voisins qui répètent les mêmes phrases.'],
    ['Les téléspectateurs du show illustrent…', ['La suspension consentie de l’incrédulité', 'Le canular', 'L’effet de réel', 'La vraisemblance'], 'Ils savent que c’est faux et pleurent quand même.'],
    ['Pourquoi peut-on parler de canular pour Truman ?', ['Il n’a jamais consenti', 'Le film est une comédie', 'Christof est acteur', 'Le show est gratuit'], 'Le héros ignore qu’il est dans l’œuvre.']
  ],
  'cg-information': [
    ['Le Listenbourg est…', ['Un pays inventé sur Twitter en 2022', 'Un micro-État réel', 'Une marque de bière', 'Une région d’Espagne'], 'Une blague pour se moquer des Américains, devenue virale.'],
    ['Une vidéo truquée par l’IA qui fait parler quelqu’un s’appelle…', ['Un deepfake', 'Un canular radio', 'Un greenwashing', 'Un spam'], 'Voix et visage imités.'],
    ['Pour retrouver l’origine d’une photo, on fait…', ['Une recherche d’image inversée', 'Une capture d’écran', 'Un like', 'Un repartage'], 'On retrouve la photo d’origine et sa date.'],
    ['Pourquoi une fausse info paraît-elle de plus en plus vraie ?', ['Plus elle circule, plus elle semble crédible', 'Elle est corrigée par les médias', 'Elle vieillit', 'Elle est payante'], 'C’est la boucle du partage.']
  ],
  'cg-methode': [
    ['« Faut-il… ? » appelle plutôt un plan…', ['Dialectique', 'Thématique', 'Chronologique', 'Comparatif'], 'Oui / mais / dépassement.'],
    ['L’épreuve de culture générale dure…', ['3 heures', '4 heures', '2 heures', '1 heure'], 'Depuis la réforme de 2023 ; l’ancienne synthèse en 4 heures n’existe plus.'],
    ['La partie 1 de l’épreuve, ce sont…', ['2 à 4 questions sur un corpus de documents', 'Une synthèse de documents', 'Un QCM', 'Une dissertation'], 'Notée sur 10, comme l’essai.'],
    ['Dans l’essai, on…', ['Prend position et argumente avec ses exemples', 'Résume les documents sans avis', 'Recopie le corpus', 'Répond par oui ou non'], 'Un sujet au choix parmi deux.'],
    ['Une introduction commence par…', ['Une accroche', 'La conclusion', 'Un exemple personnel', 'La problématique'], 'Accroche, problématique, annonce du plan.']
  ],
  'cg1-art': [
    ['Dans Kim, Eminem…', ['Raconte une fiction pour comprendre l’horreur', 'Fait l’apologie du meurtre', 'Défend une loi', 'Écrit une tribune'], 'Censurer, c’est confondre fiction et réalité.'],
    ['Freeze Corleone a été condamné en 2026 pour…', ['Apologie du terrorisme', 'Plagiat', 'Fraude fiscale', 'Diffamation d’un rappeur'], 'Des paroles faisant référence à l’attentat de Nice.'],
    ['Une tribune, c’est…', ['Une opinion défendue au nom de l’auteur', 'Une histoire inventée', 'Un personnage', 'Un décor'], 'Contrairement à la fiction.']
  ],
  'an1-accueil': [
    ['« C’est de la part de qui ? » se dit…', ['May I ask who’s calling?', 'Who are you?', 'What is your name part?', 'Who speaks?'], 'Poli et standard au téléphone.'],
    ['« Je vous le passe » se dit…', ['I’ll put you through', 'I give you him', 'I pass you', 'I call him'], 'To put through = transférer un appel.'],
    ['Au téléphone, pour se présenter, on dit…', ['Léa speaking', 'I am Léa', 'Me, Léa', 'Here Léa is'], 'Ou « This is Léa ».'],
    ['Fitting room signifie…', ['Cabine d’essayage', 'Salle de sport', 'Réserve', 'Caisse'], 'Till / checkout = caisse.'],
    ['Appointment signifie…', ['Rendez-vous', 'Réunion', 'Rendement', 'Nomination seulement'], 'Meeting = réunion.']
  ],
  'an1-recrutement': [
    ['Cover letter signifie…', ['Lettre de motivation', 'Lettre de licenciement', 'Couverture', 'CV'], 'CV = CV (UK) ou résumé (US).'],
    ['Un CDI se dit…', ['Permanent contract', 'Fixed-term contract', 'Trial period', 'Part-time'], 'CDD = fixed-term contract.'],
    ['Actually signifie…', ['En fait', 'Actuellement', 'Activement', 'Réellement actif'], 'Actuellement = currently.'],
    ['Faire une liste restreinte de candidats se dit…', ['To shortlist', 'To shortcut', 'To list down', 'To hire'], 'Après le tri des applications.']
  ],
  'an1-reseau': [
    ['Le réseau professionnel par excellence est…', ['LinkedIn', 'Snapchat', 'TikTok', 'Pinterest'], 'Recruter, chercher un emploi, contacter des partenaires.'],
    ['Quelle phrase est correcte ?', ['I would like to work in sales.', 'I would to like work in sales.', 'I would liked to work.', 'I like would to work.'], 'Would + verbe sans to.'],
    ['Pour conseiller, on utilise…', ['Should', 'Would', 'Could', 'Might not'], 'You should update your profile.'],
    ['Une formule de fin de message professionnel :', ['Best regards', 'See ya', 'Bye bye', 'Love'], 'Ou Kind regards.']
  ],
  'an1-business': [
    ['Red tape signifie…', ['La paperasse administrative', 'Le tapis rouge', 'Une grève', 'Un impôt'], 'Un frein pour créer une entreprise.'],
    ['Upskilling signifie…', ['Montée en compétences', 'Licenciement', 'Promotion de vente', 'Automatisation'], 'Se former pour s’adapter.'],
    ['Pour introduire l’argument contraire :', ['On the other hand', 'For example', 'To sum up', 'Firstly'], 'On the one hand… on the other hand.']
  ]
});

Object.assign(R.essentiel, {
  'cg-concepts': [
    'Mentir-vrai (Aragon) : inventer pour dire vrai. Vraisemblance (Boileau) : crédible ne veut pas dire vrai.',
    'Effet de réel (Barthes) : le détail inutile qui fait réel. Suspension consentie (Coleridge) : j’accepte d’y croire.',
    'Canular (Welles 1938, Gary-Ajar 1975) : les outils de la fiction sans le consentement du public.'
  ],
  'cg-truman': [
    'Seahaven est un plateau de télévision : tout est faux, sauf Truman.',
    'Chaque concept a sa citation : « rien de faux chez Truman lui-même », « bonjour, bonsoir et bonne nuit »…',
    'Truman n’a jamais consenti : Christof, artiste ou manipulateur ?'
  ],
  'cg-information': [
    'Le faux circule par les réseaux, les deepfakes, le greenwashing et les faux avis.',
    'Le Listenbourg (2022) : une blague devenue « pays » avec drapeau, hymne et faux comptes officiels.',
    'Vérifier : la source, 3 médias, la recherche d’image inversée, et dans le doute ne pas partager.'
  ],
  'cg-methode': [
    'E1 : 3 heures, questions sur un corpus (sur 10) puis un essai argumenté (sur 10).',
    'Question fermée : plan dialectique ; question ouverte : plan thématique.',
    'Introduction : accroche, problématique, annonce du plan ; un paragraphe = idée, explication, exemple.'
  ],
  'cg1-art': [
    'La fiction montre le mal pour le comprendre : Kim d’Eminem, L’Adversaire de Carrère.',
    'Une tribune engage l’artiste ; la loi fixe des limites (Freeze Corleone condamné pour apologie du terrorisme en 2026).'
  ],
  'an1-accueil': [
    'Téléphone : « … speaking, how may I help you? », « hold on », « I’ll put you through », « could you spell that? ».',
    'Magasin : accueillir, comprendre le besoin, rassurer, orienter (on your left, straight ahead), prendre congé.'
  ],
  'an1-recrutement': [
    'Étapes : define the job, advertise, screen, interview, hire.',
    'Faux amis : résumé = CV, actually = en fait, formation = training.'
  ],
  'an1-reseau': [
    'Message : greeting, introduce yourself, reason, request, closing (Best regards).',
    'Would / could / should + verbe sans to.'
  ],
  'an1-business': [
    'France : bien placée, bonnes infrastructures, main-d’œuvre qualifiée ; mais coûts élevés, paperasse, grèves.',
    'IA : automation, upskilling, emotional intelligence ; débattre avec on the one hand / on the other hand.'
  ]
});

Object.assign(R.trous, {
  'cg-concepts': [
    ['Pour Aragon, l’écrivain pratique le ___-vrai.', 'mentir', ['dire', 'faire', 'paraître']],
    ['L’effet de réel est un concept de Roland ___.', 'Barthes', ['Boileau', 'Gary', 'Welles']],
    ['En 1938, Orson Welles diffuse à la radio La Guerre des ___.', 'mondes', ['étoiles', 'ondes', 'nations']]
  ],
  'cg-information': [
    ['Une vidéo truquée par l’IA s’appelle un ___.', 'deepfake', ['podcast', 'canular', 'meme']],
    ['Pour vérifier une info, on la recoupe avec au moins ___ sources.', '3', ['1', '10', '0']]
  ],
  'cg-methode': [
    ['Une question « Faut-il… ? » appelle un plan ___.', 'dialectique', ['thématique', 'chronologique', 'analytique']],
    ['Dans l’___, on prend position et on argumente.', 'essai', ['corpus', 'annexe', 'index']]
  ],
  'an1-accueil': [
    ['Hold ___, please : ne quittez pas.', 'on', ['up', 'off', 'in']],
    ['The ___ room : la cabine d’essayage.', 'fitting', ['dressing up', 'trying', 'changing up']]
  ],
  'an1-recrutement': [
    ['A ___ contract : un CDI.', 'permanent', ['fixed-term', 'trial', 'part']],
    ['To ___ for a job : postuler.', 'apply', ['ask', 'candidate', 'postulate']]
  ],
  'an1-reseau': [
    ['I would ___ to work in sales.', 'like', ['liked', 'to like', 'likes']]
  ]
});

Object.assign(R.chasse, {
  'cg-concepts': [
    ['Le canular trompe un public qui n’a pas consenti.', 'Le canular trompe un public qui a accepté le jeu.'],
    ['Vraisemblable ne veut pas dire vrai.', 'Vraisemblable veut dire vrai.']
  ],
  'cg-truman': [
    ['Truman est le seul à ne pas être acteur.', 'Truman est un acteur qui joue son propre rôle.']
  ],
  'cg-methode': [
    ['L’épreuve de culture générale dure 3 heures.', 'L’épreuve de culture générale comporte une synthèse de 4 heures.']
  ],
  'an1-accueil': [
    ['Au téléphone : « This is Léa. »', 'Au téléphone : « I am Léa. »']
  ],
  'an1-recrutement': [
    ['Actually signifie « en fait ».', 'Actually signifie « actuellement ».']
  ]
});

R.lexique.push(
  ['Mentir-vrai', 'Pour Aragon : inventer (le faux) pour dire une vérité sur l’humain ou la société.', 'cg-concepts'],
  ['Vraisemblance', 'Ce qui paraît possible au public ; crédible ne veut pas dire vrai (Boileau).', 'cg-concepts'],
  ['Effet de réel', 'Détail précis, inutile à l’histoire, qui rend le récit crédible (Barthes).', 'cg-concepts'],
  ['Suspension consentie de l’incrédulité', 'Accepter de croire à une fiction tout en sachant qu’elle est fausse (Coleridge).', 'cg-concepts'],
  ['Canular', 'Création faite pour tromper un public qui n’a pas accepté le jeu.', 'cg-concepts'],
  ['Deepfake', 'Vidéo ou voix truquée par l’IA pour faire dire n’importe quoi à quelqu’un.', 'cg-information'],
  ['Plan dialectique', 'Plan en thèse, antithèse, dépassement, pour une question fermée.', 'cg-methode']
);
;

// ===== data/cas.js =====
// Études de cas. Format : { id, matiere, titre, resume, exemple (true si écrit pour l'exemple), source (document d'origine),
//   contexte (HTML), annexes (HTML, facultatif), questions: [{ q, points, corrige (HTML) }] }.
R.cas = [
  {
    id: 'sporttours-nouveau-vendeur',
    matiere: 'management',
    titre: 'Sport’Tours : intégrer et motiver un nouveau vendeur',
    resume: 'Formation, rémunération et motivation d’une recrue en période de rentrée.',
    exemple: true,
    contexte: `
      <p>Sport’Tours est un magasin de sport indépendant du centre de Tours (8 salariés). Léa, la manager, vient de recruter
      <b>Yanis</b>, 20 ans, en CDI, pour renforcer le rayon running avant la rentrée. Yanis est motivé et sportif, mais il n’a
      jamais travaillé en magasin et ne connaît pas l’encaissement.</p>
      <p>Depuis quelques mois, Léa constate aussi une baisse de motivation dans l’équipe : deux retards par semaine en moyenne,
      un vendeur parti chez un concurrent, et un panier moyen en recul de 6 %.</p>`,
    annexes: `
      <h3>Annexe 1 : extrait de la matrice des compétences de Yanis</h3>
      <table><tr><th>Compétence</th><th>Niveau</th></tr>
        <tr><td>Connaissance des produits running</td><td>Maîtrisée</td></tr>
        <tr><td>Accueil et découverte des besoins</td><td>Partiellement maîtrisée</td></tr>
        <tr><td>Encaissement et logiciel de caisse</td><td>Non maîtrisée</td></tr></table>
      <h3>Annexe 2 : conditions de rémunération</h3>
      <p>Taux horaire brut : 12,50 €. Commission : 1,5 % du CA personnel. Cotisations salariales : 22 %. Semaine de rentrée : 40 h travaillées et 6 000 € de CA personnel.</p>`,
    questions: [
      { q: 'À l’aide de l’annexe 1, identifiez et hiérarchisez les besoins de formation de Yanis.', points: 4,
        corrige: `<p>La matrice des compétences permet de hiérarchiser :</p>
          <ul><li><b>Priorité 1 : l’encaissement</b> (non maîtrisé) : formation à prévoir avant qu’il soit seul en caisse.</li>
          <li><b>Priorité 2 : l’accueil et la découverte des besoins</b> (partiellement maîtrisés) : accompagnement ciblé (méthode SONCASE, questions ouvertes).</li>
          <li>La connaissance produits est maîtrisée : pas de formation prioritaire, c’est un point fort à valoriser.</li></ul>` },
      { q: 'Proposez une modalité de formation pour chacun des deux besoins et justifiez.', points: 4,
        corrige: `<ul><li><b>Encaissement : formation interne</b> par un vendeur expérimenté (tuteur), sur le poste : rapide, adaptée au logiciel du magasin, coût modéré.</li>
          <li><b>Accueil et découverte : formation à distance asynchrone</b> (modules vidéo) complétée par des mises en situation avec Léa : Yanis se forme à son rythme, puis applique en magasin.</li>
          <li>Prévoir une <b>évaluation à chaud</b> (fin de formation) et <b>à froid</b> (observation en vente après un mois).</li></ul>` },
      { q: 'Calculez le salaire brut puis le salaire net de Yanis pour sa semaine de rentrée (annexe 2).', points: 6,
        corrige: `<p>35 h normales : 35 × 12,50 = 437,50 €<br>5 h supplémentaires à +25 % : 5 × 12,50 × 1,25 = 78,13 €<br>
          Commission : 6 000 × 1,5 % = 90,00 €<br><b>Salaire brut = 605,63 €</b><br>
          Salaire net = 605,63 × (1 − 0,22) = <b>472,39 €</b></p>
          <p class="attention">Les cotisations salariales sont retenues sur le salaire de Yanis : elles ne sont pas payées en plus par l’entreprise.</p>
          <div data-calc="paie" data-titre="À toi de jouer : la paie de Yanis" data-valeurs="taux=12,5;h=40;ca=6000;com=1,5;cs=22"></div>` },
      { q: 'Proposez deux leviers pour relancer la motivation de l’équipe, en vous appuyant sur une théorie.', points: 6,
        corrige: `<ul><li><b>Un challenge collectif</b> sur le panier moyen pendant la rentrée (tous ceux qui atteignent l’objectif sont récompensés, par exemple une sortie d’équipe) : stimule sans mettre les vendeurs en concurrence.</li>
          <li><b>La reconnaissance et la délégation</b> : confier à chaque vendeur la responsabilité d’un univers (référent running, référent textile…), féliciter en réunion.</li>
          <li><b>Justification (Herzberg)</b> : le salaire est un facteur d’hygiène qui évite la démotivation ; la reconnaissance et les responsabilités sont des facteurs moteurs qui motivent vraiment (estime et accomplissement chez Maslow).</li>
          <li>Suivi par des indicateurs : retards, turn-over, panier moyen.</li></ul>` }
    ]
  }
  ,

  // ---------- Études de cas tirées des documents de Gary (corrigés = ses réponses, contexte reconstitué) ----------

  {
    id: 'where-is-brian-formation',
    matiere: 'management',
    titre: 'Where is Brian : participer à la formation',
    resume: 'Repérer les besoins en formation de trois vendeurs et proposer des actions adaptées.',
    source: 'Etude_de_cas_Formation_Where_is_Brian.docx',
    contexte: `
      <p>Where is Brian est une enseigne spécialisée. Le magasin de Montpellier compte trois vendeurs : <b>Laurence Ferra</b>, <b>Laurine Clément</b> et <b>Marius Mistral</b>.
      L’enseigne déploie des <b>tablettes numériques</b> en magasin (catalogue, démonstrations vidéo, commandes, présentation du site et de l’application) dans le cadre de sa stratégie omnicanale.</p>
      <p>Les entretiens annuels font ressortir des besoins différents : Laurence manque de connaissances techniques, Laurine n’atteint pas ses objectifs (conclusion, prise d’initiative),
      Marius dépasse les siens et souhaite former ses collègues. Marius a 17 ans d’ancienneté, un salaire brut de 2 200 € et un diplôme d’entraîneur sportif.</p>
      <p>Contraintes : un budget de formation de 2 000 € et l’impossibilité de former les trois vendeurs en même temps.</p>`,
    annexes: `
      <h3>Offre de l’organisme Coorpacademy</h3>
      <p>Formation à distance sur tablette, sessions courtes et ludiques, 1 500 €. Contenus : web-to-store, référencement local. Organisme reconnu (la moitié des entreprises du CAC 40 sont clientes).</p>`,
    questions: [
      { q: 'Repérez les besoins en formation (collectif et individuels) et proposez un outil pour les hiérarchiser.', points: 8,
        corrige: `<p><b>Besoin collectif</b> : les 3 vendeurs doivent apprendre à utiliser les tablettes (catalogue, démonstrations, commandes, présentation du site et de l’application). Il vient d’un facteur externe : l’évolution des modes de consommation et la stratégie omnicanale.</p>
          <table><tr><th>Vendeur</th><th>Besoin</th><th>Priorité</th><th>Modalité proposée</th></tr>
            <tr><td>Laurence Ferra</td><td>Connaissances techniques sur les produits</td><td>Moyenne</td><td>Interne : accompagnement par Laurine ou Marius, ou formation par les marques</td></tr>
            <tr><td>Laurine Clément</td><td>Techniques de vente, conclusion, prise d’initiative</td><td>Forte (objectifs non atteints)</td><td>Interne : formation par Marius</td></tr>
            <tr><td>Marius Mistral</td><td>Animation de l’unité, formation des collègues</td><td>Faible (objectifs dépassés)</td><td>Mission de formateur interne et formation externe au management</td></tr>
            <tr><td>Les 3 vendeurs</td><td>Utilisation des tablettes</td><td>Forte (projet en cours)</td><td>Externe, en présentiel ou à distance, un vendeur à la fois</td></tr></table>
          <p><b>Outil : la matrice des compétences</b>. Elle croise chaque vendeur avec chaque compétence et indique son niveau ; elle montre les manques et permet de hiérarchiser.</p>
          <table><tr><th>Compétence</th><th>Laurence</th><th>Laurine</th><th>Marius</th></tr>
            <tr><td>Accueillir le client</td><td>Maîtrisée</td><td>Maîtrisée</td><td>Maîtrisée</td></tr>
            <tr><td>Conseiller (technique)</td><td>Non maîtrisée</td><td>Maîtrisée</td><td>Maîtrisée</td></tr>
            <tr><td>Conclure la vente</td><td>Maîtrisée</td><td>Non maîtrisée</td><td>Maîtrisée</td></tr>
            <tr><td>Force de proposition</td><td>Maîtrisée</td><td>Partiellement</td><td>Maîtrisée</td></tr>
            <tr><td>Utiliser la tablette</td><td>Non maîtrisée</td><td>Non maîtrisée</td><td>Non maîtrisée</td></tr></table>` },
      { q: 'Montrez les avantages de confier la formation de Laurine à Marius, et chiffrez son coût.', points: 6,
        corrige: `<ul><li><b>Légitime</b> : il dépasse ses objectifs et sait argumenter.</li>
          <li><b>Pédagogue</b> : son diplôme d’entraîneur prouve qu’il sait animer, adapter, individualiser et évaluer.</li>
          <li><b>Il connaît</b> l’entreprise, les produits et la clientèle : la formation colle aux besoins réels.</li>
          <li><b>Motivant</b> pour lui : c’est sa demande. Herzberg : la responsabilité est un facteur moteur. Maslow : estime et accomplissement. Cela le fidélise après 17 ans d’ancienneté.</li>
          <li><b>Coût modéré</b> : salaire chargé 2 200 × 1,5 = 3 300 € par mois, soit 3 300 ÷ 151,67 ≈ <b>21,76 € de l’heure</b>. Pour 12 h (5 h en salle, 7 h en magasin) : ≈ <b>261 €</b>.</li>
          <li><b>Souple</b> : sur place, sans vider le magasin, et renforce la cohésion.</li></ul>` },
      { q: 'Construisez la trame de la formation de Laurine.', points: 6,
        corrige: `<table><tr><th>Séance</th><th>Objectif</th><th>Contenu et méthode</th><th>Durée, lieu</th><th>Évaluation</th></tr>
          <tr><td>1. Découverte</td><td>Identifier les besoins du client</td><td>Plan de découverte, questions ouvertes, écoute active ; cours et jeux de rôle</td><td>2 h, salle</td><td>Mise en situation</td></tr>
          <tr><td>2. Argumentation</td><td>Construire un argumentaire adapté</td><td>CAP et SONCAS ; argumentaires sur les produits du magasin</td><td>2 h, salle</td><td>Argumentaire présenté</td></tr>
          <tr><td>3. Conclusion</td><td>Savoir conclure</td><td>Signaux d’achat, techniques de conclusion, vente additionnelle ; jeux de rôle</td><td>1 h, salle</td><td>Jeu de rôle observé</td></tr>
          <tr><td>4. Mise en œuvre</td><td>Appliquer en situation réelle</td><td>Ventes réelles avec débriefing</td><td>1 journée, magasin</td><td>Grille d’observation</td></tr>
          <tr><td>Suivi</td><td>Mesurer l’efficacité</td><td>À chaud en fin de formation, à froid après 2 ou 3 mois</td><td>—</td><td>CA et taux de transformation de Laurine</td></tr></table>` },
      { q: 'Analysez l’offre de Coorpacademy pour la formation aux tablettes.', points: 5,
        corrige: `<p><b>Points forts</b> : à distance et asynchrone (chacun se forme quand il veut, ce qui respecte la contrainte) ; 1 500 €, dans le budget de 2 000 € ; accessible sur tablette, sessions courtes et ludiques ; organisme reconnu.</p>
          <p><b>Points faibles</b> : contenu trop général (web-to-store, référencement local), qui ne forme pas à l’usage concret des tablettes Where is Brian ; le référencement local ne concerne pas le vendeur ; pas de formateur, donc peu de pratique ; on ne sait pas si le tarif couvre les 3 vendeurs ni la durée.</p>
          <p class="attention">Dans ta copie, la comparaison avec le second organisme et le choix final restent à compléter.</p>` }
    ]
  },

  {
    id: 'rgpd-fichier-client',
    matiere: 'drcv',
    titre: 'Fichier client et RGPD : la situation problème',
    resume: 'Une vendeuse note la santé et l’humeur des clients dans le fichier : analyser et agir.',
    source: 'Situation_probleme_RGPD.docx',
    contexte: `
      <p>Dans un magasin, une vendeuse note dans la fiche informatique des clients des <b>commentaires personnels sur leur état de santé ou leur humeur</b>.</p>
      <p>Ta mission : <b>sensibiliser l’équipe aux règles du RGPD</b> et <b>nettoyer la base de données</b>. Tu suis la démarche de la situation problème (CEJM) : hypothèses, besoin d’information, raisonnements juridique, économique et managérial, plan d’action.</p>`,
    questions: [
      { q: 'Formulez des hypothèses sur les causes du problème et listez les informations à rechercher.', points: 4,
        corrige: `<p><b>Hypothèses</b> : la vendeuse ne connaît pas le RGPD et pense bien faire ; le logiciel a un champ « commentaires » libre sans contrôle ; le magasin n’a ni règle claire ni formation ; d’autres fiches contiennent sûrement le même genre de commentaires.</p>
          <p><b>Besoin d’information</b> : quelles données sont collectées, pourquoi, qui y accède ? Les clients sont-ils informés ? Existe-t-il un registre des traitements ? Combien de fiches sont concernées ? Combien de temps les données sont-elles gardées ?</p>` },
      { q: 'Menez le raisonnement juridique.', points: 6,
        corrige: `<ul><li>La <b>santé est une donnée sensible</b> (article 9 du RGPD) : collecte interdite sauf consentement explicite ou exception légale. Ici, aucune.</li>
          <li>L’<b>humeur</b> est subjective et sans lien avec la vente : non-respect des principes de <b>minimisation</b> et de <b>finalité</b> (article 5).</li>
          <li><b>Droit d’accès</b> : un client peut demander à lire sa fiche ; « client désagréable » poserait problème.</li>
          <li><b>Responsabilité</b> : le magasin, responsable du traitement, répond des erreurs de ses salariés.</li>
          <li><b>Sanctions</b> : la CNIL peut contrôler et sanctionner jusqu’à 20 millions d’euros ou 4 % du chiffre d’affaires.</li></ul>` },
      { q: 'Menez les raisonnements économique et managérial.', points: 5,
        corrige: `<p><b>Économique</b> : une amende et une mauvaise image font perdre des clients ; une courte formation coûte bien moins cher qu’une sanction ; des données propres (achats, préférences) aident à fidéliser.</p>
          <p><b>Managérial</b> : expliquer sans culpabiliser (bonne intention, mauvaise méthode). Herzberg : des règles claires sont un facteur d’hygiène, reconnaître le travail bien fait motive. Maslow : besoin de sécurité, des consignes claires rassurent.</p>` },
      { q: 'Proposez un plan d’action et concluez.', points: 5,
        corrige: `<ul><li><b>Nettoyer</b> : contrôler les fiches, supprimer les commentaires sur la santé et l’humeur ; remplacer le champ libre par des cases à cocher (préférences, historique d’achats).</li>
          <li><b>Sensibiliser</b> : mini-formation de 15 minutes ; affiche « ce que j’ai le droit d’écrire / ce que je n’écris pas » ; règle simple : « je n’écris que ce que je pourrais montrer au client ».</li>
          <li><b>Suivre</b> : contrôle régulier des fiches, un référent RGPD dans le magasin.</li></ul>
          <p><b>Conclusion</b> : les commentaires sur la santé sont interdits, ceux sur l’humeur inutiles et risqués ; il faut nettoyer la base et former l’équipe.</p>` }
    ]
  },

  {
    id: 'desport-relation-client',
    matiere: 'drcv',
    titre: '+DeSport : suivre la relation client',
    resume: 'Analyser les actions d’un magasin de sport indépendant et proposer des outils de fidélisation.',
    source: 'Relation_client_v3.docx (activité 1)',
    contexte: `
      <p><b>+DeSport</b> est un magasin de sport indépendant dirigé par <b>Steeve Leterrier</b>. Il utilise surtout sa page Facebook pour garder le contact avec ses clients :
      un jeu concours (chaque achat donne un bulletin pour gagner 6 mois d’abonnement à la salle Elancia, partenaire du magasin), une <b>analyse de foulée gratuite</b> sur tapis (habituellement 20 €),
      et des publications sur deux athlètes du magasin qui courent les 30 km du Tue Vaques à Fermanville.</p>
      <p>Des enseignes comme Decathlon ou Rapha transforment leurs magasins en lieux de rencontre, pas seulement d’achat.</p>`,
    questions: [
      { q: 'Analysez comment +DeSport garde le contact avec ses clients.', points: 6,
        corrige: `<ul><li><b>Le jeu concours</b> donne envie d’acheter et crée un lien avec un autre commerce du coin (salle Elancia).</li>
          <li><b>L’analyse de foulée gratuite</b> apporte un vrai conseil personnalisé, quel que soit le niveau, et fait venir le client en magasin.</li>
          <li><b>Les athlètes du magasin</b> montrent que l’équipe partage la passion des clients et créent une petite communauté.</li>
          <li>Ton simple et sympa (emojis, « sportivement »), avec toujours l’adresse et le numéro du magasin.</li></ul>` },
      { q: 'Quels autres outils de suivi de la relation client conseilleriez-vous à Steeve Leterrier ?', points: 6,
        corrige: `<ul><li>Une <b>carte de fidélité</b> ou une appli, pour cumuler des points et connaître les achats.</li>
          <li>Un <b>fichier clients</b> (coordonnées, achats) pour des offres ciblées.</li>
          <li>Une <b>newsletter ou des SMS</b> (nouveautés, événements, promos, cadeau d’anniversaire).</li>
          <li>Un <b>questionnaire de satisfaction</b> avec QR code sur le ticket.</li>
          <li>Une <b>réponse à tous les avis Google</b>.</li>
          <li>Un <b>appel ou SMS</b> quelques jours après un achat important.</li>
          <li>Un <b>compte Instagram</b> pour toucher les plus jeunes.</li></ul>` },
      { q: 'Proposez des idées pour créer une vraie expérience en boutique.', points: 8,
        corrige: `<ul><li>Des <b>cours collectifs</b> le soir (running, renforcement, étirements) animés par les vendeurs.</li>
          <li>Un <b>club de running</b> qui part du magasin chaque semaine, café à l’arrivée.</li>
          <li>Un <b>coin convivial</b> avec chaises et machine à café.</li>
          <li>Des <b>essais en vrai</b> : chaussures sur le tapis avec l’analyse de foulée, prêt de matériel.</li>
          <li>Des <b>soirées</b> avec les athlètes, un kiné ou un diététicien.</li>
          <li>Un <b>défi du mois</b> (kilomètres courus) avec classement en magasin et lot à gagner.</li></ul>
          <p>Les clients ont ainsi une raison de revenir, même sans rien acheter.</p>` }
    ]
  },

  {
    id: 'carrefour-reclamation-jeu-de-role',
    matiere: 'drcv',
    titre: 'Carrefour Express : gérer une réclamation en face à face',
    resume: 'Jeu de rôle : un client en colère conteste un prix en caisse devant la file d’attente.',
    source: 'Jeu de rôle gérer une réclamation client en face à face.docx',
    contexte: `
      <p>Dans un <b>Carrefour Express</b>, M. Martin achète un paquet de café <b>affiché 3,99 € en rayon</b>. En caisse, il est facturé <b>4,99 €</b>.
      Il y a la queue derrière lui, il est pressé et pense qu’on essaie de l’arnaquer. Il hausse le ton devant les autres clients.</p>
      <p>Rôles : le client (M. Martin, en colère), le vendeur en caisse, le responsable du magasin (qui intervient à la fin), un client dans la file qui soupire et met la pression.</p>`,
    questions: [
      { q: 'Quel profil de client est M. Martin, et comment le vendeur doit-il réagir ?', points: 4,
        corrige: `<p>C’est un <b>client en colère</b>, proche du profil <b>affectif</b> : il parle fort, il est vexé et réagit trop fort par rapport au problème. Le vendeur doit rester calme et souriant, l’isoler de la file, l’écouter sans couper, reformuler, puis résoudre vite.</p>` },
      { q: 'Rédigez le script de la scène en respectant les étapes du traitement d’une réclamation.', points: 10,
        corrige: `<p><b>Client</b> (fort) : Non mais c’est une blague ? C’est affiché 3,99 € et vous me facturez 4,99 € !<br>
          <b>Vendeur</b> (calme, sourire) : Bonjour monsieur, je comprends que ce soit agaçant. Venez par ici, on va regarder ça tranquillement. <i>(il l’isole à côté de la caisse)</i><br>
          <b>Client</b> : Je n’ai pas que ça à faire !<br>
          <b>Client dans la file</b> (soupire) : Il y en a encore pour longtemps ?<br>
          <b>Vendeur</b> : Encore un instant, madame, je m’occupe de monsieur et je suis à vous. […] Si je résume : le prix en rayon était de 3,99 € et la caisse affiche 4,99 €. C’est bien ça ? <i>(reformulation)</i><br>
          <b>Vendeur</b> <i>(vérifie l’étiquette)</i> : Vous avez raison, l’étiquette n’a pas été mise à jour. C’est une erreur de notre part et je m’en excuse. Je corrige le prix à 3,99 € tout de suite.<br>
          <b>Responsable</b> : Merci de nous avoir prévenus. Pour nous excuser, nous vous offrons ce café. Cela vous convient ? <i>(geste commercial)</i><br>
          <b>Vendeur</b> : Merci pour votre patience. Je fais modifier l’étiquette tout de suite. Bonne journée ! <i>(correction de la cause et clôture)</i></p>` },
      { q: 'Proposez une grille d’observation pour évaluer la scène.', points: 6,
        corrige: `<ul><li>Le client est isolé des autres clients.</li><li>Le vendeur reste calme et sourit.</li><li>Le vendeur écoute sans couper la parole.</li>
          <li>Le problème est reformulé pour montrer qu’il est compris.</li><li>La cause est identifiée.</li><li>Le problème est résolu (prix corrigé).</li><li>Un geste commercial est proposé.</li></ul>` }
    ]
  },

  {
    id: 'sporttours-semaine-trail',
    matiere: 'adoc',
    titre: 'Sport’Tours : dynamiser le rayon trail',
    resume: 'Analyser la demande et l’offre, réimplanter le rayon, animer, communiquer, puis évaluer l’opération en chiffres.',
    exemple: true,
    contexte: `
      <p>Sport’Tours est un magasin de sport indépendant du centre de Tours (600 m², 8 salariés). Léa, la manager, a remarqué que le <b>trail</b>
      (course à pied en nature) progresse fort depuis deux ans, porté par les courses organisées autour de la Loire.</p>
      <p>En alternance dans le magasin, tu es chargé(e) de dynamiser le rayon trail. Léa veut une opération « <b>Semaine du trail</b> » du 14 au 20 mars,
      avec un budget de 1 500 €. Après l’opération, elle te demande d’en faire le bilan.</p>`,
    annexes: `
      <h3>Annexe 1 : le rayon trail aujourd’hui</h3>
      <table><tr><th>CA HT du rayon trail</th><th>N-2</th><th>N-1</th><th>N</th></tr>
        <tr><td>Chiffre d’affaires</td><td>18 000 €</td><td>22 500 €</td><td>29 000 €</td></tr></table>
      <p><b>Enquête clients</b> (120 réponses) : 62 % veulent essayer les chaussures avant d’acheter ; 48 % attendent des conseils sur le choix de la chaussure ;
      35 % s’intéressent aux produits éco-conçus ; 30 % achètent leur nutrition sportive (gels, barres) sur Internet.</p>
      <p><b>Offre actuelle</b> : 14 références de chaussures de trail, de 2 marques ; quelques sacs d’hydratation ; ni bâtons, ni frontales, ni nutrition sportive.</p>
      <h3>Annexe 2 : implantation actuelle</h3>
      <p>Entrée et caisses à l’avant droit du magasin. Allée centrale bordée par le running route et le textile. Le rayon trail est <b>au fond à gauche</b>,
      à côté de la porte de la réserve, peu éclairé, sans signalétique. Une tête de gondole libre se trouve au bout de l’allée centrale.</p>
      <h3>Annexe 3 : budget de l’opération (1 500 €)</h3>
      <table><tr><th>Poste</th><th>Montant</th></tr>
        <tr><td>Atelier « bien choisir ses chaussures de trail » avec un traileur local</td><td>400 €</td></tr>
        <tr><td>Location d’un tapis de course pour l’essai</td><td>300 €</td></tr>
        <tr><td>PLV et signalétique</td><td>250 €</td></tr>
        <tr><td>Publicité sponsorisée Facebook et Instagram</td><td>200 €</td></tr>
        <tr><td>Flyers déposés dans les clubs et salles de sport</td><td>150 €</td></tr>
        <tr><td>Lots du jeu concours (dossard offert pour une course locale)</td><td>200 €</td></tr></table>
      <h3>Annexe 4 : résultats de la Semaine du trail</h3>
      <table><tr><th></th><th>Même semaine N-1 (sans opération)</th><th>Semaine du trail</th></tr>
        <tr><td>Visiteurs (compteur d’entrée)</td><td>900</td><td>1 300</td></tr>
        <tr><td>Tickets de caisse</td><td>180</td><td>312</td></tr>
        <tr><td>CA HT du magasin</td><td>10 800 €</td><td>21 840 €</td></tr></table>
      <p>Taux de marque moyen : 40 %. Autres retombées : 180 nouveaux abonnés Instagram, 45 participants à l’atelier (40 places prévues),
      210 participations au jeu concours, 85 nouvelles cartes de fidélité. Deux clients se sont plaints d’une attente de 20 minutes pour essayer sur le tapis.</p>`,
    questions: [
      { q: 'Annexe 1. Analysez la demande et l’offre actuelle du rayon trail.', points: 4,
        corrige: `<p><b>La demande progresse vite</b> : +25 % de N-2 à N-1 ((22 500 − 18 000) ÷ 18 000) et +28,9 % de N-1 à N ((29 000 − 22 500) ÷ 22 500). La croissance s’accélère.</p>
          <p><b>Les attentes</b> : essayer avant d’acheter (62 %), être conseillé (48 %), des produits éco-conçus (35 %), et une nutrition aujourd’hui achetée ailleurs (30 %).</p>
          <p><b>L’offre ne suit pas</b> : assortiment étroit (chaussures et un peu d’hydratation), peu profond (2 marques), sans produits complémentaires (bâtons, frontales, nutrition) ni service d’essai. Le magasin laisse partir des ventes vers Internet.</p>` },
      { q: 'Proposez une adaptation de l’offre : produits et services.', points: 3,
        corrige: `<ul><li><b>Élargir l’assortiment</b> : bâtons, frontales, nutrition sportive (gels, barres), textile technique : le client trouve tout son équipement au même endroit.</li>
          <li><b>Approfondir</b> les chaussures : une 3<sup>e</sup> marque, dont une gamme éco-conçue, et plusieurs niveaux de prix.</li>
          <li><b>Ajouter des services</b> : essai sur tapis, analyse de la foulée, conseil personnalisé, reprise des anciennes chaussures pour recyclage.</li></ul>
          <p>Ces choix répondent directement à l’enquête (essai, conseil, éco-conception, nutrition) et augmentent le panier moyen grâce aux produits complémentaires.</p>` },
      { q: 'Annexe 2. Proposez une nouvelle implantation du rayon trail et justifiez-la.', points: 3,
        corrige: `<ul><li><b>Sortir le trail de la zone froide</b> : le rapprocher de l’allée centrale, à côté du running route (univers cohérent, le client de l’un est client de l’autre).</li>
          <li><b>Utiliser la tête de gondole</b> du bout de l’allée centrale pour les nouveautés et l’opération : elle attire le regard et conduit vers le rayon.</li>
          <li><b>Créer un univers</b> : signalétique « Trail », éclairage, photos de courses locales, espace d’essai avec le tapis ; produits complémentaires à côté des chaussures, meilleures ventes au niveau des yeux.</li></ul>
          <p>On respecte les préconisations de l’enseigne et la sécurité : allées dégagées, porte de la réserve et issues accessibles.</p>` },
      { q: 'Annexe 3. Distinguez les animations et les actions promotionnelles prévues, et justifiez leur intérêt.', points: 3,
        corrige: `<p><b>Animations</b> (créer un événement et une ambiance) : l’atelier avec le traileur local et l’essai sur tapis. Elles répondent aux attentes de conseil et d’essai, font venir des clients et donnent une image d’expert.</p>
          <p><b>Action promotionnelle</b> (donner un avantage concret) : le jeu concours avec un dossard à gagner. Il crée du trafic et permet de collecter des contacts (avec le consentement des participants, RGPD).</p>
          <p>On pourrait ajouter une offre ciblée, par exemple −10 % sur la nutrition pour l’achat de chaussures, pour vendre les nouveaux produits complémentaires.</p>` },
      { q: 'Construisez le plan de communication de l’opération.', points: 3,
        corrige: `<table><tr><th>Terrain</th><th>Actions</th></tr>
          <tr><td>Sur le lieu de vente</td><td>PLV sur la tête de gondole, affiches à l’entrée et en caisse, signalétique du rayon, vitrine trail une semaine avant</td></tr>
          <tr><td>Externe</td><td>Flyers dans les clubs et salles de sport, partenariat avec une course locale, presse locale</td></tr>
          <tr><td>Numérique</td><td>Publicité Facebook et Instagram ciblée sur Tours et la pratique de la course, publications et stories avant et pendant, inscriptions à l’atelier en ligne, newsletter aux clients qui ont accepté de la recevoir</td></tr></table>
          <p>Message clair : « Semaine du trail, du 14 au 20 mars : essayez, apprenez, équipez-vous ». Cible : coureurs de Tours et environs, débutants comme confirmés.</p>` },
      { q: 'Annexe 4. Évaluez l’opération : indicateurs, rentabilité et axes d’amélioration.', points: 4,
        corrige: `<table><tr><th>Indicateur</th><th>Référence N-1</th><th>Semaine du trail</th></tr>
          <tr><td>Taux de transformation</td><td>180 ÷ 900 = 20 %</td><td>312 ÷ 1 300 = 24 %</td></tr>
          <tr><td>Panier moyen</td><td>10 800 ÷ 180 = 60 €</td><td>21 840 ÷ 312 = 70 €</td></tr>
          <tr><td>CA HT</td><td>10 800 €</td><td>21 840 € (+11 040 €, soit +102,2 %)</td></tr></table>
          <p><b>Rentabilité</b> : marge supplémentaire = 11 040 × 40 % = 4 416 € ; moins le coût de 1 500 € = <b>+2 916 €</b>. L’opération est rentable.</p>
          <p><b>Fait</b> : plus de visiteurs (+44 %), qui achètent plus souvent (24 % contre 20 %) et plus (70 € contre 60 €). <b>Sens</b> : les animations ont attiré et convaincu ; la notoriété progresse (180 abonnés, 85 cartes de fidélité). <b>Recommandations</b> : prévoir un 2<sup>e</sup> tapis ou des créneaux d’essai sur rendez-vous (attente de 20 minutes), ouvrir plus de places à l’atelier, relancer les nouveaux clients, et refaire l’opération chaque saison avant les grandes courses locales.</p>
          <div data-calc="action"></div>` }
    ]
  },
  {
    id: 'auchan-fournisseurs-dattes',
    matiere: 'gestion',
    titre: 'Auchan Sarcelles : sélectionner et contractualiser avec un fournisseur',
    resume: 'Référencer des dattes : enjeux, scoring à 3 modèles, coopération commerciale, marges, élasticité, partenariat.',
    source: 'Chapitre_12_Fournisseurs_Questions_Reponses.docx',
    contexte: `
      <p>Stagiaire au rayon fruits secs d’<b>Auchan Sarcelles</b>, tu aides <b>Mme Naïa</b>, cheffe de rayon, à référencer des <b>dattes</b>.
      L’étude de la clientèle montre une demande ; pendant le ramadan, les ménages concernés dépensent en moyenne 394 € contre 280 € le reste de l’année. La zone de chalandise compte environ un million d’habitants, et les concurrents locaux vendent leurs dattes cher.</p>
      <p>Trois fournisseurs sont en concurrence : <b>QualiDat</b>, <b>Délices Sucrés</b> et <b>OrientExpres</b>. Le magasin veut une livraison sous 5 jours et un règlement à 30 jours fin de mois.</p>`,
    annexes: `
      <h3>Proposition commerciale reçue</h3>
      <p>Prix d’achat 9,92 € HT/kg ; remise de 15 % sur une première commande de 150 kg ; ristourne de fin d’année selon les volumes ; 8 % de coopération commerciale pour les mises en avant ; 18 mètres linéaires, tête de gondole, ILV/PLV, deux animations par an et un merchandiser.</p>
      <h3>Critères de sélection (poids)</h3>
      <table><tr><th>Critère</th><th>Poids</th><th>QualiDat</th><th>Délices Sucrés</th><th>OrientExpres</th></tr>
        <tr><td>Produits labellisés</td><td>5</td><td>2 labels</td><td>aucun</td><td>1 label</td></tr>
        <tr><td>Qualité (note /10)</td><td>5</td><td>10</td><td>8</td><td>7</td></tr>
        <tr><td>Délai de livraison</td><td>4</td><td>3 jours</td><td>8 jours</td><td>6 jours</td></tr>
        <tr><td>Délai de règlement</td><td>3</td><td>30 j</td><td>30 j</td><td>30 j</td></tr></table>
      <h3>Opération anniversaire du magasin (une semaine)</h3>
      <p>Prix de vente : 9,99 € TTC/kg avant, 7,99 € pendant (TVA 5,5 %). Ventes : 78 kg la semaine précédente, 135 kg pendant l’opération. Le fournisseur concède 0,75 €/kg.</p>`,
    questions: [
      { q: 'Quels sont les enjeux du référencement de ce nouveau fournisseur pour le magasin ?', points: 4,
        corrige: `<ul><li><b>Commerciaux</b> : répondre à une demande réelle (forte dépense pendant le ramadan).</li>
          <li><b>Image</b> : élargir l’assortiment, se différencier des concurrents locaux qui vendent cher, garder l’image « prix bas » et fidéliser.</li>
          <li><b>Conditions d’achat</b> : un nouveau fournisseur ouvre une négociation (prix, remises, ristourne, coopération), donc sur la marge.</li>
          <li><b>Disponibilité</b> : un fournisseur fiable et rapide limite les ruptures pendant les périodes fortes.</li></ul>` },
      { q: 'Présentez les éléments de l’accord et les sources de divergences avec le fournisseur.', points: 5,
        corrige: `<p><b>Éléments de l’accord</b> : le produit (dattes labellisées, qualité à vérifier au showroom, 150 kg) ; le prix (9,92 € HT/kg, remise de 15 %, ristourne) ; les conditions (livraison sous 5 jours, règlement à 30 jours fin de mois) ; la coopération commerciale (18 m linéaires, tête de gondole, 8 %, ILV/PLV, deux animations, merchandiser).</p>
          <p><b>Divergences</b> : le prix (le fournisseur veut vendre cher, Auchan garder son image prix bas) ; les marges arrière (remise, coopération, ristourne = coût pour le fournisseur) ; qui finance emplacements et animations ; les délais (contrainte logistique et de trésorerie) ; le calendrier légal (CGV avant le 30 novembre, accord avant fin février, lois LME, Sapin 2, EGalim).</p>` },
      { q: 'Sélectionnez le fournisseur avec trois modèles : pondération, critère déterminant, modèle conjonctif.', points: 8,
        corrige: `<p><b>Notes sur 10</b> : livraison proportionnelle au plus rapide (3 ÷ 8 × 10 = 3,75 ; 3 ÷ 6 × 10 = 5) ; labels : 2 labels = 10, 1 label = 5, aucun = 0.</p>
          <table><tr><th>Critère (note × poids)</th><th>QualiDat</th><th>Délices Sucrés</th><th>OrientExpres</th></tr>
            <tr><td>Labels (×5)</td><td>50</td><td>0</td><td>25</td></tr>
            <tr><td>Qualité (×5)</td><td>50</td><td>40</td><td>35</td></tr>
            <tr><td>Livraison (×4)</td><td>40</td><td>15</td><td>20</td></tr>
            <tr><td>Règlement (×3)</td><td>15</td><td>15</td><td>15</td></tr>
            <tr><td><b>Total /170</b></td><td><b>155</b></td><td>70</td><td>95</td></tr>
            <tr><td>Note /10</td><td>9,12</td><td>4,12</td><td>5,59</td></tr></table>
          <p><b>Critère déterminant</b> : labels puis qualité (poids 5) : QualiDat est devant sur les deux.</p>
          <p><b>Conjonctif</b> (seuil fixé à 5/10) : QualiDat et OrientExpres passent, Délices Sucrés est éliminé (aucun label, livraison trop lente).</p>
          <p><b>Les trois modèles désignent QualiDat.</b></p>
          <div data-calc="scoring" data-titre="Le scoring en direct (notes sur 10, règlement corrigé à 10)" data-config='{"sur":10,"crit":[["Labels",5],["Qualité",5],["Livraison",4],["Règlement",3]],"four":[["QualiDat",[10,10,10,10]],["Délices Sucrés",[0,8,3.75,10]],["OrientExpres",[5,7,5,10]]]}'></div>
          <div class="attention"><b>Deux remarques sur ta copie :</b> les trois fournisseurs proposent le même délai de règlement (30 j) : avec ta règle « le meilleur = 10 », ils devraient avoir 10 (30 points chacun), pas 5. Le classement ne change pas (170, 85 et 110 points). Ensuite, le magasin exige une livraison <b>sous 5 jours</b> : si on prend ce seuil dans le modèle conjonctif, OrientExpres (6 jours) est éliminé lui aussi, et seul QualiDat reste.</div>` },
      { q: 'Quel est le rôle des conditions générales de vente (CGV) ?', points: 4,
        corrige: `<ul><li>Informer l’acheteur avant toute transaction (prix, remises, logistique, règlement).</li><li>Servir de socle à la négociation (envoyées avant le 30 novembre).</li>
          <li>Éviter les malentendus : chacun connaît ses engagements.</li><li>Protéger le fournisseur : il n’est pas obligé d’en rédiger, mais s’il en a, il doit les communiquer à tout acheteur professionnel qui les demande.</li>
          <li>Rappeler qu’un prix de revente ne peut pas être imposé (article L. 442-6 du Code de commerce depuis 2019, L. 442-5 avant) : seulement un prix conseillé.</li></ul>` },
      { q: 'Calculez le coût réel de la première commande après remise et coopération commerciale, et expliquez cette pratique.', points: 6,
        corrige: `<table><tr><th>Calcul</th><th>Résultat</th></tr>
            <tr><td>150 kg × 9,92 €</td><td>1 488,00 € HT</td></tr>
            <tr><td>Remise de 15 % : 1 488 × 0,15</td><td>− 223,20 €</td></tr>
            <tr><td>Montant net facturé</td><td>1 264,80 € HT</td></tr>
            <tr><td>Coopération de 8 % : 1 264,80 × 0,08</td><td>101,18 €</td></tr>
            <tr><td>Coût réel : 1 264,80 − 101,18</td><td><b>1 163,62 € HT (7,76 €/kg)</b></td></tr></table>
          <p><b>Pour le distributeur</b> : le fournisseur paie un vrai service (mise en avant, tête de gondole, ILV/PLV) ; le prix de revient réel baisse sans toucher au prix facturé (marge arrière). <b>Pour le producteur</b> : il achète de la visibilité et évite de baisser son prix catalogue. La coopération doit correspondre à des services réellement rendus (sinon pratique abusive).</p>` },
      { q: 'Calculez les marges avant et pendant l’opération anniversaire.', points: 6,
        corrige: `<p><b>Formules</b> : marge unitaire = PV HT − prix d’achat HT ; marge globale = marge unitaire × quantités ; taux de marge = marge ÷ prix d’achat HT ; taux de marque = marge ÷ PV HT.</p>
          <p>Prix de vente HT (TVA 5,5 %) : 9,99 ÷ 1,055 = <b>9,47 €</b> avant ; 7,99 ÷ 1,055 = <b>7,57 €</b> pendant.</p>
          <div class="attention"><b>À vérifier dans le sujet :</b> ta copie utilise deux prix d’achat différents (8,43 € dans le tableau, 4,46 € dans les calculs) et un prix de vente de 9,92 € qui est en fait le prix d’achat proposé. Les marges ne sont donc pas cohérentes.</div>
          <p><b>Piste de correction</b> (8,43 € = 9,92 × 0,85, soit le prix d’achat après la remise de 15 % ; à confirmer avec l’énoncé) :</p>
          <table><tr><th></th><th>Avant</th><th>Pendant</th></tr>
            <tr><td>PV HT</td><td>9,47 €</td><td>7,57 €</td></tr>
            <tr><td>Prix d’achat HT</td><td>8,43 €</td><td>8,43 − 0,75 = 7,68 €</td></tr>
            <tr><td>Marge unitaire</td><td>1,04 €</td><td><b>− 0,11 €</b></td></tr>
            <tr><td>Marge globale</td><td>1,04 × 78 = 81,12 €</td><td>− 0,11 × 135 ≈ − 14,85 €</td></tr>
            <tr><td>Taux de marge</td><td>1,04 ÷ 8,43 = 12,3 %</td><td>négatif</td></tr>
            <tr><td>Taux de marque</td><td>1,04 ÷ 9,47 = 11,0 %</td><td>négatif</td></tr></table>
          <p>Avec ce prix d’achat, l’opération ferait vendre <b>sous le prix d’achat</b> : c’est de la revente à perte, interdite. Ce serait un bon point à soulever dans ta copie (ou le signe qu’il faut un autre prix d’achat).</p>
          <p>Change le prix d’achat dans les calculatrices pour tester d’autres hypothèses :</p>
          <div data-calc="marge" data-titre="Avant l’opération (par kg)" data-valeurs="pa=8,43;pv=9,47;tva=5,5"></div>
          <div data-calc="marge" data-titre="Pendant l’opération (par kg)" data-valeurs="pa=7,68;pv=7,57;tva=5,5"></div>` },
      { q: 'Calculez et interprétez l’élasticité-prix pendant l’opération, puis concluez.', points: 6,
        corrige: `<p>Variation des quantités : (135 − 78) ÷ 78 = <b>+ 73,08 %</b><br>Variation du prix TTC : (7,99 − 9,99) ÷ 9,99 = <b>− 20,02 %</b><br>
          Élasticité = 73,08 ÷ (− 20,02) = <b>− 3,65</b>, soit 3,65 en valeur absolue.</p>
          <p>La demande est <b>très élastique</b> : une baisse de prix de 1 % fait augmenter les ventes d’environ 3,65 %. Le CA TTC passe de 779,22 € à 1 078,65 € (+ 38,4 %).</p>
          <div data-calc="elasticite" data-titre="L’élasticité des dattes" data-valeurs="p0=9,99;p1=7,99;d0=78;d1=135"></div>
          <p>Pour le magasin : opération de trafic et de fidélisation qui renforce l’image prix bas, à condition de respecter le seuil de revente à perte et de limiter la durée. Pour le fournisseur : il concède 0,75 €/kg mais vend 73 % de volume en plus et gagne en visibilité.</p>` },
      { q: 'Quels sont les intérêts d’un partenariat durable ? Rédigez une note à Mme Naïa.', points: 6,
        corrige: `<p><b>Intérêts</b> : pour Auchan, moins de ruptures, approvisionnement sûr, meilleures conditions, moins de stocks ; pour le fournisseur, débouchés stables, volumes prévisibles, visibilité, moins de risque de déréférencement. Le partenariat doit rester équilibré.</p>
          <p><b>Note (extrait)</b> : objet « Proposition de partenariat avec QualiDat ». Contenu : opérations promotionnelles communes préparées à l’avance (ramadan, anniversaire), coopération merchandising (18 m linéaires, merchandiser, ILV/PLV), logistique commune (prévisions partagées pour livrer sous 5 jours). Justification : demande très élastique (− 3,65) ; on formalise l’existant ; l’ECR et la GPA sont trop lourds pour une seule famille de produits au début. Vigilance : engagements écrits, seuil de revente à perte, services de coopération réellement rendus.</p>` }
    ]
  },
  {
    id: 'epicerie-halles-stocks',
    matiere: 'gestion',
    titre: 'Épicerie des Halles : approvisionnements et stocks',
    resume: 'Wilson, deux cadenciers, démarque, fiche de stock au CMP, méthode des 20/80, rotation : tout le chapitre en un cas.',
    contexte: `
      <p>L’<b>Épicerie des Halles</b> est une épicerie fine du centre de Tours. Sa clientèle vient pour la qualité des produits. Le magasin est ouvert toute l’année ; par convention, on retient une année de <b>360 jours</b>.</p>
      <p>Son produit phare est le paquet de café « Grand Cru Éthiopie » 250 g. Tu assistes la gérante dans la gestion de ses approvisionnements et de ses stocks.</p>`,
    annexes: `
      <h3>Document 1 : le café « Grand Cru Éthiopie »</h3>
      <ul><li>Ventes : 3 600 paquets par an, à un rythme régulier</li><li>Coût d’achat : 5,00 € HT le paquet, transport inclus</li>
        <li>Prix de vente : 8,00 € HT (TVA 5,5 %)</li><li>Coût de passation d’une commande : 18 €</li>
        <li>Taux de possession : 20 % de la valeur du stock moyen</li><li>Rythme actuel : 12 commandes par an</li></ul>
      <h3>Document 2 : le coffret cadeau « Gourmand »</h3>
      <table><tr><th>Semaine</th><th>S1 (30/11)</th><th>S2 (07/12)</th><th>S3 (14/12)</th><th>S4 (21/12)</th></tr>
        <tr><td>Ventes prévues</td><td>20</td><td>35</td><td>60</td><td>15</td></tr></table>
      <p>Stock au 30 novembre : 10 coffrets. Stock de sécurité : 5. Livraison par lots de 12, une semaine après la commande. Coût d’achat : 22 € HT.<br>
      Inventaire : le logiciel annonce 46 coffrets ; le comptage en rayon et en réserve en trouve 43.</p>
      <h3>Document 3 : mouvements du café en novembre</h3>
      <table><tr><th>Date</th><th>Mouvement</th><th>Quantité</th><th>Coût unitaire HT</th></tr>
        <tr><td>01/11</td><td>Stock initial</td><td>200</td><td>5,00 €</td></tr>
        <tr><td>05/11</td><td>Entrée, bon n° 41</td><td>400</td><td>5,25 €</td></tr>
        <tr><td>12/11</td><td>Sortie, bon n° 87</td><td>300</td><td></td></tr>
        <tr><td>18/11</td><td>Entrée, bon n° 42</td><td>200</td><td>5,50 €</td></tr>
        <tr><td>26/11</td><td>Sortie, bon n° 88</td><td>320</td><td></td></tr></table>
      <p>Le magasin valorise son stock au coût moyen pondéré calculé en fin de période.</p>
      <h3>Document 4 : le rayon thés (10 références, 60 000 € de CA annuel)</h3>
      <table><tr><th>Référence</th><th>CA annuel</th></tr>
        <tr><td>Darjeeling</td><td>3 000 €</td></tr><tr><td>Earl Grey</td><td>27 000 €</td></tr><tr><td>Rooibos</td><td>2 400 €</td></tr>
        <tr><td>Thé blanc</td><td>1 800 €</td></tr><tr><td>Thé vert à la menthe</td><td>21 000 €</td></tr><tr><td>Cinq autres références (ensemble)</td><td>4 800 €</td></tr></table>
      <h3>Document 5 : le stock de café sur deux ans</h3>
      <table><tr><th></th><th>Année N-1</th><th>Année N</th></tr>
        <tr><td>Stock au début de l’année (paquets)</td><td>400</td><td>200</td></tr>
        <tr><td>Stock à la fin de l’année (paquets)</td><td>200</td><td>160</td></tr>
        <tr><td>Quantité vendue (paquets)</td><td>3 300</td><td>3 600</td></tr></table>`,
    questions: [
      { q: 'Document 1. Calculez le nombre optimal de commandes de café et la quantité par commande avec le modèle de Wilson. Comparez le coût obtenu à celui du rythme actuel.', points: 4,
        corrige: `<p>C × PU × T = 3 600 × 5 × 0,20 = 3 600. 2 × P = 2 × 18 = 36. 3 600 ÷ 36 = 100. <b>N = √100 = 10 commandes</b> ; <b>Q = 3 600 ÷ 10 = 360 paquets</b>.</p>
          <p>Coût à l’optimum : possession (360 ÷ 2) × 5 × 0,20 = 180 € ; passation 10 × 18 = 180 € ; <b>total 360 €</b>. Les deux coûts sont égaux.</p>
          <p>Rythme actuel, 12 commandes de 300 : possession 150 × 5 × 0,20 = 150 € ; passation 12 × 18 = 216 € ; total <b>366 €</b>. L’économie n’est que de 6 € par an : une commande par mois, plus simple à organiser, reste défendable.</p>
          <div data-calc="wilson"></div>` },
      { q: 'Document 2. Établissez le cadencier d’approvisionnement du coffret sur les quatre semaines, si l’épicerie choisit ses dates de livraison.', points: 3,
        corrige: `<table><tr><th></th><th>S1</th><th>S2</th><th>S3</th><th>S4</th></tr>
          <tr><td>Ventes prévues</td><td>20</td><td>35</td><td>60</td><td>15</td></tr>
          <tr><td>Besoin (ventes + 5)</td><td>25</td><td>40</td><td>65</td><td>20</td></tr>
          <tr><td>Stock initial</td><td>10</td><td>14</td><td>15</td><td>15</td></tr>
          <tr><td>Quantité livrée (lots de 12)</td><td>24</td><td>36</td><td>60</td><td>12</td></tr>
          <tr><td>Stock final</td><td>14</td><td>15</td><td>15</td><td>12</td></tr>
          <tr><td>Date de commande</td><td>23/11</td><td>30/11</td><td>07/12</td><td>14/12</td></tr></table>
          <p>S1 : il manque 25 − 10 = 15, donc 2 lots (24). Stock final 10 + 24 − 20 = 14. S3 : il manque 50, 50 ÷ 12 = 4,17, donc 5 lots (60).</p>` },
      { q: 'Document 2. Refaites le cadencier si le fournisseur ne livre qu’en S1 et en S3. Comparez les deux situations.', points: 3,
        corrige: `<table><tr><th></th><th>S1</th><th>S2</th><th>S3</th><th>S4</th></tr>
          <tr><td>Ventes prévues</td><td>20</td><td>35</td><td>60</td><td>15</td></tr>
          <tr><td>Besoin</td><td>60</td><td>—</td><td>80</td><td>—</td></tr>
          <tr><td>Stock initial</td><td>10</td><td>50</td><td>15</td><td>27</td></tr>
          <tr><td>Quantité livrée</td><td>60</td><td>0</td><td>72</td><td>0</td></tr>
          <tr><td>Stock final</td><td>50</td><td>15</td><td>27</td><td>12</td></tr>
          <tr><td>Date de commande</td><td>23/11</td><td>—</td><td>07/12</td><td>—</td></tr></table>
          <p>S1 : besoin = 20 + 35 + 5 = 60, manque 50, 5 lots. S3 : 60 + 15 + 5 = 80, manque 65, 65 ÷ 12 = 5,42, donc 6 lots (72).</p>
          <p><b>Comparaison :</b> même total livré (132 coffrets), mais stock final moyen de 26 coffrets contre 14. Le magasin immobilise plus d’argent et de place pour le même chiffre d’affaires : la fréquence de livraison est à négocier avec le fournisseur (levier 6), comme le prix.</p>` },
      { q: 'Document 2. Chiffrez la démarque constatée à l’inventaire, en quantité et en valeur.', points: 2,
        corrige: `<p>46 − 43 = <b>3 coffrets</b> manquants : le stock réel est inférieur au théorique, c’est une <b>démarque</b>. Valeur : 3 × 22 = <b>66 €</b> au coût d’achat. Le logiciel est corrigé à 43. Causes possibles : vol, coffret abîmé jeté sans saisie, erreur de caisse.</p>` },
      { q: 'Document 3. Établissez la fiche de stock du café en novembre. Calculez le coût moyen pondéré, la valeur du stock final et la marge réalisée sur les ventes du mois.', points: 4,
        corrige: `<table><tr><th>Date</th><th>Libellé</th><th>Entrée</th><th>PU</th><th>Valeur</th><th>Sortie</th><th>CMP</th><th>Valeur</th><th>Stock</th></tr>
          <tr><td>01/11</td><td>Stock initial</td><td>200</td><td>5,00</td><td>1 000,00</td><td></td><td></td><td></td><td>200</td></tr>
          <tr><td>05/11</td><td>BE n° 41</td><td>400</td><td>5,25</td><td>2 100,00</td><td></td><td></td><td></td><td>600</td></tr>
          <tr><td>12/11</td><td>BS n° 87</td><td></td><td></td><td></td><td>300</td><td>5,25</td><td>1 575,00</td><td>300</td></tr>
          <tr><td>18/11</td><td>BE n° 42</td><td>200</td><td>5,50</td><td>1 100,00</td><td></td><td></td><td></td><td>500</td></tr>
          <tr><td>26/11</td><td>BS n° 88</td><td></td><td></td><td></td><td>320</td><td>5,25</td><td>1 680,00</td><td>180</td></tr>
          <tr><td>30/11</td><td>Total</td><td>800</td><td>5,25</td><td>4 200,00</td><td>620</td><td>5,25</td><td>3 255,00</td><td>180</td></tr></table>
          <p><b>CMP</b> = 4 200 ÷ 800 = <b>5,25 €</b>. <b>Stock final</b> = 180 × 5,25 = <b>945 €</b>. Contrôle : 3 255 + 945 = 4 200 €.</p>
          <p><b>Marge</b> = 620 × (8,00 − 5,25) = <b>1 705 €</b>. Avec l’ancien coût de 5 €, l’épicerie aurait cru gagner 1 860 € : la hausse du prix d’achat lui coûte 155 € de marge en un mois.</p>` },
      { q: 'Document 4. Appliquez la méthode des 20/80 au rayon thés. Quelles références faut-il suivre en priorité ?', points: 2,
        corrige: `<table><tr><th>Rang</th><th>Référence</th><th>CA</th><th>Part</th><th>Cumul</th></tr>
          <tr><td>1</td><td>Earl Grey</td><td>27 000 €</td><td>45,0 %</td><td>45,0 %</td></tr>
          <tr><td>2</td><td>Thé vert à la menthe</td><td>21 000 €</td><td>35,0 %</td><td>80,0 %</td></tr>
          <tr><td>3</td><td>Darjeeling</td><td>3 000 €</td><td>5,0 %</td><td>85,0 %</td></tr>
          <tr><td>4</td><td>Rooibos</td><td>2 400 €</td><td>4,0 %</td><td>89,0 %</td></tr>
          <tr><td>5</td><td>Thé blanc</td><td>1 800 €</td><td>3,0 %</td><td>92,0 %</td></tr>
          <tr><td>6 à 10</td><td>Cinq autres</td><td>4 800 €</td><td>8,0 %</td><td>100,0 %</td></tr></table>
          <p>2 références sur 10, soit 20 % de l’assortiment, font 80 % du CA : la loi est vérifiée. L’<b>Earl Grey</b> et le <b>thé vert à la menthe</b> sont à suivre en priorité (stock de sécurité calculé, inventaire fréquent, commande surveillée) ; une rupture sur le thé blanc est sans gravité.</p>` },
      { q: 'Document 5. Calculez le stock moyen, la rotation et la durée moyenne de stockage du café pour les deux années. Commentez l’évolution en trois temps : fait, sens, recommandation.', points: 4,
        corrige: `<table><tr><th></th><th>N-1</th><th>N</th></tr>
          <tr><td>Stock moyen</td><td>(400 + 200) ÷ 2 = 300</td><td>(200 + 160) ÷ 2 = 180</td></tr>
          <tr><td>Rotation</td><td>3 300 ÷ 300 = 11</td><td>3 600 ÷ 180 = 20</td></tr>
          <tr><td>Durée de stockage</td><td>(300 ÷ 3 300) × 360 = 32,7 jours</td><td>360 ÷ 20 = 18 jours</td></tr></table>
          <p><b>Fait.</b> Le stock moyen passe de 300 à 180 paquets alors que les ventes progressent de 3 300 à 3 600. Le stock tourne 20 fois par an contre 11 ; un paquet reste 18 jours en stock au lieu de 33.</p>
          <p><b>Sens.</b> L’épicerie vend plus avec moins de stock : 120 paquets × 5,25 € = 630 € de trésorerie libérée, et un café plus frais (levier 7).</p>
          <p><b>Recommandation.</b> Maintenir le rythme de commande et surveiller les ruptures : si elles apparaissent, relever le stock de sécurité (levier 2, fidélité).</p>
          <div data-calc="rotation" data-valeurs="si=400;sf=200;v=3300" data-titre="Calculatrice : indicateurs (change pour N-1 ou N)"></div>` }
    ]
  }
];
;

// ===== data/sujets.js =====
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
;

// ===== data/audio.js =====
// Durées (en secondes) des fiches lues à voix haute, voix Piper générées hors-ligne :
// Siwis (voix par défaut) dans audio/<id>.mp3, Tom dans audio/tom/<id>.mp3.
// Une fiche absente de cette liste n'a pas de lecteur audio.
R.audio = {"vente-conseil": 126, "repo": 56, "reclamations": 154, "numerique": 64, "experience-achat": 54, "formation": 203, "evaluer-motivation": 64, "facteurs-motivation": 119, "stimuler-animer": 146, "remuneration": 263, "fixation-prix": 223, "fournisseurs": 247, "boite-outils": 348, "approvisionnements": 590, "gestion-stocks": 492, "adoc-offre": 188, "adoc-organiser": 195, "adoc-performances": 173, "adoc-communication": 151, "adoc-evaluer": 145, "eco-numerique": 263, "echanges-numeriques": 273, "plateformes": 211, "a1-agents-marches": 338, "a1-croissance": 143, "a1-contrat": 300, "a1-responsabilite": 198, "a1-propriete": 208, "a1-statuts": 219, "a1-methode": 252, "a1-entreprise": 202, "a1-organisation": 312, "a1-rse": 156, "a1-decisions": 239, "phygital": 305, "m1-recrutement": 379, "m1-conflits": 365, "m1-crise": 340, "m1-performance": 330, "d1-veille": 224, "d1-pestel": 218, "d1-concurrence": 244, "d1-epreuve": 212, "o1-marche": 305, "o1-gamme": 157, "o1-emerch": 150, "o2-espace": 249, "o2-ethic": 260, "g1-cycles": 226, "g1-bilan": 332, "g1-marge": 193, "cg-concepts": 177, "cg-truman": 160, "cg-information": 141, "cg-methode": 201, "cg1-art": 111};
R.audioVoix = { siwis: R.audio, tom: {"vente-conseil": 136, "repo": 62, "reclamations": 163, "numerique": 73, "experience-achat": 57, "formation": 219, "evaluer-motivation": 68, "facteurs-motivation": 129, "stimuler-animer": 158, "remuneration": 285, "fixation-prix": 238, "fournisseurs": 273, "boite-outils": 355, "approvisionnements": 626, "gestion-stocks": 509, "adoc-offre": 191, "adoc-organiser": 204, "adoc-performances": 183, "adoc-communication": 159, "adoc-evaluer": 156, "eco-numerique": 274, "echanges-numeriques": 290, "plateformes": 219, "a1-agents-marches": 353, "a1-croissance": 153, "a1-contrat": 317, "a1-responsabilite": 207, "a1-propriete": 225, "a1-statuts": 233, "a1-methode": 266, "a1-entreprise": 215, "a1-organisation": 320, "a1-rse": 169, "a1-decisions": 246, "phygital": 328, "m1-recrutement": 399, "m1-conflits": 378, "m1-crise": 359, "m1-performance": 348, "d1-veille": 240, "d1-pestel": 239, "d1-concurrence": 255, "d1-epreuve": 224, "o1-marche": 319, "o1-gamme": 161, "o1-emerch": 162, "o2-espace": 257, "o2-ethic": 278, "g1-cycles": 238, "g1-bilan": 361, "g1-marge": 201, "cg-concepts": 189, "cg-truman": 162, "cg-information": 149, "cg-methode": 217, "cg1-art": 116} };
;

// ===== icones.js =====
// Icônes au trait de l'interface (même dessin que les icônes des matières : 24 × 24, trait arrondi).
// Formes reprises de Lucide (licence ISC). Icone('flamme') renvoie un <svg> à placer dans du HTML ;
// il prend la couleur du texte autour (currentColor) et la taille de la police (1em).
var Icone = (function () {
  'use strict';

  var P = {
    flamme: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    maison: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h5v-6h4v6h5V9.5"/>',
    cible: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    eclair: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    trophee: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>',
    livre: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    monument: '<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7"/><path d="M12 2 20 7H4z"/>',
    calculatrice: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8M16 14v4M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/>',
    calendrier: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    calendrierOk: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
    montagne: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
    doubleCoche: '<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>',
    sansFaute: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76z"/><path d="m9 12 2 2 4-4"/>',
    mallette: '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    repeter: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    rondOk: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    medaille: '<path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"/><path d="M11 12 5.12 2.2M13 12l5.88-9.8M8 7h8"/><circle cx="12" cy="17" r="5"/>',
    rosette: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    ancre: '<path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/><circle cx="12" cy="5" r="3"/>',
    cadenas: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    ampoule: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>',
    envoyer: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    palette: '<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/><circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/>',
    couronne: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z"/><path d="M5 20h14"/>',
    egalite: '<path d="M5 9h14M5 15h14"/>',
    loupe: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    memory: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    cartes: '<rect width="13" height="17" x="8" y="2" rx="2"/><path d="M5 6.5V20a2 2 0 0 0 2 2h9"/>',
    liste: '<path d="M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>',
    crayon: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/><path d="m15 5 4 4"/>',
    copie: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8M16 17H8M10 9H8"/>',
    rondCroix: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
    chrono: '<path d="M10 2h4M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
    imprimante: '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect width="12" height="8" x="6" y="14" rx="1"/>',
    des: '<rect width="12" height="12" x="2" y="10" rx="2"/><path d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"/><path d="M6 18h.01M10 14h.01M15 6h.01M18 9h.01"/>',
    telephone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
    alerte: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
    lien: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    pressePapier: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
    disquette: '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
    dossierOuvert: '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>',
    dossier: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',
    micro: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',
    bibliotheque: '<path d="m16 6 4 14M12 6v14M8 8v12M4 4v16"/>',
    etoile: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
    carnet: '<path d="M2 6h4M2 10h4M2 14h4M2 18h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/>',
    casque: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    boussole: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
    epees: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/><path d="M14.5 6.5 18 3h3v3l-3.5 3.5M5 14l4 4M7 17l-3 3M3 19l2 2"/>',
    agrandir: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
    rythme: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    drapeau: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
    plume: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    trombone: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    lecture: '<path d="M6 3l14 9-14 9z"/>',
    pause: '<rect width="4" height="16" x="14" y="4" rx="1"/><rect width="4" height="16" x="6" y="4" rx="1"/>',
    sonOui: '<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z"/><path d="M16 9a5 5 0 0 1 0 6M19.36 18.36a9 9 0 0 0 0-12.72"/>',
    sonNon: '<path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z"/><path d="m22 9-6 6M16 9l6 6"/>',
    contraste: '<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12z"/>',
    tendance: '<path d="M22 7 13.5 15.5l-5-5L2 17"/><path d="M16 7h6v6"/>',

    // Matières (servent aussi de portrait aux boss)
    // Relation client : deux bulles de dialogue
    drcv: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h8A2.5 2.5 0 0 1 17 6.5v4a2.5 2.5 0 0 1-2.5 2.5H10l-3.5 3v-3h0A2.5 2.5 0 0 1 4 10.5z"/><path d="M19.5 9.5A2 2 0 0 1 21 11.4v3.6a2 2 0 0 1-2 2h-.5v2.5L15.5 17H13a2 2 0 0 1-1.7-1"/><path d="M8 8.5h5M8 11h3"/>',
    // Offre commerciale : vitrine avec store
    adoc: '<path d="M3.5 9 5 4.5h14L20.5 9"/><path d="M3.5 9a2.1 2.1 0 0 0 4.25 0 2.1 2.1 0 0 0 4.25 0 2.1 2.1 0 0 0 4.25 0 2.1 2.1 0 0 0 4.25 0"/><path d="M5 11.5V20h14v-8.5"/><path d="M10 20v-5h4v5"/>',
    // Management : une équipe
    management: '<circle cx="12" cy="7.5" r="2.8"/><path d="M6.5 19.5v-1.2A4.3 4.3 0 0 1 10.8 14h2.4a4.3 4.3 0 0 1 4.3 4.3v1.2"/><circle cx="5" cy="9.5" r="2"/><path d="M2 18v-.8A3 3 0 0 1 5 14.2h.8"/><circle cx="19" cy="9.5" r="2"/><path d="M22 18v-.8a3 3 0 0 0-3-3h-.8"/>',
    // Gestion : graphique en barres avec tendance
    gestion: '<path d="M4 4v16h16"/><path d="M8 16v-4M12 16V9M16 16v-6"/><path d="m7 9.5 4-3.5 3 2 5-4.5"/><path d="M16.5 3.5H19V6"/>',
    // Anglais : un globe
    anglais: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.4 3.8 5.3 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.3-3.8-8.5s1.2-6.1 3.8-8.5z"/><path d="M5.2 7.5h13.6M5.2 16.5h13.6"/>',
    // CEJM : une balance (économie, droit, management)
    // Culture G : un livre ouvert
    cultureg: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/>',
    cejm: '<path d="M12 4v16M8 20h8"/><path d="M5 7h14"/><path d="M5 7 2.5 13a2.5 2.5 0 0 0 5 0z"/><path d="M19 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/><circle cx="12" cy="4" r="1"/>'
  };

  function Icone(nom, cls) {
    return P[nom] ? '<svg class="i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + P[nom] + '</svg>' : '';
  }
  return Icone;
})();
;

// ===== jeu.js =====
// Côté ludique et mémorisation : XP, grades, flamme, étoiles, badges, missions du jour,
// révision des erreurs (répétition espacée) et Défi éclair.
// La progression reste dans le navigateur (localStorage) : rien n'est envoyé ailleurs.
var Jeu = (function () {
  'use strict';

  var CLE = 'revision-bts-jeu';
  var NIVEAUX = [
    [0, 'Stagiaire'], [100, 'Vendeur'], [300, 'Vendeur confirmé'], [600, 'Conseiller expert'],
    [1000, 'Chef de rayon'], [1600, 'Manager'], [2500, 'Directeur de magasin'], [4000, 'Légende de Sport’Tours']
  ];

  function vierge() {
    return { xp: 0, jours: { dernier: '', serie: 0, max: 0 }, lues: {}, best: {}, badges: {}, corr: {},
             srs: {}, cartes: {}, jour: { date: '', c: {}, missions: [], faites: {} }, duelNoms: null, reglages: {}, parFiche: {}, notes: {}, favoris: {}, semaine: { id: '', c: {}, jours: {}, fait: false },
             stats: { bonnes: 0, reponses: 0, qcm: 0, defis: 0, record: 0, comboMax: 0, missions: 0 } };
  }
  var E = vierge();
  try {
    var brut = JSON.parse(localStorage.getItem(CLE));
    if (brut && typeof brut === 'object') {
      for (var k in E) if (brut[k] !== undefined) E[k] = brut[k];
      var v = vierge();
      for (var s in v.stats) if (E.stats[s] === undefined) E.stats[s] = 0;
      for (var j in v.jour) if (E.jour[j] === undefined) E.jour[j] = v.jour[j];
    }
  } catch (e) {}
  function sauver() { try { localStorage.setItem(CLE, JSON.stringify(E)); } catch (e) {} }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function jour(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  // Par le calendrier (et non en ajoutant 24 h) : juste même les nuits de changement d'heure.
  function dansJours(n) { var d = new Date(); return jour(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12)); }
  function melanger(t) {
    t = t.slice();
    for (var i = t.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = t[i]; t[i] = t[j]; t[j] = x; }
    return t;
  }

  // ---------- Banque de questions ----------
  // Chaque question reçoit un identifiant stable (fiche + empreinte de l'énoncé), pour la révision des erreurs.

  function empreinte(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }
  var cacheQ = null;
  function questions() {
    if (cacheQ) return cacheQ;
    cacheQ = [];
    R.fiches.forEach(function (f) {
      ((R.qcm && R.qcm[f.id]) || []).forEach(function (q) {
        cacheQ.push({ id: f.id + '#' + empreinte(q[0]), q: q, f: f });
      });
    });
    return cacheQ;
  }
  function questionsDe(ficheId) { return questions().filter(function (x) { return x.f.id === ficheId; }); }
  function questionsMatiere(mid) { return questions().filter(function (x) { return x.f.matiere === mid; }); }
  var indexQ = null;
  function parId(id) {
    if (!indexQ) { indexQ = {}; questions().forEach(function (x) { indexQ[x.id] = x; }); }
    return indexQ[id];
  }

  // ---------- Niveau et flamme ----------

  function niveau(xp) {
    var i = 0;
    while (i + 1 < NIVEAUX.length && xp >= NIVEAUX[i + 1][0]) i++;
    var bas = NIVEAUX[i][0], haut = NIVEAUX[i + 1] ? NIVEAUX[i + 1][0] : null;
    return { n: i + 1, nom: NIVEAUX[i][1], bas: bas, haut: haut,
             pct: haut ? Math.round((xp - bas) / (haut - bas) * 100) : 100 };
  }

  function marquerJour() {
    var auj = jour(), hier = dansJours(-1);
    if (E.jours.dernier === auj) return;
    E.jours.serie = E.jours.dernier === hier ? E.jours.serie + 1 : 1;
    E.jours.max = Math.max(E.jours.max, E.jours.serie);
    E.jours.dernier = auj;
  }
  // La flamme s'éteint si on a sauté un jour.
  function serieActuelle() {
    return (E.jours.dernier === jour() || E.jours.dernier === dansJours(-1)) ? E.jours.serie : 0;
  }

  var ecouteurs = [];
  function surChangement(fn) { ecouteurs.push(fn); }
  function prevenir() { ecouteurs.forEach(function (fn) { try { fn(); } catch (e) {} }); }

  function gagner(xp, raison, discret) {
    if (!xp) return;
    var avant = niveau(E.xp).n;
    E.xp += xp;
    marquerJour();
    verifierBadges();
    sauver();
    majChip();
    if (!discret) toast('+' + xp + ' XP' + (raison ? ' · ' + raison : ''));
    var apres = niveau(E.xp);
    if (apres.n > avant) {
      toast('Niveau ' + apres.n + ' : ' + apres.nom, 'grand');
      confettis();
      son('niveau');
    }
    prevenir();
  }

  function majChip() {
    var c = document.getElementById('niveau');
    if (!c) return;
    var nv = niveau(E.xp), f = serieActuelle();
    c.innerHTML = '<span class="chip-nv">Niv. ' + nv.n + '</span><span class="chip-barre"><i style="width:' + nv.pct + '%"></i></span>' +
      (f ? '<span class="chip-flamme" title="Jours de révision d’affilée">' + Icone('flamme') + ' ' + f + '</span>' : '');
    c.title = nv.nom + ' · ' + E.xp + ' XP';
  }

  // ---------- Notifications, confettis, sons ----------

  var pile;
  function toast(txt, type) {
    if (!pile) { pile = document.createElement('div'); pile.className = 'toasts'; pile.setAttribute('aria-live', 'polite'); document.body.appendChild(pile); }
    var t = document.createElement('div');
    t.className = 'toast' + (type ? ' ' + type : '');
    t.textContent = txt;
    pile.appendChild(t);
    setTimeout(function () { t.classList.add('sort'); }, type === 'grand' ? 2600 : 1600);
    setTimeout(function () { t.remove(); }, type === 'grand' ? 3000 : 2000);
  }

  function confettis() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var box = document.createElement('div');
    box.className = 'confettis';
    var couleurs = ['#e8a33d', '#b85c1e', '#1d6b6b', '#2f5fb3', '#6b4fa0', '#f5f2ec'];
    for (var i = 0; i < 60; i++) {
      var s = document.createElement('i');
      s.style.left = Math.random() * 100 + '%';
      s.style.background = couleurs[i % couleurs.length];
      s.style.animationDelay = (Math.random() * 0.4) + 's';
      s.style.animationDuration = (1.4 + Math.random() * 1.2) + 's';
      s.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
      box.appendChild(s);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 3200);
  }

  // Remplacé par de vrais sons dans un lot suivant ; pour l'instant, rien.
  function son() {}

  // ---------- Badges ----------

  var BADGES = [
    ['premier-qcm', Icone('cible'), 'Premier pas', 'Terminer un premier QCM'],
    ['sans-faute', Icone('sansFaute'), 'Sans-faute', 'Faire un QCM parfait'],
    ['serie-5', Icone('flamme'), 'En feu', '5 bonnes réponses d’affilée'],
    ['serie-10', Icone('tendance'), 'Inarrêtable', '10 bonnes réponses d’affilée'],
    ['lecteur-5', Icone('livre'), 'Rat de bibliothèque', 'Lire 5 fiches jusqu’au bout'],
    ['toutes-fiches', Icone('monument'), 'Tout vu', 'Lire toutes les fiches du site'],
    ['calculs', Icone('calculatrice'), 'As du calcul', 'Ouvrir les 9 corrections de la page Formules'],
    ['eclair', Icone('eclair'), 'Éclair', 'Terminer un Défi éclair'],
    ['eclair-8', Icone('trophee'), 'Champion éclair', 'Au moins 8/10 au Défi éclair'],
    ['flamme-3', Icone('calendrierOk'), 'Régulier', 'Réviser 3 jours d’affilée'],
    ['flamme-7', Icone('montagne'), 'Assidu', 'Réviser 7 jours d’affilée'],
    ['cent', Icone('doubleCoche'), 'Centurion', '100 bonnes réponses au total'],
    ['manager', Icone('mallette'), 'Promu manager', 'Atteindre le niveau Manager'],
    ['revision', Icone('repeter'), 'Mémoire d’éléphant', 'Terminer une révision des erreurs'],
    ['journee', Icone('rondOk'), 'Journée parfaite', 'Réussir les 3 missions d’une journée'],
    ['missions-10', Icone('etoile'), 'Employé du mois', 'Réussir 10 missions au total'],
    ['ancre', Icone('ancre'), 'Bien ancré', '20 questions rangées dans la boîte « sue »'],
    ['defi-ami', Icone('rosette'), 'Défi relevé', 'Battre le score d’un ami au Défi éclair']
  ];
  var conditionsExtra = []; // ajoutées par les autres modules (activités)
  function conditions() {
    var c = {
      'premier-qcm': E.stats.qcm >= 1,
      'serie-5': E.stats.comboMax >= 5,
      'serie-10': E.stats.comboMax >= 10,
      'lecteur-5': Object.keys(E.lues).length >= 5,
      'toutes-fiches': R.fiches.length > 0 && R.fiches.every(function (f) { return E.lues[f.id]; }),
      // Seules les 9 corrections de la page Formules comptent (pas les révisions express ni les études de cas).
      'calculs': Object.keys(E.corr).filter(function (k) { return /^\d+$/.test(k); }).length >= 9,
      'eclair': E.stats.defis >= 1,
      'flamme-3': E.jours.max >= 3,
      'flamme-7': E.jours.max >= 7,
      'cent': E.stats.bonnes >= 100,
      'manager': E.xp >= 1600,
      'missions-10': E.stats.missions >= 10,
      'ancre': Object.keys(E.srs).filter(function (k) { return E.srs[k][0] >= 3; }).length >= 20
    };
    conditionsExtra.forEach(function (fn) { var x = fn(E); for (var id in x) c[id] = x[id]; });
    return c;
  }
  function ajouterBadges(liste, fn) {
    liste.forEach(function (b) { BADGES.push(b); });
    if (fn) conditionsExtra.push(fn);
  }
  function debloquer(id) {
    if (E.badges[id]) return;
    E.badges[id] = jour();
    var b = BADGES.filter(function (x) { return x[0] === id; })[0];
    if (b) setTimeout(function () { toast('Badge débloqué : ' + b[2], 'grand'); son('badge'); }, 400);
  }
  function verifierBadges() {
    var c = conditions();
    for (var id in c) if (c[id]) debloquer(id);
  }

  // ---------- Révision des erreurs (répétition espacée, méthode des boîtes) ----------
  // E.srs[id] = [boîte, prochaine date]. Boîte 0 : à revoir aujourd'hui. Chaque bonne réponse fait monter
  // la question d'une boîte et l'espace davantage ; une erreur la renvoie en boîte 0.

  var ECARTS = [0, 1, 3, 7, 14, 30];
  function planifier(id, juste) {
    if (!id) return;
    var b = E.srs[id];
    var boite = juste ? (b ? Math.min(b[0] + 1, 5) : 2) : 0;
    E.srs[id] = [boite, dansJours(ECARTS[boite])];
  }
  function aRevoir() {
    var auj = jour();
    return questions().filter(function (x) { var s = E.srs[x.id]; return s && s[1] <= auj; })
      .sort(function (a, b) { return E.srs[a.id][0] - E.srs[b.id][0]; });
  }
  function boites() {
    var t = [0, 0, 0, 0, 0, 0];
    questions().forEach(function (x) { var s = E.srs[x.id]; if (s) t[s[0]]++; });
    return t;
  }

  // ---------- Missions du jour ----------

  function MISSIONS() {
    var m = [
      { id: 'qcm', txt: 'Terminer 2 QCM', cle: 'qcm', obj: 2, lien: '#/' },
      { id: 'bonnes', txt: 'Donner 15 bonnes réponses', cle: 'bonnes', obj: 15, lien: '#/defi' },
      { id: 'defi', txt: 'Jouer un Défi éclair', cle: 'defi', obj: 1, lien: '#/defi' },
      { id: 'parfait', txt: 'Réussir un QCM sans faute', cle: 'parfait', obj: 1, lien: '#/' },
      { id: 'calcul', txt: 'Faire un calcul de la page Formules', cle: 'calcul', obj: 1, lien: '#/formules' },
      { id: 'revoir', txt: 'Faire ta révision des erreurs', cle: 'revoir', obj: 1, lien: '#/revoir', si: function () { return aRevoir().length > 0; } },
      { id: 'fiche', txt: 'Lire une nouvelle fiche jusqu’au bout', cle: 'fiche', obj: 1, lien: '#/',
        si: function () { return R.fiches.some(function (f) { return !E.lues[f.id]; }); } }
    ];
    R.matieres.forEach(function (mt) {
      if (questionsMatiere(mt.id).length) m.push({ id: 'm-' + mt.id, txt: '5 bonnes réponses en ' + mt.nom, cle: 'm:' + mt.id, obj: 5, lien: '#/' + mt.id });
    });
    missionsExtra.forEach(function (x) { m.push(x); });
    return m;
  }
  var missionsExtra = [];
  function ajouterMissions(liste) { liste.forEach(function (x) { missionsExtra.push(x); }); }

  // Tirage stable pour la journée : les 3 missions ne changent pas si on recharge la page.
  function graine(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function nouvelleJournee() {
    var auj = jour();
    if (E.jour.date === auj && E.jour.missions.length) return;
    var pool = MISSIONS().filter(function (x) { return !x.si || x.si(); });
    var g = graine(auj);
    pool.sort(function (a, b) { return (graine(a.id + g) % 1000) - (graine(b.id + g) % 1000); });
    E.jour = { date: auj, c: {}, missions: pool.slice(0, 3).map(function (x) { return x.id; }), faites: {} };
    sauver();
  }
  function missionsDuJour() {
    nouvelleJournee();
    var defs = MISSIONS();
    return E.jour.missions.map(function (id) {
      var d = defs.filter(function (x) { return x.id === id; })[0];
      if (!d) return null;
      return { id: id, txt: d.txt, obj: d.obj, lien: d.lien, n: Math.min(E.jour.c[d.cle] || 0, d.obj), faite: !!E.jour.faites[id] };
    }).filter(Boolean);
  }
  // Identifiant de semaine ISO, ex. « 2026-S41 ».
  function semaineId(d) {
    d = d ? new Date(d) : new Date();
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), j = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - j);
    var an = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    return t.getUTCFullYear() + '-S' + ('0' + Math.ceil(((t - an) / 864e5 + 1) / 7)).slice(-2);
  }
  function compter(cle, n) {
    nouvelleJournee();
    E.jour.c[cle] = (E.jour.c[cle] || 0) + (n || 1);
    // Même compteur à l'échelle de la semaine (défi de la semaine).
    var sid = semaineId();
    if (!E.semaine || E.semaine.id !== sid) E.semaine = { id: sid, c: {}, jours: {}, fait: false };
    E.semaine.c[cle] = (E.semaine.c[cle] || 0) + (n || 1);
    E.semaine.jours[jour()] = true;
    var defs = MISSIONS(), toutes = true, nouvelle = 0;
    E.jour.missions.forEach(function (id) {
      var d = defs.filter(function (x) { return x.id === id; })[0];
      if (!d) return;
      if (!E.jour.faites[id] && (E.jour.c[d.cle] || 0) >= d.obj) {
        E.jour.faites[id] = true; nouvelle++;
        E.stats.missions++;
        setTimeout(function () { toast('Mission accomplie : ' + d.txt, 'grand'); }, 300);
      }
      if (!E.jour.faites[id]) toutes = false;
    });
    sauver();
    if (nouvelle) {
      gagner(30 * nouvelle, 'mission', true); // 30 XP par mission, même si plusieurs se terminent en même temps
      if (toutes && E.jour.missions.length) { debloquer('journee'); gagner(50, 'journée parfaite', true); confettis(); }
    }
    prevenir();
  }

  // ---------- Événements venant des pages ----------

  var combo = 0;
  // Retourne la série en cours, affichée par le QCM. id : identifiant de la question (révision des erreurs).
  function reponse(juste, discret, id) {
    E.stats.reponses++;
    planifier(id, juste);
    var x = id && parId(id);
    if (x) { var t = E.parFiche[x.f.id] || (E.parFiche[x.f.id] = [0, 0]); t[1]++; if (juste) t[0]++; } // réussite par chapitre
    if (juste) {
      combo++;
      E.stats.bonnes++;
      E.stats.comboMax = Math.max(E.stats.comboMax, combo);
      gagner(10 + (combo >= 3 ? 5 : 0), combo >= 3 ? 'série de ' + combo : '', discret);
      compter('bonnes');
      if (x) compter('m:' + x.f.matiere);
      son('bon');
    } else {
      combo = 0;
      marquerJour(); sauver(); majChip();
      son('faux');
    }
    return combo;
  }

  function qcmFini(cle, bonnes, total) {
    E.stats.qcm++;
    var b = E.best[cle];
    if (!b || bonnes / total > b[0] / b[1]) E.best[cle] = [bonnes, total];
    compter('qcm');
    if (bonnes === total) { compter('parfait'); debloquer('sans-faute'); confettis(); gagner(20, 'sans-faute'); }
    else { verifierBadges(); sauver(); }
  }

  function ficheLue(id) {
    if (E.lues[id]) return;
    E.lues[id] = jour();
    gagner(15, 'fiche lue');
    compter('fiche');
  }

  function correction(i) {
    compter('calcul');
    if (E.corr[i]) return;
    E.corr[i] = true;
    gagner(5, 'correction');
  }

  // ---------- Étoiles et progression ----------

  function nbEtoiles(id) {
    var b = E.best['fiche:' + id];
    if (!b) return 0;
    var r = b[0] / b[1];
    return r === 1 ? 3 : r >= 0.8 ? 2 : r >= 0.6 ? 1 : 0;
  }
  function etoiles(id) {
    var n = nbEtoiles(id);
    return '<span class="etoiles" title="Meilleur QCM : ' + (E.best['fiche:' + id] ? E.best['fiche:' + id].join(' / ') : 'pas encore fait') + '">' +
      '★★★'.slice(0, n) + '<i>' + '★★★'.slice(n) + '</i></span>' +
      (E.lues[id] ? '<span class="lue">✓ lue</span>' : '');
  }
  function progression(fiches) {
    if (!fiches.length) return '';
    var lues = fiches.filter(function (f) { return E.lues[f.id]; }).length;
    var et = fiches.reduce(function (s, f) { return s + nbEtoiles(f.id); }, 0);
    var pct = Math.round((lues + et) / (fiches.length * 4) * 100);
    return '<span class="progression"><span class="prog-barre"><i style="width:' + pct + '%"></i></span>' +
      '<span class="prog-txt">' + lues + '/' + fiches.length + ' lues · ★ ' + et + '/' + fiches.length * 3 + '</span></span>';
  }

  // ---------- Bandeau d'accueil ----------

  // Titre du bandeau : la date du jour (« Mercredi 11 novembre »), plutôt qu'une salutation.
  function salut() {
    var t = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  function hero() {
    var nv = niveau(E.xp), f = serieActuelle(), ms = missionsDuJour(), ar = aRevoir().length;
    var dejaJoue = Object.keys(E.srs).length > 0;
    return '<section class="hero">' +
      '<div class="hero-haut">' +
        '<div class="hero-salut"><b>' + salut() + '</b><span>' + (f ? Icone('flamme') + ' ' + f + ' jour' + (f > 1 ? 's' : '') + ' de révision d’affilée' : 'Une petite session aujourd’hui ?') + '</span></div>' +
        '<a class="hero-grade" href="#/profil"><span class="hero-n">' + nv.n + '</span><span><b>' + esc(nv.nom) + '</b>' +
          '<span class="prog-barre"><i style="width:' + nv.pct + '%"></i></span><small>' + E.xp + ' XP</small></span></a>' +
      '</div>' +
      '<div id="hero-magasin"></div>' +
      '<div class="hero-missions"><div class="hero-titre">Missions du jour</div>' + ms.map(function (m) {
        return '<a class="mission' + (m.faite ? ' faite' : '') + '" href="' + m.lien + '"><span class="mission-coche">' + (m.faite ? '✓' : '') + '</span>' +
          '<span class="mission-txt">' + esc(m.txt) + '</span><span class="mission-n">' + m.n + '/' + m.obj + '</span>' +
          '<span class="mission-barre"><i style="width:' + Math.round(m.n / m.obj * 100) + '%"></i></span></a>';
      }).join('') + '<p class="hero-bonus">+30 XP par mission, +50 si les trois sont faites</p></div>' +
      '<a class="hero-revoir' + (ar ? ' actif' : '') + '" href="#/revoir"><span class="ico">' + Icone('repeter') + '</span><span><b>' +
        (ar ? ar + ' question' + (ar > 1 ? 's' : '') + ' à revoir aujourd’hui' : dejaJoue ? 'Rien à revoir aujourd’hui' : 'Révision des erreurs') +
        '</b><span>' + (ar ? 'Les questions que tu as ratées, au bon moment' : dejaJoue ? 'Tes questions reviendront quand il faudra' : 'Réponds à des QCM : tes erreurs reviendront ici') + '</span></span></a>' +
    '</section>';
  }

  // ---------- Page Révision des erreurs ----------

  // Cartes mémo dues aujourd'hui, par matière (elles ont leur propre répétition espacée).
  function cartesARevoir() {
    if (typeof Activites === 'undefined') return '';
    var l = R.matieres.map(function (m) { var s = Activites.etatCartes(m); return { m: m, n: s.dues.length }; }).filter(function (x) { return x.n; });
    return l.length ? '<h2 class="titre-section">Cartes mémo à revoir</h2><div class="activites">' + l.map(function (x) {
      return '<a class="activite" href="#/' + x.m.id + '/cartes" style="--c:' + x.m.couleur + '"><span class="activite-ico">' + Icone('cartes') + '</span><span><b>' + esc(x.m.nom) + '</b><span>' + x.n + ' carte' + (x.n > 1 ? 's' : '') + ' à revoir aujourd’hui</span></span></a>';
    }).join('') + '</div>' : '';
  }

  function pageRevoir(app) {
    document.title = 'Révision des erreurs · Révisions BTS MCO';
    var dus = aRevoir(), bx = boites();
    var noms = ['À revoir', 'Demain', 'Dans 3 j', 'Dans 7 j', 'Dans 14 j', 'Sue (30 j)'];
    var tableau = '<div class="boites">' + bx.map(function (n, i) {
      return '<div class="boite b' + i + '"><strong>' + n + '</strong><span>' + noms[i] + '</span></div>';
    }).join('') + '</div>';
    app.innerHTML =
      '<nav class="fil"><a href="#/">Matières</a> › Révision des erreurs</nav>' +
      '<section class="defi defi-accueil">' +
        '<div class="defi-eclair">' + Icone('repeter') + '</div><h1>Révision des erreurs</h1>' +
        '<p>Chaque question ratée revient ici le jour même. Chaque bonne réponse l’éloigne : demain, puis dans 3, 7, 14 et 30 jours. C’est la répétition espacée : on revoit au moment où on allait oublier.</p>' +
        tableau +
        (dus.length
          ? '<button type="button" class="defi-go">Réviser ' + Math.min(dus.length, 15) + ' question' + (dus.length > 1 ? 's' : '') + '</button>'
          : '<p class="vide">' + (Object.keys(E.srs).length ? 'Rien à revoir aujourd’hui. Reviens demain.' : 'Fais quelques QCM ou un Défi éclair : tes erreurs arriveront ici.') + '</p>') +
      '</section>' + cartesARevoir();
    var go = app.querySelector('.defi-go');
    if (go) go.addEventListener('click', function () {
      Activites.serie(app, {
        titre: 'Révision des erreurs', fil: 'Révision des erreurs', items: dus.slice(0, 15), reprendre: true,
        fin: function (r) {
          compter('revoir');
          debloquer('revision');
          if (r.total) gagner(r.bonnes * 2, 'révision', true);
          sauver();
          return '<p>Les questions réussies sont parties dans une boîte plus lointaine. Les autres reviendront.</p>';
        },
        rejouer: '#/revoir'
      });
    });
  }

  // ---------- Page Profil ----------

  function pageProfil(app) {
    document.title = 'Mon profil · Révisions BTS MCO';
    var nv = niveau(E.xp);
    var taux = E.stats.reponses ? Math.round(E.stats.bonnes / E.stats.reponses * 100) : 0;
    app.innerHTML =
      '<nav class="fil"><a href="#/">Matières</a> › Mon profil</nav>' +
      '<section class="profil">' +
        '<div class="profil-niveau"><span class="profil-n">' + nv.n + '</span><div>' +
          '<b>' + esc(nv.nom) + '</b><span>' + E.xp + ' XP' + (nv.haut ? ' · encore ' + (nv.haut - E.xp) + ' XP pour « ' + esc(NIVEAUX[nv.n][1]) + ' »' : ' · niveau maximum') + '</span>' +
          '<span class="prog-barre grande"><i style="width:' + nv.pct + '%"></i></span></div></div>' +
        '<div id="magasin"></div>' +
        '<div class="chiffres">' +
          '<div><b>Flamme</b><strong><span class="emoji">' + Icone('flamme') + '</span> ' + serieActuelle() + '</strong><span>jour' + (serieActuelle() > 1 ? 's' : '') + ' d’affilée · record ' + E.jours.max + '</span></div>' +
          '<div><b>Bonnes réponses</b><strong>' + E.stats.bonnes + '</strong><span>' + taux + ' % de réussite</span></div>' +
          '<div><b>Fiches lues</b><strong>' + Object.keys(E.lues).length + '/' + R.fiches.length + '</strong><span>jusqu’au bout</span></div>' +
          '<div><b>Défi éclair</b><strong>' + E.stats.record + '</strong><span>points, record</span></div>' +
          '<div><b>Missions</b><strong>' + E.stats.missions + '</strong><span>réussies au total</span></div>' +
        '</div>' +
      '</section>' +
      '<div id="installer"></div>' +
      '<h2 class="titre-section">Badges (' + Object.keys(E.badges).length + '/' + BADGES.length + ')</h2>' +
      '<div class="badges">' + BADGES.map(function (b) {
        var ok = E.badges[b[0]];
        return '<div class="badge' + (ok ? ' ok' : '') + '"><span class="badge-ico">' + (ok ? b[1] : Icone('cadenas')) + '</span>' +
          '<b>' + esc(b[2]) + '</b><span>' + esc(b[3]) + '</span></div>';
      }).join('') + '</div>' +
      '<h2 class="titre-section">Les grades</h2>' +
      '<ol class="grades">' + NIVEAUX.map(function (g, i) {
        return '<li class="' + (i + 1 < nv.n ? 'passe' : i + 1 === nv.n ? 'actuel' : '') + '"><b>' + (i + 1) + '. ' + esc(g[1]) + '</b><span>' + g[0] + ' XP</span></li>';
      }).join('') + '</ol>' +
      '<p class="profil-raz"><button type="button" id="raz">Remettre ma progression à zéro</button></p>';
    document.getElementById('raz').addEventListener('click', function () {
      if (!confirm('Effacer toute ta progression (XP, badges, étoiles, révisions) ?')) return;
      E = vierge(); sauver(); majChip(); pageProfil(app);
    });
    prevenirProfil.forEach(function (fn) { fn(app); });
  }
  var prevenirProfil = [];
  function surProfil(fn) { prevenirProfil.push(fn); }

  // ---------- Défi éclair ----------

  var DUREE = 20; // secondes par question
  var minuteur = null;
  function stopMinuteur() { if (minuteur) { clearInterval(minuteur); minuteur = null; } }
  // Jeton de page : il change à chaque navigation. Un délai lancé sur une page ne doit pas agir sur la suivante.
  var jetonPage = 0;
  function quitterPage() { stopMinuteur(); jetonPage++; }
  function apres(ms, fn) { var j = jetonPage; return setTimeout(function () { if (j === jetonPage) fn(); }, ms); }

  // Hasard reproductible : avec la même graine, on obtient les mêmes questions dans le même ordre.
  // C'est ce qui permet d'envoyer un défi à un ami sans serveur (la graine voyage dans le lien).
  function hasard(graine) {
    var a = graine >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function melangerAvec(t, rnd) {
    t = t.slice();
    for (var i = t.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), x = t[i]; t[i] = t[j]; t[j] = x; }
    return t;
  }

  // adversaire : { graine, score, nom } quand on relève le défi d'un ami (lien #/defi/graine/score/nom).
  function pageDefi(app, adversaire) {
    document.title = 'Défi éclair · Révisions BTS MCO';
    stopMinuteur();
    app.innerHTML =
      '<nav class="fil"><a href="#/">Matières</a> › Défi éclair</nav>' +
      '<section class="defi defi-accueil">' +
        '<div class="defi-eclair">' + Icone('eclair') + '</div><h1>Défi éclair</h1>' +
        (adversaire
          ? '<p class="defi-adversaire"><b>' + esc(adversaire.nom) + '</b> te défie : <b>' + adversaire.score + ' points</b> à battre, sur exactement les mêmes questions.</p>'
          : '<p>10 questions tirées dans toutes les matières, <b>' + DUREE + ' secondes</b> pour chacune.</p>') +
        '<ul><li>Bonne réponse : <b>100 points</b> + un bonus de vitesse</li><li>3 bonnes d’affilée et plus : <b>bonus de série</b> ' + Icone('flamme') + '</li><li>À la fin : la correction de tes erreurs, et un lien pour défier un ami</li></ul>' +
        '<p class="defi-record">Ton record : <b>' + E.stats.record + '</b> points</p>' +
        '<button type="button" class="defi-go">' + (adversaire ? 'Relever le défi' : 'C’est parti') + '</button>' +
      '</section>';
    app.querySelector('.defi-go').addEventListener('click', function () {
      lancerDefi(app, adversaire ? adversaire.graine : Math.floor(Math.random() * 1e9), adversaire);
    });
  }

  function lancerDefi(app, graine, adversaire) {
    var rnd = hasard(graine);
    var qs = melangerAvec(questions(), rnd).slice(0, 10), i = 0, score = 0, bonnes = 0, serie = 0, erreurs = [];
    // L'ordre des réponses est tiré d'avance : identique pour les deux joueurs.
    var ordres = qs.map(function (it) { return melangerAvec([0, 1, 2, 3].slice(0, it.q[1].length), rnd); });

    function question() {
      stopMinuteur();
      var it = qs[i], m = R.matieres.filter(function (x) { return x.id === it.f.matiere; })[0];
      var reps = ordres[i].map(function (k) { return { txt: it.q[1][k], ok: k === 0 }; });
      app.innerHTML =
        '<section class="defi">' +
          '<div class="defi-haut"><span>Question ' + (i + 1) + '/' + qs.length + '</span><span class="defi-score">' + score + ' pts</span>' +
            (serie >= 2 ? '<span class="defi-serie">' + Icone('flamme') + ' ' + serie + '</span>' : '') + '</div>' +
          (adversaire ? '<p class="defi-cible">À battre : ' + adversaire.score + ' pts (' + esc(adversaire.nom) + ')</p>' : '') +
          '<div class="defi-temps"><i></i></div>' +
          '<span class="defi-tag" style="--c:' + m.couleur + '">' + esc(m.nom) + ' · ' + esc(it.f.titre) + '</span>' +
          '<h2 class="defi-q">' + it.q[0] + '</h2>' +
          '<div class="qcm-reps defi-reps">' + reps.map(function (r, k) {
            return '<button type="button" data-ok="' + (r.ok ? 1 : 0) + '"><span class="qcm-lettre">' + 'ABCD'[k] + '</span>' + r.txt + '</button>';
          }).join('') + '</div>' +
          '<p class="defi-retour" aria-live="polite"></p>' +
        '</section>';
      var debut = Date.now(), barre = app.querySelector('.defi-temps i'), fini = false;
      function repondre(b) {
        if (fini) return;
        fini = true;
        stopMinuteur();
        var reste = Math.max(0, DUREE - (Date.now() - debut) / 1000);
        var juste = !!b && b.dataset.ok === '1';
        Array.prototype.forEach.call(app.querySelectorAll('.defi-reps button'), function (x) {
          x.disabled = true;
          if (x.dataset.ok === '1') x.classList.add('bonne');
        });
        var retour = app.querySelector('.defi-retour');
        if (juste) {
          serie++; bonnes++;
          var pts = 100 + Math.round(reste * 5) + (serie >= 3 ? 50 * (serie - 2) : 0);
          score += pts;
          b.classList.add('bonne');
          retour.innerHTML = '<b>+' + pts + ' pts</b>' + (serie >= 3 ? ' · série de ' + serie + ' ' + Icone('flamme') : '');
          reponse(true, true, it.id);
        } else {
          serie = 0;
          if (b) b.classList.add('fausse');
          retour.innerHTML = b ? '<b>Raté.</b>' : '<b>Temps écoulé.</b>';
          erreurs.push(it);
          reponse(false, true, it.id);
        }
        apres(juste ? 900 : 1600, function () { i++; if (i < qs.length) question(); else bilan(); });
      }
      app.querySelector('.defi-reps').addEventListener('click', function (e) {
        var b = e.target.closest('button[data-ok]');
        if (b) repondre(b);
      });
      minuteur = setInterval(function () {
        var t = (Date.now() - debut) / 1000;
        barre.style.transform = 'scaleX(' + Math.max(0, 1 - t / DUREE) + ')';
        barre.classList.toggle('urgent', t > DUREE - 5);
        if (t >= DUREE) repondre(null);
      }, 100);
    }

    function bilan() {
      stopMinuteur();
      E.stats.defis++;
      var record = score > E.stats.record;
      if (record) E.stats.record = score;
      if (bonnes >= 8) debloquer('eclair-8');
      var gagne = adversaire && score > adversaire.score;
      if (gagne) { E.stats.defisGagnes = (E.stats.defisGagnes || 0) + 1; debloquer('defi-ami'); }
      verifierBadges(); sauver();
      compter('defi');
      gagner(Math.round(score / 20) + (gagne ? 30 : 0), gagne ? 'défi relevé' : 'Défi éclair');
      if (record || bonnes === qs.length || gagne) confettis();
      var prenom = (E.reglages && E.reglages.prenom) || '';
      app.innerHTML =
        '<nav class="fil"><a href="#/">Matières</a> › Défi éclair</nav>' +
        '<section class="defi defi-fin">' +
          '<div class="defi-eclair">' + (gagne ? Icone('rosette') : bonnes >= 8 ? Icone('trophee') : bonnes >= 5 ? Icone('eclair') : Icone('ampoule')) + '</div>' +
          '<h1>' + score + ' points</h1>' +
          (adversaire ? '<p class="defi-adversaire">' + (gagne ? 'Tu as battu <b>' + esc(adversaire.nom) + '</b> (' + adversaire.score + ' pts).'
            : score === adversaire.score ? 'Égalité parfaite avec <b>' + esc(adversaire.nom) + '</b>.' : '<b>' + esc(adversaire.nom) + '</b> garde l’avantage avec ' + adversaire.score + ' pts.') + '</p>' : '') +
          '<p><b>' + bonnes + '/' + qs.length + '</b> bonnes réponses' + (record ? ' · <b class="nouveau-record">nouveau record</b>' : ' · record : ' + E.stats.record) + '</p>' +
          '<div class="defi-partage"><b>Défie un ami sur les mêmes questions</b>' +
            '<label><span>Ton prénom</span><input id="prenom" maxlength="16" value="' + esc(prenom) + '" placeholder="Ex. Gary"></label>' +
            '<button type="button" class="defi-go partager">' + Icone('envoyer') + ' Envoyer le défi</button><p class="defi-lien" hidden></p></div>' +
          '<p><button type="button" class="defi-go secondaire rejouer">Rejouer (nouvelles questions)</button></p>' +
        '</section>' +
        listeErreurs(erreurs);
      app.querySelector('.rejouer').addEventListener('click', function () { lancerDefi(app, Math.floor(Math.random() * 1e9)); });
      app.querySelector('.partager').addEventListener('click', function () {
        var nom = app.querySelector('#prenom').value.trim() || 'Un ami';
        E.reglages = E.reglages || {}; E.reglages.prenom = nom === 'Un ami' ? '' : nom; sauver();
        var url = location.origin + location.pathname + '#/defi/' + graine + '/' + score + '/' + encodeURIComponent(nom);
        var txt = nom + ' te défie au Défi éclair BTS MCO : ' + score + ' points à battre';
        var zone = app.querySelector('.defi-lien');
        function montrer(msg) { zone.hidden = false; zone.innerHTML = msg + '<br><input readonly value="' + esc(url) + '" onclick="this.select()">'; }
        if (navigator.share) {
          navigator.share({ title: 'Défi éclair', text: txt, url: url }).catch(function () { montrer('Copie ce lien :'); });
        } else if (navigator.clipboard) {
          navigator.clipboard.writeText(txt + '\n' + url).then(function () { montrer('✓ Lien copié : colle-le dans une conversation.'); }, function () { montrer('Copie ce lien :'); });
        } else montrer('Copie ce lien :');
      });
    }

    question();
  }


  function listeErreurs(erreurs) {
    return erreurs.length ? '<h2 class="titre-section">À revoir</h2><div class="defi-erreurs">' + erreurs.map(function (it) {
      return '<div class="defi-erreur"><p><b>' + it.q[0] + '</b></p><p>✓ ' + it.q[1][0] + '</p>' +
        (it.q[2] ? '<p class="qcm-expl">' + it.q[2] + '</p>' : '') +
        '<a href="#/' + it.f.matiere + '/' + it.f.id + '">Revoir la fiche « ' + esc(it.f.titre) + ' » ›</a></div>';
    }).join('') + '</div><p class="note-revoir">' + Icone('repeter') + ' Ces questions sont ajoutées à ta révision des erreurs.</p>' : '<p class="vide">Aucune erreur, chapeau.</p>';
  }

  return {
    // données
    questions: questions, questionsDe: questionsDe, questionsMatiere: questionsMatiere, aRevoir: aRevoir,
    etat: function () { return E; }, sauver: sauver, jour: jour, dansJours: dansJours, niveau: niveau, semaineId: semaineId,
    empreinte: empreinte, ECARTS: ECARTS,
    // événements
    reponse: reponse, qcmFini: qcmFini, ficheLue: ficheLue, correction: correction, compter: compter,
    gagner: gagner, debloquer: debloquer, toast: toast, confettis: confettis,
    // extensions
    ajouterBadges: ajouterBadges, ajouterMissions: ajouterMissions, surChangement: surChangement, surProfil: surProfil,
    definirSon: function (fn) { son = fn; }, sonner: function (t) { son(t); },
    // affichage
    etoiles: etoiles, progression: progression, majChip: majChip, hero: hero, listeErreurs: listeErreurs,
    pageProfil: pageProfil, pageDefi: pageDefi, pageRevoir: pageRevoir, quitter: quitterPage, apres: apres,
    esc: esc, melanger: melanger
  };
})();
;

// ===== activites.js =====
// Activités d'entraînement. S'appuie sur Jeu (progression) et R (données).
// - serie : questions une par une (révision des erreurs, examen blanc, boss…)
// - cartes mémo, remettre dans l'ordre, textes à trous, examen blanc, l'essentiel en 1 minute
var Activites = (function () {
  'use strict';

  var esc = Jeu.esc, melanger = Jeu.melanger;
  function matiere(id) { return R.matieres.filter(function (m) { return m.id === id; })[0]; }
  // « tout » : pseudo-matière qui regroupe toutes les fiches (cartes du jour, toutes matières confondues).
  var TOUT = { id: 'tout', nom: 'Toutes les matières', couleur: '#2e7d4f' };
  function fichesDe(id) { return id === 'tout' ? R.fiches : R.fiches.filter(function (f) { return f.matiere === id; }); }
  function lienCartes(m) { return m.id === 'tout' ? '#/cartes' : '#/' + m.id + '/cartes'; }
  function fil(m, txt) {
    return '<nav class="fil"><a href="#/">Matières</a> › ' + (m && m.id !== 'tout' ? '<a href="#/' + m.id + '/entrainement">' + esc(m.nom) + '</a> › ' : '') + esc(txt) + '</nav>';
  }
  function stat(cle, n) { var E = Jeu.etat(); E.stats[cle] = (E.stats[cle] || 0) + (n || 1); Jeu.sauver(); }

  var minuteur = null;
  function quitter() { if (minuteur) { clearInterval(minuteur); minuteur = null; } }
  function mmss(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }

  // ---------- Série de questions, une à la fois ----------
  // opts : titre, m (matière, pour le fil d'Ariane), items [{id, q, f}],
  //        reprendre (une question ratée revient une fois en fin de série), stopErreur (arrêt à la 1re erreur),
  //        corrige (false : pas de correction immédiate), limite (secondes pour toute la série),
  //        fin(résultat) → HTML du bilan, rejouer (adresse #/…), pasDeListe (pas de liste d'erreurs).
  function serie(app, opts) {
    quitter();
    var file = opts.items.slice(), deja = {}, i = 0, total = file.length;
    var res = { bonnes: 0, total: 0, erreurs: [], reponses: [] };
    var corrige = opts.corrige !== false, debut = Date.now(), fini = false;

    function afficher() {
      var it = file[i], m = matiere(it.f.matiere);
      var reps = melanger(it.q[1].map(function (r, k) { return { txt: r, ok: k === 0 }; }));
      app.innerHTML = fil(opts.m, opts.titre) +
        '<section class="defi serie">' +
          '<div class="defi-haut"><span>' + esc(opts.titre) + ' · ' + (i + 1) + '/' + file.length + '</span>' +
            (opts.limite ? '<span class="serie-chrono">' + Icone('chrono') + ' <b>' + mmss(opts.limite - (Date.now() - debut) / 1000) + '</b></span>' : '') +
            (corrige ? '<span class="defi-score">' + res.bonnes + ' ✓</span>' : '') + '</div>' +
          '<div class="serie-avance"><i style="width:' + Math.round(i / file.length * 100) + '%"></i></div>' +
          (opts.bandeau ? opts.bandeau(res, i, file.length) : '') +
          '<span class="defi-tag" style="--c:' + m.couleur + '">' + esc(m.nom) + ' · ' + esc(it.f.titre) + '</span>' +
          '<h2 class="defi-q">' + it.q[0] + '</h2>' +
          '<div class="qcm-reps defi-reps">' + reps.map(function (r, k) {
            return '<button type="button" data-ok="' + (r.ok ? 1 : 0) + '"><span class="qcm-lettre">' + 'ABCD'[k] + '</span>' + r.txt + '</button>';
          }).join('') + '</div>' +
          '<div class="serie-retour" aria-live="polite"></div>' +
        '</section>';
      app.querySelector('.defi-reps').addEventListener('click', function (e) {
        var b = e.target.closest('button[data-ok]');
        if (!b || b.disabled) return;
        repondre(it, b);
      });
    }

    function repondre(it, b) {
      var juste = b.dataset.ok === '1';
      res.total++;
      res.reponses.push({ it: it, juste: juste });
      if (juste) res.bonnes++; else res.erreurs.push(it);
      var serieEnCours = Jeu.reponse(juste, !corrige, it.id);
      Array.prototype.forEach.call(app.querySelectorAll('.defi-reps button'), function (x) {
        x.disabled = true;
        if (corrige && x.dataset.ok === '1') x.classList.add('bonne');
      });
      if (corrige) b.classList.add(juste ? 'bonne' : 'fausse');
      else b.classList.add('choisie');
      if (!juste && opts.reprendre && !deja[it.id]) { deja[it.id] = true; file.push(it); }

      var stop = !juste && opts.stopErreur;
      var retour = app.querySelector('.serie-retour');
      if (corrige) {
        retour.innerHTML = '<p class="qcm-expl">' + (juste ? '<b>Bonne réponse.</b>' + (serieEnCours >= 3 ? ' ' + Icone('flamme') + ' ' + serieEnCours : '') : '<b>Raté.</b> Réponse : ' + it.q[1][0] + '.') +
          (it.q[2] ? ' ' + it.q[2] : '') + '</p>' +
          '<button type="button" class="defi-go suivant">' + (stop ? 'Voir le résultat' : i + 1 < file.length ? 'Question suivante ›' : 'Voir le bilan') + '</button>';
        var s = retour.querySelector('.suivant');
        s.focus({ preventScroll: true });
        s.addEventListener('click', function () { suite(stop); });
      } else {
        Jeu.apres(300, function () { if (!fini) suite(false); });
      }
    }

    function suite(stop) {
      i++;
      if (stop || i >= file.length) bilan(stop); else afficher();
    }

    function bilan(perdu, horsTemps) {
      if (fini) return;
      fini = true;
      quitter();
      res.perdu = !!perdu;
      res.horsTemps = !!horsTemps;
      res.attendu = total;
      var html = opts.fin ? opts.fin(res) : '';
      app.innerHTML = fil(opts.m, opts.titre) +
        '<section class="defi defi-fin">' +
          '<div class="defi-eclair">' + (res.perdu ? Icone('rondCroix') : res.bonnes === res.total && !horsTemps ? Icone('trophee') : Icone('ampoule')) + '</div>' +
          (opts.pasDeScore ? '' : '<h1>' + res.bonnes + ' / ' + (horsTemps ? total : res.total) + '</h1>') + html +
          (opts.rejouer ? '<p><a class="defi-go" href="' + opts.rejouer + '" data-rejouer>Recommencer</a></p>' : '') +
        '</section>' +
        (opts.pasDeListe ? '' : Jeu.listeErreurs(dedoublonner(res.erreurs)));
      // Le lien pointe sur la page actuelle : on relance la route.
      var r = app.querySelector('[data-rejouer]');
      if (r) r.addEventListener('click', function (e) {
        if (location.hash === opts.rejouer) { e.preventDefault(); window.dispatchEvent(new HashChangeEvent('hashchange')); }
      });
    }

    function dedoublonner(t) {
      var vus = {};
      return t.filter(function (x) { if (vus[x.id]) return false; vus[x.id] = true; return true; });
    }

    if (!file.length) { app.innerHTML = fil(opts.m, opts.titre) + '<p class="vide">Aucune question disponible.</p>'; return; }
    if (opts.limite) {
      minuteur = setInterval(function () {
        var reste = opts.limite - (Date.now() - debut) / 1000, c = app.querySelector('.serie-chrono b');
        if (c) { c.textContent = mmss(reste); c.parentNode.classList.toggle('urgent', reste < 60); }
        if (reste <= 0) bilan(false, true);
      }, 500);
    }
    afficher();
  }

  // ---------- Contenus tirés des fiches ----------

  function domFiche(f) {
    var d = document.createElement('div');
    d.innerHTML = f.contenu;
    return d;
  }
  // Titre de la partie qui précède un élément (le h2/h3 le plus proche au-dessus).
  function contexte(el, f) {
    var n = el.previousElementSibling;
    while (n && !/^H[23]$/.test(n.tagName)) n = n.previousElementSibling;
    return n ? n.textContent : f.titre;
  }
  function cartesDe(m) {
    var t = [];
    fichesDe(m.id).forEach(function (f) {
      Array.prototype.forEach.call(domFiche(f).querySelectorAll('div.cartes'), function (bloc) {
        var ctx = contexte(bloc, f);
        Array.prototype.forEach.call(bloc.children, function (c) {
          var b = c.querySelector('b'), p = c.querySelector('p');
          if (b && p) t.push({ recto: b.innerHTML, verso: p.innerHTML, ctx: ctx, f: f });
        });
      });
    });
    return t;
  }
  function listesDe(m) {
    var t = [];
    fichesDe(m.id).forEach(function (f) {
      Array.prototype.forEach.call(domFiche(f).querySelectorAll('ol.etapes:not([data-libre])'), function (ol) {
        var etapes = Array.prototype.map.call(ol.children, function (li) { var b = li.querySelector('b'); return (b || li).textContent.trim(); });
        if (etapes.length >= 3) t.push({ titre: contexte(ol, f), etapes: etapes, f: f });
      });
    });
    return t;
  }
  function trousDe(m) {
    var t = [];
    fichesDe(m.id).forEach(function (f) {
      ((R.trous && R.trous[f.id]) || []).forEach(function (x) { t.push({ phrase: x[0], bonne: x[1], fausses: x[2], f: f }); });
    });
    return t;
  }

  // ---------- Page « S'entraîner » d'une matière ----------

  var activitesExtra = []; // ajoutées par les lots suivants : function (m) → {ico, titre, txt, lien, n}
  function ajouterActivite(fn) { activitesExtra.push(fn); }

  function hub(m) {
    var nq = Jeu.questionsMatiere(m.id).length, st = etatCartes(m), nc = st.toutes.length, nl = listesDe(m).length, nt = trousDe(m).length;
    var best = (Jeu.etat().best['examen:' + m.id] || null), aFaire = st.dues.length + st.nouvelles.length;
    var items = [
      { ico: Icone('cartes'), titre: 'Cartes mémo', txt: nc + ' cartes · ' + (aFaire ? [st.dues.length ? st.dues.length + ' à revoir' : '', st.nouvelles.length ? st.nouvelles.length + ' nouvelle' + (st.nouvelles.length > 1 ? 's' : '') : ''].filter(Boolean).join(', ') : 'rien à revoir aujourd’hui ✓'), lien: '#/' + m.id + '/cartes', n: nc },
      { ico: Icone('liste'), titre: 'Remettre dans l’ordre', txt: nl + ' liste' + (nl > 1 ? 's' : '') + ' d’étapes à reclasser', lien: '#/' + m.id + '/ordre', n: nl },
      { ico: Icone('crayon'), titre: 'Textes à trous', txt: nt + ' phrases à compléter', lien: '#/' + m.id + '/trous', n: nt },
      { ico: Icone('copie'), titre: 'Examen blanc', txt: Math.min(20, nq) + ' questions chronométrées, note sur 20' + (best ? ' · record ' + best[0] + '/20' : ''), lien: '#/' + m.id + '/examen', n: nq }
    ];
    activitesExtra.forEach(function (fn) { var x = fn(m); if (x) items.push(x); });
    items = items.filter(function (x) { return x.n > 0; });
    if (!items.length) return '<p class="vide">Pas encore d’entraînement : il arrivera avec les fiches de cette matière.</p>';
    return '<div class="activites">' + items.map(function (x) {
      return '<a class="activite" href="' + x.lien + '" style="--c:' + m.couleur + '"><span class="activite-ico">' + x.ico + '</span>' +
        '<span><b>' + esc(x.titre) + '</b><span>' + esc(x.txt) + '</span></span></a>';
    }).join('') + '</div>';
  }

  // ---------- Cartes mémo ----------

  // Répétition espacée des cartes (comme la révision des erreurs) : E.cartes[id] = [boîte, prochaine date].
  // Recto et verso : deux cartes peuvent avoir le même recto (les deux « S » de SONCASE).
  function idCarte(c) { return c.f.id + '#' + Jeu.empreinte(sansBalises(c.recto) + '|' + sansBalises(c.verso)); }
  function sansBalises(h) { var d = document.createElement('div'); d.innerHTML = h; return d.textContent; }
  function etatCartes(m) {
    var auj = Jeu.jour(), S = Jeu.etat().cartes || {}, dues = [], nouvelles = [], toutes = cartesDe(m);
    toutes.forEach(function (c) {
      c.id = idCarte(c);
      var s = S[c.id];
      if (!s) nouvelles.push(c); else if (s[1] <= auj) dues.push(c);
    });
    dues.sort(function (a, b) { return S[a.id][0] - S[b.id][0]; });
    return { toutes: toutes, dues: dues, nouvelles: nouvelles };
  }
  function planifierCarte(id, boite) {
    var E = Jeu.etat();
    E.cartes = E.cartes || {};
    E.cartes[id] = [boite, Jeu.dansJours(Jeu.ECARTS[boite])];
  }

  function pageCartes(app, m) {
    document.title = 'Cartes mémo · ' + m.nom;
    var st = etatCartes(m), libre = /\/cartes\/tout$/.test(location.hash);
    if (!st.toutes.length) { app.innerHTML = fil(m, 'Cartes mémo') + '<p class="vide">Pas de cartes pour cette matière.</p>'; return; }
    if (!libre && !st.dues.length && !st.nouvelles.length) {
      var S = Jeu.etat().cartes, prochaine = st.toutes.map(function (c) { return S[c.id][1]; }).sort()[0];
      app.innerHTML = fil(m, 'Cartes mémo') +
        '<section class="defi defi-fin"><div class="defi-eclair">' + Icone('cartes') + '</div><h1>Rien à revoir aujourd’hui</h1>' +
          '<p>Tes ' + st.toutes.length + ' cartes sont rangées. Prochaine révision : <b>' + prochaine.split('-').reverse().join('/') + '</b>.</p>' +
          '<p><a class="defi-go secondaire" href="' + lienCartes(m) + '/tout">Revoir tout le paquet quand même</a></p></section>';
      return;
    }
    // Révision du jour : d'abord les cartes dues (les plus fragiles en premier), puis les nouvelles. Mode libre : tout le paquet.
    if (m.id === 'tout') st.nouvelles = melanger(st.nouvelles).slice(0, 10); // pas 300 nouvelles d'un coup
    var paquet = libre ? melanger(st.toutes) : st.dues.concat(melanger(st.nouvelles)), total = paquet.length, sues = 0, premiers = 0, vues = {};

    function afficher() {
      var c = paquet[0];
      app.innerHTML = fil(m, 'Cartes mémo') +
        '<section class="memo" style="--c:' + m.couleur + '">' +
          '<div class="defi-haut"><span>' + Icone('cartes') + ' ' + (libre ? 'Tout le paquet' : st.dues.length + ' à revoir · ' + st.nouvelles.length + ' nouvelle' + (st.nouvelles.length > 1 ? 's' : '')) + '</span><span class="defi-score">' + sues + '/' + total + ' sues</span></div>' +
          '<div class="serie-avance"><i style="width:' + Math.round(sues / total * 100) + '%"></i></div>' +
          '<button type="button" class="memo-carte" aria-label="Retourner la carte">' +
            '<span class="memo-in"><span class="memo-face memo-recto"><small>' + esc(c.ctx) + '</small><b>' + c.recto + '</b><em>Touche pour retourner</em></span>' +
            '<span class="memo-face memo-verso"><small>' + esc((m.id === 'tout' ? matiere(c.f.matiere).nom + ' · ' : '') + c.f.titre) + '</small><span>' + c.verso + '</span></span></span>' +
          '</button>' +
          '<div class="memo-choix" hidden>' +
            '<button type="button" class="memo-non">↻ À revoir</button>' +
            '<button type="button" class="memo-oui">✓ Je savais</button>' +
          '</div>' +
          '<p class="memo-aide">Clavier : espace pour retourner, → je savais, ← à revoir.</p>' +
        '</section>';
      var carte = app.querySelector('.memo-carte'), choix = app.querySelector('.memo-choix');
      function retourner() { carte.classList.toggle('retournee'); choix.hidden = false; }
      carte.addEventListener('click', retourner);
      app.querySelector('.memo-oui').addEventListener('click', function () { decider(true); });
      app.querySelector('.memo-non').addEventListener('click', function () { decider(false); });
      clavier = function (e) {
        if (e.key === ' ') { e.preventDefault(); retourner(); }
        else if (e.key === 'ArrowRight' && !choix.hidden) decider(true);
        else if (e.key === 'ArrowLeft' && !choix.hidden) decider(false);
      };
    }
    function decider(ok) {
      var c = paquet.shift(), cle = c.id;
      if (ok) {
        sues++;
        if (!vues[cle]) premiers++;
        // Sue du premier coup : elle monte d'une boîte (une nouvelle part à 3 jours). Ratée puis apprise : demain.
        if (!libre) { var s = (Jeu.etat().cartes || {})[cle]; planifierCarte(cle, vues[cle] ? 1 : s ? Math.min(s[0] + 1, 5) : 2); Jeu.sauver(); }
      }
      else { vues[cle] = true; paquet.splice(Math.min(paquet.length, 3), 0, c); } // revient 3 cartes plus loin
      if (paquet.length) afficher(); else fin();
    }
    function fin() {
      clavier = null;
      stat('cartes', total);
      Jeu.compter('cartes');
      Jeu.gagner(premiers * 2 + 10, 'cartes mémo');
      if (premiers === total) Jeu.confettis();
      var reste = etatCartes(m);
      app.innerHTML = fil(m, 'Cartes mémo') +
        '<section class="defi defi-fin"><div class="defi-eclair">' + Icone('cartes') + '</div><h1>' + premiers + ' / ' + total + '</h1>' +
          '<p>cartes sues du premier coup. Les autres sont revenues jusqu’à ce que tu les saches.</p>' +
          (libre ? '' : '<p>Les cartes sues reviendront dans 3, 7, 14 puis 30 jours ; celles que tu as ratées, dès demain.</p>') +
          (reste.dues.length || reste.nouvelles.length
            ? '<p><a class="defi-go" href="' + lienCartes(m) + '" data-rejouer>Continuer (' + (reste.dues.length + (m.id === 'tout' ? Math.min(10, reste.nouvelles.length) : reste.nouvelles.length)) + ' cartes)</a></p>'
            : '<p><a class="defi-go secondaire" href="' + lienCartes(m) + '/tout">Revoir tout le paquet</a></p>') + '</section>';
      relancer(app, lienCartes(m));
    }
    afficher();
  }
  var clavier = null;
  document.addEventListener('keydown', function (e) { if (clavier && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) clavier(e); });

  function relancer(app, h) {
    var r = app.querySelector('[data-rejouer]');
    if (r) r.addEventListener('click', function (e) {
      if (location.hash === h) { e.preventDefault(); window.dispatchEvent(new HashChangeEvent('hashchange')); }
    });
  }

  // ---------- Remettre dans l'ordre ----------

  function pageOrdre(app, m) {
    document.title = 'Remettre dans l’ordre · ' + m.nom;
    var listes = melanger(listesDe(m)), k = 0, parfaites = 0;
    if (!listes.length) { app.innerHTML = fil(m, 'Remettre dans l’ordre') + '<p class="vide">Pas de liste pour cette matière.</p>'; return; }

    function jouer() {
      var L = listes[k], places = 0, erreurs = 0;
      var melange = melanger(L.etapes.map(function (e, i) { return { txt: e, i: i }; }));
      app.innerHTML = fil(m, 'Remettre dans l’ordre') +
        '<section class="defi ordre" style="--c:' + m.couleur + '">' +
          '<div class="defi-haut"><span>' + Icone('liste') + ' Liste ' + (k + 1) + '/' + listes.length + '</span><span class="defi-score ordre-err">0 erreur</span></div>' +
          '<span class="defi-tag">' + esc(L.f.titre) + '</span>' +
          '<h2 class="defi-q">' + esc(L.titre) + '</h2>' +
          '<p class="ordre-aide">Touche les étapes dans le bon ordre, de la première à la dernière.</p>' +
          '<ol class="ordre-rang"></ol>' +
          '<div class="ordre-pioche">' + melange.map(function (x) {
            return '<button type="button" data-i="' + x.i + '">' + esc(x.txt) + '</button>';
          }).join('') + '</div>' +
          '<div class="serie-retour"></div>' +
        '</section>';
      var rang = app.querySelector('.ordre-rang'), pioche = app.querySelector('.ordre-pioche');
      pioche.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-i]');
        if (!b) return;
        if (+b.dataset.i === places) {
          var li = document.createElement('li');
          li.textContent = b.textContent;
          rang.appendChild(li);
          b.remove();
          places++;
          Jeu.sonner('bon');
          if (places === L.etapes.length) terminer(erreurs);
        } else {
          erreurs++;
          Jeu.sonner('faux');
          app.querySelector('.ordre-err').textContent = erreurs + ' erreur' + (erreurs > 1 ? 's' : '');
          b.classList.remove('secoue'); void b.offsetWidth; b.classList.add('secoue');
        }
      });
    }
    function terminer(erreurs) {
      if (!erreurs) parfaites++;
      stat('ordres');
      if (!erreurs) stat('ordresParfaits');
      Jeu.compter('ordre');
      Jeu.gagner(erreurs ? 8 : 15, erreurs ? 'liste remise en ordre' : 'ordre parfait');
      if (!erreurs) Jeu.confettis();
      var r = app.querySelector('.serie-retour');
      r.innerHTML = '<p class="qcm-expl"><b>' + (erreurs ? 'Liste complète, avec ' + erreurs + ' erreur' + (erreurs > 1 ? 's' : '') + '.' : 'Sans faute.') + '</b></p>' +
        (k + 1 < listes.length ? '<button type="button" class="defi-go">Liste suivante ›</button>'
          : '<p>Toutes les listes sont faites : ' + parfaites + '/' + listes.length + ' sans faute.</p><a class="defi-go" href="#/' + m.id + '/ordre" data-rejouer>Recommencer</a>');
      var b = r.querySelector('button.defi-go');
      if (b) b.addEventListener('click', function () { k++; jouer(); });
      relancer(app, '#/' + m.id + '/ordre');
    }
    jouer();
  }

  // ---------- Textes à trous ----------

  function pageTrous(app, m) {
    document.title = 'Textes à trous · ' + m.nom;
    var items = melanger(trousDe(m)).slice(0, 8), i = 0, bonnes = 0, erreurs = [];
    if (!items.length) { app.innerHTML = fil(m, 'Textes à trous') + '<p class="vide">Pas de texte à trous pour cette matière.</p>'; return; }

    function afficher() {
      var it = items[i], choix = melanger([it.bonne].concat(it.fausses));
      app.innerHTML = fil(m, 'Textes à trous') +
        '<section class="defi trous" style="--c:' + m.couleur + '">' +
          '<div class="defi-haut"><span>' + Icone('crayon') + ' Phrase ' + (i + 1) + '/' + items.length + '</span><span class="defi-score">' + bonnes + ' ✓</span></div>' +
          '<div class="serie-avance"><i style="width:' + Math.round(i / items.length * 100) + '%"></i></div>' +
          '<span class="defi-tag">' + esc(it.f.titre) + '</span>' +
          '<p class="trou-phrase">' + esc(it.phrase).replace('___', '<span class="trou">?</span>') + '</p>' +
          '<div class="trou-choix">' + choix.map(function (c) { return '<button type="button">' + esc(c) + '</button>'; }).join('') + '</div>' +
          '<div class="serie-retour"></div>' +
        '</section>';
      app.querySelector('.trou-choix').addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b || b.disabled) return;
        var juste = b.textContent === it.bonne;
        Array.prototype.forEach.call(app.querySelectorAll('.trou-choix button'), function (x) {
          x.disabled = true;
          if (x.textContent === it.bonne) x.classList.add('bonne');
        });
        if (!juste) { b.classList.add('fausse'); erreurs.push(it); } else bonnes++;
        Jeu.sonner(juste ? 'bon' : 'faux');
        var trou = app.querySelector('.trou');
        trou.textContent = it.bonne;
        trou.classList.add(juste ? 'ok' : 'ko');
        if (juste) { Jeu.gagner(5, '', true); Jeu.compter('trous'); stat('trous'); }
        var r = app.querySelector('.serie-retour');
        r.innerHTML = '<p class="qcm-expl"><b>' + (juste ? 'Exact.' : 'Raté.') + '</b> ' + (juste ? '' : 'La bonne réponse : ' + esc(it.bonne) + '.') + '</p>' +
          '<button type="button" class="defi-go">' + (i + 1 < items.length ? 'Phrase suivante ›' : 'Voir le bilan') + '</button>';
        r.querySelector('button').addEventListener('click', function () { i++; if (i < items.length) afficher(); else fin(); });
      });
    }
    function fin() {
      Jeu.gagner(10, 'textes à trous');
      if (bonnes === items.length) Jeu.confettis();
      app.innerHTML = fil(m, 'Textes à trous') +
        '<section class="defi defi-fin"><div class="defi-eclair">' + Icone('crayon') + '</div><h1>' + bonnes + ' / ' + items.length + '</h1>' +
          '<p><a class="defi-go" href="#/' + m.id + '/trous" data-rejouer>Nouvelles phrases</a></p></section>' +
        (erreurs.length ? '<h2 class="titre-section">À retenir</h2><div class="defi-erreurs">' + erreurs.map(function (it) {
          return '<div class="defi-erreur"><p>' + esc(it.phrase).replace('___', '<b class="trou ok">' + esc(it.bonne) + '</b>') + '</p>' +
            '<a href="#/' + m.id + '/' + it.f.id + '">Revoir la fiche « ' + esc(it.f.titre) + ' » ›</a></div>';
        }).join('') + '</div>' : '');
      relancer(app, '#/' + m.id + '/trous');
    }
    afficher();
  }

  // ---------- Examen blanc ----------

  function pageExamen(app, m) {
    document.title = 'Examen blanc · ' + m.nom;
    var banque = Jeu.questionsMatiere(m.id), n = Math.min(20, banque.length), limite = n * 30;
    var best = Jeu.etat().best['examen:' + m.id];
    app.innerHTML = fil(m, 'Examen blanc') +
      '<section class="defi defi-accueil" style="--c:' + m.couleur + '">' +
        '<div class="defi-eclair">' + Icone('copie') + '</div><h1>Examen blanc · ' + esc(m.nom) + '</h1>' +
        '<p><b>' + n + ' questions</b> en <b>' + mmss(limite) + '</b> minutes, toutes les fiches de la matière.</p>' +
        '<ul><li>Pas de correction pendant l’épreuve, comme le jour J</li><li>À la fin : ta note sur 20 et ton bilan par chapitre</li><li>Les erreurs partent dans ta révision</li></ul>' +
        (best ? '<p class="defi-record">Ta meilleure note : <b>' + best[0] + '/20</b></p>' : '') +
        '<button type="button" class="defi-go">Commencer l’examen</button>' +
      '</section>';
    app.querySelector('.defi-go').addEventListener('click', function () {
      serie(app, {
        titre: 'Examen blanc', m: m, items: melanger(banque).slice(0, n), corrige: false, limite: limite, rejouer: '#/' + m.id + '/examen', pasDeScore: true,
        fin: function (r) {
          var note = Math.round(r.bonnes / n * 40) / 2; // au demi-point
          var b = Jeu.etat().best['examen:' + m.id];
          if (!b || note > b[0]) Jeu.etat().best['examen:' + m.id] = [note, 20];
          stat('examens');
          if (note >= 15) Jeu.debloquer('examen-15');
          Jeu.compter('examen');
          Jeu.gagner(Math.round(note * 3), 'examen blanc');
          if (note >= 16) Jeu.confettis();
          // Bilan par chapitre (fiche)
          var parFiche = {};
          r.reponses.forEach(function (x) {
            var p = parFiche[x.it.f.id] || (parFiche[x.it.f.id] = { f: x.it.f, b: 0, t: 0 });
            p.t++; if (x.juste) p.b++;
          });
          var lignes = Object.keys(parFiche).map(function (k) { return parFiche[k]; }).sort(function (a, b) { return a.b / a.t - b.b / b.t; });
          return '<p class="note-examen">' + String(note).replace('.', ',') + '<small>/20</small></p>' +
            '<p>' + (r.horsTemps ? 'Temps écoulé : les questions sans réponse comptent comme fausses. ' : '') +
            (note >= 16 ? 'Excellent, tu es prêt.' : note >= 12 ? 'Bien, encore quelques points à consolider.' : note >= 10 ? 'C’est juste : revois les chapitres en rouge.' : 'Reprends les fiches en rouge, puis retente.') + '</p>' +
            '<div class="table-wrap"><table class="bilan"><tr><th>Chapitre</th><th>Score</th></tr>' + lignes.map(function (p) {
              var r2 = p.b / p.t;
              return '<tr class="' + (r2 >= 0.75 ? 'bon' : r2 >= 0.5 ? 'moyen' : 'faible') + '"><td><a href="#/' + m.id + '/' + p.f.id + '">' + esc(p.f.titre) + '</a></td><td>' + p.b + '/' + p.t + '</td></tr>';
            }).join('') + '</table></div>';
        }
      });
    });
  }

  // ---------- L'essentiel en 1 minute ----------

  function encadreEssentiel(f) {
    var t = R.essentiel && R.essentiel[f.id];
    if (!t) return '';
    return '<aside class="essentiel"><div class="essentiel-titre">' + Icone('chrono') + ' L’essentiel en 1 minute</div><ul>' +
      t.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></aside>';
  }

  function pageExpress(app) {
    document.title = 'L’essentiel en 1 minute · Révisions BTS MCO';
    var html = R.matieres.map(function (m) {
      var fs = fichesDe(m.id).filter(function (f) { return R.essentiel && R.essentiel[f.id]; });
      if (!fs.length) return '';
      return '<h2 class="titre-section titre-matiere" style="--c:' + m.couleur + '">' + esc(m.nom) + '</h2>' + fs.map(function (f) {
        return '<div class="express-fiche" style="--c:' + m.couleur + '"><a href="#/' + m.id + '/' + f.id + '"><b>' + esc(f.titre) + '</b> ›</a><ul>' +
          R.essentiel[f.id].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
      }).join('');
    }).join('');
    app.innerHTML = '<nav class="fil"><a href="#/">Matières</a> › L’essentiel en 1 minute</nav>' +
      '<section class="express-tete"><div class="defi-eclair">' + Icone('chrono') + '</div><h1>L’essentiel en 1 minute</h1>' +
      '<p>Les 3 choses à retenir de chaque fiche. Parfait juste avant l’épreuve.</p>' +
      '<p><button type="button" class="imprimer-btn">' + Icone('imprimante') + ' Imprimer / PDF</button></p></section>' + html +
      '<p class="express-fin"><button type="button" class="defi-go">J’ai tout relu ✓</button></p>';
    app.querySelector('.imprimer-btn').addEventListener('click', function () { Composants.imprimer('L’essentiel en 1 minute', 'Les 3 points clés de chaque fiche', html); });
    app.querySelector('.express-fin button').addEventListener('click', function (e) {
      Jeu.compter('express');
      Jeu.debloquer('express');
      if (!Jeu.etat().corr['express-' + Jeu.jour()]) { Jeu.etat().corr['express-' + Jeu.jour()] = true; Jeu.gagner(15, 'révision express'); }
      e.target.disabled = true;
      e.target.textContent = '✓ Relu aujourd’hui';
    });
  }

  // Les missions d'entraînement mènent à l'onglet « S'entraîner » de la première matière qui a du contenu.
  var LIEN_ENT = '#/' + ((R.matieres.filter(function (x) { return Jeu.questionsMatiere(x.id).length; })[0] || R.matieres[0]).id) + '/entrainement';

  // ---------- Badges et missions de ce lot ----------

  Jeu.ajouterBadges([
    ['cartes-50', Icone('cartes'), 'Mémoire vive', 'Revoir 50 cartes mémo'],
    ['ordre-3', Icone('liste'), 'Méthodique', 'Remettre 3 listes dans l’ordre sans erreur'],
    ['trous-20', Icone('crayon'), 'Plume affûtée', 'Compléter 20 textes à trous'],
    ['examen-15', Icone('copie'), 'Prêt pour le jour J', 'Avoir 15/20 ou plus à un examen blanc'],
    ['express', Icone('chrono'), 'Révision express', 'Relire l’essentiel en 1 minute']
  ], function (E) {
    return {
      'cartes-50': (E.stats.cartes || 0) >= 50,
      'ordre-3': (E.stats.ordresParfaits || 0) >= 3,
      'trous-20': (E.stats.trous || 0) >= 20
    };
  });
  Jeu.ajouterMissions([
    { id: 'cartes', txt: 'Faire un paquet de cartes mémo', cle: 'cartes', obj: 1, lien: LIEN_ENT },
    { id: 'ordre', txt: 'Remettre 2 listes dans l’ordre', cle: 'ordre', obj: 2, lien: LIEN_ENT },
    { id: 'trous', txt: 'Compléter 5 textes à trous', cle: 'trous', obj: 5, lien: LIEN_ENT },
    { id: 'examen', txt: 'Passer un examen blanc', cle: 'examen', obj: 1, lien: LIEN_ENT },
    { id: 'express', txt: 'Relire l’essentiel en 1 minute', cle: 'express', obj: 1, lien: '#/express' }
  ]);

  // Pages ajoutées par d'autres modules : #/<matière>/<nom> et #/<nom>.
  var pagesMatiere = {}, pagesGlobales = {};
  var arrets = [];

  return {
    ajouterPage: function (nom, fn) { pagesMatiere[nom] = fn; },
    page: function (nom) { return pagesMatiere[nom]; },
    ajouterPageGlobale: function (nom, fn) { pagesGlobales[nom] = fn; },
    pageGlobale: function (nom) { return pagesGlobales[nom]; },
    surQuitter: function (fn) { arrets.push(fn); },
    quitterTout: function () { quitter(); clavier = null; arrets.forEach(function (fn) { fn(); }); },
    serie: serie, matiere: matiere, quitter: quitter, hub: hub, ajouterActivite: ajouterActivite, lienEntrainement: LIEN_ENT,
    cartesDe: cartesDe, etatCartes: etatCartes, listesDe: listesDe, trousDe: trousDe, fil: fil, stat: stat, relancer: relancer,
    pageCartes: pageCartes, TOUT: TOUT, pageOrdre: pageOrdre, pageTrous: pageTrous, pageExamen: pageExamen,
    pageExpress: pageExpress, encadreEssentiel: encadreEssentiel,
    definirClavier: function (fn) { clavier = fn; }
  };
})();
;

// ===== jeux.js =====
// Jeux : le magasin Sport'Tours qui s'agrandit, le boss de matière, le duel à deux,
// la chasse à l'erreur et le memory. S'appuie sur Jeu (progression) et Activites (pages, série).
var Jeux = (function () {
  'use strict';

  var esc = Jeu.esc, melanger = Jeu.melanger;
  var fil = Activites.fil, stat = Activites.stat, relancer = Activites.relancer;
  function fichesDe(id) { return R.fiches.filter(function (f) { return f.matiere === id; }); }
  function sansBalises(h) { var d = document.createElement('div'); d.innerHTML = h; return d.textContent; }

  var minuteur = null;
  function stop() { if (minuteur) { clearInterval(minuteur); minuteur = null; } }
  Activites.surQuitter(stop);

  // ---------- Le magasin Sport'Tours ----------
  // Chaque grade ajoute un élément au dessin.

  var ETAPES = ['La boutique ouvre', 'Premiers rayons', 'Une vitrine habillée', 'Le rayon ballons',
    'Un store tout neuf', 'Des plantes à l’entrée', 'Une enseigne lumineuse', 'L’étoile du centre-ville'];

  // Personnalisation (réglages.magasin) : couleur de l'enseigne, sport en vitrine, nom du magasin.
  // Certaines options se débloquent avec le grade.
  var COULEURS_MAG = [
    { id: 'nuit', nom: 'Bleu nuit', c: '#172340', niv: 1 },
    { id: 'rouge', nom: 'Rouge', c: '#a8322a', niv: 2 },
    { id: 'vert', nom: 'Vert sapin', c: '#1d6b4f', niv: 3 },
    { id: 'violet', nom: 'Violet', c: '#5a3d8f', niv: 5 },
    { id: 'or', nom: 'Doré', c: '#a87412', niv: 7 }
  ];
  var SPORTS_MAG = [
    { id: 'running', nom: 'Running', maillot: '#e8a33d', niv: 1 },
    { id: 'foot', nom: 'Football', maillot: '#2f5fb3', niv: 2 },
    { id: 'basket', nom: 'Basket', maillot: '#b85c1e', niv: 4 },
    { id: 'tennis', nom: 'Tennis', maillot: '#f5f2ec', niv: 6 }
  ];
  function reglagesMag() { var r = Jeu.etat().reglages || {}; return r.magasin || {}; }
  function trouver(t, id) { return t.filter(function (x) { return x.id === id; })[0] || t[0]; }

  // Petit objet du sport choisi, dessiné en (x, y).
  function objetSport(sport, x, y) {
    if (sport === 'basket') return '<circle cx="' + x + '" cy="' + y + '" r="5.5" fill="#e39158" stroke="#172340" stroke-width="1"/><path d="M' + (x - 5.5) + ' ' + y + 'h11M' + x + ' ' + (y - 5.5) + 'v11" stroke="#172340" stroke-width=".8"/>';
    if (sport === 'tennis') return '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="#d7e84a" stroke="#172340" stroke-width="1"/><path d="M' + (x - 4) + ' ' + (y - 2) + 'q4 2 8 0" stroke="#fff" fill="none" stroke-width="1"/>';
    if (sport === 'running') return '<path d="M' + (x - 7) + ' ' + (y + 3) + 'h13l2-4-6-2-3-3h-4z" fill="#e8a33d" stroke="#172340" stroke-width="1"/>';
    return '<circle cx="' + x + '" cy="' + y + '" r="5.5" fill="#fff" stroke="#172340" stroke-width="1"/><path d="M' + x + ' ' + (y - 2) + 'l2 1.5-.8 2.3h-2.4L' + (x - 2) + ' ' + (y - .5) + 'z" fill="#172340"/>';
  }

  function magasinSVG(n, opts) {
    opts = opts || reglagesMag();
    var coul = trouver(COULEURS_MAG, opts.couleur).c, sport = trouver(SPORTS_MAG, opts.sport);
    var nom = (opts.nom || 'Sport’Tours').toUpperCase().slice(0, 14);
    var s = '<svg class="magasin-svg" viewBox="0 0 320 190" role="img" aria-label="Le magasin ' + esc(nom) + ', niveau ' + n + '">';
    s += '<rect x="0" y="160" width="320" height="30" fill="#cfc7b6"/><path d="M0 160h320" stroke="#b5ac98" stroke-width="2"/>';
    if (n >= 8) s += '<path d="M160 6l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#e8a33d" class="mag-etoile"/>' +
      '<path d="M60 42V22l18 6-18 6M260 42V22l-18 6 18 6" fill="#b85c1e" stroke="#172340" stroke-width="1.5"/>';
    s += '<rect x="40" y="50" width="240" height="110" fill="#f5f2ec" stroke="#172340" stroke-width="2"/>' +
      '<rect x="34" y="42" width="252" height="12" rx="2" fill="' + coul + '"/>';
    if (n >= 7) {
      var c = ['#e8a33d', '#f5f2ec', '#5cc2b4', '#e39158'];
      for (var i = 0; i < 12; i++) s += '<circle class="mag-guirlande" cx="' + (46 + i * 21) + '" cy="58" r="3" fill="' + c[i % 4] + '" style="animation-delay:' + (i * 0.15) + 's"/>';
    }
    var taille = nom.length > 11 ? 10 : 12;
    s += '<rect x="96" y="60" width="128" height="22" rx="4" fill="' + coul + '"' + (n >= 7 ? ' class="mag-neon"' : '') + '/>' +
      '<text x="160" y="75.5" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-size="' + taille + '" font-weight="700" letter-spacing="1.2" fill="' + (n >= 7 ? '#ffd27a' : '#e8a33d') + '">' + esc(nom) + '</text>';
    if (n >= 5) {
      for (var k = 0; k < 11; k++) s += '<path d="M' + (50 + k * 20) + ' 86h20v8a10 6 0 0 1-20 0z" fill="' + (k % 2 ? '#f5f2ec' : '#b85c1e') + '" stroke="#172340" stroke-width="1"/>';
    }
    // vitrines et porte
    s += '<rect x="56" y="100" width="72" height="50" fill="#cfe3f2" stroke="#172340" stroke-width="2"/>' +
      '<rect x="192" y="100" width="72" height="50" fill="#cfe3f2" stroke="#172340" stroke-width="2"/>' +
      '<rect x="142" y="102" width="36" height="58" fill="#2d3f6b" stroke="#172340" stroke-width="2"/><circle cx="171" cy="132" r="2" fill="#e8a33d"/>';
    if (n >= 2) s += '<path d="M60 118h64M60 134h64" stroke="#8a93a6" stroke-width="2"/>' +
      '<rect x="64" y="108" width="10" height="10" fill="#2f5fb3"/><rect x="78" y="111" width="8" height="7" fill="#1d6b6b"/><rect x="90" y="106" width="12" height="12" fill="#e8a33d"/>' +
      '<rect x="68" y="124" width="12" height="10" fill="#6b4fa0"/><rect x="84" y="127" width="9" height="7" fill="#b85c1e"/>';
    if (n >= 3) s += '<circle cx="228" cy="112" r="6" fill="#e9c9a8" stroke="#172340" stroke-width="1"/>' +
      '<path d="M218 146l3-26h14l3 26z" fill="' + sport.maillot + '" stroke="#172340" stroke-width="1"/><path d="M215 126l6-6M241 126l-6-6" stroke="#172340" stroke-width="2"/>';
    if (n >= 4) s += objetSport(sport.id, 104, 143) + objetSport(sport.id, 117, 143) + objetSport(sport.id, 250, 143);
    if (n >= 6) s += '<rect x="128" y="150" width="10" height="10" fill="#b85c1e"/><circle cx="133" cy="146" r="7" fill="#2fa36b"/>' +
      '<rect x="182" y="150" width="10" height="10" fill="#b85c1e"/><circle cx="187" cy="146" r="7" fill="#2fa36b"/>';
    return s + '</svg>';
  }

  function magasin(cible, mini) {
    if (!cible) return;
    var nv = Jeu.niveau(Jeu.etat().xp).n, n = Math.min(nv, ETAPES.length);
    cible.innerHTML = '<div class="magasin' + (mini ? ' mini' : '') + '">' + magasinSVG(n) +
      '<div class="magasin-txt"><b>Ton magasin : ' + esc(ETAPES[n - 1]) + '</b>' +
      (n < ETAPES.length ? '<span>Niveau ' + (n + 1) + ' : ' + esc(ETAPES[n]).toLowerCase() + '</span>' : '<span>Le magasin est au complet</span>') +
      (mini ? '' : '<button type="button" class="installer-btn secondaire mag-perso">' + Icone('palette') + ' Personnaliser</button>') +
      '</div></div>' + (mini ? '' : '<div class="mag-panneau" hidden></div>');
    if (mini) return;
    var panneau = cible.querySelector('.mag-panneau');
    cible.querySelector('.mag-perso').addEventListener('click', function () {
      panneau.hidden = !panneau.hidden;
      if (!panneau.hidden) remplirPanneau();
    });
    // Un seul écouteur sur le panneau (posé une fois) : le contenu, lui, est redessiné à chaque choix.
    panneau.addEventListener('click', clic);
    function remplirPanneau() {
      var r = reglagesMag();
      panneau.innerHTML =
        '<div class="mag-choix"><b>Couleur de l’enseigne</b><div class="mag-pastilles">' + COULEURS_MAG.map(function (x) {
          var ok = nv >= x.niv;
          return '<button type="button" data-couleur="' + x.id + '" class="pastille' + ((r.couleur || 'nuit') === x.id ? ' actif' : '') + '"' + (ok ? '' : ' disabled') +
            ' style="--p:' + x.c + '" title="' + x.nom + (ok ? '' : ' (niveau ' + x.niv + ')') + '">' + (ok ? '' : Icone('cadenas')) + '</button>';
        }).join('') + '</div></div>' +
        '<div class="mag-choix"><b>Sport en vitrine</b><div class="mag-sports">' + SPORTS_MAG.map(function (x) {
          var ok = nv >= x.niv;
          return '<button type="button" data-sport="' + x.id + '"' + ((r.sport || 'running') === x.id ? ' class="actif"' : '') + (ok ? '' : ' disabled') + '>' + (ok ? '' : Icone('cadenas') + ' ') + x.nom + (ok ? '' : ' · niv. ' + x.niv) + '</button>';
        }).join('') + '</div></div>' +
        '<label class="mag-choix"><b>Nom du magasin</b><input maxlength="14" value="' + esc(r.nom || '') + '" placeholder="Sport’Tours"></label>';
      panneau.querySelector('input').addEventListener('input', function (e) { enregistrer({ nom: e.target.value.trim() }); });
    }
    function clic(e) {
      var b = e.target.closest('[data-couleur],[data-sport]');
      if (!b || b.disabled) return;
      enregistrer(b.dataset.couleur ? { couleur: b.dataset.couleur } : { sport: b.dataset.sport });
      remplirPanneau();
    }
    function enregistrer(o) {
      var E = Jeu.etat();
      E.reglages = E.reglages || {};
      var r = E.reglages.magasin = E.reglages.magasin || {};
      for (var k in o) r[k] = o[k];
      Jeu.sauver();
      cible.querySelector('.magasin-svg').outerHTML = magasinSVG(n);
    }
  }
  Jeu.surProfil(function (app) { magasin(app.querySelector('#magasin')); });

  // ---------- Boss de matière ----------

  var BOSS = {
    drcv: ['drcv', 'Le client impossible'],
    adoc: ['adoc', 'Le chef de rayon pointilleux'],
    management: ['management', 'Le DRH exigeant'],
    gestion: ['gestion', 'Le contrôleur de gestion'],
    anglais: ['anglais', 'The British buyer'],
    cejm: ['cejm', 'L’économiste sceptique'],
    cultureg: ['cultureg', 'Le roi du canular']
  };
  function bossDe(m) { var b = BOSS[m.id] || ['couronne', 'Le boss']; return [Icone(b[0]), b[1]]; }

  function pageBoss(app, m) {
    var b = bossDe(m), banque = Jeu.questionsMatiere(m.id), n = Math.min(10, banque.length);
    document.title = 'Boss · ' + m.nom;
    var battu = Jeu.etat().badges['boss-' + m.id];
    app.innerHTML = fil(m, 'Boss') +
      '<section class="defi defi-accueil boss" style="--c:' + m.couleur + '">' +
        '<div class="boss-ico">' + b[0] + '</div><h1>' + esc(b[1]) + '</h1>' +
        '<p>' + n + ' questions de ' + esc(m.nom) + '. <b>Une seule erreur et c’est perdu.</b></p>' +
        '<p>Bats-le pour gagner <b>100 XP</b> et le badge « Maître ' + esc(m.nom) + ' ».</p>' +
        (battu ? '<p class="defi-record">' + Icone('couronne') + ' Déjà battu le ' + battu.split('-').reverse().join('/') + '</p>' : '') +
        '<button type="button" class="defi-go">Affronter le boss</button>' +
      '</section>';
    app.querySelector('.defi-go').addEventListener('click', function () {
      Activites.serie(app, {
        titre: b[1], m: m, items: melanger(banque).slice(0, n), stopErreur: true, rejouer: '#/' + m.id + '/boss', pasDeListe: false,
        bandeau: function (r) {
          var pv = Math.round((n - r.bonnes) / n * 100);
          return '<div class="boss-barre" style="--c:' + m.couleur + '"><span class="boss-ico petit">' + b[0] + '</span><span class="boss-pv"><i style="width:' + pv + '%"></i></span><b>' + (n - r.bonnes) + ' PV</b></div>';
        },
        fin: function (r) {
          stat('boss');
          Jeu.compter('boss');
          if (!r.perdu && r.bonnes === n) {
            Jeu.debloquer('boss-' + m.id);
            Jeu.compter('bossGagne');
            Jeu.gagner(100, 'boss vaincu');
            Jeu.confettis();
            return '<p class="boss-victoire">' + Icone('couronne') + ' ' + esc(b[1]) + ' est vaincu</p>';
          }
          Jeu.gagner(r.bonnes * 3, 'combat');
          return '<p>' + esc(b[1]) + ' t’a eu à la question ' + r.total + '. Il lui restait ' + (n - r.bonnes) + ' PV.</p>';
        }
      });
    });
  }

  // ---------- Duel à deux sur le même téléphone ----------

  var DUREE_DUEL = 20;
  function pageDuel(app) {
    document.title = 'Duel · Révisions BTS MCO';
    var noms = (Jeu.etat().duelNoms || ['Joueur 1', 'Joueur 2']);
    var options = '<option value="">Toutes les matières</option>' + R.matieres.filter(function (m) { return Jeu.questionsMatiere(m.id).length; })
      .map(function (m) { return '<option value="' + m.id + '">' + esc(m.nom) + '</option>'; }).join('');
    app.innerHTML = '<nav class="fil"><a href="#/">Matières</a> › Duel</nav>' +
      '<section class="defi defi-accueil duel-accueil">' +
        '<div class="defi-eclair">' + Icone('epees') + '</div><h1>Duel</h1>' +
        '<p>Deux joueurs, un seul téléphone. Chacun répond à son tour, 20 secondes par question. Le plus rapide et le plus juste gagne.</p>' +
        '<div class="duel-form">' +
          '<label><span><i class="point-j j0"></i>Joueur 1</span><input id="j1" maxlength="16" value="' + esc(noms[0]) + '"></label>' +
          '<label><span><i class="point-j j1"></i>Joueur 2</span><input id="j2" maxlength="16" value="' + esc(noms[1]) + '"></label>' +
          '<label><span>Matière</span><select id="dm">' + options + '</select></label>' +
          '<label><span>Questions par joueur</span><select id="dn"><option>3</option><option selected>5</option><option>8</option></select></label>' +
        '</div>' +
        '<button type="button" class="defi-go">Lancer le duel</button>' +
      '</section>';
    app.querySelector('.defi-go').addEventListener('click', function () {
      var j = [app.querySelector('#j1').value.trim() || 'Joueur 1', app.querySelector('#j2').value.trim() || 'Joueur 2'];
      Jeu.etat().duelNoms = j; Jeu.sauver();
      var mid = app.querySelector('#dm').value, n = +app.querySelector('#dn').value;
      var pool = mid ? Jeu.questionsMatiere(mid) : Jeu.questions();
      jouerDuel(app, j, melanger(pool).slice(0, Math.min(n * 2, pool.length - pool.length % 2)));
    });
  }

  function jouerDuel(app, joueurs, qs) {
    var i = 0, scores = [0, 0], bonnes = [0, 0];
    function question() {
      stop();
      var it = qs[i], t = i % 2, m = Activites.matiere(it.f.matiere);
      var reps = melanger(it.q[1].map(function (r, k) { return { txt: r, ok: k === 0 }; }));
      app.innerHTML = '<nav class="fil"><a href="#/">Matières</a> › Duel</nav>' +
        '<section class="defi duel">' +
          '<div class="duel-scores">' + [0, 1].map(function (p) {
            return '<div class="duel-j j' + p + (p === t ? ' actif' : '') + '"><span>' + '<i class="point-j j' + p + '"></i>' + esc(joueurs[p]) + '</span><b>' + scores[p] + '</b></div>';
          }).join('') + '</div>' +
          '<p class="duel-tour">À toi, <b>' + esc(joueurs[t]) + '</b> · question ' + (Math.floor(i / 2) + 1) + '/' + (qs.length / 2) + '</p>' +
          '<div class="defi-temps"><i></i></div>' +
          '<span class="defi-tag" style="--c:' + m.couleur + '">' + esc(m.nom) + '</span>' +
          '<h2 class="defi-q">' + it.q[0] + '</h2>' +
          '<div class="qcm-reps defi-reps">' + reps.map(function (r, k) {
            return '<button type="button" data-ok="' + (r.ok ? 1 : 0) + '"><span class="qcm-lettre">' + 'ABCD'[k] + '</span>' + r.txt + '</button>';
          }).join('') + '</div>' +
          '<p class="defi-retour" aria-live="polite"></p>' +
        '</section>';
      var debut = Date.now(), barre = app.querySelector('.defi-temps i'), fini = false;
      function repondre(b) {
        if (fini) return;
        fini = true; stop();
        var juste = !!b && b.dataset.ok === '1', reste = Math.max(0, DUREE_DUEL - (Date.now() - debut) / 1000);
        Array.prototype.forEach.call(app.querySelectorAll('.defi-reps button'), function (x) { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('bonne'); });
        var ret = app.querySelector('.defi-retour');
        if (juste) {
          var pts = 100 + Math.round(reste * 5);
          scores[t] += pts; bonnes[t]++;
          Jeu.sonner('bon');
          b.classList.add('bonne');
          ret.innerHTML = '<b>+' + pts + ' pts pour ' + esc(joueurs[t]) + '</b>';
        } else {
          if (b) b.classList.add('fausse');
          Jeu.sonner('faux');
          ret.innerHTML = '<b>' + (b ? 'Raté' : 'Temps écoulé') + '</b> · réponse : ' + it.q[1][0];
        }
        Jeu.apres(juste ? 1100 : 1900, function () { i++; if (i < qs.length) question(); else fin(); });
      }
      app.querySelector('.defi-reps').addEventListener('click', function (e) { var b = e.target.closest('button[data-ok]'); if (b) repondre(b); });
      minuteur = setInterval(function () {
        var s = (Date.now() - debut) / 1000;
        barre.style.transform = 'scaleX(' + Math.max(0, 1 - s / DUREE_DUEL) + ')';
        barre.classList.toggle('urgent', s > DUREE_DUEL - 5);
        if (s >= DUREE_DUEL) repondre(null);
      }, 100);
    }
    function fin() {
      stop();
      stat('duels');
      Jeu.compter('duel');
      Jeu.gagner(20, 'duel');
      Jeu.confettis();
      var g = scores[0] === scores[1] ? -1 : scores[0] > scores[1] ? 0 : 1;
      app.innerHTML = '<nav class="fil"><a href="#/">Matières</a> › Duel</nav>' +
        '<section class="defi defi-fin duel-fin"><div class="defi-eclair">' + (g < 0 ? Icone('egalite') : Icone('trophee')) + '</div>' +
          '<h1>' + (g < 0 ? 'Égalité parfaite' : esc(joueurs[g]) + ' gagne') + '</h1>' +
          '<div class="duel-scores">' + [0, 1].map(function (p) {
            return '<div class="duel-j j' + p + (p === g ? ' actif' : '') + '"><span>' + '<i class="point-j j' + p + '"></i>' + esc(joueurs[p]) + '</span><b>' + scores[p] + '</b><small>' + bonnes[p] + '/' + qs.length / 2 + ' justes</small></div>';
          }).join('') + '</div>' +
          '<p><a class="defi-go" href="#/duel" data-rejouer>Revanche</a></p></section>';
      relancer(app, '#/duel');
    }
    if (!qs.length) { app.innerHTML = '<p class="vide">Pas de questions disponibles.</p>'; return; }
    question();
  }

  // ---------- Chasse à l'erreur ----------

  function chasseDe(m) {
    var t = [];
    fichesDe(m.id).forEach(function (f) { ((R.chasse && R.chasse[f.id]) || []).forEach(function (p) { t.push({ vrai: p[0], faux: p[1], f: f }); }); });
    return t;
  }

  function pageChasse(app, m) {
    document.title = 'Chasse à l’erreur · ' + m.nom;
    var pool = melanger(chasseDe(m)), n = Math.min(6, pool.length), k = Math.max(1, Math.min(3, Math.floor(n / 2)));
    if (n < 2) { app.innerHTML = fil(m, 'Chasse à l’erreur') + '<p class="vide">Pas assez d’affirmations pour cette matière.</p>'; return; }
    var items = pool.slice(0, n), truques = melanger(items.map(function (x, i) { return i; })).slice(0, k);
    items.forEach(function (x, i) { x.truque = truques.indexOf(i) >= 0; x.choisi = false; });
    app.innerHTML = fil(m, 'Chasse à l’erreur') +
      '<section class="defi chasse" style="--c:' + m.couleur + '">' +
        '<div class="defi-haut"><span>' + Icone('loupe') + ' Chasse à l’erreur</span><span class="defi-score">' + k + ' erreurs cachées</span></div>' +
        '<p class="ordre-aide">Une fiche a été truquée : <b>' + k + ' affirmations sont fausses</b>. Touche celles que tu crois fausses, puis valide.</p>' +
        '<div class="chasse-liste">' + items.map(function (x, i) {
          return '<button type="button" class="chasse-item" data-i="' + i + '"><span class="chasse-case"></span><span>' + esc(x.truque ? x.faux : x.vrai) + '</span></button>';
        }).join('') + '</div>' +
        '<button type="button" class="defi-go chasse-valider">Valider (<span>0</span>/' + k + ')</button>' +
        '<div class="serie-retour"></div>' +
      '</section>';
    var liste = app.querySelector('.chasse-liste'), valider = app.querySelector('.chasse-valider'), fini = false;
    liste.addEventListener('click', function (e) {
      var b = e.target.closest('.chasse-item');
      if (!b || fini) return;
      var x = items[+b.dataset.i];
      x.choisi = !x.choisi;
      b.classList.toggle('choisi', x.choisi);
      valider.querySelector('span').textContent = items.filter(function (y) { return y.choisi; }).length;
    });
    valider.addEventListener('click', function () {
      if (fini) return;
      fini = true;
      var trouvees = 0, alertes = 0;
      items.forEach(function (x, i) {
        var b = liste.children[i], etat;
        if (x.truque && x.choisi) { trouvees++; etat = 'trouvee'; }
        else if (x.truque) etat = 'ratee';
        else if (x.choisi) { alertes++; etat = 'alerte'; }
        else etat = 'ok';
        b.classList.add(etat);
        b.disabled = true;
        if (x.truque) b.insertAdjacentHTML('beforeend', '<span class="chasse-vrai">' + (etat === 'trouvee' ? '✓ Bien vu. ' : '✗ Erreur ratée. ') + 'Vrai : ' + esc(x.vrai) + '</span>');
        else if (x.choisi) b.insertAdjacentHTML('beforeend', '<span class="chasse-vrai">C’était vrai.</span>');
      });
      valider.hidden = true;
      var parfait = trouvees === k && !alertes;
      stat('chasses');
      Jeu.compter('chasse');
      Jeu.gagner(trouvees * 5 + (parfait ? 15 : 0), parfait ? 'chasse parfaite' : 'chasse à l’erreur');
      if (parfait) { Jeu.debloquer('detective'); Jeu.confettis(); }
      app.querySelector('.serie-retour').innerHTML = '<p class="qcm-expl"><b>' + trouvees + '/' + k + ' erreurs trouvées</b>' +
        (alertes ? ', ' + alertes + ' fausse' + (alertes > 1 ? 's' : '') + ' alerte' + (alertes > 1 ? 's' : '') : '') + (parfait ? ' : enquête parfaite' : '') + '.</p>' +
        '<a class="defi-go" href="#/' + m.id + '/chasse" data-rejouer>Nouvelle enquête</a>';
      relancer(app, '#/' + m.id + '/chasse');
    });
  }

  // ---------- Memory : retrouver les paires notion ↔ définition ----------

  function pairesDe(m) {
    var vus = {};
    return Activites.cartesDe(m).filter(function (c) {
      var r = sansBalises(c.recto).trim(), v = sansBalises(c.verso).trim();
      // Pas de lettre seule (SONCASE), pas de question (« À quoi servent-elles ? ») : il faut une notion qui se suffit.
      if (r.length <= 2 || r.length > 40 || /\?$/.test(r) || v.length > 85 || vus[r]) return false;
      vus[r] = true;
      return true;
    });
  }

  function pageMemory(app, m) {
    document.title = 'Memory · ' + m.nom;
    var paires = melanger(pairesDe(m)).slice(0, 6);
    if (paires.length < 3) { app.innerHTML = fil(m, 'Memory') + '<p class="vide">Pas assez de notions pour un memory.</p>'; return; }
    var tuiles = melanger([].concat.apply([], paires.map(function (p, k) {
      return [{ k: k, txt: sansBalises(p.recto), type: 'notion' }, { k: k, txt: sansBalises(p.verso), type: 'def' }];
    })));
    var retournees = [], trouvees = 0, coups = 0, debut = Date.now(), bloque = false;
    app.innerHTML = fil(m, 'Memory') +
      '<section class="defi memory" style="--c:' + m.couleur + '">' +
        '<div class="defi-haut"><span>' + Icone('memory') + ' Memory</span><span class="memory-coups">0 coup</span><span class="defi-score memory-temps">0 s</span></div>' +
        '<p class="ordre-aide">Retrouve les ' + paires.length + ' paires : une notion et sa définition.</p>' +
        '<div class="memory-grille">' + tuiles.map(function (t, i) {
          return '<button type="button" class="tuile ' + t.type + '" data-i="' + i + '"><span class="tuile-dos">?</span><span class="tuile-face">' + esc(t.txt) + '</span></button>';
        }).join('') + '</div><div class="serie-retour"></div>' +
      '</section>';
    var grille = app.querySelector('.memory-grille');
    minuteur = setInterval(function () {
      var e = app.querySelector('.memory-temps');
      if (e) e.textContent = Math.round((Date.now() - debut) / 1000) + ' s';
    }, 1000);
    grille.addEventListener('click', function (e) {
      var b = e.target.closest('.tuile');
      if (!b || bloque || b.classList.contains('visible')) return;
      b.classList.add('visible');
      retournees.push(b);
      if (retournees.length < 2) return;
      coups++;
      app.querySelector('.memory-coups').textContent = coups + ' coup' + (coups > 1 ? 's' : '');
      var a = tuiles[+retournees[0].dataset.i], c = tuiles[+retournees[1].dataset.i];
      if (a.k === c.k && a.type !== c.type) {
        retournees.forEach(function (x) { x.classList.add('trouvee'); });
        Jeu.sonner('bon');
        retournees = [];
        trouvees++;
        if (trouvees === paires.length) fin();
      } else {
        bloque = true;
        retournees.forEach(function (x) { x.classList.add('rate'); });
        Jeu.sonner('faux');
        setTimeout(function () {
          retournees.forEach(function (x) { x.classList.remove('visible', 'rate'); });
          retournees = []; bloque = false;
        }, 1000);
      }
    });
    function fin() {
      stop();
      var s = Math.round((Date.now() - debut) / 1000), cle = 'memory:' + m.id, best = Jeu.etat().best[cle];
      var record = !best || coups < best[0] || (coups === best[0] && s < best[1]);
      if (record) Jeu.etat().best[cle] = [coups, s];
      stat('memory');
      Jeu.compter('memory');
      if (coups <= paires.length + 3) Jeu.debloquer('memory');
      Jeu.gagner(20 + (coups <= paires.length + 3 ? 10 : 0), 'memory');
      Jeu.confettis();
      app.querySelector('.serie-retour').innerHTML = '<p class="qcm-expl"><b>Bravo, ' + coups + ' coups en ' + s + ' s.</b>' +
        (record ? ' Nouveau record pour cette matière.' : ' Record : ' + best[0] + ' coups.') + '</p>' +
        '<a class="defi-go" href="#/' + m.id + '/memory" data-rejouer>Rejouer</a>';
      relancer(app, '#/' + m.id + '/memory');
    }
  }

  // ---------- Branchements ----------

  Activites.ajouterPage('boss', pageBoss);
  Activites.ajouterPage('chasse', pageChasse);
  Activites.ajouterPage('memory', pageMemory);
  Activites.ajouterPageGlobale('duel', pageDuel);

  Activites.ajouterActivite(function (m) {
    var n = Jeu.questionsMatiere(m.id).length, b = bossDe(m);
    return { ico: b[0], titre: 'Boss : ' + b[1], txt: Math.min(10, n) + ' questions, aucune erreur permise', lien: '#/' + m.id + '/boss', n: n >= 5 ? n : 0 };
  });
  Activites.ajouterActivite(function (m) {
    var n = chasseDe(m).length;
    return { ico: Icone('loupe'), titre: 'Chasse à l’erreur', txt: 'Une fiche truquée : trouve les erreurs', lien: '#/' + m.id + '/chasse', n: n >= 2 ? n : 0 };
  });
  Activites.ajouterActivite(function (m) {
    var n = pairesDe(m).length, best = Jeu.etat().best['memory:' + m.id];
    return { ico: Icone('memory'), titre: 'Memory', txt: 'Retrouve les paires notion ↔ définition' + (best ? ' · record ' + best[0] + ' coups' : ''), lien: '#/' + m.id + '/memory', n: n >= 3 ? n : 0 };
  });

  Jeu.ajouterBadges(R.matieres.filter(function (m) { return Jeu.questionsMatiere(m.id).length >= 5; }).map(function (m) {
    return ['boss-' + m.id, Icone('couronne'), 'Maître ' + m.nom, 'Battre le boss de ' + m.nom];
  }).concat([
    ['detective', Icone('loupe'), 'Détective', 'Trouver toutes les erreurs d’une chasse, sans fausse alerte'],
    ['memory', Icone('memory'), 'Mémoire photographique', 'Finir un memory en peu de coups'],
    ['duel', Icone('epees'), 'Esprit de compétition', 'Jouer un duel']
  ]), function (E) { return { 'duel': (E.stats.duels || 0) >= 1 }; });
  Jeu.ajouterMissions([
    { id: 'boss', txt: 'Affronter un boss', cle: 'boss', obj: 1, lien: Activites.lienEntrainement },
    { id: 'chasse', txt: 'Faire une chasse à l’erreur', cle: 'chasse', obj: 1, lien: Activites.lienEntrainement },
    { id: 'memory', txt: 'Terminer un memory', cle: 'memory', obj: 1, lien: Activites.lienEntrainement }
  ]);

  return { magasin: magasin, magasinSVG: magasinSVG, COULEURS_MAG: COULEURS_MAG, SPORTS_MAG: SPORTS_MAG };
})();
;

// ===== outils.js =====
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
      '<button type="button" class="installer-btn secondaire" data-fichier>' + Icone('disquette') + ' Télécharger un fichier</button></p>' +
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
;

// ===== carnet.js =====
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
;

// ===== bonus.js =====
// Bonus : écouter les fiches (voix naturelle, fichiers MP3), méthodologie d'examen, études de cas, défi de la semaine.
var Bonus = (function () {
  'use strict';

  var esc = Jeu.esc;
  function fil(txt, parent) {
    return '<nav class="fil"><a href="#/">Matières</a> › ' + (parent ? '<a href="' + parent[1] + '">' + esc(parent[0]) + '</a> › ' : '') + esc(txt) + '</nav>';
  }
  function mmss(s) { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function fiche(id) { return R.fiches.filter(function (f) { return f.id === id; })[0]; }

  // ---------- Écouter les fiches ----------
  // Un seul lecteur pour tout le site : la lecture continue quand on change de page (mini-lecteur en bas de l'écran).

  var audio = new Audio(), liste = [], pos = -1, vitesse = 1;
  audio.preload = 'none';
  // Deux voix au choix : Siwis (par défaut, audio/<id>.mp3) et Tom (audio/tom/<id>.mp3).
  var VOIX = { siwis: { nom: 'Siwis', genre: 'voix féminine', dossier: 'audio/' }, tom: { nom: 'Tom', genre: 'voix masculine', dossier: 'audio/tom/' } };
  function voix() { var v = (Jeu.etat().reglages || {}).voix; return VOIX[v] && R.audioVoix && R.audioVoix[v] ? v : 'siwis'; }
  function durees() { return (R.audioVoix && R.audioVoix[voix()]) || R.audio || {}; }
  function aAudio(id) { return !!(R.audio && R.audio[id]); }
  // La durée sert de numéro de version : une fiche réenregistrée change d'adresse, l'ancienne copie hors-ligne n'est plus utilisée.
  function src(id, v) { v = v || voix(); return VOIX[v].dossier + id + '.mp3?d=' + (((R.audioVoix && R.audioVoix[v]) || R.audio || {})[id] || 0); }
  function dureeFiche(id) { return durees()[id] || (R.audio || {})[id] || 0; }
  // Durée réelle si le navigateur la connaît, sinon celle enregistrée (certains serveurs ne la donnent pas).
  function duree() {
    if (isFinite(audio.duration) && audio.duration > 0) return audio.duration;
    return dureeFiche(liste[pos]);
  }
  // Change de voix ; si une fiche est en cours, elle reprend au même endroit (en proportion) avec la nouvelle voix.
  function choisirVoix(v) {
    if (!VOIX[v]) return;
    var E = Jeu.etat(), enCours = pos >= 0 && !audio.paused, ratio = duree() ? audio.currentTime / duree() : 0;
    E.reglages = E.reglages || {}; E.reglages.voix = v; Jeu.sauver();
    if (pos >= 0 && audio.src) {
      audio.preload = 'metadata'; // même en pause, il faut la durée de la nouvelle voix pour reprendre au bon endroit
      audio.src = src(liste[pos]);
      audio.addEventListener('loadedmetadata', function reprise() { audio.removeEventListener('loadedmetadata', reprise); audio.currentTime = ratio * duree(); }, { once: true });
      audio.playbackRate = vitesse;
      if (enCours) audio.play().catch(function () {});
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-voix]'), function (b) { b.classList.toggle('actif', b.dataset.voix === v); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-audio-horsligne]'), etatHorsLigne);
    majTout();
  }
  function choixVoix() {
    if (!R.audioVoix) return '';
    return '<div class="choix-voix"><span>Voix :</span>' + Object.keys(VOIX).filter(function (k) { return R.audioVoix[k]; }).map(function (k) {
      return '<button type="button" data-voix="' + k + '"' + (voix() === k ? ' class="actif"' : '') + '>' + VOIX[k].nom + ' <small>' + VOIX[k].genre + '</small></button>';
    }).join('') + '</div>';
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-voix]'); if (b) choisirVoix(b.dataset.voix); });

  function jouer(ids, i) {
    liste = ids; pos = i;
    var f = fiche(liste[pos]);
    if (!f) return;
    audio.src = src(f.id);
    audio.playbackRate = vitesse;
    audio.play().catch(function () {});
    if ('mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: f.titre, artist: 'Révisions BTS MCO', album: Activites.matiere(f.matiere).nom,
        artwork: [{ src: 'icones/icon-512.png', sizes: '512x512', type: 'image/png' }] });
      navigator.mediaSession.setActionHandler('nexttrack', pos + 1 < liste.length ? suivant : null);
      navigator.mediaSession.setActionHandler('previoustrack', pos > 0 ? function () { jouer(liste, pos - 1); } : null);
      navigator.mediaSession.setActionHandler('seekbackward', function () { audio.currentTime = Math.max(0, audio.currentTime - 15); });
      navigator.mediaSession.setActionHandler('seekforward', function () { audio.currentTime = Math.min(duree(), audio.currentTime + 15); });
    }
    majTout();
  }
  function suivant() { if (pos + 1 < liste.length) jouer(liste, pos + 1); }
  // Lecture refusée (fichier introuvable, hors-ligne, navigateur qui bloque) : pas d'erreur dans la console.
  function lire() { audio.play().catch(function () {}); }
  audio.addEventListener('ended', function () {
    var f = fiche(liste[pos]);
    if (f) { Jeu.compter('ecoute'); Activites.stat('ecoutes'); Jeu.gagner(10, 'fiche écoutée'); }
    if (pos + 1 < liste.length) suivant(); else majTout();
  });
  ['play', 'pause', 'timeupdate', 'loadedmetadata'].forEach(function (ev) { audio.addEventListener(ev, majTout); });

  function majTout() {
    var f = fiche(liste[pos]), joue = !audio.paused && !audio.ended;
    // Mini-lecteur fixe en bas de l'écran
    var mini = document.getElementById('mini-lecteur');
    if (f && (joue || audio.currentTime > 0) && !audio.ended) {
      if (!mini) {
        mini = document.createElement('div');
        mini.id = 'mini-lecteur'; mini.className = 'mini-lecteur';
        mini.innerHTML = '<button type="button" data-a="play" class="ml-play"></button><a class="ml-titre"></a><span class="ml-temps"></span>' +
          '<button type="button" data-a="fermer" aria-label="Arrêter la lecture">✕</button><span class="ml-barre"><i></i></span>';
        document.body.appendChild(mini);
        document.body.classList.add('avec-lecteur');
      }
      mini.querySelector('.ml-play').innerHTML = Icone(joue ? 'pause' : 'lecture');
      mini.querySelector('.ml-play').setAttribute('aria-label', joue ? 'Pause' : 'Lecture');
      var t = mini.querySelector('.ml-titre');
      t.textContent = f.titre; t.href = '#/' + f.matiere + '/' + f.id;
      mini.querySelector('.ml-temps').textContent = mmss(audio.currentTime) + ' / ' + mmss(duree());
      mini.querySelector('.ml-barre i').style.transform = 'scaleX(' + Math.min(1, audio.currentTime / (duree() || 1)) + ')';
    } else if (mini) { mini.remove(); document.body.classList.remove('avec-lecteur'); }
    // Lecteur de la fiche ouverte, s'il y en a un
    Array.prototype.forEach.call(document.querySelectorAll('.ecoute'), function (el) {
      var actif = f && el.dataset.id === f.id;
      el.classList.toggle('en-cours', actif && joue);
      el.querySelector('.ecoute-play').innerHTML = Icone(actif && joue ? 'pause' : 'lecture');
      el.querySelector('.ecoute-barre i').style.transform = 'scaleX(' + (actif ? Math.min(1, audio.currentTime / (duree() || 1)) : 0) + ')';
      el.querySelector('.ecoute-temps').textContent = actif ? mmss(audio.currentTime) + ' / ' + mmss(duree()) : mmss(dureeFiche(el.dataset.id));
    });
    Array.prototype.forEach.call(document.querySelectorAll('.piste'), function (el) {
      el.classList.toggle('en-cours', !!(f && el.dataset.id === f.id && joue));
    });
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('#mini-lecteur [data-a]');
    if (b) {
      if (b.dataset.a === 'play') { if (audio.paused) lire(); else audio.pause(); }
      else { audio.pause(); audio.currentTime = 0; pos = -1; majTout(); }
    }
  });

  function lecteurFiche(f) {
    if (!aAudio(f.id)) return '';
    return '<div class="ecoute" data-id="' + f.id + '">' +
      '<button type="button" class="ecoute-play" aria-label="Écouter la fiche">' + Icone('lecture') + '</button>' +
      '<div class="ecoute-info"><b>' + Icone('casque') + ' Écouter la fiche</b><span class="ecoute-temps">' + mmss(dureeFiche(f.id)) + '</span>' +
        '<span class="ecoute-barre"><i></i></span></div>' +
      '<div class="ecoute-outils"><button type="button" data-saut="-15" aria-label="Reculer de 15 secondes">↺ 15</button>' +
        '<button type="button" data-saut="15" aria-label="Avancer de 15 secondes">15 ↻</button>' +
        '<button type="button" class="ecoute-vitesse" aria-label="Vitesse de lecture">' + vitesse + '×</button></div>' + choixVoix() +
    '</div>';
  }
  function activerLecteur(app, f) {
    var el = app.querySelector('.ecoute');
    if (!el) return;
    el.addEventListener('click', function (e) {
      var actif = fiche(liste[pos]) && liste[pos] === f.id;
      if (e.target.closest('.ecoute-play')) {
        if (!actif) jouer([f.id], 0); else if (audio.paused) lire(); else audio.pause();
      } else if (e.target.closest('[data-saut]')) {
        if (!actif) return;
        audio.currentTime = Math.max(0, Math.min(duree(), audio.currentTime + +e.target.closest('[data-saut]').dataset.saut));
      } else if (e.target.closest('.ecoute-vitesse')) {
        var v = [1, 1.25, 1.5, 0.85];
        vitesse = v[(v.indexOf(vitesse) + 1) % v.length];
        audio.playbackRate = vitesse;
        e.target.closest('.ecoute-vitesse').textContent = vitesse + '×';
      } else if (e.target.closest('.ecoute-barre') && actif && duree()) {
        var r = e.target.closest('.ecoute-barre').getBoundingClientRect();
        audio.currentTime = (e.clientX - r.left) / r.width * duree();
      }
    });
    majTout();
  }

  // ---------- Audio hors-ligne ----------
  // Les MP3 d'une voix sont rangés dans un cache à part (« rbts-audio »), que le service worker lit quand il n'y a pas de réseau.
  var CACHE_AUDIO = 'rbts-audio';
  function urlsVoix(v) {
    return Object.keys(R.audio || {}).filter(function (id) { return fiche(id); }).map(function (id) { return new URL(src(id, v), location.href).href; });
  }
  function etatHorsLigne(btn) {
    var v = voix(), urls = urlsVoix(v), mo = Math.max(1, Math.round(Object.keys(durees()).reduce(function (s, id) { return s + durees()[id]; }, 0) * 6 / 1024));
    btn.disabled = false;
    btn.textContent = '⬇ Écouter sans réseau : télécharger la voix ' + VOIX[v].nom + ' (≈ ' + mo + ' Mo)';
    caches.open(CACHE_AUDIO).then(function (c) { return c.keys(); }).then(function (cles) {
      var deja = cles.map(function (r) { return r.url; });
      if (urls.every(function (u) { return deja.indexOf(u) >= 0; })) { btn.textContent = '✓ Voix ' + VOIX[v].nom + ' disponible sans réseau'; btn.disabled = true; }
    }).catch(function () {});
  }
  function telechargerAudio(btn) {
    var v = voix(), urls = urlsVoix(v), faits = 0, erreurs = 0;
    btn.disabled = true;
    caches.open(CACHE_AUDIO).then(function (c) {
      function maj() { btn.textContent = 'Téléchargement de la voix ' + VOIX[v].nom + '… ' + Math.round(faits / urls.length * 100) + ' %'; }
      maj();
      var file = urls.slice();
      return new Promise(function (fini) {
        function suivant() {
          var u = file.shift();
          if (!u) return;
          c.add(u).catch(function () { erreurs++; }).then(function () { faits++; maj(); if (faits === urls.length) fini(); else suivant(); });
        }
        suivant(); suivant(); // 2 à la fois : ce sont de gros fichiers
      }).then(function () {
        // On retire les anciennes versions (fiches réenregistrées) des deux voix.
        var gardees = urlsVoix('siwis').concat(R.audioVoix && R.audioVoix.tom ? urlsVoix('tom') : []);
        return c.keys().then(function (cles) { return Promise.all(cles.filter(function (r) { return gardees.indexOf(r.url) < 0; }).map(function (r) { return c.delete(r); })); });
      });
    }).then(function () {
      if (erreurs) { btn.disabled = false; btn.textContent = erreurs + ' fichier(s) non téléchargé(s) : réessayer'; return; }
      Jeu.toast('Fiches audio disponibles sans réseau', 'grand');
      etatHorsLigne(btn);
    }).catch(function () { btn.disabled = false; btn.textContent = 'Téléchargement impossible : réessayer'; });
  }

  function pageEcoute(app) {
    document.title = 'Écouter les fiches · Révisions BTS MCO';
    var total = 0;
    var html = R.matieres.map(function (m) {
      var fs = R.fiches.filter(function (f) { return f.matiere === m.id && aAudio(f.id); });
      if (!fs.length) return '';
      fs.forEach(function (f) { total += dureeFiche(f.id); });
      return '<h2 class="titre-section titre-matiere" style="--c:' + m.couleur + '">' + esc(m.nom) +
        ' <button type="button" class="tout-ecouter" data-m="' + m.id + '">' + Icone('lecture') + ' Tout écouter</button></h2>' +
        fs.map(function (f) {
          return '<button type="button" class="piste" data-id="' + f.id + '" style="--c:' + m.couleur + '"><span class="piste-play">' + Icone('lecture') + '</span>' +
            '<span class="piste-titre">' + esc(f.titre) + '</span><span class="piste-duree">' + mmss(dureeFiche(f.id)) + '</span></button>';
        }).join('');
    }).join('');
    app.innerHTML = fil('Écouter les fiches') +
      '<section class="express-tete"><div class="defi-eclair">' + Icone('casque') + '</div><h1>Écouter les fiches</h1>' +
      '<p>Chaque fiche lue par une voix naturelle, avec l’essentiel en premier. ' + Math.round(total / 60) + ' minutes au total : idéal dans le bus ou en marchant. La lecture continue si tu changes de page.</p>' + choixVoix() +
      ('caches' in window ? '<p class="calc-boutons"><button type="button" class="installer-btn secondaire" data-audio-horsligne></button></p>' : '') + '</section>' +
      '<div class="pistes">' + (html || '<p class="vide">Pas encore de fiche audio.</p>') + '</div>';
    var bh = app.querySelector('[data-audio-horsligne]');
    if (bh) { etatHorsLigne(bh); bh.addEventListener('click', function () { telechargerAudio(bh); }); }
    // Écouteur posé sur la liste (recréée à chaque visite), pas sur #app qui reste en place : sinon il s'accumulerait.
    app.querySelector('.pistes').addEventListener('click', function (e) {
      var p = e.target.closest('.piste'), t = e.target.closest('.tout-ecouter');
      if (p) {
        if (fiche(liste[pos]) && liste[pos] === p.dataset.id) { if (audio.paused) lire(); else audio.pause(); return; }
        var ids = R.fiches.filter(function (f) { return f.matiere === fiche(p.dataset.id).matiere && aAudio(f.id); }).map(function (f) { return f.id; });
        jouer(ids, ids.indexOf(p.dataset.id));
      } else if (t) {
        var ids2 = R.fiches.filter(function (f) { return f.matiere === t.dataset.m && aAudio(f.id); }).map(function (f) { return f.id; });
        jouer(ids2, 0);
      }
    });
    majTout();
  }

  // ---------- Méthodologie d'examen ----------

  var METHODO = [
    { id: 'ecrit', titre: 'Les écrits (E7, E8)', ico: Icone('plume'), html: `
      <div class="retenir">Le jury note ta capacité à <b>utiliser les annexes</b> et à <b>justifier avec le cours</b>. Une bonne réponse = une notion + l’application au cas + une conclusion.</div>
      <h2>Méthode pour chaque question</h2>
      <ol class="etapes">
        <li><b>Lire la question</b><p>Repère le verbe : identifier, analyser, calculer, proposer, justifier… Il dit ce que le jury attend.</p></li>
        <li><b>Chercher dans les annexes</b><p>Souligne les chiffres et les faits utiles. Ne recopie jamais une annexe : sers-t’en comme preuve.</p></li>
        <li><b>Mobiliser le cours</b><p>Nomme la notion (ex. « matrice des compétences », « facteurs d’hygiène ») et définis-la en une phrase.</p></li>
        <li><b>Appliquer au cas</b><p>Relie la notion à l’entreprise du sujet, avec ses chiffres et son contexte.</p></li>
        <li><b>Conclure</b><p>Une phrase qui répond directement à la question. Pour « proposer », termine par une recommandation chiffrée et réaliste.</p></li>
      </ol>
      <h2>Présentation de la copie</h2>
      <ul><li>Numérote les questions comme le sujet, saute une ligne entre chaque.</li><li>Des phrases courtes, un paragraphe par idée.</li><li>Les tableaux sont bienvenus pour comparer (fournisseurs, modalités de formation…).</li><li>Garde 10 minutes à la fin pour relire chiffres et unités.</li></ul>` },
    { id: 'calculs', titre: 'Les calculs', ico: Icone('calculatrice'), html: `
      <div class="retenir">Un calcul rapporte des points même si le résultat final est faux, <b>à condition de montrer la méthode</b>.</div>
      <ol class="etapes">
        <li><b>Écrire la formule</b><p>Ex. « Taux de marque = marge ÷ prix de vente HT × 100 ». Le correcteur voit que tu connais la méthode.</p></li>
        <li><b>Poser le calcul</b><p>Remplace par les chiffres de l’annexe, sans sauter d’étape.</p></li>
        <li><b>Donner le résultat avec l’unité</b><p>€, %, heures… arrondi à 2 décimales.</p></li>
        <li><b>Interpréter</b><p>Une phrase : « La demande est très élastique : une hausse de prix ferait perdre beaucoup de ventes. »</p></li>
      </ol>
      <p class="exemple">Entraîne-toi sur la page <a href="#/calculs">Calculs à l’infini</a> : chiffres différents à chaque fois, correction détaillée.</p>` },
    { id: 'oral', titre: 'Les oraux (E5, E6)', ico: Icone('micro'), html: `
      <div class="retenir">À l’oral, on évalue autant <b>la posture</b> que <b>le contenu</b> : sourire, regard, vocabulaire professionnel, écoute.</div>
      <h2>E5 : la négociation vente</h2>
      <ol class="etapes">
        <li><b>Prise de contact</b><p>Bonjour, sourire, se présenter, se rendre disponible. Les premières secondes comptent.</p></li>
        <li><b>Découverte des besoins</b><p>Questions ouvertes, écoute, reformulation. Repère les mobiles SONCASE.</p></li>
        <li><b>Argumentation</b><p>2 ou 3 arguments CAP, choisis selon les besoins découverts, pas une liste de caractéristiques.</p></li>
        <li><b>Objections</b><p>REPO, sans jamais contredire frontalement le client.</p></li>
        <li><b>Conclusion</b><p>Proposer de conclure, vente additionnelle, prise de congé chaleureuse.</p></li>
      </ol>
      <h2>E6 : présenter un projet d’animation</h2>
      <ul><li><b>Diagnostic</b> chiffré (ventes, trafic, concurrence) avant toute proposition.</li><li><b>Objectifs</b> SMART : chiffrés et datés.</li><li><b>Actions</b> concrètes : offre, mise en avant, communication, planning.</li><li><b>Budget et rentabilité</b>, puis <b>indicateurs de suivi</b>.</li></ul>
      <p class="exemple">Entraîne-toi avec le <a href="#/oral">simulateur d’oral</a> : Claude joue le client ou le manager, puis te note sur 20.</p>` },
    { id: 'pieges', titre: 'Les pièges classiques', ico: Icone('alerte'), html: `
      <div class="cartes">
        <div><b>Taux de marge ou de marque ?</b><p>Marge : on divise par le coût d’achat. Marque : par le prix de vente. Vérifie toujours le dénominateur.</p></div>
        <div><b>HT ou TTC ?</b><p>Les marges se calculent en HT. Le coefficient multiplicateur passe du coût d’achat HT au prix de vente TTC.</p></div>
        <div><b>Cotisations salariales</b><p>Elles sont retenues sur le salaire du salarié, pas payées en plus par l’entreprise (erreur fréquente).</p></div>
        <div><b>Heures sup</b><p>+25 % de la 36e à la 43e heure, +50 % à partir de la 44e. Ne majore pas les 35 premières.</p></div>
        <div><b>Recopier l’annexe</b><p>Le jury veut une analyse : cite un chiffre puis explique ce qu’il signifie.</p></div>
        <div><b>Réponse sans notion</b><p>Toujours nommer la notion du cours : c’est souvent là que sont les points.</p></div>
        <div><b>Challenge ou concours ?</b><p>Challenge : tous ceux qui atteignent l’objectif gagnent. Concours : seuls les meilleurs.</p></div>
        <div><b>Élasticité négative ?</b><p>On la donne en valeur absolue : E = 3, pas −3.</p></div>
      </div>` },
    { id: 'jourj', titre: 'Le jour J', ico: Icone('cible'), html: `
      <h2>La veille</h2>
      <ul><li>Relis <a href="#/express">l’essentiel en 1 minute</a> et tes <a href="#/carnet">notes</a>, pas de nouvelle notion.</li><li>Prépare convocation, pièce d’identité, calculatrice (autorisée ?), stylos.</li><li>Dors : la mémoire se consolide pendant le sommeil.</li></ul>
      <h2>Pendant l’épreuve</h2>
      <ul><li>Lis tout le sujet avant d’écrire, et répartis ton temps selon les points.</li><li>Commence par les questions que tu maîtrises le mieux.</li><li>Bloqué ? Écris la formule ou la notion : c’est déjà des points.</li></ul>
      <div class="attention">Les durées et le format exact (contrôle en cours de formation ou épreuve ponctuelle) dépendent de ton établissement : vérifie-les avec ton professeur.</div>` }
  ];

  function pageMethodo(app, onglet) {
    document.title = 'Méthodologie d’examen · Révisions BTS MCO';
    var t = METHODO.filter(function (x) { return x.id === onglet; })[0] || METHODO[0];
    app.innerHTML = fil('Méthodologie') +
      '<section class="express-tete"><div class="defi-eclair">' + Icone('boussole') + '</div><h1>Méthodologie d’examen</h1><p>Comment répondre pour aller chercher tous les points.</p></section>' +
      '<div class="calc-types methodo-onglets">' + METHODO.map(function (x) {
        return '<a href="#/methodo/' + x.id + '"' + (x === t ? ' class="actif"' : '') + '>' + x.ico + ' ' + esc(x.titre) + '</a>';
      }).join('') + '</div>' +
      '<article class="fiche" style="--c:var(--rouille)"><h1>' + t.ico + ' ' + esc(t.titre) + '</h1><div class="contenu">' + t.html + '</div></article>';
    Composants.activer(app);
  }

  // ---------- Études de cas ----------

  // Barème détaillé d'une question : [[critère, points], …], à cocher soi-même après avoir lu le corrigé.
  function baremeHTML(q, i) {
    if (!q.bareme) return '';
    return '<div class="bareme"><b>Barème : coche ce que ta réponse contient</b>' + q.bareme.map(function (b) {
      return '<label><input type="checkbox" data-pts="' + b[1] + '" data-q="' + i + '"> <span>' + b[0] + '</span><em>' + String(b[1]).replace('.', ',') + ' pt' + (b[1] > 1 ? 's' : '') + '</em></label>';
    }).join('') + '<p class="bareme-q">Ta note : <b>0</b> / ' + q.points + '</p></div>';
  }
  function activerBareme(root, total) {
    var cases = root.querySelectorAll('.bareme input');
    if (!cases.length) return;
    function maj() {
      var tot = 0;
      Array.prototype.forEach.call(root.querySelectorAll('.bareme'), function (b) {
        var n = 0;
        Array.prototype.forEach.call(b.querySelectorAll('input:checked'), function (x) { n += +x.dataset.pts; });
        tot += n; b.querySelector('.bareme-q b').textContent = String(Math.round(n * 100) / 100).replace('.', ',');
      });
      Array.prototype.forEach.call(root.querySelectorAll('.bareme-total b'), function (x) {
        x.textContent = String(Math.round(tot * 100) / 100).replace('.', ',') + ' / ' + total + (total === 20 ? '' : ' (soit ' + String(Math.round(tot / total * 200) / 10).replace('.', ',') + ' / 20)');
      });
    }
    Array.prototype.forEach.call(cases, function (x) { x.addEventListener('change', maj); });
  }

  function pageCasListe(app) {
    document.title = 'Études de cas · Révisions BTS MCO';
    var cas = R.cas || [];
    app.innerHTML = fil('Études de cas') +
      '<section class="express-tete"><div class="defi-eclair">' + Icone('dossier') + '</div><h1>Études de cas</h1><p>Des cas comme à l’examen : contexte, annexes, questions. Réponds, puis compare avec le corrigé ou fais-toi corriger par Claude.</p></section>' +
      (R.annales ? '<details class="annales"><summary>' + Icone('dossier') + ' Annales officielles en ligne (' + R.annales.length + ' liens)</summary>' +
        '<p class="astuce">Les sujets propres au MCO (E7, E8) sont publiés sans corrigé : envoie-en un, il sera ajouté ici corrigé pas à pas avec barème.</p>' +
        R.matieres.slice().sort(function (a, b) { return a.code.localeCompare(b.code); }).filter(function (m) { return R.annales.some(function (a) { return a[0] === m.id; }); }).map(function (m) {
          return '<h3>' + esc(m.code + ' · ' + m.nom) + '</h3><ul>' + R.annales.filter(function (a) { return a[0] === m.id; }).map(function (a) {
            return '<li><a href="' + esc(a[2]) + '" target="_blank" rel="noopener">' + esc(a[1]) + ' ↗</a> <span class="annale-tag">' + esc(a[3]) + '</span></li>';
          }).join('') + '</ul>';
        }).join('') + '</details>' : '') +
      (cas.some(function (c) { return c.sujet; }) ? '<h2 class="titre-section">Sujets complets corrigés, avec barème</h2>' : '') +
      (cas.length ? '<div class="activites">' + cas.slice().sort(function (a, b) { return (b.sujet ? 1 : 0) - (a.sujet ? 1 : 0); }).map(function (c) {
        var m = Activites.matiere(c.matiere);
        return '<a class="activite" href="#/cas/' + c.id + '" style="--c:' + m.couleur + '"><span class="activite-ico">' + Icone('dossier') + '</span><span><b>' + esc(c.titre) + '</b>' +
          '<span>' + esc(m.nom) + ' · ' + (c.sujet ? esc(c.sujet) + ' · ' + dureeExamen(c) + ' min · ' : '') + c.questions.length + ' questions' + (c.exemple ? ' · exemple' : c.source ? ' · ta copie' : '') + '</span></span></a>';
      }).join('') + '</div>' : '<p class="vide">Pas encore d’étude de cas.</p>') +
      '<p class="astuce">Envoie tes études de cas vues en cours : elles seront ajoutées ici avec leur corrigé.</p>';
  }

  function pageCas(app, id) {
    var c = (R.cas || []).filter(function (x) { return x.id === id; })[0];
    if (!c) { pageCasListe(app); return; }
    var m = Activites.matiere(c.matiere), E = Jeu.etat(), total = c.questions.reduce(function (s, q) { return s + (q.points || 0); }, 0);
    document.title = c.titre + ' · Études de cas';
    app.innerHTML = fil(c.titre, ['Études de cas', '#/cas']) +
      '<article class="fiche" style="--c:' + m.couleur + '"><span class="defi-tag">' + esc(m.nom) + (c.exemple ? ' · cas d’exemple' : c.source ? ' · d’après ta copie' : '') + '</span><h1>' + esc(c.titre) + '</h1>' +
        '<div class="contenu">' + c.contexte + (c.annexes ? '<details class="annexes" open><summary>' + Icone('trombone') + ' Annexes</summary>' + c.annexes + '</details>' : '') + '</div></article>' +
      '<p class="calc-boutons cas-outils"><button type="button" class="imprimer-btn" data-imp="sujet">' + Icone('imprimante') + ' Imprimer le sujet</button><button type="button" class="imprimer-btn" data-imp="corrige">' + Icone('imprimante') + ' Sujet + corrigé</button></p>' +
      '<a class="lien-profil cas-examen-lien" href="#/cas/' + c.id + '/examen"><span class="ico">' + Icone('chrono') + '</span><span><b>Mode sujet d’examen</b><span>' + dureeExamen(c) + ' minutes chrono, sans corrigé, puis note de toute ta copie par Claude</span></span></a>' +
      c.questions.map(function (q, i) {
        var cle = 'cas:' + c.id + ':' + i;
        return '<section class="cas-q" data-i="' + i + '"><div class="cas-q-tete"><span class="cas-num">' + (i + 1) + '</span><b>' + esc(q.q) + '</b>' + (q.points ? '<span class="cas-pts">' + q.points + ' pts</span>' : '') + '</div>' +
          '<textarea rows="4" placeholder="Ta réponse… (gardée sur cet appareil)">' + esc((E.notes || {})[cle] || '') + '</textarea>' +
          '<p class="calc-boutons"><button type="button" class="installer-btn secondaire" data-corrige>Voir le corrigé</button>' +
          '<button type="button" class="installer-btn" data-claude>Faire corriger par Claude ↗</button></p>' +
          '<div class="cas-corrige" hidden><div class="qcm-expl">' + q.corrige + '</div>' + baremeHTML(q, i) + '</div></section>';
      }).join('') +
      (c.questions.some(function (q) { return q.bareme; }) ? '<p class="bareme-total">Ta note sur les corrigés ouverts : <b>0 / ' + total + '</b></p>' : '') +
      (total ? '<p class="astuce">Barème total : ' + total + ' points.</p>' : '');
    Composants.activer(app);
    activerBareme(app, total);
    Array.prototype.forEach.call(app.querySelectorAll('[data-imp]'), function (b) {
      b.addEventListener('click', function () {
        var corrige = b.dataset.imp === 'corrige';
        Composants.imprimer(esc(c.titre), esc(m.nom) + ' · étude de cas' + (total ? ' · ' + total + ' points' : ''),
          c.contexte + (c.annexes ? '<h2>Annexes</h2>' + c.annexes : '') + '<h2>Questions</h2>' + c.questions.map(function (q, i) {
            return '<h3>' + (i + 1) + '. ' + esc(q.q) + (q.points ? ' (' + q.points + ' pts)' : '') + '</h3>' + (corrige ? '<div class="imp-corrige">' + q.corrige + (q.bareme ? '<p><b>Barème :</b> ' + q.bareme.map(function (b) { return b[0] + ' (' + b[1] + ')'; }).join(' ; ') + '</p>' : '') + '</div>' : '<div class="imp-lignes"></div>');
          }).join(''));
      });
    });
    Array.prototype.forEach.call(app.querySelectorAll('.cas-q'), function (sec) {
      var i = +sec.dataset.i, q = c.questions[i], zone = sec.querySelector('textarea'), cle = 'cas:' + c.id + ':' + i, minut;
      zone.addEventListener('input', function () {
        clearTimeout(minut);
        minut = setTimeout(function () { var n = E.notes = E.notes || {}; if (zone.value.trim()) n[cle] = zone.value; else delete n[cle]; Jeu.sauver(); }, 500);
      });
      sec.querySelector('[data-corrige]').addEventListener('click', function (e) {
        var d = sec.querySelector('.cas-corrige');
        d.hidden = !d.hidden;
        e.target.textContent = d.hidden ? 'Voir le corrigé' : 'Masquer le corrigé';
        if (!d.hidden && !E.corr[cle]) { E.corr[cle] = true; Jeu.compter('cas'); Jeu.gagner(8, 'étude de cas'); }
      });
      sec.querySelector('[data-claude]').addEventListener('click', function () {
        if (!zone.value.trim()) { zone.focus(); zone.classList.add('ia-vide'); return; }
        var tmp = document.createElement('div');
        tmp.innerHTML = c.contexte + (c.annexes || '');
        var msg = sec.querySelector('.cas-msg');
        if (!msg) { msg = document.createElement('p'); msg.className = 'transfert-msg cas-msg'; sec.querySelector('.calc-boutons').after(msg); }
        ouvrirClaude('Je révise le BTS MCO (2e année). Corrige ma réponse à une question d’étude de cas, comme un correcteur d’examen.\n\nContexte et annexes :\n',
          tmp.textContent.replace(/\s+/g, ' ').trim(),
          '\n\nQuestion' + (q.points ? ' (' + q.points + ' points)' : '') + ' : ' + q.q + '\n\nMa réponse :\n' + zone.value.trim() +
          '\n\nDonne-moi une note sur ' + (q.points || 'le barème') + ', ce qui est juste, ce qui manque (notions du cours, utilisation des annexes, justification), et une version améliorée de ma réponse. Réponds en français, simplement.', msg);
      });
    });
  }

  // ---------- Mode sujet d'examen ----------
  // Toutes les questions d'un cas, chronométrées (2 minutes par point, 20 minutes minimum), sans corrigé.
  // Les réponses sont gardées à part (casx:…) pour ne pas mélanger avec l'entraînement. À la fin : corrigés et note par Claude.
  function dureeExamen(c) { return c.duree || Math.max(20, c.questions.reduce(function (s, q) { return s + (q.points || 0); }, 0) * 2); }
  var chronoCas = null;
  function stopCas() { if (chronoCas) { clearInterval(chronoCas); chronoCas = null; } }
  Activites.surQuitter(stopCas);

  function pageCasExamen(app, c) {
    var m = Activites.matiere(c.matiere), E = Jeu.etat(), duree = dureeExamen(c) * 60, total = c.questions.reduce(function (s, q) { return s + (q.points || 0); }, 0);
    function cle(i) { return 'casx:' + c.id + ':' + i; }
    document.title = 'Sujet d’examen · ' + c.titre;
    app.innerHTML = fil('Mode examen', ['Études de cas', '#/cas']) +
      '<section class="defi defi-accueil"><div class="defi-eclair">' + Icone('chrono') + '</div><h1>Sujet d’examen</h1>' +
        '<p><b>' + esc(c.titre) + '</b> · ' + c.questions.length + ' questions · ' + total + ' points</p>' +
        '<ul><li><b>' + dureeExamen(c) + ' minutes</b> pour tout le sujet</li><li>Pas de corrigé pendant l’épreuve, comme le jour J</li><li>À la fin : les corrigés et la note de toute ta copie par Claude</li></ul>' +
        (c.questions.some(function (q, i) { return (E.notes || {})[cle(i)]; })
          ? '<p class="calc-boutons"><button type="button" class="defi-go" data-nouveau>Nouvelle copie</button><button type="button" class="defi-go secondaire" data-go>Reprendre ma dernière copie</button></p>'
          : '<button type="button" class="defi-go" data-go>Commencer l’épreuve</button>') + '</section>';
    var nouveau = app.querySelector('[data-nouveau]');
    if (nouveau) nouveau.addEventListener('click', function () {
      c.questions.forEach(function (q, i) { delete E.notes[cle(i)]; });
      Jeu.sauver();
      app.querySelector('[data-go]').click();
    });
    app.querySelector('[data-go]').addEventListener('click', function () {
      var debut = Date.now();
      app.innerHTML = fil('Mode examen', ['Études de cas', '#/cas']) +
        '<div class="cas-chrono"><span>' + Icone('chrono') + ' <b></b></span><button type="button" class="installer-btn" data-rendre>Rendre ma copie</button></div>' +
        '<article class="fiche" style="--c:' + m.couleur + '"><span class="defi-tag">' + esc(m.nom) + ' · sujet d’examen</span><h1>' + esc(c.titre) + '</h1>' +
          '<div class="contenu">' + c.contexte + (c.annexes ? '<details class="annexes" open><summary>' + Icone('trombone') + ' Annexes</summary>' + c.annexes + '</details>' : '') + '</div></article>' +
        c.questions.map(function (q, i) {
          return '<section class="cas-q" data-i="' + i + '"><div class="cas-q-tete"><span class="cas-num">' + (i + 1) + '</span><b>' + esc(q.q) + '</b>' + (q.points ? '<span class="cas-pts">' + q.points + ' pts</span>' : '') + '</div>' +
            '<textarea rows="5" placeholder="Ta réponse…">' + esc((E.notes || {})[cle(i)] || '') + '</textarea></section>';
        }).join('') +
        '<p class="calc-boutons"><button type="button" class="defi-go" data-rendre>Rendre ma copie</button></p>';
      Array.prototype.forEach.call(app.querySelectorAll('.cas-q textarea'), function (z, i) {
        var minut;
        z.addEventListener('input', function () {
          clearTimeout(minut);
          minut = setTimeout(function () { var n = E.notes = E.notes || {}; if (z.value.trim()) n[cle(i)] = z.value; else delete n[cle(i)]; Jeu.sauver(); }, 500);
        });
      });
      var aff = app.querySelector('.cas-chrono b');
      function tic() {
        var reste = duree - (Date.now() - debut) / 1000;
        aff.textContent = Math.floor(Math.max(0, reste) / 60) + ':' + ('0' + Math.floor(Math.max(0, reste) % 60)).slice(-2);
        aff.parentNode.classList.toggle('urgent', reste < 300);
        if (reste <= 0) rendre(true);
      }
      stopCas(); tic(); chronoCas = setInterval(tic, 1000);
      Array.prototype.forEach.call(app.querySelectorAll('[data-rendre]'), function (b) {
        b.addEventListener('click', function () { if (confirm('Rendre ta copie maintenant ?')) rendre(false); });
      });
      function rendre(tempsEcoule) {
        stopCas();
        var reps = Array.prototype.map.call(app.querySelectorAll('.cas-q textarea'), function (z) { return z.value.trim(); });
        var n = E.notes = E.notes || {};
        reps.forEach(function (r, i) { if (r) n[cle(i)] = r; else delete n[cle(i)]; });
        var min = Math.round((Date.now() - debut) / 60000);
        Activites.stat('sujets');
        Jeu.compter('cas');
        Jeu.gagner(10 + 3 * reps.filter(Boolean).length, 'sujet d’examen');
        app.innerHTML = fil('Mode examen', ['Études de cas', '#/cas']) +
          '<section class="defi defi-fin"><div class="defi-eclair">' + Icone('copie') + '</div><h1>Copie rendue</h1>' +
            '<p>' + (tempsEcoule ? 'Temps écoulé. ' : min < 1 ? 'En moins d’une minute. ' : 'En ' + min + ' minute' + (min > 1 ? 's' : '') + '. ') + reps.filter(Boolean).length + '/' + reps.length + ' questions traitées.</p>' +
            '<p class="calc-boutons"><button type="button" class="defi-go" data-noter>Faire noter ma copie par Claude ↗</button></p><p class="transfert-msg" aria-live="polite"></p></section>' +
          '<h2 class="titre-section">Ta copie et le corrigé</h2>' +
          c.questions.map(function (q, i) {
            return '<section class="cas-q"><div class="cas-q-tete"><span class="cas-num">' + (i + 1) + '</span><b>' + esc(q.q) + '</b>' + (q.points ? '<span class="cas-pts">' + q.points + ' pts</span>' : '') + '</div>' +
              '<p class="cas-copie">' + (reps[i] ? esc(reps[i]).replace(/\n/g, '<br>') : '<i>Pas de réponse.</i>') + '</p>' +
              '<details class="correction"><summary>Voir le corrigé</summary><div class="qcm-expl">' + q.corrige + '</div>' + baremeHTML(q, i) + '</details></section>';
          }).join('') +
          (c.questions.some(function (q) { return q.bareme; }) ? '<p class="bareme-total">Ta note avec le barème : <b>0 / ' + total + '</b></p>' : '') +
          '<p><a class="defi-go secondaire" href="#/cas/' + c.id + '">Retour au cas</a></p>';
        Composants.activer(app);
        activerBareme(app, total);
        app.querySelector('[data-noter]').addEventListener('click', function () {
          var copie = c.questions.map(function (q, i) { return 'Question ' + (i + 1) + (q.points ? ' (' + q.points + ' points)' : '') + ' : ' + q.q + '\nMa réponse : ' + (reps[i] || '(pas de réponse)'); }).join('\n\n');
          var tmp = document.createElement('div');
          tmp.innerHTML = c.contexte + (c.annexes || '');
          ouvrirClaude('Je révise le BTS MCO (2e année). Voici ma copie d’un sujet d’étude de cas. Corrige-la comme un correcteur d’examen.\n\nContexte et annexes :\n',
            tmp.textContent.replace(/\s+/g, ' ').trim(),
            '\n\n' + copie + '\n\nPour chaque question : une note sur son barème, ce qui est juste, ce qui manque (notions du cours, utilisation des annexes, justification). Puis ma note totale sur ' + total + ' et mes 3 priorités pour progresser. Réponds en français, simplement.',
            app.querySelector('.transfert-msg'));
        });
      }
    });
  }

  // Ouvre Claude avec un message déjà écrit. Le contexte (jamais la question ni la réponse) est raccourci si l'adresse est trop longue ;
  // si c'est encore trop long, le texte est copié et il suffit de le coller.
  function ouvrirClaude(debut, ctx, fin, msg) {
    var url;
    for (var n = 0; n < 12; n++) {
      url = 'https://claude.ai/new?q=' + encodeURIComponent(debut + ctx + fin);
      if (url.length <= 7000 || ctx.length < 200) break;
      ctx = ctx.slice(0, Math.floor(ctx.length * 0.75)).replace(/\s+\S*$/, '') + ' […]';
    }
    if (url.length <= 7000) { window.open(url, '_blank', 'noopener'); return; }
    // Le nouvel onglet est ouvert par un second clic : ouvert tout de suite, il ferait perdre la main au presse-papiers.
    var texte = debut + ctx + fin;
    function afficher(ok) {
      if (!msg) return;
      msg.innerHTML = ok ? Icone('pressePapier') + ' Ta copie est trop longue pour un lien : elle est copiée. <a href="https://claude.ai/new" target="_blank" rel="noopener">Ouvre Claude ↗</a> puis colle-la (Ctrl+V ou appui long › Coller).'
        : 'Copie automatique impossible : sélectionne tes réponses, copie-les, puis <a href="https://claude.ai/new" target="_blank" rel="noopener">ouvre Claude ↗</a>.';
    }
    if (navigator.clipboard) navigator.clipboard.writeText(texte).then(function () { afficher(true); }, function () { afficher(false); });
    else afficher(false);
  }

  // ---------- Défi de la semaine ----------

  var DEFIS_SEMAINE = [
    { id: 'calculs', ico: Icone('calculatrice'), titre: 'Semaine des calculs', txt: 'Réussir 10 exercices de calcul', cle: 'calculEx', obj: 10, lien: '#/calculs' },
    { id: 'marathon', ico: Icone('rythme'), titre: 'Semaine marathon', txt: 'Réviser 5 jours différents', jours: true, obj: 5, lien: '#/planning' },
    { id: 'sansfaute', ico: Icone('sansFaute'), titre: 'Semaine sans faute', txt: 'Réussir 3 QCM sans faute', cle: 'parfait', obj: 3, lien: '#/' },
    { id: 'memoire', ico: Icone('cartes'), titre: 'Semaine mémoire', txt: 'Faire 4 paquets de cartes mémo', cle: 'cartes', obj: 4, lien: Activites.lienEntrainement },
    { id: 'boss', ico: Icone('couronne'), titre: 'Semaine des boss', txt: 'Battre 2 boss', cle: 'bossGagne', obj: 2, lien: Activites.lienEntrainement },
    { id: 'eclair', ico: Icone('eclair'), titre: 'Semaine éclair', txt: 'Jouer 5 Défis éclair', cle: 'defi', obj: 5, lien: '#/defi' },
    { id: 'cent', ico: Icone('doubleCoche'), titre: 'Semaine des 100', txt: 'Donner 100 bonnes réponses', cle: 'bonnes', obj: 100, lien: '#/defi' },
    { id: 'oral', ico: Icone('micro'), titre: 'Semaine de l’oral', txt: 'Faire 2 oraux blancs avec Claude', cle: 'oral', obj: 2, lien: '#/oral' },
    { id: 'ecoute', ico: Icone('casque'), titre: 'Semaine audio', txt: 'Écouter 4 fiches en entier', cle: 'ecoute', obj: 4, lien: '#/ecoute' }
  ];
  function defiSemaine() {
    var sid = Jeu.semaineId(), num = parseInt(sid.split('-S')[1], 10);
    var d = DEFIS_SEMAINE[num % DEFIS_SEMAINE.length], S = Jeu.etat().semaine || {};
    var meme = S.id === sid;
    var n = !meme ? 0 : d.jours ? Object.keys(S.jours || {}).length : (S.c || {})[d.cle] || 0;
    var auj = new Date(), reste = (7 - (auj.getDay() || 7));
    return { d: d, n: Math.min(n, d.obj), fait: meme && S.fait, reste: reste };
  }
  // Vérifie à chaque gain de progression si le défi de la semaine vient d'être réussi.
  Jeu.surChangement(function () {
    var x = defiSemaine(), E = Jeu.etat();
    if (x.fait || x.n < x.d.obj || !E.semaine || E.semaine.id !== Jeu.semaineId()) return;
    E.semaine.fait = true;
    E.stats.semaines = (E.stats.semaines || 0) + 1;
    Jeu.sauver();
    Jeu.debloquer('semaine');
    setTimeout(function () { Jeu.toast('Défi de la semaine réussi : ' + x.d.titre, 'grand'); Jeu.confettis(); Jeu.gagner(100, 'défi de la semaine', true); }, 600);
  });

  function decorerAccueil(app) {
    var cible = app.querySelector('.hero-revoir'), x = defiSemaine();
    if (!cible) return;
    var a = document.createElement('a');
    a.className = 'hero-semaine' + (x.fait ? ' faite' : '');
    a.href = x.d.lien;
    a.innerHTML = '<span class="ico">' + x.d.ico + '</span><span class="hs-txt"><small>Défi de la semaine</small><b>' + esc(x.d.titre) + ' : ' + esc(x.d.txt.toLowerCase()) + '</b>' +
      '<span class="mission-barre"><i style="width:' + Math.round(x.n / x.d.obj * 100) + '%"></i></span></span>' +
      '<span class="hs-n">' + (x.fait ? '✓' : x.n + '/' + x.d.obj) + '<small>' + (x.fait ? 'réussi' : x.reste ? 'J-' + x.reste : 'dernier jour') + '</small></span>';
    cible.parentNode.insertBefore(a, cible);
  }

  // ---------- Branchements ----------

  Activites.ajouterPageGlobale('ecoute', pageEcoute);
  Activites.ajouterPageGlobale('methodo', function (app) { pageMethodo(app, location.hash.split('/')[2]); });
  Activites.ajouterPageGlobale('cas', function (app) {
    var p = location.hash.split('/'), id = p[2] && decodeURIComponent(p[2]);
    var c = id && (R.cas || []).filter(function (x) { return x.id === id; })[0];
    if (c && p[3] === 'examen') pageCasExamen(app, c); else if (id) pageCas(app, id); else pageCasListe(app);
  });
  Jeu.ajouterBadges([
    ['semaine', Icone('drapeau'), 'Champion de la semaine', 'Réussir un défi de la semaine'],
    ['semaine-4', Icone('calendrierOk'), 'Régularité de pro', 'Réussir 4 défis de la semaine'],
    ['auditeur', Icone('casque'), 'Bonne oreille', 'Écouter 5 fiches en entier']
  ], function (E) { return { 'semaine-4': (E.stats.semaines || 0) >= 4, 'auditeur': (E.stats.ecoutes || 0) >= 5 }; });
  Jeu.ajouterMissions([
    { id: 'ecoute', txt: 'Écouter une fiche en entier', cle: 'ecoute', obj: 1, lien: '#/ecoute', si: function () { return !!R.audio; } },
    { id: 'cas', txt: 'Travailler une question d’étude de cas', cle: 'cas', obj: 1, lien: '#/cas', si: function () { return !!(R.cas && R.cas.length); } }
  ]);

  return { decorerAccueil: decorerAccueil, lecteurFiche: lecteurFiche, activerLecteur: activerLecteur, defiSemaine: defiSemaine };
})();
;

// ===== ambiance.js =====
// Ambiance : sons légers (désactivables, générés par le navigateur, aucun fichier audio),
// animation d'entrée des pages et compteur d'XP qui défile.
var Ambiance = (function () {
  'use strict';

  var reduit = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Sons ----------

  var ctx = null;
  function actif() { var r = Jeu.etat().reglages || {}; return r.son !== false; }
  function notes(liste, type, volume) {
    if (!actif()) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      var t0 = ctx.currentTime;
      liste.forEach(function (n) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type || 'sine';
        o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t0 + n[1]);
        g.gain.exponentialRampToValueAtTime(volume || 0.08, t0 + n[1] + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + n[1] + n[2]);
        o.connect(g).connect(ctx.destination);
        o.start(t0 + n[1]);
        o.stop(t0 + n[1] + n[2] + 0.05);
      });
    } catch (e) {}
  }
  var SONS = {
    bon: function () { notes([[660, 0, 0.1], [880, 0.08, 0.16]], 'triangle', 0.07); },
    faux: function () { notes([[230, 0, 0.16], [175, 0.1, 0.22]], 'sawtooth', 0.025); },
    badge: function () { notes([[523, 0, 0.12], [659, 0.1, 0.12], [784, 0.2, 0.12], [1047, 0.3, 0.3]], 'triangle', 0.07); },
    niveau: function () { notes([[392, 0, 0.14], [523, 0.13, 0.14], [659, 0.26, 0.14], [784, 0.39, 0.16], [1047, 0.55, 0.4]], 'square', 0.03); },
    clic: function () { notes([[1200, 0, 0.04]], 'sine', 0.03); }
  };
  Jeu.definirSon(function (t) { if (SONS[t]) SONS[t](); });

  function majBouton() {
    var b = document.getElementById('sonBtn');
    if (!b) return;
    b.innerHTML = Icone(actif() ? 'sonOui' : 'sonNon');
    b.setAttribute('aria-label', actif() ? 'Couper les sons' : 'Activer les sons');
    b.title = b.getAttribute('aria-label');
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#sonBtn')) return;
    var E = Jeu.etat();
    E.reglages = E.reglages || {};
    E.reglages.son = !actif();
    Jeu.sauver();
    majBouton();
    if (actif()) SONS.bon();
  });
  majBouton();

  // ---------- Animations ----------

  // Rejoue l'animation d'entrée de la page à chaque changement de route.
  // retour : page retrouvée par le bouton retour, sans animation (on reprend où on était).
  function entree(app, retour) {
    app.classList.remove('entree');
    if (reduit || retour) return;
    void app.offsetWidth;
    app.classList.add('entree');
  }

  // Le compteur d'XP du bandeau défile depuis la dernière valeur vue.
  function compteurXP() {
    var el = document.querySelector('.hero-grade small');
    if (!el) return;
    var xp = Jeu.etat().xp, avant;
    try { avant = +sessionStorage.getItem('xpVu'); } catch (e) {}
    try { sessionStorage.setItem('xpVu', xp); } catch (e) {}
    if (reduit || !avant || avant >= xp) return;
    var debut = performance.now(), duree = Math.min(1500, 400 + (xp - avant) * 4);
    el.classList.add('monte');
    (function pas(t) {
      var p = Math.min(1, (t - debut) / duree), v = Math.round(avant + (xp - avant) * (1 - Math.pow(1 - p, 3)));
      el.textContent = v + ' XP';
      if (p < 1) requestAnimationFrame(pas); else el.classList.remove('monte');
    })(debut);
  }

  return { entree: entree, compteurXP: compteurXP, son: function (t) { if (SONS[t]) SONS[t](); } };
})();
;

// ===== composants.js =====
// Composants interactifs des fiches. Le HTML des fiches reste lisible sans eux (impression, recherche).
//   <ol class="etapes"><li><b>Titre</b><p>Détail</p></li>…</ol>         étapes cliquables
//   <ol class="pyramide"><li><b>Haut</b><p>…</p></li>…</ol>             pyramide cliquable (du haut vers le bas)
//   <div class="cartes"><div><b>Recto</b><p>Verso</p></div>…</div>     cartes à retourner
//   <div class="barre" data-parts="Libellé|valeur|détail;…"></div>     barre de répartition
//   <div data-calc="elasticite|paie|marge|prixvente|wilson|rotation|action|scoring"></div>  calculatrices
//   <div data-anim="stock|wilson|pareto|zones|entonnoir"></div>         schémas animés (joués à l'apparition)
var Composants = (function () {
  'use strict';

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function nombre(v) { return parseFloat(String(v).replace(',', '.').replace(/\s/g, '')); }
  function fr(n, dec) {
    if (!isFinite(n)) return '—';
    return n.toLocaleString('fr-FR', { minimumFractionDigits: dec == null ? 2 : dec, maximumFractionDigits: dec == null ? 2 : dec });
  }

  // ---------- Étapes ----------
  function etapes(ol) {
    var items = Array.prototype.slice.call(ol.children).map(function (li) {
      var b = li.querySelector('b'), p = li.querySelector('p');
      return { titre: b ? b.innerHTML : li.innerHTML, detail: p ? p.innerHTML : '' };
    });
    var ui = el('div', 'etapes-ui');
    // Une suite ordonnée devient une frise (étapes reliées) ; une liste libre reste une grille.
    var liste = el('div', 'etapes-liste' + (ol.hasAttribute('data-libre') ? '' : ' frise'));
    var detail = el('div', 'etapes-detail');
    items.forEach(function (it, i) {
      var b = el('button', 'etape', '<span class="num">' + (i + 1) + '</span><span>' + it.titre + '</span>');
      b.type = 'button';
      b.addEventListener('click', function () { montrer(i); });
      liste.appendChild(b);
    });
    function montrer(i) {
      Array.prototype.forEach.call(liste.children, function (b, j) {
        b.classList.toggle('active', j === i);
        b.classList.toggle('vue', j < i);
      });
      // Dans une frise qui déborde (téléphone), on garde l'étape active visible.
      var a = liste.children[i];
      if (liste.scrollWidth > liste.clientWidth) liste.scrollTo({ left: a.offsetLeft - (liste.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
      detail.innerHTML =
        '<div class="etapes-titre"><span class="num">' + (i + 1) + '/' + items.length + '</span> ' + items[i].titre + '</div>' +
        '<p>' + items[i].detail + '</p>' +
        '<div class="etapes-nav">' +
          '<button type="button" ' + (i === 0 ? 'disabled' : '') + ' data-i="' + (i - 1) + '">‹ Précédente</button>' +
          '<button type="button" ' + (i === items.length - 1 ? 'disabled' : '') + ' data-i="' + (i + 1) + '">Suivante ›</button>' +
        '</div>';
      Array.prototype.forEach.call(detail.querySelectorAll('[data-i]'), function (b) {
        b.addEventListener('click', function () { montrer(+b.dataset.i); });
      });
    }
    ui.appendChild(liste);
    ui.appendChild(detail);
    ol.parentNode.replaceChild(ui, ol);
    montrer(0);
  }

  // ---------- Pyramide (dessinée en SVG, un étage par élément, du haut vers le bas) ----------
  var TEINTES = [['#e8a33d', '#172340'], ['#e39158', '#172340'], ['#b85c1e', '#fff'], ['#2d3f6b', '#fff'], ['#172340', '#f5f2ec'], ['#111a31', '#f5f2ec']];
  function pyramide(ol) {
    var lis = Array.prototype.slice.call(ol.children), n = lis.length;
    var H = 250, L = 300, top = 8, h = (H - top) / n;
    // Demi-largeur à la hauteur y : la pointe est tronquée pour que le nom du dernier étage tienne.
    function demi(y) { return 40 + (y - top) / (H - top) * (L / 2 - 46); }
    var svg = '<svg class="pyramide-svg" viewBox="0 0 ' + L + ' ' + (H + 4) + '" role="group" aria-label="Pyramide">';
    lis.forEach(function (li, i) {
      var y1 = top + i * h, y2 = y1 + h, c = TEINTES[Math.min(i, TEINTES.length - 1)];
      var pts = [[L / 2 - demi(y1), y1], [L / 2 + demi(y1), y1], [L / 2 + demi(y2), y2], [L / 2 - demi(y2), y2]]
        .map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
      var nom = li.querySelector('b').textContent, taille = i === 0 ? 11 : 12.5;
      svg += '<g class="etage-svg" data-i="' + i + '" tabindex="0" role="button" aria-label="' + nom + '">' +
        '<polygon points="' + pts + '" fill="' + c[0] + '" stroke="var(--surface)" stroke-width="2"/>' +
        '<text x="' + L / 2 + '" y="' + (y1 + h / 2 + 4).toFixed(1) + '" text-anchor="middle" font-size="' + taille + '" font-weight="700" fill="' + c[1] + '">' + nom + '</text></g>';
    });
    svg += '</svg>';
    var ui = el('div', 'pyramide-ui', svg);
    var detail = el('p', 'pyramide-detail', 'Touche un étage de la pyramide.');
    ui.appendChild(detail);
    function choisir(g) {
      Array.prototype.forEach.call(ui.querySelectorAll('.etage-svg'), function (x) { x.classList.toggle('active', x === g); });
      var li = lis[+g.dataset.i];
      detail.innerHTML = '<b>' + li.querySelector('b').innerHTML + '</b> : ' + li.querySelector('p').innerHTML;
    }
    ui.addEventListener('click', function (e) { var g = e.target.closest('.etage-svg'); if (g) choisir(g); });
    ui.addEventListener('keydown', function (e) {
      var g = e.target.closest('.etage-svg');
      if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choisir(g); }
    });
    ol.parentNode.replaceChild(ui, ol);
  }

  // ---------- Jauge d'élasticité (0 à 4, aiguille sur la valeur) ----------
  function jauge(e) {
    if (!isFinite(e)) return '';
    var v = Math.min(Math.max(e, 0), 4), ang = Math.PI * (1 - v / 4), cx = 110, cy = 100, r = 80;
    function pt(val, rr) { var a = Math.PI * (1 - val / 4); return (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy - rr * Math.sin(a)).toFixed(1); }
    function arc(a, b, col) { return '<path d="M' + pt(a, r) + ' A' + r + ' ' + r + ' 0 0 1 ' + pt(b, r) + '" stroke="' + col + '" stroke-width="16" fill="none"/>'; }
    return '<svg class="jauge" viewBox="0 0 220 140" role="img" aria-label="Élasticité ' + fr(e) + '">' +
      arc(0, 0.92, '#2fa36b') + arc(0.92, 1.08, '#8a93a6') + arc(1.08, 4, '#c4462b') +
      '<text x="' + (cx - r) + '" y="116" font-size="10" text-anchor="middle" fill="currentColor">0</text>' +
      '<text x="' + cx + '" y="14" font-size="10" text-anchor="middle" fill="currentColor">2</text>' +
      '<text x="' + (cx + r) + '" y="116" font-size="10" text-anchor="middle" fill="currentColor">4+</text>' +
      '<text x="' + (cx - 52) + '" y="74" font-size="9" fill="#2fa36b" text-anchor="middle">peu</text>' +
      '<text x="' + (cx + 52) + '" y="74" font-size="9" fill="#c4462b" text-anchor="middle">très</text>' +
      '<line class="aiguille" x1="' + cx + '" y1="' + cy + '" x2="' + (cx + (r - 14) * Math.cos(ang)).toFixed(1) + '" y2="' + (cy - (r - 14) * Math.sin(ang)).toFixed(1) + '" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="currentColor"/>' +
      '<text x="' + cx + '" y="' + (cy + 34) + '" font-size="16" font-weight="700" text-anchor="middle" fill="currentColor">E = ' + fr(e) + '</text></svg>';
  }

  // ---------- Cartes à retourner ----------
  function cartes(div) {
    var bloc = Array.prototype.slice.call(div.children);
    var grille = el('div', 'cartes-grille');
    bloc.forEach(function (c) {
      var b = el('button', 'carte',
        '<span class="carte-in"><span class="face recto">' + c.querySelector('b').innerHTML + '</span>' +
        '<span class="face verso">' + c.querySelector('p').innerHTML + '</span></span>');
      b.type = 'button';
      b.addEventListener('click', function () { b.classList.toggle('retournee'); });
      grille.appendChild(b);
    });
    var barre = el('div', 'cartes-outils', '<span>Essaie de deviner avant de retourner.</span>');
    var tout = el('button', '', 'Tout retourner');
    tout.type = 'button';
    tout.addEventListener('click', function () {
      var cs = grille.querySelectorAll('.carte');
      var ouvrir = grille.querySelectorAll('.carte.retournee').length < cs.length;
      Array.prototype.forEach.call(cs, function (c) { c.classList.toggle('retournee', ouvrir); });
    });
    barre.appendChild(tout);
    div.innerHTML = '';
    div.appendChild(barre);
    div.appendChild(grille);
  }

  // ---------- Barre de répartition ----------
  var COULEURS = ['#172340', '#1d6b6b', '#b85c1e', '#e8a33d', '#8a93a6', '#6b4fa0'];
  function barre(div) {
    var parts = div.dataset.parts.split(';').map(function (s) {
      var p = s.split('|');
      return { nom: p[0], val: nombre(p[1]), detail: p[2] || '' };
    });
    var piste = el('div', 'barre-piste');
    var legende = el('div', 'barre-legende');
    var info = el('p', 'barre-info', 'Clique sur une part pour la détailler.');
    function choisir(i) {
      Array.prototype.forEach.call(piste.children, function (s, j) { s.classList.toggle('active', j === i); s.classList.toggle('terne', j !== i); });
      Array.prototype.forEach.call(legende.children, function (s, j) { s.classList.toggle('active', j === i); });
      info.innerHTML = '<b>' + parts[i].nom + ' : ' + fr(parts[i].val, parts[i].val % 1 ? 1 : 0) + ' %</b>' + (parts[i].detail ? ' · ' + parts[i].detail : '');
    }
    parts.forEach(function (p, i) {
      var c = COULEURS[i % COULEURS.length];
      var s = el('button', 'barre-part');
      s.type = 'button';
      s.style.flex = p.val;
      s.style.background = c;
      s.title = p.nom + ' ' + fr(p.val, p.val % 1 ? 1 : 0) + ' %';
      s.addEventListener('click', function () { choisir(i); });
      piste.appendChild(s);
      var l = el('button', 'barre-cle', '<i style="background:' + c + '"></i>' + p.nom + ' <b>' + fr(p.val, p.val % 1 ? 1 : 0) + ' %</b>');
      l.type = 'button';
      l.addEventListener('click', function () { choisir(i); });
      legende.appendChild(l);
    });
    div.appendChild(piste);
    div.appendChild(legende);
    div.appendChild(info);
  }

  // ---------- Calculatrices ----------
  function champs(def) {
    return '<div class="calc-champs">' + def.map(function (d) {
      return '<label><span>' + d[1] + '</span><input inputmode="decimal" name="' + d[0] + '" value="' + d[2] + '"></label>';
    }).join('') + '</div>';
  }
  // Valeurs de départ propres à une page : data-valeurs="p0=9,99;p1=7,99" et titre : data-titre="…".
  function calculatrice(div, titre, def, calcul) {
    var perso = {};
    (div.dataset.valeurs || '').split(';').forEach(function (x) { var p = x.split('='); if (p[1] != null) perso[p[0].trim()] = p[1].trim(); });
    def = def.map(function (d) { return perso[d[0]] != null ? [d[0], d[1], perso[d[0]]] : d; });
    if (div.dataset.titre) titre = div.dataset.titre;
    div.className = 'calc';
    div.innerHTML = '<div class="calc-titre">' + titre + '</div>' + champs(def) + '<div class="calc-res"></div>';
    var res = div.querySelector('.calc-res');
    function maj() {
      var v = {};
      Array.prototype.forEach.call(div.querySelectorAll('input'), function (i) { v[i.name] = nombre(i.value); });
      res.innerHTML = calcul(v);
    }
    div.addEventListener('input', maj);
    maj();
  }
  function ligne(lib, calc, val, fort) {
    return '<tr' + (fort ? ' class="fort"' : '') + '><td>' + lib + '</td><td>' + calc + '</td><td>' + val + '</td></tr>';
  }
  function tableau(lignes) {
    return '<div class="table-wrap"><table class="calc-table"><tr><th>Étape</th><th>Calcul</th><th>Résultat</th></tr>' + lignes.join('') + '</table></div>';
  }

  var CALCS = {
    elasticite: function (div) {
      calculatrice(div, 'Calculatrice : élasticité-prix',
        [['p0', 'Prix avant (€)', '10'], ['p1', 'Prix après (€)', '10,5'], ['d0', 'Ventes avant', '1000'], ['d1', 'Ventes après', '850']],
        function (v) {
          var vp = (v.p1 - v.p0) / v.p0 * 100, vd = (v.d1 - v.d0) / v.d0 * 100, e = Math.abs(vd / vp);
          var verdict = !isFinite(e) ? 'Entre des valeurs valides (le prix doit changer).'
            : Math.abs(e - 1) < 0.005 ? 'E = 1 : la demande varie autant que le prix.'
            : e > 1 ? 'E > 1 : demande <b>très élastique</b>, les clients réagissent fort au prix.'
            : 'E < 1 : demande <b>peu élastique</b>, les clients réagissent peu au prix.';
          return tableau([
            ligne('% variation du prix', '(' + fr(v.p1) + ' − ' + fr(v.p0) + ') ÷ ' + fr(v.p0), fr(vp) + ' %'),
            ligne('% variation de la demande', '(' + fr(v.d1, 0) + ' − ' + fr(v.d0, 0) + ') ÷ ' + fr(v.d0, 0), fr(vd) + ' %'),
            ligne('Élasticité', '|' + fr(vd) + ' ÷ ' + fr(vp) + '|', fr(e), true)
          ]) + '<div class="calc-jauge">' + jauge(e) + '<p class="calc-verdict">' + verdict + '</p></div>';
        });
    },
    paie: function (div) {
      calculatrice(div, 'Calculatrice : paie de la semaine',
        [['taux', 'Taux horaire brut (€)', '12'], ['h', 'Heures travaillées', '46'], ['ca', 'CA réalisé (€)', '2000'],
         ['com', 'Commission (%)', '2'], ['prime', 'Prime (€)', '0'], ['cs', 'Cotisations salariales (%)', '22'], ['cp', 'Cotisations patronales (%)', '42']],
        function (v) {
          var n = Math.min(v.h, 35), h25 = Math.max(0, Math.min(v.h, 43) - 35), h50 = Math.max(0, v.h - 43);
          var bn = n * v.taux, b25 = h25 * v.taux * 1.25, b50 = h50 * v.taux * 1.5, com = v.ca * v.com / 100;
          var brut = bn + b25 + b50 + com + (v.prime || 0);
          var l = [ligne('Heures normales', fr(n, 0) + ' h × ' + fr(v.taux), fr(bn) + ' €')];
          if (h25) l.push(ligne('Heures sup à +25 %', fr(h25, 0) + ' h × ' + fr(v.taux) + ' × 1,25', fr(b25) + ' €'));
          if (h50) l.push(ligne('Heures sup à +50 %', fr(h50, 0) + ' h × ' + fr(v.taux) + ' × 1,5', fr(b50) + ' €'));
          if (com) l.push(ligne('Commission', fr(v.ca, 0) + ' × ' + fr(v.com, 1) + ' %', fr(com) + ' €'));
          if (v.prime) l.push(ligne('Prime', '', fr(v.prime) + ' €'));
          l.push(ligne('Salaire brut', 'somme', fr(brut) + ' €', true));
          l.push(ligne('Salaire net', fr(brut) + ' × (1 − ' + fr(v.cs, 0) + ' %)', fr(brut * (1 - v.cs / 100)) + ' €', true));
          l.push(ligne('Coût employeur', fr(brut) + ' × (1 + ' + fr(v.cp, 0) + ' %)', fr(brut * (1 + v.cp / 100)) + ' €', true));
          return tableau(l) + '<p class="calc-verdict">De la 36<sup>e</sup> à la 43<sup>e</sup> heure : +25 %. À partir de la 44<sup>e</sup> : +50 %.</p>';
        });
    },
    marge: function (div) {
      calculatrice(div, 'Calculatrice : marge et coefficient',
        [['pa', 'Coût d’achat HT (€)', '40'], ['pv', 'Prix de vente HT (€)', '60'], ['tva', 'TVA (%)', '20']],
        function (v) {
          var m = v.pv - v.pa, ttc = v.pv * (1 + v.tva / 100);
          return tableau([
            ligne('Marge', fr(v.pv) + ' − ' + fr(v.pa), fr(m) + ' €'),
            ligne('Taux de marge', fr(m) + ' ÷ ' + fr(v.pa) + ' × 100', fr(m / v.pa * 100) + ' %', true),
            ligne('Taux de marque', fr(m) + ' ÷ ' + fr(v.pv) + ' × 100', fr(m / v.pv * 100) + ' %', true),
            ligne('Prix de vente TTC', fr(v.pv) + ' × (1 + ' + fr(v.tva, 1) + ' %)', fr(ttc) + ' €'),
            ligne('Coefficient multiplicateur', fr(ttc) + ' ÷ ' + fr(v.pa), fr(ttc / v.pa), true)
          ]) + '<p class="calc-verdict">Taux de marge : on divise par le <b>coût d’achat</b>. Taux de marque : par le <b>prix de vente</b>.</p>';
        });
    },
    // Fixer un prix à partir d'un taux : le piège marque / marge.
    prixvente: function (div) {
      calculatrice(div, 'Calculatrice : fixer un prix de vente',
        [['pa', 'Coût d’achat HT (€)', '32'], ['t', 'Taux voulu (%)', '36'], ['tva', 'TVA (%)', '20']],
        function (v) {
          var t = v.t / 100, pvMarque = v.pa / (1 - t), pvMarge = v.pa * (1 + t);
          return tableau([
            ligne('Avec un taux de <b>marque</b>', fr(v.pa) + ' ÷ (1 − ' + fr(t) + ')', fr(pvMarque) + ' € HT', true),
            ligne('Prix TTC', fr(pvMarque) + ' × (1 + ' + fr(v.tva, 1) + ' %)', fr(pvMarque * (1 + v.tva / 100)) + ' €'),
            ligne('Avec un taux de <b>marge</b>', fr(v.pa) + ' × (1 + ' + fr(t) + ')', fr(pvMarge) + ' € HT', true),
            ligne('Écart par article', fr(pvMarque) + ' − ' + fr(pvMarge), fr(pvMarque - pvMarge) + ' €')
          ]) + '<p class="calc-verdict">Le taux de marque se calcule sur le prix de vente : le coût d’achat en représente donc (1 − taux).</p>';
        });
    },
    // Modèle de Wilson : N = √(C × PU × T ÷ 2P), Q = C ÷ N, avec les deux entiers voisins.
    wilson: function (div) {
      calculatrice(div, 'Calculatrice : modèle de Wilson',
        [['c', 'Consommation annuelle (unités)', '3600'], ['pu', 'Coût d’achat unitaire (€)', '5'], ['t', 'Taux de possession (%)', '20'], ['p', 'Coût de passation (€)', '18']],
        function (v) {
          var t = v.t / 100, num = v.c * v.pu * t, n = Math.sqrt(num / (2 * v.p));
          function cout(k) { return { k: k, q: v.c / k, pos: v.c / k / 2 * v.pu * t, pas: k * v.p }; }
          var l = [
            ligne('C × PU × T', fr(v.c, 0) + ' × ' + fr(v.pu) + ' × ' + fr(t), fr(num)),
            ligne('2 × P', '2 × ' + fr(v.p), fr(2 * v.p)),
            ligne('N', '√(' + fr(num) + ' ÷ ' + fr(2 * v.p) + ')', fr(n) + ' commandes', true)
          ];
          if (!isFinite(n) || n <= 0) return tableau(l);
          var entier = Math.abs(n - Math.round(n)) < 1e-9, choix = entier ? [Math.round(n)] : [Math.floor(n), Math.ceil(n)].filter(function (k) { return k > 0; });
          var res = choix.map(cout);
          res.forEach(function (r) {
            l.push(ligne('Pour ' + r.k + ' commande' + (r.k > 1 ? 's' : '') + ' : Q = ' + fr(r.q, r.q % 1 ? 2 : 0),
              'possession ' + fr(r.pos) + ' + passation ' + fr(r.pas), fr(r.pos + r.pas) + ' €', true));
          });
          var verdict = entier
            ? 'Résultat entier : à l’optimum, possession = passation (' + fr(res[0].pos) + ' €).'
            : 'N n’est pas entier. Règle d’examen : arrondir à l’entier supérieur (' + Math.ceil(n) + '), sauf consigne contraire. En entreprise, on garde le coût total le plus bas.';
          return tableau(l) + '<p class="calc-verdict">' + verdict + '</p>';
        });
    },
    // Évaluer une action commerciale : semaine de référence contre semaine de l'opération.
    action: function (div) {
      calculatrice(div, 'Calculatrice : évaluer une action commerciale',
        [['v0', 'Visiteurs, référence', '900'], ['t0', 'Tickets, référence', '180'], ['ca0', 'CA HT, référence (€)', '10800'],
         ['v1', 'Visiteurs, opération', '1300'], ['t1', 'Tickets, opération', '312'], ['ca1', 'CA HT, opération (€)', '21840'],
         ['tm', 'Taux de marque (%)', '40'], ['cout', 'Coût de l’opération (€)', '1500']],
        function (v) {
          var tr0 = v.t0 / v.v0 * 100, tr1 = v.t1 / v.v1 * 100, pm0 = v.ca0 / v.t0, pm1 = v.ca1 / v.t1;
          var dca = v.ca1 - v.ca0, marge = dca * v.tm / 100, res = marge - v.cout;
          return tableau([
            ligne('Taux de transformation', fr(v.t0, 0) + ' ÷ ' + fr(v.v0, 0) + ' → ' + fr(v.t1, 0) + ' ÷ ' + fr(v.v1, 0), fr(tr0, 1) + ' % → ' + fr(tr1, 1) + ' %', true),
            ligne('Panier moyen', fr(v.ca0, 0) + ' ÷ ' + fr(v.t0, 0) + ' → ' + fr(v.ca1, 0) + ' ÷ ' + fr(v.t1, 0), fr(pm0) + ' € → ' + fr(pm1) + ' €', true),
            ligne('Évolution du CA', fr(dca, 0) + ' ÷ ' + fr(v.ca0, 0), (dca >= 0 ? '+' : '') + fr(dca / v.ca0 * 100, 1) + ' %'),
            ligne('Marge supplémentaire', fr(dca, 0) + ' × ' + fr(v.tm, 0) + ' %', fr(marge) + ' €'),
            ligne('Résultat de l’opération', fr(marge) + ' − ' + fr(v.cout), fr(res) + ' €', true)
          ]) + '<p class="calc-verdict">' + (res >= 0 ? 'L’opération est <b>rentable</b> : la marge gagnée couvre son coût.' : 'L’opération <b>n’est pas rentable</b> : elle coûte plus que la marge gagnée.') + '</p>';
        });
    },
    // Indicateurs de stock : stock moyen, rotation, durée moyenne de stockage.
    rotation: function (div) {
      calculatrice(div, 'Calculatrice : indicateurs de stock',
        [['si', 'Stock en début de période', '200'], ['sf', 'Stock en fin de période', '160'], ['v', 'Quantité vendue', '3600'], ['j', 'Jours de la période', '360']],
        function (v) {
          var sm = (v.si + v.sf) / 2, r = v.v / sm, d = sm / v.v * v.j;
          return tableau([
            ligne('Stock moyen', '(' + fr(v.si, 0) + ' + ' + fr(v.sf, 0) + ') ÷ 2', fr(sm, sm % 1 ? 1 : 0), true),
            ligne('Ratio de rotation', fr(v.v, 0) + ' ÷ ' + fr(sm, sm % 1 ? 1 : 0), fr(r), true),
            ligne('Durée moyenne de stockage', '(' + fr(sm, sm % 1 ? 1 : 0) + ' ÷ ' + fr(v.v, 0) + ') × ' + fr(v.j, 0), fr(d, 1) + ' jours', true)
          ]) + '<p class="calc-verdict">Rotation à augmenter, durée à réduire… sans tomber en rupture.</p>';
        });
    },
    scoring: function (div) {
      // data-config='{"crit":[["Qualité",2],…],"four":[["A",[4,3,5,2]],…],"sur":10}' pour un autre jeu de données.
      var conf = {};
      try { conf = JSON.parse(div.dataset.config || '{}'); } catch (e) {}
      var crit = conf.crit || [['Qualité', 2], ['Prix', 2], ['Délais', 1], ['Service', 1]];
      var four = conf.four || [['A', [4, 3, 5, 2]], ['B', [3, 5, 2, 4]], ['C', [5, 4, 3, 3]]];
      div.className = 'calc';
      div.innerHTML = '<div class="calc-titre">' + (div.dataset.titre || 'Calculatrice : scoring fournisseurs') + '</div>' +
        '<p class="calc-aide">Change les coefficients et les notes (sur ' + (conf.sur || 5) + ') : le total se recalcule.</p>' +
        '<div class="table-wrap"><table class="calc-table scoring"><tr><th>Critère</th><th>Coef.</th>' +
        four.map(function (f) { return '<th>' + f[0] + '</th>'; }).join('') + '</tr>' +
        crit.map(function (c, i) {
          return '<tr><td>' + c[0] + '</td><td><input inputmode="decimal" data-coef="' + i + '" aria-label="Coefficient : ' + c[0] + '" value="' + c[1] + '"></td>' +
            four.map(function (f, j) { return '<td><input inputmode="decimal" data-n="' + i + '-' + j + '" aria-label="Note de ' + f[0] + ' : ' + c[0] + '" value="' + f[1][i] + '"></td>'; }).join('') + '</tr>';
        }).join('') +
        '<tr class="fort"><td>Total pondéré</td><td></td>' + four.map(function (f, j) { return '<td data-t="' + j + '"></td>'; }).join('') + '</tr>' +
        '</table></div><p class="calc-verdict"></p>';
      function maj() {
        var tot = four.map(function (f, j) {
          return crit.reduce(function (s, c, i) {
            return s + (nombre(div.querySelector('[data-coef="' + i + '"]').value) || 0) * (nombre(div.querySelector('[data-n="' + i + '-' + j + '"]').value) || 0);
          }, 0);
        });
        var max = Math.max.apply(null, tot);
        tot.forEach(function (t, j) {
          var c = div.querySelector('[data-t="' + j + '"]');
          c.textContent = fr(t, t % 1 ? 1 : 0);
          c.classList.toggle('gagnant', t === max);
        });
        var g = four.filter(function (f, j) { return tot[j] === max; }).map(function (f) { return f[0]; });
        div.querySelector('.calc-verdict').innerHTML = g.length > 1
          ? 'Égalité entre ' + g.join(' et ') + ' : il faut un critère pour les départager.'
          : 'On retient le fournisseur <b>' + g[0] + '</b> (' + fr(max, max % 1 ? 1 : 0) + ' points).';
      }
      div.addEventListener('input', maj);
      maj();
    }
  };

  // ---------- QCM ----------
  // banque : [énoncé, [bonne, fausse…], explication]. Tire n questions au hasard et mélange les réponses,
  // à chaque affichage et à chaque clic sur « Nouveau QCM ».
  function melanger(t) {
    t = t.slice();
    for (var i = t.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), x = t[i];
      t[i] = t[j]; t[j] = x;
    }
    return t;
  }
  var BRAVO = ['Bonne réponse', 'Exact', 'Bien vu', 'Dans le mille', 'Parfait', 'C’est ça'];
  var RATE = ['Raté.', 'Pas tout à fait.', 'Presque…', 'Non, mais tu vas la retenir.'];
  function auHasard(t) { return t[Math.floor(Math.random() * t.length)]; }

  // banque : [{ id, q: [énoncé, [bonne, fausses…], explication] }] (voir Jeu.questionsDe).
  // cle : identifiant du QCM pour garder le meilleur score (ex. « fiche:repo »).
  function qcm(div, banque, n, cle) {
    var J = typeof Jeu !== 'undefined' ? Jeu : null;
    function tirer() {
      var items = melanger(banque).slice(0, Math.min(n, banque.length));
      var faites = 0, bonnes = 0;
      div.className = 'qcm';
      div.innerHTML =
        '<div class="qcm-tete"><span class="qcm-titre">QCM · ' + items.length + ' questions</span>' +
        '<span class="qcm-score" aria-live="polite"></span>' +
        '<button type="button" class="qcm-nouveau">↻ Nouveau QCM</button></div>' +
        items.map(function (it, i) {
          var q = it.q;
          var reps = melanger(q[1].map(function (r, k) { return { txt: r, ok: k === 0 }; }));
          return '<fieldset class="qcm-q" data-id="' + it.id + '"><legend><span class="num">' + (i + 1) + '.</span> ' + q[0] + '</legend>' +
            '<div class="qcm-reps">' + reps.map(function (r, k) {
              return '<button type="button" data-ok="' + (r.ok ? 1 : 0) + '"><span class="qcm-lettre">' + 'ABCD'[k] + '</span>' + r.txt + '</button>';
            }).join('') + '</div>' +
            '<p class="qcm-expl" hidden>' + (q[2] || '') + '</p></fieldset>';
        }).join('') +
        '<div class="qcm-fin" hidden></div>';

      Array.prototype.forEach.call(div.querySelectorAll('.qcm-q'), function (fs) {
        fs.addEventListener('click', function (e) {
          var b = e.target.closest('button[data-ok]');
          if (!b || fs.classList.contains('repondue')) return;
          fs.classList.add('repondue');
          var juste = b.dataset.ok === '1';
          b.classList.add(juste ? 'bonne' : 'fausse');
          Array.prototype.forEach.call(fs.querySelectorAll('button[data-ok]'), function (x) {
            x.disabled = true;
            if (x.dataset.ok === '1') x.classList.add('bonne');
          });
          var ex = fs.querySelector('.qcm-expl');
          ex.innerHTML = '<b>' + auHasard(juste ? BRAVO : RATE) + '</b> ' + ex.innerHTML;
          ex.hidden = false;
          faites++;
          if (juste) bonnes++;
          var serie = J ? J.reponse(juste, false, fs.dataset.id) : 0;
          div.querySelector('.qcm-score').innerHTML = bonnes + ' / ' + faites + (serie >= 2 ? ' <span class="qcm-serie">' + Icone('flamme') + ' ' + serie + '</span>' : '');
          if (faites === items.length) {
            var fin = div.querySelector('.qcm-fin'), r = bonnes / items.length;
            fin.innerHTML = '<b>' + bonnes + ' / ' + items.length + '</b> · ' +
              (r === 1 ? '★★★ Parfait, tout est su.' : r >= 0.8 ? '★★ Bien joué, presque parfait.' : r >= 0.6 ? '★ C’est en bonne voie, retente pour les étoiles.' : 'Relis la fiche, puis relance un QCM.') +
              ' <button type="button" class="qcm-nouveau">↻ Nouveau QCM</button>';
            fin.hidden = false;
            if (J && cle) J.qcmFini(cle, bonnes, items.length);
          }
        });
      });
    }
    // Un seul écouteur pour les deux boutons « Nouveau QCM » (en haut et dans le bilan, créé après coup).
    div.addEventListener('click', function (e) {
      if (!e.target.closest('.qcm-nouveau')) return;
      tirer();
      div.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    tirer();
  }

  // ---------- Impression (ou « Enregistrer en PDF ») ----------
  // On imprime le HTML d'origine (pas les composants interactifs) dans un bloc à part, mis en page pour le papier.
  function imprimer(titre, sousTitre, html) {
    var d = document.getElementById('impression');
    if (!d) { d = el('div'); d.id = 'impression'; document.body.appendChild(d); }
    d.innerHTML = '<header class="imp-tete"><span>Révisions BTS MCO</span>' + (sousTitre ? '<span>' + sousTitre + '</span>' : '') + '</header><h1>' + titre + '</h1>' + html;
    Array.prototype.forEach.call(d.querySelectorAll('[data-calc], script, button'), function (x) { x.remove(); });
    Array.prototype.forEach.call(d.querySelectorAll('[data-anim]'), function (x) { anim(x, true); }); // schéma fixe, dans son état final
    Array.prototype.forEach.call(d.querySelectorAll('details'), function (x) { x.open = true; });
    // La barre de répartition devient une liste lisible sur papier.
    Array.prototype.forEach.call(d.querySelectorAll('div.barre'), function (b) {
      b.outerHTML = '<ul>' + b.dataset.parts.split(';').map(function (s) {
        var p = s.split('|');
        return '<li><b>' + p[0] + ' : ' + p[1] + ' %</b>' + (p[2] ? ' · ' + p[2] : '') + '</li>';
      }).join('') + '</ul>';
    });
    document.body.classList.add('imprime');
    function fin() { document.body.classList.remove('imprime'); window.removeEventListener('afterprint', fin); }
    window.addEventListener('afterprint', fin);
    window.print();
  }

  // ---------- Schémas animés ----------
  // Chaque schéma est un SVG dont l'état « au repos » est l'état final (lisible à l'impression et sans animation).
  // Les animations ne jouent qu'avec la classe .joue, ajoutée quand le schéma entre à l'écran.
  // Classes d'animation (style.css) : a-trace (trait qui se dessine, pathLength="1"), a-fondu, a-pop, a-monte (barre qui pousse vers le haut),
  // a-large (barre qui s'élargit depuis le centre). Délai : style="--d:1.2s", durée : --t.
  function d(s) { return ' style="--d:' + s + 's"'; }
  function txt(x, y, t, cls, extra) { return '<text x="' + x + '" y="' + y + '" class="' + (cls || '') + '"' + (extra || '') + '>' + t + '</text>'; }
  function pts(l) { return l.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L'); }

  var ANIMS = {
    // Stock en dents de scie : le stock baisse, la commande part au stock d'alerte, la livraison arrive au stock de sécurité.
    stock: {
      legende: 'Le stock baisse avec les ventes. Au <b>stock d’alerte</b>, on commande ; pendant le délai de livraison, on puise dans le stock minimum ; la livraison arrive quand il ne reste que le <b>stock de sécurité</b>.',
      svg: function () {
        var cmd = [[96.8, .64], [186.8, 2.38], [276.8, 4.13]], liv = [[130, 1.01], [220, 2.76]];
        return '<svg viewBox="0 0 340 200" role="img" aria-label="Courbe du stock en dents de scie avec stock d’alerte et stock de sécurité">' +
          '<path class="axe" d="M40 18 V165 H325"/>' + txt(44, 14, 'Stock', 'petit') + txt(325, 182, 'Temps', 'petit', ' text-anchor="end"') +
          '<path class="seuil alerte" d="M40 100 H325"/>' + txt(322, 90, 'Stock d’alerte', 'petit or', ' text-anchor="end"') +
          '<path class="seuil secu" d="M40 135 H325"/>' + txt(322, 150, 'Stock de sécurité', 'petit', ' text-anchor="end"') +
          '<path class="courbe a-trace" pathLength="1" style="--t:4.5s" d="M40 40 L130 135 L130 40 L220 135 L220 40 L310 135"/>' +
          cmd.map(function (c, i) { return '<circle class="point or a-pop" cx="' + c[0] + '" cy="100" r="5"' + d(c[1]) + '/>' + (i === 0 ? txt(c[0] - 4, 88, 'commande', 'petit or a-fondu', ' text-anchor="end"' + d(c[1])) : ''); }).join('') +
          liv.map(function (l, i) { return '<path class="fleche a-fondu" d="M' + l[0] + ' 128 V50 m-5 7 l5 -7 l5 7"' + d(l[1]) + '/>' + (i === 0 ? txt(l[0] + 6, 60, 'livraison', 'petit a-fondu', d(l[1])) : ''); }).join('') +
          '<path class="accolade a-fondu" d="M97 110 V116 H130 V110"' + d(1.1) + '/>' + txt(113, 127, 'délai', 'petit a-fondu', ' text-anchor="middle"' + d(1.1)) +
          '</svg>';
      }
    },
    // Courbe en U du modèle de Wilson (café de l'Épicerie des Halles).
    wilson: {
      legende: 'Café : quand on commande plus souvent, le <b>coût de passation</b> monte et le <b>coût de possession</b> baisse. Le <b>coût total</b> est au plus bas là où les deux se croisent : 10 commandes, 360 €.',
      svg: function () {
        function X(n) { return 40 + (n - 3) / 27 * 280; }
        function Y(c) { return 165 - c / 700 * 145; }
        var pos = [], pas = [], tot = [];
        for (var n = 3; n <= 30.001; n += 0.5) { pos.push([X(n), Y(1800 / n)]); pas.push([X(n), Y(18 * n)]); tot.push([X(n), Y(1800 / n + 18 * n)]); }
        return '<svg viewBox="0 0 340 200" role="img" aria-label="Courbe en U du coût total, minimum à 10 commandes">' +
          '<path class="axe" d="M40 15 V165 H325"/>' + txt(44, 12, 'Coût (€)', 'petit') + txt(325, 194, 'Commandes par an', 'petit', ' text-anchor="end"') +
          [5, 10, 20, 30].map(function (k) { return txt(X(k), 178, k, 'petit', ' text-anchor="middle"'); }).join('') +
          '<path class="courbe douce a-trace" pathLength="1" style="--t:1.3s" d="M' + pts(pos) + '"/>' + txt(X(13), 152, 'possession', 'petit a-fondu', d(1.2)) +
          '<path class="courbe douce2 a-trace" pathLength="1" style="--t:1.3s;--d:1.4s" d="M' + pts(pas) + '"/>' + txt(X(30), Y(540) + 16, 'passation', 'petit or a-fondu', ' text-anchor="end"' + d(2.6)) +
          '<path class="courbe a-trace" pathLength="1" style="--t:1.6s;--d:2.8s" d="M' + pts(tot) + '"/>' + txt(X(22), Y(1800 / 22 + 396) - 10, 'coût total', 'petit fort a-fondu', ' text-anchor="middle"' + d(4.3)) +
          '<path class="seuil a-fondu" d="M' + X(10) + ' ' + Y(360) + ' V165"' + d(4.4) + '/>' +
          '<circle class="point or a-pop" cx="' + X(10) + '" cy="' + Y(360) + '" r="6"' + d(4.4) + '/>' +
          txt(X(10) + 10, Y(360) + 22, 'N = 10 · 360 €', 'petit fort a-fondu', d(4.6)) +
          txt(X(10) + 10, Y(360) + 35, '180 € + 180 €', 'petit a-fondu', d(4.8)) +
          '</svg>';
      }
    },
    // Méthode des 20/80 sur le rayon thés.
    pareto: {
      legende: 'Rayon thés : les références sont classées par CA décroissant. La courbe du <b>cumul</b> atteint <b>80 %</b> dès la 2<sup>e</sup> référence : 20 % de l’assortiment fait 80 % des ventes.',
      svg: function () {
        var data = [['Earl Grey', 45], ['Menthe', 35], ['Darjeeling', 5], ['Rooibos', 4], ['Blanc', 3], ['5 autres', 8]], cum = 0, ligne = [];
        function Y(p) { return 165 - p * 1.4; }
        var barres = data.map(function (b, i) {
          var x = 50 + i * 46, h = b[1] * 1.4;
          cum += b[1]; ligne.push([x + 18, Y(cum)]);
          return '<rect class="barre-svg a-monte' + (i < 2 ? ' fort' : '') + '" x="' + x + '" y="' + (165 - h) + '" width="36" height="' + h + '"' + d(i * .15) + '/>' +
            (h > 30 ? txt(x + 18, 182 - h, b[1] + ' %', 'blanc a-fondu', ' text-anchor="middle"' + d(.4 + i * .15)) : txt(x + 18, 160 - h, b[1] + ' %', 'petit a-fondu', ' text-anchor="middle"' + d(.4 + i * .15))) +
            txt(x + 18, 179, b[0], 'mini', ' text-anchor="middle"');
        }).join('');
        return '<svg viewBox="0 0 340 200" role="img" aria-label="Diagramme de Pareto du rayon thés">' +
          '<path class="axe" d="M40 20 V165 H325"/>' +
          '<path class="seuil alerte a-fondu" d="M40 ' + Y(80) + ' H325"' + d(1.1) + '/>' + txt(325, Y(80) - 5, '80 %', 'petit or a-fondu', ' text-anchor="end"' + d(1.1)) +
          barres +
          '<path class="courbe a-trace" pathLength="1" style="--t:1.4s;--d:1.2s" d="M' + pts(ligne) + '"/>' +
          ligne.map(function (p, i) { return '<circle class="point' + (i === 1 ? ' or' : '') + ' a-pop" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i === 1 ? 5 : 3) + '"' + d(1.3 + i * .22) + '/>'; }).join('') +
          txt(ligne[1][0] + 8, ligne[1][1] + 16, 'cumul 80 %', 'petit fort a-fondu', d(1.8)) +
          '</svg>';
      }
    },
    // Plan d'un magasin : zones chaudes, zones froides et circuit du client.
    zones: {
      legende: 'Le client entre, longe le magasin et finit aux caisses. Les <b>zones chaudes</b> (entrée, caisses, têtes de gondole) sont vues par tous ; les <b>zones froides</b> (fond, angles) doivent être « réchauffées ».',
      svg: function () {
        return '<svg viewBox="0 0 340 215" role="img" aria-label="Plan de magasin avec zones chaudes, zones froides et circuit client">' +
          '<rect class="zone froide a-fondu" x="22" y="22" width="70" height="50" rx="6"' + d(.2) + '/>' + txt(57, 51, 'zone froide', 'mini', ' text-anchor="middle"') +
          '<rect class="zone froide a-fondu" x="248" y="22" width="70" height="50" rx="6"' + d(.3) + '/>' + txt(283, 51, 'zone froide', 'mini', ' text-anchor="middle"') +
          '<rect class="zone chaude a-pulse" x="150" y="150" width="168" height="38" rx="6"' + d(.5) + '/>' +
          '<rect class="mur" x="20" y="20" width="300" height="170" rx="4"/>' +
          '<path class="porte" d="M262 190 H306"/>' + txt(284, 205, 'Entrée', 'petit', ' text-anchor="middle"') +
          [100, 155, 210].map(function (x) { return '<rect class="gondole" x="' + x + '" y="72" width="26" height="58" rx="2"/><rect class="tete a-pop" x="' + (x - 2) + '" y="130" width="30" height="9" rx="2"' + d(.7 + (x - 100) / 300) + '/>'; }).join('') +
          txt(169, 152, 'têtes de gondole', 'mini', ' text-anchor="middle"') +
          '<rect class="caisse" x="170" y="168" width="22" height="12" rx="2"/><rect class="caisse" x="200" y="168" width="22" height="12" rx="2"/>' + txt(196, 165, 'caisses', 'mini', ' text-anchor="middle"') +
          '<path class="circuit a-trace" pathLength="1" style="--t:4s;--d:.9s" d="M284 196 V150 H300 V40 H40 V150 H150 L196 166"/>' +
          '<circle class="client a-client" r="6"/>' +
          '<rect class="leg chaude" x="30" y="198" width="12" height="9" rx="2"/>' + txt(46, 206, 'zone chaude', 'mini') +
          '<rect class="leg froide" x="110" y="198" width="12" height="9" rx="2"/>' + txt(126, 206, 'zone froide', 'mini') +
          '</svg>';
      }
    },
    // Entonnoir : des visiteurs aux acheteurs, puis au panier moyen (Semaine du trail).
    entonnoir: {
      legende: 'Semaine du trail : sur 1 300 visiteurs, 312 achètent (<b>taux de transformation</b> 24 %) et dépensent en moyenne 70 € (<b>panier moyen</b>).',
      svg: function () {
        var w2 = 280 * 312 / 1300;
        return '<svg viewBox="0 0 340 200" role="img" aria-label="Entonnoir des visiteurs aux acheteurs">' +
          '<rect class="barre-svg a-large" x="30" y="20" width="280" height="34" rx="4"/>' + txt(170, 42, '1 300 visiteurs', 'fort', ' text-anchor="middle"') +
          '<path class="entonnoir a-fondu" d="M30 54 L' + (170 - w2 / 2) + ' 92 H' + (170 + w2 / 2) + ' L310 54 Z"' + d(.6) + '/>' +
          '<rect class="barre-svg fort a-large" x="' + (170 - w2 / 2) + '" y="92" width="' + w2 + '" height="34" rx="4"' + d(.9) + '/>' +
          txt(170, 114, '312', 'blanc fort', ' text-anchor="middle"') +
          txt(170 + w2 / 2 + 10, 106, 'acheteurs', 'petit a-fondu', d(1.1)) + txt(170 + w2 / 2 + 10, 120, '312 ÷ 1 300 = 24 %', 'petit or a-fondu', d(1.3)) +
          txt(170, 152, '21 840 € ÷ 312 tickets', 'petit a-fondu', ' text-anchor="middle"' + d(1.7)) +
          txt(170, 176, 'panier moyen : 70 €', 'grand a-pop', ' text-anchor="middle"' + d(2)) +
          '</svg>';
      }
    },
    // Le cycle de vente en 5 étapes, en boucle vers le suivi et la fidélisation.
    cycle: {
      legende: 'Les 5 étapes s’enchaînent dans l’ordre : on n’argumente pas avant d’avoir <b>découvert les besoins</b>. Après la conclusion, le <b>suivi</b> fait revenir le client : le cycle recommence.',
      svg: function () {
        var cx = 170, cy = 110, r = 72, et = [
          ['Prise de contact', 0, -16, 'middle'], ['Découverte|des besoins', 14, -4, 'start'], ['Argumentation|(CAP)', 10, 18, 'start'],
          ['Objections|(REPO)', -10, 18, 'end'], ['Conclusion', -14, 4, 'end']];
        return '<svg viewBox="0 0 340 210" role="img" aria-label="Cycle de vente en 5 étapes">' +
          '<path class="courbe douce a-trace" pathLength="1" style="--t:3.2s" d="M' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 1 1 ' + cx + ' ' + (cy + r) + ' A' + r + ' ' + r + ' 0 1 1 ' + cx + ' ' + (cy - r) + '"/>' +
          [0, 1, 2, 3, 4].map(function (i) { // chevrons de sens, à mi-chemin entre deux étapes
            var a = (-54 + 72 * i) * Math.PI / 180, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a), ux = -Math.sin(a), uy = Math.cos(a), nx = Math.cos(a), ny = Math.sin(a);
            function p(k, m) { return (x + ux * k + nx * m).toFixed(1) + ' ' + (y + uy * k + ny * m).toFixed(1); }
            return '<path class="fleche a-fondu" d="M' + p(-4, 5) + ' L' + p(3, 0) + ' L' + p(-4, -5) + '"' + d(.5 + i * .64) + '/>';
          }).join('') +
          txt(cx, cy - 4, 'Vente conseil', 'fort a-fondu', ' text-anchor="middle"') +
          txt(cx, cy + 12, 'puis suivi', 'petit a-fondu', ' text-anchor="middle"' + d(3.2)) + txt(cx, cy + 24, 'et fidélisation', 'petit a-fondu', ' text-anchor="middle"' + d(3.2)) +
          et.map(function (e, i) {
            var a = (-90 + 72 * i) * Math.PI / 180, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a), l = e[0].split('|'), t = .2 + i * .64;
            return '<circle class="noeud plein a-pop" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="11"' + d(t) + '/>' +
              txt(x.toFixed(1), (y + 4).toFixed(1), i + 1, 'blanc num a-fondu', ' text-anchor="middle"' + d(t)) +
              l.map(function (s, k) { return txt((x + e[1]).toFixed(1), (y + e[2] + k * 12).toFixed(1), s, (k ? 'petit' : 'fort') + ' a-fondu', ' text-anchor="' + e[3] + '"' + d(t + .15)); }).join('');
          }).join('') +
          '</svg>';
      }
    },
    // CAP : de la caractéristique technique à la preuve.
    cap: {
      legende: 'Un argument CAP part d’un <b>fait</b> sur le produit, le traduit en <b>bénéfice pour ce client</b>, puis le <b>prouve</b>. Le client achète l’avantage, pas la fiche technique.',
      svg: function () {
        var b = [['C', 'Caractéristique', 'Cette veste|est en Gore-Tex', 'un fait technique'], ['A', 'Avantage', 'Vous restez au sec|sous la pluie', 'le bénéfice client'], ['P', 'Preuve', 'Regardez : l’eau|glisse dessus', 'la démonstration']];
        return '<svg viewBox="0 0 340 160" role="img" aria-label="Méthode CAP : caractéristique, avantage, preuve">' +
          b.map(function (x, i) {
            var X = 8 + i * 112, t = i * .9;
            return '<rect class="boite a-pop" x="' + X + '" y="34" width="100" height="78" rx="10"' + d(t) + '/>' +
              txt(X + 50, 26, x[1], 'fort a-fondu', ' text-anchor="middle"' + d(t)) +
              txt(X + 50, 62, x[0], 'grand a-fondu', ' text-anchor="middle"' + d(t + .2)) +
              x[2].split('|').map(function (s, k) { return txt(X + 50, 82 + k * 13, s, 'petit a-fondu', ' text-anchor="middle"' + d(t + .35)); }).join('') +
              txt(X + 50, 130, x[3], 'mini a-fondu', ' text-anchor="middle"' + d(t + .35)) +
              (i < 2 ? '<path class="fleche a-fondu" d="M' + (X + 102) + ' 73 H' + (X + 110) + ' m-4 -4 l4 4 l-4 4"' + d(t + .6) + '/>' : '');
          }).join('') +
          txt(170, 154, '« Vous restez au sec », c’est ce que le client retient.', 'petit or a-fondu', ' text-anchor="middle"' + d(2.8)) +
          '</svg>';
      }
    },
    // Du brut au net, et du brut au coût employeur (exemple : 2 000 € brut, 22 % et 42 %).
    salaire: {
      legende: 'Exemple : 2 000 € brut. Le salarié touche <b>1 560 € net</b> (22 % de cotisations salariales retenues sur son salaire) ; le magasin paie <b>2 840 €</b> (42 % de cotisations patronales en plus). Taux indicatifs, les mêmes que la calculatrice.',
      svg: function () {
        var k = 280 / 2840, x0 = 20, brut = 2000 * k, net = 1560 * k;
        function barre(y, w, cls, t, x) { return '<rect class="' + cls + '" x="' + ((x || x0)).toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="24" rx="3"' + d(t) + '/>'; }
        return '<svg viewBox="0 0 340 200" role="img" aria-label="Décomposition du salaire : brut, net et coût employeur">' +
          '<path class="repere a-fondu" d="M' + (x0 + brut).toFixed(1) + ' 22 V182"' + d(.6) + '/>' +
          txt(x0, 22, 'Salaire brut : 2 000 €', 'fort') +
          barre(28, brut, 'barre-svg fort a-droite', 0) +
          txt(x0, 84, 'Salaire net : 1 560 €', 'fort a-fondu', d(.9)) +
          barre(90, net, 'barre-svg fort a-droite', .9) +
          barre(90, brut - net, 'retenue a-fondu', 1.5, x0 + net) +
          txt(x0 + brut + 6, 101, '− 440 €', 'petit or a-fondu', d(1.6)) + txt(x0 + brut + 6, 113, 'cotisations salariales', 'mini a-fondu', d(1.6)) +
          txt(x0, 146, 'Coût pour l’employeur : 2 840 €', 'fort a-fondu', d(2.1)) +
          barre(152, brut, 'barre-svg fort a-droite', 2.1) +
          barre(152, 840 * k, 'barre-svg or a-droite', 2.8, x0 + brut) +
          txt(x0 + brut + 840 * k / 2, 168, '+ 840 €', 'fort sombre a-fondu', ' text-anchor="middle"' + d(3.3)) +
          txt(x0 + 280, 192, 'cotisations patronales', 'mini a-fondu', ' text-anchor="end"' + d(3.3)) +
          '</svg>';
      }
    },
    // Sélection d'un fournisseur : 8 étapes en serpentin.
    selection: {
      legende: 'Les 8 étapes dans l’ordre : on fixe les <b>critères</b> et le <b>cahier des charges</b> avant l’appel d’offres. Le <b>scoring</b> sert à l’étape 4 ; la négociation vient ensuite, avant le choix final.',
      svg: function () {
        var L = ['Critères|de sélection', 'Cahier|des charges', 'Appel|d’offres', 'Examen des offres|(scoring)', 'Négociation', 'Choix du|fournisseur', 'Signature|du contrat', 'Début de|la relation'];
        var P = [[45, 40], [125, 40], [205, 40], [285, 40], [285, 128], [205, 128], [125, 128], [45, 128]];
        return '<svg viewBox="0 0 340 190" role="img" aria-label="Les 8 étapes de la sélection d’un fournisseur">' +
          '<path class="courbe douce a-trace" pathLength="1" style="--t:3.6s" d="M45 40 H285 C330 40 330 128 285 128 H45"/>' +
          P.map(function (p, i) {
            var t = i * .45, fort = i === 3;
            return '<circle class="noeud' + (fort ? ' plein' : '') + ' a-pop" cx="' + p[0] + '" cy="' + p[1] + '" r="12"' + d(t) + '/>' +
              txt(p[0], p[1] + 4, i + 1, (fort ? 'blanc ' : '') + 'num a-fondu', ' text-anchor="middle"' + d(t)) +
              L[i].split('|').map(function (s, k) { return txt(p[0], p[1] + 28 + k * 12, s, (k ? 'petit' : 'fort') + ' a-fondu', ' text-anchor="middle"' + d(t + .15)); }).join('');
          }).join('') +
          '</svg>';
      }
    },
    // CEJM : les 3 piliers de l'économie numérique, posés sur les données.
    piliers: {
      legende: 'L’économie numérique repose sur les <b>données codées en nombres</b>. Trois piliers la portent : <b>technologique</b> (les outils), <b>économique</b> (les acteurs et secteurs) et <b>social</b> (les usages).',
      svg: function () {
        var col = [['Technologique', 'stocker, traiter,', 'transmettre'], ['Économique', 'GAFAM,', 'pure players'], ['Social', 'nouveaux usages,', 'réseaux sociaux']];
        return '<svg viewBox="0 0 340 210" role="img" aria-label="Les trois piliers de l’économie numérique">' +
          '<rect class="barre-svg fort a-large" x="16" y="172" width="308" height="26" rx="4"/>' + txt(170, 189, 'Données numériques · big data', 'blanc', ' text-anchor="middle"') +
          col.map(function (c, i) {
            var x = 26 + i * 103, t = .4 + i * .3;
            return '<rect class="barre-svg a-monte" x="' + x + '" y="72" width="82" height="100" rx="3"' + d(t) + '/>' +
              txt(x + 41, 108, c[0], 'fort a-fondu', ' text-anchor="middle"' + d(t + .4)) +
              txt(x + 41, 130, c[1], 'mini a-fondu', ' text-anchor="middle"' + d(t + .5)) + txt(x + 41, 142, c[2], 'mini a-fondu', ' text-anchor="middle"' + d(t + .5));
          }).join('') +
          '<path class="barre-svg fort a-fondu" d="M14 68 L170 14 L326 68 Z"' + d(1.5) + '/>' +
          txt(170, 56, 'Économie numérique', 'blanc a-fondu', ' text-anchor="middle"' + d(1.7)) +
          '</svg>';
      }
    },
    // CEJM : une plateforme multiface (YouTube, 3 faces).
    faces: {
      legende: 'YouTube a <b>3 faces</b> : ceux qui regardent, ceux qui publient et les annonceurs. La plateforme gagne à attirer <b>chaque</b> face, car chacune attire les autres.',
      svg: function () {
        var F = [[8, 14, 'Spectateurs', 'cherchent du contenu', 'vues'], [222, 14, 'Créateurs', 'publient des vidéos', 'vidéos'], [115, 168, 'Annonceurs', 'paient la publicité', '€ pub']];
        return '<svg viewBox="0 0 340 214" role="img" aria-label="Plateforme multiface : YouTube et ses trois faces">' +
          F.map(function (f, i) {
            var bx = f[0] + 55, by = f[1] + 20, t = .5 + i * .5;
            return '<path class="courbe a-trace" pathLength="1" style="--t:.5s;--d:' + t + 's" d="M170 100 L' + bx + ' ' + by + '"/>' +
              txt((170 + bx) / 2 + (i === 2 ? 8 : 0), (100 + by) / 2 - (i === 2 ? 0 : 4), f[4], 'petit or a-fondu', (i === 2 ? '' : ' text-anchor="middle"') + d(t + .4));
          }).join('') +
          '<circle class="noeud plein a-pop" cx="170" cy="100" r="34"/>' + txt(170, 97, 'YouTube', 'blanc', ' text-anchor="middle"') + txt(170, 111, 'plateforme', 'blanc mini', ' text-anchor="middle"') +
          F.map(function (f, i) {
            var t = .8 + i * .5;
            return '<rect class="boite a-pop" x="' + f[0] + '" y="' + f[1] + '" width="110" height="40" rx="8"' + d(t) + '/>' +
              txt(f[0] + 55, f[1] + 17, f[2], 'fort a-fondu', ' text-anchor="middle"' + d(t)) + txt(f[0] + 55, f[1] + 31, f[3], 'mini a-fondu', ' text-anchor="middle"' + d(t));
          }).join('') +
          '</svg>';
      }
    },
    // CEJM : l'effet de réseau, les connexions possibles explosent avec le nombre d'utilisateurs.
    reseau: {
      legende: 'Avec <b>n</b> utilisateurs, il y a n × (n − 1) ÷ 2 mises en relation possibles : 2 utilisateurs, 1 lien ; 8 utilisateurs, <b>28 liens</b>. Chaque nouveau venu rend le service plus utile à tous : c’est l’<b>effet de réseau</b>.',
      svg: function () {
        var G = [[42, 2, 0], [122, 3, 16], [208, 5, 24], [294, 8, 30]], out = '';
        G.forEach(function (g, k) {
          var cx = g[0], cy = 82, n = g[1], r = g[2] || 14, P = [], t = .3 + k * .9, liens = '';
          for (var i = 0; i < n; i++) { var a = (-90 + 360 / n * i) * Math.PI / 180; P.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
          for (var i2 = 0; i2 < n; i2++) for (var j = i2 + 1; j < n; j++) liens += 'M' + P[i2][0].toFixed(1) + ' ' + P[i2][1].toFixed(1) + ' L' + P[j][0].toFixed(1) + ' ' + P[j][1].toFixed(1) + ' ';
          out += '<path class="courbe douce a-fondu" style="stroke-width:1.2;--d:' + (t + .3).toFixed(1) + 's" d="' + liens + '"/>' +
            P.map(function (p) { return '<circle class="point a-pop" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="5"' + d(t) + '/>'; }).join('') +
            txt(cx, 136, n + ' utilisateurs', 'petit a-fondu', ' text-anchor="middle"' + d(t)) +
            txt(cx, 154, n * (n - 1) / 2 + ' lien' + (n > 2 ? 's' : ''), 'fort a-fondu', ' text-anchor="middle"' + d(t + .3));
        });
        return '<svg viewBox="0 0 340 196" role="img" aria-label="Effet de réseau : le nombre de liens possibles grandit plus vite que le nombre d’utilisateurs">' + out +
          '<path class="fleche a-fondu" d="M20 176 H320 m-7 -5 l7 5 l-7 5"' + d(3.4) + '/>' + txt(170, 192, 'plus d’utilisateurs = plus de valeur pour chacun', 'petit or a-fondu', ' text-anchor="middle"' + d(3.5)) +
          '</svg>';
      }
    },
    // CEJM : le cercle qui renforce la plateforme dominante.
    monopole: {
      legende: 'Le cercle se renforce tout seul : plus d’utilisateurs attirent plus d’offres, le service s’améliore, le coût moyen baisse… et encore plus d’utilisateurs arrivent. Au bout : un <b>monopole numérique</b>.',
      svg: function () {
        var cx = 170, cy = 112, rx = 104, ry = 86, B = [['Plus', 'd’utilisateurs', 0, -1], ['Plus d’offres', 'et de données', 1, 0], ['Un meilleur', 'service', 0, 1], ['Un coût moyen', 'plus bas', -1, 0]];
        return '<svg viewBox="0 0 340 226" role="img" aria-label="Cercle des effets de réseau et des rendements croissants">' +
          '<path class="courbe douce a-trace" pathLength="1" style="--t:2.8s" d="M' + cx + ' ' + (cy - ry) + ' A' + rx + ' ' + ry + ' 0 1 1 ' + cx + ' ' + (cy + ry) + ' A' + rx + ' ' + ry + ' 0 1 1 ' + cx + ' ' + (cy - ry) + '"/>' +
          [0, 1, 2, 3].map(function (i) {
            var a = (-45 + 90 * i) * Math.PI / 180, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a), ux = -rx * Math.sin(a), uy = ry * Math.cos(a), L = Math.hypot(ux, uy); ux /= L; uy /= L;
            var nx = uy, ny = -ux;
            function p(k, m) { return (x + ux * k + nx * m).toFixed(1) + ' ' + (y + uy * k + ny * m).toFixed(1); }
            return '<path class="fleche a-fondu" d="M' + p(-4, 5) + ' L' + p(3, 0) + ' L' + p(-4, -5) + '"' + d(.6 + i * .7) + '/>';
          }).join('') +
          B.map(function (b, i) {
            var x = cx + rx * b[2], y = cy + ry * b[3], t = .1 + i * .7;
            return '<rect class="boite a-pop" x="' + (x - 56) + '" y="' + (y - 19) + '" width="112" height="38" rx="8"' + d(t) + '/>' +
              txt(x, y - 3, b[0], 'fort a-fondu', ' text-anchor="middle"' + d(t)) + txt(x, y + 11, b[1], 'petit a-fondu', ' text-anchor="middle"' + d(t));
          }).join('') +
          txt(cx, cy - 2, 'Position', 'grand a-fondu', ' text-anchor="middle"' + d(3)) + txt(cx, cy + 16, 'dominante', 'grand a-fondu', ' text-anchor="middle"' + d(3)) +
          '</svg>';
      }
    }
  };

  // Joue un schéma quand il devient visible (une fois), ou tout de suite si l'observateur n'existe pas.
  var vu = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(function (entrees) {
    entrees.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.remove('anim-attente');
      e.target.classList.add('joue');
      vu.unobserve(e.target);
    });
  }, { threshold: 0.35 }) : null;

  function anim(div, statique) {
    var a = ANIMS[div.dataset.anim];
    if (!a) return;
    div.className = 'anim';
    div.innerHTML = a.svg() + '<p class="anim-legende">' + a.legende + '</p>' +
      (statique ? '' : '<button type="button" class="anim-rejouer">↻ Rejouer</button>');
    if (statique) return;
    div.querySelector('.anim-rejouer').addEventListener('click', function () {
      div.classList.remove('joue');
      void div.offsetWidth;
      div.classList.add('joue');
    });
    if (vu) { div.classList.add('anim-attente', 'joue'); vu.observe(div); } else div.classList.add('joue');
  }

  // ---------- Petites scènes animées des en-têtes de matière ----------
  var SCENES = {
    drcv: '<rect class="sc-bulle" x="6" y="12" width="58" height="30" rx="10"/><path class="sc-bulle" d="M18 41 l-4 10 l12 -9z"/>' +
      '<circle class="sc-point s1" cx="23" cy="27" r="3.5"/><circle class="sc-point s2" cx="35" cy="27" r="3.5"/><circle class="sc-point s3" cx="47" cy="27" r="3.5"/>' +
      '<rect class="sc-bulle2 sc-pop" x="60" y="40" width="54" height="30" rx="10"/><path class="sc-bulle2 sc-pop" d="M100 69 l6 9 l-14 -8z"/><path class="sc-coche sc-pop" d="M76 55 l6 6 l12 -12"/>',
    adoc: '<path class="sc-trait" d="M10 70 H110 M10 44 H110"/>' +
      '<rect class="sc-produit sc-tombe t1" x="18" y="50" width="16" height="20" rx="2"/><rect class="sc-produit2 sc-tombe t2" x="40" y="54" width="14" height="16" rx="2"/><rect class="sc-produit sc-tombe t3" x="60" y="48" width="16" height="22" rx="2"/>' +
      '<rect class="sc-produit2 sc-tombe t2" x="24" y="26" width="14" height="18" rx="2"/><rect class="sc-produit sc-tombe t3" x="46" y="30" width="20" height="14" rx="2"/>' +
      '<g class="sc-etiquette"><path class="sc-fil" d="M95 8 V20"/><path class="sc-tag" d="M84 20 H106 V40 L95 48 L84 40 Z"/><text x="95" y="35" text-anchor="middle">%</text></g>',
    management: '<rect class="sc-barre b1" x="14" y="44" width="16" height="26" rx="2"/><rect class="sc-barre b2" x="52" y="30" width="16" height="40" rx="2"/><rect class="sc-barre b3" x="90" y="16" width="16" height="54" rx="2"/>' +
      '<circle class="sc-tete" cx="22" cy="34" r="6"/><circle class="sc-tete" cx="60" cy="20" r="6"/><circle class="sc-tete" cx="98" cy="6" r="6"/>' +
      '<path class="sc-etoile sc-pop" d="M60 0 l2 4 4 .5 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -.5z" transform="translate(-2 -2)"/>',
    gestion: '<rect class="sc-produit sc-tombe t1" x="12" y="52" width="22" height="18" rx="2"/><rect class="sc-produit2 sc-tombe t2" x="36" y="52" width="22" height="18" rx="2"/><rect class="sc-produit sc-tombe t3" x="24" y="34" width="22" height="18" rx="2"/>' +
      '<path class="sc-courbe" pathLength="1" d="M66 62 L80 50 L92 56 L110 26"/><circle class="sc-fin" cx="110" cy="26" r="4"/>',
    anglais: '<rect class="sc-bulle" x="6" y="8" width="70" height="30" rx="10"/><text class="sc-mot haut m1" x="41" y="28" text-anchor="middle">Hello</text><text class="sc-mot haut m2" x="41" y="28" text-anchor="middle">Bonjour</text>' +
      '<rect class="sc-bulle2" x="44" y="44" width="70" height="28" rx="10"/><text class="sc-mot bas m1" x="79" y="63" text-anchor="middle">Deal?</text><text class="sc-mot bas m2" x="79" y="63" text-anchor="middle">Marché ?</text>',
    cultureg: '<rect class="sc-bulle" x="6" y="8" width="70" height="30" rx="10"/><text class="sc-mot haut m1" x="41" y="28" text-anchor="middle">VRAI</text><text class="sc-mot haut m2" x="41" y="28" text-anchor="middle">FAUX ?</text>' +
      '<rect class="sc-bulle2" x="44" y="44" width="70" height="28" rx="10"/><text class="sc-mot bas m1" x="79" y="63" text-anchor="middle">Truman</text><text class="sc-mot bas m2" x="79" y="63" text-anchor="middle">Show</text>',
    cejm: '<path class="sc-courbe" pathLength="1" d="M48 26 L16 14 M72 26 L104 14 M48 52 L16 66 M72 52 L104 66"/>' +
      '<rect class="sc-bulle2" x="46" y="8" width="28" height="62" rx="6"/><rect class="sc-bulle" x="50" y="15" width="20" height="44" rx="2"/>' +
      '<circle class="sc-tete sc-pop" cx="14" cy="13" r="6"/><circle class="sc-etoile sc-pop" cx="106" cy="13" r="6"/><circle class="sc-etoile sc-pop" cx="14" cy="67" r="6"/><circle class="sc-tete sc-pop" cx="106" cy="67" r="6"/>'
  };
  function scene(id) {
    return SCENES[id] ? '<svg class="scene" viewBox="0 0 120 80" aria-hidden="true" focusable="false">' + SCENES[id] + '</svg>' : '';
  }

  function activer(root) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-anim]'), function (x) { anim(x); });
    Array.prototype.forEach.call(root.querySelectorAll('ol.etapes'), etapes);
    Array.prototype.forEach.call(root.querySelectorAll('ol.pyramide'), pyramide);
    Array.prototype.forEach.call(root.querySelectorAll('div.cartes'), cartes);
    Array.prototype.forEach.call(root.querySelectorAll('div.barre'), barre);
    Array.prototype.forEach.call(root.querySelectorAll('[data-calc]'), function (d) {
      if (CALCS[d.dataset.calc]) CALCS[d.dataset.calc](d);
    });
  }

  // ---------- Carte mentale d'une matière ----------
  // Construite à partir des fiches (titre, « l'essentiel », titres h2) : elle suit le contenu sans rien saisir à la main.
  function couper(t, max) {
    var mots = t.split(' '), l = [], c = '';
    mots.forEach(function (w) { if (c && (c + ' ' + w).length > max) { l.push(c); c = w; } else c = c ? c + ' ' + w : w; });
    if (c) l.push(c);
    if (l.length > 3) { l = l.slice(0, 3); l[2] = (l[2].length > max - 2 ? l[2].replace(/\s*\S*$/, '') : l[2]) + '…'; }
    return l;
  }
  function court(f) { return f.titre.split(' : ')[0].replace(/\s*\(.*\)$/, ''); }
  function esc2(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function carte(m, fiches) {
    var W = 360, H = 285, cx = 180, cy = 145, n = fiches.length, R = n > 6 ? 125 : 118;
    var noeuds = fiches.map(function (f, i) {
      var a = (-90 + 360 / n * i) * Math.PI / 180;
      return { f: f, x: cx + R * 1.05 * Math.cos(a), y: cy + R * .86 * Math.sin(a), l: couper(court(f), 18) };
    });
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="Carte mentale : ' + esc2(m.nom) + '">' +
      noeuds.map(function (p, i) {
        var mx = (cx + p.x) / 2 + (p.y - cy) * .12, my = (cy + p.y) / 2 - (p.x - cx) * .12;
        return '<path class="courbe a-trace" pathLength="1" style="--t:.6s;--d:' + (.2 + i * .18).toFixed(2) + 's" d="M' + cx + ' ' + cy + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + '"/>';
      }).join('') +
      '<g class="carte-centre a-pop"><rect x="' + (cx - 58) + '" y="' + (cy - 22) + '" width="116" height="44" rx="22"/>' +
        txt(cx, cy - 2, esc2(m.code), 'mini', ' text-anchor="middle"') + txt(cx, cy + 12, esc2(m.nom.length > 20 ? m.nom.split(' ')[0] : m.nom), 'fort', ' text-anchor="middle"') + '</g>' +
      noeuds.map(function (p, i) {
        var h = 14 + p.l.length * 12, t = (.5 + i * .18).toFixed(2);
        return '<g class="carte-noeud a-pop" tabindex="0" role="button" data-i="' + i + '" aria-label="' + esc2(p.f.titre) + '"' + ' style="--d:' + t + 's">' +
          '<rect x="' + (p.x - 56).toFixed(1) + '" y="' + (p.y - h / 2).toFixed(1) + '" width="112" height="' + h + '" rx="10"/>' +
          p.l.map(function (s, k) { return txt(p.x.toFixed(1), (p.y - h / 2 + 18 + k * 12).toFixed(1), esc2(s), 'carte-txt', ' text-anchor="middle"'); }).join('') + '</g>';
      }).join('') + '</svg>';
    return '<div class="anim carte-mentale" style="--c:' + m.couleur + '">' + svg +
      '<p class="anim-legende">Touche une fiche pour voir son essentiel et ses grandes parties.</p></div><div class="carte-detail" aria-live="polite"></div>';
  }
  function activerCarte(root, fiches) {
    var bloc = root.querySelector('.carte-mentale'), detail = root.querySelector('.carte-detail');
    if (!bloc) return;
    function choisir(i) {
      var f = fiches[i], ess = (R.essentiel || {})[f.id] || [], d = document.createElement('div');
      d.innerHTML = f.contenu;
      var parties = Array.prototype.map.call(d.querySelectorAll('h2'), function (h) { return h.textContent.trim(); }).filter(function (t) { return !/^Pour aller plus loin/.test(t); });
      Array.prototype.forEach.call(bloc.querySelectorAll('.carte-noeud'), function (g) { g.classList.toggle('actif', +g.dataset.i === i); g.setAttribute('aria-pressed', +g.dataset.i === i); });
      detail.innerHTML = '<h2><a href="#/' + f.matiere + '/' + f.id + '">' + esc2(f.titre) + ' ›</a></h2>' +
        (ess.length ? '<ul class="carte-ess">' + ess.map(function (e) { return '<li>' + esc2(e) + '</li>'; }).join('') + '</ul>' : '<p>' + esc2(f.resume || '') + '</p>') +
        (parties.length ? '<p class="carte-parties">' + parties.map(function (p) { return '<span>' + esc2(p) + '</span>'; }).join('') + '</p>' : '');
    }
    bloc.addEventListener('click', function (e) { var g = e.target.closest('.carte-noeud'); if (g) choisir(+g.dataset.i); });
    bloc.addEventListener('keydown', function (e) {
      var g = e.target.closest('.carte-noeud'); if (!g || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault(); choisir(+g.dataset.i);
    });
    choisir(0);
    if (vu) { bloc.classList.add('anim-attente', 'joue'); vu.observe(bloc); } else bloc.classList.add('joue');
  }

  return { activer: activer, qcm: qcm, imprimer: imprimer, scene: scene, carte: carte, activerCarte: activerCarte };
})();
;

// ===== app.js =====
(function () {
  'use strict';

  var app = document.getElementById('app');

  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function matiere(id) { return R.matieres.filter(function (m) { return m.id === id; })[0]; }
  function fichesDe(id) { return R.fiches.filter(function (f) { return f.matiere === id; }); }
  function visuelsDe(id) { return R.visuels.filter(function (v) { return v.matiere === id; }); }
  function dateFr(d) {
    if (!d) return '';
    var p = d.split('-');
    return p[2] + '/' + p[1] + '/' + p[0];
  }
  function pluriel(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }

  // Texte brut d'une fiche, lisible (listes, tableaux) : sert à la recherche et à la question posée à Claude.
  function enTexte(html) {
    var d = document.createElement('div');
    d.innerHTML = html;
    var out = '';
    (function parcourir(n) {
      if (n.nodeType === 3) { out += n.nodeValue.replace(/\s+/g, ' '); return; }
      if (n.nodeType !== 1) return;
      var t = n.tagName;
      if (t === 'H2' || t === 'H3') out += '\n\n## ';
      else if (t === 'LI') out += '\n- ';
      else if (t === 'TR') out += '\n';
      else if (t === 'TD' || t === 'TH') out += ' | ';
      else if (t === 'BR') out += '\n';
      else if (/^(P|DIV|TABLE|UL|OL)$/.test(t)) out += '\n';
      Array.prototype.forEach.call(n.childNodes, parcourir);
      if (n.className === 'cartes' || (n.parentNode && n.parentNode.className === 'cartes')) out += '\n';
    })(d);
    return out.replace(/[ \t]+\n/g, '\n').replace(/\n[ \t]+/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  }
  var texteCache = {};
  function texteFiche(f) { return texteCache[f.id] || (texteCache[f.id] = enTexte(f.contenu)); }

  // ---------- Pages ----------

  // Icônes dessinées des matières (traits, couleur de la matière) : dans icones.js.
  function icone(id) { return Icone(id, 'carte-ico'); }

  function accueil() {
    document.title = 'Révisions BTS MCO';
    var cartes = R.matieres.slice().sort(function (a, b) { return parseInt(a.code.slice(1), 10) - parseInt(b.code.slice(1), 10); }).map(function (m) {
      var nf = fichesDe(m.id).length, nv = visuelsDe(m.id).length;
      return '<a class="carte-matiere" href="#/' + m.id + '" style="--c:' + m.couleur + '">' +
        icone(m.id) +
        '<span class="code">' + esc(m.code) + '</span>' +
        '<span class="nom">' + esc(m.nom) + '</span>' +
        '<span class="long">' + esc(m.long) + '</span>' +
        '<span class="compte">' + pluriel(nf, 'fiche') + (nv ? ' · ' + pluriel(nv, 'visuel') : '') + '</span>' +
        Jeu.progression(fichesDe(m.id)) +
        '</a>';
    }).join('');

    function lien(href, ico, titre, txt, cls) {
      return '<a class="' + (cls || 'lien-profil') + '" href="' + href + '"><span class="ico">' + Icone(ico) + '</span><span><b>' + titre + '</b><span>' + txt + '</span></span></a>';
    }
    // Accueil simplifié : chercher, ouvrir une matière, puis la journée, puis les outils rangés en trois groupes.
    app.innerHTML =
      '<div class="recherche"><input id="q" type="search" placeholder="Chercher une notion, un cas, une formule" aria-label="Chercher dans les fiches, les cas et les formules" autocomplete="off"></div>' +
      '<div id="resultats"></div>' +
      '<h2 class="titre-section">Mes matières</h2>' +
      '<div class="grille-matieres">' + cartes + '</div>' +
      '<h2 class="titre-section">Aujourd’hui</h2>' +
      Jeu.hero() +
      '<h2 class="titre-section">Préparer l’examen</h2>' +
      '<div class="raccourcis">' +
        lien('#/pret', 'cible', 'Suis-je prêt ?', 'Épreuve par épreuve : jours restants, points faibles') +
        lien('#/planning', 'calendrier', 'Mon planning', 'Dates d’examen et programme du jour') +
        lien('#/cas', 'dossier', 'Sujets et études de cas', 'Sujets corrigés avec barème, annales') +
        lien('#/oral', 'micro', 'Simulateur d’oral', 'E5 et E6 avec Claude, ou oral blanc chronométré') +
        lien('#/methodo', 'boussole', 'Méthodologie', 'Écrits, oraux, calculs, pièges, jour J') +
      '</div>' +
      '<h2 class="titre-section">Réviser autrement</h2>' +
      '<div class="raccourcis">' +
        lien('#/express', 'chrono', 'L’essentiel en 1 minute', 'Les 3 points clés de chaque fiche') +
        lien('#/ecoute', 'casque', 'Écouter les fiches', 'Voix naturelle, pour le bus ou en marchant') +
        lien('#/calculs', 'calculatrice', 'Calculs à l’infini', 'Marge, Wilson, cadencier, paie… corrigés') +
        lien('#/lexique', 'bibliotheque', 'Lexique', 'Toutes les notions de A à Z') +
        (R.formules ? lien('#/formules', 'calculatrice', 'Formules à retenir', 'Tous les calculs d’examen sur une page') : '') +
        lien('#/carnet', 'carnet', 'Mon carnet', 'Mes favoris et mes notes') +
      '</div>' +
      '<h2 class="titre-section">Jouer</h2>' +
      '<div class="raccourcis">' +
        lien('#/defi', 'eclair', 'Défi éclair', '10 questions chrono, à envoyer à un ami', 'lien-defi') +
        lien('#/duel', 'epees', 'Duel', 'À deux sur le même téléphone') +
        lien('#/profil', 'medaille', 'Mon profil', 'Niveau, badges et records') +
      '</div>' +
      '<p class="astuce">Cartes mémo, ordre, textes à trous, memory, chasse à l’erreur, boss et examen blanc : onglet <b>S’entraîner</b> de chaque matière.</p>' +
      '<div id="installer"></div>';
    afficherInstallation($('#installer'));
    if (typeof Jeux !== 'undefined') Jeux.magasin($('#hero-magasin'), true);
    Carnet.decorerAccueil(app); // compte à rebours et favoris
    Bonus.decorerAccueil(app); // défi de la semaine

    var q = $('#q');
    q.addEventListener('input', function () { chercher(q.value.trim()); });
  }

  // Recherche sans tenir compte des majuscules ni des accents (« elasticite » trouve « élasticité »).
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' '); }
  var indexRecherche = null;
  function index() {
    if (indexRecherche) return indexRecherche;
    indexRecherche = {
      cas: (R.cas || []).map(function (c) {
        return { c: c, t: norm(c.titre + ' ' + c.resume + ' ' + enTexte(c.contexte + (c.annexes || '') + c.questions.map(function (x) { return '<p>' + x.q + '</p>' + x.corrige; }).join(''))) };
      }),
      lexique: typeof Carnet !== 'undefined' ? Carnet.entreesLexique().map(function (x) { return { x: x, t: norm(x.terme + ' ' + x.def) }; }) : [],
      formules: R.formules ? norm(enTexte(R.formules)) : ''
    };
    return indexRecherche;
  }

  function chercher(brut) {
    var out = $('#resultats'), q = norm(brut);
    if (q.length < 2) { out.innerHTML = ''; return; }
    var ix = index();
    var fiches = R.fiches.filter(function (f) { return norm(f.titre + ' ' + (f.resume || '') + ' ' + texteFiche(f)).indexOf(q) >= 0; });
    var cas = ix.cas.filter(function (x) { return x.t.indexOf(q) >= 0; });
    var lex = ix.lexique.filter(function (x) { return x.t.indexOf(q) >= 0; }).slice(0, 6);
    var formules = ix.formules.indexOf(q) >= 0;
    var html = '';
    if (fiches.length) html += '<h3 class="res-titre">Fiches</h3><div class="liste-fiches">' + fiches.map(carteFiche).join('') + '</div>';
    if (lex.length) html += '<h3 class="res-titre">Lexique</h3><div class="res-lexique">' + lex.map(function (x) {
      var e = x.x;
      return '<a class="lex-entree" href="' + (e.f ? '#/' + e.f.matiere + '/' + e.f.id : '#/lexique') + '"><b>' + esc(e.terme) + '</b><span>' + esc(e.def) + '</span></a>';
    }).join('') + '</div>';
    if (cas.length) html += '<h3 class="res-titre">Études de cas</h3><div class="liste-fiches">' + cas.map(function (x) {
      var m = matiere(x.c.matiere);
      return '<a class="carte-fiche" href="#/cas/' + x.c.id + '" style="--c:' + m.couleur + '"><span class="tag">' + Icone('dossier') + ' ' + esc(m.nom) + '</span><span class="titre">' + esc(x.c.titre) + '</span><span class="resume">' + esc(x.c.resume) + '</span></a>';
    }).join('') + '</div>';
    if (formules) html += '<h3 class="res-titre">Formules</h3><a class="lien-formules" href="#/formules"><b>Formules à retenir</b><span>« ' + esc(brut) + ' » apparaît dans les calculs d’examen ›</span></a>';
    out.innerHTML = html || '<p class="vide">Rien ne contient « ' + esc(brut) + ' » (fiches, lexique, études de cas, formules).</p>';
  }

  function carteFiche(f) {
    var m = matiere(f.matiere);
    return '<a class="carte-fiche" href="#/' + f.matiere + '/' + f.id + '" style="--c:' + m.couleur + '">' +
      '<span class="tag">' + esc(m.nom) + '</span>' +
      '<span class="titre">' + esc(f.titre) + '</span>' +
      (f.resume ? '<span class="resume">' + esc(f.resume) + '</span>' : '') +
      '<span class="carte-jeu">' + Jeu.etoiles(f.id) + '</span>' +
      '</a>';
  }

  function pageMatiere(m, onglet) {
    document.title = m.nom + ' · Révisions BTS MCO';
    var fiches = fichesDe(m.id), visuels = visuelsDe(m.id);

    var corps;
    // Une matière qui a des contenus de 1re année : deux parties, « Année 2 » (cette année) puis « Année 1 ».
    function parAnnee(liste, rendu) {
      var a1 = liste.filter(function (x) { return x.annee === 1; }), a2 = liste.filter(function (x) { return x.annee !== 1; });
      if (!a1.length) return rendu(liste);
      return (a2.length ? '<h2 class="annee-titre"><b>Année 2</b><span>cette année</span></h2>' + rendu(a2) : '') +
        '<h2 class="annee-titre"><b>Année 1</b><span>l’an dernier</span></h2>' + rendu(a1);
    }
    if (onglet === 'visuels') {
      // Regroupés par document d'origine, dans l'ordre d'ajout.
      corps = visuels.length
        ? parAnnee(visuels, function (items) {
            var groupes = [];
            items.forEach(function (v) {
              var g = groupes.filter(function (x) { return x.nom === (v.groupe || ''); })[0];
              if (!g) groupes.push(g = { nom: v.groupe || '', pdf: v.pdf, items: [] });
              g.items.push(v);
            });
            return groupes.map(function (g) {
              return (g.nom ? '<div class="groupe-visuels"><h2>' + esc(g.nom) + '</h2>' +
                  liensPdf(g.pdf) + '</div>' : '') +
                lecteur(g.items);
            }).join('');
          })
        : '<p class="vide">Pas encore de visuel pour cette matière.</p>';
      // QCM de fin : questions de toutes les fiches de la matière, mélangées.
      if (Jeu.questionsMatiere(m.id).length) corps += '<div id="qcm"></div>';
    } else if (onglet === 'entrainement') {
      corps = Activites.hub(m);
    } else if (onglet === 'carte') {
      corps = fiches.length ? Composants.carte(m, fiches) : '<p class="vide">Pas encore de fiche pour cette matière.</p>';
    } else {
      // Affichage au choix : liste (titre + résumé) ou carrés en grille pour en voir plus d'un coup.
      var vue = 'liste';
      try { vue = localStorage.getItem('vueFiches') || 'liste'; } catch (e) {}
      corps = fiches.length
        ? '<div class="choix-vue" role="group" aria-label="Affichage des fiches">' +
            '<button type="button" data-vue="liste"' + (vue === 'liste' ? ' class="actif" aria-pressed="true"' : ' aria-pressed="false"') + '>☰ Liste</button>' +
            '<button type="button" data-vue="carres"' + (vue === 'carres' ? ' class="actif" aria-pressed="true"' : ' aria-pressed="false"') + '>▦ Carrés</button>' +
          '</div>' +
          parAnnee(fiches, function (l) {
            function bloc(x) { return '<div class="liste-fiches' + (vue === 'carres' ? ' carres' : '') + '">' + x.map(carteFiche).join('') + '</div>'; }
            // Fiches classées par sous-matière (CEJM : économie, droit, management), si elles en ont une.
            if (!l.some(function (f) { return f.sous; })) return bloc(l);
            var ordre = ['Économie', 'Droit', 'Management'];
            var noms = l.map(function (f) { return f.sous || 'Autres'; }).filter(function (n, i, a) { return a.indexOf(n) === i; });
            noms.sort(function (a, b) { var ia = ordre.indexOf(a), ib = ordre.indexOf(b); return (ia < 0 ? 9 : ia) - (ib < 0 ? 9 : ib); });
            return noms.map(function (n) {
              return '<h3 class="sous-titre">' + esc(n) + '</h3>' + bloc(l.filter(function (f) { return (f.sous || 'Autres') === n; }));
            }).join('');
          })
        : '<p class="vide">Pas encore de fiche pour cette matière.</p>';
    }

    app.innerHTML =
      '<nav class="fil"><a href="#/">Matières</a> › ' + esc(m.nom) + '</nav>' +
      '<header class="entete-matiere" style="--c:' + m.couleur + '"><div>' +
        '<span class="code">' + esc(m.code) + '</span>' +
        '<h1>' + esc(m.nom) + '</h1><p>' + esc(m.long) + '</p>' +
      '</div>' + Composants.scene(m.id) + '</header>' +
      '<div class="onglets" style="--c:' + m.couleur + '">' +
        '<a href="#/' + m.id + '"' + (onglet === 'fiches' ? ' class="actif"' : '') + '>Fiches (' + fiches.length + ')</a>' +
        '<a href="#/' + m.id + '/visuels"' + (onglet === 'visuels' ? ' class="actif"' : '') + '>Visuels (' + visuels.length + ')</a>' +
        '<a href="#/' + m.id + '/carte"' + (onglet === 'carte' ? ' class="actif"' : '') + '>Carte<span class="o-long"> mentale</span></a>' +
        '<a href="#/' + m.id + '/entrainement"' + (onglet === 'entrainement' ? ' class="actif"' : '') + '>S’entraîner</a>' +
      '</div>' + corps;
    activerLecteurs();
    var ong = $('.onglets'), oa = ong && ong.querySelector('a.actif');
    if (oa && ong.scrollWidth > ong.clientWidth) ong.scrollLeft = oa.offsetLeft - ong.offsetLeft - 16;
    if (onglet === 'carte') Composants.activerCarte(app, fiches);
    Array.prototype.forEach.call(app.querySelectorAll('.choix-vue button'), function (b) {
      b.addEventListener('click', function () {
        var v = b.dataset.vue;
        try { localStorage.setItem('vueFiches', v); } catch (e) {}
        Array.prototype.forEach.call(app.querySelectorAll('.choix-vue button'), function (x) {
          x.classList.toggle('actif', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
        Array.prototype.forEach.call(app.querySelectorAll('.liste-fiches'), function (l) { l.classList.toggle('carres', v === 'carres'); });
      });
    });
    if ($('#qcm')) Composants.qcm($('#qcm'), Jeu.questionsMatiere(m.id), 8, 'matiere:' + m.id);
  }

  function liensPdf(pdf) {
    if (!pdf) return '';
    var liste = typeof pdf === 'string' ? [['PDF', pdf]] : pdf;
    return '<span class="pdfs">' + liste.map(function (p) {
      return '<a class="pdf" href="' + esc(p[1]) + '" target="_blank" rel="noopener">' + esc(p[0]) + ' ↓</a>';
    }).join('') + '</span>';
  }

  // ---------- Lecteur de diapos (défilement horizontal, comme un diaporama) ----------

  var lecteurs = [];
  function lecteur(items) {
    var k = lecteurs.push(items) - 1;
    return '<div class="lecteur" tabindex="0" data-k="' + k + '" aria-label="Diaporama, flèches gauche et droite pour défiler">' +
      '<div class="lecteur-scene">' +
        '<div class="lecteur-piste">' + items.map(function (v, i) {
          return '<figure class="diapo"><img src="' + esc(v.src) + '" alt="' + esc(v.legende || '') + '" decoding="async" draggable="false"' + (i > 1 ? ' loading="lazy"' : '') + '></figure>';
        }).join('') + '</div>' +
        '<button class="lecteur-nav prec" type="button" data-pas="-1" aria-label="Diapo précédente">‹</button>' +
        '<button class="lecteur-nav suiv" type="button" data-pas="1" aria-label="Diapo suivante">›</button>' +
      '</div>' +
      '<div class="lecteur-barre"><span class="lecteur-legende"></span><span class="lecteur-compteur"></span>' +
        '<button class="lecteur-plein" type="button">' + Icone('agrandir') + ' Plein écran</button></div>' +
      (items.length > 1 ? '<div class="lecteur-miniatures">' + items.map(function (v, i) {
          return '<button type="button" data-i="' + i + '" aria-label="' + esc(v.legende || 'Diapo ' + (i + 1)) + '">' +
            '<img src="' + esc(v.mini || v.src) + '" alt="" loading="lazy" decoding="async"><span>' + (i + 1) + '</span></button>';
        }).join('') + '</div>' : '') +
      '</div>';
  }

  function activerLecteurs() {
    Array.prototype.forEach.call(app.querySelectorAll('.lecteur'), function (L) {
      var items = lecteurs[+L.dataset.k];
      var piste = $('.lecteur-piste', L), minis = $('.lecteur-miniatures', L), cur = -1;
      var imgs = piste.querySelectorAll('img'), cible = null, cadre = 0;
      function index() { return Math.round(piste.scrollLeft / piste.clientWidth) || 0; }
      function aller(i) {
        i = Math.max(0, Math.min(items.length - 1, i));
        cible = i; // pendant l'animation, on ne recalcule pas la diapo à chaque pixel
        piste.scrollTo({ left: i * piste.clientWidth, behavior: 'smooth' });
        maj(i);
      }
      // Charge à l'avance les diapos voisines pour qu'elles soient prêtes quand on arrive dessus.
      function precharger(i) {
        for (var j = i - 1; j <= i + 2; j++) if (imgs[j] && imgs[j].loading === 'lazy') imgs[j].loading = 'eager';
      }
      function maj(i) {
        if (i === cur) return;
        cur = i;
        L.dataset.cur = i;
        $('.lecteur-legende', L).textContent = items[i].legende || '';
        $('.lecteur-compteur', L).textContent = (i + 1) + ' / ' + items.length;
        $('.prec', L).disabled = i === 0;
        $('.suiv', L).disabled = i === items.length - 1;
        precharger(i);
        if (minis) {
          Array.prototype.forEach.call(minis.children, function (b, j) { b.classList.toggle('active', j === i); });
          var b = minis.children[i];
          minis.scrollTo({ left: b.offsetLeft - (minis.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
        }
      }
      // Au doigt, le compteur suit en direct (une fois par image affichée).
      piste.addEventListener('scroll', function () {
        if (cadre) return;
        cadre = requestAnimationFrame(function () {
          cadre = 0;
          if (cible !== null) {
            if (Math.abs(piste.scrollLeft - cible * piste.clientWidth) < 2) cible = null;
            return;
          }
          maj(index());
        });
      }, { passive: true });
      piste.addEventListener('scrollend', function () { cible = null; maj(index()); });
      piste.addEventListener('touchstart', function () { cible = null; }, { passive: true });

      // À la souris : on attrape la diapo et on la fait glisser, comme sur Canva.
      var drag = null;
      piste.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        drag = { x: e.clientX, left: piste.scrollLeft, bouge: false };
        piste.setPointerCapture(e.pointerId);
      });
      piste.addEventListener('pointermove', function (e) {
        if (!drag) return;
        var dx = e.clientX - drag.x;
        if (!drag.bouge && Math.abs(dx) > 4) { drag.bouge = true; piste.classList.add('glisse'); }
        if (drag.bouge) piste.scrollLeft = drag.left - dx;
      });
      function lacher(e) {
        if (!drag) return;
        var dx = e.clientX - drag.x, depart = Math.round(drag.left / piste.clientWidth);
        piste.classList.remove('glisse');
        if (drag.bouge) aller(Math.abs(dx) > piste.clientWidth * 0.12 ? depart + (dx < 0 ? 1 : -1) : depart);
        drag = null;
      }
      piste.addEventListener('pointerup', lacher);
      piste.addEventListener('pointercancel', lacher);

      L.addEventListener('click', function (e) {
        var n = e.target.closest('[data-pas]'), m = e.target.closest('[data-i]');
        if (n) aller(cur + +n.dataset.pas);
        else if (m) aller(+m.dataset.i);
        else if (e.target.closest('.lecteur-plein')) pleinEcran(L, items, cur);
      });
      L.addEventListener('keydown', function (e) {
        if (!lb.hidden) return; // la visionneuse ouverte a la main sur les flèches
        if (e.key === 'ArrowRight') { aller(cur + 1); e.preventDefault(); }
        else if (e.key === 'ArrowLeft') { aller(cur - 1); e.preventDefault(); }
      });
      maj(0);
    });
  }
  // Rotation du téléphone, plein écran : rester sur la même diapo. On ignore les changements de hauteur seuls
  // (barre d'adresse du téléphone qui apparaît ou disparaît), qui feraient sauter le diaporama pendant un glissé.
  var largeur = window.innerWidth;
  window.addEventListener('resize', function () {
    if (window.innerWidth === largeur && !document.fullscreenElement) return;
    largeur = window.innerWidth;
    Array.prototype.forEach.call(document.querySelectorAll('.lecteur'), function (L) {
      var p = $('.lecteur-piste', L);
      p.scrollLeft = (+L.dataset.cur || 0) * p.clientWidth;
    });
  });

  function pleinEcran(L, items, i) {
    if (L.requestFullscreen && document.fullscreenEnabled) {
      if (document.fullscreenElement) document.exitFullscreen();
      else L.requestFullscreen().then(function () { $('.lecteur-piste', L).scrollLeft = i * $('.lecteur-piste', L).clientWidth; });
    } else {
      ouvrirVisionneuse(items, i); // iPhone : pas de plein écran sur un élément, on prend la visionneuse
    }
  }

  // ---------- Poser une question à Claude ----------
  // Ouvre claude.ai dans un nouvel onglet avec la fiche et la question déjà écrites : aucune clé d'API sur le site.

  var MAX_URL = 7000; // au-delà, certains navigateurs ou serveurs refusent l'adresse

  function boiteClaude() {
    return '<section class="ia">' +
      '<label class="ia-titre" for="iaQ">Une question sur cette fiche ?</label>' +
      '<textarea id="iaQ" rows="2" placeholder="Ex. Tu peux me réexpliquer avec un exemple concret ?"></textarea>' +
      '<div class="ia-actions"><button type="button" class="ia-btn">Demander à Claude ↗</button>' +
      '<span class="ia-note">Claude s’ouvre dans un nouvel onglet avec la fiche. Il faut être connecté à ton compte.</span></div>' +
      '</section>';
  }

  function activerClaude(titre, contexte, texte) {
    var zone = $('#iaQ'), btn = $('.ia-btn');
    if (!zone) return;
    function envoyer() {
      var question = zone.value.trim();
      if (!question) { zone.focus(); zone.classList.add('ia-vide'); return; }
      zone.classList.remove('ia-vide');
      var corps = texte, url;
      // On raccourcit la fiche jusqu'à ce que l'adresse passe.
      for (var n = 0; n < 12; n++) {
        url = 'https://claude.ai/new?q=' + encodeURIComponent(
          'Je révise le BTS MCO (2e année). ' + contexte + '\n' +
          'Voici ma fiche de révision « ' + titre + ' » :\n\n' + corps + '\n\n' +
          'Réponds en français, simplement et brièvement, en t’appuyant sur cette fiche. ' +
          'Si tu ajoutes une notion qui n’y est pas, dis-le.\n\nMa question : ' + question);
        if (url.length <= MAX_URL) break;
        corps = corps.slice(0, Math.floor(corps.length * 0.75)).replace(/\s+\S*$/, '') + ' […]';
      }
      window.open(url, '_blank', 'noopener');
    }
    btn.addEventListener('click', envoyer);
    zone.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); envoyer(); }
    });
  }

  // Une fiche compte comme « lue » quand on arrive à son QCM (donc à la fin du contenu).
  var lecture = null;
  function surveillerLecture(id) {
    var cible = $('#qcm') || $('.suite');
    if (!cible || !('IntersectionObserver' in window)) return;
    lecture = new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { Jeu.ficheLue(id); lecture.disconnect(); lecture = null; }
    });
    lecture.observe(cible);
  }

  function pageFiche(m, f) {
    document.title = f.titre + ' · Révisions BTS MCO';
    var liste = fichesDe(m.id), i = liste.indexOf(f);
    var prec = liste[i - 1], suiv = liste[i + 1];
    var visuels = R.visuels.filter(function (v) { return v.matiere === m.id && v.fiche === f.id; });

    app.innerHTML =
      '<nav class="fil"><a href="#/">Matières</a> › <a href="#/' + m.id + '">' + esc(m.nom) + '</a></nav>' +
      '<article class="fiche" style="--c:' + m.couleur + '">' +
        '<h1>' + esc(f.titre) + '</h1>' +
        '<p class="meta">' + (f.date ? dateFr(f.date) + ' · ' : '') + '<button type="button" class="imprimer-btn">' + Icone('imprimante') + ' Imprimer / PDF</button></p>' +
        Activites.encadreEssentiel(f) +
        Bonus.lecteurFiche(f) +
        '<div class="contenu">' + f.contenu + '</div>' +
        (visuels.length ? '<h2>Les diapos de la fiche</h2>' + lecteur(visuels) : '') +
      '</article>' +
      (Jeu.questionsDe(f.id).length ? '<div id="qcm"></div>' : '') +
      boiteClaude() +
      '<nav class="suite">' +
        (prec ? '<a href="#/' + m.id + '/' + prec.id + '">‹ ' + esc(prec.titre) + '</a>' : '<span></span>') +
        (suiv ? '<a href="#/' + m.id + '/' + suiv.id + '">' + esc(suiv.titre) + ' ›</a>' : '<span></span>') +
      '</nav>';
    preparerContenu();
    activerLecteurs();
    $('.imprimer-btn').addEventListener('click', function () {
      Composants.imprimer(esc(f.titre), esc(m.code + ' · ' + m.nom) + (f.date ? ' · ' + dateFr(f.date) : ''), Activites.encadreEssentiel(f) + f.contenu);
    });
    if ($('#qcm')) Composants.qcm($('#qcm'), Jeu.questionsDe(f.id), 5, 'fiche:' + f.id);
    surveillerLecture(f.id);
    activerClaude(f.titre, 'Matière : ' + m.code + ' ' + m.long + '.', texteFiche(f));
    Carnet.decorerFiche(app, m, f); // favori ☆ et bloc « Mes notes »
    Bonus.activerLecteur(app, f); // lecture audio de la fiche
  }

  // Les tableaux larges défilent dans leur cadre plutôt que la page entière,
  // puis les composants interactifs (étapes, cartes, calculatrices…) sont activés.
  function preparerContenu() {
    Array.prototype.forEach.call(app.querySelectorAll('.contenu table'), function (t) {
      var w = document.createElement('div');
      w.className = 'table-wrap';
      t.parentNode.insertBefore(w, t);
      w.appendChild(t);
    });
    Composants.activer(app);
  }

  function pageFormules() {
    document.title = 'Formules à retenir · Révisions BTS MCO';
    app.innerHTML =
      '<nav class="fil"><a href="#/">Matières</a> › Formules</nav>' +
      '<article class="fiche" style="--c:var(--rouille)"><h1>Formules à retenir</h1>' +
      '<p class="meta"><button type="button" class="imprimer-btn">' + Icone('imprimante') + ' Imprimer / PDF</button></p>' +
      '<div class="contenu">' + R.formules + '</div></article>' +
      boiteClaude();
    $('.imprimer-btn').addEventListener('click', function () { Composants.imprimer('Formules à retenir', 'Avec les corrections', R.formules); });
    preparerContenu();
    activerClaude('Formules à retenir', 'Ce sont les formules de calcul pour l’examen.', enTexte(R.formules));
    Array.prototype.forEach.call(app.querySelectorAll('details.correction'), function (d, i) {
      d.addEventListener('toggle', function () { if (d.open) Jeu.correction(i); });
    });
  }

  function introuvable() {
    app.innerHTML = '<p class="vide">Page introuvable. <a href="#/">Retour aux matières</a></p>';
  }

  // ---------- Routage : #/matiere, #/matiere/visuels, #/matiere/fiche ----------

  function route() {
    var parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    lecteurs = [];
    Jeu.quitter(); // arrête le chrono du Défi éclair si on quitte la page
    Activites.quitterTout(); // chronos de l'examen, du duel… et raccourcis clavier des jeux
    if (lecture) { lecture.disconnect(); lecture = null; }
    lb.hidden = true; // bouton retour du téléphone : on ne garde pas la visionneuse ouverte
    if (document.fullscreenElement) document.exitFullscreen();
    if (!parts.length) accueil();
    else if (parts[0] === 'formules' && R.formules) pageFormules();
    else if (parts[0] === 'defi') {
      // #/defi/<graine>/<score>/<prénom> : défi envoyé par un ami
      var adv = parts.length >= 4 && /^\d+$/.test(parts[1]) && /^\d+$/.test(parts[2])
        ? { graine: +parts[1], score: +parts[2], nom: (function () { try { return decodeURIComponent(parts[3]).slice(0, 16); } catch (e) { return 'Un ami'; } })() }
        : null;
      Jeu.pageDefi(app, adv);
    }
    else if (parts[0] === 'profil') Jeu.pageProfil(app);
    else if (parts[0] === 'revoir') Jeu.pageRevoir(app);
    else if (parts[0] === 'express') Activites.pageExpress(app);
    else if (Activites.pageGlobale(parts[0])) Activites.pageGlobale(parts[0])(app);
    else {
      var m = matiere(parts[0]);
      var pages = { cartes: Activites.pageCartes, ordre: Activites.pageOrdre, trous: Activites.pageTrous, examen: Activites.pageExamen };
      if (!m) introuvable();
      else if (!parts[1]) pageMatiere(m, 'fiches');
      else if (parts[1] === 'visuels' || parts[1] === 'entrainement' || parts[1] === 'carte') pageMatiere(m, parts[1]);
      else if (Activites.page(parts[1])) Activites.page(parts[1])(app, m);
      else if (pages[parts[1]]) pages[parts[1]](app, m);
      else {
        var f = fichesDe(m.id).filter(function (x) { return x.id === parts[1]; })[0];
        if (f) pageFiche(m, f); else introuvable();
      }
    }
    // Retour en arrière : on retrouve l'endroit où l'on était dans la page ; nouvelle page : en haut.
    var st = history.state, y = st && st.k && positions[st.k];
    if (!st || !st.k) { try { history.replaceState({ k: Date.now().toString(36) + Math.random().toString(36).slice(2, 6) }, ''); } catch (e) {} }
    if (y) {
      Ambiance.entree(app, true);
      window.scrollTo(0, y);
      setTimeout(function () { if (Math.abs(window.scrollY - y) > 4) window.scrollTo(0, y); }, 250); // après le chargement des images
    } else {
      window.scrollTo(0, 0);
      Ambiance.entree(app);
    }
    if (!parts.length) Ambiance.compteurXP();
    navActive(parts[0] || '');
  }

  // Position de défilement de chaque entrée de l'historique (gardée pendant la session).
  var positions = {};
  try { positions = JSON.parse(sessionStorage.getItem('positions')) || {}; } catch (e) {}
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  var minuteurPos = null;
  window.addEventListener('scroll', function () {
    if (minuteurPos) return;
    minuteurPos = setTimeout(function () {
      minuteurPos = null;
      var st = history.state;
      if (!st || !st.k) return;
      positions[st.k] = Math.round(window.scrollY);
      try { sessionStorage.setItem('positions', JSON.stringify(positions)); } catch (e) {}
    }, 150);
  }, { passive: true });

  // Barre de navigation en bas de l'écran (téléphone) : les pages qu'on ouvre le plus.
  var barre = document.createElement('nav');
  barre.className = 'barre-nav';
  barre.setAttribute('aria-label', 'Navigation principale');
  barre.innerHTML = [['', 'maison', 'Accueil'], ['pret', 'cible', 'Prêt ?'], ['cas', 'dossier', 'Sujets'], ['ecoute', 'casque', 'Écouter'], ['profil', 'medaille', 'Profil']].map(function (x) {
    return '<a href="#/' + x[0] + '" data-nav="' + x[0] + '">' + Icone(x[1]) + '<span>' + x[2] + '</span></a>';
  }).join('');
  document.body.appendChild(barre);
  document.body.classList.add('avec-barre-nav');
  function navActive(p) {
    Array.prototype.forEach.call(barre.querySelectorAll('a'), function (a) {
      var actif = a.dataset.nav === p;
      a.classList.toggle('actif', actif);
      if (actif) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  // ---------- Visionneuse d'images ----------

  // Plein écran de secours (iPhone) : flèches, clavier et glisser du doigt.
  var lb = document.getElementById('lightbox'), lbListe = [], lbI = 0;
  function lbMontrer(i) {
    lbI = (i + lbListe.length) % lbListe.length;
    var v = lbListe[lbI];
    $('img', lb).src = v.src;
    $('img', lb).alt = v.legende || '';
    $('.lb-caption', lb).textContent = (v.legende || '') + (lbListe.length > 1 ? '  ·  ' + (lbI + 1) + '/' + lbListe.length : '');
    lb.classList.toggle('seule', lbListe.length < 2);
  }
  function ouvrirVisionneuse(items, i) {
    lbListe = items;
    lbMontrer(i);
    lb.hidden = false;
  }
  lb.addEventListener('click', function (e) {
    var nav = e.target.closest('[data-pas]');
    if (nav) lbMontrer(lbI + +nav.dataset.pas);
    else if (e.target.tagName !== 'IMG') lb.hidden = true;
  });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') lb.hidden = true;
    else if (e.key === 'ArrowRight') lbMontrer(lbI + 1);
    else if (e.key === 'ArrowLeft') lbMontrer(lbI - 1);
  });
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) lbMontrer(lbI + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  // ---------- Thème clair / sombre (le thème enregistré est déjà appliqué dans le <head>) ----------

  var root = document.documentElement;
  document.getElementById('themeBtn').addEventListener('click', function () {
    var sombre = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = sombre ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  });

  // ---------- Application installable et hors-ligne ----------

  var invite = null; // proposition d'installation de Chrome / Edge / Android
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    invite = e;
    var c = $('#installer');
    if (c) afficherInstallation(c);
  });
  window.addEventListener('appinstalled', function () { invite = null; Jeu.toast('Application installée', 'grand'); });

  function installee() {
    return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  }
  function afficherInstallation(c) {
    if (!c) return;
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    var html = '<section class="installer"><div class="installer-ico">' + Icone('telephone') + '</div><div class="installer-txt">';
    if (installee()) {
      html += '<b>Application installée</b><span>Tu peux aussi télécharger les visuels pour réviser sans réseau.</span>';
    } else if (invite) {
      html += '<b>Installer l’application</b><span>Sur ton écran d’accueil, comme une vraie appli, et disponible sans réseau.</span>' +
        '<button type="button" class="installer-btn" data-installer>Installer</button>';
    } else if (ios) {
      html += '<b>Installer sur iPhone</b><span>Dans Safari : bouton Partager <b>⎙</b>, puis « Sur l’écran d’accueil ».</span>';
    } else {
      html += '<b>Réviser sans réseau</b><span>Les pages déjà ouvertes restent disponibles hors-ligne. Télécharge aussi les visuels pour le bus ou la salle d’attente.</span>';
    }
    html += 'serviceWorker' in navigator ? '<button type="button" class="installer-btn secondaire" data-horsligne>Télécharger les visuels (≈ 12 Mo)</button>' : '';
    html += '</div></section>';
    c.innerHTML = html;
    var bi = c.querySelector('[data-installer]');
    if (bi) bi.addEventListener('click', function () {
      invite.prompt();
      invite.userChoice.then(function () { invite = null; afficherInstallation(c); });
    });
    var bh = c.querySelector('[data-horsligne]');
    if (bh) bh.addEventListener('click', function () { toutTelecharger(bh); });
  }
  Jeu.surProfil(function (a) { afficherInstallation(a.querySelector('#installer')); });

  // Charge chaque image et PDF une fois : le service worker les garde en cache.
  function toutTelecharger(btn) {
    var urls = [];
    R.visuels.forEach(function (v) { urls.push(v.src); if (v.mini) urls.push(v.mini); });
    R.visuels.forEach(function (v) {
      (typeof v.pdf === 'string' ? [[0, v.pdf]] : v.pdf || []).forEach(function (p) { if (urls.indexOf(p[1]) < 0) urls.push(p[1]); });
    });
    var faits = 0;
    btn.disabled = true;
    function maj() { btn.textContent = 'Téléchargement… ' + Math.round(faits / urls.length * 100) + ' %'; }
    maj();
    var file = urls.slice();
    function suivant() {
      var u = file.shift();
      if (!u) return;
      fetch(u).catch(function () {}).then(function () {
        faits++; maj();
        // Message de fin une seule fois, quand le dernier téléchargement (pas le premier qui s'arrête) est terminé.
        if (faits === urls.length) {
          btn.textContent = '✓ Visuels disponibles hors-ligne';
          Jeu.toast('✓ Tout est disponible hors-ligne', 'grand');
        } else suivant();
      });
    }
    for (var k = 0; k < 4; k++) suivant(); // 4 téléchargements en parallèle
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }

  window.addEventListener('hashchange', route);
  Jeu.majChip();
  route();
})();
;

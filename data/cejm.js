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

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

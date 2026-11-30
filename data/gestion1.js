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

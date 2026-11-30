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

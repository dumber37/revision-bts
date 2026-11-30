// Liste unique des fichiers du site, dans l'ordre de chargement.
// Ajouter un fichier de données ou de code : l'ajouter ici, puis lancer node scripts/publier.js
// (qui régénère le paquet tout.js, les balises <script> de index.html et la liste du service worker).
module.exports = {
  // Données puis code : concaténés dans tout.js, dans cet ordre (un seul téléchargement au lieu de 36).
  donnees: [
    'data/matieres.js', 'data/drcv.js', 'data/adoc.js', 'data/management.js', 'data/gestion.js', 'data/anglais.js',
    'data/cejm.js', 'data/cejm1.js', 'data/management1.js', 'data/drcv1.js', 'data/adoc1.js', 'data/gestion1.js',
    'data/anglais1.js', 'data/cultureg.js',
    'data/formules.js', 'data/qcm.js', 'data/entrainement.js', 'data/cejm1-entrainement.js',
    'data/management1-entrainement.js', 'data/drcv1-entrainement.js', 'data/adoc1-entrainement.js',
    'data/gestion1-entrainement.js', 'data/cultureg-entrainement.js',
    'data/cas.js', 'data/sujets.js', 'data/audio.js'
  ],
  // Code : après les données.
  code: [
    'icones.js', 'jeu.js', 'activites.js', 'jeux.js', 'outils.js', 'carnet.js', 'bonus.js', 'compte-config.js', 'compte.js', 'oral-anglais.js', 'ambiance.js', 'composants.js', 'app.js'
  ],
  // Autres fichiers mis en cache pour le hors-ligne (sans numéro de version, sauf style.css).
  cache: [
    './', 'index.html', 'manifest.webmanifest',
    'icones/icon-192.png', 'icones/icon-512.png', 'icones/apple-touch-icon.png', 'icones/favicon-32.png'
  ]
};

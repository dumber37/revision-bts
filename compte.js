// Comptes (facultatifs) : se connecter avec Google ou par lien e-mail pour retrouver sa progression sur tous ses appareils.
// Firebase Authentication + Firestore (document progressions/<uid>). Le SDK n'est chargé que si l'élève s'en sert.
// Sans configuration (CONFIG_COMPTE = null dans compte-config.js), tout reste comme avant : progression dans le navigateur.
var Compte = (function () {
  'use strict';

  var esc = Jeu.esc;
  var CONFIG = typeof CONFIG_COMPTE !== 'undefined' ? CONFIG_COMPTE : null;
  var SDK = 'https://www.gstatic.com/firebasejs/10.14.1/';
  var CLE_ACTIF = 'compte-actif', CLE_EMAIL = 'compte-email';
  var recharge = false, fb = null, pret = null, utilisateur = null, dernierEnvoi = '', derniereSynchro = null, minuteur = null, statut = '';

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }

  function script(url) {
    return new Promise(function (ok, ko) {
      var s = document.createElement('script');
      s.src = url; s.onload = ok; s.onerror = function () { ko(new Error('réseau')); };
      document.head.appendChild(s);
    });
  }
  // Charge Firebase une seule fois (app, puis authentification et base de données).
  function charger() {
    if (!CONFIG) return Promise.reject(new Error('config'));
    if (pret) return pret;
    pret = script(SDK + 'firebase-app-compat.js')
      .then(function () { return Promise.all([script(SDK + 'firebase-auth-compat.js'), script(SDK + 'firebase-firestore-compat.js')]); })
      .then(function () {
        fb = window.firebase;
        fb.initializeApp(CONFIG);
        fb.auth().languageCode = 'fr';
        fb.auth().onAuthStateChanged(changement);
        return terminerLienEmail();
      })
      .catch(function (e) { pret = null; throw e; });
    return pret;
  }

  // ---------- Connexion ----------

  function google() {
    return charger().then(function () {
      var p = new fb.auth.GoogleAuthProvider();
      p.setCustomParameters({ prompt: 'select_account' });
      return fb.auth().signInWithPopup(p);
    });
  }
  function envoyerLien(email) {
    return charger().then(function () {
      lsSet(CLE_EMAIL, email);
      return fb.auth().sendSignInLinkToEmail(email, { url: location.origin + location.pathname + '#/compte', handleCodeInApp: true });
    });
  }
  // Retour depuis le lien reçu par e-mail : l'adresse contient le code de connexion.
  function terminerLienEmail() {
    var auth = fb.auth();
    if (!auth.isSignInWithEmailLink(location.href)) return;
    var email = lsGet(CLE_EMAIL) || window.prompt('Confirme ton adresse e-mail pour te connecter :');
    if (!email) return;
    return auth.signInWithEmailLink(email, location.href).then(function () {
      lsSet(CLE_EMAIL, null);
      history.replaceState(null, '', location.pathname + '#/compte');
    }).catch(function () { statut = 'Ce lien de connexion a expiré ou a déjà servi : demande-en un nouveau.'; });
  }
  function deconnecter() {
    if (!fb) return;
    envoyer().finally(function () {
      fb.auth().signOut();
      lsSet(CLE_ACTIF, null);
    });
  }

  // ---------- Synchronisation ----------

  function doc() { return fb.firestore().collection('progressions').doc(utilisateur.uid); }
  function etatTexte() { return JSON.stringify(Jeu.etat()); }

  function changement(u) {
    utilisateur = u;
    if (!u) { arreter(); rafraichir(); return; }
    lsSet(CLE_ACTIF, '1');
    statut = 'Synchronisation…';
    rafraichir();
    doc().get().then(function (d) {
      var local = Jeu.etat(), texte = etatTexte();
      if (!d.exists) return envoyer(true);
      var distant = d.data(), dt = distant.etat;
      if (dt === texte) { dernierEnvoi = texte; return; }
      var o;
      try { o = JSON.parse(dt); } catch (e) { return envoyer(true); }
      var neuf = !local.xp && !Object.keys(local.lues || {}).length;
      if (neuf || window.confirm('Ton compte contient une progression de ' + (o.xp || 0) + ' XP, cet appareil ' + (local.xp || 0) + ' XP.\n\n' +
          'OK : récupérer celle du compte sur cet appareil.\nAnnuler : garder celle de cet appareil (elle remplace celle du compte).')) {
        lsSet('revision-bts-jeu', dt);
        dernierEnvoi = dt;
        recharge = true; // plus aucun envoi : la progression en mémoire est l'ancienne
        location.reload();
        return;
      }
      return envoyer(true);
    }).then(function () {
      derniereSynchro = new Date();
      statut = '';
      demarrer();
      rafraichir();
    }).catch(function () { statut = 'Synchronisation impossible pour l’instant (réseau ?). Ta progression reste sur cet appareil.'; demarrer(); rafraichir(); });
  }

  // Envoie la progression si elle a changé depuis le dernier envoi.
  function envoyer(force) {
    if (!utilisateur || !fb || recharge) return Promise.resolve();
    var texte = etatTexte();
    if (!force && texte === dernierEnvoi) return Promise.resolve();
    return doc().set({ etat: texte, xp: Jeu.etat().xp || 0, maj: fb.firestore.FieldValue.serverTimestamp() }).then(function () {
      dernierEnvoi = texte; derniereSynchro = new Date(); rafraichir();
    }).catch(function () {});
  }
  function demarrer() {
    if (minuteur) return;
    minuteur = setInterval(function () { envoyer(false); }, 20000);
  }
  function arreter() { clearInterval(minuteur); minuteur = null; }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') envoyer(false); });

  function supprimer() {
    if (!utilisateur || !window.confirm('Supprimer ton compte et la progression enregistrée en ligne ? La progression reste sur cet appareil.')) return;
    doc().delete().then(function () { return utilisateur.delete(); }).then(function () {
      lsSet(CLE_ACTIF, null); statut = 'Compte supprimé.'; rafraichir();
    }).catch(function (e) {
      statut = e && e.code === 'auth/requires-recent-login' ? 'Par sécurité, déconnecte-toi, reconnecte-toi, puis recommence.' : 'Suppression impossible pour l’instant.';
      rafraichir();
    });
  }

  // ---------- Page « Mon compte » ----------

  var pageOuverte = null;
  function rafraichir() { if (pageOuverte && document.body.contains(pageOuverte)) rendu(pageOuverte); }

  function rendu(app) {
    var cible = app.querySelector('.compte-corps');
    if (!cible) return;
    var html;
    if (!CONFIG) {
      html = '<p>Les comptes ne sont pas encore activés. En attendant, ta progression est gardée dans ce navigateur : pour changer d’appareil, utilise « Sauvegarder et changer d’appareil » dans <a href="#/profil">ton profil</a>.</p>';
    } else if (utilisateur) {
      html = '<p class="compte-qui">' + Icone('medaille') + ' Connecté : <b>' + esc(utilisateur.email || utilisateur.displayName || 'compte') + '</b></p>' +
        '<p>Ta progression (XP, fiches lues, réussite, notes, favoris, dates d’examen) est enregistrée sur ton compte et se met à jour toute seule. ' +
        'Connecte-toi avec le même compte sur ton téléphone et ton ordinateur pour la retrouver partout.</p>' +
        '<p class="transfert-der">' + (derniereSynchro ? '✓ Synchronisée à ' + derniereSynchro.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : 'Synchronisation en cours…') + '</p>' +
        '<p class="calc-boutons"><button type="button" class="installer-btn" data-c="synchro">Synchroniser maintenant</button>' +
        '<button type="button" class="installer-btn secondaire" data-c="sortir">Se déconnecter</button></p>' +
        '<details class="correction"><summary>Supprimer mon compte</summary><p>Efface ton compte et la progression enregistrée en ligne. Celle de cet appareil n’est pas touchée.</p>' +
        '<p class="calc-boutons"><button type="button" class="installer-btn secondaire" data-c="supprimer">Supprimer mon compte et mes données</button></p></details>';
    } else {
      html = '<p>Crée un compte gratuit pour <b>enregistrer ta progression</b> et la retrouver sur ton téléphone, ta tablette et ton ordinateur. Pas de mot de passe à retenir.</p>' +
        '<p class="calc-boutons"><button type="button" class="installer-btn" data-c="google">Continuer avec Google</button></p>' +
        '<form class="compte-email" data-c="lien"><label for="compteEmail">Ou reçois un lien de connexion par e-mail :</label>' +
          '<span><input id="compteEmail" type="email" required autocomplete="email" placeholder="ton.adresse@exemple.fr"><button type="submit" class="installer-btn secondaire">Recevoir le lien</button></span></form>' +
        '<p class="astuce">On n’enregistre que ton adresse e-mail et ta progression de révision, rien d’autre. Tu peux supprimer ton compte à tout moment. Sans compte, le site marche exactement pareil.</p>';
    }
    cible.innerHTML = html + (statut ? '<p class="transfert-msg" aria-live="polite">' + esc(statut) + '</p>' : '');
  }

  function pageCompte(app) {
    document.title = 'Mon compte · Révisions BTS MCO';
    pageOuverte = app;
    app.innerHTML = '<nav class="fil"><a href="#/">Matières</a> › Mon compte</nav>' +
      '<section class="defi defi-accueil compte"><div class="defi-eclair">' + Icone('cadenas') + '</div><h1>Mon compte</h1><div class="compte-corps"></div></section>';
    rendu(app);
    if (CONFIG && !fb) { statut = ''; charger().then(rafraichir, function () { statut = 'Connexion au service de comptes impossible (réseau ?).'; rafraichir(); }); }
    app.querySelector('.compte-corps').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-c]');
      if (!b) return;
      var a = b.dataset.c;
      if (a === 'google') { statut = ''; google().catch(function (err) { statut = err && err.code === 'auth/popup-blocked' ? 'La fenêtre de connexion a été bloquée : autorise les fenêtres pour ce site, ou utilise le lien par e-mail.' : (err && err.code === 'auth/popup-closed-by-user' ? '' : 'Connexion impossible pour l’instant.'); rafraichir(); }); }
      else if (a === 'synchro') envoyer(true);
      else if (a === 'sortir') deconnecter();
      else if (a === 'supprimer') supprimer();
    });
    app.querySelector('.compte-corps').addEventListener('submit', function (e) {
      e.preventDefault();
      var email = app.querySelector('#compteEmail').value.trim();
      if (!email) return;
      statut = 'Envoi…'; rafraichir();
      envoyerLien(email).then(function () { statut = 'C’est envoyé : ouvre le lien reçu à ' + email + ' sur cet appareil (regarde aussi les indésirables).'; rafraichir(); },
        function () { statut = 'Envoi impossible : vérifie l’adresse.'; rafraichir(); });
    });
  }

  // Au démarrage : reconnexion automatique si l'élève s'est déjà connecté, ou retour depuis un lien e-mail.
  if (CONFIG && (lsGet(CLE_ACTIF) === '1' || /[?&]oobCode=/.test(location.href))) {
    var go = function () { charger().catch(function () {}); };
    if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 3000 }); else setTimeout(go, 1500);
  }
  window.addEventListener('pagehide', function () { envoyer(false); });

  Activites.ajouterPageGlobale('compte', pageCompte);
  return { actif: function () { return !!CONFIG; }, connecte: function () { return !!utilisateur; } };
})();

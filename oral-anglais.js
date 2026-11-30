// Oral d'anglais (E2) : le site pose une question à voix haute, l'élève répond au micro (ou à l'écrit si le navigateur
// ne sait pas écouter), puis voit ce qu'il a dit, les expressions attendues trouvées ou manquantes, et une réponse modèle.
// Reconnaissance et synthèse vocales du navigateur (Web Speech API) : rien n'est installé, rien n'est enregistré par le site.
var OralAnglais = (function () {
  'use strict';

  var esc = Jeu.esc;
  // [situation (fr), question (en), [expressions attendues : variantes séparées par |], réponse modèle (en)]
  var Q = [
    ['Accueil en magasin', 'Good morning! A customer walks into your store and looks lost. Greet them and offer your help.', ['good morning|hello|hi', 'welcome', 'how can i help|how may i help|can i help', 'looking for'],
      'Good morning and welcome to our store! How can I help you? Are you looking for anything in particular?'],
    ['Au téléphone', 'You answer the phone at the shop. Introduce yourself and ask how you can help.', ['speaking|this is', 'how may i help|how can i help', 'good morning|good afternoon|hello'],
      'Good afternoon, SportCity, Léa speaking. How may I help you?'],
    ['Au téléphone', 'The manager is in a meeting. The caller wants to talk to him. What do you say?', ['sorry|afraid', 'in a meeting|not available', 'leave a message|take a message', 'call back|call you back'],
      'I’m sorry, he’s in a meeting at the moment. Would you like to leave a message, or shall I ask him to call you back?'],
    ['Orienter un client', 'A customer asks where the running shoes are. They are at the back of the store, on the left.', ['at the back', 'on the left|on your left', 'follow me|this way|let me show'],
      'The running shoes are at the back of the store, on your left. Follow me, I’ll show you.'],
    ['Conseil', 'A customer hesitates between two jackets. Help them choose by asking about their needs.', ['what|which|how often', 'use|need|for', 'recommend|suggest|advise', 'waterproof|warm|light|comfortable'],
      'What will you use the jacket for? If you walk in the rain a lot, I would recommend this one: it’s waterproof and very light.'],
    ['Réclamation', 'A customer comes back angry: the product they bought last week is broken. Handle the complaint.', ['sorry|apologise|apologize', 'receipt', 'replace|exchange|refund', 'understand'],
      'I’m really sorry about that, I understand your frustration. Do you have your receipt? We can exchange it or give you a refund.'],
    ['Vente additionnelle', 'A customer buys a tennis racket. Suggest something else they may need.', ['would you like|do you need|you might need', 'balls|grip|bag|strings', 'offer|discount|deal'],
      'Great choice! Would you like some tennis balls or a new grip with it? We have a special offer on balls this week.'],
    ['Prendre congé', 'The customer has paid. Say goodbye in a friendly and professional way.', ['thank you|thanks', 'have a nice day|have a good day|see you', 'enjoy'],
      'Thank you for your purchase! Enjoy your new shoes and have a nice day. See you soon!'],
    ['Recrutement', 'You are in a job interview for a sales assistant position. Introduce yourself.', ['my name is|i am|i’m', 'years old|student', 'experience|worked|internship', 'customer|sales|team'],
      'My name is Léa, I’m twenty and I’m a BTS student in retail management. I have worked in a sports store during my internship, so I have experience with customers and sales.'],
    ['Recrutement', 'Why do you want to work in our store?', ['because', 'brand|store|products', 'customers|team', 'learn|improve|develop'],
      'Because I love your products and your brand image. I enjoy advising customers and working in a team, and I want to learn more about retail management.'],
    ['Recrutement', 'What are your main strengths and one weakness?', ['strength|strengths', 'weakness', 'organised|organized|motivated|patient|reliable|team player', 'working on|improve'],
      'My main strengths are that I’m organised and a team player. One weakness is that I can be impatient, but I’m working on it.'],
    ['Management', 'Your team did not reach its sales target this month. Talk to them and motivate them.', ['target|objective', 'reach|achieve', 'together|team', 'next month|this month|improve'],
      'We didn’t reach our sales target this month, but we were close. Let’s work together: if we improve our add-on sales, we can achieve it next month.'],
    ['Indicateurs', 'Present the sales figures: turnover increased by 8 percent and the average basket is 45 euros.', ['turnover', 'increase|increased|went up|rose', 'percent|per cent', 'average basket'],
      'Our turnover increased by eight percent this year, and the average basket is now forty-five euros, which is very good news.'],
    ['Réseau professionnel', 'At a trade fair, introduce your store to a potential supplier.', ['nice to meet you|pleased to meet you', 'we are|our store|our company', 'located|based', 'interested|partnership|work together'],
      'Nice to meet you! I work for SportCity, a sports store based in Tours. We are interested in your products and we would like to work together.'],
    ['E-commerce', 'Explain to a customer how click and collect works.', ['order|buy', 'online|website', 'collect|pick up', 'store|shop', 'free|hours'],
      'You order online on our website, then you pick up your order in store, free of charge, usually two hours later.'],
    ['RSE', 'A customer asks if your store is environmentally friendly. Answer.', ['recycle|recycling|recycled', 'local|locally', 'reduce|less|waste', 'sustainable|eco|green'],
      'Yes, we try to be sustainable: we sell local products, we recycle our packaging and we reduce plastic waste in the store.']
  ];

  var Reco = window.SpeechRecognition || window.webkitSpeechRecognition;
  function voixAnglaise() {
    var v = ('speechSynthesis' in window) ? speechSynthesis.getVoices() : [];
    return v.filter(function (x) { return /^en-GB/i.test(x.lang); })[0] || v.filter(function (x) { return /^en/i.test(x.lang); })[0] || null;
  }
  function dire(texte) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(texte), v = voixAnglaise();
    u.lang = 'en-GB'; if (v) u.voice = v; u.rate = 0.92;
    speechSynthesis.speak(u);
  }
  if ('speechSynthesis' in window) speechSynthesis.getVoices(); // certaines voix se chargent en différé

  function normal(t) { return ' ' + String(t).toLowerCase().replace(/[’']/g, '’').replace(/[^a-z0-9’ ]+/g, ' ').replace(/\s+/g, ' ') + ' '; }
  function analyser(rep, attendus) {
    var t = normal(rep).replace(/’/g, '’');
    return attendus.map(function (a) {
      var vars = a.split('|');
      var ok = vars.some(function (v) { return t.indexOf(' ' + normal(v).trim() + ' ') >= 0 || t.indexOf(' ' + normal(v).trim()) >= 0; });
      return { exp: vars[0], ok: ok };
    });
  }

  var ecoute = null;
  function arreter() { if (ecoute) { try { ecoute.abort(); } catch (e) {} ecoute = null; } if ('speechSynthesis' in window) speechSynthesis.cancel(); }
  Activites.surQuitter(arreter);

  function page(app) {
    document.title = 'Oral d’anglais · Révisions BTS MCO';
    var ordre = Q.map(function (q, i) { return i; }).sort(function () { return Math.random() - 0.5; }), k = 0, scores = [];
    function question() {
      arreter();
      if (k >= ordre.length) return fin();
      var q = Q[ordre[k]];
      app.innerHTML = '<nav class="fil"><a href="#/">Matières</a> › <a href="#/anglais">Anglais</a> › Oral d’anglais</nav>' +
        '<section class="defi defi-accueil oral-en"><div class="defi-eclair">' + Icone('micro') + '</div><h1>Oral d’anglais</h1>' +
        '<p class="oral-en-n">Question ' + (k + 1) + ' / ' + ordre.length + ' · ' + esc(q[0]) + '</p>' +
        '<p class="oral-en-q" lang="en">' + esc(q[1]) + '</p>' +
        '<p class="calc-boutons"><button type="button" class="installer-btn secondaire" data-a="ecouter">' + Icone('casque') + ' Réécouter</button></p>' +
        (Reco ? '<p class="calc-boutons"><button type="button" class="defi-go" data-a="parler">' + Icone('micro') + ' Répondre au micro</button></p>' : '') +
        '<textarea class="oral-en-rep" rows="3" lang="en" placeholder="' + (Reco ? 'Ce que tu dis s’affiche ici (tu peux aussi écrire)' : 'Ton navigateur ne sait pas écouter : écris ta réponse en anglais') + '"></textarea>' +
        '<p class="calc-boutons"><button type="button" class="defi-go" data-a="valider">Voir mon résultat</button><button type="button" class="installer-btn secondaire" data-a="passer">Passer</button></p>' +
        '<div class="oral-en-res" aria-live="polite"></div></section>';
      var zone = app.querySelector('.oral-en-rep'), res = app.querySelector('.oral-en-res');
      setTimeout(function () { dire(q[1]); }, 300);
      app.querySelector('.oral-en').addEventListener('click', function (e) {
        var b = e.target.closest('[data-a]');
        if (!b) return;
        var a = b.dataset.a;
        if (a === 'ecouter') dire(q[1]);
        else if (a === 'modele') dire(q[3]);
        else if (a === 'passer') { k++; question(); }
        else if (a === 'suivante') { k++; question(); }
        else if (a === 'parler') {
          if (ecoute) { ecoute.stop(); return; }
          if ('speechSynthesis' in window) speechSynthesis.cancel();
          ecoute = new Reco();
          ecoute.lang = 'en-GB'; ecoute.interimResults = true; ecoute.continuous = true;
          var base = zone.value ? zone.value.trim() + ' ' : '';
          ecoute.onresult = function (ev) {
            var t = '';
            for (var i = 0; i < ev.results.length; i++) t += ev.results[i][0].transcript;
            zone.value = base + t;
          };
          ecoute.onend = function () { ecoute = null; b.innerHTML = Icone('micro') + ' Répondre au micro'; b.classList.remove('enregistre'); };
          ecoute.onerror = function (ev) {
            if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') res.innerHTML = '<p class="transfert-msg">Micro refusé : autorise le micro pour ce site, ou écris ta réponse.</p>';
          };
          try { ecoute.start(); b.innerHTML = '■ J’ai fini de parler'; b.classList.add('enregistre'); } catch (err) { ecoute = null; }
        } else if (a === 'valider') {
          arreter();
          var rep = zone.value.trim();
          if (!rep) { zone.focus(); return; }
          var r = analyser(rep, q[2]), n = r.filter(function (x) { return x.ok; }).length, pct = Math.round(n / r.length * 100);
          scores.push(pct);
          Jeu.gagner(5 + Math.round(pct / 20), 'oral d’anglais');
          res.innerHTML = '<p class="oral-en-score"><b>' + pct + ' %</b> des expressions attendues</p>' +
            '<ul class="oral-en-exp">' + r.map(function (x) { return '<li class="' + (x.ok ? 'ok' : 'manque') + '">' + (x.ok ? '✓ ' : '✗ ') + '<span lang="en">' + esc(x.exp) + '</span></li>'; }).join('') + '</ul>' +
            '<p><b>Réponse modèle :</b> <span lang="en">' + esc(q[3]) + '</span></p>' +
            '<p class="calc-boutons"><button type="button" class="installer-btn secondaire" data-a="modele">' + Icone('casque') + ' Écouter le modèle</button>' +
            '<button type="button" class="defi-go" data-a="suivante">Question suivante</button></p>';
          b.remove();
        }
      });
    }
    function fin() {
      var moy = scores.length ? Math.round(scores.reduce(function (a, b) { return a + b; }, 0) / scores.length) : 0;
      app.innerHTML = '<nav class="fil"><a href="#/">Matières</a> › <a href="#/anglais">Anglais</a> › Oral d’anglais</nav>' +
        '<section class="defi defi-fin"><div class="defi-eclair">' + Icone('medaille') + '</div><h1>Bravo !</h1>' +
        '<p>' + scores.length + ' réponses · ' + moy + ' % des expressions attendues en moyenne.</p>' +
        '<p class="calc-boutons"><a class="defi-go" href="#/oral-anglais" onclick="location.reload()">Recommencer</a><a class="defi-go secondaire" href="#/anglais">Retour à l’anglais</a></p></section>';
    }
    // Écran d'accueil
    app.innerHTML = '<nav class="fil"><a href="#/">Matières</a> › <a href="#/anglais">Anglais</a> › Oral d’anglais</nav>' +
      '<section class="defi defi-accueil"><div class="defi-eclair">' + Icone('micro') + '</div><h1>Oral d’anglais</h1>' +
      '<p>' + Q.length + ' situations du commerce (accueil, téléphone, réclamation, entretien d’embauche, chiffres…). Écoute la question, réponds à voix haute, puis compare avec les expressions attendues et une réponse modèle.</p>' +
      (Reco ? '' : '<p class="transfert-msg">Ton navigateur ne reconnaît pas la voix (essaie Chrome ou Safari) : tu peux répondre à l’écrit.</p>') +
      '<button type="button" class="defi-go" data-go>Commencer</button></section>';
    app.querySelector('[data-go]').addEventListener('click', question);
  }

  Activites.ajouterPageGlobale('oral-anglais', page);
  return { questions: Q };
})();

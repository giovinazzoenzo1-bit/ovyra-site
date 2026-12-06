/* OVYRA — LIEN UNIQUE (ovyragame.fr · ovyragame.fr/tiktok · ovyragame.fr/insta · ovyragame.fr/youtube)
   Chaque téléphone part vers SON store :
   - Android → Google Play, fiche personnalisée « reseaux » + suivi UTM (source = réseau) ;
   - iPhone hors UE → App Store ;
   - iPhone dans l'UE : App Store depuis le 06/12/2026 (réglage à true). À false (si Apple rebloquait l'UE) :
     « Bientôt sur iPhone » + liste « Préviens-moi » (e-mail), fuseau horaire pour deviner l'UE ;
   - ordinateur → boutons.
   Source : ?s= (prioritaire) > data-source de la page (tiktok.html…) > devinée (navigateur Instagram / TikTok…).
   ?m= support (« bio » par défaut) · ?c= campagne (facultatif).

   ✅ 06/12/2026 : App Store ouvert en France / UE (vérification DSA d'Apple faite) → réglage IPHONE_EUROPE_OUVERT à true. */
(function () {
  var IPHONE_EUROPE_OUVERT = true; /* 06/12/2026 : DSA vérifié par Apple, vitrine France confirmée (iTunes Lookup FR = 1) */
  var APPLE_PT = ''; /* jeton fournisseur des liens de campagne App Store Connect (facultatif) : active le suivi ct= */

  var PAQUET = 'com.ovyragame.app';
  var APPLE = 'https://apps.apple.com/app/ovyra/id6839253724';
  /* Liste « Préviens-moi » : Supabase, projet « ovyra » (Paris). Clé PUBLIQUE, faite pour être dans une page : elle ne
     permet que d'appeler inscrire_iphone() et nb_inscrits_iphone() ; personne ne peut lire les adresses depuis Internet. */
  var SUPA = 'https://otvdudumzgefssojmmii.supabase.co';
  var CLE = 'sb_publishable_tXhgbn7yoD_vogvzb18WqQ_RZO-VmIH';
  /* Fuseaux des 27 pays de l'UE + outre-mer français (même App Store que la France) */
  var UE = ['Europe/Paris', 'Europe/Brussels', 'Europe/Luxembourg', 'Europe/Berlin', 'Europe/Busingen', 'Europe/Madrid',
    'Atlantic/Canary', 'Africa/Ceuta', 'Europe/Rome', 'Europe/Amsterdam', 'Europe/Vienna', 'Europe/Lisbon',
    'Atlantic/Madeira', 'Atlantic/Azores', 'Europe/Dublin', 'Europe/Athens', 'Europe/Helsinki', 'Europe/Mariehamn',
    'Europe/Stockholm', 'Europe/Copenhagen', 'Europe/Warsaw', 'Europe/Prague', 'Europe/Bratislava', 'Europe/Budapest',
    'Europe/Ljubljana', 'Europe/Zagreb', 'Europe/Bucharest', 'Europe/Sofia', 'Europe/Vilnius', 'Europe/Riga',
    'Europe/Tallinn', 'Europe/Malta', 'Asia/Nicosia', 'Asia/Famagusta', 'Europe/Nicosia',
    'America/Guadeloupe', 'America/Martinique', 'America/Cayenne', 'America/St_Barthelemy', 'America/Marigot',
    'America/Miquelon', 'Indian/Reunion', 'Indian/Mayotte', 'Pacific/Tahiti', 'Pacific/Marquesas', 'Pacific/Gambier',
    'Pacific/Noumea', 'Pacific/Wallis'];

  /* ---------- Qui visite, et vers où l'envoyer ---------- */
  var q = new URLSearchParams(location.search);
  var ua = navigator.userAgent || '';
  var propre = function (v) { return (v || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 30); };
  var source = propre(q.get('s')) || propre(document.body.getAttribute('data-source'));
  var support = propre(q.get('m'));
  var campagne = propre(q.get('c'));
  if (!source) {
    var r = document.referrer || '';
    source = /Instagram/i.test(ua) || /instagram\./i.test(r) ? 'instagram'
      : /musical_ly|Bytedance|TikTok/i.test(ua) || /tiktok\./i.test(r) ? 'tiktok'
      : /FBAN|FBAV|FB_IAB/i.test(ua) || /facebook\./i.test(r) ? 'facebook'
      : /Snapchat/i.test(ua) ? 'snapchat'
      : /youtube|youtu\.be/i.test(r) ? 'youtube'
      : 'direct';
    support = support || 'lien';
  }
  support = support || 'bio';
  var suivi = 'utm_source=' + source + '&utm_medium=' + support + (campagne ? '&utm_campaign=' + campagne : '');
  var play = 'https://play.google.com/store/apps/details?id=' + PAQUET + (source === 'site' ? '' : '&listing=reseaux')
    + '&referrer=' + encodeURIComponent(suivi);
  var apple = APPLE_PT ? APPLE + '?pt=' + APPLE_PT + '&ct=' + source + (campagne ? '-' + campagne : '') + '&mt=8' : APPLE;
  var android = /Android/i.test(ua);
  var ios = !android && (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
  var fuseau = '';
  try { fuseau = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var iphoneDispo = IPHONE_EUROPE_OUVERT || UE.indexOf(fuseau) < 0;
  var cible = android ? play : (ios && iphoneDispo ? apple : '');

  /* ---------- Écran ---------- */
  var zone = document.getElementById('zone'), etat = document.getElementById('etat');
  if (!zone || !etat) return;
  zone.textContent = '';
  function el(tag, classe, texte) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texte) e.textContent = texte;
    return e;
  }
  function bouton(texte, url, second) {
    var a = el('a', 'bouton' + (second ? ' second' : ''), texte); a.href = url; zone.appendChild(a);
  }
  function lien(texte, url) { var a = el('a', null, texte); a.href = url; return a; }
  function memoire(v) { try { if (v) localStorage.setItem('ovyra_previens_moi', '1'); return localStorage.getItem('ovyra_previens_moi') === '1'; } catch (e) { return false; } }

  function merci(carte, deja) {
    carte.textContent = '';
    carte.appendChild(el('strong', 'titre ok', deja ? '✅ Tu es déjà sur la liste' : '✅ C’est noté !'));
    carte.appendChild(el('p', null, 'Tu recevras un seul e-mail : le jour de la sortie d’Ovyra sur iPhone.'));
    carte.appendChild(el('p', null, 'En attendant, abonne-toi au compte pour ne rien rater 🔔'));
  }

  function previensMoi() {
    var carte = el('div', 'carte');
    zone.appendChild(carte);
    if (memoire()) { merci(carte, true); return; }
    carte.appendChild(el('strong', 'titre', '🍎 Bientôt sur iPhone !'));
    carte.appendChild(el('p', null, 'Ovyra n’est pas encore sorti sur l’App Store chez toi.'));
    carte.appendChild(el('p', null, 'Laisse ton e-mail : on te prévient le jour de la sortie.'));
    var f = el('form');
    var champ = el('input');
    champ.type = 'email'; champ.name = 'email'; champ.required = true; champ.maxLength = 254;
    champ.autocomplete = 'email'; champ.inputMode = 'email'; champ.placeholder = 'ton@email.fr';
    champ.setAttribute('autocapitalize', 'off'); champ.setAttribute('aria-label', 'Ton adresse e-mail');
    var piege = el('input', 'piege');
    piege.type = 'text'; piege.name = 'zz_champ'; piege.tabIndex = -1; piege.autocomplete = 'off';
    piege.setAttribute('aria-hidden', 'true');
    var envoyer = el('button', 'bouton', '🔔 Préviens-moi');
    envoyer.type = 'submit';
    var msg = el('p', 'msg');
    f.appendChild(champ); f.appendChild(piege); f.appendChild(envoyer); f.appendChild(msg);
    carte.appendChild(f);
    var mention = el('p', 'mention', 'Un seul e-mail, le jour de la sortie. Ton adresse ne sert à rien d’autre et elle est effacée juste après. ');
    mention.appendChild(lien('Confidentialité', '/confidentialite/#prevenir'));
    carte.appendChild(mention);

    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      msg.textContent = '';
      var email = champ.value.trim().toLowerCase();
      if (email.length < 6 || email.length > 254 || !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(email)) {
        msg.textContent = 'Vérifie ton adresse e-mail 🙂'; champ.focus(); return;
      }
      if (piege.value) { merci(carte); return; }   /* robot : on fait semblant */
      envoyer.disabled = true; envoyer.textContent = 'Envoi…';
      var stop = typeof AbortController === 'function' ? new AbortController() : null;
      var minuteur = setTimeout(function () { if (stop) stop.abort(); }, 12000);
      fetch(SUPA + '/rest/v1/rpc/inscrire_iphone', {
        method: 'POST',
        headers: { 'apikey': CLE, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_email: email, p_source: source }),
        signal: stop ? stop.signal : undefined
      }).then(function (r) {
        clearTimeout(minuteur);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        memoire(true); merci(carte);
      }).catch(function () {
        clearTimeout(minuteur);
        envoyer.disabled = false; envoyer.textContent = '🔔 Préviens-moi';
        msg.textContent = 'Oups, ça n’a pas marché. Réessaie dans un instant.';
      });
    });
  }

  if (android) {
    etat.textContent = 'Ouverture de Google Play…';
    bouton('Télécharger sur Google Play', play);
  } else if (ios && iphoneDispo) {
    etat.textContent = 'Ouverture de l’App Store…';
    bouton('Télécharger sur l’App Store', apple);
  } else if (ios) {
    previensMoi();
    var p = el('p', 'petit'); p.appendChild(lien('Tu n’es pas en Europe ? Ouvre l’App Store', apple)); zone.appendChild(p);
  } else {
    bouton('Télécharger sur Google Play', play);
    if (iphoneDispo) bouton('Télécharger sur l’App Store', apple, true);
    else previensMoi();
  }

  /* ---------- Départ vers le store ----------
     JAMAIS pendant la lecture de la page : lancée dans le <head>, la redirection arrête le navigateur avant le <body>
     (mesuré : page vide au retour du store, sans bouton de secours). Ici l'écran est construit ; on part dès que
     l'icône est chargée, ou au bout de 0,4 s. */
  if (cible) {
    var parti = false;
    var partir = function () { if (parti) return; parti = true; try { location.replace(cible); } catch (e) {} };
    if (document.readyState === 'complete') partir();
    else { window.addEventListener('load', partir); setTimeout(partir, 400); }
    setTimeout(function () { etat.textContent = 'Rien ne s’ouvre ? Touche le bouton :'; }, 2500);
  }
})();

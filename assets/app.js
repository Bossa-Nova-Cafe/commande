/* Bossa Nova — page de commande. Rien à modifier ici : la carte est dans menu.js,
   les réglages dans config.js. */
(function () {
  "use strict";

  var M = window.BOSSA_MENU || { sections: [], creneaux: [] };
  var C = window.BOSSA_CONFIG || {};
  var FRAIS = typeof M.frais_livraison === "number" ? M.frais_livraison : 0;

  var R = M.retrait || {};
  var PREP = typeof R.preparation === "number" ? R.preparation : 10;
  var PAS = typeof R.pas === "number" ? R.pas : 15;
  var MARGE = typeof R.derniere === "number" ? R.derniere : 15;
  var PASTILLES = typeof R.pastilles === "number" ? R.pastilles : 6;
  var AVANCE = typeof R.jours_avance === "number" ? R.jours_avance : 30;
  var HOR = R.horaires || {};
  var EXC = (R.exceptions && typeof R.exceptions === "object") ? R.exceptions : {};

  var LANGUES = ["fr", "de", "it", "en", "pt"];
  /* Le portugais du site est celui du Brésil : le bouton porte BR, et la page
     s'annonce en pt-BR aux navigateurs et aux lecteurs d'écran. */
  var ETIQUETTES = { pt: "BR" };
  var BALISES = { pt: "pt-BR" };
  var I = window.BOSSA_I18N || { fr: {} };

  function langueDepart() {
    try {
      var gardee = localStorage.getItem("bossa_langue");
      if (gardee && I[gardee]) return gardee;
    } catch (e) {}
    var nav = (navigator.language || "fr").slice(0, 2).toLowerCase();
    return I[nav] ? nav : "fr";
  }

  var etat = {
    mode: C.retrait === false ? "livraison" : "retrait",
    creneau: null,
    heure: null,        // retrait : minutes depuis minuit, ou "asap"
    date: null,         // retrait : "AAAA-MM-JJ" si le client a choisi un jour
    jourRetrait: null,  // le jour auquel ces heures se rapportent
    panier: {},
    langue: langueDepart()
  };

  /* Un texte traduit. {frais}, {km}, {plat} sont remplacés au passage. */
  function T(cle, vars) {
    var d = I[etat.langue] || I.fr;
    var txt = (d && d[cle] != null) ? d[cle] : (I.fr[cle] != null ? I.fr[cle] : cle);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        txt = txt.split("{" + k + "}").join(vars[k]);
      });
    }
    return txt;
  }

  /* Les notes de la carte restent écrites en français dans menu.js :
     on cherche leur traduction, sinon on garde l'original. */
  /* La composition s'affiche traduite si elle l'est, sinon en français :
     un plat ajouté sans traduction reste lisible plutôt que vide. */
  function composition(p) {
    if (etat.langue === "fr") return p.desc || "";
    var t = p.trad && p.trad[etat.langue];
    return (t && String(t).trim()) ? t : (p.desc || "");
  }

  /* --- promotions ---------------------------------------------------------
     Une promotion vit sur une catégorie (toutes les pizzas) ou sur un seul
     produit, qui l'emporte alors sur celle de sa catégorie. Montant en francs
     ou pourcentage, avec des dates facultatives : sans date elle court jusqu'à
     ce qu'on la retire, avec dates elle s'allume et s'éteint toute seule. */

  function deuxChiffres(n) { return (n < 10 ? "0" : "") + n; }
  function dateDuJour() {
    var d = new Date();
    return d.getFullYear() + "-" + deuxChiffres(d.getMonth() + 1) + "-" + deuxChiffres(d.getDate());
  }

  /* Le rabais des invendus se juge au moment du RETRAIT, pas à celui de la
     commande : sans cela, on commanderait à 20h45 pour le lendemain matin et
     on emporterait la remise du soir sur des croissants frais. Tant que le
     client n'a rien choisi, on se place à l'instant présent. */
  function momentRetrait() {
    var maintenant = new Date();
    var jour = etat.jourRetrait ? new Date(etat.jourRetrait.getTime()) : maintenant;
    var min = null;

    if (etat.mode === "livraison" && etat.creneau) {
      var m = /^(\d{1,2})[:h.](\d{2})/.exec(etat.creneau);
      if (m) min = Number(m[1]) * 60 + Number(m[2]);
    } else if (typeof etat.heure === "number") {
      min = etat.heure;
    } else if (etat.heure === "asap") {
      min = maintenant.getHours() * 60 + maintenant.getMinutes() + PREP;
      jour = maintenant;
    }

    if (min === null) {
      /* Aucune heure choisie : si le retrait vise aujourd'hui, on se place à
         l'instant présent ; s'il vise un autre jour, à l'ouverture de ce
         jour-là — c'est le créneau le plus tôt que le client pourra prendre. */
      if (enISO(jour) === enISO(maintenant)) {
        min = maintenant.getHours() * 60 + maintenant.getMinutes();
      } else {
        var h = plageDuJour(jour);
        var m2 = h && /^(\d{1,2}):(\d{2})$/.exec(h[0]);
        min = m2 ? Number(m2[1]) * 60 + Number(m2[2]) : 0;
      }
    }
    if (min >= 1440) min = 1439;

    return {
      date: enISO(jour),
      jourSemaine: jour.getDay(),
      heure: deuxChiffres(Math.floor(min / 60)) + ":" + deuxChiffres(min % 60)
    };
  }

  /* Fenêtre horaire quotidienne. « des » seul court jusqu'à minuit ; si l'heure
     de fin précède celle de début, la fenêtre enjambe la nuit. */
  function dansLaFenetre(pr, h) {
    if (!pr.des && !pr.jusqua) return true;
    var debut = pr.des || "00:00";
    var fin = pr.jusqua || "23:59";
    return debut <= fin ? (h >= debut && h <= fin) : (h >= debut || h <= fin);
  }

  function promoActive(pr) {
    if (!pr || typeof pr.valeur !== "number" || !(pr.valeur > 0)) return null;
    var m = momentRetrait();
    if (pr.du && m.date < pr.du) return null;
    if (pr.au && m.date > pr.au) return null;
    if (pr.jours && pr.jours.length && pr.jours.indexOf(m.jourSemaine) < 0) return null;
    if (!dansLaFenetre(pr, m.heure)) return null;
    return pr;
  }

  /* Une catégorie ou un produit peut porter plusieurs règles — le rabais du
     soir n'a pas la même heure le dimanche, qui ferme plus tôt. La première
     règle active l'emporte, dans l'ordre où elles sont écrites. */
  function reglesDe(x) {
    var r = [];
    if (x && x.promos && x.promos.length) r = r.concat(x.promos);
    if (x && x.promo) r.push(x.promo);
    return r;
  }

  function premiereActive(regles) {
    for (var i = 0; i < regles.length; i++) {
      var a = promoActive(regles[i]);
      if (a) return a;
    }
    return null;
  }

  /* « sansPromo » met un produit à l'abri des promotions de sa catégorie —
     les combos ne suivent pas le rabais du soir. Une promotion posée sur le
     produit lui-même reste possible et l'emporte toujours. */
  function promoDe(p, sec) {
    var sienne = premiereActive(reglesDe(p));
    if (sienne) return sienne;
    if (p && p.sansPromo) return null;
    return premiereActive(reglesDe(sec));
  }

  /* Rend le prix remisé, ou null si la promotion ne s'applique pas.
     Arrondi au multiple de cinq centimes, comme à la caisse. */
  function prixRemise(p, sec) {
    var pr = promoDe(p, sec);
    if (!pr || typeof p.prix !== "number") return null;
    var n = pr.type === "pct" ? p.prix * (1 - pr.valeur / 100) : p.prix - pr.valeur;
    n = Math.round(n * 20) / 20;
    if (!(n > 0) || n >= p.prix) return null;
    return n;
  }

  function prixCourant(p, sec) {
    var r = prixRemise(p, sec);
    return r == null ? p.prix : r;
  }

  function etiquettePromo(pr) {
    var v = Math.round(pr.valeur * 100) / 100;
    return "−" + v + (pr.type === "pct" ? " %" : " CHF");
  }

  /* Une promotion qui s'allume à 19h00 doit s'allumer pour quelqu'un dont la
     page est restée ouverte depuis 18h30 : on programme le réveil au prochain
     basculement, on redessine la carte et on réévalue le panier. */
  function prochainsBasculements() {
    var heures = [];
    M.sections.forEach(function (sec) {
      var sources = reglesDe(sec);
      (sec.plats || []).forEach(function (p) { sources = sources.concat(reglesDe(p)); });
      sources.forEach(function (pr) {
        if (pr.des) heures.push(pr.des);
        if (pr.jusqua) heures.push(pr.jusqua);
      });
    });
    return heures;
  }

  function programmerBasculement() {
    var heures = prochainsBasculements();
    if (!heures.length) return;
    var maintenant = new Date();
    var attente = null;
    heures.forEach(function (h) {
      var m = /^(\d{1,2}):(\d{2})$/.exec(h);
      if (!m) return;
      var cible = new Date(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate(),
                           Number(m[1]), Number(m[2]), 2, 0);
      if (cible <= maintenant) cible = new Date(cible.getTime() + 86400000);
      var d = cible - maintenant;
      if (attente === null || d < attente) attente = d;
    });
    if (attente === null) return;
    setTimeout(function () {
      rafraichirPanier();
      dessinerCarte();
      dessinerPanier();
      programmerBasculement();
    }, Math.min(attente, 86400000));
  }

  /* Les horaires du pied de page sont fabriqués à partir de menu.js, et non
     recopiés dans chaque langue : une correction d'horaire ne peut plus mentir
     en bas de page. Les jours consécutifs de même horaire sont regroupés. */
  function horairesPied() {
    var d = I[etat.langue] || I.fr;
    var noms = d.jours_noms || I.fr.jours_noms;
    var sep = d.heure_sep || ":";
    var suffixe = d.jours_suffixe || "";
    var ferme = d.jours_ferme || "fermé";
    var H = (M.retrait && M.retrait.horaires) || {};
    var groupes = [];
    [1, 2, 3, 4, 5, 6, 0].forEach(function (j) {
      var h = H[String(j)];
      var cle = (h && h.length === 2) ? h[0] + "|" + h[1] : "";
      var dernier = groupes[groupes.length - 1];
      if (dernier && dernier.cle === cle) { dernier.fin = j; return; }
      groupes.push({ cle: cle, debut: j, fin: j, h: h });
    });
    /* « Lundi – vendredi » en français, mais « Montag – Freitag » en allemand :
       seules certaines langues mettent le second jour en minuscule. */
    var bas = d.jours_bas === true;
    return groupes.map(function (g) {
      var second = bas ? noms[g.fin].charAt(0).toLowerCase() + noms[g.fin].slice(1) : noms[g.fin];
      var libelle = g.debut === g.fin ? noms[g.debut] : noms[g.debut] + " – " + second;
      if (!g.h) return libelle + " " + ferme;
      return libelle + " " + g.h[0].split(":").join(sep)
             + " – " + g.h[1].split(":").join(sep) + suffixe;
    });
  }

  /* Les jours à part des trente prochains jours s'affichent sous les horaires :
     un client doit savoir que le café est fermé le 25 avant de se déplacer. */
  function exceptionsProches() {
    var d = I[etat.langue] || I.fr;
    var sep = d.heure_sep || ":";
    var suffixe = d.jours_suffixe || "";
    var ferme = d.jours_ferme || "fermé";
    var loc = { pt: "pt-BR", fr: "fr-CH", de: "de-CH", it: "it-CH", en: "en-GB" }[etat.langue] || "fr-CH";
    var auj = new Date(); auj.setHours(0, 0, 0, 0);
    var fin = new Date(auj.getTime() + 30 * 86400000);

    return Object.keys(EXC).sort().map(function (iso) {
      var j = depuisISO(iso);
      if (!j || j < auj || j > fin) return null;
      var quand;
      try {
        quand = j.toLocaleDateString(loc, { day: "numeric", month: "long" });
        /* En français on écrit « 1er janvier », pas « 1 janvier ». */
        if (loc.indexOf("fr") === 0 && j.getDate() === 1) quand = quand.replace(/^1\b/, "1er");
      } catch (e) { quand = iso; }
      var e = EXC[iso];
      if (!(e && e.length === 2 && e[0] && e[1])) return quand + " " + ferme;
      return quand + " " + e[0].split(":").join(sep) + " – " + e[1].split(":").join(sep) + suffixe;
    }).filter(Boolean);
  }

  function dessinerHorairesPied() {
    var hote = $("#pied-horaires");
    if (!hote) return;
    hote.textContent = "";
    var lignes = horairesPied();
    var apart = exceptionsProches();
    lignes.forEach(function (ligne, i) {
      if (i) hote.appendChild(document.createElement("br"));
      hote.appendChild(document.createTextNode(ligne));
    });
    if (apart.length) {
      hote.appendChild(document.createElement("br"));
      var bloc = el("span", "jours-apart");
      apart.forEach(function (ligne, i) {
        if (i) bloc.appendChild(document.createElement("br"));
        bloc.appendChild(document.createTextNode(ligne));
      });
      hote.appendChild(bloc);
    }
  }

  /* Toute modification du créneau passe par dessinerEncadre : on y réévalue
     les prix, pour que la carte affiche ceux de l'heure de retrait choisie. */
  var dansEncadre = false;
  function repercuterCreneau() {
    if (dansEncadre) return;
    dansEncadre = true;
    try { rafraichirPanier(); dessinerCarte(); } finally { dansEncadre = false; }
  }

  function note(fr) {
    if (!fr) return "";
    var d = I[etat.langue];
    return (d && d.notes && d.notes[fr]) ? d.notes[fr] : fr;
  }

  function chf(n) { return "CHF " + n.toFixed(2); }
  function $(s) { return document.querySelector(s); }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  /* --- mémoire locale, best-effort --- */
  function sauver() {
    try { localStorage.setItem("bossa_panier", JSON.stringify(etat.panier)); } catch (e) {}
  }
  function relire() {
    try {
      var v = JSON.parse(localStorage.getItem("bossa_panier") || "{}");
      if (v && typeof v === "object") etat.panier = v;
    } catch (e) {}
    rafraichirPanier();
  }

  /* Le panier survit d'une visite à l'autre dans le navigateur. On relit donc
     ses prix dans la carte à chaque ouverture : une promotion qui commence ou
     qui se termine pendant ce temps ne laisse pas un prix périmé, et un produit
     passé en rupture quitte le panier au lieu d'être commandé pour rien. */
  function rafraichirPanier() {
    var index = {};
    M.sections.forEach(function (sec) {
      (sec.plats || []).forEach(function (p) { index[p.nom] = { p: p, sec: sec }; });
    });
    var change = false;
    Object.keys(etat.panier).forEach(function (nom) {
      var e = index[nom];
      if (!e || !vendable(e.p)) { delete etat.panier[nom]; change = true; return; }
      var np = prixCourant(e.p, e.sec);
      if (etat.panier[nom].prix !== np) { etat.panier[nom].prix = np; change = true; }
    });
    if (change) sauver();
  }

  /* --- carte --- */
  function vendable(p) { return p.dispo !== false && typeof p.prix === "number"; }

  function dessinerCarte() {
    var hote = $("#carte");
    hote.textContent = "";
    var manquants = 0;

    M.sections.forEach(function (sec) {
      var plats = (sec.plats || []).filter(vendable);
      manquants += (sec.plats || []).length - plats.length;
      if (!plats.length) return;

      var bloc = el("section", "bloc");
      var t = el("div", "bloc-titre");
      t.appendChild(el("h2", null, sec.titre));
      if (sec.note) t.appendChild(el("em", null, note(sec.note)));
      bloc.appendChild(t);

      plats.forEach(function (p) {
        var art = el("article", p.photo ? "plat avec-photo" : "plat");
        if (p.photo) {
          var vignette = document.createElement("img");
          vignette.className = "plat-photo";
          vignette.src = p.photo;
          vignette.alt = "";
          vignette.loading = "lazy";
          vignette.decoding = "async";
          vignette.width = 72; vignette.height = 72;
          vignette.addEventListener("error", function () { art.removeChild(vignette); });
          art.appendChild(vignette);
        }
        var remise = prixRemise(p, sec);
        var txt = el("div", "plat-texte");
        var titre3 = el("h3", null, p.nom);
        if (remise != null) {
          titre3.appendChild(el("span", "badge-promo", etiquettePromo(promoDe(p, sec))));
        }
        txt.appendChild(titre3);
        var comp = composition(p);
        if (comp) txt.appendChild(el("p", null, comp));
        art.appendChild(txt);

        var droite = el("div", "plat-prix");
        if (remise != null) {
          var ligneP = el("div", "prix-ligne");
          var ancien = el("s", "prix-avant", chf(p.prix));
          ancien.setAttribute("aria-label", T("prix_avant"));
          ligneP.appendChild(ancien);
          ligneP.appendChild(el("b", "prix-promo", chf(remise)));
          droite.appendChild(ligneP);
        } else {
          droite.appendChild(el("b", null, chf(p.prix)));
        }
        var prixFinal = remise == null ? p.prix : remise;
        var b = el("button", "ajouter", T("ajouter"));
        b.type = "button";
        b.setAttribute("aria-label", T("aria_ajouter", { plat: p.nom }));
        b.addEventListener("click", function () { ajouter(p, prixFinal); });
        droite.appendChild(b);
        art.appendChild(droite);
        bloc.appendChild(art);
      });
      hote.appendChild(bloc);
    });

    if (manquants) {
      console.info("[Bossa Nova] " + manquants + " plat(s) masqué(s) : prix manquant dans menu.js.");
    }
    if (!hote.children.length) {
      hote.appendChild(el("p", "vide", T("carte_vide")));
    }
  }

  /* --- raccourci vers le récapitulatif --- */
  var seuilEntete = 0;

  function majPastille() {
    var bouton = $("#va-panier");
    if (!bouton) return;
    var n = lignes().reduce(function (s, l) { return s + l.qte; }, 0);
    $("#va-panier-nb").textContent = String(n);
    bouton.setAttribute("aria-label", T("aria_panier", { n: n }));
    bouton.hidden = !(n > 0 && window.scrollY > seuilEntete);
  }

  function sauterPastille() {
    var bouton = $("#va-panier");
    if (!bouton || bouton.hidden) return;
    bouton.classList.remove("saute");
    void bouton.offsetWidth;
    bouton.classList.add("saute");
    setTimeout(function () { bouton.classList.remove("saute"); }, 200);
  }

  function brancherPastille() {
    var bouton = $("#va-panier");
    if (!bouton) return;
    var entete = document.querySelector("header");
    seuilEntete = entete ? entete.offsetHeight : 80;

    var enAttente = false;
    function auDefilement() {
      if (enAttente) return;
      enAttente = true;
      requestAnimationFrame(function () { enAttente = false; majPastille(); });
    }
    window.addEventListener("scroll", auDefilement, { passive: true });
    window.addEventListener("resize", function () {
      seuilEntete = entete ? entete.offsetHeight : 80;
      majPastille();
    }, { passive: true });

    bouton.addEventListener("click", function () {
      var cible = document.querySelector("aside");
      if (!cible) return;
      var doux = !(window.matchMedia
        && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      try {
        cible.scrollIntoView({ behavior: doux ? "smooth" : "auto", block: "start" });
      } catch (e) { cible.scrollIntoView(); }
      var titre = cible.querySelector("h2");
      if (titre) {
        titre.setAttribute("tabindex", "-1");
        try { titre.focus({ preventScroll: true }); } catch (e) { titre.focus(); }
      }
    });
  }

  /* --- panier --- */
  function ajouter(p, prix) {
    var l = etat.panier[p.nom];
    etat.panier[p.nom] = {
      nom: p.nom,
      prix: (typeof prix === "number" ? prix : p.prix),
      qte: l ? l.qte + 1 : 1
    };
    sauver(); dessinerPanier(); sauterPastille();
  }
  function bouger(nom, d) {
    var l = etat.panier[nom];
    if (!l) return;
    l.qte += d;
    if (l.qte < 1) delete etat.panier[nom];
    sauver(); dessinerPanier();
  }
  function lignes() { return Object.keys(etat.panier).map(function (k) { return etat.panier[k]; }); }
  function sousTotal() {
    return lignes().reduce(function (s, l) { return s + l.prix * l.qte; }, 0);
  }
  function fraisDus() { return etat.mode === "livraison" ? FRAIS : 0; }

  function dessinerPanier() {
    majPastille();
    var hote = $("#panier");
    hote.textContent = "";
    var ls = lignes();

    if (!ls.length) {
      hote.appendChild(el("p", "vide", T("panier_vide")));
    } else {
      ls.forEach(function (l) {
        var ligne = el("div", "ligne");
        var g = el("span", "ligne-nom");
        var q = el("span", "qte");
        var moins = el("button", null, "–");
        moins.type = "button";
        moins.setAttribute("aria-label", T("aria_retirer", { plat: l.nom }));
        moins.addEventListener("click", function () { bouger(l.nom, -1); });
        var plus = el("button", null, "+");
        plus.type = "button";
        plus.setAttribute("aria-label", T("aria_ajouter", { plat: l.nom }));
        plus.addEventListener("click", function () { bouger(l.nom, 1); });
        q.appendChild(moins);
        q.appendChild(el("span", null, String(l.qte)));
        q.appendChild(plus);
        g.appendChild(q);
        g.appendChild(document.createTextNode(l.nom));
        ligne.appendChild(g);
        ligne.appendChild(el("span", null, chf(l.prix * l.qte)));
        hote.appendChild(ligne);
      });
    }

    var sous = el("div", "sous");
    var l1 = el("div", "ligne");
    l1.appendChild(el("span", null, T("sous_total")));
    l1.appendChild(el("span", null, chf(sousTotal())));
    sous.appendChild(l1);
    var l2 = el("div", "ligne");
    l2.appendChild(el("span", null, etat.mode === "livraison"
      ? T("l_livraison") + (etat.creneau ? " · " + etat.creneau : "")
      : T("l_retrait") + (etat.heure != null ? " · " + heureChoisie() : "")));
    l2.appendChild(el("span", null, etat.mode === "livraison" ? chf(FRAIS) : T("gratuit")));
    sous.appendChild(l2);
    hote.appendChild(sous);

    var tot = el("div", "total");
    tot.appendChild(el("span", null, T("total")));
    tot.appendChild(el("span", null, chf(sousTotal() + fraisDus())));
    hote.appendChild(tot);

    majBouton();
  }

  /* --- heures de retrait --- */

  function enMinutes(txt) {
    var m = String(txt).split(":");
    return parseInt(m[0], 10) * 60 + parseInt(m[1] || "0", 10);
  }
  function enHeure(min, sep) {
    var h = Math.floor(min / 60), m = min % 60;
    return (h < 10 ? "0" : "") + h + (sep || ":") + (m < 10 ? "0" : "") + m;
  }
  function nomJour(date, lang) {
    try {
      return new Intl.DateTimeFormat(lang === "fr" ? "fr-CH" : lang, { weekday: "long" }).format(date);
    } catch (e) { return ""; }
  }

  function deuxChiffres(n) { return (n < 10 ? "0" : "") + n; }
  function enISO(d) {
    return d.getFullYear() + "-" + deuxChiffres(d.getMonth() + 1) + "-" + deuxChiffres(d.getDate());
  }
  function depuisISO(iso) {
    var p = String(iso).split("-");
    return new Date(+p[0], +p[1] - 1, +p[2], 12, 0, 0);   // midi : à l'abri des changements d'heure
  }

  /* Les heures possibles pour un jour donné. On part de l'ouverture, ou de
     maintenant plus le temps de préparation si c'est aujourd'hui, et on
     s'arrête avant la fermeture. */
  /* Jours à part : fêtes et fermetures ponctuelles. Une date inscrite dans
     « exceptions » l'emporte sur l'horaire hebdomadaire ; sa valeur est soit
     une plage ["06:30","19:00"], soit null pour une journée fermée. */
  function plageDuJour(jour) {
    var iso = enISO(jour);
    if (Object.prototype.hasOwnProperty.call(EXC, iso)) {
      var e = EXC[iso];
      return (e && e.length === 2 && e[0] && e[1]) ? e : null;
    }
    return HOR[String(jour.getDay())] || null;
  }

  function heuresDuJour(jour, now) {
    var plage = plageDuJour(jour);
    if (!plage) return { liste: [], toutDeSuite: false, ouverture: 0, ferme: true };
    var ouverture = enMinutes(plage[0]);
    var dernier = enMinutes(plage[1]) - MARGE;
    var premier = ouverture;
    var toutDeSuite = false;
    if (enISO(jour) === enISO(now)) {
      var m = now.getHours() * 60 + now.getMinutes();
      if (m + PREP > ouverture) {
        premier = Math.ceil((m + PREP) / PAS) * PAS;
        toutDeSuite = m >= ouverture && premier <= dernier;
      }
    }
    var liste = [];
    for (var t = premier; t <= dernier; t += PAS) liste.push(t);
    return { liste: liste, toutDeSuite: toutDeSuite, ouverture: ouverture, ferme: false };
  }

  /* Les heures proposées. Sans date choisie, on prend aujourd'hui, ou le
     prochain jour ouvert s'il est trop tard — le client peut commander pour
     demain matin. Avec une date, on s'en tient à ce jour-là : c'est le cas de
     l'apéro ou de l'événement, commandé des jours à l'avance. */
  function heuresRetrait(quand, iso) {
    var now = quand || new Date();
    if (iso) {
      var choisi = depuisISO(iso);
      var h = heuresDuJour(choisi, now);
      return {
        jour: choisi, decalage: Math.round((depuisISO(enISO(choisi)) - depuisISO(enISO(now))) / 86400000),
        liste: h.liste, toutDeSuite: h.toutDeSuite, ouverture: h.ouverture,
        ferme: h.ferme, surDate: true
      };
    }
    for (var d = 0; d < 8; d++) {
      var jour = new Date(now.getTime());
      jour.setDate(jour.getDate() + d);
      var r = heuresDuJour(jour, now);
      if (!r.liste.length) continue;
      return { jour: jour, decalage: d, liste: r.liste, toutDeSuite: r.toutDeSuite,
               ouverture: r.ouverture, ferme: false, surDate: false };
    }
    return { jour: null, decalage: -1, liste: [], toutDeSuite: false, ouverture: 0, ferme: true, surDate: false };
  }

  /* Le point d'entrée de l'affichage : tient compte de la date choisie. */
  function heures(quand) { return heuresRetrait(quand, etat.date); }

  function libelleJour(h, lang) {
    if (h.decalage <= 0) return "";
    if (h.decalage === 1) return lang === "fr" ? "demain" : T("demain");
    /* Au-delà de la semaine, le nom du jour ne suffit plus : on donne la date. */
    if (h.decalage > 6) return dateLongue(h.jour, lang);
    return nomJour(h.jour, lang);
  }

  function dateLongue(date, lang) {
    try {
      return new Intl.DateTimeFormat(lang === "fr" ? "fr-CH" : lang,
        { weekday: "long", day: "numeric", month: "long" }).format(date);
    } catch (e) { return enISO(date); }
  }

  /* L'heure choisie, pour l'affichage client. */
  function heureChoisie() {
    if (etat.heure === "asap") return T("asap_court");
    if (typeof etat.heure !== "number") return "";
    /* Une commande pour un autre jour doit porter son jour dans le panier :
       une heure seule laisserait croire à un retrait du jour. */
    var h = heures();
    var j = libelleJour(h, etat.langue);
    return (j ? j + " " : "") + enHeure(etat.heure, T("heure_sep"));
  }

  /* L'heure choisie, en français, pour le message qui arrive au café. */
  function heureFr() {
    var h = heures();
    if (etat.heure === "asap") return "dès que possible (~" + PREP + " min)";
    if (typeof etat.heure !== "number") return "";
    /* Le café lit cette ligne : au-delà de demain, la date complète, sinon
       le jour suffit. */
    var j = h.decalage > 1 ? dateLongue(h.jour, "fr")
          : (h.decalage === 1 ? "demain" : "");
    return (j ? j + ", " : "") + enHeure(etat.heure, "h");
  }

  /* --- mode et créneaux --- */
  function dessinerModes() {
    var hote = $("#modes");
    hote.textContent = "";
    var choix = [];
    if (C.retrait !== false) choix.push({ id: "retrait", titre: T("mode_retrait"), sous: T("mode_retrait_sous") });
    if (C.livraison !== false) choix.push({ id: "livraison", titre: T("mode_livraison"), sous: T("mode_livraison_sous", { frais: FRAIS.toFixed(2) }) });

    /* Un seul service ouvert : on affiche l information, pas un choix.
       Un bouton seul, impossible à désélectionner, ne sert à rien. */
    var seul = choix.length === 1;

    choix.forEach(function (c) {
      var b = el(seul ? "div" : "button", seul ? "mode seul" : "mode");
      if (seul) {
        b.appendChild(el("b", null, c.titre));
        b.appendChild(el("span", null, c.sous));
        hote.appendChild(b);
        return;
      }
      b.type = "button";
      b.setAttribute("aria-pressed", String(etat.mode === c.id));
      b.appendChild(el("b", null, c.titre));
      b.appendChild(el("span", null, c.sous));
      b.addEventListener("click", function () {
        etat.mode = c.id;
        if (c.id === "retrait") etat.creneau = null;
        if (c.id === "livraison") etat.heure = null;
        dessinerModes(); dessinerEncadre(); dessinerPanier();
      });
      hote.appendChild(b);
    });
  }

  /* Choisir un jour. Pour l'apéro et l'événement, commandés à l'avance :
     le champ date du téléphone fait le calendrier, traduit par le système. */
  function blocDate(h) {
    var zone = el("div", "apero");
    var p = el("p");
    p.appendChild(el("strong", null, T("date_fort") + " "));
    p.appendChild(document.createTextNode(T("date_suite", { jours: AVANCE })));
    zone.appendChild(p);

    var now = new Date();
    var maxi = new Date(now.getTime());
    maxi.setDate(maxi.getDate() + AVANCE);

    var champ = el("input", "date-retrait");
    champ.type = "date";
    champ.min = enISO(now);
    champ.max = enISO(maxi);
    champ.value = etat.date || (h.jour ? enISO(h.jour) : enISO(now));
    champ.setAttribute("aria-label", T("date_label"));
    champ.addEventListener("change", function () {
      if (!champ.value) { etat.date = null; }
      else { etat.date = champ.value; }
      etat.heure = null;               // l'heure d'hier ne vaut rien demain
      dessinerEncadre(); dessinerPanier();
    });
    zone.appendChild(champ);

    if (etat.date) {
      var retour = el("button", "retour-auj", T("date_aujourdhui"));
      retour.type = "button";
      retour.addEventListener("click", function () {
        etat.date = null; etat.heure = null;
        dessinerEncadre(); dessinerPanier();
      });
      zone.appendChild(retour);
    }

    zone.appendChild(el("p", "note-apero", T("date_note")));
    return zone;
  }

  function dessinerEncadre() {
    var hote = $("#encadre");
    hote.textContent = "";
    var box = el("div", "encadre");

    if (etat.mode === "retrait") {
      var p = el("p");
      p.appendChild(el("strong", null, T("train_fort") + " "));
      p.appendChild(document.createTextNode(T("train_suite")));
      box.appendChild(p);

      var h = heures();
      etat.jourRetrait = h.jour;
      /* Le temps passe pendant que le client commande : une heure devenue
         impossible est effacée plutôt que laissée cochée. */
      if (typeof etat.heure === "number" && h.liste.indexOf(etat.heure) < 0) etat.heure = null;
      if (etat.heure === "asap" && !h.toutDeSuite) etat.heure = null;

      if (!h.liste.length) {
        box.appendChild(el("p", "ferme",
          h.surDate ? (h.ferme ? T("date_ferme") : T("date_tard")) : T("ferme")));
      } else {
        if (h.decalage > 0) {
          /* Date choisie par le client : on confirme son jour et la plage.
             Jour trouvé tout seul parce qu'il est trop tard : on explique. */
          box.appendChild(el("p", "ferme", h.surDate
            ? T("date_retenue", {
                jour: libelleJour(h, etat.langue),
                debut: enHeure(h.liste[0], T("heure_sep")),
                fin: enHeure(h.liste[h.liste.length - 1], T("heure_sep"))
              })
            : T("retrait_jour", {
                jour: libelleJour(h, etat.langue),
                heure: enHeure(h.ouverture, T("heure_sep"))
              })));
        }
        box.appendChild(el("p", "quand", T("retrait_quand")));
        var gh = el("div", "creneaux");
        gh.setAttribute("role", "group");
        gh.setAttribute("aria-label", T("aria_heures"));
        if (h.toutDeSuite) {
          var ba = el("button", "asap", T("asap", { min: PREP }));
          ba.type = "button";
          ba.setAttribute("aria-pressed", String(etat.heure === "asap"));
          ba.addEventListener("click", function () {
            etat.heure = "asap"; dessinerEncadre(); dessinerPanier();
          });
          gh.appendChild(ba);
        }
        /* Un café de gare se commande pour tout de suite ou pour bientôt.
           On montre les prochaines heures en boutons ; les suivantes, plus
           rares, restent accessibles dans une liste plutôt qu'en un mur de
           pastilles illisible sur un téléphone. */
        var proches = h.liste.slice(0, PASTILLES);
        var lointaines = h.liste.slice(PASTILLES);
        if (typeof etat.heure === "number" && proches.indexOf(etat.heure) < 0) proches.push(etat.heure);

        proches.forEach(function (min) {
          var bh = el("button", null, enHeure(min, T("heure_sep")));
          bh.type = "button";
          bh.setAttribute("aria-pressed", String(etat.heure === min));
          bh.addEventListener("click", function () {
            etat.heure = min; dessinerEncadre(); dessinerPanier();
          });
          gh.appendChild(bh);
        });
        box.appendChild(gh);

        if (lointaines.length) {
          var sel = el("select", "plus-tard");
          sel.setAttribute("aria-label", T("aria_heures"));
          var vide = el("option", null, T("plus_tard"));
          vide.value = "";
          sel.appendChild(vide);
          lointaines.forEach(function (min) {
            var o = el("option", null, enHeure(min, T("heure_sep")));
            o.value = String(min);
            if (etat.heure === min) o.selected = true;
            sel.appendChild(o);
          });
          sel.addEventListener("change", function () {
            if (!sel.value) return;
            etat.heure = parseInt(sel.value, 10);
            dessinerEncadre(); dessinerPanier();
          });
          box.appendChild(sel);
        }
      }

      box.appendChild(blocDate(h));
    } else {
      box.appendChild(el("p", null, T("livr_rayon", { km: M.rayon_km || 1.5 })));
      var g = el("div", "creneaux");
      g.setAttribute("role", "group");
      g.setAttribute("aria-label", T("aria_creneaux"));
      (M.creneaux || []).forEach(function (h) {
        var cb = el("button", null, h);
        cb.type = "button";
        cb.setAttribute("aria-pressed", String(etat.creneau === h));
        cb.addEventListener("click", function () {
          etat.creneau = h; dessinerEncadre(); dessinerPanier();
        });
        g.appendChild(cb);
      });
      box.appendChild(g);
    }
    hote.appendChild(box);
    basculerChamps();
    repercuterCreneau();
  }

  /* --- langues --- */
  function dessinerLangues() {
    var hote = $("#langues");
    if (!hote) return;
    hote.textContent = "";
    LANGUES.forEach(function (code) {
      if (!I[code]) return;
      var b = el("button", null, ETIQUETTES[code] || code.toUpperCase());
      b.type = "button";
      b.lang = code;
      b.title = I[code].nom;
      if (code === etat.langue) b.setAttribute("aria-current", "true");
      b.addEventListener("click", function () { changerLangue(code); });
      hote.appendChild(b);
    });
  }

  function appliquerTraductions() {
    document.documentElement.lang = BALISES[etat.langue] || etat.langue;
    var titre = I[etat.langue] && I[etat.langue].hero_titre;
    if (titre) document.title = titre + " | Bossa Nova Café, Vevey";

    var noeuds = document.querySelectorAll("[data-t]");
    for (var i = 0; i < noeuds.length; i++) {
      noeuds[i].textContent = T(noeuds[i].getAttribute("data-t"));
    }
    /* Pas de livraison ouverte : le paiement se fait au comptoir, point. */
    if (C.livraison === false) {
      var mp = document.querySelector("[data-t=\"paiement\"]");
      if (mp) mp.textContent = T("paiement_retrait");
    }

    [["nom", "f_nom"], ["tel", "f_tel"], ["adresse", "f_adresse"], ["remarque", "f_remarque"]]
      .forEach(function (paire) {
        var champ = $("#" + paire[0]);
        if (champ) champ.setAttribute("aria-label", T(paire[1]));
      });
    majPastille();
    dessinerHorairesPied();
  }

  function changerLangue(code) {
    if (!I[code]) return;
    etat.langue = code;
    try { localStorage.setItem("bossa_langue", code); } catch (e) {}
    dessinerLangues();
    appliquerTraductions();
    dessinerCarte();
    dessinerModes();
    dessinerEncadre();
    dessinerPanier();
  }

  function basculerChamps() {
    var bloc = $("#champ-adresse");
    if (bloc) bloc.hidden = etat.mode !== "livraison";
  }

  /* --- validation et envoi --- */
  /* Ce qui empêche l'envoi, dit en clair au client. null = tout est bon. */
  function manque() {
    if (!lignes().length) return T("m_panier");
    if (etat.mode === "livraison" && !etat.creneau) return T("m_creneau");
    if (etat.mode === "retrait" && !heures().liste.length) {
      var hv = heures();
      return hv.surDate ? (hv.ferme ? T("date_ferme") : T("date_tard")) : T("ferme");
    }
    if (etat.mode === "retrait" && etat.heure == null) return T("m_heure");
    if (!$("#nom").value.trim()) return T("m_nom");
    if (!$("#tel").value.trim()) return T("m_tel");
    if (etat.mode === "livraison" && !$("#adresse").value.trim()) return T("m_adresse");
    return null;
  }

  function majBouton() {
    var b = $("#payer");
    if (!b) return;
    var pb = manque();
    b.disabled = !!pb;
    b.textContent = etat.mode === "livraison" ? T("btn_livraison") : T("btn_retrait");

    var m = $("#manquant");
    if (m) {
      m.textContent = pb || "";
      m.hidden = !pb;
    }
    /* La confirmation de la commande précédente ne doit pas traîner. */
    var c = $("#confirme");
    if (c) c.hidden = true;
  }

  /* Le client peut commander en cinq langues, mais le message qui arrive
     au café est toujours en français : c'est l'équipe qui le lit. */
  function texteCommande() {
    var t = ["*Commande Bossa Nova*", ""];
    lignes().forEach(function (l) {
      t.push(l.qte + " × " + l.nom + " — " + chf(l.prix * l.qte));
    });
    t.push("");
    t.push("Sous-total : " + chf(sousTotal()));
    if (etat.mode === "livraison") {
      t.push("Livraison : " + chf(FRAIS));
      t.push("Créneau : " + etat.creneau);
      t.push("Adresse : " + $("#adresse").value.trim());
    } else {
      t.push("Retrait au comptoir");
      t.push("Heure : " + heureFr());
    }
    t.push("Total : " + chf(sousTotal() + fraisDus()));
    t.push("");
    t.push("Nom : " + $("#nom").value.trim());
    t.push("Téléphone : " + $("#tel").value.trim());
    var r = $("#remarque").value.trim();
    if (r) t.push("Remarque : " + r);
    return t.join("\n");
  }

  function envoyer() {
    var pb = manque();
    if (pb) { majBouton(); return; }

    if (C.destination === "firebase" && C.firebase && C.firebase.projectId) {
      console.info("[Bossa Nova] destination firebase — brancher l’écriture Firestore ici.");
    }
    var url = "https://wa.me/" + (C.whatsapp || "") + "?text=" + encodeURIComponent(texteCommande());
    window.open(url, "_blank", "noopener");
    etat.panier = {}; sauver(); dessinerPanier();
    $("#confirme").hidden = false;
  }

  /* --- démarrage --- */
  document.addEventListener("DOMContentLoaded", function () {
    relire();
    dessinerLangues();
    appliquerTraductions();
    dessinerCarte();
    dessinerModes();
    dessinerEncadre();
    dessinerPanier();
    brancherPastille();
    majPastille();
    programmerBasculement();
    $("#payer").addEventListener("click", envoyer);
    ["nom", "tel", "adresse"].forEach(function (id) {
      $("#" + id).addEventListener("input", majBouton);
    });
    $("#annee").textContent = String(new Date().getFullYear());
  });

  /* Exposé pour les tests automatiques : deux fonctions de calcul pur, qui ne
     touchent ni au panier ni aux coordonnées du client. Elles permettent de
     vérifier les heures de retrait à n'importe quelle date, sans navigateur. */
  window.BOSSA_TEST = { heuresRetrait: heuresRetrait, enHeure: enHeure, enISO: enISO };

})();

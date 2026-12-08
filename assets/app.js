/* Bossa Nova — page de commande. Rien à modifier ici : la carte est dans menu.js,
   les réglages dans config.js. */
(function () {
  "use strict";

  var M = window.BOSSA_MENU || { sections: [], creneaux: [] };
  var C = window.BOSSA_CONFIG || {};
  var FRAIS = typeof M.frais_livraison === "number" ? M.frais_livraison : 0;

  var LANGUES = ["fr", "en", "de", "pt", "es", "it"];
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
        var art = el("article", "plat");
        var txt = el("div", "plat-texte");
        txt.appendChild(el("h3", null, p.nom));
        if (p.desc) txt.appendChild(el("p", null, p.desc));
        art.appendChild(txt);

        var droite = el("div", "plat-prix");
        droite.appendChild(el("b", null, chf(p.prix)));
        var b = el("button", "ajouter", T("ajouter"));
        b.type = "button";
        b.setAttribute("aria-label", T("aria_ajouter", { plat: p.nom }));
        b.addEventListener("click", function () { ajouter(p); });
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

  /* --- panier --- */
  function ajouter(p) {
    var l = etat.panier[p.nom];
    etat.panier[p.nom] = { nom: p.nom, prix: p.prix, qte: l ? l.qte + 1 : 1 };
    sauver(); dessinerPanier();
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
      : T("l_retrait")));
    l2.appendChild(el("span", null, etat.mode === "livraison" ? chf(FRAIS) : T("gratuit")));
    sous.appendChild(l2);
    hote.appendChild(sous);

    var tot = el("div", "total");
    tot.appendChild(el("span", null, T("total")));
    tot.appendChild(el("span", null, chf(sousTotal() + fraisDus())));
    hote.appendChild(tot);

    majBouton();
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
        dessinerModes(); dessinerEncadre(); dessinerPanier();
      });
      hote.appendChild(b);
    });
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
  }

  /* --- langues --- */
  function dessinerLangues() {
    var hote = $("#langues");
    if (!hote) return;
    hote.textContent = "";
    LANGUES.forEach(function (code) {
      if (!I[code]) return;
      var b = el("button", null, code.toUpperCase());
      b.type = "button";
      b.lang = code;
      b.title = I[code].nom;
      if (code === etat.langue) b.setAttribute("aria-current", "true");
      b.addEventListener("click", function () { changerLangue(code); });
      hote.appendChild(b);
    });
  }

  function appliquerTraductions() {
    document.documentElement.lang = etat.langue;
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

  /* Le client peut commander en six langues, mais le message qui arrive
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
    $("#payer").addEventListener("click", envoyer);
    ["nom", "tel", "adresse"].forEach(function (id) {
      $("#" + id).addEventListener("input", majBouton);
    });
    $("#annee").textContent = String(new Date().getFullYear());
  });
})();

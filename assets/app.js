/* Bossa Nova — page de commande. Rien à modifier ici : la carte est dans menu.js,
   les réglages dans config.js. */
(function () {
  "use strict";

  var M = window.BOSSA_MENU || { sections: [], creneaux: [] };
  var C = window.BOSSA_CONFIG || {};
  var FRAIS = typeof M.frais_livraison === "number" ? M.frais_livraison : 0;

  var etat = {
    mode: C.retrait === false ? "livraison" : "retrait",
    creneau: null,
    panier: {}
  };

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
      if (sec.note) t.appendChild(el("em", null, sec.note));
      bloc.appendChild(t);

      plats.forEach(function (p) {
        var art = el("article", "plat");
        var txt = el("div", "plat-texte");
        txt.appendChild(el("h3", null, p.nom));
        if (p.desc) txt.appendChild(el("p", null, p.desc));
        art.appendChild(txt);

        var droite = el("div", "plat-prix");
        droite.appendChild(el("b", null, chf(p.prix)));
        var b = el("button", "ajouter", "Ajouter");
        b.type = "button";
        b.setAttribute("aria-label", "Ajouter " + p.nom + " au panier");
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
      hote.appendChild(el("p", "vide", "Aucun prix n’est encore renseigné dans menu.js — la carte est vide."));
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
      hote.appendChild(el("p", "vide", "Votre panier est vide. Ajoutez un plat de la carte."));
    } else {
      ls.forEach(function (l) {
        var ligne = el("div", "ligne");
        var g = el("span", "ligne-nom");
        var q = el("span", "qte");
        var moins = el("button", null, "–");
        moins.type = "button";
        moins.setAttribute("aria-label", "Retirer un " + l.nom);
        moins.addEventListener("click", function () { bouger(l.nom, -1); });
        var plus = el("button", null, "+");
        plus.type = "button";
        plus.setAttribute("aria-label", "Ajouter un " + l.nom);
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
    l1.appendChild(el("span", null, "Sous-total"));
    l1.appendChild(el("span", null, chf(sousTotal())));
    sous.appendChild(l1);
    var l2 = el("div", "ligne");
    l2.appendChild(el("span", null, etat.mode === "livraison"
      ? "Livraison" + (etat.creneau ? " · " + etat.creneau : "")
      : "Retrait au comptoir"));
    l2.appendChild(el("span", null, etat.mode === "livraison" ? chf(FRAIS) : "Gratuit"));
    sous.appendChild(l2);
    hote.appendChild(sous);

    var tot = el("div", "total");
    tot.appendChild(el("span", null, "Total"));
    tot.appendChild(el("span", null, chf(sousTotal() + fraisDus())));
    hote.appendChild(tot);

    majBouton();
  }

  /* --- mode et créneaux --- */
  function dessinerModes() {
    var hote = $("#modes");
    hote.textContent = "";
    var choix = [];
    if (C.retrait !== false) choix.push({ id: "retrait", titre: "Retrait au comptoir", sous: "Prêt en 10 minutes · gratuit" });
    if (C.livraison !== false) choix.push({ id: "livraison", titre: "Livraison", sous: "Créneaux fixes · " + chf(FRAIS) });

    choix.forEach(function (c) {
      var b = el("button", "mode");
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
      var b = el("strong", null, "Vous êtes dans le train ? ");
      p.appendChild(b);
      p.appendChild(document.createTextNode(
        "Commandez dix minutes avant Vevey et récupérez au comptoir sans faire la queue."));
      box.appendChild(p);
    } else {
      box.appendChild(el("p", null,
        "Rayon de " + (M.rayon_km || 1.5) + " km autour de la gare. Les tournées partent à heure fixe."));
      var g = el("div", "creneaux");
      g.setAttribute("role", "group");
      g.setAttribute("aria-label", "Choisir un créneau");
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

  function basculerChamps() {
    var bloc = $("#champ-adresse");
    if (bloc) bloc.hidden = etat.mode !== "livraison";
  }

  /* --- validation et envoi --- */
  /* Ce qui empêche l'envoi, dit en clair au client. null = tout est bon. */
  function manque() {
    if (!lignes().length) return "Ajoutez d\u2019abord un plat de la carte.";
    if (etat.mode === "livraison" && !etat.creneau) return "Choisissez une heure de livraison.";
    if (!$("#nom").value.trim()) return "Indiquez votre nom.";
    if (!$("#tel").value.trim()) return "Indiquez votre num\u00e9ro de t\u00e9l\u00e9phone.";
    if (etat.mode === "livraison" && !$("#adresse").value.trim()) return "Indiquez votre adresse de livraison.";
    return null;
  }

  function majBouton() {
    var b = $("#payer");
    if (!b) return;
    var pb = manque();
    b.disabled = !!pb;
    b.textContent = etat.mode === "livraison" ? "Envoyer la commande" : "Commander et venir chercher";

    var m = $("#manquant");
    if (m) {
      m.textContent = pb || "";
      m.hidden = !pb;
    }
    /* La confirmation de la commande précédente ne doit pas traîner. */
    var c = $("#confirme");
    if (c) c.hidden = true;
  }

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

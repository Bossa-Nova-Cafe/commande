/* Carte du Bossa Nova. Mets le prix en francs dans "prix".
   null = le plat ne s'affiche pas encore sur le site.
   "dispo": false = masquer un plat sans le supprimer.
   "trad" = compositions traduites (de, it, en, pt), facultatif :
   sans traduction, la composition française s'affiche quand même.
   "promo" = { type: "chf" ou "pct", valeur, du, au, des, jusqua } sur une catégorie ou
   sur un produit, facultatif. Celle du produit l'emporte sur celle de sa
   catégorie. Sans "du" ni "au", elle court jusqu'à ce qu'on la retire.
   "des" et "jusqua" ("19:00") la limitent à une tranche horaire, chaque jour.
   "jours" ([1,2,3,4,5,6], 0 = dimanche) la limite à certains jours.
   "promos" = plusieurs règles au lieu d'une : la première active l'emporte.

   retrait.exceptions = les jours à part, par date : une plage
   ["06:30","19:00"] pour un horaire particulier, null pour une fermeture.
   Une date inscrite ici l'emporte sur l'horaire hebdomadaire.
   "sansPromo": true sur un produit l'exclut des promotions de sa catégorie.
   "photo" = chemin d'une vignette, facultatif. Un plat sans photo
   s'affiche normalement. Les photos se déposent depuis la page /admin.

   "retrait" règle les heures proposées au client :
     preparation = minutes avant la première heure possible
     pas         = intervalle entre deux heures (15 = quarts d'heure)
     pastilles   = heures montrées en boutons ; le reste va dans la liste
     jours_avance= jusqu'à combien de jours à l'avance on peut commander
     derniere    = minutes avant la fermeture où l'on arrête d'accepter
     horaires    = ouverture par jour, 0 = dimanche … 6 = samedi.
                   Retirer un jour = aucun retrait ce jour-là. */
window.BOSSA_MENU = 
{
  "frais_livraison": 5.9,
  "rayon_km": 1.5,
  "creneaux": [
    "11h45",
    "12h15",
    "12h45",
    "18h45",
    "19h15",
    "19h45"
  ],
  "retrait": {
    "preparation": 10,
    "pastilles": 6,
    "jours_avance": 30,
    "pas": 15,
    "derniere": 15,
    "horaires": {
      "0": [
        "08:00",
        "15:00"
      ],
      "1": [
        "07:00",
        "21:00"
      ],
      "2": [
        "07:00",
        "21:00"
      ],
      "3": [
        "07:00",
        "21:00"
      ],
      "4": [
        "07:00",
        "21:00"
      ],
      "5": [
        "07:00",
        "21:00"
      ],
      "6": [
        "07:00",
        "21:00"
      ]
    },
    "exceptions": {
      "2026-12-25": null,
      "2026-12-31": [
        "07:00",
        "19:00"
      ],
      "2027-01-01": null
    }
  },
  "sections": [
    {
      "titre": "Formules petit-déjeuner",
      "note": "le matin",
      "plats": [
        {
          "nom": "Bom dia (Bonjour)",
          "desc": "Café, espresso ou ristretto + 1 dl de jus d’orange + 1 croissant nature. Valable de 6h à 11h",
          "prix": 6.5,
          "dispo": true,
          "trad": {
            "de": "Kaffee, Espresso oder Ristretto + 1 dl Orangensaft + 1 Croissant. Gültig von 6 bis 11 Uhr",
            "it": "Caffè, espresso o ristretto + 1 dl di succo d’arancia + 1 croissant semplice. Valido dalle 6 alle 11",
            "en": "Coffee, espresso or ristretto + 1 dl orange juice + 1 plain croissant. Valid from 6 to 11 a.m.",
            "pt": "Café, espresso ou ristretto + 1 dl de suco de laranja + 1 croissant simples. Válido das 6h às 11h"
          },
          "photo": "assets/photos/bom-dia-bonjour.jpg"
        },
        {
          "nom": "Café + Croissant",
          "desc": "Café, espresso ou ristretto + 1 croissant nature. Valable de 6h à 8h",
          "prix": 4.5,
          "dispo": true,
          "trad": {
            "de": "Kaffee, Espresso oder Ristretto + 1 Croissant. Gültig von 6 bis 8 Uhr",
            "it": "Caffè, espresso o ristretto + 1 croissant semplice. Valido dalle 6 alle 8",
            "en": "Coffee, espresso or ristretto + 1 plain croissant. Valid from 6 to 8 a.m.",
            "pt": "Café, espresso ou ristretto + 1 croissant simples. Válido das 6h às 8h"
          },
          "photo": "assets/photos/cafe-croissant.jpg"
        }
      ]
    },
    {
      "titre": "Nos formules",
      "note": "toute la journée",
      "plats": [
        {
          "nom": "Brunch brésilien",
          "desc": "Cappuccino, café ou espresso + 1 dl de jus d’orange + une part de gâteau + 2 pães de queijo + un croissant salé (jambon ou salami, avec fromage)",
          "prix": 15.5,
          "dispo": true,
          "photo": "assets/photos/brunch.jpg",
          "trad": {
            "de": "Cappuccino, Kaffee oder Espresso + 1 dl Orangensaft + ein Stück Kuchen + 2 Pães de queijo + ein herzhaftes Croissant (Schinken oder Salami, mit Käse)",
            "it": "Cappuccino, caffè o espresso + 1 dl di succo d’arancia + una fetta di torta + 2 pães de queijo + un croissant salato (prosciutto o salame, con formaggio)",
            "en": "Cappuccino, coffee or espresso + 1 dl orange juice + a slice of cake + 2 pães de queijo + a savoury croissant (ham or salami, with cheese)",
            "pt": "Cappuccino, café ou espresso + 1 dl de suco de laranja + uma fatia de bolo + 2 pães de queijo + um croissant salgado (presunto ou salame, com queijo)"
          }
        },
        {
          "nom": "Pause gourmande",
          "desc": "Un café ou un cappuccino + une part de gâteau ou 2 pães de queijo",
          "prix": 7.5,
          "dispo": true,
          "trad": {
            "de": "Ein Kaffee oder Cappuccino + ein Stück Kuchen oder 2 Pães de queijo",
            "it": "Un caffè o un cappuccino + una fetta di torta o 2 pães de queijo",
            "en": "A coffee or a cappuccino + a slice of cake or 2 pães de queijo",
            "pt": "Um café ou um cappuccino + uma fatia de bolo ou 2 pães de queijo"
          },
          "photo": "assets/photos/pause-gourmande.jpg"
        }
      ]
    },
    {
      "titre": "Snacks brésiliens",
      "note": "",
      "plats": [
        {
          "nom": "Pão de queijo (maison)",
          "desc": "Le pain brésilien au fromage, à base de fécule de manioc",
          "prix": 2,
          "dispo": true,
          "trad": {
            "de": "Das brasilianische Käsebrötchen aus Maniokstärke",
            "it": "Il panino brasiliano al formaggio, a base di amido di manioca",
            "en": "The Brazilian cheese bread, made with cassava starch",
            "pt": "O pãozinho de queijo brasileiro, feito com polvilho"
          },
          "photo": "assets/photos/pao-de-queijo-maison.jpg"
        },
        {
          "nom": "Coxinha au catupiry",
          "desc": "Croustillante, farcie au poulet effiloché et catupiry (fromage)",
          "prix": 5.9,
          "dispo": true,
          "trad": {
            "de": "Knusprig, gefüllt mit zerzupftem Hähnchen und Catupiry (Frischkäse)",
            "it": "Croccante, farcita con pollo sfilacciato e catupiry (formaggio fresco)",
            "en": "Crisp, filled with shredded chicken and catupiry (cream cheese)",
            "pt": "Crocante, recheada com frango desfiado e catupiry"
          },
          "photo": "assets/photos/coxinha-au-catupiry.jpg"
        },
        {
          "nom": "Mini coxinha",
          "desc": "Croustillante, farcie au poulet effiloché",
          "prix": 2.2,
          "dispo": true,
          "trad": {
            "de": "Knusprig, gefüllt mit zerzupftem Hähnchen",
            "it": "Croccante, farcita con pollo sfilacciato",
            "en": "Crisp, filled with shredded chicken",
            "pt": "Crocante, recheada com frango desfiado"
          },
          "photo": "assets/photos/mini-coxinha.jpg"
        },
        {
          "nom": "Empada",
          "desc": "Tourte brésilienne au poulet effiloché",
          "prix": 5.9,
          "dispo": true,
          "trad": {
            "de": "Brasilianische Pastete mit zerzupftem Hähnchen",
            "it": "Tortino brasiliano con pollo sfilacciato",
            "en": "Brazilian pie with shredded chicken",
            "pt": "Empada brasileira de frango desfiado"
          },
          "photo": "assets/photos/empada.jpg"
        },
        {
          "nom": "Pastel jambon & fromage",
          "desc": "Chausson brésilien croustillant, garni de jambon et de fromage fondant",
          "prix": 5.9,
          "dispo": true,
          "trad": {
            "de": "Knusprige brasilianische Teigtasche mit Schinken und geschmolzenem Käse",
            "it": "Fagottino brasiliano croccante, con prosciutto e formaggio fuso",
            "en": "Crisp Brazilian turnover, filled with ham and melted cheese",
            "pt": "Pastel crocante, recheado com presunto e queijo derretido"
          },
          "photo": "assets/photos/pastel-jambon-fromage.jpg"
        },
        {
          "nom": "Combo Festa – 20 pièces",
          "desc": "Un délicieux assortiment de 12 mini coxinhas croustillantes au poulet et de 8 pães de queijo maison. Idéal pour un apéritif aux saveurs du Brésil, à partager entre amis ou en famille. Commande à passer au minimum 24 heures à l’avance.",
          "prix": 35,
          "dispo": true,
          "photo": "assets/photos/combo-festa-20-pieces.jpg",
          "trad": {
            "de": "Eine feine Auswahl aus 12 knusprigen Mini-Coxinhas mit Hähnchen und 8 hausgemachten Pães de queijo. Ideal für einen Apéro mit brasilianischem Geschmack, zum Teilen mit Freunden oder Familie. Bestellung mindestens 24 Stunden im Voraus.",
            "it": "Un delizioso assortimento di 12 mini coxinhas croccanti al pollo e 8 pães de queijo fatti in casa. Ideale per un aperitivo dai sapori del Brasile, da condividere con amici o in famiglia. Ordine da effettuare almeno 24 ore in anticipo.",
            "en": "A delicious assortment of 12 crisp mini coxinhas with chicken and 8 house-made pães de queijo. Perfect for Brazilian-flavoured drinks, to share with friends or family. Orders must be placed at least 24 hours in advance.",
            "pt": "Um delicioso sortido de 12 mini coxinhas crocantes de frango e 8 pães de queijo caseiros. Ideal para um happy hour com sabores do Brasil, para dividir com amigos ou em família. Pedido com no mínimo 24 horas de antecedência."
          },
          "sansPromo": true
        },
        {
          "nom": "Combo Festa Grande – 40 pièces",
          "desc": "Un généreux assortiment de 24 mini coxinhas croustillantes au poulet et catupiry et de 16 pães de queijo maison. Parfait pour vos anniversaires, fêtes et moments conviviaux. Commande à passer au minimum 24 heures à l’avance.",
          "prix": 65,
          "dispo": true,
          "photo": "assets/photos/combo-festa-grande-40-pieces.jpg",
          "trad": {
            "de": "Eine grosszügige Auswahl aus 24 knusprigen Mini-Coxinhas mit Hähnchen und Catupiry und 16 hausgemachten Pães de queijo. Perfekt für Geburtstage, Feste und gesellige Momente. Bestellung mindestens 24 Stunden im Voraus.",
            "it": "Un generoso assortimento di 24 mini coxinhas croccanti al pollo e catupiry e 16 pães de queijo fatti in casa. Perfetto per compleanni, feste e momenti in compagnia. Ordine da effettuare almeno 24 ore in anticipo.",
            "en": "A generous assortment of 24 crisp mini coxinhas with chicken and catupiry and 16 house-made pães de queijo. Perfect for birthdays, parties and get-togethers. Orders must be placed at least 24 hours in advance.",
            "pt": "Um sortido generoso de 24 mini coxinhas crocantes de frango com catupiry e 16 pães de queijo caseiros. Perfeito para aniversários, festas e momentos entre amigos. Pedido com no mínimo 24 horas de antecedência."
          },
          "sansPromo": true
        }
      ],
      "promos": [
        {
          "type": "pct",
          "valeur": 40,
          "des": "19:00",
          "jours": [
            1,
            2,
            3,
            4,
            5,
            6
          ]
        },
        {
          "type": "pct",
          "valeur": 40,
          "des": "13:30",
          "jours": [
            0
          ]
        }
      ]
    },
    {
      "titre": "Focaccias",
      "note": "",
      "plats": [
        {
          "nom": "Focaccia jambon & fromage",
          "desc": "Jambon cuit, mozzarella, tomates",
          "prix": 8.9,
          "dispo": true,
          "trad": {
            "de": "Gekochter Schinken, Mozzarella, Tomaten",
            "it": "Prosciutto cotto, mozzarella, pomodori",
            "en": "Cooked ham, mozzarella, tomatoes",
            "pt": "Presunto cozido, mussarela, tomate"
          },
          "photo": "assets/photos/focaccia-jambon-fromage.jpg"
        },
        {
          "nom": "Focaccia végétarienne",
          "desc": "Mozzarella, tomates & pesto",
          "prix": 7.9,
          "dispo": true,
          "trad": {
            "de": "Mozzarella, Tomaten & Pesto",
            "it": "Mozzarella, pomodori e pesto",
            "en": "Mozzarella, tomatoes & pesto",
            "pt": "Mussarela, tomate e pesto"
          },
          "photo": "assets/photos/focaccia-vegetarienne.jpg"
        },
        {
          "nom": "Focaccia piccante",
          "desc": "Salami piquant, mozzarella, tomates",
          "prix": 8.9,
          "dispo": true,
          "trad": {
            "de": "Scharfe Salami, Mozzarella, Tomaten",
            "it": "Salame piccante, mozzarella, pomodori",
            "en": "Spicy salami, mozzarella, tomatoes",
            "pt": "Salame picante, mussarela, tomate"
          },
          "photo": "assets/photos/focaccia-piccante.jpg"
        },
        {
          "nom": "Focaccia salami",
          "desc": "Salami italien, mozzarella, tomates",
          "prix": 8.9,
          "dispo": true,
          "trad": {
            "de": "Italienische Salami, Mozzarella, Tomaten",
            "it": "Salame italiano, mozzarella, pomodori",
            "en": "Italian salami, mozzarella, tomatoes",
            "pt": "Salame italiano, mussarela, tomate"
          },
          "photo": "assets/photos/focaccia-salami.jpg"
        }
      ]
    },
    {
      "titre": "Pizzas",
      "note": "sur une base de pinsa romana",
      "plats": [
        {
          "nom": "Margherita",
          "desc": "Tomates cerises, mozzarella",
          "prix": 14.9,
          "dispo": true,
          "trad": {
            "de": "Kirschtomaten, Mozzarella",
            "it": "Pomodorini, mozzarella",
            "en": "Cherry tomatoes, mozzarella",
            "pt": "Tomate-cereja, mussarela"
          },
          "promo": {
            "type": "chf",
            "valeur": 5,
            "du": "2026-12-20",
            "au": "2027-02-28"
          }
        },
        {
          "nom": "Jambon",
          "desc": "Tomates cerises, mozzarella, jambon",
          "prix": 15.9,
          "dispo": true,
          "trad": {
            "de": "Kirschtomaten, Mozzarella, Schinken",
            "it": "Pomodorini, mozzarella, prosciutto cotto",
            "en": "Cherry tomatoes, mozzarella, ham",
            "pt": "Tomate-cereja, mussarela, presunto"
          },
          "promo": {
            "type": "chf",
            "valeur": 5,
            "du": "2026-12-20",
            "au": "2027-02-28"
          }
        },
        {
          "nom": "Dolce Crudo",
          "desc": "Tomates cerises, mozzarella, jambon cru",
          "prix": 16.9,
          "dispo": true,
          "trad": {
            "de": "Kirschtomaten, Mozzarella, Rohschinken",
            "it": "Pomodorini, mozzarella, prosciutto crudo",
            "en": "Cherry tomatoes, mozzarella, cured ham",
            "pt": "Tomate-cereja, mussarela, presunto cru"
          },
          "promo": {
            "type": "chf",
            "valeur": 5,
            "du": "2026-12-20",
            "au": "2027-02-28"
          }
        },
        {
          "nom": "Diavola",
          "desc": "Tomates cerises, mozzarella, salami piquant",
          "prix": 17.9,
          "dispo": true,
          "trad": {
            "de": "Kirschtomaten, Mozzarella, scharfe Salami",
            "it": "Pomodorini, mozzarella, salame piccante",
            "en": "Cherry tomatoes, mozzarella, spicy salami",
            "pt": "Tomate-cereja, mussarela, salame picante"
          },
          "promo": {
            "type": "chf",
            "valeur": 5,
            "du": "2026-12-20",
            "au": "2027-02-28"
          }
        },
        {
          "nom": "Burrata Royale",
          "desc": "Mozzarella, burrata, confiture de figues, jambon cru",
          "prix": 18.9,
          "dispo": true,
          "trad": {
            "de": "Mozzarella, Burrata, Feigenkonfitüre, Rohschinken",
            "it": "Mozzarella, burrata, confettura di fichi, prosciutto crudo",
            "en": "Mozzarella, burrata, fig jam, cured ham",
            "pt": "Mussarela, burrata, geleia de figo, presunto cru"
          },
          "promo": {
            "type": "chf",
            "valeur": 5,
            "du": "2026-12-20",
            "au": "2027-02-28"
          }
        }
      ]
    },
    {
      "titre": "Nos plats signature",
      "note": "recettes traditionnelles, préparées maison",
      "plats": [
        {
          "nom": "Feijoada",
          "desc": "Le plat national. Haricots noirs mijotés avec de la viande de porc, riz blanc, farofa (farine de manioc grillée), feuilles de chou sautées et tranches d’orange",
          "prix": 25,
          "dispo": true,
          "photo": "assets/photos/feijoada.jpg",
          "trad": {
            "de": "Das Nationalgericht. Schwarze Bohnen mit Schweinefleisch geschmort, weisser Reis, Farofa (geröstetes Maniokmehl), gedünsteter Kohl und Orangenschnitze",
            "it": "Il piatto nazionale. Fagioli neri stufati con carne di maiale, riso bianco, farofa (farina di manioca tostata), cavolo saltato e fette d’arancia",
            "en": "The national dish. Black beans slow-cooked with pork, white rice, farofa (toasted cassava flour), sautéed collard greens and orange slices",
            "pt": "O prato nacional. Feijão-preto cozido com carne de porco, arroz branco, farofa, couve refogada e fatias de laranja"
          }
        },
        {
          "nom": "Carne Maluca — Bœuf effiloché",
          "desc": "Une spécialité du Minas Gerais. Bœuf mijoté lentement, effiloché et cuisiné maison avec oignons, poivrons et épices. Servi au choix avec du riz blanc ou dans une focaccia",
          "prix": 22,
          "dispo": true,
          "photo": "assets/photos/carne-maluca.jpg",
          "trad": {
            "de": "Eine Spezialität aus Minas Gerais. Langsam geschmortes Rindfleisch, zerzupft und hausgemacht mit Zwiebeln, Peperoni und Gewürzen. Wahlweise mit weissem Reis oder in einer Focaccia",
            "it": "Una specialità del Minas Gerais. Manzo stufato lentamente, sfilacciato e cucinato in casa con cipolle, peperoni e spezie. Servito a scelta con riso bianco o in una focaccia",
            "en": "A speciality from Minas Gerais. Beef slow-cooked, shredded and prepared in-house with onions, peppers and spices. Served with white rice or in a focaccia",
            "pt": "Uma especialidade de Minas Gerais. Carne cozida lentamente, desfiada e preparada em casa com cebola, pimentão e temperos. Servida com arroz branco ou na focaccia"
          }
        },
        {
          "nom": "Stroganoff de poulet à la brésilienne",
          "desc": "Le grand classique familial. Émincé de poulet en sauce crème & tomate, riz blanc et fines pommes de terre croustillantes",
          "prix": 20.5,
          "dispo": true,
          "photo": "assets/photos/stroganoff.jpg",
          "trad": {
            "de": "Der grosse Familienklassiker. Hähnchenstreifen in Rahm-Tomaten-Sauce, weisser Reis und feine knusprige Kartoffelstifte",
            "it": "Il grande classico di famiglia. Straccetti di pollo in salsa di panna e pomodoro, riso bianco e patate a fiammifero croccanti",
            "en": "The great family classic. Strips of chicken in a cream and tomato sauce, white rice and fine crisp potato sticks",
            "pt": "O grande clássico da família. Frango em tiras ao molho de creme e tomate, arroz branco e batata palha"
          }
        }
      ]
    },
    {
      "titre": "Pâtes & risottos",
      "note": "portions de 300 à 350 g",
      "plats": [
        {
          "nom": "Spaghetti à la carbonara",
          "desc": "Sauce carbonara à la pancetta fumée, jaune d’œuf, crème, Grana Padano DOP et poivre noir",
          "prix": 14.9,
          "dispo": true,
          "trad": {
            "de": "Carbonara-Sauce mit geräuchertem Pancetta, Eigelb, Rahm, Grana Padano DOP und schwarzem Pfeffer",
            "it": "Salsa alla carbonara con pancetta affumicata, tuorlo d’uovo, panna, Grana Padano DOP e pepe nero",
            "en": "Carbonara sauce with smoked pancetta, egg yolk, cream, Grana Padano DOP and black pepper",
            "pt": "Molho à carbonara com pancetta defumada, gema de ovo, creme, Grana Padano DOP e pimenta-do-reino"
          }
        },
        {
          "nom": "Risotto aux champignons",
          "desc": "Risotto onctueux aux cèpes et Parmigiano Reggiano",
          "prix": 14.9,
          "dispo": true,
          "trad": {
            "de": "Cremiges Risotto mit Steinpilzen und Parmigiano Reggiano",
            "it": "Risotto cremoso ai funghi porcini e Parmigiano Reggiano",
            "en": "Creamy risotto with porcini mushrooms and Parmigiano Reggiano",
            "pt": "Risoto cremoso de funghi porcini e Parmigiano Reggiano"
          }
        }
      ]
    },
    {
      "titre": "Viennoiseries",
      "note": "",
      "plats": [
        {
          "nom": "Croissant nature",
          "desc": "Au beurre, doré et croustillant",
          "prix": 2,
          "dispo": true,
          "trad": {
            "de": "Mit Butter, goldbraun und knusprig",
            "it": "Al burro, dorato e croccante",
            "en": "All-butter, golden and crisp",
            "pt": "Na manteiga, dourado e crocante"
          },
          "photo": "assets/photos/croissant-nature.jpg"
        },
        {
          "nom": "Pain au chocolat",
          "desc": "Pâte feuilletée pur beurre, garnie de chocolat",
          "prix": 2.5,
          "dispo": true,
          "trad": {
            "de": "Blätterteig aus reiner Butter, mit Schokolade gefüllt",
            "it": "Pasta sfoglia al burro, con ripieno di cioccolato",
            "en": "All-butter puff pastry, filled with chocolate",
            "pt": "Massa folhada na manteiga, recheada com chocolate"
          },
          "photo": "assets/photos/pain-au-chocolat.jpg"
        },
        {
          "nom": "Croissant fourré",
          "desc": "Fruits des bois · noisette · chocolat blanc & noisette · pistache",
          "prix": 2.6,
          "dispo": true,
          "trad": {
            "de": "Waldbeeren · Haselnuss · weisse Schokolade & Haselnuss · Pistazie",
            "it": "Frutti di bosco · nocciola · cioccolato bianco e nocciola · pistacchio",
            "en": "Forest berries · hazelnut · white chocolate & hazelnut · pistachio",
            "pt": "Frutas vermelhas · avelã · chocolate branco e avelã · pistache"
          },
          "photo": "assets/photos/croissant-fourre.jpg"
        },
        {
          "nom": "Croissant salé",
          "desc": "Jambon & fromage · Salami & fromage · Jambon cru & fromage (+0,70)",
          "prix": 4.8,
          "dispo": true,
          "trad": {
            "de": "Schinken & Käse · Salami & Käse · Rohschinken & Käse (+0.70)",
            "it": "Prosciutto e formaggio · Salame e formaggio · Prosciutto crudo e formaggio (+0,70)",
            "en": "Ham & cheese · Salami & cheese · Cured ham & cheese (+0.70)",
            "pt": "Presunto e queijo · Salame e queijo · Presunto cru e queijo (+0,70)"
          }
        }
      ],
      "promos": [
        {
          "type": "pct",
          "valeur": 40,
          "des": "19:00",
          "jours": [
            1,
            2,
            3,
            4,
            5,
            6
          ]
        },
        {
          "type": "pct",
          "valeur": 40,
          "des": "13:30",
          "jours": [
            0
          ]
        }
      ]
    },
    {
      "titre": "Gâteaux maison",
      "note": "selon les disponibilités du jour",
      "plats": [
        {
          "nom": "Cheesecake sans gluten",
          "desc": "Dattes, amandes & avoine",
          "prix": 4.5,
          "dispo": false,
          "trad": {
            "de": "Datteln, Mandeln & Hafer",
            "it": "Datteri, mandorle e avena",
            "en": "Dates, almonds & oats",
            "pt": "Tâmaras, amêndoas e aveia"
          }
        },
        {
          "nom": "Vegan Cake aux amandes",
          "desc": "À base de farine d’amande et de raisins secs. Sans lactose et sans gluten",
          "prix": 4.5,
          "dispo": true,
          "trad": {
            "de": "Aus Mandelmehl und Rosinen. Laktose- und glutenfrei",
            "it": "A base di farina di mandorle e uvetta. Senza lattosio e senza glutine",
            "en": "Made with almond flour and raisins. Lactose-free and gluten-free",
            "pt": "Feito com farinha de amêndoa e uvas-passas. Sem lactose e sem glúten"
          }
        },
        {
          "nom": "Gâteau brésilien à la carotte",
          "desc": "À la carotte, nappé d’une sauce au chocolat fondant",
          "prix": 4.5,
          "dispo": false,
          "trad": {
            "de": "Mit Karotten, überzogen mit zartschmelzender Schokoladensauce",
            "it": "Alla carota, ricoperta da una salsa al cioccolato fondente",
            "en": "Carrot cake topped with a melting chocolate sauce",
            "pt": "De cenoura, coberto com calda de chocolate"
          }
        },
        {
          "nom": "Muffin aux carottes et au chocolat",
          "desc": "Cake aux carottes et aux noix, parfumé à la cannelle, avec des pépites de chocolat",
          "prix": 4.5,
          "dispo": true,
          "trad": {
            "de": "Karotten-Nuss-Kuchen mit Zimt und Schokoladenstückchen",
            "it": "Torta di carote e noci, profumata alla cannella, con gocce di cioccolato",
            "en": "Carrot and walnut cake, scented with cinnamon, with chocolate chips",
            "pt": "Bolo de cenoura com nozes, perfumado com canela e gotas de chocolate"
          }
        },
        {
          "nom": "Cookie",
          "desc": "Biscuit moelleux aux pépites de chocolat",
          "prix": 3.9,
          "dispo": true,
          "trad": {
            "de": "Weiches Gebäck mit Schokoladenstückchen",
            "it": "Biscotto morbido con gocce di cioccolato",
            "en": "Soft cookie with chocolate chips",
            "pt": "Biscoito macio com gotas de chocolate"
          }
        }
      ]
    },
    {
      "titre": "Desserts",
      "note": "",
      "plats": [
        {
          "nom": "Tartufo noisette & chocolat",
          "desc": "Glace noisette et chocolat, cœur fondant",
          "prix": 6.9,
          "dispo": true,
          "trad": {
            "de": "Haselnuss- und Schokoladeneis mit flüssigem Kern",
            "it": "Gelato alla nocciola e cioccolato, cuore morbido",
            "en": "Hazelnut and chocolate ice cream with a molten centre",
            "pt": "Sorvete de avelã e chocolate, com recheio cremoso"
          }
        },
        {
          "nom": "Tartufo pistache",
          "desc": "Glace à la pistache, cœur fondant et chocolat blanc",
          "prix": 6.9,
          "dispo": true,
          "trad": {
            "de": "Pistazieneis mit flüssigem Kern und weisser Schokolade",
            "it": "Gelato al pistacchio, cuore morbido e cioccolato bianco",
            "en": "Pistachio ice cream with a molten centre and white chocolate",
            "pt": "Sorvete de pistache, com recheio cremoso e chocolate branco"
          }
        }
      ]
    },
    {
      "titre": "Cafés et boissons chaudes",
      "note": "décaféiné ou lait végétal + 0,50",
      "plats": [
        {
          "nom": "Chocolat chaud Madagascar",
          "desc": "Chocolat noir 64 % d’origine de Madagascar, intense et onctueux. Supplément crème chantilly ou lait végétal + 0,50",
          "prix": 6,
          "dispo": true,
          "photo": "assets/photos/chocolat-chaud.jpg",
          "trad": {
            "de": "Dunkle Schokolade 64 % aus Madagaskar, intensiv und samtig. Zuschlag Schlagrahm oder Pflanzenmilch + 0.50",
            "it": "Cioccolato fondente 64 % del Madagascar, intenso e vellutato. Supplemento panna montata o latte vegetale + 0,50",
            "en": "64 % dark chocolate from Madagascar, intense and velvety. Whipped cream or plant-based milk + 0.50",
            "pt": "Chocolate amargo 64 % de Madagascar, intenso e aveludado. Acréscimo de chantilly ou leite vegetal + 0,50"
          }
        },
        {
          "nom": "Espresso",
          "desc": "",
          "prix": 4,
          "dispo": true
        },
        {
          "nom": "Café",
          "desc": "",
          "prix": 4,
          "dispo": true
        },
        {
          "nom": "Ristretto",
          "desc": "",
          "prix": 4,
          "dispo": true
        },
        {
          "nom": "Espresso macchiato",
          "desc": "",
          "prix": 4.2,
          "dispo": true
        },
        {
          "nom": "Double espresso",
          "desc": "",
          "prix": 5.8,
          "dispo": true
        },
        {
          "nom": "Café au lait",
          "desc": "",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Cappuccino",
          "desc": "",
          "prix": 4.8,
          "dispo": true
        },
        {
          "nom": "Latte macchiato",
          "desc": "",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Iced latte",
          "desc": "",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Caotina",
          "desc": "",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Chocolat froid",
          "desc": "",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Thés et infusions bio",
          "desc": "Thé noir, thé vert, camomille, menthe poivrée, verveine",
          "prix": 4.5,
          "dispo": false,
          "trad": {
            "de": "Schwarztee, Grüntee, Kamille, Pfefferminze, Eisenkraut",
            "it": "Tè nero, tè verde, camomilla, menta piperita, verbena",
            "en": "Black tea, green tea, camomile, peppermint, verbena",
            "pt": "Chá preto, chá verde, camomila, hortelã-pimenta, lúcia-lima"
          }
        }
      ]
    },
    {
      "titre": "Jus de fruits",
      "note": "",
      "plats": [
        {
          "nom": "Jus d’orange frais 2 dl",
          "desc": "100 % naturel, pressé à la minute",
          "prix": 6.5,
          "dispo": true,
          "trad": {
            "de": "100 % natürlich, frisch gepresst",
            "it": "100 % naturale, spremuto al momento",
            "en": "100 % natural, freshly squeezed",
            "pt": "100 % natural, espremido na hora"
          }
        },
        {
          "nom": "Jus d’orange frais 3 dl",
          "desc": "100 % naturel, pressé à la minute",
          "prix": 8.5,
          "dispo": true,
          "trad": {
            "de": "100 % natürlich, frisch gepresst",
            "it": "100 % naturale, spremuto al momento",
            "en": "100 % natural, freshly squeezed",
            "pt": "100 % natural, espremido na hora"
          }
        },
        {
          "nom": "Jus de pêche 2 dl",
          "desc": "",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Jus de pomme Ramseier 3 dl",
          "desc": "",
          "prix": 4.5,
          "dispo": true
        }
      ]
    },
    {
      "titre": "Softs & eaux",
      "note": "",
      "plats": [
        {
          "nom": "Coca-Cola 3 dl",
          "desc": "",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Coca-Cola Zero 3 dl",
          "desc": "",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Fanta Orange 3 dl",
          "desc": "",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Sprite 3 dl",
          "desc": "",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Nestea pêche 3 dl",
          "desc": "",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Nestea citron 3 dl",
          "desc": "",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Guaraná Antárctica 3,3 dl",
          "desc": "",
          "prix": 4.8,
          "dispo": true
        },
        {
          "nom": "Eau tonique S. Pellegrino 2 dl",
          "desc": "",
          "prix": 4.5,
          "dispo": false
        },
        {
          "nom": "Ginger Beer S. Pellegrino 2 dl",
          "desc": "",
          "prix": 4.8,
          "dispo": false
        },
        {
          "nom": "Sanbitter Rosso 1 dl",
          "desc": "",
          "prix": 4.5,
          "dispo": false
        },
        {
          "nom": "El Tony Maté 3,3 dl",
          "desc": "",
          "prix": 5.5,
          "dispo": true
        },
        {
          "nom": "Red Bull 2,5 dl",
          "desc": "",
          "prix": 5.5,
          "dispo": true
        },
        {
          "nom": "Eau plate Acqua Panna 5 dl",
          "desc": "",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Eau gazeuse S. Pellegrino 5 dl",
          "desc": "",
          "prix": 4.5,
          "dispo": true
        }
      ]
    },
    {
      "titre": "Bières",
      "note": "",
      "plats": [
        {
          "nom": "Ittinger Ambrée 3,3 dl",
          "desc": "",
          "prix": 6.5,
          "dispo": true
        },
        {
          "nom": "Birra Moretti 5 dl",
          "desc": "",
          "prix": 7.9,
          "dispo": true
        },
        {
          "nom": "Desperados 3,3 dl",
          "desc": "",
          "prix": 6.9,
          "dispo": true
        },
        {
          "nom": "Heineken 0.0 % 3 dl",
          "desc": "",
          "prix": 5.8,
          "dispo": true
        },
        {
          "nom": "Heineken pression 3 dl",
          "desc": "",
          "prix": 5.2,
          "dispo": false
        },
        {
          "nom": "Heineken pression 5 dl",
          "desc": "",
          "prix": 7.8,
          "dispo": false
        },
        {
          "nom": "Erdinger Weissbier pression 3 dl",
          "desc": "",
          "prix": 5.8,
          "dispo": false
        },
        {
          "nom": "Erdinger Weissbier pression 5 dl",
          "desc": "",
          "prix": 8.8,
          "dispo": false
        },
        {
          "nom": "Panaché Heineken pression 3 dl",
          "desc": "",
          "prix": 5.2,
          "dispo": false
        },
        {
          "nom": "Panaché Heineken pression 5 dl",
          "desc": "",
          "prix": 7.8,
          "dispo": false
        }
      ]
    },
    {
      "titre": "Vins & bulles",
      "note": "",
      "plats": [
        {
          "nom": "Saint-Saphorin — Lavaux · blanc (bouteille)",
          "desc": "Sélection vaudoise",
          "prix": 41,
          "dispo": true,
          "trad": {
            "de": "Waadtländer Auswahl",
            "it": "Selezione vodese",
            "en": "Vaud selection",
            "pt": "Seleção do cantão de Vaud"
          }
        },
        {
          "nom": "Assemblage La Côte · rouge (bouteille)",
          "desc": "Sélection vaudoise",
          "prix": 43,
          "dispo": true,
          "trad": {
            "de": "Waadtländer Auswahl",
            "it": "Selezione vodese",
            "en": "Vaud selection",
            "pt": "Seleção do cantão de Vaud"
          }
        },
        {
          "nom": "Gamay La Côte AOC · rosé (bouteille)",
          "desc": "Sélection vaudoise",
          "prix": 40,
          "dispo": true,
          "trad": {
            "de": "Waadtländer Auswahl",
            "it": "Selezione vodese",
            "en": "Vaud selection",
            "pt": "Seleção do cantão de Vaud"
          }
        },
        {
          "nom": "L’Escarelle, Provence · rosé (bouteille)",
          "desc": "",
          "prix": 43,
          "dispo": true
        },
        {
          "nom": "Prosecco (bouteille)",
          "desc": "",
          "prix": 44,
          "dispo": true
        },
        {
          "nom": "Champagne Canard-Duchêne (bouteille)",
          "desc": "",
          "prix": 89,
          "dispo": true
        },
        {
          "nom": "Saint-Saphorin — Lavaux · blanc (1 dl)",
          "desc": "Sélection vaudoise",
          "prix": 6.5,
          "dispo": false,
          "trad": {
            "de": "Waadtländer Auswahl",
            "it": "Selezione vodese",
            "en": "Vaud selection",
            "pt": "Seleção do cantão de Vaud"
          }
        },
        {
          "nom": "Assemblage La Côte · rouge (1 dl)",
          "desc": "Sélection vaudoise",
          "prix": 6.5,
          "dispo": false,
          "trad": {
            "de": "Waadtländer Auswahl",
            "it": "Selezione vodese",
            "en": "Vaud selection",
            "pt": "Seleção do cantão de Vaud"
          }
        },
        {
          "nom": "Gamay La Côte AOC · rosé (1 dl)",
          "desc": "Sélection vaudoise",
          "prix": 6,
          "dispo": false,
          "trad": {
            "de": "Waadtländer Auswahl",
            "it": "Selezione vodese",
            "en": "Vaud selection",
            "pt": "Seleção do cantão de Vaud"
          }
        },
        {
          "nom": "L’Escarelle, Provence · rosé (1 dl)",
          "desc": "",
          "prix": 6.5,
          "dispo": false
        },
        {
          "nom": "Prosecco (1 dl)",
          "desc": "",
          "prix": 6.5,
          "dispo": false
        }
      ]
    }
  ]
}
;

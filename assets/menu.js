/* Carte du Bossa Nova. Mets le prix en francs dans "prix".
   null = le plat ne s'affiche pas encore sur le site.
   "dispo": false = masquer un plat sans le supprimer.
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
      "1": [
        "06:30",
        "20:30"
      ],
      "2": [
        "06:30",
        "20:30"
      ],
      "3": [
        "06:30",
        "20:30"
      ],
      "4": [
        "06:30",
        "20:30"
      ],
      "5": [
        "06:30",
        "20:30"
      ],
      "6": [
        "07:00",
        "20:30"
      ],
      "0": [
        "08:00",
        "16:00"
      ]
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
          "dispo": true
        },
        {
          "nom": "Café + Croissant",
          "desc": "Café, espresso ou ristretto + 1 croissant nature. Valable de 6h à 8h",
          "prix": 4.5,
          "dispo": true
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
          "photo": "assets/photos/brunch.jpg"
        },
        {
          "nom": "Pause gourmande",
          "desc": "Un café ou un cappuccino + une part de gâteau ou 2 pães de queijo",
          "prix": 7.5,
          "dispo": true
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
          "prix": 2.0,
          "dispo": true
        },
        {
          "nom": "Coxinha au catupiry",
          "desc": "Croustillante, farcie au poulet effiloché et catupiry (fromage)",
          "prix": 5.9,
          "dispo": true
        },
        {
          "nom": "Mini coxinha",
          "desc": "Croustillante, farcie au poulet effiloché et catupiry (fromage)",
          "prix": 2.2,
          "dispo": true
        },
        {
          "nom": "Empada",
          "desc": "Tourte brésilienne au poulet effiloché et au fromage",
          "prix": 5.9,
          "dispo": true
        },
        {
          "nom": "Pastel jambon & fromage",
          "desc": "Chausson brésilien croustillant, garni de jambon et de fromage fondant",
          "prix": 5.9,
          "dispo": true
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
          "dispo": true
        },
        {
          "nom": "Focaccia végétarienne",
          "desc": "Mozzarella, tomates & pesto",
          "prix": 7.9,
          "dispo": true
        },
        {
          "nom": "Focaccia piccante",
          "desc": "Salami piquant, mozzarella, tomates",
          "prix": 8.9,
          "dispo": true
        },
        {
          "nom": "Focaccia salami",
          "desc": "Salami italien, mozzarella, tomates",
          "prix": 8.9,
          "dispo": true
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
          "dispo": true
        },
        {
          "nom": "Jambon",
          "desc": "Tomates cerises, mozzarella, jambon",
          "prix": 15.9,
          "dispo": true
        },
        {
          "nom": "Dolce Crudo",
          "desc": "Tomates cerises, mozzarella, jambon cru",
          "prix": 16.9,
          "dispo": true
        },
        {
          "nom": "Diavola",
          "desc": "Tomates cerises, mozzarella, salami piquant",
          "prix": 17.9,
          "dispo": true
        },
        {
          "nom": "Burrata Royale",
          "desc": "Mozzarella, burrata, confiture de figues, jambon cru",
          "prix": 18.9,
          "dispo": true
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
          "prix": 25.0,
          "dispo": true,
          "photo": "assets/photos/feijoada.jpg"
        },
        {
          "nom": "Carne Maluca — Bœuf effiloché",
          "desc": "Une spécialité du Minas Gerais. Bœuf mijoté lentement, effiloché et cuisiné maison avec oignons, poivrons et épices. Servi au choix avec du riz blanc ou dans une focaccia",
          "prix": 22.0,
          "dispo": true,
          "photo": "assets/photos/carne-maluca.jpg"
        },
        {
          "nom": "Stroganoff de poulet à la brésilienne",
          "desc": "Le grand classique familial. Émincé de poulet en sauce crème & tomate, riz blanc et fines pommes de terre croustillantes",
          "prix": 20.5,
          "dispo": true,
          "photo": "assets/photos/stroganoff.jpg"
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
          "dispo": true
        },
        {
          "nom": "Risotto aux champignons",
          "desc": "Risotto onctueux aux cèpes et Parmigiano Reggiano",
          "prix": 14.9,
          "dispo": true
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
          "prix": 2.0,
          "dispo": true
        },
        {
          "nom": "Pain au chocolat",
          "desc": "Pâte feuilletée pur beurre, garnie de chocolat",
          "prix": 2.5,
          "dispo": true
        },
        {
          "nom": "Croissant fourré",
          "desc": "Fruits des bois · noisette · chocolat blanc & noisette · pistache",
          "prix": 2.6,
          "dispo": true
        },
        {
          "nom": "Croissant salé",
          "desc": "Jambon & fromage · Salami & fromage · Jambon cru & fromage (+0,70)",
          "prix": 4.8,
          "dispo": true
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
          "dispo": true
        },
        {
          "nom": "Vegan Cake aux amandes",
          "desc": "À base de farine d’amande et de raisins secs. Sans lactose et sans gluten",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Gâteau brésilien à la carotte",
          "desc": "À la carotte, nappé d’une sauce au chocolat fondant",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Muffin aux carottes et au chocolat",
          "desc": "Cake aux carottes et aux noix, parfumé à la cannelle, avec des pépites de chocolat",
          "prix": 4.5,
          "dispo": true
        },
        {
          "nom": "Cookie",
          "desc": "Biscuit moelleux aux pépites de chocolat",
          "prix": 3.9,
          "dispo": true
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
          "dispo": true
        },
        {
          "nom": "Tartufo pistache",
          "desc": "Glace à la pistache, cœur fondant et chocolat blanc",
          "prix": 6.9,
          "dispo": true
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
          "prix": 6.0,
          "dispo": true,
          "photo": "assets/photos/chocolat-chaud.jpg"
        },
        {
          "nom": "Espresso",
          "desc": "",
          "prix": 4.0,
          "dispo": true
        },
        {
          "nom": "Café",
          "desc": "",
          "prix": 4.0,
          "dispo": true
        },
        {
          "nom": "Ristretto",
          "desc": "",
          "prix": 4.0,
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
          "dispo": true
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
          "dispo": false
        },
        {
          "nom": "Jus d’orange frais 3 dl",
          "desc": "100 % naturel, pressé à la minute",
          "prix": 8.5,
          "dispo": false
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
          "dispo": true
        },
        {
          "nom": "Ginger Beer S. Pellegrino 2 dl",
          "desc": "",
          "prix": 4.8,
          "dispo": true
        },
        {
          "nom": "Sanbitter Rosso 1 dl",
          "desc": "",
          "prix": 4.5,
          "dispo": true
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
          "prix": 41.0,
          "dispo": true
        },
        {
          "nom": "Assemblage La Côte · rouge (bouteille)",
          "desc": "Sélection vaudoise",
          "prix": 43.0,
          "dispo": true
        },
        {
          "nom": "Gamay La Côte AOC · rosé (bouteille)",
          "desc": "Sélection vaudoise",
          "prix": 40.0,
          "dispo": true
        },
        {
          "nom": "L’Escarelle, Provence · rosé (bouteille)",
          "desc": "",
          "prix": 43.0,
          "dispo": true
        },
        {
          "nom": "Prosecco (bouteille)",
          "desc": "",
          "prix": 44.0,
          "dispo": true
        },
        {
          "nom": "Champagne Canard-Duchêne (bouteille)",
          "desc": "",
          "prix": 89.0,
          "dispo": true
        },
        {
          "nom": "Saint-Saphorin — Lavaux · blanc (1 dl)",
          "desc": "Sélection vaudoise",
          "prix": 6.5,
          "dispo": false
        },
        {
          "nom": "Assemblage La Côte · rouge (1 dl)",
          "desc": "Sélection vaudoise",
          "prix": 6.5,
          "dispo": false
        },
        {
          "nom": "Gamay La Côte AOC · rosé (1 dl)",
          "desc": "Sélection vaudoise",
          "prix": 6.0,
          "dispo": false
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

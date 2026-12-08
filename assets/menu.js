/* Carte du Bossa Nova. Mets le prix en francs dans "prix".
   null = le plat ne s'affiche pas encore sur le site.
   "dispo": false = masquer un plat sans le supprimer.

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
      "1": ["06:30", "20:30"],
      "2": ["06:30", "20:30"],
      "3": ["06:30", "20:30"],
      "4": ["06:30", "20:30"],
      "5": ["06:30", "20:30"],
      "6": ["07:00", "20:30"],
      "0": ["08:00", "16:00"]
    }
  },
  "sections": [
    {
      "titre": "Le Matinal",
      "note": "lundi – vendredi, jusqu'à 08h00",
      "plats": [
        {
          "nom": "Le Matinal",
          "desc": "Café, et au choix croissant, pain au chocolat ou pão de queijo",
          "prix": null,
          "dispo": true
        },
        {
          "nom": "Café, croissant, jus d'orange",
          "desc": "Le combo du matin",
          "prix": null,
          "dispo": true
        }
      ]
    },
    {
      "titre": "Brasil Food",
      "note": "à l'emporter toute la journée",
      "plats": [
        {
          "nom": "Pão de queijo",
          "desc": "Petits pains au fromage, servis chauds",
          "prix": null,
          "dispo": true
        },
        {
          "nom": "Coxinhas",
          "desc": "Croquettes de poulet effiloché",
          "prix": null,
          "dispo": true
        },
        {
          "nom": "Empadas",
          "desc": "Tourtes brésiliennes, garniture du jour",
          "prix": null,
          "dispo": true
        }
      ]
    },
    {
      "titre": "Focaccia & Pinza",
      "note": "cuites au four",
      "plats": [
        {
          "nom": "Focaccia",
          "desc": "",
          "prix": null,
          "dispo": true
        },
        {
          "nom": "Pinza Margherita",
          "desc": "",
          "prix": null,
          "dispo": true
        },
        {
          "nom": "Pinza Diavola",
          "desc": "",
          "prix": null,
          "dispo": true
        },
        {
          "nom": "Pinza Dolce Crudo",
          "desc": "",
          "prix": null,
          "dispo": true
        },
        {
          "nom": "Pinza Jambon",
          "desc": "",
          "prix": null,
          "dispo": true
        },
        {
          "nom": "Pinza Salami",
          "desc": "",
          "prix": null,
          "dispo": true
        },
        {
          "nom": "Pinza Roquette",
          "desc": "Roquette, tomates, mozzarella, parmesan",
          "prix": null,
          "dispo": true
        }
      ]
    },
    {
      "titre": "Plats brésiliens",
      "note": "dès 11h30",
      "plats": [
        {
          "nom": "Feijoada Complète",
          "desc": "Le classique, riz, farofa, chou et orange",
          "prix": 20.5,
          "dispo": true
        },
        {
          "nom": "Carne Desfiada à Mineira",
          "desc": "Bœuf effiloché à la mode du Minas Gerais",
          "prix": 20.0,
          "dispo": true
        },
        {
          "nom": "Estrogonoff au Poulet",
          "desc": "Poulet, riz blanc et pommes paille",
          "prix": 18.0,
          "dispo": true
        }
      ]
    },
    {
      "titre": "Pâtes",
      "note": "",
      "plats": [
        {
          "nom": "Pâtes",
          "desc": "",
          "prix": null,
          "dispo": true
        }
      ]
    },
    {
      "titre": "Boissons",
      "note": "",
      "plats": [
        {
          "nom": "Café",
          "desc": "Expresso ou allongé",
          "prix": null,
          "dispo": true
        },
        {
          "nom": "Guaraná Antarctica",
          "desc": "33 cl",
          "prix": null,
          "dispo": true
        }
      ]
    }
  ]
}
;

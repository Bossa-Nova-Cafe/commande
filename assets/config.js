/* Réglages du site — modifiables sans toucher au reste du code. */
window.BOSSA_CONFIG = {
  // Numéro WhatsApp du café, format international sans + ni espaces.
  whatsapp: "41766390495",

  // Où partent les commandes :
  //   "whatsapp" → la commande s'ouvre dans WhatsApp, prête à envoyer. Marche tout de suite.
  //   "firebase" → la commande est écrite dans Firestore. Remplir firebase ci-dessous.
  destination: "whatsapp",

  // À remplir seulement si destination = "firebase".
  // Reprendre les valeurs du projet bossa-nova-reservations.
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    appId: ""
  },

  // Services ouverts. false = le service disparaît de la page.
  // livraison: true réactive tout d un coup : le bouton, les créneaux,
  // le champ adresse, les frais et la mention de paiement à la livraison.
  retrait: true,
  livraison: false
};

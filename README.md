# Bossa Nova — page de commande

Site statique publié sur `commande.bossanova-cafe.ch`. Retrait au comptoir,
paiement au comptoir. Aucune commission, aucun intermédiaire.

La livraison est **fermée** : `livraison: false` dans `assets/config.js`.
Le code est intact — remettre `true` rouvre d'un coup le bouton Livraison,
les créneaux, le champ adresse, les frais et la mention de paiement
correspondante. Rien d'autre à toucher.

## Remplir les prix

Tout est dans **`assets/menu.js`**. Un plat dont le prix vaut `null`
**ne s'affiche pas** sur le site : aucun risque de publier un prix vide.

```js
{ "nom": "Pão de queijo", "desc": "...", "prix": 4.50, "dispo": true }
```

- `prix` : le montant en francs, sans guillemets (`4.50`, pas `"4.50"`)
- `dispo: false` : masque un plat sans le supprimer (utile pour les pâtes)

Prix encore à renseigner : Le Matinal, café-croissant-jus, pão de queijo,
coxinhas, empadas, focaccia, les six pinzas, les pâtes, le café, le Guaraná.

## Tester avant de publier

Double-cliquer sur `index.html`. La page fonctionne telle quelle depuis le
disque, sans serveur local.

## Les langues

L'interface existe en six langues, dans **`assets/i18n.js`**. La page s'ouvre
dans la langue du navigateur du visiteur si elle fait partie des six, sinon en
français ; le choix manuel est ensuite mémorisé.

Les noms des plats restent en français dans `menu.js` : « Feijoada »,
« Pão de queijo » ne se traduisent pas. Les notes de section (« dès 11h30 »)
sont traduites via le bloc `notes` de chaque langue, repéré par le texte français.

**Le message qui arrive au café est toujours en français**, quelle que soit la
langue du client. C'est l'équipe qui le lit.

## Réglages

Dans **`assets/config.js`** :

- `whatsapp` — le numéro qui reçoit les commandes
- `destination` — `"whatsapp"` (par défaut) ou `"firebase"`
- `retrait` / `livraison` — mettre à `false` pour fermer un service.
  Aujourd'hui : `retrait: true`, `livraison: false`. Quand un seul service
  est ouvert, la page l'affiche comme une information et non comme un choix.

Les créneaux et les frais de livraison sont en haut de `menu.js`.

## L'heure de retrait

Le client choisit à quelle heure il vient chercher sa commande. La page
calcule les heures possibles elle-même, à partir du bloc `retrait` de
**`assets/menu.js`** :

- `preparation` — minutes avant la première heure proposée (10)
- `pas` — intervalle entre deux heures (15 = quarts d'heure)
- `derniere` — minutes avant la fermeture où l'on arrête d'accepter (15)
- `pastilles` — heures montrées en boutons ; les suivantes vont dans la
  liste déroulante (6)
- `jours_avance` — jusqu'à combien de jours à l'avance on peut commander (30)
- `horaires` — ouverture par jour, `0` = dimanche … `6` = samedi

Ce qui donne, concrètement : à 11h07 un mardi, la première heure proposée
est 11h30, la dernière 20h15. Avant l'ouverture, les heures partent de
06h30. Après la dernière heure acceptable, la page passe au jour suivant et
l'annonce au client. Un jour retiré de `horaires` devient un jour sans
retrait — utile pour les fermetures annuelles.

## Les commandes à l'avance

Sous les heures, un champ de date : « Un apéro, un événement ? Commandez
jusqu'à 30 jours à l'avance. » Le client choisit son jour, et la page
recalcule les heures selon les horaires de ce jour-là — un dimanche propose
08h00 à 15h45, un samedi dès 07h00. Un jour de fermeture le dit
franchement.

Le champ de date est celui du téléphone : le calendrier et les noms de mois
viennent du système, dans la langue du client, sans code de notre part.

Une note sous le champ invite à préciser les grandes quantités dans la
remarque, et annonce un rappel pour confirmer.

**Ce que la page ne fait pas**, et c'est à savoir : une commande pour dans
trois semaines arrive comme toutes les autres, par un message WhatsApp. Il
n'y a pas d'agenda, pas de rappel automatique, pas de relance la veille.
Quelqu'un doit la noter quelque part. Pour un apéro de trente personnes,
c'est le genre d'oubli qui coûte cher. Si ces commandes deviennent
fréquentes, il faudra les écrire dans un vrai agenda — c'est faisable, mais
cela demande un serveur, pas une page statique.

Le bouton « Dès que c'est prêt » n'apparaît que si le café est ouvert à cet
instant. L'heure arrive toujours en français dans le message WhatsApp, même
si le client a commandé en allemand.

Une réserve : le calcul se fait sur l'horloge du téléphone du client. Un
voyageur dont le téléphone est resté sur un autre fuseau verra des heures
décalées. Les téléphones règlent leur fuseau automatiquement, le cas est
rare, mais il existe.

## Publier

```bash
git init && git add . && git commit -m "Page de commande"
git remote add origin git@github.com:bossa-nova-cafe/commande.git
git push -u origin main
```

Puis, **dans cet ordre** :

1. Dépôt → Settings → Pages → Branch `main` → Save
2. Settings → Pages → Custom domain → `commande.bossanova-cafe.ch` → Save
3. Infomaniak → Manager → organisation Bossa Nova Café Sàrl → Noms de domaine →
   bossanova-cafe.ch → Zone DNS → Ajouter un enregistrement :
   `CNAME` · nom `commande` · valeur `bossa-nova-cafe.github.io`
4. Quand le certificat est émis : Settings → Pages → cocher *Enforce HTTPS*

Le fichier `CNAME` à la racine porte déjà `commande.bossanova-cafe.ch`, ne pas le supprimer.

Le site principal `bossanova-cafe.ch` n'est pas touché : il reste servi par
l'hébergement Starter d'Infomaniak, avec sa page actuelle.

## Ce que cette page ne fait pas

Elle **n'encaisse pas de carte**. Une page statique ne peut pas contenir la
clé secrète Stripe. Le paiement se fait au comptoir, au retrait de la commande.

Pour encaisser en ligne, il faut du code côté serveur : soit une fonction
Firebase (projet en formule payante à l'usage), soit un hébergement Web
Infomaniak avec PHP. Le domaine ne changera pas, seul l'enregistrement DNS.

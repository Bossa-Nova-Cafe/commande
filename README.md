# Bossa Nova — page de commande

Site statique pour `www.bossanova-cafe.ch`. Retrait au comptoir ou livraison
par créneaux fixes. Aucune commission, aucun intermédiaire.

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

## Réglages

Dans **`assets/config.js`** :

- `whatsapp` — le numéro qui reçoit les commandes
- `destination` — `"whatsapp"` (par défaut) ou `"firebase"`
- `retrait` / `livraison` — mettre à `false` pour fermer un service

Les créneaux et les frais de livraison sont en haut de `menu.js`.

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
clé secrète Stripe. Le paiement se fait au comptoir ou à la livraison.

Pour encaisser en ligne, il faut du code côté serveur : soit une fonction
Firebase (projet en formule payante à l'usage), soit un hébergement Web
Infomaniak avec PHP. Le domaine ne changera pas, seul l'enregistrement DNS.

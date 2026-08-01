# Allô USA 🇺🇸 — Guide d'utilisation

Boutique e-commerce **mobile-first**, rapide et sécurisée. Les commandes se font
directement sur **WhatsApp**. **Aucun espace administrateur n'est accessible aux
visiteurs** : vous gérez tout depuis de simples fichiers texte.

---

## 🚀 Ouvrir le site

Double-cliquez sur **`index.html`** pour l'ouvrir dans votre navigateur.
Pour le mettre en ligne, envoyez tout le dossier sur un hébergement gratuit
(Netlify, Vercel, GitHub Pages…). Le lien obtenu se partage tel quel sur WhatsApp.

---

## ✅ Les 3 choses à faire au démarrage

### 1) Mettre votre numéro WhatsApp
Ouvrez `assets/js/config.js` et remplacez la ligne :

```
whatsapp: "221770000000",
```

par votre numéro **au format international, sans "+" ni espaces**
(ex. Sénégal : `221771234567`).

C'est ce numéro qui reçoit toutes les commandes. Renseignez aussi, dans le même
fichier, votre `phoneDisplay`, `instagram`, `tiktok` et `address`.

### 2) Choisir votre devise (optionnel)
Toujours dans `config.js` :
```
currency: "FCFA",          // ou "€", "$", "DH"...
currencyPosition: "after", // "after" = 25 000 FCFA | "before" = $25 000
```

### 3) Gérer vos produits
Ouvrez `assets/js/data.js`. Pour **ajouter un produit**, copiez un bloc existant
`{ ... }`, collez-le et modifiez les valeurs (nom, prix, catégorie, description…).

---

## 🛒 Comment fonctionne une commande

Sur chaque fiche produit, le bouton **« Commander sur WhatsApp »** ouvre une
conversation avec **un message déjà écrit** contenant le nom et le prix du produit.
Le client n'a plus qu'à appuyer sur *Envoyer*.

---

## 📸 Ajouter de vraies photos

1. Déposez vos images dans `assets/products/`.
2. Dans `data.js`, indiquez-les sur le produit :
   `images: ["assets/products/mon-image.jpg"]`.

Sans photo, une image par défaut élégante est générée automatiquement.

---

## 🔒 Sécurité

Comme demandé, **il n'y a aucune page d'administration en ligne**. Toute la gestion
se fait hors-ligne, dans les fichiers `config.js` et `data.js`. Un visiteur ne peut
donc rien modifier : c'est simple et sûr.

---

## 🗂️ Structure

```
index.html         Accueil (accroche, top ventes, catégories)
categories.html    Toutes les catégories
category.html      Produits d'une catégorie
product.html       Fiche produit + bouton WhatsApp
apropos.html       À propos
contact.html       Contact (WhatsApp, tél, Insta, TikTok, adresse)
assets/js/config.js  ← vos coordonnées & devise
assets/js/data.js    ← vos catégories & produits
assets/js/app.js     logique (à ne pas modifier)
assets/css/styles.css design
assets/products/     vos photos
```

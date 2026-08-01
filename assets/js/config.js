/* ============================================================
   Allô USA — CONFIGURATION
   ------------------------------------------------------------
   👉 Modifiez UNIQUEMENT les valeurs ci-dessous.
   C'est ici que vous mettez votre vrai numéro WhatsApp,
   vos réseaux sociaux, votre devise, etc.
   Aucun espace administrateur n'est exposé aux visiteurs.
   ============================================================ */

const CONFIG = {
  /* Nom de la boutique (affiché un peu partout) */
  siteName: "Allô USA",

  /* Numéro WhatsApp AU FORMAT INTERNATIONAL, sans "+", sans espaces.
     Exemples :
        Sénégal        -> 221770000000
        Côte d'Ivoire  -> 2250700000000
        Mali           -> 22370000000
     ⚠️ REMPLACEZ par votre vrai numéro. */
  whatsapp: "221770000000",

  /* Coordonnées affichées sur la page Contact */
  phoneDisplay: "+221 77 000 00 00",
  instagram: "https://instagram.com/allo.usa",
  tiktok: "https://tiktok.com/@allo.usa",
  address: "Dakar, Sénégal",   // laissez "" si vous préférez ne pas l'afficher
  email: "",                   // optionnel, ex: "contact@allo-usa.com"

  /* Devise : "FCFA" par défaut. Ex: "€", "$", "DH"...
     currencyPosition : "after"  ->  25 000 FCFA
                        "before" ->  $25 000 */
  currency: "FCFA",
  currencyPosition: "after",
};

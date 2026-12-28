// ============================================================
//  HIER ALLES ANPASSEN – nur diese Datei musst du bearbeiten.
//
//  Texte gibt es in drei Sprachen: { de: "...", en: "...", es: "..." }
//  Ein einfacher Text ("...") wird in allen Sprachen gleich angezeigt.
//  Fehlt eine Sprache, wird Deutsch angezeigt.
// ============================================================

window.LINKTREE_CONFIG = {
  // Sprachen für den Umschalter oben rechts (erste = Standard)
  languages: ["de", "en", "es"],

  profile: {
    name: "Sortelba",
    tagline: {
      de: "Skateboarding · Content · Projekte",
      en: "Skateboarding · Content · Projects",
      es: "Skateboarding · Contenido · Proyectos",
    },
    // Pfad zu deinem Profilbild (z. B. "assets/avatar.jpg"). Leer lassen = Initialen.
    avatar: "assets/avatar.png",
    // Akzentfarbe der Seite
    accent: "#f2f2f2",
  },

  // Überschriften und Texte der Seite
  texts: {
    sponsors: { de: "Rabattcodes", en: "Discount codes", es: "Códigos de descuento" },
    support: { de: "No Affiliate – just support", en: "No affiliate – just support", es: "Sin afiliación – solo apoyo" },
    projects: { de: "Was ich sonst so mache", en: "What else I do", es: "Lo que hago además" },
    supportMe: { de: "Support me", en: "Support me", es: "Apóyame" },
    cryptoTitle: { de: "Support via Krypto", en: "Support via crypto", es: "Apoyo con cripto" },
    cryptoHint: { de: "Währung antippen, Adresse wird kopiert", en: "Tap a coin to copy its address", es: "Toca una moneda para copiar su dirección" },
    addressLabel: { de: "{coin}-Adresse kopieren", en: "Copy {coin} address", es: "Copiar dirección de {coin}" },
    addressCopied: { de: "{coin}-Adresse kopiert", en: "{coin} address copied", es: "Dirección de {coin} copiada" },
    shopButton: { de: "Zum Shop", en: "Go to shop", es: "Ir a la tienda" },
    copyLabel: { de: "Code {code} kopieren", en: "Copy code {code}", es: "Copiar código {code}" },
    copied: { de: "Code „{code}“ kopiert", en: "Code “{code}” copied", es: "Código «{code}» copiado" },
    languageLabel: { de: "Sprache", en: "Language", es: "Idioma" },
  },

  // Verfügbare Icons: instagram, tiktok, youtube, x, twitch, facebook,
  // snapchat, threads, discord, spotify, github, mail, web
  // Die Beschriftung der Kachel kommt automatisch ("Mein TikTok" usw.).
  // Eigener Text: title: { de: "...", en: "...", es: "..." } ergänzen.
  socials: [
    { icon: "instagram", url: "https://instagram.com/sortelba" },
    { icon: "tiktok", url: "https://tiktok.com/@sortelba" },
    { icon: "youtube", url: "https://youtube.com/@sortelba" },
    { icon: "mail", url: "mailto:steffen.or@icloud.com" },
  ],

  // Sponsoren mit Rabattcode
  sponsors: [
    {
      name: "Lifeboy Skateshop",
      description: { de: "Skateshop", en: "Skate shop", es: "Tienda de skate" },
      discount: { de: "10% Rabatt", en: "10% off", es: "10% de descuento" },
      code: "sorty10",
      url: "https://example.com", // TODO: echten Shop-Link eintragen
      logo: "", // optional: "assets/lifeboy.png"
    },
  ],

  // Shops, die du einfach so supportest – kein Affiliate, kein Code
  support: [
    {
      name: "Blackheaven Skateshop",
      description: { de: "Skateshop", en: "Skate shop", es: "Tienda de skate" },
      url: "https://blackheavenshop.com/",
      logo: "",
    },
    {
      name: "Rollbrett Mission",
      description: { de: "Skateshop in Freiburg", en: "Skate shop in Freiburg", es: "Tienda de skate en Friburgo" },
      url: "https://www.rollbrett-mission.de/",
      logo: "",
    },
    {
      name: "Concretewave Skateshop",
      description: { de: "Skateshop in Köln-Ehrenfeld", en: "Skate shop in Cologne-Ehrenfeld", es: "Tienda de skate en Colonia-Ehrenfeld" },
      url: "https://www.concretewave.de/",
      logo: "",
    },
  ],

  // Deine eigenen Projekte / was du sonst so machst
  projects: [
    {
      title: "Curbside Magazine",
      description: { de: "Mein Skate-Magazin", en: "My skate magazine", es: "Mi revista de skate" },
      url: "https://curbside.sortelba.com/",
      emoji: "📰",
    },
    {
      title: "Asphalt Flucht",
      description: {
        de: "Mein Skate-Game – direkt im Browser spielen",
        en: "My skate game – play right in your browser",
        es: "Mi juego de skate – juega directamente en el navegador",
      },
      url: "https://sortelba.github.io/AsphaltEscape/",
      emoji: "🎮",
    },
    {
      title: { de: "Neuestes Video", en: "Latest video", es: "Último vídeo" },
      description: { de: "Jetzt auf YouTube ansehen", en: "Watch now on YouTube", es: "Míralo ahora en YouTube" },
      url: "https://youtube.com/@sortelba",
      emoji: "🎬",
    },
    {
      title: "Solide",
      description: { de: "Meine Skate-Brand", en: "My skate brand", es: "Mi marca de skate" },
      url: "https://solide.myspreadshop.de/",
      emoji: "🔥",
    },
    {
      title: { de: "Skate-Kurse", en: "Skate lessons", es: "Clases de skate" },
      description: { de: "Skateboarden lernen mit mir", en: "Learn to skate with me", es: "Aprende a patinar conmigo" },
      url: "https://sortelba.de",
      emoji: "🛹",
    },
    {
      title: { de: "Skatepark-Map", en: "Skatepark map", es: "Mapa de skateparks" },
      description: {
        de: "Meine Skatepark-Karte – wird ständig erweitert",
        en: "My skatepark map – always growing",
        es: "Mi mapa de skateparks – siempre creciendo",
      },
      url: "https://maps.app.goo.gl/fDyRY5mAmn3Vvi7H8",
      emoji: "📍",
    },
  ],

  // Support me – Links und Krypto-Adressen (Antippen kopiert die Adresse)
  supportMe: {
    links: [
      {
        title: { de: "5 € schicken", en: "Send €5", es: "Enviar 5 €" },
        description: { de: "Über PayPal", en: "Via PayPal", es: "Por PayPal" },
        url: "https://paypal.me/sortelba/5EUR",
        emoji: "💸",
      },
      {
        title: { de: "Mein Merch Shop", en: "My merch shop", es: "Mi tienda de merch" },
        description: { de: "Shirts, Hoodies & Sticker", en: "Shirts, hoodies & stickers", es: "Camisetas, sudaderas y pegatinas" },
        url: "https://sortelba.myspreadshop.de/",
        emoji: "👕",
      },
    ],
    crypto: [
      { coin: "SOL", address: "9Vz8dvJjrs8ehxzrqYrgc1aEUxevxbskQwABvU99FbPB" },
      { coin: "BTC", address: "bc1pql0hcqjphttd0w9hg3dul06pdpx7y4alyv29j2l7dcxmuwv0hcmq2vehmh" },
      { coin: "ETH", address: "0x429d34BEdc92d111976f884048BFA7D089b45e1f" },
    ],
  },

  footer: "© 2026 Sortelba",
};

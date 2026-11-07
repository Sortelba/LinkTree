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
    affiliate: { de: "Affiliate", en: "Affiliate", es: "Afiliados" },
    affiliateNote: {
      de: "Wenn du über diese Links kaufst oder dich anmeldest, bekomme ich eine kleine Provision. Für dich ändert sich nichts.",
      en: "If you buy or sign up through these links, I earn a small commission. Nothing changes for you.",
      es: "Si compras o te registras con estos enlaces, recibo una pequeña comisión. Para ti no cambia nada.",
    },
    shopButton: { de: "Zum Shop", en: "Go to shop", es: "Ir a la tienda" },
    copyLabel: { de: "Code {code} kopieren", en: "Copy code {code}", es: "Copiar código {code}" },
    copied: { de: "Code „{code}“ kopiert", en: "Code “{code}” copied", es: "Código «{code}» copiado" },
    languageLabel: { de: "Sprache", en: "Language", es: "Idioma" },
  },

  // Verfügbare Icons: instagram, tiktok, youtube, x, twitch, facebook,
  // snapchat, threads, discord, spotify, github, mail, web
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

  // Affiliate-Links – hier deine persönlichen Affiliate-Links eintragen
  affiliate: [
    {
      name: "skatedeluxe",
      description: { de: "Skate-Onlineshop", en: "Online skate shop", es: "Tienda de skate online" },
      discount: { de: "5 € Neukunden", en: "€5 new customers", es: "5 € nuevos clientes" },
      code: "127F-076B-B5D6",
      note: {
        de: "Für Neukunden ab 50 € Bestellwert · gültig bis 06.01.2027",
        en: "For new customers on orders from €50 · valid until 6 Jan 2027",
        es: "Para nuevos clientes con pedidos desde 50 € · válido hasta el 06/01/2027",
      },
      url: "https://www.skatedeluxe.com/de/", // TODO: Affiliate-Link eintragen
      logo: "",
    },
    {
      name: "Trade Republic",
      description: {
        de: "Investieren, bezahlen & sparen – mit Willkommensbonus",
        en: "Invest, pay & save – with a welcome bonus",
        es: "Invierte, paga y ahorra – con bono de bienvenida",
      },
      url: "https://refnocode.trade.re/tc62gcs2",
      logo: "",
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
      name: "La Mezca Skateshop",
      description: { de: "Skateshop", en: "Skate shop", es: "Tienda de skate" },
      url: "https://la-mezca-skateshop.sumupstore.com/",
      logo: "",
    },
    {
      name: "Concretewave Skateshop",
      description: { de: "Skateshop in Köln-Ehrenfeld", en: "Skate shop in Cologne-Ehrenfeld", es: "Tienda de skate en Colonia-Ehrenfeld" },
      url: "https://www.concretewave.de/",
      logo: "",
    },
    {
      name: "Skateshop Konstanz",
      description: { de: "Skateshop von Skatern für Skater", en: "By skaters, for skaters", es: "De skaters para skaters" },
      url: "http://www.skateshop-konstanz.de/",
      logo: "",
    },
    {
      name: "Boardshop",
      description: { de: "Skateshop", en: "Skate shop", es: "Tienda de skate" },
      url: "https://www.boardshop.de/",
      logo: "",
    },
    {
      name: "Mantis Skateshop",
      description: { de: "Skateboards, Skate Gear & Streetwear", en: "Skateboards, skate gear & streetwear", es: "Skateboards, equipo y streetwear" },
      url: "https://mantisshop.de/",
      logo: "",
    },
    {
      name: "Kailua Skateshop",
      description: { de: "Skateshop in Lübeck – seit 1998", en: "Skate shop in Lübeck – since 1998", es: "Tienda de skate en Lübeck – desde 1998" },
      url: "https://kailua-skateshop.de/",
      logo: "",
    },
    {
      name: "Vamos Skateshop",
      description: { de: "Decks, Trucks, Wheels & Streetwear", en: "Decks, trucks, wheels & streetwear", es: "Tablas, ejes, ruedas y streetwear" },
      url: "https://www.vamos-skateshop.com/",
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
      title: { de: "Mein Merch Shop", en: "My merch shop", es: "Mi tienda de merch" },
      description: { de: "Shirts, Hoodies & Sticker", en: "Shirts, hoodies & stickers", es: "Camisetas, sudaderas y pegatinas" },
      url: "https://sortelba.myspreadshop.de/",
      emoji: "👕",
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

  footer: "© 2026 Sortelba",
};

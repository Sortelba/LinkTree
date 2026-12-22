# LinkTree

Meine Link-in-Bio-Seite: Socials, Sponsoren mit Rabattcodes, meine Projekte und Support-Möglichkeiten.

## Inhalte anpassen

Am einfachsten im **DashboardSortelba** über die kleine Kachel **LinkTree**: ändern, Vorschau ansehen, **Veröffentlichen**. Das Dashboard erledigt Commit, Push und die `?v=`-Nummer selbst.

Von Hand geht es so:

Alles steht in **`config.js`**: Name, Bio, Profilbild, Social-Links, Sponsoren (inkl. Rabattcode), Shops, Projekte und „Support me“ (PayPal, Merch, Krypto-Adressen).
Bilder (Profilbild, Sponsoren-Logos) in einen Ordner `assets/` legen und dort den Pfad eintragen, z. B. `"assets/avatar.jpg"`.

**Wichtig:** Nach jeder Änderung an `config.js`, `script.js` oder `style.css` in `index.html` die Nummer hinter `?v=` bei allen drei Dateien ändern (z. B. aktuelles Datum). Sonst zeigen Browser bis zu 10 Minuten lang alte und neue Dateien gemischt an.

## Online stellen (GitHub Pages)

1. Änderungen committen und pushen.
2. Auf GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`** → Save.
3. Nach ca. 1 Minute ist die Seite erreichbar unter: `https://sortelba.github.io/LinkTree/`

Diesen Link dann in Instagram, TikTok, YouTube usw. als Bio-Link eintragen.

## Lokal ansehen

`index.html` einfach im Browser öffnen.

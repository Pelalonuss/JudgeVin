# 🍷 JudgeVin - Wein Bewertungs App

Eine elegante Progressive Web App (PWA) zum Bewerten und Entdecken von Weinen aus aller Welt.

![JudgeVin Screenshot](https://via.placeholder.com/800x400/722F37/FDF5E6?text=JudgeVin)

## ✨ Features

- 🍷 **Weine bewerten** - Bewerte Weine mit bis zu 5 Sternen und füge persönliche Notizen hinzu
- 🔍 **Weine entdecken** - Durchsuche eine Datenbank mit Weinen aus aller Welt
- 📱 **PWA** - Installiere die App auf deinem Smartphone wie eine native App
- 💾 **Offline-fähig** - Deine Bewertungen werden lokal gespeichert
- 🎨 **Elegantes Design** - Organische, wein-inspirierte Benutzeroberfläche

## 🚀 Live Demo

Die App ist verfügbar unter: https://[DEIN-USERNAME].github.io/JudgeVin/

## 📱 Installation auf dem Smartphone

1. Öffne die App im Browser
2. Auf iOS: Tippe auf "Teilen" → "Zum Home-Bildschirm"
3. Auf Android: Tippe auf das Menü (⋮) → "App installieren" oder "Zum Startbildschirm hinzufügen"

## 🛠️ Lokale Entwicklung

### Voraussetzungen

- Node.js 18+ 
- npm oder yarn

### Installation

```bash
# Repository klonen
git clone https://github.com/[DEIN-USERNAME]/JudgeVin.git
cd JudgeVin

# Dependencies installieren
npm install

# Entwicklungsserver starten
npm run dev
```

Die App läuft dann auf `http://localhost:5173`

### Build für Produktion

```bash
npm run build
```

## 🚀 Deployment auf GitHub Pages

1. **Repository erstellen**: Erstelle ein neues Repository auf GitHub namens "JudgeVin"

2. **Code hochladen**:
```bash
git init
git add .
git commit -m "Initial commit: JudgeVin Wine Rating App"
git branch -M main
git remote add origin https://github.com/[DEIN-USERNAME]/JudgeVin.git
git push -u origin main
```

3. **GitHub Pages aktivieren**:
   - Gehe zu Settings → Pages
   - Wähle "GitHub Actions" als Source
   - Erstelle eine neue Workflow-Datei (siehe unten)

4. **Automatisches Deployment** (Optional):
```bash
npm run deploy
```

### GitHub Actions Workflow

Erstelle `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 🏗️ Technologie-Stack

- **React 18** - UI Framework
- **Vite** - Build Tool
- **Framer Motion** - Animationen
- **IndexedDB (idb)** - Lokale Datenspeicherung
- **Vite PWA Plugin** - Progressive Web App Funktionalität
- **Sample APIs** - Wein-Datenbank

## 📁 Projektstruktur

```
JudgeVin/
├── public/
│   └── wine-icon.svg      # App Icon
├── src/
│   ├── components/        # Wiederverwendbare Komponenten
│   │   ├── Navigation.jsx
│   │   ├── WineCard.jsx
│   │   └── Rating.jsx
│   ├── context/           # React Context
│   │   └── WineContext.jsx
│   ├── pages/             # Seiten-Komponenten
│   │   ├── Home.jsx
│   │   ├── MyWines.jsx
│   │   ├── Discover.jsx
│   │   ├── AddWine.jsx
│   │   └── WineDetail.jsx
│   ├── services/          # API & Datenbank
│   │   ├── database.js
│   │   └── wineApi.js
│   ├── styles/            # CSS Dateien
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

## 🎨 Design

Die App verwendet ein elegantes, wein-inspiriertes Farbschema:

- **Wine Deep** `#1a0a0c` - Haupthintergrund
- **Wine Red** `#722F37` - Primärfarbe
- **Wine Gold** `#D4AF37` - Akzentfarbe
- **Wine Cream** `#FDF5E6` - Text

## 📝 Lizenz

MIT License - Frei zur Verwendung und Modifikation.

## 🙏 Credits

- Wein-Datenbank: [Sample APIs](https://sampleapis.com/api-list/wines)
- Fonts: Cormorant Garamond & Lato von Google Fonts
- Icons: Custom SVG

---

**Prost! 🍷** Viel Spaß beim Bewerten deiner Weine!


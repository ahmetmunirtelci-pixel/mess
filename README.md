# Schach-Eröffnungstrainer

Persönlicher Trainer für Schach-Eröffnungen als installierbare Web-App (offline-fähig, Fortschritt per GitHub-Gist synchronisiert).

**App:** https://ahmetmunirtelci-pixel.github.io/mess/

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html` | Die fertige App (wird automatisch erzeugt – nicht direkt bearbeiten) |
| `sw.js` | Service Worker für den Offline-Modus |
| `manifest.webmanifest`, `*.png` | Name und Icons für den Home-Bildschirm |
| `dev/src/lines.js` | Alle Eröffnungen, Varianten, Erklärungen und Pfeile |
| `dev/src/app.js` | Programmlogik: Brett, Training, Bot, Sync |
| `dev/src/index.html` | Seitenvorlage mit Gestaltung (CSS) |
| `dev/validate.mjs` | Prüft alle Varianten auf legale Züge, Erklärungen und Pfeile |

## Neue Version bauen

```
cd dev
npm install
npm run build
```

`npm run build` prüft die Varianten und schreibt danach die fertige `index.html` ins Hauptverzeichnis.

## Varianten-Format

```
3.Bc4 {Läufer zielt auf f7. [c4f7r]}
```

Text in `{}` ist die Erklärung zum vorherigen Zug. Optional am Ende in `[]`: Pfeile `von`+`nach`+Farbe (`g` grün = Plan, `r` rot = Drohung, `b` blau = Deckung, `y` gelb) oder ein einzelnes Feld zum Markieren (`d5b`).

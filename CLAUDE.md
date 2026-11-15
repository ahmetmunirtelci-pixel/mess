# Hinweise für Claude

- Besitzer: Münir, kein IT-Hintergrund. Auf Deutsch antworten, Technik einfach erklären.
- Die App wird über GitHub Pages aus dem Branch `main` (Hauptverzeichnis) veröffentlicht. Änderungen direkt auf `main` pushen, wenn der Besitzer eine Änderung wünscht.
- Quellcode liegt in `dev/`. Nie `index.html` im Hauptverzeichnis von Hand bearbeiten, sondern in `dev/` ändern und `npm run build` ausführen (prüft Varianten und erzeugt `index.html`).
- Vor dem Push testen (z. B. mit Playwright: Linie durchspielen, keine Konsolenfehler).
- Fortschritt liegt beim Nutzer im localStorage und in einem geheimen Gist (`eroeffnungstrainer-progress.json`). Das Datenformat (`prog`-Objekt mit Schlüsseln `<kapitel-id>:<linien-index>`) nicht brechen: Kapitel-IDs und die Reihenfolge bestehender Linien beibehalten, neue Linien hinten anhängen.
- Die gleiche App läuft auch als claude.ai-Artefakt (Sync dort über den Artefakt-Speicher); `app.js` erkennt das automatisch.
- Gemeinsame Linien (z. B. ANTI_SIC) in lines.js immer kopiert einfügen (`.map(l => ({ ...l }))`), sonst überschreibt app.js die Linien-Indizes kapitelübergreifend.

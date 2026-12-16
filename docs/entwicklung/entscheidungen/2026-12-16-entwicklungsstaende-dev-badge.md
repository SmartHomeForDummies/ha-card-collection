# 2026-12-16: Entwicklungsstände mit -dev, Build-Kennung und Badge

## Kontext

Während der Token-Migration der Room Tile Card (Branch `feature/token-migration`) werden mehrere Entwicklungsstände nacheinander lokal in Home Assistant geladen. Ein geladener Stand ließ sich nicht eindeutig erkennen: Die Version blieb gleich, der Browser-Cache und die Bot-Commits von `build.yml` kamen hinzu.

## Optionen

- **Kennung:** Manueller Zähler (`-dev.N`) ist leicht zu lesen, wird aber vergessen und ist bei parallelen Commits nicht eindeutig. Die Commit-ID (`+<commit>`) kommt automatisch aus dem Build und ist eindeutig.
- **Ort des Badges:** Auf der Karte, zusätzlich im Picker, zusätzlich im Editor. Mehr Orte bedeuten mehr Code, der vor dem Release wieder sauber entfernt oder abgeschaltet werden muss.
- **Schalter:** Der Branch (alles außer `main` zeigt das Badge) trifft alle Karten, bringt das gebaute `dist/` mit Badge in den Merge und bräuchte einen Neubau auf `main`. Das `-dev` in der `VERSION` der Quelle trifft nur die Karte in Entwicklung, und das Entfernen ist ein sichtbarer Commit im PR.
- **Farben des Badges:** Token-Farben passen sich dem Design an. Im ersten Test war die Schrift im Theme-Design schwach lesbar, weil dort der Kartenhintergrund aus dem Dashboard kommt und halbtransparent ist. Feste Farben sind in jedem Design gleich lesbar.

## Entscheidung

- Eine Karte in Entwicklung hat eine `VERSION` mit `-dev`, z. B. `0.13.1-dev`.
- Der Build hängt die Commit-ID an: `0.13.1-dev+<commit>` (7 Zeichen, lokal `+local`). Sie steht im Attribut `data-build` und in der Konsolenmeldung.
- Das Badge „DEV <commit>“ erscheint nur auf der Karte, oben mittig. Es gibt kein Badge im Picker und im Editor.
- Das Badge hat feste Farben (Amber, Schwarz). Das ist die einzige Ausnahme von „keine festen Farben“.
- Der Schalter ist das `-dev` in der Quelle, nicht der Branch.
- Der Check „Room Tile Card build check“ schlägt bei Pull Requests nach `main` und bei Pushes auf `main` fehl, solange die `VERSION` auf `-dev` endet.

## Begründung

Eine automatische Kennung ist eindeutig und braucht keine Pflege. Die Beschränkung auf die Karte hält den Code klein. Der Schalter in der Quelle betrifft nur die Karte in Entwicklung und macht das Entfernen im PR sichtbar. Feste Farben sichern die Lesbarkeit (Klarheit vor Konsistenz in der Rangfolge der How-To) und sind unkritisch, weil das Badge nie in einem Release steckt.

## Folgen

- `src/shared/build-info.js` und `src/shared/dev-badge.css` sind gemeinsame Bausteine; das Build-Skript setzt `BUILD_ID` aus `BUILD_ID` oder `GITHUB_SHA`.
- `dist/` zeigt die Kennung des Commits, der den Build ausgelöst hat, also des Commits vor dem Bot-Commit. Der Build-Check übernimmt die `BUILD_ID` aus `dist/` für den Vergleich.
- Vor dem Merge nach `main`: `-dev` entfernen, den Bot-Commit mit dem neuen `dist/` abwarten, dann mergen.
- AGENTS.md, How-To, Token-Doku und PR-Vorlage nennen die Regel und die Ausnahme.
- Offen: Der Release-Check gilt bisher nur für die Room Tile Card. Andere Karten bekommen ihn, wenn sie migriert werden.

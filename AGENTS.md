# AGENTS.md

## Zweck

Dieses Repository enthält eigenständige Home-Assistant-Dashboard-Karten. Karten werden ohne YAML konfiguriert, ausschließlich über den Karten-Editor. Gestaltung, Code und Dokumentation sollen konsistent bleiben.

## Verbindliche Grundlagen

Vor jeder Änderung lesen:

- `docs/entwicklung/karten-howto.md` (Einstieg)
- der passende Teil unter `docs/entwicklung/howto/`
- `docs/entwicklung/design-tokens.md`
- `src/shared/design-tokens.css`

Bei Widersprüchen gilt die How-To. Design-Tokens sind die technische Quelle für Farben, Abstände, Radien und Zustände.

## Gestaltungsprinzipien

1. **Editor-first:** Keine YAML-Konfiguration als Voraussetzung. Alle Optionen müssen im Editor erreichbar und verständlich sein.
2. **Einheitliche Tokens:** Farben, Abstände, Radien und Typografie kommen aus den Design-Tokens. Keine festen Hex-Werte oder Magic Numbers in Karten-Styles. Ausnahmen sind das Dev-Badge (siehe Entwicklungsstände) und die in `docs/entwicklung/design-tokens.md` dokumentierten Ausnahmen.
3. **Themen:** `dark`, `theme`, `light` und `glass` müssen funktionieren. Kein Thema darf nur zufällig lesbar sein.
4. **Zustände:** Normal, Hinweis, Warnung und kritisch müssen klar unterscheidbar sein, ohne allein auf Farbe zu setzen.
5. **Lesbarkeit:** Ausreichender Kontrast, verständliche Beschriftungen und keine dekorativen Elemente, die Informationen überdecken.
6. **Responsivität:** Karten müssen in typischen Dashboard-Breiten und auf kleinen Bildschirmen funktionieren.
7. **Sprache:** Deutsch und Englisch pflegen. Einheiten und Zahlenformate dürfen die Bedeutung nicht verändern.
8. **Wiederverwendung:** Vor neuen Bausteinen prüfen, ob bestehende Karten oder gemeinsame Module genutzt werden können.
9. **Abweichungen:** Jede bewusste Abweichung wird im PR begründet und, wenn sie allgemein gilt, in der How-To dokumentiert.

## Änderung einordnen

| Art der Änderung | Zusätzlich erforderlich |
| --- | --- |
| Neue Karte | How-To, Design-Review, Doku DE/EN, Editor-Optionen |
| Änderung an einer Karte | PR-Checkliste, betroffene Themen und Zustände prüfen |
| Design-Token oder allgemeine Regel | Token-Doku, CSS, betroffene Karten und visuelle Tests |
| Bugfix | Ursache, Regressionstest, Doku nur bei Verhaltensänderung |

## Workflow

1. Änderung einordnen und betroffene Prinzipien nennen.
2. Bestehende Bausteine und Tokens prüfen.
3. Code und Doku im selben Arbeitsschritt ändern.
4. Build und Tests ausführen. `build.yml` baut `dist/` bei Pushes mit Änderungen in `src/` und committet es als Bot. Danach prüft derselbe Lauf im Schritt "Verify bundles" Syntax, Sprachtabellen und Token-Konstanten. `dist/` wird nie von Hand geändert. Workflow-Änderungen zuerst gegen `build.yml` prüfen; ein kartenbezogener Builder ist überflüssig.
5. Visuelle Prüfung in allen relevanten Themen.
6. PR-Checkliste ausfüllen.
7. Bei allgemeinen Änderungen eine Entscheidungsnotiz ergänzen.
8. Vor dem Merge nach `main` das `-dev` aus der Version entfernen.

## Entwicklungsstände und Versionen

So lassen sich lokal geladene Entwicklungsstände eindeutig erkennen:

- Solange eine Karte in Entwicklung ist, endet ihre `VERSION` auf `-dev`. Room Tile Card: `src/room-tile-card/00-header.js`, z. B. `0.13.1-dev`. House Status Card: `src/house-status-card/01-constants.js`, z. B. `1.1.0-dev`. FreshAirIQ Raumkarte: `src/freshairiq-climate-room-card/00-header-lang.js`, z. B. `0.11.0-dev`; für sie gibt es noch keinen Release-Check, das `-dev` also von Hand prüfen.
- Der Build hängt die Kennung des Quell-Commits an: `0.13.1-dev+5229d22` (7 Zeichen, bei lokalem Build `+local`). Sie steht im Attribut `data-build` der Karte und in der Konsolenmeldung beim Laden.
- Nur Karten mit `-dev` zeigen oben mittig auf der Karte ein Badge "DEV <commit>". Bei der House Status Card sitzt es ganz oben am Rand, damit die Kopfzeile frei bleibt. Im Picker und im Editor gibt es kein Badge.
- Das Badge hat feste Farben (Amber, Schwarz), damit es in jedem Design gleich auffällt und lesbar ist. Das ist die einzige Ausnahme von "keine festen Farben" im Dev-Betrieb; es steckt nie in einem Release.
- Die Kennung stammt vom Commit, der den Build auslöst. `dist/` zeigt deshalb die Kennung des Commits vor dem Bot-Commit.
- Technik: `src/shared/build-info.js`, `src/shared/dev-badge.css` und die Build-Skripte, die `BUILD_ID` setzen.
- Reihenfolge: Erst baut `build.yml` und committet `dist/`, danach prüft derselbe Lauf. Der Bot-Commit trägt kein `[skip ci]`, damit die Karten-Checks beim Öffnen eines Pull Requests auf dem fertigen Stand laufen. Der Push des Bots löst selbst keine Workflows aus.
- Release-Check: Die Checks "Room Tile Card build check" und "House Status Card build check" laufen bei Pull Requests und manuell. Sie schlagen bei Pull Requests nach `main` fehl, solange die `VERSION` der Karte auf `-dev` endet. Sie vergleichen außerdem `dist/` mit `src/`.
- Ablauf vor dem Merge: `-dev` entfernen, den grünen Lauf "Build dashboard bundles" mit dem Bot-Commit abwarten, dann den Pull Request öffnen oder aktualisieren.

## Neue Karte

- Editor-Optionen und Defaults dokumentieren.
- DE/EN-Doku anlegen.
- Picker- und Registrierungsdateien prüfen.
- Design-Review mit Screenshots für alle Themen.
- Keine stillen Abhängigkeiten von YAML oder manuellen Ressourcen.

## Allgemeine Änderungen und Design-Tokens

Eine Token- oder Prinzipienänderung ist keine normale Kartenänderung. Im selben PR oder in klar verknüpften PRs müssen aktualisiert werden:

- `docs/entwicklung/design-tokens.md`
- `src/shared/design-tokens.css`
- `docs/entwicklung/karten-howto.md` und der passende Teil unter `docs/entwicklung/howto/`, wenn sich eine Regel ändert
- betroffene Karten
- visuelle Tests und Screenshots
- Änderungslog oder Entscheidungsnotiz

## PR und Veröffentlichung

- Die PR-Vorlage vollständig ausfüllen.
- Keine Veröffentlichung ohne ausdrückliche Freigabe.
- Keine unbegründeten Abweichungen von den Gestaltungsprinzipien.
- Bei Unsicherheit die How-To oder eine Entscheidungsnotiz ergänzen, bevor der PR als fertig gilt.

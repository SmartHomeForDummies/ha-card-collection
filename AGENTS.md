# AGENTS.md

## Zweck

Dieses Repository enthält eigenständige Home-Assistant-Dashboard-Karten. Karten werden ohne YAML konfiguriert, ausschließlich über den Karten-Editor. Gestaltung, Code und Dokumentation sollen konsistent bleiben.

## Verbindliche Grundlagen

Vor jeder Änderung lesen:

- `docs/entwicklung/karten-howto.md`
- `docs/entwicklung/design-tokens.md`
- `src/shared/design-tokens.css`

Bei Widersprüchen gilt die How-To. Design-Tokens sind die technische Quelle für Farben, Abstände, Radien und Zustände.

## Gestaltungsprinzipien

1. **Editor-first:** Keine YAML-Konfiguration als Voraussetzung. Alle Optionen müssen im Editor erreichbar und verständlich sein.
2. **Einheitliche Tokens:** Farben, Abstände, Radien und Typografie kommen aus den Design-Tokens. Keine festen Hex-Werte oder Magic Numbers in Karten-Styles. Einzige Ausnahme: das Dev-Badge (siehe Entwicklungsstände).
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
4. Build und Tests ausführen. `build.yml` baut `dist/` bei Pushes mit Änderungen in `src/` und committet es als Bot; `dist/` wird nie von Hand geändert.
5. Visuelle Prüfung in allen relevanten Themen.
6. PR-Checkliste ausfüllen.
7. Bei allgemeinen Änderungen eine Entscheidungsnotiz ergänzen.
8. Vor dem Merge nach `main` das `-dev` aus der Version entfernen.

## Entwicklungsstände und Versionen

So lassen sich lokal geladene Entwicklungsstände eindeutig erkennen:

- Solange eine Karte in Entwicklung ist, endet ihre `VERSION` in `src/<karte>/00-header.js` auf `-dev`, z. B. `0.13.1-dev`.
- Der Build hängt die Kennung des Quell-Commits an: `0.13.1-dev+5229d22` (7 Zeichen, bei lokalem Build `+local`). Sie steht im Attribut `data-build` der Karte und in der Konsolenmeldung beim Laden.
- Nur Karten mit `-dev` zeigen oben mittig auf der Karte ein Badge „DEV <commit>“. Im Picker und im Editor gibt es kein Badge.
- Das Badge hat feste Farben (Amber, Schwarz), damit es in jedem Design gleich auffällt und lesbar ist. Das ist die einzige Ausnahme von „keine festen Farben“; es steckt nie in einem Release.
- Die Kennung stammt vom Commit, der den Build auslöst. `dist/` zeigt deshalb die Kennung des Commits vor dem Bot-Commit.
- Technik: `src/shared/build-info.js`, `src/shared/dev-badge.css` und das Build-Skript, das `BUILD_ID` setzt.
- Release-Check: Der Check „Room Tile Card build check“ schlägt bei Pull Requests nach `main` und bei Pushes auf `main` fehl, solange die `VERSION` auf `-dev` endet.
- Ablauf vor dem Merge: `-dev` entfernen, den Bot-Commit mit dem neuen `dist/` abwarten, dann mergen.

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
- `docs/entwicklung/karten-howto.md`, wenn sich eine Regel ändert
- betroffene Karten
- visuelle Tests und Screenshots
- Änderungslog oder Entscheidungsnotiz

## PR und Veröffentlichung

- Die PR-Vorlage vollständig ausfüllen.
- Keine Veröffentlichung ohne ausdrückliche Freigabe.
- Keine unbegründeten Abweichungen von den Gestaltungsprinzipien.
- Bei Unsicherheit die How-To oder eine Entscheidungsnotiz ergänzen, bevor der PR als fertig gilt.

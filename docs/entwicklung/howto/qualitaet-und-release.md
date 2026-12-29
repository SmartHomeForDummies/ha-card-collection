# How-To: Qualität und Release

Reviews, Entscheidungen, Dokumentation, Tests, Versionierung und Entwicklungsstände. Teil der [How-To: Neue Karten entwickeln](../karten-howto.md).

## Qualität und Reviews

Vor dem Abschluss prüfen:

- Definition of Done: Code, Editor, Doku DE/EN, Tests, Release-Text.
- Review durch eine zweite Person oder einen zweiten Durchlauf mit frischem Blick.
- Keine offenen `TODO` ohne Ticket oder dokumentierte Entscheidung.
- Keine stillen Breaking Changes.
- Neue öffentliche Schlüssel und Defaults sind dokumentiert.
- Die Doku beschreibt das Verhalten, nicht die interne Umsetzung.

## Entscheidungen dokumentieren

Größere Entscheidungen und bewusste Abweichungen werden als kurze Entscheidungsnotiz festgehalten:

- Kontext: Warum steht die Entscheidung an?
- Optionen: Was wurde geprüft?
- Entscheidung: Was gilt?
- Begründung: Warum diese Lösung?
- Folgen: Was ändert sich, was bleibt offen?

Ablage: `docs/entwicklung/entscheidungen/` mit Datum und kurzem Titel. So bleibt nachvollziehbar, warum eine Karte vom Grundkonzept abweicht.

## Dokumentation

Jede Karte hat eine deutsche und eine englische Doku mit gleicher Struktur und gleichen Fakten.

Pflichtabschnitte:

1. Titel, Sprachlink, Versionsangabe, Kurzbeschreibung, Vorschaubild.
2. Installation und minimales Beispiel.
3. Modi bzw. Hauptfunktionen.
4. Entitäten: Welche Domain und Geräteklasse gehört wohin?
5. Warnungen: Wann erscheint Hinweis oder Alarm, welche Defaults gelten, was ist konfigurierbar?
6. Konfiguration: die wichtigsten Schlüssel und Beispiele.
7. Darstellung: Designs, Farben, Icons, Presets.
8. Editor: Aufbau und Besonderheiten.
9. Fehlersuche.
10. Versionshinweise bzw. Migration, falls nötig.

Regeln:

- Die englische Fassung ist keine wörtliche, sondern eine gleichwertige Übersetzung.
- Schlüsselbegriffe, Defaults und Tabellen müssen in beiden Fassungen übereinstimmen.
- Tabellen für Zuordnungen und Schwellen sind Pflicht, keine Prosa.
- Jede Aussage muss zum Code passen. Bei Unsicherheit den Code prüfen oder die Stelle als offen markieren.
- Keine internen Dateinamen oder Build-Details in der Nutzerdoku, außer für die Fehlersuche.
- Bilder liegen in `docs/images/` und werden mit relativem Pfad eingebunden.

## Tests und Prüfung

Vor dem Commit:

- Syntaxprüfung und Build ohne Fehler.
- Karte und Editor mit einer minimalen Konfiguration aufbauen.
- Jeden Modus und jedes Popup einmal öffnen.
- Leere, unbekannte und nicht verfügbare Entitäten prüfen.
- Deutsch und Englisch prüfen.
- Celsius und Fahrenheit prüfen.
- Schmale Ansicht und Reduced Motion prüfen.
- Keine `console`-Fehler, keine doppelten Custom-Element-Registrierungen.

Automatisierte Tests mit DOM-Platzhaltern sind nützlich, ersetzen aber keinen Test in einer echten Home-Assistant-Installation. Diese Grenze wird in der Doku offen benannt.

## Versionierung und Release

- Version nach semantischer Versionierung: `MAJOR.MINOR.PATCH`.
- Neue Funktion: `MINOR`, Fehlerbehebung: `PATCH`, inkompatible Änderung: `MAJOR`.
- Die Version steht in der Karte, in `dist`, in der Doku und im Release-Text.
- Release-Text in `docs/releases/v<version>.md`, deutsch und bei Bedarf englisch.
- Änderungen an öffentlichen YAML-Schlüsseln brauchen einen Migrationhinweis.
- Vor dem Release: `-dev` aus der Version entfernen, alle zusammengehörigen Dateien bauen, Version erhöhen, Ressourcen-Cache im Dashboard leeren, vollständig neu laden.

### Entwicklungsstände

So lassen sich lokal geladene Entwicklungsstände eindeutig erkennen:

- Solange eine Karte in Entwicklung ist, endet ihre `VERSION` in `src/<karte>/00-header.js` auf `-dev`, z. B. `0.13.1-dev`.
- Der Build hängt die Kennung des Quell-Commits an: `0.13.1-dev+5229d22` (7 Zeichen, bei lokalem Build `+local`). Sie steht im Attribut `data-build` der Karte und in der Konsolenmeldung beim Laden.
- Nur Karten mit `-dev` zeigen oben mittig auf der Karte ein Badge „DEV <commit>“. Im Picker und im Editor gibt es kein Badge.
- Das Badge hat feste Farben (Amber, Schwarz), damit es in jedem Design und Theme gleich auffällt und lesbar ist. Das ist die einzige Ausnahme von „keine festen Farben“. Es steckt nie in einem Release, weil die Version dann nicht auf `-dev` endet.
- Die Kennung stammt vom Commit, der den Build auslöst. `dist/` zeigt deshalb die Kennung des Commits vor dem Bot-Commit von `build.yml`.
- Technik: `src/shared/build-info.js`, `src/shared/dev-badge.css` und das Build-Skript, das `BUILD_ID` setzt. Der Build-Check vergleicht `dist/` mit einem frischen Build und übernimmt dafür die `BUILD_ID` aus `dist/`.
- Release-Check: Der Check „Room Tile Card build check“ schlägt bei Pull Requests nach `main` und bei Pushes auf `main` fehl, solange die `VERSION` auf `-dev` endet.
- Ablauf vor dem Merge: `-dev` entfernen, den Bot-Commit mit dem neuen `dist/` abwarten, dann mergen.

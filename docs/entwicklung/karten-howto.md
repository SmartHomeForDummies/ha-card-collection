# How-To: Neue Karten entwickeln

Diese Anleitung beschreibt, wie neue Karten in der Sammlung entstehen, ohne bewährte Teile neu zu erfinden. Sie gilt für neue Karten und für größere Erweiterungen. Wo eine Regel nicht passt, wird die Abweichung begründet und dokumentiert.

## Aufbau dieser How-To

Die How-To ist in einen Einstieg und vier Teile gegliedert. Jede Datei bleibt unter etwa 15 KB, damit sie vollständig gelesen werden kann.

| Teil | Inhalt |
| --- | --- |
| [Gestaltung](howto/gestaltung.md) | Gestaltungsprinzipien, Designs, Farben, Icons, Pflege der Prinzipien und Änderungslog |
| [Aufbau und Code](howto/aufbau-und-code.md) | Projektstruktur, Module, gemeinsame Bausteine, Abhängigkeiten, Laufzeit, Sicherheit, Performance |
| [Verhalten der Karte](howto/verhalten.md) | Datenschutz, Automatik, Defaults, Editor, Zustände, Sprache, Einheiten, Abkündigungen |
| [Qualität und Release](howto/qualitaet-und-release.md) | Reviews, Entscheidungen, Dokumentation, Tests, Versionierung, Entwicklungsstände |

### Vor einer Aufgabe lesen

Immer zuerst diesen Einstieg. Danach der passende Teil:

| Aufgabe | Lesen |
| --- | --- |
| Neue Karte beginnen | Aufbau und Code, Verhalten der Karte, Checkliste unten |
| Aussehen, Farben, Designs, Icons | Gestaltung und [Design-Tokens](design-tokens.md) |
| Editor, Defaults, Sprache, Einheiten, Zustände | Verhalten der Karte |
| Dokumentation, Tests, Version, Release | Qualität und Release |
| Prinzip oder Regel ändern | Gestaltung (Pflege der Prinzipien) und [Entscheidungen](entscheidungen/README.md) |

Regel für diese Dateien: Eine Dokumentdatei bleibt unter etwa 15 KB. Wird sie größer, wird sie nach Aufgabe geteilt, nicht gekürzt.

## Grundsatz: ein einheitliches Grundkonzept

Ziel ist ein gemeinsames Grundkonzept für alle Karten: gleiche Sprache, gleiche Einheitenlogik, gleiche Designsprache, gleicher Editor-Aufbau und gleiche Dokumentationsstruktur. Neue Karten sollen sich wie Teile derselben Sammlung anfühlen.

Vorhandene Karten sind dabei **Referenz, nicht Maßstab**. Ein Muster wird übernommen, wenn es fachlich richtig, in sich stimmig, barrierefrei und wartbar umgesetzt ist. Es wird nicht übernommen, nur weil es in einer bestehenden Karte vorkommt.

Prüffragen vor der Übernahme:

- Ist die Lösung fachlich richtig und vollständig?
- Passt sie zum restlichen Konzept oder ist sie ein Sonderfall?
- Ist sie in beiden Sprachen und beiden Einheitensystemen konsistent?
- Ist sie im Editor verständlich und ohne YAML bedienbar?
- Ist sie dokumentiert und testbar?
- Gibt es einen einfacheren gemeinsamen Baustein?

Wenn eine bestehende Lösung diese Prüfung nicht besteht, wird sie verbessert oder durch einen gemeinsamen Baustein ersetzt. Eine neue Karte darf ein schlechtes Muster nicht weiterführen.

## Übernehmen, verbessern, ergänzen

| Fall | Vorgehen |
| --- | --- |
| Muster ist gut und passt | Übernehmen, unverändert und ohne lokale Variante |
| Muster ist gut, aber unvollständig | Gemeinsam ergänzen und in allen betroffenen Karten nachziehen |
| Muster ist widersprüchlich | Im Grundkonzept klären, dann vereinheitlichen |
| Muster fehlt | Zuerst prüfen, ob es einen gemeinsamen Baustein geben sollte |
| Muster ist nur ein Kompromiss | Nicht kopieren; als offene Stelle markieren und besser lösen |

Bestehende Karten sind auch eine Quelle für **fehlende Elemente**. Vor einer neuen Karte wird geprüft, was im Grundkonzept noch nicht abgedeckt ist, zum Beispiel:

- neue Geräteklassen oder Domains,
- neue Einheiten oder Regionen,
- neue Zustände und Warnstufen,
- neue Editor-Felder oder Migrationen,
- neue Design- oder Barrierefreiheitsanforderungen,
- neue Dokumentationsabschnitte.

Fehlende Elemente werden zuerst als Erweiterung des Grundkonzepts beschrieben. Erst danach wird entschieden, ob sie in eine Karte, einen gemeinsamen Baustein oder nur in die Doku gehören.

## Allgemein oder detailliert?

Nicht jede Regel gehört auf dieselbe Ebene. Allgemeine Prinzipien gelten für alle Karten. Detaillierte Regeln gelten für eine Karte oder einen Kartentyp und werden dort dokumentiert.

| Thema | Allgemeingültig | Detaillierte Regel |
| --- | --- | --- |
| Lokaler Betrieb | Keine externen Netzwerkaufrufe, keine Telemetrie | Welche optionalen Dienste eine Karte ausdrücklich unterstützt |
| Abhängigkeiten | Nur wenn funktional nötig, mit Rückfall | Konkrete Integration, Mindestversion, Verhalten bei Fehlen |
| Automatik | Bereich, Geräteklasse und Labels nutzen | Welche Domain und Geräteklasse zu welcher Kachel oder Gruppe gehört |
| Filter | Einschluss und Ausschluss trennen, leer = alle | Genaue Schlüsselnamen und Priorität je Gruppe |
| Defaults | Sinnvolle Standardwerte, nur Abweichungen speichern | Konkrete Zahlen, Einheiten und Grenzen |
| Reset | Gesamte Karte und sinnvolle Abschnitte zurücksetzen | Welche Felder ein Abschnitt-Reset umfasst |
| Icons | Frei wählbar, mit Fallback | Verfügbare Icon-Felder und Zustände |
| Sprache | DE/EN gleichwertig | Konkrete Schlüssel und Texte |
| Einheiten | Celsius/Fahrenheit korrekt | Konkrete Schwellen und Umrechnung |
| Doku | Gleiche Struktur in DE/EN | Kartenbezogene Abschnitte und Tabellen |

Allgemeine Regeln stehen in dieser How-To. Detaillierte Regeln stehen in der jeweiligen Kartendoku und werden nur dort geändert, wo sie wirklich kartenbezogen sind.

## Zusammenarbeit mit dem Assistenten

Für die Zusammenarbeit gelten diese Regeln:

- Vor neuer Logik zuerst nach vorhandenen Bausteinen suchen und benennen, was wiederverwendet wird.
- Bestehende Muster nur übernehmen, wenn sie dem Grundkonzept entsprechen; sonst Verbesserung vorschlagen.
- Keine stillen Änderungen an bestehenden Karten. Auswirkungen auf Doku, Editor und Tests mitdenken.
- Änderungen als vollständige Dateien oder als klar abgegrenzten Patch liefern, nicht als unfertige Schnipsel.
- Vor dem Schreiben in ein Repository immer fragen. Erst nach Freigabe committen oder veröffentlichen.
- Bei Unsicherheiten den Code prüfen, statt zu raten. Offene Punkte ausdrücklich nennen.
- Doku und Code im selben Arbeitsschritt aktualisieren.
- Vor einer Änderung diesen Einstieg und den passenden Teil lesen (siehe Tabelle „Vor einer Aufgabe lesen“).
- Commit-Titel nach `typ(bereich): kurze Beschreibung`, z. B. `docs(room-tile-card): Warnstufen ergänzen`.

## Checkliste für eine neue Karte

- [ ] Vorhandene Karte oder Baustein als Grundlage benannt
- [ ] Geprüft, ob das Muster dem Grundkonzept entspricht
- [ ] Fehlende Elemente benannt und eingeordnet
- [ ] Abweichungen begründet und dokumentiert
- [ ] Eigener Präfix und Custom-Element-Name
- [ ] Quelle in `src/<karte>/`, Build in `dist/`
- [ ] Module klein genug und in einem Durchgang lesbar
- [ ] Gemeinsame Bausteine statt Kopien verwendet
- [ ] Picker und Sammlung registriert
- [ ] Sprachtabelle DE/EN vollständig
- [ ] Einheitenlogik inkl. Fahrenheit
- [ ] Designs und CSS-Variablen übernommen
- [ ] Editor mit Defaults, Hilfetexten und Migration
- [ ] Zustände und Schwellen zentral definiert
- [ ] Doku DE/EN mit Zuordnungs- und Warn-Tabelle
- [ ] Vorschaubild und Release-Text
- [ ] Tests und Prüfung in Home Assistant
- [ ] Prinzipien bei Bedarf aktualisiert
- [ ] Keine `-dev`-Version im Release
- [ ] Commit und Veröffentlichung freigegeben

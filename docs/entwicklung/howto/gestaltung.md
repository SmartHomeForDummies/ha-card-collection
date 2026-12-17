# How-To: Gestaltung

Gestaltungsprinzipien, Designs, Farben, Icons und die Pflege der Prinzipien. Teil der [How-To: Neue Karten entwickeln](../karten-howto.md).

## Gestaltungsprinzipien

Diese Prinzipien gelten, solange kein begründeter Sonderfall vorliegt.

1. **Einheitlichkeit:** Gleiche Begriffe, gleiche Bedienung und gleiche Optik für gleiche Aufgaben.
2. **Klarheit:** Der wichtigste Zustand ist sofort erkennbar. Farbe allein reicht nicht; Icon, Text oder Markierung ergänzen.
3. **Robustheit:** Leere, unbekannte und nicht verfügbare Entitäten dürfen die Karte nicht brechen.
4. **Zweisprachigkeit:** Deutsch und Englisch sind gleichwertig, nicht nachträglich ergänzt.
5. **Einheiten:** Celsius und Fahrenheit werden korrekt behandelt; eigene Werte werden nicht still umgerechnet.
6. **Theme-Treue:** Designs nutzen CSS-Variablen und fügen sich in das Dashboard ein.
7. **Bedienbarkeit:** Alles Wesentliche ist im visuellen Editor erreichbar; YAML bleibt Alternative.
8. **Barrierefreiheit:** Tastatur, Fokus, Kontrast und Reduced Motion werden mitgedacht.
9. **Dokumentierbarkeit:** Jede Regel ist so klar, dass sie in beiden Sprachen beschrieben werden kann.
10. **Weiterentwicklung:** Prinzipien sind keine Momentaufnahme. Neue Erkenntnisse führen zu einer bewussten Aktualisierung.

### Rangfolge bei Konflikten

Wenn Prinzipien einander widersprechen, gilt diese Reihenfolge:

1. **Korrektheit und Sicherheit:** Keine falschen Zustände, keine Daten an Dritte, keine Bedienung, die Schaden anrichten kann.
2. **Klarheit:** Der wichtigste Zustand ist erkennbar, auch ohne Farbe und ohne Vorwissen.
3. **Konsistenz:** Gleiche Aufgaben sehen gleich aus und verhalten sich gleich.
4. **Effizienz:** Wenige Bedienschritte, kurze Ladezeiten, geringe Rechenlast.
5. **Ästhetik:** Schöne Gestaltung unterstützt die vorherigen Punkte, ersetzt sie aber nicht.

Eine Abweichung von dieser Reihenfolge wird begründet und dokumentiert.

### Visuelle Prinzipien

- **Hierarchie:** Pro Karte gibt es eine klare Hauptinformation. Details erscheinen im Popup oder in einem aufgeklappten Bereich, nicht gleichzeitig mit allem anderen.
- **Dichte:** Kompakt, aber nicht gedrängt. Abstände folgen einer kleinen Skala, z. B. 4, 8, 12, 16 px.
- **Typografie:** Wenige Größen und Gewichte. Große Werte sind tabellarisch ausgerichtet, lange Namen werden gekürzt und im Popup vollständig gezeigt.
- **Farben:** Farbe unterstützt den Zustand, trägt ihn aber nie allein. Kontrast mindestens 4,5:1 für Text, 3:1 für große Elemente und grafische Zustände.
- **Bewegung:** Animationen sind kurz, erklären eine Änderung und lenken nicht ab. Reduced Motion schaltet sie ab.
- **Themes:** Jede Ansicht wird in `dark`, `theme`, `light` und `glass` geprüft. Keine festen Farben, die im Theme brechen. Einzige Ausnahme: das Dev-Badge (siehe [Qualität und Release](qualitaet-und-release.md#versionierung-und-release)).
- **Responsive:** Die Karte funktioniert ab 320 px Breite ohne horizontales Scrollen. Inhalte passen sich der Containerbreite an.
- **Zustände:** Laden, leer, unbekannt, nicht verfügbar und Fehler sehen unterschiedlich aus und haben einen verständlichen Text.
- **Interaktion:** Tippen und langer Druck sind über Karten hinweg gleich belegt. Destruktive Aktionen brauchen eine Bestätigung oder eine klare Rückmeldung.
- **Icons:** Eine konsistente Icon-Familie und -größe. Icons ergänzen Text, ersetzen ihn aber nicht bei wichtigen Informationen.

### Design-Review

Vor dem Abschluss einer Karte wird sie visuell und interaktiv geprüft:

- Screenshots bei 320, 400 und 768 px Breite.
- Deutsch und Englisch, Celsius und Fahrenheit.
- `dark`, `theme`, `light` und `glass`.
- Leere, unbekannte und nicht verfügbare Entitäten.
- Tastaturfokus, Popup öffnen/schließen, Reduced Motion.
- Kontrast und Touch-Ziele.
- Keine abgeschnittenen Texte, keine überlappenden Elemente, kein horizontales Scrollen.

Die Ergebnisse werden kurz im Pull Request festgehalten. Auffälligkeiten, die nicht behoben werden, werden als offene Punkte dokumentiert.

## Designs und Gestaltung

Neue Karten erben die vorhandene Designsprache, soweit sie dem Grundkonzept entspricht:

- Designs: `theme` (Standard für neue Karten), `dark`, `light`, `glass`. Bestehende Karten behalten `dark` als Standard, bis sie eigens umgestellt werden ([Entscheidung vom 2026-12-17](../entscheidungen/2026-12-17-theme-als-standard-neue-karten.md)). Verbindliche Werte und Namen stehen in [Design-Tokens](../design-tokens.md).
- Akzentfarbe über `accent`, sonst Türkis bzw. Theme-Primärfarbe.
- Farben als Hex-Werte in YAML immer zitieren.
- Zustandsfarben über `colors.<bereich>` mit `base` und `ranges` bzw. `states`.
- Keine festen Farben im Rendering, sondern CSS-Variablen. Im Theme-Design kommen die Farben aus dem Dashboard.
- Eckenradius, Rahmen, Schatten, Transparenz und Unschärfe über `appearance` steuern.
- Reduced Motion respektieren: Animationen bei `prefers-reduced-motion` abschalten.
- Popups bleiben deckend, auch wenn die Karte transparent ist.
- Icons über `icons` überschreibbar machen; Standard sind MDI-Icons.
- Die Karte muss bei 320 px Breite noch bedienbar sein und mit der Containerbreite skalieren.

Vorhandene Presets und Vorlagen wiederverwenden, statt neue zu erfinden. Ein neues Design nur dann, wenn es einen klaren, dokumentierten Mehrwert hat und zum Grundkonzept passt.

## Icons

Icons sind frei wählbar, wo sie einen fachlichen oder gestalterischen Nutzen haben.

- Sinnvolle Standard-Icons verwenden, aber nicht erzwingen.
- Icon je Entität, Zustand oder Slot überschreibbar machen.
- Ohne eigene Angabe das Home-Assistant-Icon bzw. ein passendes MDI-Icon nutzen.
- Icon und Text müssen den Zustand auch ohne Farbe verständlich machen.
- Keine Icons als einzigen Träger einer wichtigen Information.
- Icon-Auswahl im Editor anbieten, mit Vorschau und Rückfall auf den Standard.

## Pflege der Gestaltungsprinzipien

Die Prinzipien sind ein lebendes Dokument. Sie werden aktualisiert, wenn neue Karten, neue Home-Assistant-Funktionen, neue Einheiten, neue Designs oder neue Erkenntnisse aus Fehlern und Nutzerfeedback dazukommen.

Ablauf:

1. **Auslöser benennen:** Was ist neu oder was funktioniert nicht?
2. **Auswirkung prüfen:** Welche Karten, Editoren und Doku-Stellen sind betroffen?
3. **Prinzip formulieren:** Kurz, prüfbar und mit Begründung.
4. **Entscheidung festhalten:** Übernehmen, verbessern oder bewusst ablehnen.
5. **Nachziehen:** Betroffene Karten und Doku im selben Arbeitsschritt anpassen.
6. **Versionieren:** Änderung an den Prinzipien mit Datum und kurzer Begründung eintragen.

Regeln für Änderungen:

- Keine stillen Änderungen an Prinzipien.
- Ein neues Prinzip braucht ein Beispiel und eine Gegenprobe.
- Ein Prinzip darf ein altes ersetzen, wenn es nachweislich besser ist.
- Abweichungen werden dokumentiert und befristet, nicht dauerhaft als Sonderfall geduldet.
- Die Prinzipien werden nicht an eine einzelne Karte gebunden.

Änderungslog:

| Datum | Änderung | Grund |
| --- | --- | --- |
| 2026-12-16 | Erste Fassung | Einheitliches Grundkonzept für neue Karten |
| 2026-12-16 | Entwicklungsstände (`-dev`, Build-Kennung, Badge) ergänzt; Dev-Badge als einzige Ausnahme von „keine festen Farben“ | Lokale Entwicklungsstände eindeutig erkennen, ohne dass das Branding in Releases landet |
| 2026-12-17 | Standard-Design für neue Karten ist `theme`; bestehende Karten bleiben bei `dark` | Neue Karten sollen sich ohne Einstellung in das Dashboard einfügen, ohne das Aussehen bestehender Karten still zu ändern |
| 2026-12-17 | How-To in Einstieg und vier Teile aufgeteilt; Inhalt unverändert | Jede Datei soll vollständig lesbar bleiben (unter etwa 15 KB) |

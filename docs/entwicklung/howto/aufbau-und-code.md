# How-To: Aufbau und Code

Projektstruktur, Module, gemeinsame Bausteine, Abhängigkeiten, Laufzeit, Sicherheit und Performance. Teil der [How-To: Neue Karten entwickeln](../karten-howto.md).

## Projektstruktur

Eine Karte besteht aus diesen Teilen:

| Teil | Ort | Zweck |
| --- | --- | --- |
| Quelle | `src/<karte>/` | Aufgeteilt in nummerierte Dateien, z. B. `00-header.js`, `05-i18n.js`, `30-style.js` |
| Build | `dist/<karte>.js` | Gebündelte, auslieferbare Datei |
| Picker | `dist/<karte>-picker.js` | Eintrag im Kartenwähler |
| Sammlung | `dist/ha-card-collection.js` | Registriert die Karten zentral |
| Doku DE | `docs/de/<karte>.md` | Deutsch |
| Doku EN | `docs/<karte>.md` | Englisch |
| Bilder | `docs/images/` | Vorschau und Screenshots |
| Release | `docs/releases/` | Versionshinweise |

Regeln:

- Nur `ha-card-collection.js` wird als Ressource registriert. Karten-, Editor- und Picker-Dateien werden nicht zusätzlich geladen.
- `src/` ist die Quelle der Wahrheit. `dist/` wird gebaut, nicht von Hand gepflegt. Den Bau übernimmt `build.yml` bei jedem Push mit Änderungen in `src/`; die Action committet `dist/` als Bot.
- Dateinamen und YAML-Schlüssel sind englisch und sprachunabhängig.
- Eine Karte bekommt einen eindeutigen Präfix `shfd-` und einen eigenen Custom-Element-Namen.

## Module und Lesbarkeit

Die Karte wird in Module aufgeteilt, die jede für sich vollständig gelesen und verstanden werden können. Das ist keine reine Ordnungsfrage: Zu große Dateien erschweren Prüfung, Änderung und verlässliche Antworten.

Richtwerte:

- Ein Modul hat **eine klare Aufgabe**, z. B. Konstanten, Sprache, Hilfsfunktionen, Rendering, Editor, Styles oder Registrierung.
- Zielgröße: **200–400 Zeilen**. Obergrenze: **600 Zeilen oder etwa 40 KB**, je nach Anteil von Tabellen und Kommentaren.
- Größere Sprachtabellen, Editor-Schemata und statische Daten werden in eigene Module ausgelagert.
- Kein Modul enthält mehrere große Themen gleichzeitig. „Alles zum Editor“ wird weiter geteilt, wenn es zu groß wird.
- Eine Datei muss in einem Durchgang lesbar sein, ohne versteckte Seiteneffekte.
- Generated code und minifizierte Dateien gehören nicht nach `src/`.

Aufbau eines Moduls:

- Kopfkommentar mit Zweck, Exporten und Abhängigkeiten.
- Klare Importe und Exporte, keine versteckten globalen Variablen.
- Keine zirkulären Abhängigkeiten.
- Registrierung nur an einer Stelle, typischerweise `90-register.js`.
- Hilfsfunktionen, die mehrere Karten brauchen, wandern in gemeinsame Module statt in jede Karte kopiert zu werden.

Wenn ein Modul die Obergrenze überschreitet, wird es nach Aufgabe geteilt, nicht nach Zeilenzahl. Beispiel: `06-editor-texts.js` wird zu `06-editor-texts-base.js` und `06-editor-texts-advanced.js`, wenn beide Teile unabhängig lesbar sind.

## Gemeinsame Bausteine

Wiederkehrende Logik gehört in gemeinsame Bausteine, sobald sie in mehr als einer Karte vorkommt:

| Baustein | Inhalt |
| --- | --- |
| Sprache | `t()`-Helfer, Sprachtabellen, Fallback DE/EN |
| Einheiten | Temperatur, Leistung, Energie, Druck, Umrechnung und Formatierung |
| Design | CSS-Variablen, Farben, Radien, Schatten, Reduced Motion |
| Build | `src/shared/build-info.js` und `src/shared/dev-badge.css`: Build-Kennung und Entwicklungs-Badge |
| Editor | `src/shared/editor-inputs.js`: Zahlen-, Text- und Farbfelder mit Prüfung, Fehlerhinweis und Zurücksetzen (Mixin für Editor-Klassen, Details in [Entscheidung 2026-12-17](../entscheidungen/2026-12-17-gemeinsame-editor-felder.md)); außerdem Labels, Hilfetexte, Migration alter Schlüssel |
| Zustände | Verfügbarkeit, Warnstufen, Zeitstufen, Formatierung von Dauer |
| Doku | gemeinsame Tabellenstruktur und Formulierungen |

Ein gemeinsamer Baustein wird zuerst eingeführt, wenn die zweite Karte ihn braucht. Nicht jede Karte bekommt eine eigene Kopie.

## Abhängigkeiten

Neue Karten hängen nicht von anderen Integrationen, Custom Cards oder Frontend-Bibliotheken ab, wenn die Aufgabe mit Bordmitteln lösbar ist.

- Keine harte Abhängigkeit von Mushroom, UIX, button-card oder ähnlichen Karten.
- Andere Integrationen nur nutzen, wenn die Funktion sonst nicht sinnvoll umsetzbar ist.
- Optionale Integrationen erkennen und unterstützen, aber ohne sie weiter funktionieren.
- Fehlt eine optionale Integration, bleibt die Karte bedienbar und zeigt einen verständlichen Zustand.
- Jede Abhängigkeit wird in der Doku genannt, mit Zweck und Verhalten bei Nichtverfügbarkeit.
- Keine stillen Abhängigkeiten, die erst beim Öffnen der Karte zu Fehlern führen.

## Laufzeit und Home-Assistant-Lebenszyklus

- `setConfig` validiert die Konfiguration und speichert nur gültige Werte.
- `hass` wird ohne unnötige Kopien verarbeitet; Renderings reagieren nur auf relevante Änderungen.
- Timer, Listener und Observer werden in `disconnectedCallback` entfernt.
- Keine Arbeit in kurzen Intervallen, wenn sie nur bei Änderungen nötig ist. Throttling oder Debouncing verwenden.
- Keine direkten Mutationen an `hass.states` oder fremden Objekten.
- Fehlende Entitäten, `unavailable` und `unknown` führen zu einem klaren Zustand, nicht zu einer Exception.
- Fehler werden einmalig und verständlich geloggt, nicht bei jedem Rendering.

## Sicherheit und Barrierefreiheit

- Entitätsnamen, Attribute und Zustände vor der Ausgabe escapen.
- Kein `innerHTML` mit ungeprüften Daten, kein `eval`, keine externen Skripte.
- Fokus nach dem Öffnen und Schließen von Popups korrekt setzen.
- Tastaturbedienung für alle Aktionen sicherstellen; sichtbarer Fokus.
- Ausreichender Kontrast, nicht nur Farbe als Zustandsträger.
- `prefers-reduced-motion` respektieren.
- Keine unnötigen personenbezogenen Daten speichern oder senden.

## Browser und Home-Assistant-Versionen

- Aktuelle Home-Assistant-Version und die vorherige unterstützen, solange nichts dagegen spricht.
- Standard-APIs des Browsers verwenden; Fallingbacks nur, wenn sie einen echten Nutzen haben.
- Keine Funktionen einsetzen, die in der Zielumgebung nicht verfügbar sind, ohne Alternative.
- Die unterstützte Mindestversion in der Doku nennen, wenn sie vom Standard abweicht.

## Abhängigkeiten und Performance

- Keine externen Laufzeitabhängigkeiten, wenn die Plattform die Aufgabe bereits löst.
- Keine CDN-Links, keine nachgeladenen Schriften oder Bibliotheken.
- Bundle-Größe im Blick behalten; keine doppelten Bibliotheken in einer Karte.
- Teure Berechnungen nur bei relevanten Änderungen ausführen.
- Auf schwachen Geräten testen; flüssiges Scrollen und Öffnen von Popups sind Teil der Qualität.
- Bilder und Icons sparsam einsetzen; keine großen Hintergrundbilder erzwingen.

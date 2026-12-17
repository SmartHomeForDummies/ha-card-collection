# How-To: Neue Karten entwickeln

Diese Anleitung beschreibt, wie neue Karten in der Sammlung entstehen, ohne bewährte Teile neu zu erfinden. Sie gilt für neue Karten und für größere Erweiterungen. Wo eine Regel nicht passt, wird die Abweichung begründet und dokumentiert.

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
- **Themes:** Jede Ansicht wird in `dark`, `theme`, `light` und `glass` geprüft. Keine festen Farben, die im Theme brechen. Einzige Ausnahme: das Dev-Badge (siehe Versionierung und Release).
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
| Editor | Feldtypen, Labels, Hilfetexte, Migration alter Schlüssel |
| Zustände | Verfügbarkeit, Warnstufen, Zeitstufen, Formatierung von Dauer |
| Doku | gemeinsame Tabellenstruktur und Formulierungen |

Ein gemeinsamer Baustein wird zuerst eingeführt, wenn die zweite Karte ihn braucht. Nicht jede Karte bekommt eine eigene Kopie.

## Lokaler Betrieb und Datenschutz

Karten funktionieren vollständig lokal. Sie senden keine Daten an Dritte. Verbindungen gehen ausschließlich an die lokale Home-Assistant-Instanz, etwa über `callWS` oder `callService`.

- Keine Telemetrie, kein Analytics, keine Crash-Reports an externe Dienste.
- Keine externen CDNs, Schriftarten, Icons oder Bilder. Alle Ressourcen liegen im Repository oder in Home Assistant.
- Keine Anfragen an Cloud-Dienste, außer der Nutzer richtet sie ausdrücklich selbst ein.
- Keine Speicherung personenbezogener Daten außerhalb der Home-Assistant-Konfiguration.
- Keine versteckten Downloads oder Nachladen von Code zur Laufzeit.
- Hintergrundbilder nur über lokale Pfade (`/local/`, `/media/`, `/api/image/`), keine Internetadressen.
- Wenn eine Funktion ohne externe Quelle nicht möglich ist, wird das klar dokumentiert und ist standardmäßig aus.

## Abhängigkeiten

Neue Karten hängen nicht von anderen Integrationen, Custom Cards oder Frontend-Bibliotheken ab, wenn die Aufgabe mit Bordmitteln lösbar ist.

- Keine harte Abhängigkeit von Mushroom, UIX, button-card oder ähnlichen Karten.
- Andere Integrationen nur nutzen, wenn die Funktion sonst nicht sinnvoll umsetzbar ist.
- Optionale Integrationen erkennen und unterstützen, aber ohne sie weiter funktionieren.
- Fehlt eine optionale Integration, bleibt die Karte bedienbar und zeigt einen verständlichen Zustand.
- Jede Abhängigkeit wird in der Doku genannt, mit Zweck und Verhalten bei Nichtverfügbarkeit.
- Keine stillen Abhängigkeiten, die erst beim Öffnen der Karte zu Fehlern führen.

## Automatische Befüllung und Filter

Karten sollen sich möglichst weit selbst aus der Home-Assistant-Struktur befüllen. Der Nutzer soll nur eingreifen, wo es fachlich nötig ist.

- Bereich, Geräteklasse, Domain und Labels als Grundlage der Automatik verwenden.
- Bei Raumkarten den Raum bzw. Bereich als zentrale Angabe nutzen.
- Leere Filter bedeuten „alle passenden Entitäten“, nicht „keine“.
- Einschluss- und Ausschlussfilter klar trennen. Ausschluss gewinnt gegen Einschluss.
- Globale und gruppenspezifische Filter kombinieren.
- Bereits ausdrücklich gewählte Entitäten nicht durch eine Automatik überschreiben.
- Eine Aktion „Neu zuordnen“ anbieten, die die Automatik bewusst erneut ausführt.
- Vor dem Speichern eine Vorschau zeigen, welche Entitäten betroffen sind.
- Bei fehlender Bereichszuordnung einen verständlichen Hinweis geben.

## Konfiguration und Defaults

Feste Werte im Code sind die Ausnahme. Sinnvolle Einstellungen werden im Editor zugänglich, mit einem klaren Standardwert.

- Defaults im Code zentral definieren und im Editor anzeigen.
- Nur Abweichungen vom Standard speichern.
- Häufige Einstellungen sichtbar anbieten; seltene unter „Erweitert“.
- Keine Einstellung verstecken, die das Verhalten wesentlich verändert.
- „Auf Standard zurücksetzen“ für die gesamte Karte und, wo sinnvoll, je Abschnitt anbieten.
- Ein Reset entfernt nur die zugehörigen Abweichungen, nicht Entitäten oder eigene Inhalte.
- Nach einem Reset muss die Karte ohne weiteren Eingriff wieder funktionieren.
- Technische Grenzen und ungültige Werte im Editor prüfen und erklären.

## Icons

Icons sind frei wählbar, wo sie einen fachlichen oder gestalterischen Nutzen haben.

- Sinnvolle Standard-Icons verwenden, aber nicht erzwingen.
- Icon je Entität, Zustand oder Slot überschreibbar machen.
- Ohne eigene Angabe das Home-Assistant-Icon bzw. ein passendes MDI-Icon nutzen.
- Icon und Text müssen den Zustand auch ohne Farbe verständlich machen.
- Keine Icons als einzigen Träger einer wichtigen Information.
- Icon-Auswahl im Editor anbieten, mit Vorschau und Rückfall auf den Standard.

## Zweisprachigkeit

Jede neue Karte ist von Anfang an zweisprachig. Deutsch und Englisch werden nicht nachträglich ergänzt.

- Die Sprache kommt aus Home Assistant: `de`, wenn die HA-Sprache mit `de` beginnt, sonst `en`.
- Alle sichtbaren Texte stehen in einer Sprachtabelle, nicht direkt im Rendering.
- Die Tabellen haben identische Schlüssel in beiden Sprachen. Fehlt ein Schlüssel, ist das ein Fehler.
- YAML-Schlüssel, Entitäts-IDs und Zustände von Home Assistant werden nicht übersetzt.
- Editor-Beschriftungen, Hilfetexte, Fehlermeldungen, Popups und Leerzustände sind ebenfalls zweisprachig.
- Zahlen, Datum und Dauer werden über `Intl` bzw. `toLocaleString` mit der aktiven Sprache formatiert.

Beispiel für den Aufbau:

```js
const I18N = {
  de: { title: 'Raumklima', open: 'Offen', offline: 'Offline' },
  en: { title: 'Room climate', open: 'Open', offline: 'Offline' },
};
```

## Temperatur und Einheiten

Die Karte folgt dem Einheitensystem von Home Assistant. Standardwerte werden in Celsius beschrieben und bei Fahrenheit umgerechnet.

- Systemeinheit über `hass.config.unit_system.temperature` lesen.
- Sensoren mit eigener Einheit (`°C`, `°F`) umrechnen, bevor verglichen wird.
- Temperaturdifferenzen anders behandeln als Absolutwerte: Differenz mal 1,8, absoluter Wert plus 32.
- Standardwerte für Fahrenheit bewusst runden, z. B. 18 °F Differenz und 61 °F Raum-Untergrenze.
- Eigene YAML-Werte werden bei einem Systemwechsel nicht automatisch umgerechnet. Das muss in der Doku stehen.
- Bei Leistung, Energie, Druck und anderen Einheiten genauso vorgehen: Einheit am Sensor lesen, in eine Basiseinheit umrechnen, erst dann summieren oder vergleichen.

## Designs und Gestaltung

Neue Karten erben die vorhandene Designsprache, soweit sie dem Grundkonzept entspricht:

- Designs: `theme` (Standard für neue Karten), `dark`, `light`, `glass`. Bestehende Karten behalten `dark` als Standard, bis sie eigens umgestellt werden ([Entscheidung vom 2026-12-17](entscheidungen/2026-12-17-theme-als-standard-neue-karten.md)). Verbindliche Werte und Namen stehen in [Design-Tokens](design-tokens.md).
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

## Editor

Die Konfiguration erfolgt über den visuellen Editor. YAML ist eine Alternative, nicht der primäre Weg.

- Der Editor zeigt Standardwerte an, speichert aber nur Abweichungen.
- Felder werden nach Aufgabe gruppiert: Raum, Modus, Entitäten, Filter, Darstellung.
- Nicht relevante Felder werden ausgeblendet, nicht deaktiviert.
- Jedes Feld hat Label und Hilfetext in beiden Sprachen.
- Änderungen werden als Vorschau gezeigt und erst mit „Speichern“ übernommen.
- Alte oder flache Schlüssel werden erkannt und mit einem Hinweis auf den neuen Namen abgewiesen.
- Der Editor darf eine ältere Konfiguration öffnen und beim nächsten Speichern in die aktuelle Struktur schreiben.
- Entitätsauswahl nach Bereich und Geräteklasse filtern; Labels als zusätzliche Filter anbieten.

## Zustände, Schwellen und Warnstufen

Warnlogik wird einheitlich aufgebaut:

- Stufen: normal, Hinweis, Alarm. Nicht jede Anzeige braucht alle Stufen.
- Eine Stufe `0` schaltet sie ab, sofern sie konfigurierbar ist.
- Zeitstufen in Minuten, Werte mit Einheit in der Doku nennen.
- Erst den Zustand prüfen, dann die Dauer, dann die Farbe bestimmen.
- Kritische Zustände dürfen nicht nur über Farbe erkennbar sein: Icon, Text oder Markierung ergänzen.
- Schwellen und Defaults an einer Stelle im Code definieren und im Editor sowie in der Doku daraus ableiten.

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

## Abhängigkeiten und Performance

- Keine externen Laufzeitabhängigkeiten, wenn die Plattform die Aufgabe bereits löst.
- Keine CDN-Links, keine nachgeladenen Schriften oder Bibliotheken.
- Bundle-Größe im Blick behalten; keine doppelten Bibliotheken in einer Karte.
- Teure Berechnungen nur bei relevanten Änderungen ausführen.
- Auf schwachen Geräten testen; flüssiges Scrollen und Öffnen von Popups sind Teil der Qualität.
- Bilder und Icons sparsam einsetzen; keine großen Hintergrundbilder erzwingen.

## Browser und Home-Assistant-Versionen

- Aktuelle Home-Assistant-Version und die vorherige unterstützen, solange nichts dagegen spricht.
- Standard-APIs des Browsers verwenden; Fallingbacks nur, wenn sie einen echten Nutzen haben.
- Keine Funktionen einsetzen, die in der Zielumgebung nicht verfügbar sind, ohne Alternative.
- Die unterstützte Mindestversion in der Doku nennen, wenn sie vom Standard abweicht.

## Abkündigungen

- Öffentliche Schlüssel werden nicht still entfernt.
- Abkündigungen werden in Doku und Release-Text genannt, mit Ersatz und Zeitraum.
- Der Editor erkennt alte Schlüssel und bietet einen Migrationshinweis.
- Entfernt wird erst in einer passenden Major-Version oder nach einem klar dokumentierten Zeitraum.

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

## Zusammenarbeit mit dem Assistenten

Für die Zusammenarbeit gelten diese Regeln:

- Vor neuer Logik zuerst nach vorhandenen Bausteinen suchen und benennen, was wiederverwendet wird.
- Bestehende Muster nur übernehmen, wenn sie dem Grundkonzept entsprechen; sonst Verbesserung vorschlagen.
- Keine stillen Änderungen an bestehenden Karten. Auswirkungen auf Doku, Editor und Tests mitdenken.
- Änderungen als vollständige Dateien oder als klar abgegrenzten Patch liefern, nicht als unfertige Schnipsel.
- Vor dem Schreiben in ein Repository immer fragen. Erst nach Freigabe committen oder veröffentlichen.
- Bei Unsicherheiten den Code prüfen, statt zu raten. Offene Punkte ausdrücklich nennen.
- Doku und Code im selben Arbeitsschritt aktualisieren.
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

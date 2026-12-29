# SHFD FreshAirIQ Raumkarte

[English](../freshairiq-climate-room-card.md) · [Deutsch](freshairiq-climate-room-card.md)

Version 0.11.0

Raumklima, Lüftungsempfehlung, Schimmelrisiko und frei konfigurierbare Außenwerte mit integriertem visuellem Editor.

![FreshAirIQ Klimakarte](../images/climate-card.png)

Das Bild zeigt die Farben vor Version 0.10. Aufbau und Inhalt sind gleich; die Messwertfarben hängen jetzt vom gewählten [Design](#design) ab.

## Einstieg und Voraussetzungen

Die automatische Datenübernahme verwendet die [FreshAirIQ-Integration](https://github.com/rupascha/freshairiq) und das Attribut `freshairiq_room_payload` ihres Aktionssensors. Einzelne Messwerte können durch eigene Sensoren ersetzt werden. Die Karte rendert ihre Kacheln selbst; für die Collection einschließlich der normalen Raumkarte beachte auch deren [Installationshinweise](room-card.md#installation-und-einstieg).

Lade den Collection-Einstiegspunkt als JavaScript-Modul: `/hacsfiles/ha-card-collection/ha-card-collection.js`, manuell `/local/ha-card-collection/ha-card-collection.js`. Keine zusätzliche Editor- oder Darstellungsdatei registrieren und keine zweite Kopie der Karte neben der Collection laden. Wähle **SHFD FreshAirIQ Raumkarte** in der Kartenauswahl oder verwende:

```yaml
type: custom:shfd-freshairiq-room-card
title: Raumklima
rooms:
  - recommendation_entity: sensor.freshairiq_wohnzimmer_aktion
```

Die Innenzeile zeigt Empfehlung, absolute Feuchte, Temperatur und Schimmelrisiko. Ersetze die Beispiel-ID durch deinen Aktionssensor.

### Sprache

Karte und Editor sind zweisprachig: **Deutsch**, wenn die Sprache von Home Assistant mit `de` beginnt, sonst **Englisch**. Die YAML-Schlüssel sind in beiden Sprachen identisch. Texte, die FreshAirIQ selbst liefert (zum Beispiel die Begründung einer Empfehlung oder Raumnamen im Payload), erscheinen unverändert. Diese Anleitung nennt die deutschen Editor-Beschriftungen; die englischen stehen in der [englischen Anleitung](../freshairiq-climate-room-card.md).

## Editorstruktur und direkte Vorschau

Der Editor hat vier aufklappbare Hauptbereiche mit Icon, aufgebaut wie bei der House Status Card. **Innen** und **Außen** sind gleich aufgebaut:

| Position | Innen | Außen |
| --- | --- | --- |
| 1 | Räume (Aktionssensor, Name/Icon, Sensoren, Abweichungen je Raum) | Name und Icon |
| 2 | Überschriften | Überschriften |
| 3 | Messwerte (Beschriftungen und Farben je Wert) | Messwerte (eine Gruppe je Spalte) |
| 4 | Details (aufklappbare Raumdetails) | Wetter |
| 5 | Kacheln | Kacheln |

Die beiden anderen Bereiche sind **Kartentitel** (Titel, Schriftgröße, Farbe) und **Darstellung** (Design, Abstände, Trennlinien, Kartenfläche, Rahmen, Schatten und Hintergrund nach Empfehlung). Zugeklappte Überschriften zeigen Zusammenfassungen, etwa die Raumanzahl oder „individuell eingestellt“.

Gültige Änderungen aktualisieren die Vorschau sofort. Zahlen und Farben werden während der Eingabe angewendet; Textfelder, Entitäts-IDs und Bereichsgrenzen beim Verlassen des Feldes; Schalter und Listen unmittelbar. Dauerhaft gespeichert wird die Karte erst mit **Speichern** im Home-Assistant-Dialog. Ungültige oder unvollständige Eingaben zeigen einen Hinweis am Feld und ersetzen nicht den letzten gültigen Wert. Das Öffnen des Editors schreibt nie Standardwerte in deine Konfiguration. Beim Ändern speichert der Editor nur Abweichungen: Ein Wert, der dem Standard entspricht, steht danach nicht mehr in der YAML. Ausnahmen je Raum bleiben immer erhalten.

Felder, die gerade nicht zutreffen, sind ausgeblendet, zum Beispiel die Detailoptionen bei ausgeschalteten Details. Gespeicherte Werte bleiben dabei erhalten. Farbfelder zeigen die Farbe, die im gewählten Design tatsächlich gilt.

### Zurücksetzen-Schaltflächen

Kleine Schaltflächen neben einem Feld folgen einer Regel:

- **Zurücksetzen** stellt den automatischen, den Design- oder den Standardwert des Feldes wieder her (zum Beispiel die Standard-Schriftgröße oder die Standardfarbe eines Zustands).
- **Leeren** entfernt einen Wert ohne Standard: Sensoren, den Kartentitel und die Farbe eines Farbbereichs (leere Farbe = neutrale Kachel).

Gruppenschaltflächen nennen ihren Umfang: **Farben zurücksetzen**, **Abstände zurücksetzen**, **Kacheln zurücksetzen**, **Beschriftungen zurücksetzen**, **Spalten zurücksetzen**, **Abweichungen zurücksetzen** (nur die Anzeige-Ausnahmen eines Raums), **Design zurücksetzen** (zurück auf „Theme“) und **Gesamte Darstellung zurücksetzen** (`appearance` und `design`). **Karte zurücksetzen** entfernt nach einer Rückfrage alle Einstellungen dieser Karte, auch Räume und Sensoren. Hinzufügen beginnt mit „+“ (**+ Raum hinzufügen**, **+ Spalte hinzufügen**, **+ Bereich hinzufügen**), Entfernen heißt **Raum entfernen**, **Spalte entfernen**, **Außenbereich entfernen**.

## Räume und Karten-Optionen

| Option | Bedeutung / Standard |
| --- | --- |
| `title` | Optionale Überschrift; weglassen oder `title: ""`, um die Titelzeile samt Innenabstand zu entfernen |
| `title_font_size` | Standard 20 px, ganze Zahlen 10–72 |
| `title_color` | Optionale CSS-Farbe, sonst Textfarbe des Designs |
| `design` | Farbwelt: `theme` (Standard), `dark`, `light` oder `glass`, siehe [Design](#design) |
| `rooms` | Innenräume; Aktionssensor unter `recommendation_entity` zuordnen |
| `indoor`, `outdoor`, `appearance` | Einstellungen der Innenseite, der Außenseite und der Kartenfläche (Abschnitte unten) |

Raumoptionen: `recommendation_entity`, optional `name`, `icon` und eigene Sensoren `temperature_entity`, `absolute_humidity_entity`, `mould_entity`, `humidity_entity`. Name, Icon und Werte stammen aus dem Payload, solange du sie nicht ersetzt. Ein Raum kann zusätzlich `show_room_heading`, `show_details`, `details_label_mode`, `hide_missing_details` und `detail_fields` überschreiben. Zusätzliche Messstellen unter `children` bleiben über YAML möglich; ohne eigene Überschreibungen verwenden sie die Innen-Vorgaben, nicht die Überschreibungen ihres übergeordneten Raums.

Editorpfad: **Innen → Räume → Raum n**: Aktionssensor (Auswahl nur FreshAirIQ-Aktionssensoren mit Raumname, bereits verwendete ausgeblendet), **Name und Icon**, **Messwertsensoren ersetzen** und **Von den Vorgaben abweichen**.

## Überschriften, Details und Beschriftungen

Schlüssel unter `indoor` gelten für alle Innenräume, solange ein Raum sie nicht überschreibt; `outdoor` hat eigene Werte für `show_room_heading` und `show_header`.

| Option | Verhalten |
| --- | --- |
| `show_room_heading` | Raumüberschrift mit Icon und Namen, Standard `true` |
| `show_header` | Spaltenbeschriftungen, Standard `true`; unabhängig von der Überschrift |
| `show_details` | Aufklappbare Raumdetails, Standard `true` |
| `hide_missing_details` | `true` (Standard) blendet fehlende Werte aus, `false` zeigt Platzhalter |
| `detail_fields` | Feldliste; eine Liste am Raum ersetzt die globale vollständig, `[]` bedeutet keine Felder |
| `details_label_mode` | Aufklapptext, siehe unten |
| `column_labels` | Eigene Beschriftungen für `recommendation`, `absolute_humidity`, `temperature`, `mould` |

| `details_label_mode` | Aufklapptext bei vorhandenen Details |
| --- | --- |
| `auto` (Standard) | `Details` bei sichtbarer Raumüberschrift, sonst Raumname |
| `room_name` | Raumname |
| `details` | `Details` |
| `auto_hide_empty` | Wie `auto`; zusätzlich entfällt die Ersatz-Namenszeile, wenn keine Details anzeigbar sind und die Überschrift ausgeblendet ist |

Details sind gruppiert (Raumklima, Lüftung & Prognose, Fenster & Lüftungsvorgang, Feuchtequellen, Datenqualität & Lernen); Überschriften erscheinen ab zwei sichtbaren Gruppen. Ein Klick auf einen Wert öffnet den Verlauf. Die Entität stammt aus dem Payload (`<feld>_entity_id`), einem eigenen Raumsensor, ab FreshAirIQ 1.1.1 aus den dort eingerichteten Sensoren (Temperatur, relative Feuchte, CO₂, VOC, Feinstaub; nur bei genau einem Sensor je Messgröße) oder aus dem Gerät des Aktionssensors; Fensterkontakte zeigen ihren Status rechts. Der Öffnungszustand ist nicht klickbar.

Standard-Detailfelder: `reason`, `humidity`, `delta_g_m3`, `surface_rh`, `opening_state`, `measurement_frame_reason`. Nullwerte bleiben sichtbar; Sitzungsfelder benötigen eine aktive Lüftung; CO₂, VOC und Feinstaub eine verfügbare Messung.

Diese Felder sind zunächst ausgeschaltet und brauchen die passenden Daten im Payload:

| Feld | Zeigt | Sichtbar |
| --- | --- | --- |
| `goal_state` | Lüftungsziele: Istwert, Ziel und Stand für Feuchte, CO₂ und Temperatur | bei mindestens einem aktiven Ziel |
| `forecast_optimal_close_in_min` | Voraussichtliche Lüftungsdauer | vor dem Lüften, wenn Lüften sinnvoll ist |
| `post_close_stabilization` | Ergebnis der letzten Lüftung: bis zum Schließen entfernte Feuchte und wie viel davon kurz danach noch entfernt ist | einige Minuten nach dem Schließen |
| `ventilation_blocked` | Lüften eingeschränkt wegen Pollen oder Feinstaub außen | nur bei überschrittenem Grenzwert |
| `voc`, `pm25` | VOC und Feinstaub im Raum | bei verfügbarer Messung |

```yaml
indoor:
  show_header: true
  show_details: true
  hide_missing_details: true
  detail_fields: [reason, humidity, delta_g_m3]
  column_labels:
    recommendation: Lüftung
    temperature: Raumtemperatur
rooms:
  - recommendation_entity: sensor.freshairiq_wohnzimmer_aktion
    name: Wohnzimmer
  - recommendation_entity: sensor.freshairiq_bad_aktion
    name: Bad
    detail_fields: [reason, humidity, surface_rh, moisture_source_message]
  - recommendation_entity: sensor.freshairiq_keller_aktion
    show_details: false
```

Editorpfade: **Innen → Überschriften**, **Innen → Details**, **Innen → Messwerte → [Wert] → Spaltenbeschriftung**. Die Ausnahmen je Raum stehen unter **Innen → Räume → Raum n → Von den Vorgaben abweichen**; **Abweichungen zurücksetzen** entfernt nur diese fünf Überschreibungen.

## Außenwerte: Spalten

Die Außenzeile besteht aus bis zu **sechs Spalten**. Jede Spalte hat eine Messgröße, einen Sensor und eine optionale Beschriftung:

```yaml
outdoor:
  name: Draußen
  columns:
    - type: temperature
      entity: sensor.aussen_temperatur
      colors: {enabled: true}
    - type: humidity
      entity: sensor.aussen_feuchte
    - type: absolute_humidity
      entity: sensor.aussen_absolute_feuchte
    - type: dew_point
      entity: sensor.aussen_taupunkt
      label: Taupunkt
    - type: custom
      entity: sensor.aussen_helligkeit
      label: Licht
      unit: lx
      decimals: 0
```

| Spaltenoption | Bedeutung |
| --- | --- |
| `type` | `humidity`, `absolute_humidity`, `temperature`, `dew_point` oder `custom` |
| `entity` | Sensor der Spalte; ohne Sensor zeigt die Kachel `–` |
| `label` | Beschriftung; der Standard hängt von der Messgröße ab |
| `unit` | Überschreibt die Einheit des Sensors |
| `decimals` | 0–4, Standard 1 |
| `colors` | `enabled` und `ranges`, siehe [Farben](#farben) |

Die Messgröße legt Standardbeschriftung, Einheit und Farbgrenzen fest. `custom` akzeptiert nur Zahlenwerte (keine Texte wie „Sonnig“) und hat keine Standard-Farbgrenzen. Ohne `columns` erscheinen die vier Standardspalten (relative Feuchte, absolute Feuchte, Temperatur, Taupunkt). Der Taupunkt wird nicht berechnet.

**Sensorvorschläge** werden nach Messgröße gefiltert: Feuchte → Geräteklasse Luftfeuchtigkeit, absolute Feuchte → Einheit g/m³, Temperatur und Taupunkt → Geräteklasse Temperatur, `custom` → alle Sensoren. Der Hinweis unter dem Feld nennt die Trefferzahl; **Alle Sensoren vorschlagen (Filter aus)** schaltet den Filter ab, und du kannst jederzeit eine beliebige Entitäts-ID eintippen. Sieht der Sensor nach einer anderen Messgröße aus, übernimmt **Messgröße übernehmen** die passende. Die Vorschläge laden beim Klick in ein Feld, damit der Editor auch bei großen Installationen schnell bleibt.

Editorpfad: **Außen → Messwerte → [Spalte]**; **+ Spalte hinzufügen**, **Nach oben/unten**, **Spalte entfernen** und **Spalten zurücksetzen** verwalten die Liste. Der Außenbereich lässt sich mit **Außenbereich entfernen** löschen.

### Wetter

```yaml
outdoor:
  weather_entity: weather.home
  show_weather: true
  show_forecast: true
  forecast_type: daily   # daily, hourly, twice_daily
```

Für die aufklappbare Wetterkarte ist eine Wetterentität nötig; der Vorhersagetyp muss von der Integration unterstützt werden. Pfad: **Außen → Wetter**. Die Wetterdetails sind unabhängig von `show_details` der Innenräume.

## Farben

Farben kennzeichnen Werte und Zustände; sie ändern nie FreshAirIQ-Berechnungen. Die Standardfarben kommen aus dem gewählten [Design](#design); eigene Farben gelten in jedem Design unverändert.

| Farbe | Empfehlung | Schimmelrisiko |
| --- | --- | --- |
| Grün | In Ordnung | Gering |
| Gelb | Warten | Leicht erhöht |
| Orange | Schließen | Erhöht |
| Rot | Nicht lüften, Sensor prüfen | Hoch |
| Dunkelrot | – | Sehr hoch |
| Blau | Lüften, Weiterlüften, Indirekt lüften, Vollständig öffnen | – |
| Cyan | Zum Kühlen lüften | – |
| Grau | Nur beobachten | – |

Standardgrenzen der Farbbereiche (Wert ab):

| Messwert | Blau | Cyan | Grün | Gelb | Orange | Rot |
| --- | --- | --- | --- | --- | --- | --- |
| Temperatur innen (°C) | darunter | – | 18 | 24 | 26 | 28 |
| Temperatur außen (°C) | darunter | 0 | 10 | 20 | 28 | – |
| Absolute Feuchte (g/m³) | darunter | – | 7 | 10 | 12 | 14 |
| Relative Feuchte (%) | darunter | – | 40 | 70 | 85 | – |
| Taupunkt (°C) | darunter | 0 | 10 | 16 | 20 | – |

- **Empfehlung** und **Schimmelrisiko** verwenden Zustandsfarben: `indoor.colors.recommendation.states` und `indoor.colors.mould.states` (Schlüssel = Zustand, Wert = Farbe; leer = neutrale Kachel).
- **Temperatur** und **absolute Feuchte** (innen) sowie jede **Außenspalte** verwenden Farbbereiche.
- Innenfarben sind standardmäßig aktiv; Farben der Außenspalten brauchen `colors.enabled: true`. Ausschalten behält die Regeln.

Bereiche haben genau einen Grundbereich (`above: null`) und eindeutige numerische Untergrenzen. Ein Wert erhält die Farbe der höchsten Grenze, die er erreicht (inklusive). Eine leere Farbe bedeutet neutrale Kachel, nicht die Standardfarbe. Grenzen sind Darstellungshilfen, keine Gesundheits- oder Schimmelbewertung. Hex-Farben in YAML zitieren.

```yaml
indoor:
  colors:
    temperature:
      enabled: true
      ranges:
        - {above: null, color: "#90CAF9"}
        - {above: 18, color: "#A5D6A7"}
        - {above: 24, color: "#FFE082"}
    recommendation:
      states:
        ventilate: "#42A5F5"
```

Editorpfade: **Innen → Messwerte → [Wert] → Farben** und **Außen → Messwerte → [Spalte] → Farben**.

## Kacheln

Kacheleinstellungen gibt es getrennt für `indoor.tile` und `outdoor.tile` (Editor: **Innen/Außen → Kacheln**), dazu `item_gap` je Seite:

| Option | Bedeutung | Werte |
| --- | --- | --- |
| `font_size` | Schriftgröße der Kacheln | 8–48 px |
| `padding_vertical` | Innenabstand oben und unten | 0–40 px |
| `tint_strength` | Hintergrundtönung von Kacheln ohne Messwertfarbe | 0–100 %, Standard 12; 0 transparent |
| `tint_color` | Farbe dieser Tönung | beliebige CSS-Farbe; Standard ist die Akzentfarbe des Designs (bei `theme` die Primärfarbe deines Themes) |
| `item_gap` (an `indoor`/`outdoor`) | Abstand zwischen Kacheln | 0–100 px |

```yaml
outdoor:
  tile:
    font_size: 13
    padding_vertical: 6
    tint_color: "#2E7D32"
    tint_strength: 15
```

Es gibt keine feste Kachelhöhe: Sie ergibt sich aus der Texthöhe plus zweimal dem vertikalen Innenabstand, und alle Kacheln einer Zeile übernehmen die Höhe der höchsten. Die Standardwerte sind responsiv (Schrift 14 px / Innenabstand 9 px, schmale Ansicht bis 380 CSS-px: 12 px / 8 px); ausdrücklich gesetzte Werte gelten bei jeder Breite unverändert. Sehr kleine Schriften bleiben schwer les- und antippbar. Bei hoher Tönungsstärke die Lesbarkeit des Textes prüfen.

## Darstellung

### Design

`design` steht auf der obersten Ebene der Karte und legt die Farbwelt fest:

| Wert | Wirkung |
| --- | --- |
| `theme` (Standard) | Farben, Schrift, Rahmen, Schatten und Eckenradius deines Home-Assistant-Themes |
| `dark` | Feste dunkle Fläche mit hellen Pastellfarben |
| `light` | Feste helle Fläche mit dunkler Schrift |
| `glass` | Dunkle, halbtransparente Fläche mit Weichzeichner |

```yaml
type: custom:shfd-freshairiq-room-card
design: glass
rooms:
  - recommendation_entity: sensor.freshairiq_wohnzimmer_aktion
```

Ohne Angabe oder bei einem unbekannten Wert gilt `theme`; der Editor speichert den Standard nicht. Im Design `theme` folgen auch die Messwertfarben deinem Theme: Grün `--success-color`, Gelb `--warning-color`, Rot `--error-color`, Blau `--info-color`; Orange ist eine Mischung aus Warn- und Fehlerfarbe. In den drei festen Designs sind es Pastelltöne. In der YAML können diese Farben als `var(--hrc-v-green)` und ähnlich erscheinen; so passen sie sich beim Wechsel des Designs an.

Pfad: **Darstellung → Design → Farbwelt**. Einstellungen unter `appearance` haben Vorrang vor dem Design.

### Kartenfläche, Rahmen und Schatten

`appearance` betrifft nur diese Karteninstanz: `padding`, `section_spacing`, `dividers` (`enabled`, `width`, `color`), `background` (`mode`: `theme`, `transparent`, `custom`, dazu `color`), `border` (`enabled`, `width`, `color`, `radius`) und `shadow` (`mode`, `value`). Abstände und Radius erlauben 0–100 px, Linienstärken 0–10 px; `0` ist gültig. Ein eigener Hintergrund oder Schatten verlangt seine Farbe beziehungsweise seinen Wert. Bei `background.mode: theme` gilt der Hintergrund des gewählten Designs; der Editor speichert diesen Wert nicht. Eine gespeicherte Farbe ohne `mode: custom` bleibt erhalten, wird aber nicht angewendet. Ohne eigenen Radius gilt der des Designs: bei `theme` der Theme-Radius (Ersatzwert 12 px), sonst 24 px.

| `shadow.mode` | CSS-Wert |
| --- | --- |
| `default` | Schatten des Designs |
| `none` | Kein Schatten |
| `subtle` | `0 1px 3px rgba(0, 0, 0, 0.18)` |
| `soft` | `0 4px 12px rgba(0, 0, 0, 0.22)` |
| `strong` | `0 8px 24px rgba(0, 0, 0, 0.30)` |
| `floating` | `0 12px 32px rgba(0, 0, 0, 0.35)` |
| `custom` | Gültiger CSS-Wert unter `shadow.value` |

### Hintergrund nach Empfehlung

Färbt die Karte oder einen einzelnen Raum nach der Empfehlung ein, damit ein Raum mit Handlungsbedarf beim Scrollen sofort auffällt. Standardmäßig aus.

```yaml
appearance:
  action_background:
    enabled: true
    scope: card         # card (Standard) oder room
    colors:             # optional, nur Abweichungen vom Standard
      ventilate: "#FF9999"
      close: "#FFCC80"
      wait: "#FFF3C4"
```

Standard: `ventilate` im Rot und `close` im Orange des Designs; jede andere Empfehlung behält den normalen Hintergrund. Ein leerer Wert (`""`) schaltet einen Standard ab. `scope: card` färbt die ganze Karte; bei mehreren Räumen gilt die wichtigste Empfehlung (Lüften, Vollständig öffnen, Indirekt lüften, Zum Kühlen lüften, Schließen, Weiterlüften, Nicht lüften, Sensor prüfen, Nur beobachten, Warten, In Ordnung). Textfarbe, Sekundärtext und Trennlinien passen sich automatisch an. `scope: room` färbt nur den Hintergrund des jeweiligen Raums. Pfad: **Darstellung → Hintergrund nach Empfehlung** (Auswahl **Bereich der Färbung**). Die Färbung hat Vorrang vor dem konfigurierten Kartenhintergrund, solange sie zutrifft.

### Laufende Lüftung

Während einer Lüftung (`active`) pulsiert die Empfehlungskachel, ein Balken zeigt den Fortschritt bis zur empfohlenen Dauer, die Restzeit steht in der Raumzeile. Die Restzeit kommt direkt von FreshAirIQ (Payload-Feld `time_state`); ist der Plan abgelaufen, steht dort die bisherige Dauer. Ältere FreshAirIQ-Versionen ohne dieses Feld: empfohlene Dauer minus Laufzeit. Abschaltbar mit `appearance.ventilation_indicator: false` (Editor: **Darstellung → Laufende Lüftung anzeigen**). Bei reduzierter Bewegung in den Systemeinstellungen entfällt das Pulsieren.

## Vollständiges Beispiel

```yaml
type: custom:shfd-freshairiq-room-card
title: Raumklima
rooms:
  - recommendation_entity: sensor.freshairiq_wohnzimmer_aktion
    name: Wohnzimmer
  - recommendation_entity: sensor.freshairiq_bad_aktion
    name: Bad
    show_details: false
indoor:
  show_header: false
  detail_fields: [reason, humidity]
  tile: {font_size: 13, padding_vertical: 6}
outdoor:
  show_room_heading: false
  columns:
    - {type: temperature, entity: sensor.aussen_temperatur, colors: {enabled: true}}
    - {type: humidity, entity: sensor.aussen_feuchte}
    - {type: dew_point, entity: sensor.aussen_taupunkt}
  weather_entity: weather.home
  tile: {tint_color: "#2E7D32"}
appearance:
  shadow: {mode: soft}
  action_background: {enabled: true}
```

## Umstieg von 0.9.0

Kartentyp und alle YAML-Schlüssel bleiben gleich, dein Dashboard läuft ohne Änderung weiter. Neu ist nur `design`. Das Aussehen ändert sich aber:

| Bereich | Bis 0.9.0 | Jetzt, ohne eigene Einstellung |
| --- | --- | --- |
| Hintergrund, Text | Home-Assistant-Theme | unverändert Home-Assistant-Theme |
| Messwert- und Zustandsfarben | feste Pastelltöne | Zustandsfarben deines Themes, meist kräftiger |
| Hintergrund nach Empfehlung (falls aktiv) | `#ff9999` und `#ffcc80` | Rot und Orange deines Themes |
| Eckenradius, wenn das Theme keinen setzt | 16 px | 12 px |

Eigene Farben in deiner Konfiguration bleiben unverändert. Die früheren Pastelltöne bekommst du so zurück:

- **Mit fester dunkler Karte:** `design: dark` (nur „Sehr hoch“ beim Schimmelrisiko ist dort dunkler als früher). Damit ist auch der Hintergrund fest dunkel und folgt nicht mehr dem Theme.
- **Mit dem Hintergrund deines Themes:** Trage die gewünschten Farben unter **Innen/Außen → Messwerte → Farben** ein. Die alten Werte: Grün `#A5D6A7`, Gelb `#FFE082`, Orange `#FFB74D`, Rot `#EF9A9A`, Blau `#90CAF9`, Cyan `#80DEEA`, Grau `#B0BEC5`, Dunkelrot `#E57373`.

## Umstieg von 0.6.0

Version 0.7.0 gruppiert die Einstellungen nach Seite. **Alte Schlüssel werden nicht mehr umgewandelt**: Eine Karte mit einem davon zeigt eine Fehlermeldung, die den Schlüssel nennt. Bitte übertrage deine Einstellungen im Editor oder in YAML:

| Bis 0.6.0 | Jetzt |
| --- | --- |
| `show_header`, `show_room_heading`, `show_details`, `details_label_mode`, `hide_missing_details`, `detail_fields`, `column_labels` | dieselben Schlüssel unter `indoor` |
| `neutral_tint_strength` | `indoor.tile.tint_strength` und `outdoor.tile.tint_strength` |
| `color_rules.recommendation` / `mould` `.states` | `indoor.colors.recommendation` / `mould` `.states` |
| `color_rules.temperature` / `absolute_humidity` (`enabled`, `ranges`) | `indoor.colors.temperature` / `absolute_humidity` |
| `color_rules.*` mit `outdoor_enabled`, `outdoor_ranges` | `outdoor.columns[].colors.enabled` und `.ranges` |
| `outdoor.humidity_entity`, `absolute_humidity_entity`, `temperature_entity`, `dew_point_entity` | `outdoor.columns[].entity` |
| `outdoor.column_labels`, `outdoor.colors` | `outdoor.columns[].label` und `.colors` |
| `appearance.indoor_tile`, `appearance.outdoor_tile` | `indoor.tile`, `outdoor.tile` |
| `appearance.indoor_item_gap`, `outdoor_item_gap`, `item_gap` | `indoor.item_gap`, `outdoor.item_gap` |
| `thresholds` | entfernt (Fehlermeldung) |
| `min_height` | entfernt (wird stillschweigend ignoriert) |

Individuelle Farben aus den entfernten Schlüsseln lassen sich nur von Hand übernehmen. Der Editor schreibt danach das neue Format, sobald du etwas änderst.

## Bedienung und Fehlerbehebung

- **Vorschau und Speichern**: Gültige Änderungen aktualisieren die Vorschau; gespeichert wird mit **Speichern** im Home-Assistant-Dialog.
- **Ein Feld ändert die Vorschau nicht**: Hinweis am Feld prüfen; ungültiger Text wird nicht übernommen, der letzte gültige Wert bleibt aktiv.
- **Falsche Version nach einem Update**: Die tatsächlich von der Ressource geladene Datei ersetzen, den Versionsparameter der Ressource ändern und die Seite vollständig neu laden. Nur `ha-card-collection.js` laden, nie eine zweite Kartenkopie.
- **Fehlermeldung zu einer veralteten Option**: siehe [Umstieg von 0.6.0](#umstieg-von-060).
- **Fehlende Werte**: Aktionssensor, Payload und eigene Sensoren prüfen. Fehlendes Wetter: Entität, Integration und Vorhersagetyp prüfen.
- **Klick auf einen Wert** öffnet die Detailansicht seiner Quelle: deinen eigenen Sensor, wenn du einen zugeordnet hast, sonst den passenden Sensor aus FreshAirIQ. Gibt es keinen eindeutigen, öffnen Kacheln den Aktionssensor und Detailwerte sind nicht klickbar.
- **Unterschiedliche Höhen zwischen Räumen** sind bei inhaltsabhängiger Höhe gewollt; Kacheln derselben Zeile bleiben gleich hoch.
- **Namen bleiben sichtbar**: `show_room_heading` und `details_label_mode` (innen) beziehungsweise `outdoor.show_room_heading` (außen) prüfen.

# SHFD Raumkachel

[English](../room-tile-card.md) · [Deutsch](room-tile-card.md)

Raumkachel mit Thermostat oder Garagentor in der Mitte, zehn frei belegbaren Symbolen drumherum, Warnungen für offene Fenster, Türen und Beschattung und einem integrierten visuellen Editor. Die Karte zeichnet alles selbst; Mushroom, UIX oder button-card sind nicht nötig.

![SHFD Raumkachel](../images/room-tile-card.png)

## Einstieg und Voraussetzungen

Lade den Einstiegspunkt der Sammlung als JavaScript-Modul: `/hacsfiles/ha-card-collection/ha-card-collection.js`, manuell `/local/ha-card-collection/ha-card-collection.js`. Registriere keine zusätzliche Karten-, Editor- oder Picker-Datei und lade keine zweite Kopie der Karte neben der Sammlung; siehe die [Installationsanleitung](../../README.md#installation-with-hacs). Wähle im Karten-Picker **SHFD Raumkachel** oder nutze:

```yaml
type: custom:shfd-room-tile-card
thermostats:
  - climate.wohnzimmer
room:
  area: wohnzimmer
```

Mit einem Bereich füllt der Editor leere Felder (Fenster und Türen, Beschattung, Melder) aus diesem Raum. Vorhandene Werte bleiben. Hilfsentitäten sind nicht nötig; Zeitplan, Sollwerte und Lichter nutzen die Labels aus dem Abschnitt [Labels](#labels).

### Sprache

Karte und Editor sind zweisprachig: **Deutsch**, wenn die Sprache von Home Assistant mit `de` beginnt, sonst **Englisch**. Die YAML-Schlüssel sind in beiden Sprachen gleich. Diese Anleitung nennt die deutschen Editor-Bezeichnungen; die englischen stehen in der [englischen Anleitung](../room-tile-card.md).

## Modi

| `mode` | Mitte der Karte |
| --- | --- |
| `thermostat` (Standard) | Ring mit Ist- und Solltemperatur; mehrere Thermostate erscheinen als Mittelwert und werden gemeinsam gesteuert |
| `garage` | Tor mit Zustandsring; Tippen öffnet die Bedienung (Auf, Zu, Stopp) |

Die Lüftungsempfehlung (`vent`) funktioniert in beiden Modi.

### Thermostat-Modus

```yaml
type: custom:shfd-room-tile-card
thermostats: [climate.wohnzimmer, climate.wohnzimmer_fussboden]
temperature: sensor.wohnzimmer_temperatur
humidity: sensor.wohnzimmer_luftfeuchte
appearance: {temp_buttons: true}
```

| Option | Bedeutung |
| --- | --- |
| `thermostats` | Ein oder mehrere `climate`-Entitäten, alle gleichwertig. Tippen auf die Solltemperatur öffnet die Übersicht mit Mittelwert, Soll und Batterien |
| `temperature`, `humidity` | Optionale Sensoren. Ohne `temperature` gilt das Thermostat; bei mehreren Thermostaten dient der Sensor als Raumtemperatur |
| `batteries` | `{ <climate-Entität>: <Batteriesensor> }`. Ohne Eintrag sucht die Karte einen Batteriesensor (Geräteklasse `battery`) am selben Gerät. Unter 30 % wird die Batterie orange, unter 15 % rot (änderbar unter [Farben](#farben)) |
| `comfort`, `eco` | `input_number`-Entitäten mit dem Heizungs-Label. Tippen setzt die Temperatur an allen Thermostaten, langer Druck öffnet den Wert |
| `schedule`, `schedule_enabled` | Zeitplan für die Anzeige (an = als Nächstes Eco, aus = als Nächstes Komfort) und die zugehörige Automation; langer Druck auf das Zeitplan-Symbol schaltet die Automation |
| `appearance.temp_buttons` | Plus/Minus-Tasten für die Solltemperatur, Standard `true` |

### Garagen-Modus

```yaml
type: custom:shfd-room-tile-card
mode: garage
door: cover.garage
warn_after: { door: 15 }
alert_after: { door: 30 }
confirm_open: true
```

Der Ring zeigt zu, offen, in Bewegung und offline. Nach `warn_after.door` Minuten offen wird er orange, nach `alert_after.door` rot und blinkend; `0` schaltet eine Stufe aus (Standard 15 und 30). Mit `confirm_open` (Standard `true`) braucht das Öffnen einen zweiten Tipp in der Bedienung.

## Raum, Fenster und Melder

| Option | Bedeutung |
| --- | --- |
| `room` | `area`, `filter_by_area` (nur Entitäten dieses Bereichs anbieten, Standard `true`), `show_name`, `show_icon` (beide Standard `true`), `name` und `icon` (leer = Name und Icon des Bereichs) |
| `windows` | `binary_sensor`-Entitäten (Geräteklasse Fenster, Tür oder Öffnung); Tippen auf das Symbol öffnet die Übersicht |
| `covers` | Rollläden und Beschattung; Tippen öffnet die Bedienung mit Positionsregler |
| `motion` | Bewegungs-, Belegungs- oder Präsenzmelder |
| `vent` | Lüftungsempfehlung (Text) oder eine Zahl wie CO₂; zeigt den Wert in der Mitte |
| `vent_aware` | Standard `true`: bei *Lüften* ruhen die Zeitwarnungen, bei *Schließen* warnt ein offenes Fenster nach 3 Minuten |
| `light_labels`, `heat_label` | Siehe [Labels](#labels) |

### Warnungen für offene Fenster, Türen und Beschattung

`warn_after` und `alert_after` nehmen Minuten für `door`, `window` und `cover`; `0` schaltet eine Stufe aus.

| | Orange nach | Rot nach |
| --- | --- | --- |
| `door` (Garagen-Modus) | 15 | 30 |
| `window` | 15 | 30 |
| `cover` | 0 (aus) | 0 (aus) |

Sind beide Fensterwerte `0`, sind offene Fenster sofort rot. Rot blinkt während des Heizens; wer reduzierte Bewegung eingestellt hat, sieht kein Blinken.

### Außentemperatur

```yaml
outdoor:
  temperature: sensor.aussentemperatur
  cold_diff: 10
  heat_diff: 3
  min_room_temp: 16
```

Bei offenem Fenster und vorhandenem Außensensor erscheint eine Schneeflocke, wenn es draußen mindestens `cold_diff` K kälter ist (nach der Orange-Zeit), und sofort eine Flamme, wenn es mindestens `heat_diff` K wärmer ist. Fällt der Raum unter `min_room_temp`, wird das Symbol sofort rot; `0` schaltet den jeweiligen Wert aus. Standard 10 K, 3 K und 16 °C.

## Labels

| Option | Standard |
| --- | --- |
| `light_labels` | Deutsch: `Hauptbeleuchtung`, `Ambiente Beleuchtung`; Englisch: `Main lighting`, `Ambient lighting`. Gibt es in deiner Sprache keines davon, gelten die Labels der anderen Sprache |
| `heat_label` | Deutsch: `Heizung`; Englisch: `Heating` |

Die Lichter des Bereichs werden im Licht-Popup nach `light_labels` gruppiert; ohne Labels erscheinen sie als eine Liste. Das Heizungs-Label schränkt im Editor die Vorschläge für Zeitplan, Automation und Sollwerte ein. Eigene Labels funktionieren genauso.

## Anordnung der Symbole

`slots` weist zehn Positionen je eine Funktion zu: `corner_tl`, `top`, `upper_left`, `upper_right`, `lower_left`, `lower_center`, `lower_right`, `corner_tr`, `corner_bl`, `corner_br`.

| `type` | Funktion |
| --- | --- |
| `none` | Leer |
| `room` | Raum-Icon und Name |
| `window`, `light`, `cover`, `presence` | Eingebaute Funktionen mit Zustandsfarben und Übersicht bzw. Bedienung beim Tippen |
| `mode`, `schedule` | Heizmodus und Zeitplan (nur im Thermostat-Modus) |
| `custom` | Beliebige Entität |

Ohne `slots` gilt im Thermostat-Modus: `corner_tl` Raum, `top` Fenster, `upper_left` Licht, `upper_right` Beschattung, `lower_left` Präsenz, `lower_center` Modus, `lower_right` Zeitplan. Der Garagen-Modus belegt `corner_tl`, `top`, `upper_left` und `lower_left`. In eigenen `slots` bleibt die linke obere Ecke *Raum*, solange du sie nicht belegst.

```yaml
slots:
  upper_right:
    type: custom
    entity: sensor.wohnzimmer_co2
    label: state        # none, state, name oder text
    ranges:
      - {above: 800, color: "#f59e0b"}
      - {above: 1200, color: "#ef4444"}
  corner_tr:
    type: custom
    entity: switch.wohnzimmer_ventilator
    tap_action: toggle   # more-info (Standard), toggle oder none
    hold_action: more-info
```

| Slot-Option | Bedeutung |
| --- | --- |
| `entity` | Pflicht bei `custom` |
| `label`, `label_text` | Text unter dem Symbol: keiner, Zustand (Standard), Name oder eigener Text |
| `icon`, `icon_off` | Icon aktiv und inaktiv; ohne `icon` gilt das Zustands-Icon von Home Assistant |
| `tap_action`, `hold_action` | `more-info` (Standard beim Tippen), `toggle` oder `none` (Standard beim langen Druck) |
| `state_colors` | Farbe je Zustand, zum Beispiel `{ "on": "#f59e0b" }` |
| `ranges`, `color` | Für Zahlenwerte: `[{ above, color }]` und die Farbe unter der ersten Grenze |

## Farben

Farben sind immer Hex-Werte (in YAML in Anführungszeichen). Der Editor zeigt die Standardfarben; gespeichert werden nur Abweichungen. Im Design `theme` folgen die Standardfarben dem Theme des Dashboards.

| Schlüssel | Inhalt |
| --- | --- |
| `colors.ring` | Thermostat-Ring: `heating`, `ready`, `off`, `offline`, `marker` |
| `colors.risk` | Fenster-Symbole: `cold`, `heat`, `low` |
| `colors.door` | Garagen-Ring: `closed`, `open`, `warn`, `alert`, `moving`, `offline` |
| `colors.vent` | `states` je Empfehlung oder `ranges` für Zahlen, mit `base` als Farbe unter der ersten Grenze |
| `colors.battery` | `ranges` `[{ below, color }]` und `base` (Standard: unter 15 % rot, unter 30 % orange) |
| `colors.temperature`, `colors.humidity` | `ranges` `[{ above, color }]` und `base`; der Editor bietet eine Vorlage an |

Ein Wert bekommt die Farbe der höchsten Grenze, die er erreicht (einschließlich); bei Batterien gilt die niedrigste passende Grenze.

```yaml
colors:
  ring: {heating: "#f97316"}
  temperature:
    base: "#64B5F6"
    ranges:
      - {above: 18, color: "#81C784"}
      - {above: 24, color: "#f59e0b"}
```

## Icons

`icons` ersetzt die Standard-Icons; ohne Eintrag gilt der Standard.

| Schlüssel | Standard |
| --- | --- |
| `window`, `window_open` | `mdi:window-closed`, `mdi:window-open` |
| `light`, `light_off` | `mdi:lightbulb-on`, `mdi:lightbulb-outline` |
| `cover`, `cover_open` | `mdi:blinds`, `mdi:blinds-open` |
| `presence`, `presence_off` | `mdi:motion-sensor`, `mdi:motion-sensor-off` |
| `mode`, `mode_off` | `mdi:fire`, `mdi:fire-off` |
| `schedule`, `comfort`, `eco` | `mdi:calendar-clock`, `mdi:white-balance-sunny`, `mdi:leaf` |
| `temp`, `humidity`, `vent` | `mdi:thermometer`, `mdi:water-percent`, `mdi:air-filter` |
| `risk_cold`, `risk_heat`, `risk_low` | `mdi:snowflake`, `mdi:fire`, `mdi:snowflake-alert` |
| `door`, `door_open` | `mdi:garage`, `mdi:garage-open` |

## Darstellung

| `appearance`-Schlüssel | Bedeutung / Standard |
| --- | --- |
| `design` | `dark` (Standard, eigenes Design) oder `theme` (Farben, Rundung und Rahmen des Dashboards) |
| `accent` | Akzentfarbe; Standard Türkis, im Theme-Design die Primärfarbe |
| `icon_size`, `text_size` | Symbole 20–52 px (Standard 34), Texte darunter 8–18 px (Standard 11) |
| `radius` | 0–50 px; Standard 24 (dunkel) bzw. die Rundung des Themes |
| `border_width`, `border_color` | 0–8 px (Standard 1), `0` blendet den Rahmen aus |
| `background`, `opacity`, `blur` | Hintergrundfarbe, Deckkraft 0–100 % und Unschärfe 0–40 px hinter der Karte (Glaseffekt, braucht Deckkraft unter 100) |
| `shadow` | `false` entfernt Schatten und Leuchten |
| `temp_buttons` | Plus/Minus-Tasten, siehe [Thermostat-Modus](#thermostat-modus) |

Das Popup bleibt deckend; sein Hintergrund folgt `background`.

## Editor

Gültige Änderungen aktualisieren die Vorschau sofort; dauerhaft gespeichert wird mit **Speichern** im Home-Assistant-Dialog. Die Bereiche in der Reihenfolge: Modus, Bereich und **Raumanzeige**, Thermostate oder Tor mit **Warnstufen**, Farben je Zustand bzw. Ring, Batterien, Temperatur und Luftfeuchte, Lüftung, **Fenster und Türen**, **Beschattung und Melder**, **Heizplan und Sollwerte**, **Labels (optional)**, die **Anordnung der Symbole** und **Darstellung** mit **Kartenstil**. Farbbereiche erscheinen nur dort, wo sie zutreffen, und zeigen den Standard als Platzhalter. Die Schaltflächen zum Zurücksetzen entfernen deine Abweichungen eines Bereichs.

Eine alte Konfiguration mit flachen Schlüsseln (zum Beispiel `climate` oder `card_radius`) zeigt in der Karte eine Fehlermeldung mit dem Schlüssel und seinem neuen Namen. Der Editor öffnet sie trotzdem und schreibt die neue Struktur, sobald du etwas änderst.

## Tastatur

Mit Tab erreichst du jedes Symbol sowie jede Zeile und jeden Schalter eines offenen Popups. Enter oder Leertaste tippt, Umschalt + Enter oder Umschalt + Leertaste ist der lange Druck. Escape schließt ein Popup; der Fokus kehrt zum Symbol zurück und bleibt bei Aktualisierungen auf demselben Element. Das Popup wird als Dialog angesagt, Schalter melden ihren Zustand.

## Vollständiges Beispiel

```yaml
type: custom:shfd-room-tile-card
thermostats: [climate.wohnzimmer]
room: {area: wohnzimmer, name: Wohnzimmer}
temperature: sensor.wohnzimmer_temperatur
humidity: sensor.wohnzimmer_luftfeuchte
vent: sensor.freshairiq_wohnzimmer_aktion
windows: [binary_sensor.wohnzimmer_fenster, binary_sensor.terrassentuer]
covers: [cover.wohnzimmer_rollo]
motion: [binary_sensor.wohnzimmer_bewegung]
schedule: schedule.heizplan
schedule_enabled: automation.heizplan_automation
comfort: input_number.komforttemperatur
eco: input_number.ecotemperatur
outdoor: {temperature: sensor.aussentemperatur}
warn_after: {window: 10}
alert_after: {window: 20}
colors:
  ring: {heating: "#f97316"}
appearance: {design: theme, radius: 20}
```

## Fehlersuche

- **Fehlermeldung zu Schlüsseln**: Nutze die Namen aus dieser Anleitung; die Meldung nennt den alten Schlüssel und seinen Ersatz.
- **Karte fehlt oder der Editor öffnet nicht**: Prüfe die Ressource der Sammlung und ihren Typ JavaScript-Modul, lade dann die komplette Browserseite neu. Registriere `room-tile-card.js` nicht einzeln.
- **Keine Lichter im Popup**: Die Lichter brauchen den Bereich (`room.area`); mit `light_labels` brauchen sie zusätzlich das Label.
- **Keine Batterie angezeigt**: Weise unter `batteries` einen Sensor zu, wenn er nicht am selben Gerät wie das Thermostat hängt.
- **Falsche Version nach einem Update**: Ersetze alle Dateien eines Releases, ändere den Versionsparameter der Ressource und lade die Seite komplett neu.

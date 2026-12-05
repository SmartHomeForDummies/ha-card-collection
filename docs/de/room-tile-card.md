# SHFD Raumkachel

[English](../room-tile-card.md) · [Deutsch](room-tile-card.md)

Raumkachel mit Thermostat oder Garagentor in der Mitte, vierzehn frei belegbaren Plätzen drumherum (Lichter, Schalter, Szenen, Leistung, Batterien, Medien, Sicherheitsmelder, Sollwerte und mehr), Warnungen für offene Fenster, Türen und Beschattung und einem integrierten visuellen Editor. Die Karte zeichnet alles selbst; Mushroom, UIX oder button-card sind nicht nötig.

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

Mit einem Bereich füllt der Editor leere Felder (Fenster und Türen, Beschattung, Melder) aus diesem Raum. Vorhandene Werte bleiben. Hilfsentitäten sind nicht nötig; Zeitplan, Sollwerte und die Gruppen nutzen die Labels aus dem Abschnitt [Labels](#labels).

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
| `comfort`, `eco` | `input_number`-Entitäten mit dem Heizungs-Label. Sie erscheinen als Pills in den Slots `comfort` und `eco` (Standard: unten außen links und rechts). Tippen setzt die Temperatur an allen Thermostaten, langer Druck öffnet den Wert; die Pill, die zum aktuellen Sollwert passt, ist hervorgehoben |
| `schedule`, `schedule_enabled` | Zeitplan für die Anzeige (an = als Nächstes Eco, aus = als Nächstes Komfort) und die zugehörige Automation; langer Druck auf das Zeitplan-Symbol schaltet die Automation |
| `appearance.temp_buttons` | Hauptschalter für die Plus/Minus-Tasten der Solltemperatur (Slot-Typen `temp_down` und `temp_up`), Standard `true`. Mit `false` sind die Tasten überall ausgeblendet und ihre Plätze frei |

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
| `light_labels`, `switch_labels`, `scene_labels`, `power_labels`, `battery_labels`, `media_labels`, `safety_labels`, `heat_label` | Siehe [Labels](#labels) |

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
| `switch_labels`, `scene_labels`, `power_labels`, `battery_labels`, `media_labels`, `safety_labels` | Kein Standard: leer bedeutet alle Entitäten des Raums |
| `heat_label` | Deutsch: `Heizung`; Englisch: `Heating` |

Die [Gruppen](#gruppen) berücksichtigen nur Entitäten, die zum Raum gehören: Die Entität oder ihr Gerät muss dem Bereich `room.area` zugeordnet sein. Ohne Labels erscheinen alle passenden Entitäten des Raums. Mit Labels erscheinen nur Entitäten, die eines dieser Labels tragen, im Popup nach Label gruppiert in der Reihenfolge deiner Liste; eine Entität steht unter ihrem ersten passenden Label. Die Einträge sind Label-IDs, der Editor bietet sie zur Auswahl an. Die Label-Felder im Editor erscheinen nur, wenn ein Slot die Gruppe nutzt.

Für Lichter ohne `light_labels` gelten die Standard-Labels, falls es sie gibt; sonst zeigt das Popup eine Liste. Das Heizungs-Label schränkt im Editor die Vorschläge für Zeitplan, Automation und Sollwerte ein. Eigene Labels funktionieren genauso.

## Gruppen

Sieben Slot-Typen fassen eine Gruppe von Entitäten des Raums zusammen. Tippen auf das Symbol öffnet ein Popup mit allen Entitäten der Gruppe. Popups bleiben nach einer Aktion offen; Escape schließt sie.

| `type` | Entitäten | Symbol | Popup |
| --- | --- | --- | --- |
| `light` | `light` | Leuchtet, wenn ein Licht an ist, Badge mit der Anzahl | Schalter je Licht, *Alle an* und *Alle aus*, „An seit 12 min · 60 %“ |
| `switch` | `switch` | Leuchtet, wenn ein Schalter an ist, Badge mit der Anzahl | Schalter je Entität, *Alle an* und *Alle aus*, „An seit 12 min“ |
| `scene` | `scene` | Farbig, wenn eine Szene aktiv ist, Name als Tooltip | Tippen auf eine Zeile aktiviert die Szene, „Zuletzt vor 5 min“, die aktive Szene ist markiert |
| `power` | `sensor` mit Geräteklasse `power` | Summe als Text unter dem Symbol | Summe und alle Sensoren, höchster Wert zuerst |
| `battery` | `sensor` mit Geräteklasse `battery` (Einheit %) | Niedrigster Stand als Icon und Text, Badge mit der Zahl schwacher Geräte | Alle Sensoren, niedrigster zuerst |
| `media` | `media_player` | Farbig, wenn etwas spielt, Badge ab zwei Playern, Titel als Tooltip, kein Text | Je Player Zurück, Play/Pause, Weiter und Lautstärke; *Alle pausieren* |
| `safety` | `binary_sensor` mit Geräteklasse `smoke`, `moisture`, `gas`, `carbon_monoxide` oder `safety` | Grau bei Entwarnung, bei Alarm rot und blinkend, Badge mit der Zahl ausgelöster Melder | Alle Melder, Alarme zuerst mit der Dauer |

### Szenen

Der Zustand einer Szene ist der Zeitpunkt ihrer letzten Aktivierung. Als aktiv gilt die zuletzt aktivierte Szene, solange keine ihrer Entitäten sich seitdem geändert hat (zehn Sekunden nach der Aktivierung werden toleriert). Stellst du danach ein Licht nach, ist die Szene nicht mehr aktiv. Nach einem Neustart von Home Assistant ist keine Szene aktiv. Szenen ohne Eintrag in der Entitätenliste, etwa YAML-Szenen ohne `id`, lassen sich keinem Bereich zuordnen und erscheinen nicht.

### Leistung

Die Karte addiert alle Sensoren in Watt (mW, W, kW, MW und GW werden umgerechnet); Sensoren, die nicht verfügbar sind oder keine Zahl liefern, bleiben außen vor. Die Slot-Option `unit` legt die Anzeige fest: `auto` (Standard) zeigt unter 100 W ganze Watt und ab 100 W Kilowatt mit höchstens zwei Nachkommastellen („85 W“, „0,15 kW“, „1,23 kW“); `W` und `kW` legen die Einheit fest. Das Symbol ist unter 1 W grau. Farben nach Wert (in Watt) funktionieren wie bei einer eigenen Entität mit `ranges` und `color`. Sensoren, die dieselbe Last messen, sollten das Label nur einmal tragen, sonst zählt die Summe sie doppelt.

### Batterien

Es zählen nur Sensoren mit der Einheit `%`. Das Symbol zeigt den niedrigsten Stand in der Farbe von `colors.battery`; das Badge zählt die Geräte unter der ersten Grenze dieser Farben. Batterien von Thermostaten im Raum sind eingeschlossen.

### Medien

Ein Player gilt als aktiv, wenn er `playing` oder `buffering` meldet, und standardmäßig auch, wenn er nur `on` meldet. Mit der Slot-Option `on_is_active: false` zählen nur spielende Player. Pausierte Player zeigen ihre eigene Farbe ohne Leuchten. Das Popup zeigt Zurück, Play/Pause und Weiter nur, wenn der Player sie unterstützt, und den Lautstärkeregler nur, wenn er die Lautstärke setzen kann. Gruppen- und Einzelplayer (zum Beispiel Sonos) erscheinen beide; Labels vermeiden Doppelte.

### Sicherheit

Der Zustand `on` der Melder bedeutet Alarm. Die Zustandstexte im Popup stammen von Home Assistant (zum Beispiel „Rauch erkannt“ oder „Trocken“). Wer reduzierte Bewegung eingestellt hat, sieht kein Blinken.

### Farben der Gruppen

Die Farben stellst du im Slot unter `state_colors` ein (Editor: *Farben je Zustand*).

| `type` | Zustandsschlüssel | Standardfarben |
| --- | --- | --- |
| `light` | `on`, `off` | Gelb, Grau |
| `switch` | `on`, `off` | Akzentfarbe, Grau |
| `scene` | `active`, `idle` | Akzentfarbe, Grau |
| `media` | `playing`, `paused`, `idle` | Akzentfarbe, Hellblau, Grau |
| `safety` | `alarm`, `ok`, `unknown` | Rot, Grau, Grau |
| `power` | `ranges`, `color` | Akzentfarbe ab 1 W, sonst Grau |
| `battery` | Nutzt `colors.battery` | Rot, Orange, Grün |

## Anordnung der Symbole

`slots` weist vierzehn Positionen je eine Funktion zu: `corner_tl`, `top`, `upper_left`, `upper_right`, `middle_left`, `middle_right`, `lower_left`, `lower_center`, `lower_right`, `bottom_left`, `bottom_right`, `corner_tr`, `corner_bl`, `corner_br`. `middle_left` und `middle_right` liegen neben dem Ring, `bottom_left` und `bottom_right` darunter im äußeren Bereich.

| `type` | Funktion |
| --- | --- |
| `none` | Leer |
| `room` | Raum-Icon und Name |
| `window`, `light`, `cover`, `presence` | Eingebaute Funktionen mit Zustandsfarben und Übersicht bzw. Bedienung beim Tippen |
| `switch`, `scene`, `power`, `battery`, `media`, `safety` | [Gruppen](#gruppen) des Raums |
| `mode`, `schedule` | Heizmodus und Zeitplan (nur im Thermostat-Modus) |
| `comfort`, `eco` | Sollwert-Pill mit der Entität `comfort` bzw. `eco` (nur im Thermostat-Modus) |
| `temp_down`, `temp_up` | Minus- und Plus-Taste für die Solltemperatur (nur im Thermostat-Modus; mit `appearance.temp_buttons: false` ausgeblendet) |
| `custom` | Beliebige Entität |

Ohne `slots` gilt im Thermostat-Modus: `corner_tl` Raum, `top` Fenster, `upper_left` Licht, `upper_right` Beschattung, `lower_left` Präsenz, `lower_center` Modus, `lower_right` Zeitplan, `middle_left` Minus, `middle_right` Plus, `bottom_left` Komfort und `bottom_right` Eco. Der Garagen-Modus belegt `corner_tl`, `top`, `upper_left` und `lower_left`; die übrigen Positionen sind frei. In eigenen `slots` bleibt die linke obere Ecke *Raum*, solange du sie nicht belegst. Ältere Konfigurationen mit eigenen `slots` behalten die Pills für `comfort` und `eco` sowie die Plus/Minus-Tasten automatisch, solange du diese Positionen nicht belegst; setze eine Position auf `none`, um sie auszublenden.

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
| `ranges`, `color` | Für Zahlenwerte: `[{ above, color }]` und die Farbe unter der ersten Grenze. Auch für `power` (in Watt) |
| `unit` | Nur `power`: `auto` (Standard), `W` oder `kW` |
| `on_is_active` | Nur `media`: Standard `true`, der Zustand `on` zählt als aktiv |

## Farben

Farben sind immer Hex-Werte (in YAML in Anführungszeichen). Der Editor zeigt die Standardfarben; gespeichert werden nur Abweichungen. Im Design `theme` folgen die Standardfarben dem Theme des Dashboards.

| Schlüssel | Inhalt |
| --- | --- |
| `colors.ring` | Thermostat-Ring: `heating`, `ready`, `off`, `offline`, `marker` |
| `colors.risk` | Fenster-Symbole: `cold`, `heat`, `low` |
| `colors.door` | Garagen-Ring: `closed`, `open`, `warn`, `alert`, `moving`, `offline` |
| `colors.vent` | `states` je Empfehlung oder `ranges` für Zahlen, mit `base` als Farbe unter der ersten Grenze |
| `colors.battery` | `ranges` `[{ below, color }]` und `base` (Standard: unter 15 % rot, unter 30 % orange); gilt auch für die Gruppe `battery` |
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

`icons` ersetzt die Standard-Icons; ohne Eintrag gilt der Standard. Das Icon der Gruppe `battery` folgt dem niedrigsten Stand, und die Tasten `temp_down` und `temp_up` haben feste Symbole; beides lässt sich nicht ändern.

| Schlüssel | Standard |
| --- | --- |
| `window`, `window_open` | `mdi:window-closed`, `mdi:window-open` |
| `light`, `light_off` | `mdi:lightbulb-on`, `mdi:lightbulb-outline` |
| `switch`, `switch_off` | `mdi:toggle-switch`, `mdi:toggle-switch-off-outline` |
| `scene_active`, `scene` | `mdi:palette`, `mdi:palette-outline` |
| `power` | `mdi:flash` |
| `media`, `media_off` | `mdi:speaker-wireless`, `mdi:speaker-off` |
| `safety`, `safety_alarm` | `mdi:shield-check`, `mdi:shield-alert` |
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
| `temp_buttons` | Hauptschalter für die Plus/Minus-Tasten, siehe [Thermostat-Modus](#thermostat-modus) |

Das Popup bleibt deckend; sein Hintergrund folgt `background`.

## Editor

Gültige Änderungen aktualisieren die Vorschau sofort; dauerhaft gespeichert wird mit **Speichern** im Home-Assistant-Dialog. Die Bereiche in der Reihenfolge: Modus, Bereich und **Raumanzeige**, Thermostate oder Tor mit **Warnstufen**, Farben je Zustand bzw. Ring, Batterien, Temperatur und Luftfeuchte, Lüftung, **Fenster und Türen**, **Beschattung und Melder**, **Heizplan und Sollwerte**, **Labels (optional)**, die **Anordnung der Symbole** mit ihren vierzehn Positionen und **Darstellung** mit **Kartenstil**. Farbbereiche erscheinen nur dort, wo sie zutreffen, und zeigen den Standard als Platzhalter. Die Schaltflächen zum Zurücksetzen entfernen deine Abweichungen eines Bereichs.

Eine alte Konfiguration mit flachen Schlüsseln (zum Beispiel `climate` oder `card_radius`) zeigt in der Karte eine Fehlermeldung mit dem Schlüssel und seinem neuen Namen. Der Editor öffnet sie trotzdem und schreibt die neue Struktur, sobald du etwas änderst. Sobald du eine Position änderst, schreibt der Editor die vollständige Belegung in die Konfiguration.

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

### Beispiel mit Gruppen

```yaml
type: custom:shfd-room-tile-card
thermostats: [climate.wohnzimmer]
room: {area: wohnzimmer}
scene_labels: [abend]          # Label-IDs; leer = alle Szenen des Raums
slots:
  upper_left: {type: light}
  upper_right: {type: scene}
  corner_tr: {type: power, unit: auto}
  corner_bl: {type: battery}
  corner_br: {type: media, on_is_active: false}
  lower_left: {type: safety}
  middle_left: {type: switch}   # ersetzt die Minus-Taste
```

## Fehlersuche

- **Fehlermeldung zu Schlüsseln**: Nutze die Namen aus dieser Anleitung; die Meldung nennt den alten Schlüssel und seinen Ersatz.
- **Karte fehlt oder der Editor öffnet nicht**: Prüfe die Ressource der Sammlung und ihren Typ JavaScript-Modul, lade dann die komplette Browserseite neu. Registriere `room-tile-card.js` nicht einzeln.
- **Keine Lichter, Schalter, Szenen oder Sensoren im Popup**: Die Entitäten brauchen den Bereich (`room.area`), an der Entität oder an ihrem Gerät; mit Labels brauchen sie zusätzlich das Label.
- **Keine Szene erscheint**: Szenen brauchen einen Eintrag in der Entitätenliste (UI-Szenen oder YAML-Szenen mit `id`) und einen Bereich.
- **Summe der Leistung zu hoch**: Sensoren, die dieselbe Last messen, zählen doppelt; vergib das Label nur an einen davon und nutze `power_labels`.
- **Mediaplayer doppelt**: Gruppen- und Einzelplayer erscheinen beide; nutze `media_labels`.
- **Plus/Minus-Tasten fehlen**: Prüfe `appearance.temp_buttons` (`false` blendet sie überall aus) und dass `middle_left` und `middle_right` nicht mit einer anderen Funktion belegt sind.
- **Keine Batterie angezeigt**: Weise unter `batteries` einen Sensor zu, wenn er nicht am selben Gerät wie das Thermostat hängt.
- **Falsche Version nach einem Update**: Ersetze alle Dateien eines Releases, ändere den Versionsparameter der Ressource und lade die Seite komplett neu.

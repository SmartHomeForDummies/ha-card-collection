# SHFD Raumkachel

[English](../room-tile-card.md) · [Deutsch](room-tile-card.md)


Raumkachel mit Thermostat, Garagentor oder Sensorwert in der Mitte und vierzehn frei belegbaren Positionen für Licht, Beschattung, Gruppen, eigene Entitäten und Heizungsfunktionen. Enthält Warnungen für offene Fenster und Türen sowie einen visuellen Editor. Mushroom, UIX und button-card sind nicht erforderlich.

Version 0.13.0 ergänzt die Designs `light` und `glass` sowie die Lamellensteuerung für Cover mit Lamellenposition.

![SHFD Raumkachel](../images/room-tile-card.png)

## Einstieg und Voraussetzungen

Registriere ausschließlich den Einstiegspunkt der Sammlung als JavaScript-Modul: `/hacsfiles/ha-card-collection/ha-card-collection.js`, bei manueller Installation `/local/ha-card-collection/ha-card-collection.js`. Lade keine zweite Kopie der Karte und registriere Karten-, Editor- oder Picker-Dateien nicht zusätzlich. Siehe [Installation](../../README.md#installation-with-hacs).

```yaml
type: custom:shfd-room-tile-card
thermostats: [climate.wohnzimmer]
room:
  area: wohnzimmer
```

Mit einem Bereich schlägt der Editor passende Entitäten vor und füllt leere Felder. Bereits belegte Felder bleiben grundsätzlich erhalten. Eigene Entitäts-IDs und Bereichs-IDs in allen Beispielen ersetzen. Heizplan, Automation und Sollwerte sind optional; die Karte erstellt diese Entitäten nicht.

Karte und Editor verwenden Deutsch, wenn die HA-Sprache mit `de` beginnt, sonst Englisch. YAML-Schlüssel sind sprachunabhängig.

## Modi

| `mode` | Mitte und Voraussetzung |
| --- | --- |
| `thermostat` (Standard) | Ist-/Solltemperatur; mindestens ein Eintrag in `thermostats` |
| `garage` | Zustandsring und Torbedienung; `door` erforderlich |
| `sensor` | Messwert und Fortschrittsring; kein Thermostat erforderlich |

Die optionale Lüftungsempfehlung `vent` funktioniert in allen drei Modi. Heizmodus, Heizplan, Komfort/Eco und Sollwerttasten werden nur im Thermostat-Modus angezeigt.

Beim Moduswechsel bleiben modusspezifische Zuordnungen gespeichert, damit etwa ein Sommer-/Winterwechsel möglich ist. Der Editor nennt ungenutzte gespeicherte Einstellungen. „Jetzt entfernen“ löscht die dort genannten Einstellungen ausdrücklich; ein normaler Moduswechsel tut dies nicht.

### Thermostat-Modus

```yaml
type: custom:shfd-room-tile-card
thermostats: [climate.wohnzimmer, climate.wohnzimmer_fussboden]
room: {area: wohnzimmer}
temperature: sensor.wohnzimmer_temperatur
humidity: sensor.wohnzimmer_luftfeuchte
appearance: {temp_buttons: true}
```

| Option | Bedeutung |
| --- | --- |
| `thermostats` | Gleichwertige `climate`-Entitäten; gemeinsame Steuerung und Übersicht bei mehreren Thermostaten |
| `temperature` | Optionaler Raumtemperatursensor; bei mehreren Thermostaten wird er bevorzugt, bei einem Thermostat stammt die Isttemperatur vom Thermostat |
| `humidity` | Optionaler Luftfeuchtesensor |
| `batteries` | Zuordnung `{climate.wohnzimmer: sensor.heizung_batterie}`; ohne Eintrag automatische Suche nach einem Batteriesensor am selben Gerät |
| `comfort`, `eco` | Optionale `input_number`-Sollwerte; Tippen übernimmt den Wert an den Thermostaten, langer Druck öffnet die Entität |
| `schedule`, `schedule_enabled` | Optionaler Zeitplan und zugehörige Automation; langer Druck auf den Zeitplan schaltet die Automation |
| `appearance.temp_buttons` | Standard `true`; `false` blendet Plus/Minus auch an eigenen Slotpositionen aus |

Thermostat-Batteriefarben gelten auch für die Raumgruppe `battery`. Standard: unter 15 % rot, unter 30 % orange, sonst grün.

### Garagen-Modus

```yaml
type: custom:shfd-room-tile-card
mode: garage
door: cover.garage
warn_after: {door: 15}
alert_after: {door: 30}
confirm_open: true
```

Der Ring unterscheidet geschlossen, offen, Bewegung und offline. Tippen öffnet die Bedienung mit Auf/Zu/Stopp. `confirm_open: true` verlangt vor dem Öffnen einen zweiten Tipp. Nach 15 Minuten offen gilt standardmäßig Orange, nach 30 Minuten Rot mit Blinken. `0` deaktiviert die jeweilige Zeitstufe.

### Sensor-Modus

```yaml
type: custom:shfd-room-tile-card
mode: sensor
room: {area: wohnzimmer}
sensor:
  preset: temperature
  icon: true
temperature: sensor.wohnzimmer_temperatur
humidity: sensor.wohnzimmer_luftfeuchte
```

| `sensor.preset` | Datenquelle | Standardskala | Ringfarben ohne eigene Vorgaben |
| --- | --- | --- | --- |
| `temperature` (Standard) | `temperature` | 16–32 °C bzw. 60–90 °F | Blau; ab 18/24/27 °C bzw. 64/75/81 °F Grün/Orange/Rot |
| `humidity` | `humidity` | 20–80 % | Trocken; ab 40/60/70 % Grün/Orange/Rot |
| `co2` | `sensor.entity` | 400–2000 ppm | Grün; ab 1000 ppm Orange, ab 1400 ppm Rot |
| `power` | Summe der Leistungssensoren des Raums | 0–3000 W | Akzentfarbe; ab 80 % des Maximalwerts Orange, ab 100 % Rot |
| `custom` | `sensor.entity` | 0–100 | Akzentfarbe, solange keine eigenen Farben gesetzt sind |

`sensor.min` und `sensor.max` überschreiben die Skala. Sie steuern den Füllstand, nicht automatisch die Farbgrenzen; Ausnahme ist der automatische Leistungsvorschlag, der `sensor.max` verwendet. Bei ungültiger Reihenfolge verwendet der Ring die Preset-Skala. Füllstände werden auf 0–100 % begrenzt. Eigene Farbbereiche haben Vorrang. Ein CO₂-Sensor muss einen passenden ppm-Wert liefern; das Preset rechnet keine CO₂-Einheiten um.

`sensor.icon: false` blendet das mittlere Icon aus; `icons.sensor` ersetzt es. Temperatur und Feuchte verwenden ihre gemeinsamen Farbfelder `colors.temperature` bzw. `colors.humidity`; CO₂, Leistung und eigene Sensoren verwenden `colors.sensor`. Ein Tipp auf einen verfügbaren Einzelsensor öffnet dessen Details, auf die Leistungssumme die Leistungsübersicht.

CO₂-Beispiel:

```yaml
mode: sensor
sensor: {preset: co2, entity: sensor.wohnzimmer_co2, min: 400, max: 2000}
colors:
  sensor:
    base: "#22c55e"
    ranges:
      - {above: 1000, color: "#f59e0b"}
      - {above: 1400, color: "#ef4444"}
```

Leistungsbeispiel (zusätzlich zu `type`):

```yaml
mode: sensor
room: {area: wohnzimmer}
sensor: {preset: power, max: 3333}
power_labels: [raumverbrauch]
```

Ohne eigene Ringfarben beginnt Orange hier exakt bei 2666,4 W und Rot bei 3333 W. Die Summe folgt denselben Bereichs- und Labelfiltern wie die Gruppe `power`; ein zusätzlicher Power-Slot ist nicht nötig. Keine überlappenden Gesamt- und Einzelmessungen einschließen.

## Raum, Zuordnung und Editor

`room` unterstützt `area`, `filter_by_area` (Standard `true`), `show_name`, `show_icon` (jeweils `true`), `name` und `icon`. Ohne eigene Beschriftung gelten Bereichsname und -icon. `filter_by_area` betrifft die Editor-Auswahl; die Raumgruppen bleiben an `room.area` gebunden.

Reihenfolge: Bereich/Modus, Raum mit Optionen/Neuzuordnung/Labels, Modusdetails, Batterien und Heizung, Temperatur/Feuchte/Lüftung, Fenster/Türen, Beschattung/Melder, Symbolanordnung, Darstellung. Nicht relevante Felder bleiben ausgeblendet. Im Sensor-Modus stehen Preset, zugehöriger Sensor, Skala und Ringfarben zusammen im Block „Ring-Anzeige“.

„Entitäten dem Raum neu zuordnen“ bereinigt und ergänzt die raumbezogenen Zuordnungen anhand des gewählten Bereichs und der Filter. Passende eigene Slot-Entitäten sowie ausdrücklich gewählte Entitäten ohne Bereich bleiben erhalten. Slot-Entitäten aus fremden Räumen verlieren ihre Entitätszuordnung, nicht ihren Slottyp. Gruppen-Einschlusslabels werden beim Neuzuordnen streng auf bereits ausgewählte Fenster, Beschattung und Melder angewendet. Prüfe deshalb die Vorschau, bevor du speicherst.

Vorschauänderungen werden erst mit „Speichern“ im HA-Dialog dauerhaft. Der Editor speichert überwiegend Abweichungen von Standardwerten. Beim Ändern einer Position schreibt er die vollständige Slotbelegung.

## Labels

Es zählen Label-IDs an Entitäten und an deren Geräten, nicht Labels an Bereichen. Geräte-Labels werden berücksichtigt, wenn Home Assistant sie in `hass.devices` bereitstellt; fehlen sie dort, verwende Entitäts-Labels.

| Feld | Wirkung |
| --- | --- |
| `labels_exclude` | Globale Ausschlussliste für Raumgruppen und Editorvorschläge/-auswahl |
| `light_labels`, `switch_labels`, `scene_labels`, `power_labels`, `battery_labels`, `media_labels`, `safety_labels` | Einschluss je Raumgruppe |
| `light_exclude_labels`, `switch_exclude_labels`, `scene_exclude_labels`, `power_exclude_labels`, `battery_exclude_labels`, `media_exclude_labels`, `safety_exclude_labels` | Zusätzlicher Ausschluss je Raumgruppe |
| `window_labels`, `cover_labels`, `motion_labels` | Einschluss für Vorschläge und Auswahl von Fenstern/Türen, Beschattung und Bewegungs-/Präsenzmeldern |
| `window_exclude_labels`, `cover_exclude_labels`, `motion_exclude_labels` | Zusätzliche Ausschlüsse dieser Auswahlgruppen |
| `heat_label`, `heat_exclude_labels` | Einschluss/Ausschluss für Heizplan-, Automations- und Sollwertvorschläge; `heat_label` akzeptiert auch mehrere Label-IDs |

Ausschluss gewinnt gegen Einschluss; globale und gruppeneigene Ausschlüsse werden kombiniert. Leerer Einschluss bedeutet grundsätzlich alle passenden Entitäten des Raums. Für Licht ohne eigene Auswahl gelten vorhandene Standardlabels: Deutsch „Hauptbeleuchtung“ und „Ambiente Beleuchtung“, Englisch „Main lighting“ und „Ambient lighting“, mit Rückfall auf die andere Sprache. Fehlen diese Labels, gilt eine gemeinsame Liste. Heizungsstandard: „Heizung“ bzw. „Heating“.

Raumgruppen setzen eine Bereichszuordnung an Entität oder Gerät voraus. Bei mehreren Einschlusslabels erscheint eine Entität unter dem ersten passenden Label, ohne doppelte Zählung innerhalb der Gruppe. Labels stehen im Raumblock; zusätzliche Gruppenfelder erscheinen bedarfsabhängig, Leistung auch bei aktivem Leistungspreset.

Gruppen aktualisieren sich direkt. Bereits explizit gespeicherte Fenster-/Beschattungs-/Melderzuordnungen werden nicht allein durch eine Labeländerung gelöscht: nutze „Neu zuordnen“. Die Ausschlüsse sind kein allgemeiner Sichtbarkeits- oder Zugriffsfilter für beliebige manuell belegte Custom-Slots.

```yaml
labels_exclude: [nicht_anzeigen]
light_labels: [hauptlicht, ambiente]
light_exclude_labels: [dekoration]
window_labels: [lueften]
window_exclude_labels: [ignorieren]
heat_label: [heizung]
```

Das alte globale `labels_include` entfällt: aus vorhandener YAML entfernen und nötigenfalls durch Gruppen-Einschlussfelder ersetzen.

## Fenster, Beschattung und Lüftung

| Option | Inhalt |
| --- | --- |
| `windows` | Liste von `binary_sensor`-Entitäten der Klassen Fenster/Tür/Öffnung |
| `covers` | Liste von Beschattungsentitäten; Popup mit Bedienung, Positionsregler und, bei Covern mit Lamellenposition, Lamellenregler |
| `motion` | Liste von Bewegungs-, Belegungs- oder Präsenzmeldern |
| `vent` | Entität mit Lüftungsempfehlung oder numerischem Wert |
| `vent_aware` | Standard `true`; bei Lüftungsempfehlung „Lüften“ ruhen Zeitwarnungen, bei „Schließen“ gilt eine kurze Warnfrist von 3 Minuten |

`warn_after` und `alert_after` enthalten Minuten je `door`, `window` und `cover`. Standard: Tor/Fenster 15/30 Minuten, Beschattung 0/0 (Zeitstufen aus). Eine einzelne `0` deaktiviert die entsprechende Stufe. Bei Fenstern mit beiden Stufen auf `0` ist offen sofort rot. Im Thermostat-Modus hängt das Warnblinken von der Heizsituation ab; im Sensor-Modus kann die rote Zeitstufe auch ohne Heizinformation blinken. Reduzierte Bewegung unterdrückt Animationen.

### Lamellen

Meldet eine Beschattung die Lamellenfunktion „Lamellen auf eine Position stellen“ und einen Zahlenwert für `current_tilt_position`, erscheint im Beschattungs-Popup unter dem Positionsregler eine Zeile „Lamellen“ mit eigenem Regler. Anders als die Statuszeile zeigt die Zeile keinen Prozentwert, weil die Skala von der Integration abhängt. Der Regler ruft `cover.set_cover_tilt_position` auf; 0 % (links) bedeutet geschlossen, 100 % (rechts) offen. Beschattungen ohne Lamellen zeigen die Zeile nicht, eine Konfiguration ist nicht nötig.

Die Statuszeile („98 % offen“) und „Alle auf“/„Alle zu“ beziehen sich weiter nur auf die Position. Cover, die Lamellen nur öffnen, schließen oder stoppen, aber keine Position setzen können, haben keine Lamellenbedienung. Einige Integrationen verwenden eine andere Skala, etwa negative Werte oder offen in der Mitte; dort kann die Anzeige des 0–100-Reglers abweichen. Geprüft wurde die Funktion mit einem Template Cover; Rückmeldungen von Nutzern echter Raffstoren stehen noch aus.

### Außentemperatur und Einheiten

```yaml
outdoor:
  temperature: sensor.aussentemperatur
  cold_diff: 10
  heat_diff: 3
  min_room_temp: 16
```

Dieses Beispiel gilt für ein Celsius-System. Die Karte folgt `hass.config.unit_system.temperature`. Sensorwerte mit explizitem `°C` oder `°F` werden bei abweichender Einheit umgerechnet.

| Standard | Celsius-System | Fahrenheit-System |
| --- | --- | --- |
| Kaltdifferenz | 10 K | 18 °F Differenz |
| Wärmedifferenz | 3 K | 5,5 °F Differenz |
| Raum-Untergrenze | 16 °C | 61 °F |
| Temperatur-Sensorring | 16–32 °C | 60–90 °F |
| Temperatur-Farbvorschlag | 18/24/27 °C | 64/75/81 °F |

Bei offenem Fenster erscheint die Kältewarnung nach der Warnfrist, wenn die Kaltdifferenz erreicht ist. Bei gleichzeitig unterschrittener Raum-Untergrenze ist diese Kältewarnung sofort kritisch. Die Wärmewarnung erscheint bei erreichter Wärmedifferenz sofort. Lüftungsempfehlungen können die Anzeige beeinflussen. `0` deaktiviert die jeweilige Differenz bzw. die Raum-Untergrenze.

Eigene Temperaturgrenzen, `sensor.min/max` des Temperaturpresets und eigene Temperatur-Farbbereiche gelten in der aktuellen Systemeinheit. Gespeicherte Zahlen werden bei einem Systemwechsel nicht automatisch umgerechnet: eigene YAML-Werte prüfen und anpassen. Nur nicht konfigurierte Standardwerte wechseln automatisch. Fahrenheit-Standardwerte sind bewusst gerundet.

## Raumgruppen

Tippen auf ein Gruppensymbol öffnet dessen Popup. Popups bleiben nach Aktionen offen; Escape schließt sie.

| Slottyp | Quelle und Verhalten |
| --- | --- |
| `light` | Lichter, Anzahl eingeschalteter Entitäten; Einzelschalter und Alle an/aus, Dauer und ggf. Helligkeit |
| `switch` | Schalter, Anzahl eingeschalteter Entitäten; Einzelschalter und Alle an/aus, Dauer |
| `scene` | Szenen mit Registryeintrag und Bereich; Aktivieren, letzte Nutzung, Aktivmarkierung |
| `power` | Sensoren der Klasse `power`; Summe und sortierte Einzelwerte |
| `battery` | Batteriesensoren mit `%`; niedrigster Stand und Anzahl unter der Warnschwelle, Liste aufsteigend |
| `media` | Mediaplayer; Aktivstatus, Wiedergabe- und unterstützte Lautstärkesteuerung, Alle pausieren |
| `safety` | Rauch/Wasser/Gas/CO/Sicherheitsmelder; Alarmanzahl, Zustand und Dauer |

Szenenaktivität ist eine Näherung: zuletzt aktivierte Szene, deren Mitglieder sich danach nicht geändert haben, mit 10 Sekunden Toleranz. Nach einem HA-Neustart ist keine Szene aktiv. YAML-Szenen benötigen einen Registryeintrag, typischerweise durch `id`, und einen Bereich.

Leistung wird aus mW/W/kW/MW/GW in Watt summiert; ungültige oder nicht verfügbare Werte werden übersprungen. Slotoption `unit: auto` zeigt unter 100 W ganze Watt, darüber kW mit höchstens zwei Nachkommastellen; `W`/`kW` fixieren die Anzeige. Doppelte Messung derselben Last mit Labels vermeiden.

Medien zählen `playing`, `buffering` und standardmäßig `on` als aktiv; `on_is_active: false` nimmt `on` aus. Pausierte Player haben eine eigene Farbe. Gruppen- und Einzelplayer können gleichzeitig erscheinen; Labels vermeiden Doppelungen. Sicherheitsmelder behandeln `on` als Alarm; Zustandstexte kommen aus HA.

## Welche Entitäten gehören wohin?

Die Karte ordnet Entitäten nach Domain und Geräteklasse zu. Raumgruppen (Licht, Schalter, Szenen, Leistung, Batterien, Medien, Melder) nehmen nur Entitäten auf, die im Bereich der Karte liegen, direkt oder über ihr Gerät. Labels und Ausschlüsse siehe [Labels](#labels).

| Position oder Funktion | Quelle | Domain und Geräteklasse |
| --- | --- | --- |
| Mitte im Thermostat-Modus | `thermostats` | `climate` |
| Mitte im Garagen-Modus | `door` | `cover` |
| Mitte im Sensor-Modus | `temperature`, `humidity`, `sensor.entity` | `sensor`; beim Preset `co2` wird die Geräteklasse `carbon_dioxide` vorgeschlagen; Preset `power` summiert alle Leistungssensoren des Raums |
| `room` | Bereich | – |
| `window` | `windows` | `binary_sensor` mit `window`, `door` oder `opening`; `on` = offen |
| `cover` | `covers` | `cover` |
| `presence` | `motion` | `binary_sensor` mit `motion`, `occupancy` oder `presence` |
| `light` | Raumgruppe | `light` |
| `switch` | Raumgruppe | `switch` |
| `scene` | Raumgruppe | `scene` mit Registryeintrag und Bereich |
| `power` | Raumgruppe | `sensor` mit `power` |
| `battery` | Raumgruppe | `sensor` mit `battery` und `%`; die Batterie eines Thermostats kommt aus `batteries` oder einem `battery`-Sensor am selben Gerät |
| `media` | Raumgruppe | `media_player` |
| `safety` | Raumgruppe | `binary_sensor` mit `smoke`, `moisture`, `gas`, `carbon_monoxide` oder `safety`; `on` = Alarm |
| `mode`, `temp_down`, `temp_up` | `thermostats` | `climate`; nur im Thermostat-Modus |
| `schedule` | `schedule`, `schedule_enabled` | Zeitplan und `automation` mit Heizungs-Label; nur im Thermostat-Modus |
| `comfort`, `eco` | `comfort`, `eco` | `input_number` mit Heizungs-Label; nur im Thermostat-Modus |
| `custom` | `entity` im Slot | beliebige Entität |

Eine Entität, die in dieser Tabelle nicht vorkommt, erscheint nur als `custom`-Slot. Ein `binary_sensor` ohne passende Geräteklasse wird weder bei Fenstern noch bei Meldern angeboten; setze in Home Assistant die Geräteklasse.

## Wann warnt die Karte?

Eine Anzeige kennt die Stufen normal, Hinweis (orange) und Alarm (rot). Nicht jede Anzeige hat alle Stufen. Mit `0` schaltest du eine einstellbare Stufe ab. Farben lassen sich unter [Farben und Icons](#farben-und-icons) ändern.

| Anzeige | Hinweis (orange) | Alarm (rot) | Einstellbar |
| --- | --- | --- | --- |
| Fenster und Türen | offen länger als `warn_after.window` (Standard 15 min) | offen länger als `alert_after.window` (30 min); blinkt bei laufender Heizung | ja; beide `0` = sofort rot |
| Außentemperatur, Kälte (Schneeflocke) | draußen mindestens `outdoor.cold_diff` (10 K) kälter als der Raum und Fenster so lange offen wie die Orange-Zeit | Raum unter `outdoor.min_room_temp` (16 °C): sofort rot | ja; `0` = aus |
| Außentemperatur, Hitze (Flamme) | draußen mindestens `outdoor.heat_diff` (3 K) wärmer als der Raum: sofort | – | ja; `0` = aus |
| Lüftungsempfehlung `vent` | „Schließen“: nach 3 Minuten offen mindestens orange | – | `vent_aware`; bei „Lüften“ ruhen die Zeitstufen |
| Beschattung | offen länger als `warn_after.cover` (Standard aus) | offen länger als `alert_after.cover` (Standard aus) | ja |
| Garagentor | offen länger als `warn_after.door` (15 min) | offen länger als `alert_after.door` (30 min), blinkt | ja |
| Batterien | unter 30 % | unter 15 % | ja, `colors.battery` |
| Melder (`safety`) | – | Zustand `on` | nur Farben |
| Sensor-Preset `temperature` | ab 24 °C (75 °F) | ab 27 °C (81 °F) | Farbbereiche |
| Sensor-Preset `humidity` | ab 60 % | ab 70 % | Farbbereiche |
| Sensor-Preset `co2` | ab 1000 ppm | ab 1400 ppm | Farbbereiche |
| Sensor-Preset `power` | ab 80 % von `sensor.max` | ab 100 % von `sensor.max` | `sensor.max`, Farbbereiche |
| Licht, Schalter, Szenen, Medien, Anwesenheit | nie | nie | nur Farben je Zustand |

Die Werte der Tabelle sind die Standardwerte der Karte. Im Fahrenheit-System gelten die umgerechneten Standardwerte aus [Außentemperatur und Einheiten](#außentemperatur-und-einheiten).

## Anordnung der Symbole

Positionen: `corner_tl`, `top`, `upper_left`, `upper_right`, `middle_left`, `middle_right`, `lower_left`, `lower_center`, `lower_right`, `bottom_left`, `bottom_right`, `corner_tr`, `corner_bl`, `corner_br`.

Slottypen: `none`, `room`, `window`, `light`, `cover`, `presence`, `switch`, `scene`, `power`, `battery`, `media`, `safety`, `mode`, `schedule`, `comfort`, `eco`, `temp_down`, `temp_up`, `custom`. Die letzten Heizungsfunktionen von `mode` bis `temp_up` gelten nur im Thermostat-Modus.

Ohne eigene Belegung nutzt Thermostat: Raum oben links, Fenster oben, Licht/Beschattung oben seitlich, Präsenz/Modus/Zeitplan unten, Minus/Plus mittig seitlich, Komfort/Eco unten außen. Garage nutzt Raum/Fenster/Licht/Präsenz; Sensor zusätzlich Beschattung. Bei eigenen Layouts bleibt `corner_tl` standardmäßig Raum. Ältere Thermostat-Layouts ergänzen Sollwerte und Tasten auf unbelegten Standardpositionen; `type: none` unterdrückt die jeweilige Position ausdrücklich.

```yaml
slots:
  upper_right:
    type: custom
    entity: sensor.wohnzimmer_co2
    label: state
    ranges:
      - {above: 800, color: "#f59e0b"}
      - {above: 1200, color: "#ef4444"}
  corner_tr:
    type: custom
    entity: switch.ventilator
    tap_action: toggle
    hold_action: more-info
  corner_br: {type: power, unit: auto}
```

Slotoptionen: `entity` für Custom, `label: none|state|name|text`, `label_text`, `icon`, `icon_off`, `tap_action` und `hold_action` (`more-info|toggle|none`), `state_colors`, `ranges` und `color`. Standard: Zustandstext, Tippen `more-info`, langer Druck `none`. Ohne eigenes Icon gilt bei Custom das HA-Zustandsicon. `unit` gilt nur für Leistung, `on_is_active` nur für Medien.

## Farben und Icons

Hex-Farben in YAML immer zitieren. Numerische `ranges` verwenden `above` inklusive Grenze und die Farbe der höchsten erreichten Grenze; Batterien verwenden `below`. `base` gilt außerhalb der Bereiche. Bei Slot-Farben heißt die Grundfarbe `color` statt `base`.

| Schlüssel | Inhalt |
| --- | --- |
| `colors.ring` | `heating`, `ready`, `off`, `offline`, `marker` |
| `colors.door` | `closed`, `open`, `warn`, `alert`, `moving`, `offline` |
| `colors.risk` | `cold`, `heat`, `low` |
| `colors.vent` | `states` oder numerische `ranges` plus `base` |
| `colors.battery` | `ranges: [{below, color}]` plus `base`, gemeinsam für Thermostate und Batteriegruppe |
| `colors.temperature`, `colors.humidity`, `colors.sensor` | `ranges: [{above, color}]` plus `base` |

Im Slot setzt `state_colors` je nach Typ: Licht/Schalter `on/off`, Szenen `active/idle`, Medien `playing/paused/idle`, Sicherheit `alarm/ok/unknown`.

`icons` überschreibt die Standards über `window`, `window_open`, `light`, `light_off`, `switch`, `switch_off`, `scene`, `scene_active`, `power`, `media`, `media_off`, `safety`, `safety_alarm`, `cover`, `cover_open`, `presence`, `presence_off`, `mode`, `mode_off`, `schedule`, `comfort`, `eco`, `temp`, `humidity`, `vent`, `risk_cold`, `risk_heat`, `risk_low`, `door`, `door_open` und `sensor`. Ohne Eintrag gelten die eingebauten MDI-Icons bzw. im Sensorzentrum das Preset-Icon. Das Batteriegruppen-Icon folgt dem Ladestand; Plus/Minus sind fest.

## Darstellung

Alle folgenden Felder stehen unter `appearance`.

| Schlüssel | Werte / Standard |
| --- | --- |
| `design` | `dark` (Standard), `theme`, `light` oder `glass` |
| `accent` | Akzentfarbe; Türkis bzw. Theme-Primärfarbe |
| `icon_size`, `text_size` | 20–52 px (34) bzw. 8–18 px (11) |
| `icon_style` | `none` (Standard), `circle`, `rounded`; Hintergründe für Positionssymbole einschließlich Raum |
| `font` | `theme` (Standard), `sans`, `rounded`, `serif`, `mono`, `condensed`, `custom` |
| `font_custom` | Name/Schriftstapel einer bereits verfügbaren Schrift; lädt keine Schrift herunter |
| `value_weight` | 300, 400, 500, 600 (Standard), 700; tatsächliche Darstellung abhängig von Schrift |
| `ring_width` | 0–12, Standard 4; 0 blendet die Ringlinien aus |
| `center_scale` | 50–150 %, Standard 100; Wert/Icon/Zusatzzeile in allen Modi |
| `sub_row` | Standard `true`; optionale Temperatur-/Feuchtezeile unter dem Zentrum |
| `temp_buttons` | Standard `true`, nur Thermostat |
| `radius` | 0–50 px, Standard 24 bzw. Theme |
| `border_width`, `border_color` | 0–8 px (Standard 1), 0 ohne Rahmen |
| `background`, `opacity`, `blur` | Hintergrund, 0–100 % Deckkraft, 0–40 px Hintergrundunschärfe; Glaseffekt braucht Deckkraft unter 100 |
| `image` | Hintergrundbild: lokaler Pfad, der mit `/local/`, `/media/` oder `/api/image/` beginnt (z. B. `/local/weihnachten/baum.jpg`). Erlaubt sind Buchstaben, Zahlen und `- _ . / % ~`; keine Leerzeichen, Umlaute, Abfragen (`?v=2`) oder Internetadressen. Ungültige Pfade werden ignoriert |
| `image_size` | `cover` (Standard, füllt die Karte, überstehende Teile werden abgeschnitten) oder `contain` (ganzes Bild, freie Flächen zeigen die Hintergrundfarbe) |
| `image_position` | `center` (Standard), `top`, `bottom`, `left`, `right`, `top_left`, `top_right`, `bottom_left`, `bottom_right`; bestimmt den sichtbaren Ausschnitt |
| `image_dim` | 0–90 %, Standard 30; dunkelt das Bild ab, damit Werte lesbar bleiben |
| `shadow` | `false` entfernt Kartenschatten/Leuchten |

Schriften stammen vom Gerät oder bereits geladenen Dashboard-Ressourcen; fehlende Schriften fallen auf Alternativen zurück. Das Popup bleibt deckend und folgt der Hintergrundfarbe.

**Hintergrundbild:** Die Karte ist quadratisch; am besten passt ein quadratisches Bild (ca. 1000 × 1000 px, unter 300 KB). Als Format funktioniert alles, was der Browser anzeigt (JPG, PNG, WebP, AVIF, GIF, SVG). Mit einem Bild wirkt `background` zusammen mit `opacity` als Farbschleier über dem Bild; ohne `opacity` gibt es keinen Schleier. Das Popup zeigt das Bild nicht. Bei einem alten Bild im Cache hilft eine umbenannte Datei.

```yaml
appearance:
  image: /local/weihnachten/baum.jpg
  image_size: cover
  image_position: center
  image_dim: 30
```

„Darstellung auf Standard zurücksetzen“ verlangt einen zweiten Tipp. Es entfernt Design-, Akzent-, Größen-, Schrift-, Ring- und Kartenstilabweichungen, nicht Entitäten, Positionen, eigene Icons oder Werte-/Slotfarben. Separate Farb-Resets betreffen nur ihren jeweiligen Bereich.

## Tastatur

Tab navigiert durch Symbole und Popup-Steuerungen. Enter/Leertaste tippt; Umschalt+Enter/Leertaste entspricht langem Druck. Escape schließt das Popup und führt den Fokus zurück.

## Migration, Fehlersuche und Prüfstand

- Altes globales `labels_include` entfernen; Gruppenfilter verwenden. Es gibt keinen globalen Einschlussersatz.
- Alte flache Schlüssel wie `climate`/`card_radius` werden von der Karte mit Ersatzhinweis abgewiesen. Der Editor kann ältere Konfigurationen öffnen und bei Änderungen in die öffentliche Struktur schreiben.
- Eigene Temperaturgrenzen beim Wechsel des Einheitensystems selbst anpassen.
- Fehlende Gruppen: Bereichszuordnung, Einschluss- und Ausschlusslabels prüfen. Fehlende Geräte-Labels ggf. durch Entitäts-Labels ersetzen.
- Bereits ausgewählte Fenster reagieren nicht durch Löschen auf neue Labels: „Neu zuordnen“ verwenden und Vorschau prüfen.
- Fehlende Plus/Minus: `appearance.temp_buttons`, Thermostat-Modus und belegte Positionen prüfen.
- Falsche Leistungssumme: überlappende Messungen mit `power_labels` ausfiltern.
- Fehlende Batterie: Sensor explizit unter `batteries` zuordnen.
- Fehlende Lamellenzeile im Beschattungs-Popup: In den Entwicklerwerkzeugen prüfen, ob der Cover `current_tilt_position` als Zahl liefert und die Funktion „Lamellenposition setzen“ (`supported_features` mit dem Wert 128) unterstützt. Hat der Cover nur Lamellen auf/zu/Stopp, erscheint keine Zeile.
- Nach Updates alle zusammengehörigen Dateien ersetzen, Ressourcen-Version ändern und vollständig neu laden; `room-tile-card.js` nicht zusätzlich registrieren.

Prüfstand: Syntaxprüfung, 43 gezielte Verhaltenstests, 2128 simulierte Konfigurationen jeweils mit Karten-/Editoraufbau und 192 Popup-Aufbauten ohne erfasste Fehler. Das waren Node-/DOM-Platzhaltertests, keine echte Browser- oder HA-Prüfung. Licht-Design und Mobilansicht wurden auf einer echten Installation geprüft. Einziger offener Prüfpunkt ist die Rückmeldung von Nutzern echter Raffstoren zur Lamellensteuerung; bisher wurde sie mit einem Template Cover getestet.

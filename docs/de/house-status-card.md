# SHFD House Status Card

[English](../house-status-card.md) · [Deutsch](house-status-card.md) · [Collection](../../README.md)

Eine Karte für den Zustand des ganzen Hauses: Wetter, Energiefluss, Alarmanlage, Geräte im Haus und bis zu 20 Kacheln für Fenster, Türen, Beschattung, Licht, Sicherheit und mehr, mit aufklappbaren Details und Popups. Native Home-Assistant-Komponenten; keine Abhängigkeit von Mushroom, UIX oder button-card. Die Konfiguration erfolgt nur im visuellen Editor.

## Vorschau

![SHFD House Status Card mit Energiefluss, Sonnenbogen und Kacheln](../images/house-status-card.png)

## Installation und Start

Folge der [Installation der Sammlung](../../README.md#installation-with-hacs). Installiere zusammengehörige `dist/`-Dateien gemeinsam und registriere nur `ha-card-collection.js`.

Wähle im Kartenwähler **SHFD Hausstatus** (englisch: **SHFD House Status Card**) oder füge eine manuelle Karte hinzu:

```yaml
type: custom:shfd-house-status-card
```

Die Karte füllt sich automatisch aus Bereichen, Geräteklassen und Labels, wie die Room Tile Card. Gespeichert werden nur Abweichungen vom Standard. Karte und Editor folgen der Sprache von Home Assistant (Deutsch oder Englisch).

## Bereiche

Die Karte zeigt diese Bereiche, die du umsortieren (`section_order`) oder ausblenden (`section_hidden`) kannst: Wetter, Energie, Alarm, Geräte, Kacheln und Zusammenfassung. Leere Bereiche bleiben ausgeblendet.

| Bereich | Inhalt |
| --- | --- |
| Wetter | Wetter-Entität, optional Wetterstation mit gruppierten Werten (Temperatur, Wind, Regen, Luft und Licht, Innen), Hinweise zu Frost, Sturm und Starkregen |
| Energie | Solar, Batterie, Netz und Haus mit Flusspfeilen, Tageswerten und optionalem Sonnen- und Mondhintergrund |
| Alarm | Entität `alarm_control_panel` über den Kacheln; Tippen öffnet den Dialog |
| Geräte im Haus | Waschmaschine, Trockner, Geschirrspüler, Backofen: Status, Restzeit, Endzeit, Fortschritt |
| Kacheln | Bis zu 20 Kacheln im frei belegbaren Raster (1–6 Spalten) |
| Zusammenfassung | Hinweise, etwa offene Fenster, entriegelte Schlösser, schwache Batterien, fehlerhafte Automationen |

## Kacheln

Verfügbare Kacheln: Fenster, Türen, Beschattung, Markisen, Licht, Batterien, Rauchmelder, Wassermelder, Garage, Schlösser, Anwesenheit, Bewegung, Schalter, Medien, Thermostate, Stromverbrauch, Raumklima, Automationen, Skripte und Geräteverfügbarkeit.

- Jede Kachel zeigt eine Zahl oder einen Punkt als Marke und öffnet ein Popup mit ihren Entitäten. Tippen auf eine Entität öffnet die Detailansicht.
- `autohide` zeigt eine Kachel nur bei Aktivität. `expanded` öffnet die Details beim Start.
- Filter: `rooms`, `rooms_exclude`, `labels_exclude` sowie je Kachel `<kachel>_labels` und `<kachel>_exclude_labels`. Mit `doors_quiet_labels` legst du Innentüren fest: Sie erscheinen im Popup, lösen aber keinen Hinweis und keinen Alarm aus.
- Warnzeiten: `windows_`, `doors_` und `garage_` mit `warn_after` und `alert_after` (Minuten).
- Batteriegrenzen: `battery_threshold` und `battery_critical`. Stromkachel: `power_min`, `power_warn`, `power_alert`, `power_exclude`.
- Raumklima: `air_co2_*`, `air_pm_*`, `air_hum_*` (Warnung und Alarm) sowie `air_fallback`.
- Geräteverfügbarkeit: `offline_after` und `offline_exclude_integrations`.
- Farben und Symbole je Zustand: `col_<kachel>_<zustand>`, `ico_<kachel>_<zustand>`.

### Welche Entitäten gehören zu welcher Kachel?

Die Karte ordnet Entitäten nach Domain und Geräteklasse zu. Ein `binary_sensor` ohne Geräteklasse erscheint in keiner Kachel; setze in Home Assistant die passende Geräteklasse. Die Filter `rooms`, `rooms_exclude`, `labels_exclude` und die Label-Filter je Kachel gelten für jede Kachel.

| Kachel | Domain | Geräteklasse und Bedingung |
| --- | --- | --- |
| Fenster | `binary_sensor` | `window`, `opening`; `on` = offen |
| Türen | `binary_sensor` | `door`; `on` = offen |
| Beschattung | `cover` | ohne Geräteklasse oder `shutter`, `blind`, `shade`, `curtain`, `damper`; offen oder Position über 0 = aktiv |
| Markisen | `cover` | `awning`; ausgefahren = aktiv |
| Garage | `cover`, `binary_sensor` | `cover` mit `garage` oder `gate`; `binary_sensor` mit `garage_door` (nur lesend) |
| Schlösser | `lock`, `binary_sensor` | `lock`-Entität; `binary_sensor` mit `lock` (nur lesend). Entriegelt, offen, öffnend, entriegelnd oder klemmend = aktiv |
| Licht | `light` | `on` = aktiv |
| Batterien | `binary_sensor`, `sensor` | `binary_sensor` mit `battery`: `on` = schwach. `sensor` mit `battery`: Wert unter `battery_threshold` |
| Rauchmelder | `binary_sensor` | `smoke`, `carbon_monoxide`, `gas`, `safety`; `on` = Alarm |
| Wassermelder | `binary_sensor` | `moisture`; `on` = Alarm |
| Bewegung | `binary_sensor` | `motion`, `occupancy`, `presence`, `moving`; `on` = Bewegung |
| Anwesenheit | `person` | `home` = aktiv |
| Schalter | `switch` | `on` = aktiv |
| Medien | `media_player` | Wiedergabe = aktiv |
| Thermostate | `climate` | heizt oder kühlt (laut `hvac_action`, sonst Vergleich von Ist- und Solltemperatur) |
| Stromverbrauch | `sensor` | `power`; ab `power_min` (Standard 10 W). Sensoren des Energiebereichs und `power_exclude` sind ausgenommen |
| Raumklima | FreshAirIQ, `sensor` | FreshAirIQ-Entität des Raums; sonst `sensor` mit `carbon_dioxide`, `pm25` oder `humidity` im Raum (`air_fallback`) |
| Automationen, Skripte | `automation`, `script` | läuft oder zuletzt innerhalb von `recent_hours` ausgeführt = aktiv; Zustand `unavailable` = fehlerhaft |
| Geräteverfügbarkeit | Geräte | alle Entitäten des Geräts `unavailable` seit mindestens `offline_after` |

### Wann zeigt eine Kachel Hinweis oder Alarm?

Eine Kachel kennt die Zustände ruhig, aktiv, Hinweis (gelb) und Alarm (rot). Nicht jede Kachel hat alle Stufen. Mit `0` schaltest du eine einstellbare Stufe ab.

| Kachel | Hinweis | Alarm | Einstellbar |
| --- | --- | --- | --- |
| Fenster | offen länger als `windows_warn_after` (Standard 15 min) | offen länger als `windows_alert_after` (30 min) | ja |
| Türen | offen länger als `doors_warn_after` (10 min) | offen länger als `doors_alert_after` (30 min) | ja; Innentüren mit `doors_quiet_labels` sind ausgenommen |
| Garage | offen länger als `garage_warn_after` (10 min) | offen länger als `garage_alert_after` (30 min) | ja |
| Schlösser | entriegelt | nie | nein |
| Rauch- und Wassermelder | Melder nicht erreichbar | Melder löst aus | nein |
| Batterien | unter `battery_threshold` (20 %), oder ein `binary_sensor` meldet „schwach“ | unter `battery_critical` (15 %) | ja |
| Stromverbrauch | Summe ab `power_warn` (3000 W) | Summe ab `power_alert` (Standard aus) | ja |
| Raumklima | CO₂ ab `air_co2_warn` (1000 ppm), PM2,5 ab `air_pm_warn` (15), Feuchte ab `air_hum_warn` (60 %); FreshAirIQ: Schimmelrisiko „erhöht“, Empfehlung „Fenster schließen“ oder „Sensor prüfen“ | CO₂ ab `air_co2_alert` (2000 ppm), PM2,5 ab `air_pm_alert` (35), Feuchte ab `air_hum_alert` (70 %); FreshAirIQ: Schimmelrisiko „hoch“ oder „sehr hoch“ | ja; Feuchte nur ohne FreshAirIQ |
| Thermostate | heizt, während im selben Raum ein Fenster offen ist | nie | nein |
| Markisen | ausgefahren bei Sturmböen ab `storm_gust` (50 km/h) | nie | ja |
| Automationen, Skripte | nie | Entität fehlerhaft (`unavailable`) | nein |
| Geräteverfügbarkeit | offline seit mindestens `offline_after` (15 min) | offline seit mehr als 24 Stunden | Hinweis ja, 24 Stunden fest |
| Licht, Beschattung, Schalter, Medien, Anwesenheit, Bewegung | nie | nie | nur „aktiv“ |

Die Zusammenfassung unter den Kacheln zählt zwei Fälle als Hinweis, bei denen die Kachel selbst rot wird: kritische Batterien und Geräte, die länger als 24 Stunden offline sind.

## Energie

Wähle ein `energy_device`, damit Sensoren und Pfade automatisch erkannt werden, oder ordne sie von Hand zu: `solar_power`, `inverter_ac`, `solar_today`, `solar_forecast`, `battery`, `battery_power`, `battery_capacity`, `grid_power`, `grid_import`, `grid_export`, `house_power`, `house_today`. Mit `battery_power_invert` und `grid_power_invert` drehst du das Vorzeichen um, falls dein Sensor es umgekehrt liefert. Schalte `energy_flow` ein, um die Flussansicht zu zeigen.

In der Flussansicht gilt:

- Der Wechselrichter steht in der Mitte. Solar, Batterie, Netz und Haus sind mit Pfeilen und Leistungswerten verbunden.
- Der Wandlungsverlust erscheint als gedämpfter, gestrichelter Fluss neben dem Wechselrichter mit Watt und Prozent.
- Oben rechts stehen der Ø Verbrauch seit Mitternacht (Hausenergie heute geteilt durch die Stunden seit Mitternacht) und der Eigenverbrauch. Beide erscheinen erst nach etwa einer Stunde und ab 0,2 kWh Hausverbrauch.
- Links neben dem Haus zeigt **Jetzt** den aktuellen Anteil jeder Quelle und **Heute** den Tagesanteil von Netz und Solar. „Solar“ enthält auch Energie, die aus der Batterie stammt.
- Optionaler Hintergrund: ein Sonnenbogen mit der aktuellen Sonnenposition (`sun_arc`), Sonnenauf- und -untergang in den oberen Ecken (`sun_times`) sowie nachts ein Mond mit Sternen (`sun_night`).

### Schwellen

| Schlüssel | Standard | Wirkung |
| --- | --- | --- |
| `flow_min_power` | 20 W | Ab dieser Leistung gilt ein Fluss als aktiv und zeigt einen Pfeil |
| `loss_min_solar` | 50 W | Wandlungsverlust nur ab dieser Wechselrichter-Leistung |
| `loss_max_pct` | 30 % | Höhere Verluste gelten als unplausibel und werden ausgeblendet |
| `loss_warn_pct` | 10 % | Ab diesem Verlust wird der Verlustfluss gelb |
| `share_min_pct` | 5 % | Kleinster Quellenanteil im Jetzt-Balken und seiner Zeile |
| `soc_alert` | 20 % | Anlagenbatterie wird unter diesem Ladestand rot |
| `soc_warn` | 40 % | Anlagenbatterie wird unter diesem Ladestand gelb |

Weil Quellen unter `share_min_pct` ausgeblendet werden, ergeben die angezeigten Anteile nicht immer genau 100 %.

## Darstellung

- `design`: `dark`, `theme`, `light` oder `glass`, dazu `accent`, `calm` und ein Hintergrundbild `image` mit `image_size`, `image_position` und `image_dim`.
- Vorlagen im Editor: standard, minimal, contrast, soft, panel. Sie setzen `tile_style` (standard, compact, wide), `tile_fill` (icon, tint, outline), `tile_tint`, `badge_style` (number, dot, none), `radius`, `tile_gap`, `scale` und `autohide`.
- `update_interval` in Sekunden (Standard 1; 0 aktualisiert bei jeder Änderung). `columns` legt die Kachelspalten fest (Standard 3).
- `name_mode` und `name_strip_area` steuern, wie Entitätsnamen gekürzt werden.

## Editor

Der Editor hat die Bereiche **Räume und Filter**, **Layout**, **Kachel-Einstellungen**, **Wetter**, **Energie**, **Alarmanlage**, **Geräte im Haus** und **Darstellung**. Die YAML-Schlüssel sind in beiden Sprachen gleich.

## Fehlersuche

- **Karte fehlt im Kartenwähler:** Prüfe, ob `house-status-card.js` und `house-status-card-picker.js` zusammen installiert sind, ob keine doppelte Ressource existiert, und lade die komplette Seite neu.
- **Kein Energiefluss:** Schalte `energy_flow` ein und wähle ein `energy_device` oder die Sensoren von Hand.
- **Pfeile zeigen in die falsche Richtung:** Nutze `battery_power_invert` oder `grid_power_invert`.
- **Kein Verlust, Ø Verbrauch oder Eigenverbrauch:** Diese Werte erscheinen nur oberhalb der Grenzen aus der Tabelle und nach etwa einer Stunde des Tages.
- **Eine Quelle fehlt im Jetzt-Balken:** Ihr Anteil liegt unter `share_min_pct`.
- **Ein Sensor erscheint in keiner Kachel:** Prüfe Domain und Geräteklasse in der Tabelle „Welche Entitäten gehören zu welcher Kachel?“. Ein `binary_sensor` ohne Geräteklasse wird nicht zugeordnet.

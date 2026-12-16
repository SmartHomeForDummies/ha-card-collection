# SHFD House Status Card

[English](house-status-card.md) · [Deutsch](de/house-status-card.md) · [Collection](../README.md)

One card for the state of the whole house: weather, energy flow, alarm panel, appliances and up to 20 tiles for windows, doors, shading, lights, safety and more, with expandable details and popups. Native Home Assistant components; no Mushroom, UIX or button-card dependency. Configuration is done in the visual editor only.

## Preview

![SHFD House Status Card with energy flow, sun arc and tiles](images/house-status-card.png)

## Installation and start

Follow the [collection installation](../README.md#installation-with-hacs). Install matching `dist/` files together and register only `ha-card-collection.js`.

Select **SHFD House Status Card** (German: **SHFD Hausstatus**) in the card picker, or add a manual card:

```yaml
type: custom:shfd-house-status-card
```

The card fills itself from areas, device classes and labels, like the Room Tile Card. Only deviations from the defaults are stored. The card and its editor follow the Home Assistant language (German or English).

## Sections

The card shows these sections in a fixed set that you can reorder (`section_order`) or hide (`section_hidden`): weather, energy, alarm, appliances, tiles and summary. Empty sections stay hidden.

| Section | Content |
| --- | --- |
| Weather | Weather entity, optional weather station with grouped values (temperature, wind, rain, air and light, indoor), frost, storm and heavy-rain hints |
| Energy | Solar, battery, grid and house with flow arrows, daily values and optional sun and moon background |
| Alarm | `alarm_control_panel` entity above the tiles; tap opens the dialog |
| Appliances | Washing machine, dryer, dishwasher, oven: status, remaining time, end time, progress |
| Tiles | Up to 20 tiles in a freely assignable grid (1–6 columns) |
| Summary | Notices such as open windows, unlocked locks, low batteries, faulty automations |

## Tiles

Available tiles: windows, doors, covers (shading), awnings, lights, batteries, smoke, water, garage, locks, presence, motion, switches, media, thermostats, power, air, automations, scripts and offline devices.

- Each tile shows a number or dot badge and opens a popup with its entities. Tapping an entity opens more-info.
- `autohide` shows a tile only while it has activity. `expanded` opens the details at start.
- Filters: `rooms`, `rooms_exclude`, `labels_exclude`, and per tile `<tile>_labels` / `<tile>_exclude_labels`. `doors_quiet_labels` lists interior doors that appear in the popup but trigger no notice or alarm.
- Warning times: `windows_`, `doors_` and `garage_` with `warn_after` and `alert_after` (minutes).
- Battery limits: `battery_threshold` and `battery_critical`. Power tile: `power_min`, `power_warn`, `power_alert`, `power_exclude`.
- Air tile: `air_co2_*`, `air_pm_*`, `air_hum_*` (warn and alert) and `air_fallback`.
- Offline tile: `offline_after` and `offline_exclude_integrations`.
- Colors and icons per state: `col_<tile>_<state>`, `ico_<tile>_<state>`.

### Which entities belong to which tile?

The card assigns entities by domain and device class. A `binary_sensor` without a device class appears in no tile; set the matching device class in Home Assistant. The filters `rooms`, `rooms_exclude`, `labels_exclude` and the per-tile label filters apply to every tile.

| Tile | Domain | Device class and condition |
| --- | --- | --- |
| Windows | `binary_sensor` | `window`, `opening`; `on` = open |
| Doors | `binary_sensor` | `door`; `on` = open |
| Covers (shading) | `cover` | no device class, or `shutter`, `blind`, `shade`, `curtain`, `damper`; open or position above 0 = active |
| Awnings | `cover` | `awning`; extended = active |
| Garage | `cover`, `binary_sensor` | `cover` with `garage` or `gate`; `binary_sensor` with `garage_door` (read-only) |
| Locks | `lock`, `binary_sensor` | `lock` entity; `binary_sensor` with `lock` (read-only). Unlocked, open, opening, unlocking or jammed = active |
| Lights | `light` | `on` = active |
| Batteries | `binary_sensor`, `sensor` | `binary_sensor` with `battery`: `on` = low. `sensor` with `battery`: value below `battery_threshold` |
| Smoke | `binary_sensor` | `smoke`, `carbon_monoxide`, `gas`, `safety`; `on` = alarm |
| Water | `binary_sensor` | `moisture`; `on` = alarm |
| Motion | `binary_sensor` | `motion`, `occupancy`, `presence`, `moving`; `on` = motion |
| Presence | `person` | `home` = active |
| Switches | `switch` | `on` = active |
| Media | `media_player` | playing = active |
| Thermostats | `climate` | heating or cooling (by `hvac_action`, otherwise by comparing current and target temperature) |
| Power | `sensor` | `power`; from `power_min` (default 10 W). Energy-section sensors and `power_exclude` are excluded |
| Air | FreshAirIQ, `sensor` | FreshAirIQ entity of the room; otherwise `sensor` with `carbon_dioxide`, `pm25` or `humidity` in the room (`air_fallback`) |
| Automations, scripts | `automation`, `script` | running or run within `recent_hours` = active; state `unavailable` = faulty |
| Offline devices | devices | all entities of the device `unavailable` for at least `offline_after` |

### When does a tile show a notice or alarm?

A tile knows the states quiet, active, notice (yellow) and alarm (red). Not every tile has every level. Set a configurable level to `0` to switch it off.

| Tile | Notice | Alarm | Configurable |
| --- | --- | --- | --- |
| Windows | open longer than `windows_warn_after` (default 15 min) | open longer than `windows_alert_after` (30 min) | yes |
| Doors | open longer than `doors_warn_after` (10 min) | open longer than `doors_alert_after` (30 min) | yes; interior doors in `doors_quiet_labels` are excluded |
| Garage | open longer than `garage_warn_after` (10 min) | open longer than `garage_alert_after` (30 min) | yes |
| Locks | unlocked | never | no |
| Smoke and water | detector unreachable | detector triggers | no |
| Batteries | below `battery_threshold` (20 %), or a `binary_sensor` reports "low" | below `battery_critical` (15 %) | yes |
| Power | total from `power_warn` (3000 W) | total from `power_alert` (off by default) | yes |
| Air | CO₂ from `air_co2_warn` (1000 ppm), PM2.5 from `air_pm_warn` (15), humidity from `air_hum_warn` (60 %); FreshAirIQ: mould risk "elevated", recommendation "close window" or "check sensor" | CO₂ from `air_co2_alert` (2000 ppm), PM2.5 from `air_pm_alert` (35), humidity from `air_hum_alert` (70 %); FreshAirIQ: mould risk "high" or "very high" | yes; humidity only without FreshAirIQ |
| Thermostats | heating while a window is open in the same room | never | no |
| Awnings | extended in storm gusts from `storm_gust` (50 km/h) | never | yes |
| Automations, scripts | never | entity faulty (`unavailable`) | no |
| Offline devices | offline for at least `offline_after` (15 min) | offline for more than 24 hours | notice yes, 24 hours fixed |
| Lights, covers, switches, media, presence, motion | never | never | "active" only |

The summary below the tiles reports two cases as a notice where the tile itself turns red: critical batteries and devices offline for more than 24 hours.

## Energy

Select an `energy_device` to detect sensors and paths automatically, or assign them by hand: `solar_power`, `inverter_ac`, `solar_today`, `solar_forecast`, `battery`, `battery_power`, `battery_capacity`, `grid_power`, `grid_import`, `grid_export`, `house_power`, `house_today`. Use `battery_power_invert` and `grid_power_invert` if the sign of your sensor is reversed. Switch `energy_flow` on to show the flow view.

In the flow view:

- The inverter is the center. Solar, battery, grid and house connect to it with arrows and power values.
- The conversion loss appears as a muted dashed flow next to the inverter with watts and percent.
- Top right: average consumption since midnight (house energy today divided by hours since midnight) and self-consumption. Both appear only after about one hour and above 0.2 kWh house consumption.
- Left of the house: **Now** shows the current share of each source; **Today** shows the daily share of grid and solar. "Solar" includes energy that came from the battery.
- Optional background: a sun arc with the current sun position (`sun_arc`), sunrise and sunset times in the top corners (`sun_times`), and a moon with stars at night (`sun_night`).

### Thresholds

| Key | Default | Effect |
| --- | --- | --- |
| `flow_min_power` | 20 W | A flow counts as active and shows an arrow from this power |
| `loss_min_solar` | 50 W | Conversion loss is shown only from this inverter power |
| `loss_max_pct` | 30 % | Higher losses count as implausible and are hidden |
| `loss_warn_pct` | 10 % | From this loss on, the loss flow turns yellow |
| `share_min_pct` | 5 % | Smallest source share shown in the Now bar and its line |
| `soc_alert` | 20 % | System battery turns red below this charge |
| `soc_warn` | 40 % | System battery turns yellow below this charge |

Because sources below `share_min_pct` are hidden, the displayed shares do not always add up to 100 %.

## Appearance

- `design`: `dark`, `theme`, `light` or `glass`, plus `accent`, `calm` and a background `image` with `image_size`, `image_position` and `image_dim`.
- Presets in the editor: standard, minimal, contrast, soft, panel. They set `tile_style` (standard, compact, wide), `tile_fill` (icon, tint, outline), `tile_tint`, `badge_style` (number, dot, none), `radius`, `tile_gap`, `scale` and `autohide`.
- `update_interval` in seconds (default 1; 0 updates on every change). `columns` sets the tile columns (default 3).
- `name_mode` and `name_strip_area` control how entity names are shortened.

## Editor

The editor has the sections **Räume und Filter** (Rooms and filters), **Layout**, **Kachel-Einstellungen** (Tile settings), **Wetter** (Weather), **Energie** (Energy), **Alarmanlage** (Alarm panel), **Geräte im Haus** (Appliances) and **Darstellung** (Appearance). YAML keys are identical in both languages.

## Troubleshooting

- **Card missing in the picker:** check that `house-status-card.js` and `house-status-card-picker.js` are installed together, that no duplicate resource exists, and reload the complete page.
- **No energy flow:** switch `energy_flow` on and select an `energy_device` or the sensors by hand.
- **Arrows point the wrong way:** use `battery_power_invert` or `grid_power_invert`.
- **No loss, average or self-consumption shown:** these values appear only above the limits in the table and after about one hour of the day.
- **A source is missing from the Now bar:** its share is below `share_min_pct`.
- **A sensor appears in no tile:** check domain and device class in the table "Which entities belong to which tile?". A `binary_sensor` without a device class is not assigned.

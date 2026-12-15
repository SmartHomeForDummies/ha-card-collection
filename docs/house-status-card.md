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

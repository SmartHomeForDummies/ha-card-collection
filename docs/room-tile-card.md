# SHFD Room Tile Card

[English](room-tile-card.md) · [Deutsch](de/room-tile-card.md)


Room tile with a thermostat, garage door or sensor value in the center and fourteen assignable positions for lights, shading, groups, custom entities and heating functions. Includes window/door warnings and a visual editor. Mushroom, UIX and button-card are not required.

Version 0.13.0 adds the `light` and `glass` designs and the slat control for covers that support tilt positions.

![SHFD Room Tile Card](images/room-tile-card.png)

## Getting started and requirements

Register only the collection entry point as a JavaScript Module: `/hacsfiles/ha-card-collection/ha-card-collection.js`, or `/local/ha-card-collection/ha-card-collection.js` for manual installation. Do not load a second card copy or separately register card, editor or picker files. See [installation](../README.md#installation-with-hacs).

```yaml
type: custom:shfd-room-tile-card
thermostats: [climate.living_room]
room:
  area: living_room
```

With an area selected, the editor suggests matching entities and fills empty fields. Existing selections are generally retained. Replace entity IDs and area IDs in all examples. Heating schedules, automations and setpoint helpers are optional; the card does not create these entities.

The card and editor use German when the HA language starts with `de`, otherwise English. YAML keys are language-independent.

## Modes

| `mode` | Center and requirement |
| --- | --- |
| `thermostat` (default) | Current/target temperature; at least one entry in `thermostats` |
| `garage` | State ring and door controls; requires `door` |
| `sensor` | Measured value and progress ring; no thermostat required |

The optional ventilation recommendation `vent` works in all three modes. Heating mode, schedule, comfort/eco and target-temperature buttons appear only in thermostat mode.

Switching modes retains mode-specific assignments, allowing seasonal switching. The editor lists saved settings that are unused in the current mode. “Remove now” explicitly deletes the listed settings; ordinary mode switching does not.

### Thermostat mode

```yaml
type: custom:shfd-room-tile-card
thermostats: [climate.living_room, climate.living_room_floor]
room: {area: living_room}
temperature: sensor.living_room_temperature
humidity: sensor.living_room_humidity
appearance: {temp_buttons: true}
```

| Option | Meaning |
| --- | --- |
| `thermostats` | Equal `climate` entities; shared controls and an overview with multiple thermostats |
| `temperature` | Optional room sensor; preferred with multiple thermostats, while a single thermostat supplies its own current temperature |
| `humidity` | Optional humidity sensor |
| `batteries` | Mapping such as `{climate.living_room: sensor.heating_battery}`; otherwise automatic search for a battery sensor on the same device |
| `comfort`, `eco` | Optional `input_number` setpoints; tap applies the value to the thermostats, hold opens the entity |
| `schedule`, `schedule_enabled` | Optional schedule and its automation; hold the schedule icon to toggle the automation |
| `appearance.temp_buttons` | Default `true`; `false` hides plus/minus even in custom positions |

Thermostat battery colors also apply to the room's `battery` group. Defaults: red below 15 %, orange below 30 %, otherwise green.

### Garage mode

```yaml
type: custom:shfd-room-tile-card
mode: garage
door: cover.garage
warn_after: {door: 15}
alert_after: {door: 30}
confirm_open: true
```

The ring distinguishes closed, open, moving and offline. Tap opens the controls for open/close/stop. `confirm_open: true` requires a second tap before opening. Default time levels are orange after 15 minutes open and red with blinking after 30 minutes. `0` disables an individual time level.

### Sensor mode

```yaml
type: custom:shfd-room-tile-card
mode: sensor
room: {area: living_room}
sensor:
  preset: temperature
  icon: true
temperature: sensor.living_room_temperature
humidity: sensor.living_room_humidity
```

| `sensor.preset` | Source | Default scale | Ring colors without custom settings |
| --- | --- | --- | --- |
| `temperature` (default) | `temperature` | 16–32 °C or 60–90 °F | Blue; green/orange/red from 18/24/27 °C or 64/75/81 °F |
| `humidity` | `humidity` | 20–80 % | Dry; green/orange/red from 40/60/70 % |
| `co2` | `sensor.entity` | 400–2000 ppm | Green; orange from 1000 ppm, red from 1400 ppm |
| `power` | Sum of the room's power sensors | 0–3000 W | Accent; orange from 80 % of the maximum, red from 100 % |
| `custom` | `sensor.entity` | 0–100 | Accent unless custom colors are set |

`sensor.min` and `sensor.max` override the scale. They control progress, not automatically the color boundaries; the exception is the automatic power suggestion, which uses `sensor.max`. Invalid ordering falls back to the preset scale. Progress is clamped to 0–100 %. Custom color ranges take priority. A CO₂ sensor must supply a suitable ppm value; the preset does not convert CO₂ units.

`sensor.icon: false` hides the center icon; `icons.sensor` replaces it. Temperature and humidity share `colors.temperature` and `colors.humidity` with their ordinary displays; CO₂, power and custom sensors use `colors.sensor`. Tapping an available individual sensor opens its details; tapping the power total opens the power overview.

CO₂ example:

```yaml
mode: sensor
sensor: {preset: co2, entity: sensor.living_room_co2, min: 400, max: 2000}
colors:
  sensor:
    base: "#22c55e"
    ranges:
      - {above: 1000, color: "#f59e0b"}
      - {above: 1400, color: "#ef4444"}
```

Power example (in addition to `type`):

```yaml
mode: sensor
room: {area: living_room}
sensor: {preset: power, max: 3333}
power_labels: [room_consumption]
```

Without custom ring colors, orange starts at exactly 2666.4 W and red at 3333 W here. The total follows the same area and label filters as the `power` group; an additional power slot is not required. Avoid including overlapping whole-load and individual measurements.

## Room, assignment and editor

`room` supports `area`, `filter_by_area` (default `true`), `show_name`, `show_icon` (both `true`), `name` and `icon`. Without overrides, the area's name and icon are used. `filter_by_area` affects editor selection; room groups remain bound to `room.area`.

Order: area/mode, room with options/reassignment/labels, mode details, batteries and heating, temperature/humidity/ventilation, windows/doors, shading/detectors, icon layout, appearance. Irrelevant fields stay hidden. In sensor mode, the preset, corresponding sensor, scale and ring colors are together under “Ring display”.

“Reassign entities to the room” cleans up and supplements area-related assignments using the selected area and filters. Matching custom slot entities and explicitly selected entities without an area are retained. Slots pointing to entities in another area lose the entity assignment, not their slot type. Group include labels are strictly applied to existing window, cover and motion selections during reassignment. Check the preview before saving.

Preview changes become permanent only after “Save” in the HA dialog. The editor mainly saves deviations from defaults. Editing a position writes the full slot layout.

## Labels

Label IDs on entities and their devices count; labels on areas do not. Device labels are used when Home Assistant provides them in `hass.devices`; if unavailable there, use entity labels.

| Field | Effect |
| --- | --- |
| `labels_exclude` | Global exclusions for room groups and editor suggestions/selection |
| `light_labels`, `switch_labels`, `scene_labels`, `power_labels`, `battery_labels`, `media_labels`, `safety_labels` | Includes per room group |
| `light_exclude_labels`, `switch_exclude_labels`, `scene_exclude_labels`, `power_exclude_labels`, `battery_exclude_labels`, `media_exclude_labels`, `safety_exclude_labels` | Additional exclusions per room group |
| `window_labels`, `cover_labels`, `motion_labels` | Includes for window/door, shading and motion/presence suggestions and selection |
| `window_exclude_labels`, `cover_exclude_labels`, `motion_exclude_labels` | Additional exclusions for those selection groups |
| `heat_label`, `heat_exclude_labels` | Include/exclude filters for schedule, automation and setpoint suggestions; `heat_label` also accepts multiple label IDs |

Exclusion wins over inclusion; global and group exclusions are combined. An empty include list generally means all matching entities of the room. Lights without a custom selection use existing default labels: “Main lighting” and “Ambient lighting” in English, “Hauptbeleuchtung” and “Ambiente Beleuchtung” in German, falling back to the other language. Without those labels, lights form one list. Heating defaults to “Heating” or “Heizung”.

Room groups require an area assignment on the entity or its device. With multiple includes, each entity appears under its first matching label, without double counting within a group. Labels are in the room block; additional group fields appear as needed, including power when its sensor preset is active.

Groups update directly. Previously saved explicit window/cover/motion assignments are not deleted just because labels change: use reassignment. Exclusions are not a universal visibility or access-control filter for arbitrary manually configured custom slots.

```yaml
labels_exclude: [do_not_show]
light_labels: [main_lights, ambient]
light_exclude_labels: [decoration]
window_labels: [ventilation]
window_exclude_labels: [ignore]
heat_label: [heating]
```

The former global `labels_include` is removed: delete it from existing YAML and use group include fields where needed.

## Windows, shading and ventilation

| Option | Content |
| --- | --- |
| `windows` | List of `binary_sensor` entities with window/door/opening device classes |
| `covers` | Shading entities; popup controls, position slider and, for covers with a slat position, a slat slider |
| `motion` | Motion, occupancy or presence entities |
| `vent` | Entity with a ventilation recommendation or numeric value |
| `vent_aware` | Default `true`; a “ventilate” recommendation suspends time warnings, while “close” uses a short 3-minute warning period |

`warn_after` and `alert_after` contain minutes for `door`, `window` and `cover`. Defaults: door/window 15/30 minutes, covers 0/0 (time levels off). An individual `0` disables that level. With both window levels at `0`, open is immediately red. In thermostat mode, warning blinking depends on the heating situation; in sensor mode, the red time level can blink without heating information. Reduced-motion preferences suppress animations.

### Slats

If a shading entity supports setting the slat position and reports a numeric `current_tilt_position`, the shading popup shows a “Slats” row below the position slider with its own slider. Unlike the status line, the row has no percentage display, because the scale depends on the integration. The slider calls `cover.set_cover_tilt_position`; 0 % (left) means closed and 100 % (right) open. Shading entities without slats do not show the row, and no configuration is needed.

The status line (“98 % open”) and “All open”/“All close” still refer to the position only. Covers that can only open, close or stop their slats but cannot set a position have no slat control. Some integrations use a different scale, such as negative values or open in the middle; the 0–100 slider can then be inaccurate. The feature has been tested with a template cover; feedback from real venetian blind users is still pending.

### Outdoor temperature and units

```yaml
outdoor:
  temperature: sensor.outdoor_temperature
  cold_diff: 10
  heat_diff: 3
  min_room_temp: 16
```

This example is for a Celsius system. The card follows `hass.config.unit_system.temperature`. Sensor values explicitly marked `°C` or `°F` are converted when their unit differs.

| Default | Celsius system | Fahrenheit system |
| --- | --- | --- |
| Cold difference | 10 K | 18 °F difference |
| Heat difference | 3 K | 5.5 °F difference |
| Room lower limit | 16 °C | 61 °F |
| Temperature sensor ring | 16–32 °C | 60–90 °F |
| Temperature color suggestion | 18/24/27 °C | 64/75/81 °F |

With a window open, the cold warning appears after the warning period if the cold difference is reached. If the room is also below its lower limit, that cold warning is immediately critical. The heat warning appears immediately when its difference is reached. Ventilation recommendations may affect the display. `0` disables the respective difference or room lower limit.

Custom temperature thresholds, temperature-preset `sensor.min/max` and custom temperature color ranges use the current system unit. Saved numbers are not automatically converted when the system changes: review and adjust your YAML. Only unconfigured defaults switch automatically. Fahrenheit defaults are intentionally rounded.

## Room groups

Tap a group icon to open its popup. Popups remain open after actions; Escape closes them.

| Slot type | Source and behavior |
| --- | --- |
| `light` | Lights, count of on entities; individual and all-on/off controls, duration and brightness where available |
| `switch` | Switches, count of on entities; individual and all-on/off controls, duration |
| `scene` | Scenes with registry entries and areas; activation, last use, active indication |
| `power` | Sensors with device class `power`; total and sorted individual values |
| `battery` | Battery sensors with `%`; lowest level and count below warning threshold, ascending list |
| `media` | Media players; activity, playback and supported volume controls, pause all |
| `safety` | Smoke/moisture/gas/CO/safety detectors; alarm count, state and duration |

Scene activity is an approximation: the last activated scene whose members have not changed afterwards, allowing 10 seconds of tolerance. No scene is active after an HA restart. YAML scenes need a registry entry, typically through `id`, and an area.

Power values in mW/W/kW/MW/GW are summed in watts; invalid or unavailable values are skipped. Slot `unit: auto` displays whole watts below 100 W and kW with up to two decimals above it; `W`/`kW` fix the display unit. Use labels to avoid counting the same load twice.

Media counts `playing`, `buffering` and by default `on` as active; `on_is_active: false` excludes `on`. Paused players have their own color. Group and individual players may both appear; labels avoid duplicates. Safety detectors treat `on` as alarm; state texts come from HA.

## Which entities appear where?

The card assigns entities by domain and device class. Room groups (lights, switches, scenes, power, batteries, media, detectors) only include entities that belong to the card's area, directly or through their device. For labels and exclusions see [Labels](#labels).

| Position or function | Source | Domain and device class |
| --- | --- | --- |
| Center in thermostat mode | `thermostats` | `climate` |
| Center in garage mode | `door` | `cover` |
| Center in sensor mode | `temperature`, `humidity`, `sensor.entity` | `sensor`; the `co2` preset suggests device class `carbon_dioxide`; the `power` preset sums all power sensors of the room |
| `room` | Area | – |
| `window` | `windows` | `binary_sensor` with `window`, `door` or `opening`; `on` = open |
| `cover` | `covers` | `cover` |
| `presence` | `motion` | `binary_sensor` with `motion`, `occupancy` or `presence` |
| `light` | Room group | `light` |
| `switch` | Room group | `switch` |
| `scene` | Room group | `scene` with a registry entry and an area |
| `power` | Room group | `sensor` with `power` |
| `battery` | Room group | `sensor` with `battery` and `%`; a thermostat's battery comes from `batteries` or a `battery` sensor on the same device |
| `media` | Room group | `media_player` |
| `safety` | Room group | `binary_sensor` with `smoke`, `moisture`, `gas`, `carbon_monoxide` or `safety`; `on` = alarm |
| `mode`, `temp_down`, `temp_up` | `thermostats` | `climate`; thermostat mode only |
| `schedule` | `schedule`, `schedule_enabled` | Schedule and `automation` with the heating label; thermostat mode only |
| `comfort`, `eco` | `comfort`, `eco` | `input_number` with the heating label; thermostat mode only |
| `custom` | `entity` in the slot | any entity |

An entity that is not listed in this table appears only as a `custom` slot. A `binary_sensor` without a matching device class is offered neither for windows nor for detectors; set the device class in Home Assistant.

## When does the card warn?

An indicator knows the levels normal, notice (orange) and alarm (red). Not every indicator has every level. Set a configurable level to `0` to switch it off. Colors can be changed under [Colors and icons](#colors-and-icons).

| Indicator | Notice (orange) | Alarm (red) | Configurable |
| --- | --- | --- | --- |
| Windows and doors | open longer than `warn_after.window` (default 15 min) | open longer than `alert_after.window` (30 min); blinks while heating | yes; both `0` = immediately red |
| Outdoor temperature, cold (snowflake) | outside at least `outdoor.cold_diff` (10 K) colder than the room and the window open for the orange time | room below `outdoor.min_room_temp` (16 °C): immediately red | yes; `0` = off |
| Outdoor temperature, heat (flame) | outside at least `outdoor.heat_diff` (3 K) warmer than the room: immediately | – | yes; `0` = off |
| Ventilation recommendation `vent` | "close": open for 3 minutes is at least orange | – | `vent_aware`; with "ventilate" the time levels rest |
| Shading | open longer than `warn_after.cover` (off by default) | open longer than `alert_after.cover` (off by default) | yes |
| Garage door | open longer than `warn_after.door` (15 min) | open longer than `alert_after.door` (30 min), blinks | yes |
| Batteries | below 30 % | below 15 % | yes, `colors.battery` |
| Detectors (`safety`) | – | state `on` | colors only |
| Sensor preset `temperature` | from 24 °C (75 °F) | from 27 °C (81 °F) | color ranges |
| Sensor preset `humidity` | from 60 % | from 70 % | color ranges |
| Sensor preset `co2` | from 1000 ppm | from 1400 ppm | color ranges |
| Sensor preset `power` | from 80 % of `sensor.max` | from 100 % of `sensor.max` | `sensor.max`, color ranges |
| Lights, switches, scenes, media, presence | never | never | colors per state only |

The values in the table are the card's defaults. In a Fahrenheit system the converted defaults from [Outdoor temperature and units](#outdoor-temperature-and-units) apply.

## Icon layout

Positions: `corner_tl`, `top`, `upper_left`, `upper_right`, `middle_left`, `middle_right`, `lower_left`, `lower_center`, `lower_right`, `bottom_left`, `bottom_right`, `corner_tr`, `corner_bl`, `corner_br`.

Slot types: `none`, `room`, `window`, `light`, `cover`, `presence`, `switch`, `scene`, `power`, `battery`, `media`, `safety`, `mode`, `schedule`, `comfort`, `eco`, `temp_down`, `temp_up`, `custom`. Heating functions from `mode` through `temp_up` only apply in thermostat mode.

Without custom slots, thermostat uses room top-left, window top, light/cover upper sides, presence/mode/schedule below, minus/plus middle sides, comfort/eco bottom outer positions. Garage uses room/window/light/presence; sensor additionally uses cover. Custom layouts keep `corner_tl` as room by default. Older thermostat layouts add setpoints and buttons in unassigned default positions; explicitly use `type: none` to suppress a position.

```yaml
slots:
  upper_right:
    type: custom
    entity: sensor.living_room_co2
    label: state
    ranges:
      - {above: 800, color: "#f59e0b"}
      - {above: 1200, color: "#ef4444"}
  corner_tr:
    type: custom
    entity: switch.fan
    tap_action: toggle
    hold_action: more-info
  corner_br: {type: power, unit: auto}
```

Slot options: `entity` for custom slots, `label: none|state|name|text`, `label_text`, `icon`, `icon_off`, `tap_action` and `hold_action` (`more-info|toggle|none`), `state_colors`, `ranges` and `color`. Defaults: state text, tap `more-info`, hold `none`. Custom slots without a custom icon use the HA state icon. `unit` is power-only; `on_is_active` is media-only.

## Colors and icons

Always quote hex colors in YAML. Numeric `ranges` use inclusive `above` thresholds and the highest reached boundary; batteries use `below`. `base` is the fallback color. Slot-level fallback colors use `color` instead of `base`.

| Key | Content |
| --- | --- |
| `colors.ring` | `heating`, `ready`, `off`, `offline`, `marker` |
| `colors.door` | `closed`, `open`, `warn`, `alert`, `moving`, `offline` |
| `colors.risk` | `cold`, `heat`, `low` |
| `colors.vent` | `states` or numeric `ranges` plus `base` |
| `colors.battery` | `ranges: [{below, color}]` plus `base`, shared by thermostats and battery group |
| `colors.temperature`, `colors.humidity`, `colors.sensor` | `ranges: [{above, color}]` plus `base` |

Slot `state_colors` keys depend on type: lights/switches `on/off`, scenes `active/idle`, media `playing/paused/idle`, safety `alarm/ok/unknown`.

`icons` overrides defaults through `window`, `window_open`, `light`, `light_off`, `switch`, `switch_off`, `scene`, `scene_active`, `power`, `media`, `media_off`, `safety`, `safety_alarm`, `cover`, `cover_open`, `presence`, `presence_off`, `mode`, `mode_off`, `schedule`, `comfort`, `eco`, `temp`, `humidity`, `vent`, `risk_cold`, `risk_heat`, `risk_low`, `door`, `door_open` and `sensor`. Omitted entries use built-in MDI icons or the center preset icon. The battery group icon follows its level; plus/minus icons are fixed.

## Appearance

All fields below are under `appearance`.

| Key | Values / default |
| --- | --- |
| `design` | `dark` (default), `theme`, `light` or `glass` |
| `accent` | Accent color; teal or theme primary color |
| `icon_size`, `text_size` | 20–52 px (34) and 8–18 px (11) |
| `icon_style` | `none` (default), `circle`, `rounded`; backgrounds for position icons including room |
| `font` | `theme` (default), `sans`, `rounded`, `serif`, `mono`, `condensed`, `custom` |
| `font_custom` | Name/stack of an already available font; does not download fonts |
| `value_weight` | 300, 400, 500, 600 (default), 700; actual rendering depends on the font |
| `ring_width` | 0–12, default 4; 0 hides ring lines |
| `center_scale` | 50–150 %, default 100; value/icon/sub-row in all modes |
| `sub_row` | Default `true`; optional temperature/humidity row below the center |
| `temp_buttons` | Default `true`, thermostat only |
| `radius` | 0–50 px, default 24 or theme |
| `border_width`, `border_color` | 0–8 px (default 1), 0 hides border |
| `background`, `opacity`, `blur` | Background, 0–100 % opacity, 0–40 px backdrop blur; glass effect requires opacity below 100 |
| `image` | Background image: local path starting with `/local/`, `/media/` or `/api/image/` (e.g. `/local/xmas/tree.jpg`). Allowed: letters, digits and `- _ . / % ~`; no spaces, umlauts, queries (`?v=2`) or internet URLs. Invalid paths are ignored |
| `image_size` | `cover` (default, fills the card, overflow is cropped) or `contain` (whole image, free areas show the background color) |
| `image_position` | `center` (default), `top`, `bottom`, `left`, `right`, `top_left`, `top_right`, `bottom_left`, `bottom_right`; sets the visible section |
| `image_dim` | 0–90 %, default 30; darkens the image to keep values readable |
| `shadow` | `false` removes card shadow/glow |

Fonts come from the device or already loaded dashboard resources; unavailable fonts use fallbacks. Popups remain opaque and follow the background color.

**Background image:** The card is square, so a square image (about 1000 × 1000 px, under 300 KB) fits best. Any format the browser can display works (JPG, PNG, WebP, AVIF, GIF, SVG). With an image, `background` together with `opacity` acts as a color veil over the image; without `opacity` there is no veil. The popup does not show the image. If the browser shows an old cached image, rename the file.

```yaml
appearance:
  image: /local/xmas/tree.jpg
  image_size: cover
  image_position: center
  image_dim: 30
```

“Reset appearance to defaults” requires a second tap. It removes design, accent, size, font, ring and card-style overrides, not entities, positions, custom icons or value/slot colors. Separate color resets only affect their respective section.

## Keyboard

Tab navigates icons and popup controls. Enter/Space taps; Shift+Enter/Space performs a hold. Escape closes the popup and returns focus.

## Migration, troubleshooting and validation

- Remove former global `labels_include`; use group filters. There is no global include replacement.
- Old flat keys such as `climate`/`card_radius` are rejected by the card with replacement hints. The editor can open older configurations and write the public structure on changes.
- Adjust custom temperature thresholds yourself when changing the system unit.
- Missing groups: check area assignment, include and exclude labels. Replace device labels with entity labels if needed.
- Existing window selections are not deleted just by changing labels: reassign and inspect the preview.
- Missing plus/minus: check `appearance.temp_buttons`, thermostat mode and assigned positions.
- Wrong power sum: filter overlapping measurements with `power_labels`.
- Missing battery: explicitly assign its sensor in `batteries`.
- Missing slat row in the shading popup: in the developer tools, check that the cover provides `current_tilt_position` as a number and supports setting the slat position (`supported_features` including the value 128). A cover that only opens, closes or stops its slats shows no row.
- After updates, replace all matching files, change the resource version and reload completely; do not additionally register `room-tile-card.js`.

Validation: syntax check, 43 targeted behavior checks, 2128 simulated configurations with both card/editor builds and 192 popup builds without detected errors. These were Node/DOM-stub tests, not real browser or HA tests. The light design and mobile layout were checked on a real installation. The only open validation point is feedback from real venetian blind users for the slat control; it has been tested with a template cover so far.

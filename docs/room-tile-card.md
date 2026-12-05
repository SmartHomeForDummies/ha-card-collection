# SHFD Room Tile Card

[English](room-tile-card.md) · [Deutsch](de/room-tile-card.md)

Room tile with a thermostat or a garage door in the center, fourteen freely assignable positions around it (lights, switches, scenes, power, batteries, media, safety detectors, setpoints and more), warnings for open windows, doors and shading, and an integrated visual editor. The card draws everything itself; it needs no Mushroom, UIX or button-card.

![SHFD Room Tile Card](images/room-tile-card.png)

## Getting started and requirements

Load the collection entry point as a JavaScript Module: `/hacsfiles/ha-card-collection/ha-card-collection.js`, or manually `/local/ha-card-collection/ha-card-collection.js`. Register no extra card, editor or picker file and do not load a second copy of the card next to the collection; see the [installation instructions](../README.md#installation-with-hacs). Select **SHFD Room Tile Card** in the card picker or use:

```yaml
type: custom:shfd-room-tile-card
thermostats:
  - climate.living_room
room:
  area: living_room
```

With an area, the editor fills empty fields (windows and doors, blinds, sensors) from that room. Existing values are kept. Home Assistant needs no helper entities; schedule, setpoints and the groups use the labels described under [Labels](#labels).

### Language

The card and its editor are bilingual: **German** when Home Assistant's language starts with `de`, **English** for every other language. YAML keys are identical in both languages. This guide quotes the English editor labels; the German labels are in the [German guide](de/room-tile-card.md).

## Modes

| `mode` | Center of the card |
| --- | --- |
| `thermostat` (default) | Ring with measured and target temperature; several thermostats are shown as an average and controlled together |
| `garage` | Door with state ring; tapping opens the controls (open, close, stop) |

The ventilation recommendation (`vent`) works in both modes.

### Thermostat mode

```yaml
type: custom:shfd-room-tile-card
thermostats: [climate.living_room, climate.living_room_floor]
temperature: sensor.living_room_temperature
humidity: sensor.living_room_humidity
appearance: {temp_buttons: true}
```

| Option | Meaning |
| --- | --- |
| `thermostats` | One or more `climate` entities, all equal. Tapping the target temperature opens the overview with average, target and batteries |
| `temperature`, `humidity` | Optional sensors. Without `temperature` the thermostat is used; with several thermostats the sensor serves as room temperature |
| `batteries` | `{ <climate entity>: <battery sensor> }`. Without an entry the card looks for a battery sensor (device class `battery`) on the same device. Batteries below 30 % turn orange, below 15 % red (changeable under [Colors](#colors)) |
| `comfort`, `eco` | `input_number` entities with the heating label. They appear as pills in the slots `comfort` and `eco` (default: bottom outer left and right). Tap sets the temperature on all thermostats, long press opens the value; the pill that matches the current target is highlighted |
| `schedule`, `schedule_enabled` | Schedule for the display (on = eco next, off = comfort next) and the automation behind it; long press on the schedule icon toggles the automation |
| `appearance.temp_buttons` | Master switch for the plus/minus buttons of the target temperature (slot types `temp_down` and `temp_up`), default `true`. With `false` the buttons are hidden everywhere and their positions are free |

### Garage mode

```yaml
type: custom:shfd-room-tile-card
mode: garage
door: cover.garage
warn_after: { door: 15 }
alert_after: { door: 30 }
confirm_open: true
```

The ring shows closed, open, moving and offline. After `warn_after.door` minutes open it turns orange, after `alert_after.door` red and blinking; `0` switches a level off (defaults 15 and 30). With `confirm_open` (default `true`) opening needs a second tap in the controls.

## Room, windows and sensors

| Option | Meaning |
| --- | --- |
| `room` | `area`, `filter_by_area` (offer only entities of this area, default `true`), `show_name`, `show_icon` (both default `true`), `name` and `icon` (empty = area name and icon) |
| `windows` | `binary_sensor` entities (device class window, door or opening); tapping the icon opens the overview |
| `covers` | Blinds and shading; tapping opens the controls with position slider |
| `motion` | Motion, occupancy or presence sensors |
| `vent` | Ventilation recommendation (text) or a number such as CO₂; shows the value in the center |
| `vent_aware` | Default `true`: with *ventilate* the time warnings rest, with *close* an open window warns after 3 minutes |
| `light_labels`, `switch_labels`, `scene_labels`, `power_labels`, `battery_labels`, `media_labels`, `safety_labels`, `heat_label` | See [Labels](#labels) |

### Warnings for open windows, doors and shading

`warn_after` and `alert_after` take minutes for `door`, `window` and `cover`; `0` switches a level off.

| | Orange after | Red after |
| --- | --- | --- |
| `door` (garage mode) | 15 | 30 |
| `window` | 15 | 30 |
| `cover` | 0 (off) | 0 (off) |

With both window values `0`, open windows are red immediately. Red blinks while heating; users who prefer reduced motion see no blinking.

### Outdoor temperature

```yaml
outdoor:
  temperature: sensor.outdoor_temperature
  cold_diff: 10
  heat_diff: 3
  min_room_temp: 16
```

With an open window and an outdoor sensor, a snowflake appears when it is at least `cold_diff` K colder outside (after the orange time), a flame immediately when it is at least `heat_diff` K warmer. Below `min_room_temp` the symbol turns red immediately; `0` switches each value off. Defaults 10 K, 3 K and 16 °C.

## Labels

| Option | Default |
| --- | --- |
| `light_labels` | German: `Hauptbeleuchtung`, `Ambiente Beleuchtung`; English: `Main lighting`, `Ambient lighting`. If neither exists in your language, the other language's labels are used |
| `switch_labels`, `scene_labels`, `power_labels`, `battery_labels`, `media_labels`, `safety_labels` | No default: empty means all entities of the room |
| `heat_label` | German: `Heizung`; English: `Heating` |

The [groups](#groups) only consider entities that belong to the room: the entity or its device must be assigned to the area `room.area`. Without labels, all matching entities of the room appear. With labels, only entities that carry one of these labels appear, grouped in the popup by label in the order of your list; an entity appears under its first matching label. The entries are label IDs, the editor offers them for selection. The label fields in the editor appear only when a slot uses the group.

For lights without `light_labels`, the default labels apply if they exist; otherwise the popup shows one list. The heating label narrows the suggestions for schedule, automation and setpoints in the editor. Your own labels work the same way.

## Groups

Seven slot types summarize a group of entities of the room. Tapping the icon opens a popup with all entities of the group. Popups stay open after an action; Escape closes them.

| `type` | Entities | Symbol | Popup |
| --- | --- | --- | --- |
| `light` | `light` | Lit when a light is on, badge with the number | Switch per light, *All on* and *All off*, "On for 12 min · 60 %" |
| `switch` | `switch` | Lit when a switch is on, badge with the number | Switch per entity, *All on* and *All off*, "On for 12 min" |
| `scene` | `scene` | Colored when a scene is active, name as tooltip | Tap a row to activate the scene, "Last used 5 min ago", the active scene is marked |
| `power` | `sensor` with device class `power` | Total as text below the icon | Total and all sensors, highest value first |
| `battery` | `sensor` with device class `battery` (unit %) | Lowest level as icon and text, badge with the number of weak devices | All sensors, lowest first |
| `media` | `media_player` | Colored when something plays, badge from two players, title as tooltip, no text | Per player previous, play/pause, next and volume; *Pause all* |
| `safety` | `binary_sensor` with device class `smoke`, `moisture`, `gas`, `carbon_monoxide` or `safety` | Gray when all is clear, red and blinking on alarm, badge with the number of triggered detectors | All detectors, alarms first with the duration |

### Scenes

A scene's state is the time of its last activation. The card treats the most recently activated scene as active as long as none of its entities has changed since (ten seconds after the activation are tolerated). If you adjust a light afterwards, the scene is no longer active. After a Home Assistant restart no scene is active. Scenes without an entry in the entity registry, such as YAML scenes without an `id`, cannot be assigned to an area and do not appear.

### Power

The card adds up all sensors in watts (mW, W, kW, MW and GW are converted); sensors that are unavailable or have no number are skipped. The slot option `unit` selects the display: `auto` (default) shows whole watts below 100 W and kilowatts with at most two decimals from 100 W ("85 W", "0.15 kW", "1.23 kW"); `W` and `kW` fix the unit. The symbol is gray below 1 W. Colors by value (in watts) work like for a custom entity with `ranges` and `color`. Sensors that measure the same load should carry the label only once, otherwise the total counts them twice.

### Batteries

Only sensors with the unit `%` count. The symbol shows the lowest level in the color of `colors.battery`; the badge counts the devices below the first limit of these colors. Thermostat batteries in the room are included.

### Media

A player counts as active when it is `playing` or `buffering`, and by default also when it only reports `on`. Set the slot option `on_is_active` to `false` to count only playing players. Paused players show their own color without glow. The popup shows previous, play/pause and next only when the player supports them, and the volume slider only when it can set the volume. Group and single players (for example Sonos) both appear; labels avoid duplicates.

### Safety

The state `on` of the detectors means alarm. The state texts in the popup come from Home Assistant (for example "Smoke detected" or "Dry"). The blinking stops for users who prefer reduced motion.

### Colors of the groups

Set the colors in the slot under `state_colors` (editor: *Colors per state*).

| `type` | State keys | Default colors |
| --- | --- | --- |
| `light` | `on`, `off` | Yellow, gray |
| `switch` | `on`, `off` | Accent color, gray |
| `scene` | `active`, `idle` | Accent color, gray |
| `media` | `playing`, `paused`, `idle` | Accent color, light blue, gray |
| `safety` | `alarm`, `ok`, `unknown` | Red, gray, gray |
| `power` | `ranges`, `color` | Accent color above 1 W, otherwise gray |
| `battery` | Uses `colors.battery` | Red, orange, green |

## Icon layout

`slots` assigns a function to each of fourteen positions: `corner_tl`, `top`, `upper_left`, `upper_right`, `middle_left`, `middle_right`, `lower_left`, `lower_center`, `lower_right`, `bottom_left`, `bottom_right`, `corner_tr`, `corner_bl`, `corner_br`. `middle_left` and `middle_right` sit beside the ring, `bottom_left` and `bottom_right` below it in the outer area.

| `type` | Function |
| --- | --- |
| `none` | Empty |
| `room` | Room icon and name |
| `window`, `light`, `cover`, `presence` | Built-in functions with state colors and overview or controls on tap |
| `switch`, `scene`, `power`, `battery`, `media`, `safety` | [Groups](#groups) of the room |
| `mode`, `schedule` | Heating mode and schedule (thermostat mode only) |
| `comfort`, `eco` | Setpoint pill with the entity `comfort` or `eco` (thermostat mode only) |
| `temp_down`, `temp_up` | Minus and plus button for the target temperature (thermostat mode only; hidden with `appearance.temp_buttons: false`) |
| `custom` | Any entity |

Without `slots` the thermostat mode uses: `corner_tl` room, `top` window, `upper_left` light, `upper_right` cover, `lower_left` presence, `lower_center` mode, `lower_right` schedule, `middle_left` minus, `middle_right` plus, `bottom_left` comfort and `bottom_right` eco. Garage mode uses `corner_tl`, `top`, `upper_left` and `lower_left`; the other positions are free. In your own `slots` the top left corner stays *room* unless you assign it. Older configurations with their own `slots` keep the pills for `comfort` and `eco` and the plus/minus buttons automatically as long as you do not assign these positions; set a position to `none` to hide it.

```yaml
slots:
  upper_right:
    type: custom
    entity: sensor.living_room_co2
    label: state        # none, state, name or text
    ranges:
      - {above: 800, color: "#f59e0b"}
      - {above: 1200, color: "#ef4444"}
  corner_tr:
    type: custom
    entity: switch.living_room_fan
    tap_action: toggle   # more-info (default), toggle or none
    hold_action: more-info
```

| Slot option | Meaning |
| --- | --- |
| `entity` | Required for `custom` |
| `label`, `label_text` | Text below the icon: none, state (default), name or your own text |
| `icon`, `icon_off` | Active and inactive icon; without `icon` Home Assistant's state icon is used |
| `tap_action`, `hold_action` | `more-info` (tap default), `toggle` or `none` (long-press default) |
| `state_colors` | Color per state, for example `{ "on": "#f59e0b" }` |
| `ranges`, `color` | For numeric values: `[{ above, color }]` and the color below the first limit. Also for `power` (in watts) |
| `unit` | Only `power`: `auto` (default), `W` or `kW` |
| `on_is_active` | Only `media`: default `true`, the state `on` counts as active |

## Colors

Colors are always hex values (quote them in YAML). The editor shows default colors; only deviations are saved. In the `theme` design the default colors follow the dashboard theme.

| Key | Content |
| --- | --- |
| `colors.ring` | Thermostat ring: `heating`, `ready`, `off`, `offline`, `marker` |
| `colors.risk` | Window symbols: `cold`, `heat`, `low` |
| `colors.door` | Garage ring: `closed`, `open`, `warn`, `alert`, `moving`, `offline` |
| `colors.vent` | `states` per recommendation, or `ranges` for numbers, with `base` as color below the first limit |
| `colors.battery` | `ranges` `[{ below, color }]` and `base` (default: below 15 % red, below 30 % orange); also for the `battery` group |
| `colors.temperature`, `colors.humidity` | `ranges` `[{ above, color }]` and `base`; the editor offers a preset |

A value gets the color of the highest limit it reaches (inclusive); batteries use the lowest matching limit.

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

`icons` replaces the default icons; leave a key out for the default. The icon of the `battery` group follows the lowest level and the buttons `temp_down` and `temp_up` have fixed symbols; both cannot be changed.

| Key | Default |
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

## Appearance

| `appearance` key | Meaning / default |
| --- | --- |
| `design` | `dark` (default, own design) or `theme` (colors, radius and border of the dashboard) |
| `accent` | Accent color; default teal, in the theme design the primary color |
| `icon_size`, `text_size` | Icons 20–52 px (default 34), texts below 8–18 px (default 11) |
| `radius` | 0–50 px; default 24 (dark) or the theme radius |
| `border_width`, `border_color` | 0–8 px (default 1), `0` hides the border |
| `background`, `opacity`, `blur` | Background color, opacity 0–100 % and blur 0–40 px behind the card (glass effect, needs opacity below 100) |
| `shadow` | `false` removes shadow and glow |
| `temp_buttons` | Master switch for the plus/minus buttons, see [Thermostat mode](#thermostat-mode) |

The popup stays opaque; its background follows `background`.

## Editor

Valid changes update the preview immediately; save permanently with **Save** in the Home Assistant dialog. Sections in order: mode, area and **Room display**, thermostats or door with **Warning levels**, colors per state or per ring, batteries, temperature and humidity, ventilation, **Windows and doors**, **Shading and sensors**, **Schedule and setpoints**, **Labels (optional)**, the icon layout with its fourteen positions and **Appearance** with **Card style**. Color areas appear only where they apply and show the default as placeholder. **Reset** buttons remove your deviations of one area.

An old configuration with flat keys (for example `climate` or `card_radius`) shows an error naming the key and its new name in the card. The editor opens it anyway and writes the new structure as soon as you change something. As soon as you change a position, the editor writes the complete layout into the configuration.

## Keyboard

Tab reaches every icon and every row or switch of an open popup. Enter or Space taps, Shift + Enter or Shift + Space is the long press. Escape closes a popup; focus returns to the icon you came from and stays on its element while values update. The popup is announced as a dialog and switches state their status.

## Full example

```yaml
type: custom:shfd-room-tile-card
thermostats: [climate.living_room]
room: {area: living_room, name: Living room}
temperature: sensor.living_room_temperature
humidity: sensor.living_room_humidity
vent: sensor.freshairiq_living_room_action
windows: [binary_sensor.living_room_window, binary_sensor.terrace_door]
covers: [cover.living_room_blind]
motion: [binary_sensor.living_room_motion]
schedule: schedule.heating
schedule_enabled: automation.heating_schedule
comfort: input_number.comfort_temperature
eco: input_number.eco_temperature
outdoor: {temperature: sensor.outdoor_temperature}
warn_after: {window: 10}
alert_after: {window: 20}
colors:
  ring: {heating: "#f97316"}
appearance: {design: theme, radius: 20}
```

### Example with groups

```yaml
type: custom:shfd-room-tile-card
thermostats: [climate.living_room]
room: {area: living_room}
scene_labels: [evening]        # label IDs; empty = all scenes of the room
slots:
  upper_left: {type: light}
  upper_right: {type: scene}
  corner_tr: {type: power, unit: auto}
  corner_bl: {type: battery}
  corner_br: {type: media, on_is_active: false}
  lower_left: {type: safety}
  middle_left: {type: switch}   # replaces the minus button
```

## Troubleshooting

- **Error message about keys**: use the names from this guide; the message names the old key and its replacement.
- **Card is missing or the editor does not open**: check the collection resource and its JavaScript Module type, then reload the complete browser page. Do not register `room-tile-card.js` separately.
- **No lights, switches, scenes or sensors in a popup**: the entities need the area (`room.area`), on the entity or on its device; with labels they also need the label.
- **No scene appears**: scenes need an entry in the entity registry (UI scenes or YAML scenes with an `id`) and an area.
- **Total of power looks too high**: sensors that measure the same load are counted twice; label only one of them and use `power_labels`.
- **Media player shown twice**: group and single players both appear; use `media_labels`.
- **Plus/minus buttons missing**: check `appearance.temp_buttons` (`false` hides them everywhere) and that the positions `middle_left` and `middle_right` are not assigned to another function.
- **No battery shown**: assign a sensor under `batteries` if it is not on the same device as the thermostat.
- **Wrong version after an update**: replace all files of one release, change the resource's version parameter and reload the page completely.

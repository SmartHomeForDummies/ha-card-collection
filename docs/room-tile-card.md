# SHFD Room Tile Card

[English](room-tile-card.md) · [Deutsch](de/room-tile-card.md)

Room tile with a thermostat or a garage door in the center, ten freely assignable icons around it, warnings for open windows, doors and shading, and an integrated visual editor. The card draws everything itself; it needs no Mushroom, UIX or button-card.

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

With an area, the editor fills empty fields (windows and doors, blinds, sensors) from that room. Existing values are kept. Home Assistant needs no helper entities; schedule, setpoints and lights use the labels described under [Labels](#labels).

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
temp_buttons: true
```

| Option | Meaning |
| --- | --- |
| `thermostats` | One or more `climate` entities, all equal. Tapping the target temperature opens the overview with average, target and batteries |
| `temperature`, `humidity` | Optional sensors. Without `temperature` the thermostat is used; with several thermostats the sensor serves as room temperature |
| `batteries` | `{ <climate entity>: <battery sensor> }`. Without an entry the card looks for a battery sensor (device class `battery`) on the same device. Batteries below 30 % turn orange, below 15 % red (changeable under [Colors](#colors)) |
| `comfort`, `eco` | `input_number` entities with the heating label. Tap sets the temperature on all thermostats, long press opens the value |
| `schedule`, `schedule_enabled` | Schedule for the display (on = eco next, off = comfort next) and the automation behind it; long press on the schedule icon toggles the automation |
| `appearance.temp_buttons` | Plus/minus buttons for the target temperature, default `true` |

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
| `light_labels`, `heat_label` | See [Labels](#labels) |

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
| `heat_label` | German: `Heizung`; English: `Heating` |

Lights of the area are grouped by `light_labels` in the light popup; without labels they appear as one list. The heating label narrows the suggestions for schedule, automation and setpoints in the editor. Your own labels work the same way.

## Icon layout

`slots` assigns a function to each of ten positions: `corner_tl`, `top`, `upper_left`, `upper_right`, `lower_left`, `lower_center`, `lower_right`, `corner_tr`, `corner_bl`, `corner_br`.

| `type` | Function |
| --- | --- |
| `none` | Empty |
| `room` | Room icon and name |
| `window`, `light`, `cover`, `presence` | Built-in functions with state colors and overview or controls on tap |
| `mode`, `schedule` | Heating mode and schedule (thermostat mode only) |
| `custom` | Any entity |

Without `slots` the thermostat mode uses: `corner_tl` room, `top` window, `upper_left` light, `upper_right` cover, `lower_left` presence, `lower_center` mode, `lower_right` schedule. Garage mode uses `corner_tl`, `top`, `upper_left` and `lower_left`. In your own `slots` the top left corner stays *room* unless you assign it.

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
| `ranges`, `color` | For numeric values: `[{ above, color }]` and the color below the first limit |

## Colors

Colors are always hex values (quote them in YAML). The editor shows default colors; only deviations are saved. In the `theme` design the default colors follow the dashboard theme.

| Key | Content |
| --- | --- |
| `colors.ring` | Thermostat ring: `heating`, `ready`, `off`, `offline`, `marker` |
| `colors.risk` | Window symbols: `cold`, `heat`, `low` |
| `colors.door` | Garage ring: `closed`, `open`, `warn`, `alert`, `moving`, `offline` |
| `colors.vent` | `states` per recommendation, or `ranges` for numbers, with `base` as color below the first limit |
| `colors.battery` | `ranges` `[{ below, color }]` and `base` (default: below 15 % red, below 30 % orange) |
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

`icons` replaces the default icons; leave a key out for the default.

| Key | Default |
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
| `temp_buttons` | Plus/minus buttons, see [Thermostat mode](#thermostat-mode) |

The popup stays opaque; its background follows `background`.

## Editor

Valid changes update the preview immediately; save permanently with **Save** in the Home Assistant dialog. Sections in order: mode, area and **Room display**, thermostats or door with **Warning levels**, colors per state or per ring, batteries, temperature and humidity, ventilation, **Windows and doors**, **Shading and sensors**, **Schedule and setpoints**, **Labels (optional)**, the icon layout and **Appearance** with **Card style**. Color areas appear only where they apply and show the default as placeholder. **Reset** buttons remove your deviations of one area.

An old configuration with flat keys (for example `climate` or `card_radius`) shows an error naming the key and its new name in the card. The editor opens it anyway and writes the new structure as soon as you change something.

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

## Troubleshooting

- **Error message about keys**: use the names from this guide; the message names the old key and its replacement.
- **Card is missing or the editor does not open**: check the collection resource and its JavaScript Module type, then reload the complete browser page. Do not register `room-tile-card.js` separately.
- **No lights in the popup**: the lights need the area (`room.area`); with `light_labels` they also need the label.
- **No battery shown**: assign a sensor under `batteries` if it is not on the same device as the thermostat.
- **Wrong version after an update**: replace all files of one release, change the resource's version parameter and reload the page completely.

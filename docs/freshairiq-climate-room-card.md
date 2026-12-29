# SHFD FreshAirIQ Room Card

[English](freshairiq-climate-room-card.md) · [Deutsch](de/freshairiq-climate-room-card.md)

Version 0.11.0

Room climate, ventilation recommendations, mold risk and configurable outdoor values with an integrated visual editor.

![FreshAirIQ Climate Card](images/climate-card.png)

The image shows the colors used before version 0.10. Layout and content are the same; measurement colors now depend on the selected [design](#design).

## Getting started and requirements

Automatic data extraction uses the [FreshAirIQ integration](https://github.com/rupascha/freshairiq) and the `freshairiq_room_payload` attribute of its action sensor. Individual readings can be replaced with dedicated sensors. The card renders its own tiles; for the collection including the regular Room Card, also see its [installation instructions](room-card.md#installation-and-getting-started).

Load the collection entry point as a JavaScript Module: `/hacsfiles/ha-card-collection/ha-card-collection.js`, or manually `/local/ha-card-collection/ha-card-collection.js`. Register no extra editor or appearance file and do not load a second copy of the card next to the collection. Select **SHFD FreshAirIQ Room Card** in the card picker or use:

```yaml
type: custom:shfd-freshairiq-room-card
title: Room climate
rooms:
  - recommendation_entity: sensor.freshairiq_living_room_action
```

Indoor rows show recommendation, absolute humidity, temperature and mold risk. Replace the sample ID with your action sensor.

### Language

The card and its editor are bilingual: **German** when Home Assistant's language starts with `de`, **English** for every other language. YAML keys are identical in both languages. Texts that come from FreshAirIQ itself (for example the reason of a recommendation or room names in the payload) are shown as delivered. This guide quotes the English editor labels; the German labels are listed in the [German guide](de/freshairiq-climate-room-card.md).

## Editor structure and live preview

The editor has four collapsible top-level sections with icons, laid out like the House Status Card editor. **Indoor** and **Outdoor** have the same structure:

| Position | Indoor | Outdoor |
| --- | --- | --- |
| 1 | Rooms (action sensor, name/icon, sensors, deviations per room) | Name and icon |
| 2 | Headings | Headings |
| 3 | Measurements (labels and colors per value) | Measurements (one group per column) |
| 4 | Details (expandable room details) | Weather |
| 5 | Tiles | Tiles |

The other two sections are **Card title** (title, font size, color) and **Appearance** (design, spacing, dividers, card surface, border, shadow and card background by recommendation). Collapsed headings show summaries such as the room count or "customized".

Valid changes update the preview immediately. Numbers and colors apply while you type; text fields, entity IDs and range limits apply when you leave the field; switches and lists apply at once. The card is only saved permanently with **Save** in the Home Assistant dialog. Invalid or incomplete input shows a hint at the field and does not replace the last valid value. Opening the editor never writes defaults into your configuration. When you change something, the editor only stores deviations: a value that equals the default is removed from the YAML. Room-level exceptions are always kept.

Fields that do not apply are hidden, for example the detail options while details are switched off. Stored values are kept. Color fields show the color that actually applies in the selected design.

### Reset buttons

Small buttons next to a field follow one rule:

- **Reset** restores the automatic, design or default value of that field (for example the default tile font size, or the default color of a state).
- **Clear** removes a value that has no default: sensors, the card title and the color of a color range (empty color = neutral tile).

Group buttons are named after their scope: **Reset colors**, **Reset spacing**, **Reset tiles**, **Reset labels**, **Reset columns**, **Reset deviations** (one room's display exceptions only), **Reset design** (back to "Theme") and **Reset all appearance** (`appearance` and `design`). **Reset card** asks first and then removes all settings of this card, including rooms and sensors. Adding uses a leading "+" (**+ Add room**, **+ Add column**, **+ Add range**); removing says **Remove room**, **Remove column**, **Remove outdoor area**.

## Rooms and card options

| Option | Meaning / default |
| --- | --- |
| `title` | Optional heading; omit it or use `title: ""` to remove the title row including its padding |
| `title_font_size` | Default 20 px, whole numbers 10–72 |
| `title_color` | Optional CSS color, otherwise the text color of the design |
| `design` | Color scheme: `theme` (default), `dark`, `light` or `glass`, see [Design](#design) |
| `rooms` | Indoor rooms; assign the action sensor under `recommendation_entity` |
| `indoor`, `outdoor`, `appearance` | Settings of the indoor side, the outdoor side and the card surface (sections below) |

Room options: `recommendation_entity`, optional `name`, `icon`, and your own sensors `temperature_entity`, `absolute_humidity_entity`, `mould_entity`, `humidity_entity`. Name, icon and values come from the payload unless you replace them. A room can also override `show_room_heading`, `show_details`, `details_label_mode`, `hide_missing_details` and `detail_fields`. Additional measurement points under `children` remain available through YAML; without their own overrides they use the indoor defaults, not the overrides of their parent room.

Editor path: **Indoor → Rooms → Room n**: action sensor (suggestions: FreshAirIQ action sensors with room name only, already used ones hidden), **Name and icon**, **Replace measurement sensors** and **Deviate from defaults**.

## Headings, details and labels

Keys under `indoor` apply to all indoor rooms unless a room overrides them; `outdoor` has its own `show_room_heading` and `show_header`.

| Option | Behavior |
| --- | --- |
| `show_room_heading` | Room heading with icon and name, default `true` |
| `show_header` | Column captions, default `true`; independent of the heading |
| `show_details` | Expandable room details, default `true` |
| `hide_missing_details` | `true` (default) hides missing values, `false` shows placeholders |
| `detail_fields` | Field list; a room-level list replaces the global one completely, `[]` means no fields |
| `details_label_mode` | Disclosure text, see below |
| `column_labels` | Custom captions for `recommendation`, `absolute_humidity`, `temperature`, `mould` |

| `details_label_mode` | Disclosure text when details exist |
| --- | --- |
| `auto` (default) | `Details` with a visible room heading, otherwise the room name |
| `room_name` | Room name |
| `details` | `Details` |
| `auto_hide_empty` | Like `auto`; additionally no fallback name row if no details can be shown and the heading is hidden |

Details are grouped (room climate, ventilation & forecast, window & ventilation event, moisture sources, data quality & learning); headings appear from two visible groups. Clicking a value opens its history. The entity comes from the payload (`<field>_entity_id`), a room's own sensor, from FreshAirIQ 1.1.1 on the sensors configured there (temperature, relative humidity, CO₂, VOC, particulate matter; only with exactly one sensor per measurement) or the action sensor's device; window contacts show their state on the right. The opening state is not clickable.

Default detail fields: `reason`, `humidity`, `delta_g_m3`, `surface_rh`, `opening_state`, `measurement_frame_reason`. Zero values stay visible; session fields need an active ventilation; CO₂, VOC and particulate matter need an available measurement.

These fields are off at first and need the matching data in the payload:

| Field | Shows | Visible |
| --- | --- | --- |
| `goal_state` | Ventilation goals: current value, target and status for humidity, CO₂ and temperature | with at least one active goal |
| `forecast_optimal_close_in_min` | Expected ventilation time | before ventilating, if ventilation makes sense |
| `post_close_stabilization` | Result of the last ventilation: moisture removed until closing and how much of it is still removed shortly after | a few minutes after closing |
| `ventilation_blocked` | Ventilation restricted by pollen or outdoor particulate matter | only when the limit is exceeded |
| `voc`, `pm25` | VOC and particulate matter in the room | with an available measurement |

```yaml
indoor:
  show_header: true
  show_details: true
  hide_missing_details: true
  detail_fields: [reason, humidity, delta_g_m3]
  column_labels:
    recommendation: Ventilation
    temperature: Room temperature
rooms:
  - recommendation_entity: sensor.freshairiq_living_room_action
    name: Living room
  - recommendation_entity: sensor.freshairiq_bathroom_action
    name: Bathroom
    detail_fields: [reason, humidity, surface_rh, moisture_source_message]
  - recommendation_entity: sensor.freshairiq_basement_action
    show_details: false
```

Editor paths: **Indoor → Headings**, **Indoor → Details**, **Indoor → Measurements → [value] → Column label**. The room-level exceptions are under **Indoor → Rooms → Room n → Deviate from defaults**; **Reset deviations** removes only those five overrides.

## Outdoor values: columns

The outdoor row consists of up to **six columns**. Each column has a measurement, a sensor and an optional caption:

```yaml
outdoor:
  name: Outdoors
  columns:
    - type: temperature
      entity: sensor.outdoor_temperature
      colors: {enabled: true}
    - type: humidity
      entity: sensor.outdoor_humidity
    - type: absolute_humidity
      entity: sensor.outdoor_absolute_humidity
    - type: dew_point
      entity: sensor.outdoor_dew_point
      label: Dew point
    - type: custom
      entity: sensor.outdoor_illuminance
      label: Light
      unit: lx
      decimals: 0
```

| Column option | Meaning |
| --- | --- |
| `type` | `humidity`, `absolute_humidity`, `temperature`, `dew_point` or `custom` |
| `entity` | Sensor of the column; without it the tile shows `–` |
| `label` | Caption; default depends on the measurement |
| `unit` | Overrides the unit of the sensor |
| `decimals` | 0–4, default 1 |
| `colors` | `enabled` and `ranges`, see [Colors](#colors) |

The measurement defines the default caption, unit and color limits. `custom` accepts numeric values only (no texts such as "sunny") and has no default color limits. Without `columns` the four standard columns are shown (relative humidity, absolute humidity, temperature, dew point). The dew point is not calculated.

**Sensor suggestions** are filtered by measurement: humidity → device class humidity, absolute humidity → unit g/m³, temperature and dew point → device class temperature, `custom` → all sensors. The hint below the field shows how many sensors match; **Suggest all sensors (filter off)** disables the filter, and you can always type any entity ID. If the sensor looks like a different measurement, **Use measurement** applies the matching one. Suggestions load when you click into a field, which keeps the editor fast on large installations.

Editor path: **Outdoor → Measurements → [column]**; **+ Add column**, **Move up/down**, **Remove column** and **Reset columns** manage the list. The outdoor section can be removed with **Remove outdoor area**.

### Weather

```yaml
outdoor:
  weather_entity: weather.home
  show_weather: true
  show_forecast: true
  forecast_type: daily   # daily, hourly, twice_daily
```

A weather entity is required for the expandable weather card; the forecast type must be supported by the integration. Path: **Outdoor → Weather**. Weather details are independent of the indoor `show_details`.

## Colors

Colors mark values and states; they never change FreshAirIQ calculations. The default colors come from the selected [design](#design); your own colors apply unchanged in every design.

| Color | Recommendation | Mold risk |
| --- | --- | --- |
| Green | OK | Low |
| Yellow | Wait | Slightly elevated |
| Orange | Close | Elevated |
| Red | Do not ventilate, check sensor | High |
| Dark red | – | Very high |
| Blue | Ventilate, keep ventilating, ventilate indirectly, open fully | – |
| Cyan | Ventilate for cooling | – |
| Gray | Monitor only | – |

Default limits of the color ranges (value from):

| Measurement | Blue | Cyan | Green | Yellow | Orange | Red |
| --- | --- | --- | --- | --- | --- | --- |
| Indoor temperature (°C) | below | – | 18 | 24 | 26 | 28 |
| Outdoor temperature (°C) | below | 0 | 10 | 20 | 28 | – |
| Absolute humidity (g/m³) | below | – | 7 | 10 | 12 | 14 |
| Relative humidity (%) | below | – | 40 | 70 | 85 | – |
| Dew point (°C) | below | 0 | 10 | 16 | 20 | – |

- **Recommendation** and **mold risk** use state colors: `indoor.colors.recommendation.states` and `indoor.colors.mould.states` (key = state, value = color; empty = neutral tile).
- **Temperature** and **absolute humidity** (indoor) and every **outdoor column** use color ranges.
- Indoor colors are on by default; outdoor column colors need `colors.enabled: true`. Switching off keeps the rules.

Ranges have exactly one base range (`above: null`) and unique numeric lower limits. A value gets the color of the highest limit it reaches (inclusive). An empty color means a neutral tile, not the default color. Limits are visual aids, not a health or mold assessment. Quote hex colors in YAML.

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

Editor paths: **Indoor → Measurements → [value] → Colors** and **Outdoor → Measurements → [column] → Colors**.

## Tiles

Tile settings exist separately for `indoor.tile` and `outdoor.tile` (editor: **Indoor/Outdoor → Tiles**), plus `item_gap` on each side:

| Option | Meaning | Values |
| --- | --- | --- |
| `font_size` | Tile text size | 8–48 px |
| `padding_vertical` | Padding at the top and at the bottom | 0–40 px |
| `tint_strength` | Background tint of tiles without a value color | 0–100 %, default 12; 0 is transparent |
| `tint_color` | Color of that tint | any CSS color; default is the accent color of the design (with `theme`, the primary color of your theme) |
| `item_gap` (on `indoor`/`outdoor`) | Gap between tiles | 0–100 px |

```yaml
outdoor:
  tile:
    font_size: 13
    padding_vertical: 6
    tint_color: "#2E7D32"
    tint_strength: 15
```

There is no fixed tile height: it is the text height plus twice the vertical padding, and all tiles of one row share the height of the tallest tile. Defaults are responsive (font 14 px / padding 9 px, narrow views up to 380 CSS px: 12 px / 8 px); explicit values apply unchanged at every width. Keep very small fonts readable and tappable. With a high tint strength, check the readability of the text.

## Appearance

### Design

`design` is a top-level key of the card and sets the color scheme:

| Value | Effect |
| --- | --- |
| `theme` (default) | Colors, font, border, shadow and corner radius of your Home Assistant theme |
| `dark` | Fixed dark surface with light pastel colors |
| `light` | Fixed light surface with dark text |
| `glass` | Dark, semi-transparent surface with blur |

```yaml
type: custom:shfd-freshairiq-room-card
design: glass
rooms:
  - recommendation_entity: sensor.freshairiq_living_room_action
```

Without the key, or with an unknown value, `theme` applies; the editor does not store the default. In the `theme` design the measurement colors follow your theme as well: green `--success-color`, yellow `--warning-color`, red `--error-color`, blue `--info-color`; orange is a mix of the warning and error colors. The three fixed designs use pastel tones. These colors can appear in YAML as `var(--hrc-v-green)` and similar, so they adapt when you switch the design.

Path: **Appearance → Design → Color scheme**. Settings under `appearance` take precedence over the design.

### Card surface, border and shadow

`appearance` only affects this card instance: `padding`, `section_spacing`, `dividers` (`enabled`, `width`, `color`), `background` (`mode`: `theme`, `transparent`, `custom`, plus `color`), `border` (`enabled`, `width`, `color`, `radius`) and `shadow` (`mode`, `value`). Spacing and radius allow 0–100 px, line widths 0–10 px; `0` is valid. A custom background or shadow requires its color or value. With `background.mode: theme` the background of the selected design applies; the editor does not store this value. A stored color without `mode: custom` is kept but not applied. Without your own radius the design's radius applies: with `theme` the theme radius (fallback 12 px), otherwise 24 px.

| `shadow.mode` | CSS value |
| --- | --- |
| `default` | Shadow of the design |
| `none` | No shadow |
| `subtle` | `0 1px 3px rgba(0, 0, 0, 0.18)` |
| `soft` | `0 4px 12px rgba(0, 0, 0, 0.22)` |
| `strong` | `0 8px 24px rgba(0, 0, 0, 0.30)` |
| `floating` | `0 12px 32px rgba(0, 0, 0, 0.35)` |
| `custom` | A valid CSS value under `shadow.value` |

### Background by recommendation

Colors the card or a single room according to the recommendation so that a room that needs action stands out while scrolling. Off by default.

```yaml
appearance:
  action_background:
    enabled: true
    scope: card         # card (default) or room
    colors:             # optional, only differences from the defaults
      ventilate: "#FF9999"
      close: "#FFCC80"
      wait: "#FFF3C4"
```

Defaults: `ventilate` uses the red and `close` the orange of the design; every other recommendation keeps the normal background. An empty value (`""`) switches a default off. `scope: card` colors the whole card; with several rooms the most important recommendation wins (ventilate, open fully, ventilate indirectly, ventilate for cooling, close, keep ventilating, do not ventilate, check sensor, monitor only, wait, OK). Text color, secondary text and dividers adapt automatically. `scope: room` colors only the background of the respective room. Path: **Appearance → Background by recommendation** (option **Area to color**). It takes precedence over the configured card background while it applies.

### Running ventilation

During ventilation (`active`) the recommendation tile pulses, a bar shows progress towards the recommended duration, and the time left appears in the room line. The time left comes directly from FreshAirIQ (payload field `time_state`); once the plan is over, the elapsed time is shown. Older FreshAirIQ versions without this field: recommended duration minus elapsed time. Switch off with `appearance.ventilation_indicator: false` (editor: **Appearance → Show ventilation in progress**). The pulse is skipped when reduced motion is set in the system.

## Full example

```yaml
type: custom:shfd-freshairiq-room-card
title: Room climate
rooms:
  - recommendation_entity: sensor.freshairiq_living_room_action
    name: Living room
  - recommendation_entity: sensor.freshairiq_bathroom_action
    name: Bathroom
    show_details: false
indoor:
  show_header: false
  detail_fields: [reason, humidity]
  tile: {font_size: 13, padding_vertical: 6}
outdoor:
  show_room_heading: false
  columns:
    - {type: temperature, entity: sensor.outdoor_temperature, colors: {enabled: true}}
    - {type: humidity, entity: sensor.outdoor_humidity}
    - {type: dew_point, entity: sensor.outdoor_dew_point}
  weather_entity: weather.home
  tile: {tint_color: "#2E7D32"}
appearance:
  shadow: {mode: soft}
  action_background: {enabled: true}
```

## Upgrading from 0.9.0

The card type and all YAML keys stay the same, and your dashboard keeps working without changes. Only `design` is new. The look does change, though:

| Area | Up to 0.9.0 | Now, without your own settings |
| --- | --- | --- |
| Background, text | Home Assistant theme | still the Home Assistant theme |
| Measurement and state colors | fixed pastel tones | state colors of your theme, usually stronger |
| Background by recommendation (if enabled) | `#ff9999` and `#ffcc80` | red and orange of your theme |
| Corner radius if the theme sets none | 16 px | 12 px |

Your own colors in the configuration stay unchanged. To get the former pastel tones back:

- **With a fixed dark card:** `design: dark` (only the “Very high” mold risk is darker there than before). The background is then fixed dark as well and no longer follows the theme.
- **With your theme's background:** enter the colors under **Indoor/Outdoor → Measurements → Colors**. The former values: green `#A5D6A7`, yellow `#FFE082`, orange `#FFB74D`, red `#EF9A9A`, blue `#90CAF9`, cyan `#80DEEA`, gray `#B0BEC5`, dark red `#E57373`.

## Upgrading from 0.6.0

Version 0.7.0 groups the settings by side. **Old keys are no longer converted**: a card with one of them shows an error message naming the key. Please move your settings in the editor or in YAML:

| Up to 0.6.0 | Now |
| --- | --- |
| `show_header`, `show_room_heading`, `show_details`, `details_label_mode`, `hide_missing_details`, `detail_fields`, `column_labels` | the same keys under `indoor` |
| `neutral_tint_strength` | `indoor.tile.tint_strength` and `outdoor.tile.tint_strength` |
| `color_rules.recommendation` / `mould` `.states` | `indoor.colors.recommendation` / `mould` `.states` |
| `color_rules.temperature` / `absolute_humidity` (`enabled`, `ranges`) | `indoor.colors.temperature` / `absolute_humidity` |
| `color_rules.*` with `outdoor_enabled`, `outdoor_ranges` | `outdoor.columns[].colors.enabled` and `.ranges` |
| `outdoor.humidity_entity`, `absolute_humidity_entity`, `temperature_entity`, `dew_point_entity` | `outdoor.columns[].entity` |
| `outdoor.column_labels`, `outdoor.colors` | `outdoor.columns[].label` and `.colors` |
| `appearance.indoor_tile`, `appearance.outdoor_tile` | `indoor.tile`, `outdoor.tile` |
| `appearance.indoor_item_gap`, `outdoor_item_gap`, `item_gap` | `indoor.item_gap`, `outdoor.item_gap` |
| `thresholds` | removed (error message) |
| `min_height` | removed (silently ignored) |

Individual colors from the removed keys can only be taken over manually. The editor then writes the new format as soon as you change something.

## Interaction and troubleshooting

- **Preview versus saving**: valid changes update the preview; save with **Save** in the Home Assistant dialog.
- **A field does not change the preview**: check the inline hint; invalid text is not applied and the last valid value stays active.
- **Wrong version after an update**: replace the file that the resource actually loads, change the resource's version parameter and reload the page completely. Load only `ha-card-collection.js`, never a second card copy.
- **Error message about an obsolete option**: see [Upgrading from 0.6.0](#upgrading-from-060).
- **Missing values**: check the action sensor and its payload and any dedicated sensors. Missing weather: check entity, integration and forecast type.
- **Clicking a value** opens the more-info dialog of its source: your own sensor if you assigned one, otherwise the matching sensor from FreshAirIQ. Without a clear match, tiles open the action sensor and detail values are not clickable.
- **Unequal heights across rooms** are expected with content-based height; tiles in one row stay equally tall.
- **Names stay visible**: check `show_room_heading` and `details_label_mode` (indoor) or `outdoor.show_room_heading` (outdoor).

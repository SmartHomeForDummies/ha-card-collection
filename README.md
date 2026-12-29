# SHFD Custom Cards

A collection of custom Home Assistant dashboard cards by
SmartHome for Dummies (SHFD).

The cards are installed as a dashboard package.

## Version 0.15.0

Version 0.15.0 updates the FreshAirIQ Room Card to 0.11.0 with four designs, a clearer editor and new detail fields, the House Status Card to 1.1.0 with a see-through `glass` design, and the Room Tile Card to 0.13.1. Without your own colors, the FreshAirIQ Room Card now uses the colors of your Home Assistant theme and looks different after the update. See the [bilingual release notes](docs/releases/v0.15.0.md).
The release-tag links below resolve once `v0.15.0` is published.

## Available cards

| Card | Documentation |
| --- | --- |
| Room Card | [English](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/room-card.md) · [Deutsch](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/de/room-card.md) |
| FreshAirIQ Room Card | [English](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/freshairiq-climate-room-card.md) · [Deutsch](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/de/freshairiq-climate-room-card.md) |
| Room Tile Card | [English](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/room-tile-card.md) · [Deutsch](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/de/room-tile-card.md) |
| Markdown Table Card | [English](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/markdown-table-card.md) · [Deutsch](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/de/markdown-table-card.md) |
| House Status Card | [English](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/house-status-card.md) · [Deutsch](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/de/house-status-card.md) |

## Preview

### Room Card

![Room Card with status indicators and room controls](https://raw.githubusercontent.com/SmartHomeForDummies/ha-card-collection/9799b54a8365fc3421ed2fceb5171ca471a32733/docs/images/room-card.png)

### FreshAirIQ Room Card

![FreshAirIQ Room Card with room climate, recommendation and outdoor values](https://raw.githubusercontent.com/SmartHomeForDummies/ha-card-collection/9799b54a8365fc3421ed2fceb5171ca471a32733/docs/images/climate-card.png)

### Room Tile Card

![Room Tile Card with thermostat ring, icons and warnings](https://raw.githubusercontent.com/SmartHomeForDummies/ha-card-collection/v0.9.0/docs/images/room-tile-card.png)

The preview shows the thermostat mode; garage and sensor modes are also available.

### Markdown Table Card

![SHFD Markdown Table Card preview](https://raw.githubusercontent.com/SmartHomeForDummies/ha-card-collection/9799b54a8365fc3421ed2fceb5171ca471a32733/docs/images/markdown-table-card.png)

### House Status Card

![SHFD House Status Card with energy flow, sun arc and tiles](https://raw.githubusercontent.com/SmartHomeForDummies/ha-card-collection/v0.15.0/docs/images/house-status-card.png)

## Requirements

The Room Card requires the following frontend dependencies:

- Mushroom
- UIX

The FreshAirIQ Room Card also requires the
[FreshAirIQ integration](https://github.com/rupascha/freshairiq).
It reads room data from the FreshAirIQ action sensor.

These requirements are card-specific. The Room Tile Card, the Markdown
Table Card and the House Status Card use native Home Assistant frontend
components; they do not require Mushroom, UIX, button-card or the FreshAirIQ
integration.

## Installation with HACS

1. Open HACS in Home Assistant.
2. Open the menu and select **Custom repositories**.
3. Add this repository:

   ```text
   https://github.com/SmartHomeForDummies/ha-card-collection
   ```

4. Select **Dashboard** as the repository type.
5. Add the repository and download **SHFD Custom Cards**.

### Dashboard resource

After downloading, check whether the following resource is
registered under **Settings → Dashboards → Resources**:

```text
/hacsfiles/ha-card-collection/ha-card-collection.js
```

The resource type must be **JavaScript Module**.

If the resource is missing, add it manually.
Do not add a duplicate if it is already registered.
Keep any `?hacstag=...` parameter added by HACS.

Only the collection entry point needs to be registered.
Do not add `raumkarte.js`,
`freshairiq-climate-room-card.js`, `room-tile-card.js`,
`shfd-markdown-table-card.js`, `house-status-card.js` or the picker modules
as separate dashboard resources.

Reload the browser page after installation.

## Manual installation

1. Create this directory in your Home Assistant configuration:

   ```text
   www/ha-card-collection/
   ```

2. Copy all JavaScript files from this repository's `dist/`
   directory into it. Keep the files together without renaming them.

3. Add the following dashboard resource, replacing `RELEASE` with
   the installed release tag:

   ```text
   /local/ha-card-collection/ha-card-collection.js?v=RELEASE
   ```

4. Select **JavaScript Module** as the resource type.
5. Reload the browser page.

## Add a Room Card

Select **SHFD Raumkarte** in the card picker, or add a manual card:

```yaml
type: custom:shfd-room-card
raum: Living Room
```

Use the visual editor to configure the card's sections,
entities, layout and title colors. Empty sections are hidden.

See the [English documentation](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/room-card.md)
or the [German documentation](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/de/room-card.md) for entry options
and YAML examples. Configuration keys and editor labels use German names.

## Add a FreshAirIQ Room Card

Select **SHFD FreshAirIQ Raumkarte** in the card picker, or add a
manual card:

```yaml
type: custom:shfd-freshairiq-room-card
rooms:
  - recommendation_entity: sensor.freshairiq_wohnzimmer_aktion
```

The FreshAirIQ integration is required. Replace the action sensor
with the FreshAirIQ action sensor for your room.

See the [English documentation](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/freshairiq-climate-room-card.md)
or the [German documentation](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/de/freshairiq-climate-room-card.md)
for room options, outdoor values, weather integration and color settings.

## Add a Room Tile Card

Select **SHFD Room Tile Card** (German: **SHFD Raumkachel**) in the card
picker, or add a manual card:

```yaml
type: custom:shfd-room-tile-card
thermostats:
  - climate.living_room
room:
  area: living_room
```

Choosing an area lets the visual editor fill windows, doors, blinds and
sensors from that room. The card supports three center modes:

| Mode | Center |
| --- | --- |
| `thermostat` (default) | Current and target temperature, with shared controls for multiple thermostats |
| `garage` | Door status and controls; use `door: cover.garage` |
| `sensor` | Temperature, humidity, CO₂, room power total or a custom sensor; no thermostat required |

Fourteen positions around the ring can show lights, switches, scenes, power,
batteries, media players, safety detectors, setpoints and your own entities.
Heating-only functions are hidden in garage and sensor modes. The card and
its editor follow the Home Assistant language (German or English).

### Sensor mode example

```yaml
type: custom:shfd-room-tile-card
mode: sensor
room:
  area: living_room
sensor:
  preset: temperature
  icon: true
temperature: sensor.living_room_temperature
humidity: sensor.living_room_humidity
```

Available presets are `temperature`, `humidity`, `co2`, `power` and `custom`.
Temperature and humidity use the top-level `temperature` and `humidity`
sensors. CO₂ and custom presets use `sensor.entity`. Power sums the room's
power sensors, filtered by area and labels, without needing a power slot.
`sensor.min` and `sensor.max` override the ring scale. Custom color ranges
are separate from the scale, except that automatic power colors start at
exactly 80% and 100% of `sensor.max` (default 3000 W).

### New in 0.10.0

- Global label exclusions and group-specific include/exclude filters,
  including windows/doors, covers and motion/presence. Exclusions win.
  Device labels count only when available in `hass.devices`; entity labels
  are the fallback. Area labels do not count.
- Saved mode-specific assignments survive mode switching. The editor offers
  an explicit action to remove unused settings. Room reassignment retains
  matching custom slots and explicitly selected entities without an area.
- Icon backgrounds, font selection, numeric weight, ring width, center
  scaling and an optional temperature/humidity row. Appearance reset keeps
  entity assignments, slots, custom icons and value colors.
- Celsius/Fahrenheit defaults, sensor conversion and unit-change refresh.
  Saved custom temperature thresholds are interpreted in the current system
  unit and must be adjusted manually when that unit changes.

Migration: remove the obsolete global `labels_include` from YAML; use the
appropriate group include fields instead. Existing explicit window, cover
and motion selections are not deleted merely by changing labels: use
room reassignment and inspect the preview.

See the [English documentation](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/room-tile-card.md)
or the [German documentation](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/de/room-tile-card.md)
for modes, warnings, label filters, groups, icon layout, colors, appearance
and keyboard operation. See also the [0.10.0 release notes](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.10.0/docs/releases/v0.10.0.md).

## Add a Markdown Table Card

Select **SHFD Markdown-Tabelle** in the card picker. Its compact preview
uses static example data, not live measurements. Replace the examples
with your entities, templates or text in the visual editor.

```yaml
type: custom:shfd-markdown-table-card
title: Room overview
row_header: Room
columns:
  - name: Temperature
rows:
  - name: Living Room
    cells:
      - type: entity
        entity: sensor.living_room_temperature
```

Replace the example entity ID. Valid editor changes update the preview
automatically; use Home Assistant's Save button to persist them.
There is no general Apply button for this card. Overwriting rules or
deleting rows/columns has its own confirmation.

See [English](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/markdown-table-card.md) or
[Deutsch](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/de/markdown-table-card.md) for layout, formatting, templates,
color/icon rules and rule transfer. Layout and rule formats are
card-specific: Room Card examples below do not apply to the table.

## Add a House Status Card

Select **SHFD House Status Card** (German: **SHFD Hausstatus**) in the card
picker, or add a manual card:

```yaml
type: custom:shfd-house-status-card
```

The card fills itself from areas, device classes and labels. It combines
weather, energy flow, alarm panel, appliances and up to 20 tiles for windows,
doors, shading, lights, safety and more, with expandable details and popups.
It is configured in the visual editor only.

See the [English documentation](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/house-status-card.md)
or the [German documentation](https://github.com/SmartHomeForDummies/ha-card-collection/blob/v0.15.0/docs/de/house-status-card.md)
for tiles, filters, energy flow, thresholds and appearance.

## Room Card layout

Open **Layout** below the room name and presence fields, above
**Titelfarben**. For each section, choose 1–6 columns, toggle
**Anzeigen**, or use **Nach oben** / **Nach unten** to change its position.

Click **Layout übernehmen**, then save the card. Apply layout changes
before editing other sections; unapplied changes can be lost.
The move buttons inside the entity sections only reorder entries
within that section.

Without a custom layout, sections use the following order and columns:

| Section key | Section | Columns |
| --- | --- | --- |
| `status_items` | Status | 3 |
| `wecker` | Alarms | 1 |
| `szenen` | Scenes | 3 |
| `lampen` | Lights | 2 |
| `schalter` | Switches | 3 |
| `rolllaeden` | Covers | 1 |
| `thermostate` | Climate | 2 |
| `mediaplayer` | Media players | 1 |

The header stays first. Hidden sections keep their entries, and
empty sections remain hidden. **Auf Standard zurücksetzen** in the
Layout section removes `layout` and restores these defaults.

Example YAML, added to your card configuration:

```yaml
layout:
  order:
    - lampen
    - status_items
    - szenen
  sections:
    lampen:
      columns: 1
    status_items:
      visible: false
```

Sections omitted from `order` are appended in default order.
Omitted settings use their defaults; sections are visible by default.

## Room Card status indicators

Each `status_items` entry needs an `entity`. Use one of these exact
`kind` values: `window`, `door`, `motion`, `smoke`, `lock`,
`temperature`, `humidity`, or `ventilation`.

```yaml
status_items:
  - entity: binary_sensor.living_room_window
    name: Window
    kind: window
```

Window and door contacts expect `on` for open. Motion and smoke
indicators use `on` for detection. Temperature and humidity show
the entity's unit. Ventilation states are `wait`, `ventilate`, `ok`,
`do_not_ventilate`, and `close`; other values use grey.

## Room Card title colors

Open **Titelfarben** to configure colors and rule priority.
A light must have both the room label and the rule's lighting label
assigned directly to its entity. Area assignments alone do not match.
The first rule with at least one matching light on wins;
otherwise the default color is used.

```yaml
title_color:
  room_label: Living Room
  default: "var(--primary-text-color)"
  rules:
    - label: Main Lighting
      color: "#FFD600"
```

For this example, assign both `Living Room` and `Main Lighting`
to the relevant light entities. If `room_label` is omitted, the value
of `raum` is used. Colors may be hex values, CSS names or simple
CSS variables; quote hex values in YAML.

Click **Farbregeln übernehmen**, then save the card. Use `rules: []`
to disable dynamic colors. When `title_color` is configured but
`default` is omitted, the theme text color is used.

Without `title_color`, the room label is the value of `raum`,
`Hauptbeleuchtung` has priority with yellow (`#FFD600`),
`Ambiente Beleuchtung` uses orange (`#FF9800`), and the fallback is
white (`#FFFFFF`). **Auf Standard zurücksetzen** in Titelfarben
restores this behavior.

## Updates

For HACS installations, download updates through HACS. The entry point
passes its `hacstag` value to the card and editor imports so they use
versioned URLs. No manual import-version changes are needed when
HACS changes this parameter.

For manual installations, replace all JavaScript files with files
from the same release and update `?v=RELEASE` on the dashboard resource.
This value is also passed to the card and editor imports.

Reload the complete browser page after updating, not just the editor.
If an old version remains visible, check for duplicate resources and
cached responses from your browser or reverse proxy/CDN.

## Troubleshooting

- **Card is missing:** Check the entry-point resource URL and its
  JavaScript Module type. Ensure all JavaScript files were installed.
- **Room Card has no styling or controls:** Ensure Mushroom and UIX are installed
  and loaded.
- **Room Card editor does not open:** Ensure `raumkarte.js` was installed and
  reload the complete browser page.
- **FreshAirIQ card has no room data:** Install and configure the
  [FreshAirIQ integration](https://github.com/rupascha/freshairiq),
  then select a FreshAirIQ action sensor as `recommendation_entity`.
- **Room Card layout changes do not appear:** Apply the layout, save the card,
  and reload the page. Check for old resource entries or cached imports.
- **Room Card layout error:** Use known section keys, no duplicates in `order`,
  integer columns from 1 to 6, and boolean `visible` values.
- **Room Tile Card shows a key error:** Use the grouped keys from its guide;
  the message names the old key and its new name. Remove obsolete global
  `labels_include` from existing configurations.
- **Room Tile sensor shows no value:** Select `temperature`/`humidity` for
  those presets, `sensor.entity` for CO₂/custom, or check the room and labels
  for the power preset.
- **Markdown Table preview shows examples:** This is intentional. Configure
  your own data sources; the examples are not connected to real sensors.
- **Markdown Table changes are missing:** Save valid changes and reload
  the complete page after resource updates. See its card-specific guide.
- **House Status Card shows no energy flow:** Switch on the energy flow in the
  **Energie** section and select an energy device or the sensors. Loss,
  average and self-consumption appear only above their limits; see the card
  guide.

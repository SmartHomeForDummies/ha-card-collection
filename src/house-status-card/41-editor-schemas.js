  // Je Gerät eine Gruppe mit den Rollen der Karte; angeboten werden nur passende Entitäten dieses Geräts (optional alle)
  _applianceSchema() {
    const h = this._hass;
    return arr(this._config?.appliance_devices).map((dev, i) => {
      const d = h.devices?.[dev], all = this._devEntities(dev), showAll = !!this._config?.appliance_map?.[dev]?._all;
      const opts = (role) => {
        const ids = showAll ? all : all.filter((id) => APP_PRED[role](h, id));
        return ids.length ? ids : ["_none_._none_"];
      };
      return { type: "expandable", name: "", title: ed(h, "e_appliance") + ": " + (d ? d.name_by_user || d.name || dev : "⚠ " + ed(h, "e_dev_missing_short")), schema: [
        { name: `ap_${i}_all`, selector: { boolean: {} } },
        ...APP_ROLES.map((role) => ({ name: `ap_${i}_${role}`, selector: { entity: { include_entities: opts(role) } } })),
        ...STATE_LISTS.map((k) => ({ name: `ap_${i}_st_${k}`, selector: { select: { multiple: true, custom_value: true, mode: "dropdown", options: this._stateOptions(dev, k) } } })),
        { name: `ap_${i}_icon`, selector: { icon: {} } },
      ] };
    });
  }

  // Reihenfolge der Bereiche; jeder Bereich kommt nur einmal vor, ein bereits belegter Bereich tauscht die Position
  _blockSchema() {
    const h = this._hass, options = SECTIONS.map((k) => ({ value: k, label: ed(h, "blk_" + k) }));
    return [...SECTIONS.map((_, i) => ({ name: `blk_${i + 1}`, selector: { select: { mode: "dropdown", options } } })), { name: "section_hidden", selector: { select: { multiple: true, mode: "list", options } } }];
  }

  _cols() { return Math.max(1, Math.min(6, Math.round(Number(this._config?.columns)) || 3)); }

  _layoutNow() {
    const out = layoutOf(this._config), n = Math.ceil(CATS.length / this._cols()) * this._cols();
    while (out.length < n) out.push("");
    return out;
  }

  // Jede Position bietet alle Kacheln an; eine bereits belegte Kachel tauscht den Platz (keine Doppelbelegung)
  _posSchema() {
    const h = this._hass, options = [{ value: "none", label: ed(h, "pos_none") }, ...CATS.map((c) => ({ value: c, label: tr(h, c) }))];
    return this._layoutNow().map((_, i) => ({ name: `pos_${i + 1}`, selector: { select: { mode: "dropdown", options } } }));
  }

  _schema() {
    const h = this._hass, opt = (k, list) => list.map((v) => ({ value: v, label: ed(h, k + v.replace(/ /g, "_")) }));
    const perCat = CATS.flatMap((cat) => [
      { name: cat + "_labels", selector: { label: { multiple: true } } },
      { name: cat + "_exclude_labels", selector: { label: { multiple: true } } },
      ...(cat === "doors" ? [{ name: "doors_quiet_labels", selector: { label: { multiple: true } } }] : []),
    ]);
    const sec = (title, icon, schema) => ({ type: "expandable", name: "", title: ed(h, title), icon, schema });
    const num = (name, min, max, step = 1) => ({ name, selector: { number: { min, max, step, mode: "box" } } });
    const pwr = (name) => ({ name, selector: { entity: { domain: "sensor", device_class: "power" } } });
    const grp = (title, schema, expanded = false) => ({ type: "expandable", name: "", title, expanded, schema });
    // Reihenfolge wie auf der Karte von oben nach unten: Filter, Wetter, Energie, Alarm, Geräte, Layout, Kachel-Einstellungen, Darstellung
    return [
      sec("sec_filter", "mdi:filter-variant", [
        grp(this._roomsTitle(), [
          { name: "rooms", selector: { area: { multiple: true } } },
          { name: "rooms_exclude", selector: { area: { multiple: true } } },
        ]),
        { name: "labels_exclude", selector: { label: { multiple: true } } },
        grp(ed(h, "e_labels"), perCat),
      ]),
      sec("sec_weather", "mdi:weather-partly-cloudy", [
        { name: "weather", selector: { entity: { domain: "weather" } } },
        { name: "station_device", selector: { device: {} } },
        num("storm_gust", 20, 150),
        num("heavy_rain", 1, 100),
        grp(ed(h, "e_station"), this._stationSchema()),
      ]),
      sec("sec_energy", "mdi:lightning-bolt", [
        { name: "energy_device", selector: { device: {} } },
        { name: "energy_flow", selector: { boolean: {} } },
         { name: "sun_arc", selector: { boolean: {} } },
         { name: "sun_times", selector: { boolean: {} } },
         { name: "sun_night", selector: { boolean: {} } },
        grp(ed(h, "e_en_solar"), [
          { name: "solar_power", selector: { entity: { domain: "sensor", device_class: "power", multiple: true } } },
          pwr("inverter_ac"),
          { name: "solar_today", selector: { entity: { domain: "sensor" } } },
          { name: "solar_forecast", selector: { entity: { domain: "sensor" } } },
        ], true),
        grp(ed(h, "e_en_battery"), [
          { name: "battery", selector: { entity: { domain: "sensor", device_class: "battery" } } },
          { name: "battery_capacity", selector: { number: { min: 0.5, max: 100, step: 0.1, mode: "box", unit_of_measurement: "kWh" } } },
          pwr("battery_power"),
          { name: "battery_power_invert", selector: { boolean: {} } },
          pwr("battery_charge"),
          pwr("battery_discharge"),
        ], true),
        grp(ed(h, "e_en_grid"), [
          pwr("grid_power"),
          { name: "grid_power_invert", selector: { boolean: {} } },
          pwr("grid_import"),
          pwr("grid_export"),
        ], true),
        grp(ed(h, "e_en_house"), [
          pwr("house_power"),
          { name: "house_today", selector: { entity: { domain: "sensor" } } },
        ], true),
        grp(ed(h, "e_en_limits"), [
          num("flow_min_power", 1, 1000),
          num("loss_min_solar", 0, 5000),
          num("loss_max_pct", 1, 100),
          num("loss_warn_pct", 1, 100),
          num("share_min_pct", 1, 50),
          num("soc_alert", 1, 100),
          num("soc_warn", 1, 100),
        ]),
      ]),
      sec("sec_alarm", "mdi:shield-home", [
        { name: "alarm_entity", selector: { entity: { domain: "alarm_control_panel" } } },
      ]),
      sec("sec_appliances", "mdi:washing-machine", [
        { name: "appliance_devices", selector: { device: { multiple: true } } },
        ...this._applianceSchema(),
      ]),
      sec("sec_tiles", "mdi:view-grid-outline", [
        num("columns", 1, 6),
        grp(ed(h, "e_layout"), this._posSchema()),
        { name: "autohide", selector: { select: { multiple: true, mode: "list", options: CATS.map((cat) => ({ value: cat, label: catTitle(h, cat) })) } } },
        grp(ed(h, "e_blocks"), this._blockSchema()),
        { name: "expanded", selector: { boolean: {} } },
      ]),
      sec("sec_tilecfg", "mdi:tune", [
        grp(ed(h, "e_thresholds"), [
          num("battery_threshold", 5, 50),
          num("battery_critical", 0, 50),
          num("windows_warn_after", 0, 480),
          num("windows_alert_after", 0, 1440),
          num("doors_warn_after", 0, 480),
          num("doors_alert_after", 0, 1440),
          num("garage_warn_after", 0, 480),
          num("garage_alert_after", 0, 1440),
          num("recent_hours", 1, 720),
        ]),
        grp(catTitle(h, "air"), [
          ...["air_co2_warn", "air_co2_alert", "air_pm_warn", "air_pm_alert", "air_hum_warn", "air_hum_alert"].map((n) => num(n, 0, 5000)),
          { name: "air_fallback", selector: { boolean: {} } },
        ]),
        grp(catTitle(h, "power"), [
          { name: "power_exclude", selector: { entity: { multiple: true, filter: { domain: "sensor", device_class: "power" } } } },
          num("power_min", 0, 5000),
          num("power_warn", 0, 50000, 100),
          num("power_alert", 0, 50000, 100),
        ]),
        grp(catTitle(h, "offline"), [
          num("offline_after", 0, 1440),
          { name: "offline_exclude_integrations", selector: { select: { multiple: true, custom_value: true, options: [] } } },
        ]),
        grp(ed(h, "e_icons"), CATS.map((cat) => grp(catTitle(h, cat), Object.keys(TILE_ICONS[cat]).map((st) => ({ name: `ico_${cat}_${st}`, selector: { icon: {} } }))))),
        grp(ed(h, "e_colors"), CATS.map((cat) => grp(catTitle(h, cat), TILE_STATES[cat].map((st) => ({ name: `col_${cat}_${st}`, selector: { color_rgb: {} } }))))),
      ]),
      sec("sec_look", "mdi:palette-outline", [
        { name: "design", selector: { select: { mode: "dropdown", options: opt("d_", ["theme", "dark", "light", "glass"]) } } },
        { name: "accent", selector: { color_rgb: {} } },
        { name: "apply_preset", selector: { select: { mode: "dropdown", options: opt("pr_", [...PRESET_NAMES, "custom"]) } } },
        { name: "tile_style", selector: { select: { mode: "dropdown", options: opt("ts_", STYLE_OPTS.tile_style) } } },
        { name: "tile_fill", selector: { select: { mode: "dropdown", options: opt("tf_", STYLE_OPTS.tile_fill) } } },
        num("tile_tint", 5, 60),
        { name: "badge_style", selector: { select: { mode: "dropdown", options: opt("bd_", STYLE_OPTS.badge_style) } } },
        num("radius", 0, 32),
        num("tile_gap", 0, 32),
        num("scale", 50, 200, 5),
        { name: "name_mode", selector: { select: { mode: "dropdown", options: opt("n_", ["full", "entity", "device"]) } } },
        { name: "name_strip_area", selector: { boolean: {} } },
        grp(ed(h, "e_bg"), [
          { name: "image", selector: { text: {} } },
          { name: "image_size", selector: { select: { mode: "dropdown", options: opt("s_", ["cover", "contain"]) } } },
          { name: "image_position", selector: { select: { mode: "dropdown", options: opt("p_", POSITIONS) } } },
          { name: "image_dim", selector: { number: { min: 0, max: 90, step: 5, mode: "slider", unit_of_measurement: "%" } } },
        ]),
        { name: "calm", selector: { boolean: {} } },
        { name: "update_interval", selector: { number: { min: 0, max: 60, step: 1, mode: "box", unit_of_measurement: "s" } } },
      ]),
    ];
  }

  // Wetterstation: erkannte Sensoren sind vorbelegt; angeboten werden nur passende Sensoren (des Geräts, optional alle)
  _stationSchema() {
    const h = this._hass, c = this._config || {}, dev = c.station_device || "", all = !!c.station_all;
    const pool = Object.keys(h.states).filter((id) => id.startsWith("sensor.") || (all && dev));
    const devIds = dev ? this._devEntities(dev) : null;
    const base = dev ? (all ? devIds : devIds.filter((id) => id.startsWith("sensor."))) : pool;
    return [
      ...(dev ? [{ name: "station_all", selector: { boolean: {} } }] : []),
      ...STATION_KEYS.map((k) => {
        const ids = all && dev ? base : base.filter((id) => STATION_FILTER[k](h.states[id], id));
        return { name: k, selector: { entity: { include_entities: ids.length ? ids : ["_none_._none_"] } } };
      }),
    ];
  }


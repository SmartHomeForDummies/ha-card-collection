  _schemas() {
    const cfg = this._config || {};
    const hass = this._hass;
    const ed = this._ed();
    const areaId = cfg.light_area;
    const inArea = cfg.area_filter !== false && areaId ? this._inArea(areaId) : null;
    const labelIds = this._heatIds(cfg);
    const exclG = new Set([].concat(cfg.labels_exclude || []).filter(Boolean));
    const exclH = new Set([...exclG, ...[].concat(cfg.heat_exclude_labels || []).filter(Boolean)]);
    const areaIcon = areaId ? hass.areas?.[areaId]?.icon : undefined;
    const garage = cfg.mode === 'garage';
    const thermo = isThermo(cfg);
    const F = isFahrenheit(hass);
    const preset = SENSOR_PRESETS[cfg.sensor_preset] ? cfg.sensor_preset : 'temperature';

    // deviceClass: einzelne Klasse oder Liste von Klassen
    const ent = (domain, deviceClass, opt = {}) => {
      const { area = true, device = null, label = false, multiple = false, grp = null } = opt;
      const doms = Array.isArray(domain) ? domain : [domain];
      const classes = deviceClass ? [].concat(deviceClass) : null;
      const sel = { domain };
      if (multiple) sel.multiple = true;
      if (deviceClass) sel.device_class = deviceClass;

      const useArea = area && inArea && !device;
      const useLabel = label && labelIds.length > 0;
      // Ausschluss: global (und bei Thermostat-Entitäten zusätzlich Heizung); Fenster, Beschattung und Melder haben außerdem eigene Einschluss- und Ausschluss-Labels
      const ex = label ? exclH : grp ? new Set([...exclG, ...[].concat(cfg[`${grp}_exclude_labels`] || []).filter(Boolean)]) : exclG;
      const inc = grp ? new Set([].concat(cfg[`${grp}_labels`] || []).filter(Boolean)) : new Set();
      if (useArea || device || useLabel || ex.size || inc.size) {
        const list = Object.keys(hass.entities || {}).filter((id) => {
          if (!doms.includes(id.split('.')[0])) return false;
          if (classes && !classes.includes(hass.states[id]?.attributes?.device_class)) return false;
          const e = hass.entities[id];
          if (device && e.device_id !== device) return false;
          if (useArea && !inArea.has(id)) return false;
          if (useLabel && !entLabels(hass, id).some((l) => labelIds.includes(l))) return false;
          if (ex.size && entLabels(hass, id).some((l) => ex.has(l))) return false;
          if (inc.size && !entLabels(hass, id).some((l) => inc.has(l))) return false;
          return true;
        });
        sel.include_entities = list.length ? list : ['none.none'];
      }
      return { entity: sel };
    };

    const iconField = (key) => ({ name: key, selector: { icon: { placeholder: DEFAULT_ICONS[key] } } });
    const twoCols = (schema) => ({ type: 'grid', name: '', flatten: true, column_min_width: '200px', schema });

    const top = [
      { name: 'light_area', selector: { area: {} } },
      {
        name: 'mode',
        selector: {
          select: {
            mode: 'dropdown',
            options: ['thermostat', 'garage', 'sensor'].map((m) => ({ value: m, label: ed.titles.modes[m] })),
          },
        },
      },
    ];
    // Block „Raum“: Optionen, der Knopf „Entitäten dem Raum neu zuordnen“ und die Labels
    const room = [
      ...(areaId ? [{ name: 'area_filter', selector: { boolean: {} } }] : []),
      twoCols([
        { name: 'show_room_name', selector: { boolean: {} } },
        { name: 'show_room_icon', selector: { boolean: {} } },
      ]),
      ...(cfg.show_room_name !== false ? [{ name: 'room_name', selector: { text: {} } }] : []),
      ...(cfg.show_room_icon !== false ? [{ name: 'room_icon', selector: { icon: areaIcon ? { placeholder: areaIcon } : {} } }] : []),
    ];
    // Je Modus: Tor, Thermostate oder (Sensor-Modus) nichts; die Sensor-Anzeige hat einen eigenen Block
    const spec = [
      ...(garage
        ? [
            { name: 'door', required: true, selector: ent('cover') },
            {
              type: 'expandable', name: '', flatten: true, title: ed.titles.door, expanded: true,
              schema: [
                twoCols([
                  { name: 'warn_after', selector: { number: { min: 0, max: 600, step: 1, mode: 'box' } } },
                  { name: 'alert_after', selector: { number: { min: 0, max: 1440, step: 1, mode: 'box' } } },
                ]),
                { name: 'confirm_open', selector: { boolean: {} } },
                twoCols([iconField('icon_door'), iconField('icon_door_open')]),
              ],
            },
          ]
        : cfg.mode === 'sensor'
        ? []
        : [{ name: 'thermostats', required: true, selector: ent('climate', null, { multiple: true }) }]),
    ];
    // Sensor-Modus: der Block „Ring-Anzeige“ besteht aus zwei Formularen mit den Farben des Rings dazwischen (direkt unter der Skala).
    // Der Sensor der Voreinstellung steht im Block: Temperatur und Luftfeuchte als Auswahl, CO₂ und Eigener Sensor ebenfalls, Leistung kommt aus den Gruppen.
    const ringField = cfg.mode === 'sensor' ? presetOf(cfg).field : null;
    const sensA = [
      { name: 'sensor_preset', selector: { select: { mode: 'dropdown', options: Object.keys(SENSOR_PRESETS).map((k) => ({ value: k, label: ed.sensorPresets[k] })) } } },
      ...(ringField ? [{ name: ringField, selector: ent('sensor', ringField) }] : []),
      ...(['co2', 'custom'].includes(preset) ? [{ name: 'sensor_entity', required: true, selector: ent('sensor', SENSOR_PRESETS[preset].device_class || null) }] : []),
      twoCols([
        { name: 'sensor_min', selector: { number: { mode: 'box', step: 'any' } } },
        { name: 'sensor_max', selector: { number: { mode: 'box', step: 'any' } } },
      ]),
    ];
    const sensB = [
      { name: 'sensor_icon', selector: { boolean: {} } },
      ...(cfg.sensor_icon !== false ? [{ name: 'icon_sensor', selector: { icon: { placeholder: SENSOR_PRESETS[preset].icon } } }] : []),
    ];

    // Temperatur und Luftfeuchte: je Sensor mit eigenem Farbblock darunter. Im Sensor-Modus steht der Sensor der Voreinstellung in der Ring-Anzeige.
    const rest = ringField === 'temperature'
      ? []
      : [
          { name: 'temperature', selector: ent('sensor', 'temperature') },
          ...(cfg.temperature || thermo ? [iconField('icon_temp')] : []),
        ];
    const hum = ringField === 'humidity'
      ? []
      : [
          { name: 'humidity', selector: ent('sensor', 'humidity') },
          ...(cfg.humidity ? [iconField('icon_humidity')] : []),
        ];

    const vent = [{ name: 'vent', selector: ent('sensor') }, ...(cfg.vent ? [iconField('icon_vent')] : [])];

    const rest2 = [
      {
        type: 'expandable', name: '', flatten: true, title: ed.titles.windows, expanded: true,
        schema: [
          { name: 'window', selector: ent('binary_sensor', OPENING_CLASSES, { multiple: true, grp: 'window' }) },
          // „Offen seit“-Warnstufen und Außentemperatur nur, wenn Fenster gewählt sind
          ...([].concat(cfg.window || []).length
            ? [twoCols([
                { name: 'window_warn_after', selector: { number: { min: 0, max: 1440, step: 1, mode: 'box' } } },
                { name: 'window_alert_after', selector: { number: { min: 0, max: 1440, step: 1, mode: 'box' } } },
              ])]
            : []),
          ...([].concat(cfg.window || []).length && !garage && cfg.vent ? [{ name: 'vent_aware', selector: { boolean: {} } }] : []),
          ...([].concat(cfg.window || []).length && !garage ? [{ name: 'outdoor_temperature', selector: ent('sensor', 'temperature', { area: false }) }] : []),
          ...([].concat(cfg.window || []).length && !garage && cfg.outdoor_temperature
            ? [
                twoCols([
                  { name: 'cold_diff', selector: { number: { min: 0, max: dF(40, F), step: 0.5, mode: 'box', unit_of_measurement: diffUnit(hass) } } },
                  { name: 'heat_diff', selector: { number: { min: 0, max: dF(40, F), step: 0.5, mode: 'box', unit_of_measurement: diffUnit(hass) } } },
                ]),
                { name: 'min_room_temp', selector: { number: { min: tF(0, F), max: tF(25, F), step: 0.5, mode: 'box', unit_of_measurement: sysTempUnit(hass) } } },
                twoCols([iconField('icon_risk_cold'), iconField('icon_risk_heat')]),
                iconField('icon_risk_low'),
              ]
            : []),
        ],
      },
    ];

    const rest3 = [
      {
        type: 'expandable', name: '', flatten: true, title: ed.titles.sensors, expanded: true,
        schema: [
          { name: 'cover', selector: ent('cover', null, { multiple: true, grp: 'cover' }) },
          ...([].concat(cfg.cover || []).length
            ? [twoCols([
                { name: 'cover_warn_after', selector: { number: { min: 0, max: 1440, step: 1, mode: 'box' } } },
                { name: 'cover_alert_after', selector: { number: { min: 0, max: 1440, step: 1, mode: 'box' } } },
              ])]
            : []),
          { name: 'motion', selector: ent('binary_sensor', MOTION_CLASSES, { multiple: true, grp: 'motion' }) },
        ],
      },
    ];
    // Heizplan und Sollwerte nur mit gewähltem Thermostat; der Block steht direkt hinter den Thermostaten und Batterien
    const heat = [
      ...(!thermo || !this._thermostats().length
        ? []
        : [
            {
              type: 'expandable', name: '', flatten: true, title: ed.titles.heating, expanded: true,
              schema: [
                twoCols([
                  { name: 'schedule', selector: ent('schedule', null, { area: false, label: true }) },
                  { name: 'schedule_enabled', selector: ent('automation', null, { label: true }) },
                ]),
                twoCols([
                  { name: 'comfort', selector: ent('input_number', null, { label: true }) },
                  { name: 'eco', selector: ent('input_number', null, { label: true }) },
                ]),
                ...(cfg.comfort || cfg.eco
                  ? [twoCols([...(cfg.comfort ? [iconField('icon_comfort')] : []), ...(cfg.eco ? [iconField('icon_eco')] : [])])]
                  : []),
              ],
            },
          ]),
    ];

    // Labels (im Block „Raum“): globaler Ausschluss, dazu je Gruppe Einschluss und Ausschluss. Einschließen: nur Entitäten mit diesen Labels (leer = alle des Raums);
    // Ausschließen: ergänzt den globalen Ausschluss und schlägt jedes Einschluss-Label. Gruppen erscheinen nur, wenn sie gebraucht werden: Licht mit Bereich, Heizung mit Thermostat.
    const lab = (name) => ({ name, selector: { label: { multiple: true } } });
    const groupBlock = (key, inc, exc) => ({ type: 'expandable', name: '', flatten: true, title: ed.labelGroups[key], schema: [lab(inc), lab(exc)] });
    const usedGroups = ['switch', 'scene', 'power', 'battery', 'media', 'safety'].filter(
      (tp) => cfg.light_area && (Object.values(effectiveSlots(cfg)).some((x) => x && x.type === tp) || (tp === 'power' && cfg.mode === 'sensor' && cfg.sensor_preset === 'power'))
    );
    const labels = [
      ...(cfg.light_area
        ? [
            lab('labels_exclude'),
            groupBlock('light', GROUP_DEFS.light.labels, GROUP_DEFS.light.exclude),
            ...usedGroups.map((tp) => groupBlock(tp, GROUP_DEFS[tp].labels, GROUP_DEFS[tp].exclude)),
            groupBlock('window', 'window_labels', 'window_exclude_labels'),
            groupBlock('cover', 'cover_labels', 'cover_exclude_labels'),
            groupBlock('motion', 'motion_labels', 'motion_exclude_labels'),
          ]
        : []),
      ...(!thermo || !this._thermostats().length ? [] : [groupBlock('heat', 'heat_label', 'heat_exclude_labels')]),
    ];
    const look = [
      {
        name: 'design',
        selector: {
          select: {
            mode: 'dropdown',
            options: [
              { value: 'dark', label: ed.dark },
              { value: 'theme', label: ed.theme },
              { value: 'light', label: ed.light },
              { value: 'glass', label: ed.glass },
            ],
          },
        },
      },
    ];
    const view = [
      { name: 'icon_size', selector: { number: { min: 20, max: 52, step: 1, mode: 'slider' } } },
      { name: 'text_size', selector: { number: { min: 8, max: 18, step: 1, mode: 'slider' } } },
      { name: 'icon_style', selector: { select: { mode: 'dropdown', options: ['none', 'circle', 'rounded'].map((k) => ({ value: k, label: ed.iconStyles[k] })) } } },
      { name: 'font', selector: { select: { mode: 'dropdown', options: ['theme', 'sans', 'rounded', 'serif', 'mono', 'condensed', 'custom'].map((k) => ({ value: k, label: ed.fonts[k] })) } } },
      ...(cfg.font === 'custom' ? [{ name: 'font_custom', selector: { text: {} } }] : []),
      { name: 'value_weight', selector: { select: { mode: 'dropdown', options: FONT_WEIGHTS.map((w) => ({ value: String(w), label: ed.weights[w] })) } } },
      { name: 'ring_width', selector: { number: { min: 0, max: 12, step: 1, mode: 'slider' } } },
      { name: 'center_scale', selector: { number: { min: 50, max: 150, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
      { name: 'sub_row', selector: { boolean: {} } },
      ...(thermo ? [{ name: 'temp_buttons', selector: { boolean: {} } }] : []),
    ];
    const card = [
      twoCols([
        { name: 'card_radius', selector: { number: { min: 0, max: 50, step: 1, mode: 'box', unit_of_measurement: 'px' } } },
        { name: 'card_border_width', selector: { number: { min: 0, max: 8, step: 1, mode: 'box', unit_of_measurement: 'px' } } },
      ]),
      { name: 'card_opacity', selector: { number: { min: 0, max: 100, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
      ...(cfg.card_opacity !== undefined && cfg.card_opacity < 100
        ? [{ name: 'card_blur', selector: { number: { min: 0, max: 40, step: 1, mode: 'slider', unit_of_measurement: 'px' } } }]
        : []),
      { name: 'card_shadow', selector: { boolean: {} } },
      { name: 'card_image', selector: { text: {} } },
      ...(cfg.card_image ? [
        twoCols([
          { name: 'card_image_size', selector: { select: { mode: 'dropdown', options: ['cover', 'contain'].map((v) => ({ value: v, label: ed.imageSizes[v] })) } } },
          { name: 'card_image_position', selector: { select: { mode: 'dropdown', options: Object.keys(ed.imagePositions).map((v) => ({ value: v, label: ed.imagePositions[v] })) } } },
        ]),
        { name: 'card_image_dim', selector: { number: { min: 0, max: 90, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
      ] : []),
    ];
    return { top, room, spec, sensA, sensB, rest, hum, heat, vent, rest2, rest3, labels, look, view, card };
  }

  _slotSchema(slot) {
    const ed = this._ed();
    const hass = this._hass;
    const type = slot.type || 'none';
    const schema = [
      {
        name: 'type',
        selector: {
          select: {
            mode: 'dropdown',
            options: SLOT_TYPES.filter((tp) => isThermo(this._config) || !HEATING_SLOT_TYPES.includes(tp)).map((tp) => ({ value: tp, label: ed.types[tp] })),
          },
        },
      },
    ];

    // Fehlt eine Voraussetzung (z. B. Sensor nicht gewählt), bleiben nur die Funktion (und bei eigenen Entitäten die Entität)
    if (type === 'custom') schema.push({ name: 'entity', selector: { entity: {} } });
    if (this._slotMissing(slot).length) return schema;

    // Feste Funktionen: Icon-Felder mit dem Standard-Icon als Platzhalter
    if (SLOT_ICON_KEYS[type]) {
      schema.push({
        type: 'grid', name: '', flatten: true, column_min_width: '180px',
        schema: SLOT_ICON_KEYS[type].map((k) => ({
          name: k,
          selector: { icon: { placeholder: DEFAULT_ICONS[k] } },
        })),
      });
    }

    if (type === 'media') schema.push({ name: 'on_is_active', selector: { boolean: {} } });

    if (type === 'power') {
      schema.push({ name: 'unit', selector: { select: { mode: 'dropdown', options: ['auto', 'W', 'kW'].map((o) => ({ value: o, label: ed.unitOpts[o] })) } } });
    }

    if (type === 'custom') {
      const placeholder = slotIcon({}, { ...slot, icon: undefined }, hass);
      schema.push(
        {
          type: 'grid', name: '', flatten: true, column_min_width: '180px',
          schema: [
            { name: 'icon', selector: { icon: { placeholder } } },
            { name: 'icon_off', selector: { icon: { placeholder } } },
          ],
        },
        {
          name: 'label',
          selector: {
            select: {
              mode: 'dropdown',
              options: ['state', 'name', 'text', 'none'].map((o) => ({ value: o, label: ed.labelOpts[o] })),
            },
          },
        }
      );
      if (slot.label === 'text') schema.push({ name: 'label_text', selector: { text: {} } });
      schema.push(
        {
          type: 'grid', name: '', flatten: true, column_min_width: '180px',
          schema: [
            {
              name: 'tap_action',
              selector: {
                select: {
                  mode: 'dropdown',
                  options: ['more-info', 'toggle', 'none'].map((o) => ({ value: o, label: ed.actions[o] })),
                },
              },
            },
            {
              name: 'hold_action',
              selector: {
                select: {
                  mode: 'dropdown',
                  options: ['none', 'more-info', 'toggle'].map((o) => ({ value: o, label: ed.actions[o] })),
                },
              },
            },
          ],
        }
      );
    }
    return schema;
  }

  // Was für die gewählte Funktion eines Slots noch fehlt (Bezeichnungen der Felder); leer = alles vorhanden
  _slotMissing(slot) {
    const c = this._config || {};
    const ed = this._ed();
    const has = (v) => [].concat(v || []).filter(Boolean).length > 0;
    const need = {
      window: [has(c.window), ed.labels.window],
      light: [!!c.light_area, ed.labels.light_area],
      scene: [!!c.light_area, ed.labels.light_area],
      switch: [!!c.light_area, ed.labels.light_area],
      power: [!!c.light_area, ed.labels.light_area],
      battery: [!!c.light_area, ed.labels.light_area],
      media: [!!c.light_area, ed.labels.light_area],
      safety: [!!c.light_area, ed.labels.light_area],
      cover: [has(c.cover), ed.labels.cover],
      presence: [has(c.motion), ed.labels.motion],
      mode: [this._thermostats().length > 0 && isThermo(c), ed.labels.thermostats],
      schedule: [!!c.schedule_enabled, ed.labels.schedule_enabled],
      comfort: [this._thermostats().length > 0 && isThermo(c) && !!c.comfort, ed.labels.comfort],
      eco: [this._thermostats().length > 0 && isThermo(c) && !!c.eco, ed.labels.eco],
      temp_down: [this._thermostats().length > 0 && isThermo(c) && c.temp_buttons !== false, ed.labels.temp_buttons_on],
      temp_up: [this._thermostats().length > 0 && isThermo(c) && c.temp_buttons !== false, ed.labels.temp_buttons_on],
    }[slot.type];
    if (need) return need[0] ? [] : [need[1]];
    if (slot.type === 'custom' && !this._hass?.states?.[slot.entity]) return [ed.slotLabels.entity];
    return [];
  }

  _thermostats() {
    const c = this._config || {};
    return [...new Set([c.climate, ...[].concat(c.climates || [])])].filter(Boolean);
  }


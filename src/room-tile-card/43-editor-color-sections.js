  // Farben des Garagentors je Zustand
  _renderDoorColors() {
    const c = this._config;
    this._stateMap(this._doorBox, '_doorKey', {
      id: 'door', key: 'door_colors', show: c.mode === 'garage' && !!c.door, defs: DOOR_DEFAULTS,
      title: (ed) => ed.titles.doorColors, info: (ed) => ed.statesInfo, label: (ed, k) => ed.labels[`color_door_${k}`], reset: (ed) => ed.doorReset,
    });
  }

  // Batteriefarben: Bereiche "unter Wert". Ohne eigene Einstellung gelten die Standardwerte (15 % rot, 30 % orange, sonst grün).
  // Batteriefarben: eine Einstellung für die Thermostat-Batterien und für Positionen vom Typ „Batterie“. Sie erscheint im Thermostat-Bereich
  // (Thermostat-Modus mit Batteriesensor) und beim Slot „Batterie“; der Hinweis zeigt, wo sie sonst noch gilt.
  _batColorsInto(box, cache, show, id, note) {
    const c = this._config;
    this._section(box, cache, show, [c.battery_ranges || null, c.battery_color || null, note || null], (ed) => {
      const rows = Array.isArray(c.battery_ranges)
        ? c.battery_ranges.filter((r) => r && isNum(r.below)).map((r) => ({ lim: Number(r.below), color: r.color }))
        : BATTERY_DEFAULTS.map((r) => ({ lim: r.below, color: r.color }));
      const isDefault = (list) =>
        list.length === BATTERY_DEFAULTS.length &&
        [...list].sort((a, b) => a.lim - b.lim).every((r, i) => r.lim === BATTERY_DEFAULTS[i].below && sameRgb(toRgb(r.color), toRgb(BATTERY_DEFAULTS[i].color)));
      const body = this._detail(box, id, ed.batColorsTitle, !!(c.battery_ranges || c.battery_color));
      body.append(mk('div', 'hint', note ? `${ed.batColorsInfo} ${ed[note]}` : ed.batColorsInfo));
      this._rangesUI(body, {
        dir: 'below', rows, baseLabel: ed.batBase, baseValue: c.battery_color, baseDef: toRgb(HEX.ok), newColor: HEX.warn,
        onBase: this._put('battery_color'), onRows: this._rows('battery_ranges', 'below', { keepEmpty: true, isDefault }),
        canReset: !!(c.battery_ranges || c.battery_color), onReset: this._clear(['battery_ranges', 'battery_color']), resetLabel: ed.batReset,
      });
    });
  }

  _renderBatteryColors() {
    const c = this._config;
    // Nur sinnvoll, wenn mindestens ein Thermostat einen Batteriesensor hat (automatisch gefunden oder gewählt)
    const show = isThermo(c) && this._thermostats().some((id) => c.batteries?.[id] || findBattery(this._hass, id));
    const slotBat = Object.values(effectiveSlots(c)).some((x) => x && x.type === 'battery');
    this._batColorsInto(this._batColorBox, '_batColorKey', show, 'bat', slotBat ? 'batSharedSlot' : null);
  }

  // Farben der Außentemperatur-Warnung am Fenster-Symbol
  _renderRiskColors() {
    const c = this._config;
    this._stateMap(this._riskBox, '_riskKey', {
      id: 'risk', key: 'risk_colors', show: c.mode !== 'garage' && !!c.outdoor_temperature && [].concat(c.window || []).length > 0, defs: RISK_COLORS,
      title: (ed) => ed.riskColorsTitle, info: (ed) => ed.riskInfo, label: (ed, k) => ed.riskLabels[k], reset: (ed) => ed.riskReset,
    });
  }

  // Farbbereiche für Zahlenwerte: „ab Wert“, Grundfarbe darunter. Temperatur und Luftfeuchte haben je einen Block direkt unter ihrem Sensor,
  // die Farben des Rings im Sensor-Modus (je nach Voreinstellung Temperatur, Luftfeuchte oder Sensor) stehen in der „Ring-Anzeige“ direkt unter der Skala.
  // Vorschläge für Temperatur gelten in der Einheit von Home Assistant (°C oder °F).
  _renderNumColors() {
    const c = this._config;
    const shows = { temp: !!c.temperature || (isThermo(c) && this._thermostats().length > 0), hum: !!c.humidity, sensor: c.mode === 'sensor' && presetOf(c).colors === 'sensor' };
    const ringKind = c.mode === 'sensor' && shows[presetOf(c).colors] ? presetOf(c).colors : null;
    this._numColorsInto(this._numTempBox, '_numTKey', shows.temp && ringKind !== 'temp' ? ['temp'] : [], 'detail');
    this._numColorsInto(this._numHumBox, '_numHKey', shows.hum && ringKind !== 'hum' ? ['hum'] : [], 'detail');
    this._numColorsInto(this._sensColors, '_sensKey', ringKind ? [ringKind] : [], 'ring');
  }

  _numColorsInto(box, cache, kinds, mode) {
    const c = this._config;
    const F = isFahrenheit(this._hass);
    const used = (k) => !!(c[NUM_COLOR_SPECS[k].rangesKey] || c[NUM_COLOR_SPECS[k].colorKey]);
    const deps = [kinds, c.sensor_preset || null, c.sensor_max ?? null, F, kinds.map((k) => [c[NUM_COLOR_SPECS[k].rangesKey] || null, c[NUM_COLOR_SPECS[k].colorKey] || null])];
    this._section(box, cache, kinds.length > 0, deps, (ed) => {
      const body = mode === 'detail' ? this._detail(box, `num:${kinds[0]}`, ed[`${kinds[0]}ColorsTitle`], used(kinds[0])) : box;
      if (mode === 'detail') body.append(mk('div', 'hint', ed.numKindInfo));
      else body.append(mk('h4', '', ed.ringNumTitle), mk('div', 'chint', ed.ringNumInfo));
      kinds.forEach((kind) => {
        const sp = NUM_COLOR_SPECS[kind];
        const val = (x) => (typeof x === 'function' ? x(c, F) : x);
        const changed = used(kind);
        this._rangesUI(body, {
          dir: 'above', rows: slotRanges({ ranges: c[sp.rangesKey] }).map((r) => ({ lim: r.above, color: r.color })),
          baseLabel: ed.numBase, baseValue: c[sp.colorKey], baseDef: toRgb('#94a3b8'), newColor: HEX.warn, start: val(sp.start), step: val(sp.step),
          onBase: this._put(sp.colorKey), onRows: this._rows(sp.rangesKey, 'above'),
          canReset: changed, onReset: this._clear([sp.rangesKey, sp.colorKey]), resetLabel: ed[`${kind}Reset`],
        });
        const pr = val(sp.preset);
        if (!changed && pr) {
          this._button(body, ed[`${kind}Preset`], () =>
            this._mutCfg((cfg) => {
              if (pr.base) cfg[sp.colorKey] = pr.base;
              cfg[sp.rangesKey] = pr.ranges.map((r) => ({ ...r }));
            })
          );
        }
      });
    });
  }

  // Ringfarben im Thermostat-Modus: Heizt, Bereit, Aus, Offline/unbekannt (gestrichelt) und der Marker der gemessenen Temperatur
  _renderRingColors() {
    const c = this._config;
    this._stateMap(this._ringBox, '_ringKey', {
      id: 'ring', key: 'ring_colors', show: isThermo(c) && this._thermostats().length > 0, deps: [c.accent || null],
      defs: { heating: HEX.heat, ready: rgbToHex(this._accentRgb()), off: '#1e293b', offline: HEX.alert, marker: '#f8fafc' },
      title: (ed) => ed.ringColorsTitle, info: (ed) => ed.ringInfo, label: (ed, k) => ed.ringLabels[k], reset: (ed) => ed.ringReset,
    });
  }

  // Farben der Lüftungsempfehlung: je Empfehlung (Standard wie in der FreshAirIQ-Raumkarte) oder als Bereiche bei Zahlenwerten
  _renderVentColors() {
    const c = this._config;
    const ent = c.vent ? this._hass.states[c.vent] : null;
    const numeric = !!ent && this._numeric(ent);
    const extras = ent && !numeric ? this._statesFor(c.vent, c.vent_colors).filter((x) => !['unavailable', 'unknown'].includes(x) && !VENT_ACTIONS.includes(ventKey(x))) : [];
    this._section(this._ventBox, '_ventKey', !!ent, [c.vent || null, numeric, extras, c.vent_colors || null, c.vent_ranges || null, c.vent_color || null], (ed) => {
      const neutral = toRgb('#94a3b8');
      const changed = !!(c.vent_colors || c.vent_ranges || c.vent_color);
      const reset = this._clear(['vent_colors', 'vent_ranges', 'vent_color']);
      const body = this._detail(this._ventBox, 'vent', ed.ventColorsTitle, changed);
      body.append(mk('div', 'hint', ed.ventInfo));
      if (numeric) {
        this._rangesUI(body, {
          dir: 'above', rows: slotRanges({ ranges: c.vent_ranges }).map((r) => ({ lim: r.above, color: r.color })),
          baseLabel: ed.ventBase, baseValue: c.vent_color, baseDef: neutral, newColor: HEX.warn,
          onBase: this._put('vent_color'), onRows: this._rows('vent_ranges', 'above'), canReset: changed, onReset: reset, resetLabel: ed.ventReset,
        });
        return;
      }
      const row = (k, label, def) => body.append(this._colorRow(label, rawStateColor(c.vent_colors, k), def, this._putMap('vent_colors', k)));
      VENT_ACTIONS.forEach((k) => row(k, ed.ventActions[k], toRgb(VENT_DEFAULTS[k])));
      extras.forEach((k) => row(k, k, toRgb(c.vent_color) || neutral));
      if (changed) this._button(body, ed.ventReset, reset);
    });
  }

  // Akzentfarbe (Standard: Türkis; im Theme-Design die Primärfarbe des Themes)
  _renderAccent() {
    const c = this._config;
    const theme = c.design === 'theme';
    this._section(this._accentBox, '_accentKey', !(theme && !c.accent), [c.accent || null, theme], (ed) => {
      const body = this._detail(this._accentBox, 'accent', ed.labels.accent, !!c.accent);
      body.append(this._colorRow(ed.labels.accent, c.accent, toRgb(DEFAULT_ACCENT), this._put('accent')), mk('div', 'chint', ed.helpers.accent));
    });
  }

  // „Darstellung zurücksetzen“: zweiter Tipp bestätigt (kein Dialog, damit es auch in der App funktioniert)
  _renderAppearanceReset() {
    const c = this._config;
    if (this._armedFor !== c) this._armed = false;
    const used = APPEARANCE_RESET_KEYS.some((k) => c[k] !== undefined);
    this._section(this._resetBox, '_resetKey', used, [this._armed], (ed) => {
      this._button(this._resetBox, this._armed ? ed.appearanceResetConfirm : ed.appearanceReset, () => {
        if (!this._armed) {
          this._armed = true;
          this._armedFor = this._config;
          this._resetKey = null;
          this._renderAppearanceReset();
          return;
        }
        this._armed = false;
        this._mutCfg((cfg) => APPEARANCE_RESET_KEYS.forEach((k) => delete cfg[k]));
      });
      this._resetBox.append(mk('div', 'chint', ed.appearanceResetInfo));
    });
  }

  // „Entitäten dem Raum neu zuordnen“ (im Block „Raum“): ersetzt Thermostat, Fenster, Beschattung, Melder und Sensoren durch die des gewählten Raums
  _renderRefill() {
    const c = this._config;
    this._section(this._fillBox, '_fillKey', !!c.light_area, [c.light_area || null], (ed) => {
      this._button(this._fillBox, ed.refill, () =>
        this._mutCfg((cfg) => {
          const out = autoFillFromArea(this._hass, cfg, this._heatIds(cfg), cfg.light_area, { replace: true });
          Object.keys(cfg).forEach((k) => delete cfg[k]);
          Object.assign(cfg, out);
        })
      );
      this._fillBox.append(mk('div', 'chint', ed.refillInfo));
    });
  }

  // Hinweis unter Bereich und Modus: Einstellungen anderer Modi bleiben gespeichert und können mit einem Tipp entfernt werden
  _renderLeftovers() {
    const keys = modeLeftoverKeys(this._config);
    this._section(this._modeNote, '_noteKey', keys.length > 0, [keys.join(',')], (ed) => {
      const names = [...new Set(keys.map((k) => ed.leftoverNames[LEFTOVER_NAMES[k]]))].join(', ');
      this._modeNote.append(mk('div', 'hint', `${ed.leftoverInfo} ${names}`));
      this._button(this._modeNote, ed.leftoverRemove, () =>
        this._mutCfg((cfg) => {
          keys.forEach((k) => delete cfg[k]);
        })
      );
    });
  }

  // Rahmen- und Hintergrundfarbe der Karte, dazu „Kartenstil zurücksetzen“
  _renderStyleColors() {
    const c = this._config;
    const dark = c.design !== 'theme';
    const keys = ['card_radius', 'card_border_width', 'card_opacity', 'card_blur', 'card_border_color', 'card_background', 'card_image', 'card_image_size', 'card_image_position', 'card_image_dim'];
    const set = keys.some((k) => c[k] !== undefined) || c.card_shadow === false;
    this._section(this._styleBox, '_styleKey', true, [dark, c.card_border_color || null, c.card_background || null, set, c.accent || null], (ed) => {
      const body = this._detail(this._styleBox, 'cardstyle', ed.styleColorsTitle, !!(c.card_border_color || c.card_background));
      body.append(mk('div', 'hint', ed.styleInfo));
      body.append(this._colorRow(ed.labels.card_border_color, c.card_border_color, this._accentRgb(), this._put('card_border_color')));
      if (dark || c.card_background) body.append(this._colorRow(ed.labels.card_background, c.card_background, toRgb('#0f172a'), this._put('card_background')));
      if (set) this._button(body, ed.styleReset, this._clear([...keys, 'card_shadow']));
    });
  }

  _inArea(areaId) {
    return entitiesInArea(this._hass, areaId);
  }



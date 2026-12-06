  // Je Thermostat ein Batterie-Feld (leer = automatisch gefunden). Alle Thermostate sind gleichwertig.
  _renderBatteries() {
    const hass = this._hass;
    const ed = this._ed();
    const c = this._config;
    this._batBox.hidden = !isThermo(c);
    const ids = this._thermostats();
    const key = `${ids.join(',')}|${resolveLang(hass)}`;
    const name = (id) => hass.states[id]?.attributes?.friendly_name || id;
    if (key !== this._batKey) {
      this._batKey = key;
      this._batForms = {};
      const forms = ids.map((cid) => {
        const f = document.createElement('ha-form');
        const dev = hass.entities?.[cid]?.device_id;
        const own = Object.keys(hass.entities || {}).filter(
          (id) => id.startsWith('sensor.') && dev && hass.entities[id].device_id === dev && hass.states[id]?.attributes?.device_class === 'battery'
        );
        const sel = { domain: 'sensor', device_class: 'battery' };
        if (own.length) sel.include_entities = own;
        f.schema = [{ name: 'battery', selector: { entity: sel } }];
        f.computeLabel = () => `${ed.batLabel} – ${name(cid)}`;
        f.addEventListener('value-changed', (e) => {
          e.stopPropagation();
          const val = e.detail.value?.battery;
          const batteries = { ...(this._config.batteries || {}) };
          if (val) batteries[cid] = val;
          else delete batteries[cid];
          const cfg = { ...this._config };
          if (Object.keys(batteries).length) cfg.batteries = batteries;
          else delete cfg.batteries;
          this._config = cfg;
          this._fire();
          this._apply();
        });
        this._batForms[cid] = f;
        return f;
      });
      this._batBox.replaceChildren(...forms);
    }
    ids.forEach((cid) => {
      const f = this._batForms[cid];
      const auto = findBattery(hass, cid);
      const helper = auto
        ? ed.batAutoTxt.replace('{s}', name(auto)).replace('{v}', `${hass.states[auto]?.state ?? '?'} ${hass.states[auto]?.attributes?.unit_of_measurement || ''}`.trim())
        : ed.batNone;
      f.hass = hass;
      f.data = { battery: c.batteries?.[cid] || '' };
      if (f._h !== helper) {
        f._h = helper;
        f.computeHelper = () => helper;
      }
    });
  }

  _renderMap() {
    const ed = this._ed();
    const cfg = this._config;
    const slots = effectiveSlots(cfg);
    const sec = this._mapSec;
    sec.querySelector('#mt').textContent = ed.mapTitle;
    sec.querySelector('#mh').textContent = ed.mapHint;

    const buttons = SLOT_IDS.map((id) => {
      const s = slots[id];
      const empty = !s || !s.type || s.type === 'none';
      const pos = SLOT_POS[id];
      // Eigene Entität ohne eigenes Icon: das Icon, das Home Assistant selbst verwendet
      const useStateIcon =
        !empty && s.type === 'custom' && s.entity && !s.icon && this._hass?.states?.[s.entity] && hasStateIcon();
      const inner = useStateIcon
        ? `<ha-state-icon data-ent="${esc(s.entity)}"></ha-state-icon>`
        : `<ha-icon icon="${slotIcon(cfg, empty ? { type: 'none' } : s, this._hass)}"></ha-icon>`;
      return `<button class="sl ${empty ? 'empty' : ''} ${id === this._sel ? 'sel' : ''}" data-slot="${id}" title="${esc(ed.slotNames[id])}" style="left:${pos.x}%;top:${pos.y}%">${inner}</button>`;
    }).join('');

    const mb = sec.querySelector('#mb');
    mb.innerHTML =
      '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="var(--divider-color)" stroke-width="3" stroke-linecap="round" stroke-dasharray="217 290" transform="rotate(135 50 50)"/></svg>' +
      `<div class="ct">${esc(cfg.mode === 'garage' ? ed.centerGarage : cfg.mode === 'sensor' ? ed.centerSensor : ed.centerText)}</div>` +
      buttons;
    mb.querySelectorAll('ha-state-icon[data-ent]').forEach((el) => {
      el.hass = this._hass;
      el.stateObj = this._hass.states[el.dataset.ent];
    });

    const cur = slots[this._sel] || { type: 'none' };
    const type = cur.type || 'none';
    sec.querySelector('#sn').textContent = ed.slotNames[this._sel];
    sec.querySelector('#sh').textContent =
      type === 'none'
        ? ed.noneHint
        : type === 'custom'
        ? ed.customHint
        : type === 'room'
        ? ed.roomHint
        : ed.presetHint.replace('{w}', ed.where[type] || '');
    const miss = this._slotMissing(cur);
    if (miss.length) sec.querySelector('#sh').textContent += ` ${ed.missingHint.replace('{w}', miss.join(', '))}`;
  }

  _apply() {
    if (!this._hass || !this._config) return;
    const c = this._config;
    const flags = [c.show_room_name !== false, c.show_room_icon !== false, !!c.temperature, !!c.humidity, !!c.comfort, !!c.eco, this._thermostats().length > 0, [].concat(c.window || []).length > 0, [].concat(c.cover || []).length > 0, !!c.outdoor_temperature, !!c.vent, (c.card_opacity ?? 100) < 100, Object.values(effectiveSlots(c)).map((x) => x && x.type).filter((x) => GROUP_DEFS[x] && x !== 'light').join('+')].join(',');
    const key = `${c.light_area}|${c.area_filter}|${c.climate}|${c.heat_label}|${c.mode}|${c.sensor_preset}|${c.sensor_icon !== false}|${c.font === 'custom'}|${sysTempUnit(this._hass)}|${JSON.stringify([c.labels_exclude, c.heat_exclude_labels, c.window_labels, c.window_exclude_labels, c.cover_labels, c.cover_exclude_labels, c.motion_labels, c.motion_exclude_labels])}|${flags}|${this._labelReady}|${resolveLang(this._hass)}`;
    const data = {
      ...this._formDefaults(),
      ...c,
      thermostats: this._thermostats(),
    };
    data.value_weight = String(data.value_weight);
    data.heat_label = [].concat(c.heat_label || []).filter(Boolean);
    this._forms().forEach((f) => {
      f.hass = this._hass;
      f.data = data;
    });
    this._renderBatteries();
    this._sensBox.hidden = c.mode !== 'sensor';
    this._roomBox.setTitle(this._ed().titles.room);
    this._labelsBox.setTitle(this._ed().titles.labels);
    this._labelsHint.textContent = this._ed().labelsInfo;
    this._sensBox.setTitle(this._ed().titles.sensor);
    this._climBox.setTitle(this._ed().titles.climate);
    // include_entities depends on registries as well as configuration. Rebuild when either changes.
    const registries = [this._hass.entities, this._hass.devices, this._hass.areas];
    const registriesChanged = !this._schemaRegistries || registries.some((r, i) => r !== this._schemaRegistries[i]);
    if (key !== this._schemaKey || registriesChanged) {
      this._schemaRegistries = registries;
      this._schemaKey = key;
      const s = this._schemas();
      this._formTop.schema = s.top;
      this._formRoom.schema = s.room;
      this._formSpec.schema = s.spec;
      this._formSensA.schema = s.sensA;
      this._formSensB.schema = s.sensB;
      this._formHum.schema = s.hum;
      this._formHeat.schema = s.heat;
      this._formLabels.schema = s.labels;
      this._labelsBox.hidden = !s.labels.length;
      this._formRest.schema = s.rest;
      this._formRest2.schema = s.rest2;
      this._formVent.schema = s.vent;
      this._formLook.schema = s.look;
      this._lookPanel.header = this._ed().titles.look;
      this._cardHead.textContent = this._ed().titles.style;
      this._formRest3.schema = s.rest3;
      this._formView.schema = s.view;
      this._formCard.schema = s.card;
    }

    this._renderMap();

    // Slot-Daten + Icon-Werte der gewählten festen Funktion aus der Karten-Konfiguration
    const slots = effectiveSlots(c);
    const base = { type: 'none', label: 'state', tap_action: 'more-info', hold_action: 'none', unit: 'auto', on_is_active: true, ...(slots[this._sel] || {}) };
    const iconVals = {};
    (SLOT_ICON_KEYS[base.type] || []).forEach((k) => {
      if (c[k]) iconVals[k] = c[k];
    });
    const slot = { ...base, ...iconVals };
    const sKey = `${this._sel}|${slot.type}|${slot.label}|${slot.entity}|${this._slotMissing(slot).join(',')}|${resolveLang(this._hass)}`;
    if (sKey !== this._slotKey) {
      this._slotKey = sKey;
      this._slotForm.schema = this._slotSchema(slot);
    }
    this._slotForm.hass = this._hass;
    this._slotForm.data = slot;
    this._renderColors(slot);
    this._renderDoorColors();
    this._renderBatteryColors();
    this._renderRingColors();
    this._renderRiskColors();
    this._renderNumColors();
    this._renderVentColors();
    this._renderAccent();
    this._renderStyleColors();
    this._renderAppearanceReset();
    this._renderRefill();
    this._renderLeftovers();
  }
}


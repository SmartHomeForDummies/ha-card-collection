  _groupSpecs(type) {
    if (type === 'light') return this._lightLabelSpecs();
    return [].concat(this._config?.[GROUP_DEFS[type].labels] || []).filter(Boolean).map((id) => ({ id, name: this._labelById?.[id] || id }));
  }

  _computeGroups(type) {
    const hass = this._hass;
    const area = this._config?.light_area;
    const def = GROUP_DEFS[type];
    if (!hass || !area) return [];
    const name = (id) => hass.states[id]?.attributes?.friendly_name || id;
    const sort = (list) => list.sort((a, b) => name(a).localeCompare(name(b), this._lang()));
    const excluded = new Set(this._excludeIds(type));
    const all = Object.keys(hass.entities || {}).filter((id) => {
      if (!id.startsWith(def.domain) || (def.test && !def.test(hass.states[id]))) return false;
      const e = hass.entities[id];
      if (excluded.size && entLabels(hass, id).some((l) => excluded.has(l))) return false;
      return (e?.area_id || hass.devices?.[e?.device_id]?.area_id) === area;
    });
    const specs = this._groupSpecs(type);
    if (!specs.length) return [{ name: null, ids: sort(all) }];
    const used = new Set();
    const groups = [];
    specs.forEach((spec) => {
      const g = all.filter((id) => !used.has(id) && entLabels(hass, id).includes(spec.id));
      g.forEach((id) => used.add(id));
      if (g.length) groups.push({ name: spec.name, ids: sort(g) });
    });
    return groups;
  }

  // Entitäten der Gruppe im Raum, nach Labels gruppiert; die Suche läuft nur bei Änderungen an Registry oder Konfiguration
  _groups(type) {
    const hass = this._hass;
    if (!hass || !this._config?.light_area) return [];
    const groups = this._memo(`group:${type}`, [hass.entities, hass.devices, this._config, this._labelsReady, this._lang()], () => this._computeGroups(type));
    const st = hass.states;
    return groups.map((g) => ({ name: g.name, ids: g.ids.filter((id) => st[id]) })).filter((g) => g.ids.length);
  }

  _groupIds(type) {
    return this._groups(type).flatMap((g) => g.ids);
  }

  // Zustandsobjekte, die ein Neuaufbau der Karte beachten muss (bei Szenen auch deren Entitäten)
  _groupRefs(type) {
    const st = this._hass.states;
    const ids = this._groupIds(type);
    return type === 'scene' ? [...ids, ...ids.flatMap((id) => [].concat(st[id]?.attributes?.entity_id || []))] : ids;
  }

  // Der Zustand einer Szene ist der Zeitpunkt der letzten Aktivierung. Aktiv = zuletzt aktivierte Szene, deren Entitäten sich seitdem nicht mehr geändert haben.
  _sceneInfo() {
    const st = this._hass.states;
    const ids = this._groupIds('scene');
    let active = null;
    let best = -Infinity;
    ids.forEach((id) => {
      const at = Date.parse(st[id].state);
      if (!isFinite(at) || at <= best) return;
      const members = [].concat(st[id].attributes?.entity_id || []).map((m) => st[m]).filter(Boolean);
      if (!members.length) return;
      if (members.some((m) => Date.parse(m.last_updated) > at + SCENE_GRACE_MS)) return;
      active = id;
      best = at;
    });
    return { ids, active };
  }

  // Leistung: Summe aller gültigen Werte in Watt (NaN, wenn kein Sensor einen Wert liefert)
  _powerInfo() {
    const st = this._hass.states;
    const ids = this._groupIds('power');
    const items = ids.map((id) => ({ id, w: toWatt(st[id]) })).filter((x) => isFinite(x.w));
    return { ids, items, total: items.length ? items.reduce((a, x) => a + x.w, 0) : NaN };
  }

  // Sensor-Modus: Messwert, Quelle und Anzeige des Rings (Leistung: Summe der Leistungssensoren des Raums)
  _sensorInfo() {
    const v = this._config;
    const st = this._hass.states;
    const lang = this._lang();
    const key = SENSOR_PRESETS[v.sensor_preset] ? v.sensor_preset : 'temperature';
    const id = { temperature: v.temperature, humidity: v.humidity, co2: v.sensor_entity, custom: v.sensor_entity }[key] || '';
    const e = id ? st[id] : null;
    const places = (x, d) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString(lang === 'de' ? 'de-DE' : 'en-GB', { maximumFractionDigits: d });
    let val = NaN;
    let num = '–';
    let unit = '';
    if (key === 'power') {
      val = this._powerInfo().total;
      [num, unit = ''] = fmtPower(val, 'auto', lang).split(' ');
    } else if (e && isNum(e.state)) {
      // Temperatur in der Systemeinheit (°C oder °F), damit Skala und Farben passen
      val = key === 'temperature' ? tempOf(this._hass, id) : Number(e.state);
      unit = key === 'temperature' ? sysTempUnit(this._hass) : e.attributes?.unit_of_measurement || '';
      num = key === 'temperature' ? fmt(val, lang) : places(val, key === 'custom' ? 1 : 0);
    }
    const name = key === 'custom' ? e?.attributes?.friendly_name || '' : this._t(`sensor_${key}`);
    return { key, P: SENSOR_PRESETS[key], id, e, val, ok: isFinite(val), num, unit, name };
  }

  // Batterien im Raum: Prozentwerte (nur Einheit %), niedrigster Stand und Zahl der Geräte unter der ersten Grenze der Batteriefarben
  _batteryGroupInfo() {
    const st = this._hass.states;
    const ids = this._groupIds('battery');
    const items = ids.map((id) => {
      const e = st[id];
      const ok = isNum(e.state) && [undefined, '%'].includes(e.attributes?.unit_of_measurement);
      return { id, ok, value: ok ? Number(e.state) : NaN };
    });
    const known = items.filter((x) => x.ok);
    const lowest = known.reduce((m, x) => (!m || x.value < m.value ? x : m), null);
    const weak = known.filter((x) => batteryHit(x.value, this._config)).length;
    return { ids, items, lowest, weak, min: lowest ? lowest.value : NaN };
  }


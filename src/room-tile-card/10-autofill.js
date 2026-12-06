// Entitäten eines Bereichs (direkt oder über das Gerät zugeordnet)
const entitiesInArea = (hass, areaId) => {
  const out = new Set();
  Object.entries(hass?.entities || {}).forEach(([id, ent]) => {
    const a = ent.area_id || hass.devices?.[ent.device_id]?.area_id;
    if (a === areaId) out.add(id);
  });
  return out;
};

// Labels einer Entität: die eigenen und die ihres Geräts (Labels an Bereichen zählen nicht)
const entLabels = (hass, id) => {
  const e = hass?.entities?.[id];
  const d = e?.device_id ? hass?.devices?.[e.device_id] : null;
  return [...(e?.labels || []), ...(d?.labels || [])];
};

// Befüllt leere Felder anhand eines Bereichs (gesetzte Werte bleiben). labelId: Heizungs-Label (oder Liste) für Zeitplan und Automation.
// Entitäten mit Ausschluss-Labels (labels_exclude, für Thermostat-Entitäten zusätzlich heat_exclude_labels) werden nicht vorgeschlagen;
// für Fenster/Türen, Beschattung und Melder gelten zusätzlich deren eigene Einschluss- und Ausschluss-Labels.
const autoFillFromArea = (hass, cfg, labelId, prevArea, opts = {}) => {
  if (!hass || !cfg.light_area) return cfg;
  const entities = hass.entities || {};
  const states = hass.states || {};
  const inArea = entitiesInArea(hass, cfg.light_area);
  const excl = new Set([].concat(cfg.labels_exclude || []).filter(Boolean));
  const heatExcl = new Set([...excl, ...[].concat(cfg.heat_exclude_labels || []).filter(Boolean)]);
  const heatIds = [].concat(labelId || []).filter(Boolean);
  const labeled = (id, set) => set.size > 0 && entLabels(hass, id).some((l) => set.has(l));
  const grpOk = (id, grp) => {
    const inc = new Set([].concat(cfg[`${grp}_labels`] || []).filter(Boolean));
    const ex = new Set([...excl, ...[].concat(cfg[`${grp}_exclude_labels`] || []).filter(Boolean)]);
    return !labeled(id, ex) && (!inc.size || labeled(id, inc));
  };
  const pick = (domain, classes, grp) =>
    Object.keys(entities)
      .filter((id) => inArea.has(id) && id.split('.')[0] === domain && states[id])
      .filter((id) => (grp ? grpOk(id, grp) : !labeled(id, domain === 'climate' ? heatExcl : excl)))
      .filter((id) => !classes || classes.includes(states[id].attributes?.device_class))
      .sort();
  const out = { ...cfg };

  // Raumwechsel (oder „Entitäten dem Raum neu zuordnen“): Entitäten, die zu einem anderen Raum gehören, werden durch die des neuen Raums ersetzt.
  // Entitäten ohne Raum (z. B. Außentemperatur, Zeitplan) bleiben; hat der neue Raum keinen Thermostat bzw. kein Tor, bleibt die bisherige Auswahl.
  // Beim Neuzuordnen bleiben Entitäten des gewählten Raums und ausdrücklich gewählte Entitäten ohne Raum erhalten.
  const replace = !!opts.replace;
  if (replace || (prevArea && prevArea !== cfg.light_area)) {
    const areaOf = (id) => entities[id]?.area_id || hass.devices?.[entities[id]?.device_id]?.area_id || null;
    const fits = (id) => inArea.has(id) || !areaOf(id);
    const trimmed = new Set();
    // Beim Neuzuordnen fallen auch bereits gewählte Entitäten weg, die Ausschluss-Labels tragen oder (bei Fenstern, Beschattung, Melder) kein verlangtes Einschluss-Label haben
    const heatKeys = new Set(['schedule_enabled', 'schedule', 'comfort', 'eco']);
    const grpKeys = new Set(['window', 'cover', 'motion']);
    const blocked = (key, id) => replace && (grpKeys.has(key) ? !grpOk(id, key) : labeled(id, heatKeys.has(key) ? heatExcl : excl));
    const drop = (key) => {
      if (out[key] === undefined) return;
      const all = [].concat(out[key]).filter(Boolean);
      const keep = all.filter((id) => fits(id) && !blocked(key, id));
      if (keep.length !== all.length) trimmed.add(key);
      if (!keep.length) delete out[key];
      else out[key] = Array.isArray(out[key]) ? keep : keep[0];
    };
    const garage = out.mode === 'garage';
    if (garage) {
      if (pick('cover', ['garage', 'gate']).length) drop('door');
    }
    // Thermostate: im Thermostat-Modus durch die des neuen Raums ersetzen (ohne Thermostat im neuen Raum bleibt die Auswahl), in anderen Modi nur die falschen entfernen
    if (!isThermo(out) || pick('climate').length) {
      const old = [out.climate, ...[].concat(out.climates || [])].filter(Boolean);
      const left = old.filter((id) => fits(id) && !(replace && labeled(id, heatExcl)));
      delete out.climate;
      delete out.climates;
      if (left[0]) out.climate = left[0];
      if (left.length > 1) out.climates = left.slice(1);
      if (out.batteries) {
        const b = Object.fromEntries(Object.entries(out.batteries).filter(([cid]) => left.includes(cid)));
        if (Object.keys(b).length) out.batteries = b;
        else delete out.batteries;
      }
    }
    ['window', 'cover', 'motion', 'temperature', 'humidity', 'sensor_entity'].forEach((k) => drop(k));
    ['schedule_enabled', 'schedule', 'comfort', 'eco', 'vent'].forEach((k) => drop(k));
    // Eigene Entitäten in Slots, die zum bisherigen Raum gehören, entfallen (der Slot bleibt leer)
    if (out.slots && typeof out.slots === 'object') {
      out.slots = Object.fromEntries(
        Object.entries(out.slots).map(([k, sl]) => {
          if (!sl || !sl.entity || fits(sl.entity)) return [k, sl];
          const { entity, ...rest } = sl;
          return [k, rest];
        })
      );
    }
    // Listenfelder mit verbliebener eigener Auswahl: Entitäten des neuen Raums ergänzen
    const merge = (key, list) => {
      if (!trimmed.has(key) || out[key] === undefined || !list.length) return;
      out[key] = [...new Set([...[].concat(out[key]), ...list])];
    };
    merge('window', pick('binary_sensor', OPENING_CLASSES, 'window'));
    if (!garage) merge('cover', pick('cover', null, 'cover'));
    merge('motion', pick('binary_sensor', MOTION_CLASSES, 'motion'));
  }

  const garage = out.mode === 'garage';
  if (garage) {
    const doors = pick('cover', ['garage', 'gate']);
    if (!out.door && doors[0]) out.door = doors[0];
  } else if (isThermo(out)) {
    const climatesInArea = pick('climate');
    if (!out.climate && climatesInArea[0]) out.climate = climatesInArea[0];
    if (!out.climates) {
      const extra = climatesInArea.filter((id) => id !== out.climate);
      if (extra.length) out.climates = extra;
    }
  }
  if (!out.window) {
    const l = pick('binary_sensor', OPENING_CLASSES, 'window');
    if (l.length) out.window = l;
  }
  if (!out.cover && !garage) {
    const l = pick('cover', null, 'cover');
    if (l.length) out.cover = l;
  }
  if (!out.motion) {
    const l = pick('binary_sensor', MOTION_CLASSES, 'motion');
    if (l.length) out.motion = l;
  }
  if (!out.temperature) {
    const l = pick('sensor', ['temperature']);
    if (l[0]) out.temperature = l[0];
  }
  if (!out.humidity) {
    const l = pick('sensor', ['humidity']);
    if (l[0]) out.humidity = l[0];
  }
  // Sensor-Modus mit CO₂: der Sensor des Bereichs wird vorgeschlagen
  const sensorClass = out.mode === 'sensor' ? presetOf(out).device_class : null;
  if (sensorClass && !out.sensor_entity) {
    const l = pick('sensor', [sensorClass]);
    if (l[0]) out.sensor_entity = l[0];
  }
  // Heizplan-Automation und Zeitplan über das Heizungs-Label
  if (heatIds.length && isThermo(out)) {
    const withLabel = (domain, restrictArea) =>
      Object.keys(entities).filter(
        (id) =>
          id.split('.')[0] === domain &&
          states[id] &&
          entLabels(hass, id).some((l) => heatIds.includes(l)) &&
          !labeled(id, heatExcl) &&
          (!restrictArea || inArea.has(id))
      );
    if (!out.schedule_enabled) {
      const l = withLabel('automation', true);
      if (l[0]) out.schedule_enabled = l[0];
    }
    if (!out.schedule) {
      const l = withLabel('schedule', false);
      if (l[0]) out.schedule = l[0];
    }
  }
  return out;
};

// Startkonfiguration für den Karten-Picker: der Raum mit Thermostat und den meisten passenden Entitäten führt, alles Weitere kommt aus dem Raum
const roomStubConfig = (hass) => {
  const empty = { light_area: '', area_filter: true, climate: '' };
  const states = hass?.states || {};
  const entities = hass?.entities || {};
  const usable = (id) => states[id] && !['unavailable', 'unknown'].includes(states[id].state);
  const rooms = Object.keys(hass?.areas || {}).map((areaId) => {
    const ids = [...entitiesInArea(hass, areaId)].filter(usable);
    const dom = (d, cls) => ids.filter((id) => id.split('.')[0] === d && (!cls || cls.includes(states[id].attributes?.device_class))).length;
    const climates = dom('climate');
    const score = dom('binary_sensor', OPENING_CLASSES) * 2 + dom('cover') + dom('binary_sensor', MOTION_CLASSES) + dom('light') + dom('sensor', ['temperature', 'humidity']);
    return { areaId, climates, score, name: String(hass.areas[areaId]?.name || areaId) };
  });
  const best = rooms.filter((r) => r.climates).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))[0];
  if (best) return autoFillFromArea(hass, { light_area: best.areaId, area_filter: true }, DEFAULT_LABELS[resolveLang(hass)].heat.toLowerCase());
  // Kein Raum mit Thermostat: wenigstens einen Thermostat vorbelegen
  const climate = Object.keys(states).filter((id) => id.startsWith('climate.') && usable(id)).sort()[0];
  return climate ? { ...empty, climate } : empty;
};


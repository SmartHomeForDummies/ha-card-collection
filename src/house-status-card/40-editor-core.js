class ShfdHouseStatusCardEditor extends HTMLElement {
  setConfig(config) { this._config = { ...config }; this._draw(); }
  set hass(hass) { this._hass = hass; if (this._form) this._form.hass = hass; else this._draw(); }

  _roomsTitle() {
    const h = this._hass, inc = arr(this._config?.rooms).length, exc = arr(this._config?.rooms_exclude).length;
    const v = inc ? ed(h, "rooms_n", { n: inc }) : exc ? ed(h, "rooms_x", { n: exc }) : ed(h, "rooms_all");
    return `${ed(h, "e_rooms_title")}: ${v}`;
  }

  _devEntities(dev) {
    const h = this._hass;
    return Object.keys(h.entities || {}).filter((id) => h.entities[id].device_id === dev && !h.entities[id].hidden && h.states[id]);
  }

  // Geräte-IDs aus der Konfiguration, die es in Home Assistant nicht mehr gibt (z. B. nach dem erneuten Einrichten einer Integration)
  _missingDevices() {
    const h = this._hass, c = this._config || {};
    if (!h?.devices || !Object.keys(h.devices).length) return [];
    const out = arr(c.appliance_devices).filter((d) => !h.devices[d]).map((id) => ({ id, where: ed(h, "sec_appliances") }));
    if (c.station_device && !h.devices[c.station_device]) out.push({ id: c.station_device, where: ed(h, "e_station_device") });
    if (c.energy_device && !h.devices[c.energy_device]) out.push({ id: c.energy_device, where: ed(h, "e_energy_device") });
    return out;
  }

  // Auswahl für die Statuswerte: Optionen des Status-Sensors plus die aktuell eingestellten Werte
  _stateOptions(dev, k) {
    const h = this._hass, ro = resolveAppliance(h, this._devEntities(dev), dev, this._config), st = ro.status ? h.states[ro.status] : null;
    const opts = [...arr(st?.attributes?.options), ...arr(this._config?.appliance_map?.[dev]?._states?.[k] ?? DEF_STATES[k])];
    return [...new Set(opts.map(String))];
  }

  _autoIcon(dev) {
    const h = this._hass, d = h.devices?.[dev], ro = resolveAppliance(h, this._devEntities(dev), dev, this._config);
    return applianceIcon(d?.name_by_user || d?.name || "", !!ro.temp);
  }


  // Das Slot-Formular enthält Slot-Eigenschaften und die Icon-Felder der festen Funktionen.
  // Die Icon-Felder gehören zur Karten-Konfiguration (icon_window usw.), alles andere zum Slot.
  _onSlot(val) {
    const slot = {};
    const cfg = { ...this._config };
    // Farben je Zustand und Farbbereiche gelten nur für die gewählte Funktion und Entität
    const prev = effectiveSlots(cfg)[this._sel] || {};
    const sameEntity = prev.entity === val.entity && (prev.type || 'none') === (val.type || 'none');
    Object.entries(val).forEach(([k, x]) => {
      const empty = x === '' || x === undefined || x === null || (Array.isArray(x) && !x.length);
      if (DEFAULT_ICONS[k] !== undefined) {
        if (empty) delete cfg[k];
        else cfg[k] = x;
        return;
      }
      if (!empty) slot[k] = x;
    });
    if (!slot.type) slot.type = 'none';
    // Standardwerte nicht speichern; Beschriftung und Aktionen gibt es nur bei eigenen Entitäten
    Object.entries(SLOT_FORM_DEFAULTS).forEach(([k, d]) => {
      if (slot.type !== 'custom' || slot[k] === d) delete slot[k];
    });
    if (slot.type !== 'custom') delete slot.label_text;
    if (slot.type !== 'power' || slot.unit === 'auto') delete slot.unit;
    if (slot.type !== 'media' || slot.on_is_active !== false) delete slot.on_is_active;
    if (!sameEntity) ['state_colors', 'ranges'].forEach((k) => delete slot[k]);
    const slots = JSON.parse(JSON.stringify(effectiveSlots(cfg)));
    slots[this._sel] = slot;
    this._config = { ...cfg, slots };
    this._fire();
    this._apply();
  }

  // Zustände einer Entität: feste Liste der Domain, Attribut options / hvac_modes, vorhandene Farben, aktueller Zustand.
  // Bei Textsensoren ohne Liste kommen die Zustände der letzten 7 Tage aus dem Verlauf dazu.
  _statesFor(id, own = this._config?.slots?.[this._sel]?.state_colors) {
    const e = id && this._hass?.states?.[id];
    if (!e) return [];
    const dom = id.split('.')[0];
    const a = e.attributes || {};
    const list = [
      ...(a.options || a.hvac_modes || a.operation_list || a.preset_modes || DOMAIN_STATES[dom] || []),
      ...Object.keys(own || {}),
      ...(this._hist?.[id] || []),
      e.state,
      'unavailable',
      'unknown',
    ];
    const noList = !(a.options || a.hvac_modes || a.operation_list || DOMAIN_STATES[dom]);
    if (noList && ['sensor', 'input_text', 'text'].includes(dom) && !this._numeric(e) && !this._histLoading?.[id]) this._loadHistory(id);
    return [...new Set(list.map(String))];
  }

  // Zahlen (mit Einheit oder state_class) bekommen Schwellwerte, alles andere Farben je Zustand
  _numeric(e) {
    return !!e && (isNum(e.state) || !!e.attributes?.unit_of_measurement || !!e.attributes?.state_class);
  }

  async _loadHistory(id) {
    this._histLoading = { ...(this._histLoading || {}), [id]: true };
    try {
      const end = new Date();
      const res = await this._hass.callWS({
        type: 'history/history_during_period',
        start_time: new Date(end.getTime() - 7 * 86400000).toISOString(),
        end_time: end.toISOString(),
        entity_ids: [id],
        include_start_time_state: true,
        significant_changes_only: false,
        minimal_response: true,
        no_attributes: true,
      });
      const states = (res?.[id] || []).map((x) => x.s ?? x.state).filter((x) => x !== undefined && x !== null && x !== '');
      this._hist = { ...(this._hist || {}), [id]: [...new Set(states.map(String))] };
      this._slotKey = null;
      this._apply();
    } catch (err) {
      /* ohne Verlauf bleiben nur die bekannten Zustände */
    }
  }

  // "Standardfarbe" wird nur gebraucht, solange ein Zustand ohne eigene Farbe auftreten kann.
  // Bei geschlossener Zustandsmenge (Liste der Domain bzw. options) und Farben für alle echten Zustände entfällt sie.
  _stdColorHidden(slot) {
    const e = this._hass?.states?.[slot.entity];
    if (!e || this._numeric(e)) return false;
    const a = e.attributes || {};
    if (!(a.options || a.hvac_modes || a.operation_list || DOMAIN_STATES[slot.entity.split('.')[0]])) return false;
    const real = this._statesFor(slot.entity).filter((x) => !['unavailable', 'unknown'].includes(x));
    return real.length > 0 && real.every((x) => rawStateColor(slot.state_colors, x));
  }

  _accentRgb() {
    return toRgb(this._config?.accent) || toRgb(DEFAULT_ACCENT);
  }

  // Standardfarbe eines Zustands als [r, g, b]
  _stateDefault(slot, key) {
    if (STATE_DEFS[slot.type]) {
      const hex = STATE_DEFAULTS[slot.type][key];
      return hex ? toRgb(hex) : this._accentRgb();
    }
    return INACTIVE_STATES.includes(key) ? toRgb(HEX.muted) : toRgb(slot.color) || this._accentRgb();
  }

  // Anzeigename eines Zustands im Editor
  _stateLabel(slot, key) {
    const own = this._ed().stateNames[slot.type]?.[key];
    if (own) return own;
    const ent = this._hass?.states?.[slot.entity];
    let txt = key;
    try {
      if (ent && this._hass.formatEntityState && !['unavailable', 'unknown'].includes(key)) txt = this._hass.formatEntityState(ent, key);
    } catch (err) {
      /* Rohwert bleibt */
    }
    return txt && txt !== key ? `${txt} (${key})` : key;
  }

  // Bausteine der Farbbereiche: Wert setzen/entfernen, Zustandsfarbe in einer Zuordnung, mehrere Werte entfernen, Farbbereiche speichern.
  // mut ist _mutCfg (Karte) oder _mutSlot (Symbol); on/off gelten auch als true/false (YAML).
  _put(key, mut = this._mutCfg) {
    return (hex) =>
      mut.call(this, (o) => {
        if (hex) o[key] = hex;
        else delete o[key];
      });
  }

  _putMap(key, state, mut = this._mutCfg) {
    return (hex) =>
      mut.call(this, (o) => {
        const m = { ...(o[key] || {}) };
        [state, state === 'on' ? 'true' : state === 'off' ? 'false' : null].forEach((k) => k && delete m[k]);
        if (hex) m[state] = hex;
        if (Object.keys(m).length) o[key] = m;
        else delete o[key];
      });
  }

  _clear(keys, mut = this._mutCfg) {
    return () => mut.call(this, (o) => keys.forEach((k) => delete o[k]));
  }

  // Sortiert, ohne Zeilen ohne Zahl; leer = Eintrag entfällt (keepEmpty: leere Liste bleibt, isDefault: Standard wird nicht gespeichert)
  _rows(key, dir, { mut = this._mutCfg, keepEmpty = false, isDefault } = {}) {
    return (list) =>
      mut.call(this, (o) => {
        const valid = list.filter((r) => isNum(r.lim));
        const out = valid.map((r) => ({ [dir]: Number(r.lim), ...(r.color ? { color: r.color } : {}) })).sort((a, b) => a[dir] - b[dir]);
        if ((isDefault && isDefault(valid)) || (!out.length && !keepEmpty)) delete o[key];
        else o[key] = out;
      });
  }

  _button(parent, label, fn) {
    const b = mk('button', 'cbtn wide', label);
    b.type = 'button';
    b.addEventListener('click', fn);
    parent.append(b);
    return b;
  }

  // Bereich nur neu aufbauen, wenn sich Sichtbarkeit, Eingaben oder Sprache ändern
  _section(box, cache, show, deps, build) {
    box.hidden = !show;
    const key = JSON.stringify([show, ...deps, resolveLang(this._hass)]);
    if (key === this[cache]) return;
    this[cache] = key;
    box.replaceChildren();
    if (show) build(this._ed());
  }

  // Farbe je Zustand in einer Zuordnung (Tor, Ring, Fenster-Warnung)
  _stateMap(box, cache, o) {
    const c = this._config;
    this._section(box, cache, o.show, [c[o.key] || null, ...(o.deps || [])], (ed) => {
      const map = c[o.key];
      const changed = !!(map && Object.keys(map).length);
      const body = this._detail(box, o.id, o.title(ed), changed);
      body.append(mk('div', 'hint', o.info(ed)));
      Object.entries(o.defs).forEach(([k, def]) => body.append(this._colorRow(o.label(ed, k), rawStateColor(map, k), toRgb(def), this._putMap(o.key, k))));
      if (changed) this._button(body, o.reset(ed), this._clear([o.key]));
    });
  }

  // Ausklappbarer Block für Farben; der Zustand (offen/zu) bleibt beim Neuaufbau erhalten
  // Aufklappbarer Bereich im Stil der Home-Assistant-Blöcke (ha-expansion-panel); ohne diese Komponente ein einfaches details-Element
  _panel(id, title, expanded = false) {
    const body = mk('div', 'cbody');
    const remember = (open) => {
      this._open = { ...(this._open || {}), [id]: !!open };
    };
    let el;
    if (customElements.get('ha-expansion-panel')) {
      el = document.createElement('ha-expansion-panel');
      el.outlined = true;
      el.header = title;
      el.expanded = expanded;
      el.addEventListener('expanded-changed', (e) => {
        e.stopPropagation();
        remember(e.detail?.expanded ?? el.expanded);
      });
      el.append(body);
      el.setTitle = (t) => {
        el.header = t;
      };
    } else {
      el = mk('details', 'cdet');
      el.open = expanded;
      const sum = mk('summary', '', title);
      el.addEventListener('toggle', () => remember(el.open));
      el.append(sum, body);
      el.setTitle = (t) => {
        sum.textContent = t;
      };
    }
    return { el, body };
  }

  _detail(box, id, title, changed = false) {
    const { el, body } = this._panel(id, changed ? `${title} ${this._ed().changed}` : title, !!this._open?.[id]);
    box.append(el);
    return body;
  }


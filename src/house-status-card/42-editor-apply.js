  _rgb(css) {
    const parse = (v) => {
      v = String(v || "").trim();
      let m = v.match(/^#([0-9a-f]{3}|[0-9a-f]{6})([0-9a-f]{2})?$/i);
      if (m) { const x = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1]; return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16)); }
      m = v.match(/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/i);
      return m ? [m[1], m[2], m[3]].map((n) => Math.round(Number(n))) : null;
    };
    const vm = String(css).match(/^var\(\s*(--[\w-]+)\s*,\s*(.+)\)$/);
    if (!vm) return parse(css);
    let live = "";
    // Theme-Variablen können je nach Dashboard auf einem anderen Element liegen als :root.
    // Deshalb zuerst am Editor selbst suchen, dann an home-assistant, zuletzt am Dokument.
    const hosts = [this?.isConnected ? this : null, document.querySelector("home-assistant"), document.documentElement].filter(Boolean);
    for (const el of hosts) {
      try { live = getComputedStyle(el).getPropertyValue(vm[1]).trim(); } catch (_) { live = ""; }
      if (live) break;
    }
    return parse(live) || parse(vm[2]);
  }

  _defColor(cat, key, design) {
    const P = PALETTE[design] || PALETTE.dark, T = TILE_ACTIVE[cat], vn = T ? (T.match(/--(hrc-)?([a-z]+)/) || [])[2] : "";
    const name = key === "active" ? (vn === "acc" ? "acc" : vn || "open") : key === "idle" ? "muted" : key;
    return this._rgb(P[name] || PALETTE.dark[name] || "#888888") || this._rgb(PALETTE.dark[name] || "#888888");
  }

  // Vom Energiegerät erkannte Entitäten (für Vorbelegung und Hinweise)
  _energyAuto() {
    const h = this._hass, dev = this._config?.energy_device;
    if (!dev || !h) return { ...energyAuto({}), cap: 0, m: {} };
    const m = detectEnergy(h, this._devEntities(dev).filter((id) => id.startsWith("sensor.")));
    return { ...energyAuto(m), cap: m.capacity ? Math.round((kwhOf(entState(h, m.capacity)) || 0) * 100) / 100 : 0, m };
  }

  _help(s) {
    const n = (s.name || "").replace(/^ap_\d+_/, "ap_"), k = "h_" + n, v = ed(this._hass, k);
    return v === k ? "" : v;
  }

  _label(s) {
    const h = this._hass, n = s.name || "";
    const am = n.match(/^ap_(\d+)_(.+)$/);
    if (am) return ed(h, am[2] === "all" ? "e_ap_all" : "ap_" + am[2]);
    const bm = n.match(/^blk_(\d+)$/);
    if (bm) return ed(h, "e_blk_n", { n: bm[1] });
    const pm = n.match(/^pos_(\d+)$/);
    if (pm) { const i = Number(pm[1]) - 1, cs = this._cols(); return ed(h, "e_pos_rc", { r: Math.floor(i / cs) + 1, c: (i % cs) + 1 }); }
    const cm = n.match(/^(?:col|ico)_([a-z]+)_([a-z]+)$/);
    if (cm && CATS.includes(cm[1])) return ed(h, "sl_" + cm[1] + "_" + cm[2]);
    const m = n.match(/^(\w+?)_(exclude_)?labels$/);
    if (m && CATS.includes(m[1])) return `${catTitle(h, m[1])}: ${ed(h, m[2] ? "e_exc" : "e_inc")}`;
    return n.startsWith("st_") ? tr(h, n) : ed(h, "e_" + n);
  }

  _draw() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (e) => {
        const next = { ...this._config, ...e.detail.value };
        if (STATION_KEYS.some((k) => k in e.detail.value)) {
          if ((next.station_device || "") !== (this._config.station_device || "")) STATION_KEYS.forEach((k) => delete next[k]);
          else {
            const auto = next.station_device ? detectStation(this._hass, next.station_device) : {};
            for (const k of STATION_KEYS) { const v = next[k] || "", a = auto[k] || ""; if (v === a) delete next[k]; else next[k] = v || "-"; }
          }
        }
        if (ENERGY_FIELDS.some((k) => k in e.detail.value) || "energy_device" in e.detail.value) {
          if ((next.energy_device || "") !== (this._config.energy_device || "")) { ENERGY_FIELDS.forEach((k) => delete next[k]); delete next.battery_capacity; delete next.grid_power_invert; delete next.battery_power_invert; }
          else {
            const auto = this._energyAuto();
            const same = (a, b) => (Array.isArray(a) || Array.isArray(b) ? arr(a).join("|") === arr(b).join("|") : (a || "") === (b || ""));
            for (const k of ENERGY_FIELDS) {
              const v = next[k], a = auto[k];
              const empty = Array.isArray(v) ? v.length === 0 : !v;
              if (!next.energy_device) { if (empty) delete next[k]; }
              else if (same(v, a)) delete next[k];
              else if (empty) { if (arr(a).length && a) next[k] = k === "solar_power" ? ["-"] : "-"; else delete next[k]; }
            }
            if (!(Number(next.battery_capacity) > 0) || Math.abs(Number(next.battery_capacity) - auto.cap) < 0.005) delete next.battery_capacity;
          }
        }
        const oldDevs = arr(this._config.appliance_devices), newDevs = arr(next.appliance_devices), apKeys = Object.keys(next).filter((k) => /^ap_\d+_/.test(k));
        if (apKeys.length) {
          const map = {};
          oldDevs.forEach((dev, i) => {
            if (!newDevs.includes(dev)) return;
            const auto = detectAppliance(this._hass, this._devEntities(dev)), ov = { ...(this._config.appliance_map?.[dev] || {}) };
            if (!(`ap_${i}_all` in next)) { if (this._config.appliance_map?.[dev]) map[dev] = this._config.appliance_map[dev]; return; }
            for (const role of APP_ROLES) {
              const v = next[`ap_${i}_${role}`] || "", a = auto[role] || "";
              if (v === a) delete ov[role]; else ov[role] = v;
            }
            if (next[`ap_${i}_all`]) ov._all = true; else delete ov._all;
            if (STATE_LISTS.some((k) => `ap_${i}_st_${k}` in next)) {
              const stov = {};
              for (const k of STATE_LISTS) {
                const val = arr(next[`ap_${i}_st_${k}`]).map(String), norm = (a) => a.map((x) => x.toLowerCase()).sort().join("|");
                if (norm(val) !== norm(DEF_STATES[k])) stov[k] = val;
              }
              if (Object.keys(stov).length) ov._states = stov; else delete ov._states;
            }
            if (`ap_${i}_icon` in next) { const ic = String(next[`ap_${i}_icon`] || ""); if (ic && ic !== this._autoIcon(dev)) ov._icon = ic; else delete ov._icon; }
            if (Object.keys(ov).length) map[dev] = ov;
          });
          apKeys.forEach((k) => delete next[k]);
          next.appliance_map = map;
          if (!Object.keys(map).length) delete next.appliance_map;
        }
        const blkKeys = Object.keys(next).filter((k) => /^blk_\d+$/.test(k));
        if (blkKeys.length) {
          const old = orderOf(this._config?.section_order), nw = blkKeys.map((_, i) => next["blk_" + (i + 1)] || old[i]);
          const ci = nw.findIndex((v, k) => v !== old[k]), cj = ci < 0 ? -1 : old.findIndex((v, k) => k !== ci && v === nw[ci]);
          if (cj >= 0) nw[cj] = old[ci];
          const ord = orderOf(nw);
          blkKeys.forEach((k) => delete next[k]);
          if (ord.every((v, i) => v === SECTIONS[i])) delete next.section_order; else next.section_order = ord;
        }
        if (next.apply_preset && PRESETS[next.apply_preset] && next.apply_preset !== activePreset(this._config)) {
          for (const k of PRESET_KEYS) delete next[k];
          Object.assign(next, JSON.parse(JSON.stringify(PRESETS[next.apply_preset])));
        }
        delete next.apply_preset;
        for (const k of [...PRESET_KEYS, "update_interval"]) if (next[k] === DEFAULTS[k]) delete next[k];
        const posKeys = Object.keys(next).filter((k) => /^pos_\d+$/.test(k));
        if (posKeys.length) {
          // Wird eine bereits belegte Kachel gewählt, tauschen beide Positionen ihre Kacheln
          const old = this._layoutNow(), lay = posKeys.map((_, i) => (next["pos_" + (i + 1)] === "none" ? "" : next["pos_" + (i + 1)] || ""));
          const i = lay.findIndex((v, k) => v !== (old[k] || "")), j = i < 0 || !lay[i] ? -1 : old.findIndex((v, k) => k !== i && v === lay[i]);
          if (j >= 0) lay[j] = old[i] || "";
          next.layout = normLayout(lay); next.layout_v = LAYOUT_V;
          posKeys.forEach((k) => delete next[k]);
        }
        const dsg = next.design || DEFAULTS.design;
        for (const k of Object.keys(next)) {
          const cm = k.match(/^col_([a-z]+)_([a-z]+)$/);
          if (cm && CATS.includes(cm[1])) { const d = this._defColor(cm[1], cm[2], dsg), v = next[k]; if (d && Array.isArray(v) && v.length === 3 && v.every((n, i) => Math.round(n) === d[i])) delete next[k]; }
          const im = k.match(/^ico_([a-z]+)_([a-z]+)$/);
          if (im && CATS.includes(im[1]) && next[k] === TILE_ICONS[im[1]]?.[im[2]]) delete next[k];
        }
        for (const k of Object.keys(next)) {
          const v = next[k];
          if (v === undefined || v === "" || v === null || (Array.isArray(v) && !v.length)) delete next[k];
        }
        this._config = next;
        this._draw();
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: next }, bubbles: true, composed: true }));
      });
      this._warn = document.createElement("div");
      this.appendChild(this._warn);
      this.appendChild(this._form);
      this._actions = document.createElement("div");
      this._actions.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;padding:12px 0 4px";
      this._resetBtns = [["col_", "e_reset_colors"], ["ico_", "e_reset_icons"], ["accent", "e_reset_accent"]].map(([prefix, key]) => {
        const b = document.createElement("ha-button");
        b.setAttribute("appearance", "outlined");
        b.addEventListener("click", () => {
          if (b.hasAttribute("disabled")) return;
          const next = { ...this._config };
          for (const k of Object.keys(next)) if (k.startsWith(prefix)) delete next[k];
          this._config = next;
          this._draw();
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: next }, bubbles: true, composed: true }));
        });
        this._actions.appendChild(b);
        return { b, prefix, key };
      });
      this.appendChild(this._actions);
    }
    this._warn.textContent = "";
    for (const m of this._missingDevices()) {
      const al = document.createElement("ha-alert");
      al.setAttribute("alert-type", "error");
      al.textContent = ed(this._hass, "e_dev_missing", { w: m.where, id: m.id });
      this._warn.appendChild(al);
    }
    for (const { b, prefix, key } of this._resetBtns) {
      b.textContent = ed(this._hass, key);
      if (Object.keys(this._config).some((k) => k.startsWith(prefix))) b.removeAttribute("disabled"); else b.setAttribute("disabled", "");
    }
    this._form.hass = this._hass;
    this._form.schema = this._schema();
    const lay = this._layoutNow(), pos = {};
    lay.forEach((v, i) => { pos["pos_" + (i + 1)] = v || "none"; });
    const apd = {};
    arr(this._config.appliance_devices).forEach((dev, i) => {
      const r = resolveAppliance(this._hass, this._devEntities(dev), dev, this._config);
      apd[`ap_${i}_all`] = !!this._config.appliance_map?.[dev]?._all;
      for (const role of APP_ROLES) apd[`ap_${i}_${role}`] = r[role] || "";
      const ovs = this._config.appliance_map?.[dev] || {};
      for (const k of STATE_LISTS) apd[`ap_${i}_st_${k}`] = arr(ovs._states?.[k] ?? DEF_STATES[k]);
      apd[`ap_${i}_icon`] = ovs._icon || this._autoIcon(dev);
    });
    const ena = this._energyAuto(), end = {};
    for (const k of ENERGY_FIELDS) {
      const cv = this._config[k], none = cv === "-" || (Array.isArray(cv) && cv.includes("-")), has = Array.isArray(cv) ? cv.length > 0 : !!cv;
      end[k] = none ? (k === "solar_power" ? [] : "") : has ? cv : ena[k];
    }
    if (this._config.energy_device && !(Number(this._config.battery_capacity) > 0) && ena.cap > 0) end.battery_capacity = ena.cap;
    const std = {}, stAuto = this._config.station_device ? detectStation(this._hass, this._config.station_device) : {};
    for (const k of STATION_KEYS) std[k] = this._config[k] === "-" ? "" : this._config[k] || stAuto[k] || "";
    const dsg = this._config.design || DEFAULTS.design, cdef = {};
    for (const cat of CATS) {
      for (const st of TILE_STATES[cat]) { const k = `col_${cat}_${st}`; if (!colorOf(this._config[k])) cdef[k] = this._defColor(cat, st, dsg) || [128, 128, 128]; }
      for (const [st, ic] of Object.entries(TILE_ICONS[cat])) { const k = `ico_${cat}_${st}`; if (!this._config[k]) cdef[k] = ic; }
    }
    const ordNow = orderOf(this._config.section_order), blk = {};
    SECTIONS.forEach((_, i) => { blk[`blk_${i + 1}`] = ordNow[i]; });
    this._form.data = { ...DEFAULTS, ...cdef, ...this._config, ...pos, ...apd, ...std, ...end, ...blk, apply_preset: activePreset(this._config) };
    this._form.computeLabel = (s) => this._label(s);
    this._form.computeHelper = (s) => this._help(s);
  }
}


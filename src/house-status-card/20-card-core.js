class ShfdHouseStatusCard extends HTMLElement {
  static getConfigElement() { return document.createElement(EDITOR); }
  static getStubConfig() { return { type: "custom:" + TYPE }; }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._cfg = null; this._hass = null; this._sig = ""; this._expanded = false; this._popup = null; this._reg = null;
    this._armed = null; this._drag = false; this._timer = null;
    this._onKey = (e) => { if (e.key === "Escape" && this._popup) this._closePopup(); };
    this.shadowRoot.addEventListener("click", (e) => this._click(e));
    this.shadowRoot.addEventListener("change", (e) => this._change(e));
    this.shadowRoot.addEventListener("pointerdown", (e) => { if (e.target.closest?.(".rng")) this._drag = true; });
    // Kein Neuaufbau beim Loslassen: sonst wird das Range-Input vor dem change-Event ersetzt und der Dienst nie aufgerufen
    this._onUp = () => { if (this._drag) { this._drag = false; this._sig = ""; } };
  }

  connectedCallback() {
    document.addEventListener("keydown", this._onKey);
    window.addEventListener("pointerup", this._onUp);
    window.addEventListener("pointercancel", this._onUp);
    this._timer = setInterval(() => this._render(), 30000);
  }
  disconnectedCallback() {
    clearTimeout(this._thr); this._thr = null;
    document.removeEventListener("keydown", this._onKey);
    window.removeEventListener("pointerup", this._onUp);
    window.removeEventListener("pointercancel", this._onUp);
    clearInterval(this._timer);
  }

  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error("Invalid configuration");
    this._cfg = { ...DEFAULTS, ...config };
    this._layout = layoutOf(config);
    this._cats = this._layout.filter(Boolean);
    this._cfg.columns = Math.max(1, Math.min(6, Math.round(Number(config.columns)) || 3));
    this._expanded = !!this._cfg.expanded;
    this._reg = null; this._sig = "";
    this._render();
  }

  set hass(hass) {
    const old = this._hass, first = !old;
    if (old && (old.entities !== hass.entities || old.devices !== hass.devices || old.areas !== hass.areas)) this._reg = null;
    this._hass = hass;
    if (first) console.info("%c SHFD House Status Card " + VERSION + " ", "background:#334155;color:#f8fafc");
    // Nichts Relevantes geändert (z. B. nur Verbindungsstatus): nicht neu berechnen
    if (!first && old.states === hass.states && old.entities === hass.entities && old.devices === hass.devices && old.areas === hass.areas && old.locale === hass.locale && old.language === hass.language && old.config === hass.config) return;
    this._schedule();
  }

  // Drosselung: höchstens eine Berechnung pro update_interval Sekunden (0 = bei jeder Änderung); der letzte Stand wird immer nachgezogen
  _schedule() {
    const gap = Math.max(0, Number(this._cfg?.update_interval ?? DEFAULTS.update_interval) || 0) * 1000, now = Date.now(), since = now - (this._lastRender || 0);
    if (!this._lastRender || gap === 0 || since >= gap) { clearTimeout(this._thr); this._thr = null; this._render(); return; }
    if (!this._thr) this._thr = setTimeout(() => { this._thr = null; this._render(); }, gap - since);
  }

  getCardSize() { return this._expanded ? 8 : 5; }
  getGridOptions() { return { columns: 12, min_columns: 6, min_rows: 3 }; }

  _registry() {
    if (this._reg) return this._reg;
    const h = this._hass, rooms = arr(this._cfg.rooms), excl = arr(this._cfg.rooms_exclude), map = {}, byDev = {};
    for (const id in h.entities || {}) {
      const ent = h.entities[id];
      if (ent.hidden) continue;
      const dev = ent.device_id ? h.devices?.[ent.device_id] : null;
      if (ent.device_id) (byDev[ent.device_id] ||= []).push(id);
      map[id] = { area: ent.area_id || dev?.area_id || null, labels: new Set([...arr(ent.labels), ...arr(dev?.labels)]) };
    }
    this._reg = { map, rooms, excl, byDev };
    return this._reg;
  }

  _allowed(id, cat, { ignoreRooms = false } = {}) {
    const reg = this._registry(), info = reg.map[id], c = this._cfg;
    if (!info) return !reg.rooms.length || ignoreRooms;
    if (!ignoreRooms && reg.rooms.length && !reg.rooms.includes(info.area)) return false;
    if (!ignoreRooms && reg.excl.length && reg.excl.includes(info.area)) return false;
    const exc = new Set([...arr(c.labels_exclude), ...arr(c[cat + "_exclude_labels"])]);
    for (const l of info.labels) if (exc.has(l)) return false;
    const inc = arr(c[cat + "_labels"]);
    if (inc.length && !inc.some((l) => info.labels.has(l))) return false;
    return true;
  }

  // Geräte, deren Entitäten alle „unavailable“ sind (seit mindestens offline_after Minuten)
  _offline() {
    const h = this._hass, c = this._cfg, reg = this._registry(), out = [], now = Date.now();
    const after = Math.max(0, Number(c.offline_after) || 0) * 60000, skip = new Set(arr(c.offline_exclude_integrations).map((x) => String(x).trim().toLowerCase()));
    for (const dev in reg.byDev) {
      const d = h.devices?.[dev];
      if (!d || d.entry_type === "service" || d.disabled_by) continue;
      const ids = reg.byDev[dev].filter((id) => h.states[id]);
      if (!ids.length) continue;
      const cnt = {};
      for (const id of ids) { const pl = h.entities?.[id]?.platform; if (pl) cnt[pl] = (cnt[pl] || 0) + 1; }
      const integ = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0] || "";
      if (skip.has(integ.toLowerCase()) || !this._allowed(ids[0], "offline")) continue;
      const allOff = ids.every((id) => h.states[id].state === "unavailable");
      const since = allOff ? Math.max(...ids.map((id) => Date.parse(h.states[id].last_changed) || 0)) : 0;
      const active = allOff && now - since >= after;
      out.push({ id: ids[0], name: d.name_by_user || d.name || ids[0], area: reg.map[ids[0]]?.area || d.area_id || null, integ, active, since: active ? new Date(since).toISOString() : new Date(now).toISOString(), state: active ? "unavailable" : "ok" });
    }
    return out;
  }

  _collect() {
    const h = this._hass, c = this._cfg, out = {}, openAreas = new Set();
    const ePlat = new Set();
    if (c.energy_device) for (const id of this._registry().byDev[c.energy_device] || []) { const pl = h.entities?.[id]?.platform; if (pl) ePlat.add(pl); }
    const powerSkip = new Set([...arr(c.solar_power), c.battery_power, c.grid_power, c.house_power, c.battery_charge, c.battery_discharge, c.grid_import, c.grid_export, c.inverter_ac, ...arr(c.power_exclude)].filter(Boolean));
    const num = (x) => (x == null || x === "" || isNaN(Number(x)) ? null : Number(x));
    for (const cat of CATS) out[cat] = [];
    for (const id in h.states) {
      const s = h.states[id], dom = id.slice(0, id.indexOf(".")), dc = s.attributes.device_class;
      const info = this._registry().map[id];
      const doorQuiet = dc === "door" && arr(c.doors_quiet_labels).some((l) => info?.labels?.has(l));
      const push = (cat, active, extra = {}) => {
        if (!this._cats.includes(cat) || !this._allowed(id, cat, { ignoreRooms: ["presence", "automations", "scripts"].includes(cat) })) return;
        out[cat].push({ id, cat, dc, name: this._name(id, s, info), active, state: s.state, since: s.last_changed, area: info?.area, ...extra });
      };
      if (dom === "automation" || dom === "script") {
        const lt = s.attributes.last_triggered ? Date.parse(s.attributes.last_triggered) : null;
        const err = s.state === "unavailable", isA = dom === "automation";
        const running = !err && (isA ? Number(s.attributes.current) > 0 : s.state === "on"), enabled = !isA || s.state === "on";
        const recent = lt != null && Date.now() - lt < Math.max(1, Number(c.recent_hours) || 24) * 3600000;
        push(isA ? "automations" : "scripts", !err && enabled && (running || recent), { lt, err, error: err, running, enabled, state: s.state });
        continue;
      }
      if (dom === "binary_sensor" && s.state === "unavailable" && DETECTORS[dc]) { push(DETECTORS[dc], false, { fault: true }); continue; }
      if (s.state === "unavailable") continue;
      if (dom === "binary_sensor") {
        const on = s.state === "on";
        if (on && ["window", "opening"].includes(dc) && info?.area) openAreas.add(info.area);
        if (dc === "door") push("doors", on, { quiet: doorQuiet });
        else if (["window", "opening"].includes(dc)) push("windows", on);
        else if (dc === "lock") push("locks", on, { ctl: false });
        else if (dc === "garage_door") push("garage", on, { ctl: false });
        else if (DETECTORS[dc]) push(DETECTORS[dc], on);
        else if (["motion", "occupancy", "presence", "moving"].includes(dc)) push("motion", on);
        else if (dc === "battery" && on) push("batteries", true, { value: null });
      } else if (dom === "sensor" && dc === "battery") {
        const v = parseFloat(s.state);
        if (!isNaN(v)) push("batteries", v < Math.max(Number(c.battery_threshold) || 0, Number(c.battery_critical) || 0), { value: v });
      } else if (dom === "sensor" && dc === "power" && !powerSkip.has(id) && !(ePlat.size && ePlat.has(h.entities?.[id]?.platform))) {
        const w = toW(s);
        if (w > 0) { push("power", w >= (Number(c.power_min) || 0), { w, value: Math.round(w / 5) * 5 }); }
      } else if (dom === "cover") {
        const open = ["open", "opening"].includes(s.state), pos = s.attributes.current_position;
        const extra = { ctl: true, pos: typeof pos === "number" ? pos : null, canPos: !!((s.attributes.supported_features || 0) & 4) };
        if (["garage", "gate"].includes(dc)) push("garage", open, extra);
        else if (dc === "awning") push("awnings", open || (typeof pos === "number" && pos > 0), extra);
        else if (!dc || SHADING.includes(dc)) push("covers", open || (typeof pos === "number" && pos > 0), extra);
      } else if (dom === "switch") push("switches", s.state === "on");
      else if (dom === "media_player") {
        const f = Number(s.attributes.supported_features) || 0, pl = s.state === "playing";
        push("media", pl || s.state === "buffering", { playing: pl, live: ["playing", "paused", "buffering"].includes(s.state), title: s.attributes.media_title || "", artist: s.attributes.media_artist || "", vol: s.attributes.volume_level ?? null, canVol: !!(f & 4), canPrev: !!(f & 16), canNext: !!(f & 32), canPP: !!(f & (1 | 16384)) });
      } else if (dom === "light") {
        const modes = arr(s.attributes.supported_color_modes);
        push("lights", s.state === "on", { bri: s.attributes.brightness ?? null, canBri: modes.some((m) => m !== "onoff") });
      } else if (dom === "lock") push("locks", ["unlocked", "open", "opening", "unlocking", "jammed"].includes(s.state), { ctl: true });
      else if (dom === "binary_sensor" && dc === "lock") push("locks", on, { ctl: false });
      else if (dom === "person") push("presence", s.state === "home");
      else if (dom === "climate") {
        const at = s.attributes, cur = num(at.current_temperature), tgt = num(at.temperature), act = at.hvac_action || "";
        const on = act ? ["heating", "cooling", "drying"].includes(act) : (s.state === "heat" && cur != null && tgt != null && cur < tgt) || (s.state === "cool" && cur != null && tgt != null && cur > tgt);
        push("thermostats", on, { mode: s.state, action: act, cur, tgt, step: num(at.target_temp_step) || (tempUnit(h) === "°F" ? 1 : 0.5), tmin: num(at.min_temp), tmax: num(at.max_temp), canTemp: !!((Number(at.supported_features) || 0) & 1) });
      }
    }
    if (this._cats.includes("offline")) out.offline = this._offline();
    if (this._cats.includes("air")) out.air = this._air();
    const storm = out.awnings.length ? this._storm() : null;
    for (const i of out.awnings) { i.storm = !!(storm && i.active); i.stormText = storm ? storm.text : ""; i.value = i.storm ? 1 : 0; }
    for (const i of out.thermostats) i.winOpen = !!(i.active && i.area && openAreas.has(i.area));
    for (const cat of CATS) out[cat].sort((a, b) => (b.active - a.active) || (cat === "power" ? b.w - a.w : 0) || (cat === "media" ? (b.playing || 0) - (a.playing || 0) : 0) || a.name.localeCompare(b.name));
    return out;
  }

  // Anzeigename: Standard ist der Friendly Name (Gerät + Entität); wahlweise nur Entität oder nur Gerät, optional ohne Raumpräfix
  _name(id, s, info) {
    const h = this._hass, c = this._cfg, full = String(s.attributes.friendly_name || "").trim();
    if (!full) return id;
    const ent = h.entities?.[id], dev = ent?.device_id ? h.devices?.[ent.device_id] : null, dn = String(dev?.name_by_user || dev?.name || "").trim();
    let n = full;
    if (dn && c.name_mode === "device") n = dn;
    else if (dn && c.name_mode === "entity" && full.length > dn.length && full.toLowerCase().startsWith(dn.toLowerCase() + " ")) n = full.slice(dn.length + 1).trim() || full;
    const an = String((info?.area && h.areas?.[info.area]?.name) || "").trim();
    if (c.name_strip_area && an && n.length > an.length && n.toLowerCase().startsWith(an.toLowerCase() + " ")) n = n.slice(an.length + 1).trim() || n;
    return n.charAt(0).toUpperCase() + n.slice(1);
  }

  // Raumklima: FreshAirIQ-Empfehlungen je Raum (Attribut freshairiq_room_payload), ergänzt um CO2/PM2,5-Sensoren des Raums
  _air() {
    const h = this._hass, c = this._cfg, reg = this._registry(), out = [];
    const num = (x) => (x == null || x === "" || typeof x === "boolean" || isNaN(Number(x)) ? null : Number(x));
    const co2 = {}, pm = {}, hum = {}, sid = {}, mouldDev = {}, mouldArea = {}, recs = [];
    const mx = (o, k, v) => { if (o[k] == null || v > o[k]) o[k] = v; };
    for (const id in h.states) {
      const s = h.states[id], at = s.attributes, dom = id.slice(0, id.indexOf(".")), info = reg.map[id], area = info?.area || null, dev = h.entities?.[id]?.device_id || null;
      if (at.freshairiq_room_payload && typeof at.freshairiq_room_payload === "object") { recs.push(id); continue; }
      const lvl = normKey(at.mould_level ?? (/mould|schimmel/i.test(id) ? s.state : ""));
      if (AIR_RISKS.includes(lvl)) { if (dev) mouldDev[dev] = lvl; if (area) mouldArea[area] = lvl; }
      if (dom !== "sensor" || !area) continue;
      const v = num(s.state), dc = at.device_class;
      if (v == null || !this._allowed(id, "air")) continue;
      const key = dc === "carbon_dioxide" ? "co2" : dc === "pm25" ? "pm" : dc === "humidity" && String(at.unit_of_measurement || "%") === "%" ? "hum" : "";
      if (!key) continue;
      mx(key === "co2" ? co2 : key === "pm" ? pm : hum, area, v);
      sid[area] ||= id;
    }
    const covered = new Set();
    const level = (it) => {
      let lv = "ok", why = "";
      const up = (l, w) => { if (AIR_RANK[l] > AIR_RANK[lv]) { lv = l; why = w; } };
      const f = (n) => Math.round(n * 10) / 10;
      if (it.mould === "high" || it.mould === "very_high") up("alert", tr(h, "why_mould_high"));
      if (it.co2 != null && c.air_co2_alert > 0 && it.co2 >= c.air_co2_alert) up("alert", tr(h, "why_co2", { v: Math.round(it.co2) }));
      if (it.pm != null && c.air_pm_alert > 0 && it.pm >= c.air_pm_alert) up("alert", tr(h, "why_pm", { v: f(it.pm) }));
      if (it.fallback && it.hum != null && c.air_hum_alert > 0 && it.hum >= c.air_hum_alert) up("alert", tr(h, "why_hum", { v: Math.round(it.hum) }));
      if (it.mould === "elevated") up("warn", tr(h, "why_mould_elev"));
      if (it.closeRec || it.action === "close") up("warn", tr(h, "why_close"));
      if (it.action === "check_sensor") up("warn", tr(h, "why_sensor"));
      if (it.co2 != null && c.air_co2_warn > 0 && it.co2 >= c.air_co2_warn) up("warn", tr(h, "why_co2", { v: Math.round(it.co2) }));
      if (it.pm != null && c.air_pm_warn > 0 && it.pm >= c.air_pm_warn) up("warn", tr(h, "why_pm", { v: f(it.pm) }));
      if (it.fallback && it.hum != null && c.air_hum_warn > 0 && it.hum >= c.air_hum_warn) up("warn", tr(h, "why_hum", { v: Math.round(it.hum) }));
      if (AIR_VENT.includes(it.action)) up("vent", tr(h, "act_" + it.action));
      return [lv, why];
    };
    const push = (id, area, extra) => {
      const it = { id, dc: "", area: null, room: area, since: h.states[id].last_changed, ...extra };
      const [lv, why] = level(it);
      const an = (area && h.areas?.[area]?.name) || "";
      Object.assign(it, { lv, why, rank: AIR_RANK[lv], active: lv !== "ok", name: an || extra.name || id, state: lv + "|" + (it.action || "") + "|" + Math.round((it.co2 || 0) / 10) + "|" + Math.round(it.pm || 0) + "|" + Math.round(it.hum || 0) + "|" + (it.mould || ""), value: it.rank });
      out.push(it);
    };
    for (const id of recs) {
      const s = h.states[id], at = s.attributes, p = at.freshairiq_room_payload, info = reg.map[id], area = info?.area || null, dev = h.entities?.[id]?.device_id || null;
      if (s.state === "unavailable" || !this._allowed(id, "air")) continue;
      const action = normKey(at.action ?? s.state), mould = normKey(p.mould_level ?? at.mould_level ?? (dev && mouldDev[dev]) ?? (area && mouldArea[area]) ?? "");
      if (area) covered.add(area);
      push(id, area, { name: this._name(id, s, info), action: AIR_ACTIONS.includes(action) ? action : "unknown", reason: typeof p.reason === "string" ? p.reason : "", mould: AIR_RISKS.includes(mould) ? mould : "",
        co2: (p.co2_available === false ? null : num(p.co2)) ?? (area ? co2[area] ?? null : null), pm: area ? pm[area] ?? null : null, hum: num(p.humidity) ?? (area ? hum[area] ?? null : null),
        closeRec: p.close_recommended === true, venting: p.active === true, ventMin: num(p.session_elapsed_min) });
    }
    if (c.air_fallback !== false) {
      for (const area of new Set([...Object.keys(co2), ...Object.keys(pm), ...Object.keys(hum)])) {
        if (covered.has(area)) continue;
        push(sid[area], area, { action: "", reason: "", mould: mouldArea[area] || "", co2: co2[area] ?? null, pm: pm[area] ?? null, hum: hum[area] ?? null, fallback: true });
      }
    }
    out.sort((a, b) => b.rank - a.rank || a.name.localeCompare(b.name, locOf(h)));
    return out;
  }

  _airLabel(i) {
    const h = this._hass, act = i.action ? tr(h, "act_" + i.action) : "";
    return AIR_VENT.includes(i.action) ? act : i.rank >= 2 && i.why ? i.why : act || i.why || tr(h, "ok_short");
  }

  // Popup-Rahmen: Titel (bereits maskiert), optionaler Kopfbereich, Inhalt
  _dialog(title, head, body) {
    const t = (k) => tr(this._hass, k);
    let bg = "";
    if (this.getAttribute("design") === "theme") { try { bg = ` style="--hrc-dlg-bg:${opaqueThemeBg(this)}"`; } catch (e) { /* CSS-Variable des Themes */ } }
    return `<div class="overlay" data-close="1"${bg}><div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-title">
      <div class="dh"><div class="t" id="dlg-title">${title}</div>${head}<button class="btn cl" data-close="1" aria-label="${t("close")}">✕</button></div>${body}</div></div>`;
  }

  // Sturmböen an der Wetterstation (aktuelle Böe oder Windgeschwindigkeit ab storm_gust); null = kein Sturm oder keine Messwerte
  _storm() {
    const lim = Number(this._cfg.storm_gust);
    if (!(lim > 0)) return null;
    const gust = this._sv("st_gust"), wind = this._sv("st_wind"), top = [gust, wind].filter((x) => x && x.raw >= lim).sort((a, b) => b.raw - a.raw)[0];
    return top || null;
  }

  _ageMin(i) { return (Date.now() - Date.parse(i.since)) / 60000; }

  _stage(i) {
    const c = this._cfg, m = this._ageMin(i), k = ["doors", "garage"].includes(i.cat) ? i.cat : "windows";
    const alert = Number(c[k + "_alert_after"]), warn = Number(c[k + "_warn_after"]);
    if (alert > 0 && m >= alert) return "alert";
    if (warn > 0 && m >= warn) return "warn";
    return "";
  }

  _issues(data) {
    const h = this._hass, list = [];
    for (const cat of ["windows", "doors", "garage"]) {
      for (const i of data[cat].filter((x) => x.active && !x.quiet)) {
        const sev = this._stage(i);
        if (sev) list.push({ sev, t: tr(h, "open_since", { n: i.name, t: fmtDuration(this._ageMin(i)) }) });
      }
    }
    for (const cat of ["smoke", "water"]) {
      for (const i of data[cat].filter((x) => x.active)) list.push({ sev: "alert", t: tr(h, "alarm", { n: i.name }) });
      const f = data[cat].filter((x) => x.fault);
      if (f.length) list.push({ sev: "warn", t: f.length === 1 ? tr(h, "det_unavail", { n: f[0].name }) : tr(h, "det_unavailn", { n: f.length }) });
    }
    for (const i of data.air.filter((x) => x.rank >= 2)) list.push({ sev: i.rank >= 3 ? "alert" : "warn", t: tr(h, "air_issue", { n: i.name, w: i.why }) });
    for (const i of data.awnings.filter((x) => x.storm)) list.push({ sev: "warn", t: tr(h, "awning_storm", { n: i.name }) });
    const hw = data.thermostats.filter((x) => x.winOpen);
    if (hw.length) list.push({ sev: "warn", t: tr(h, "heat_window", { n: hw[0].name + (hw.length > 1 ? " +" + (hw.length - 1) : "") }) });
    const pc = this._cfg, ps = data.power.reduce((a, x) => a + x.w, 0);
    if (pc.power_warn > 0 && ps >= pc.power_warn) list.push({ sev: pc.power_alert > 0 && ps >= pc.power_alert ? "alert" : "warn", t: tr(h, "high_power", { n: fmtPower(h, ps) }) });
    for (const i of data.locks.filter((x) => x.active)) list.push({ sev: "warn", t: tr(h, "unlocked", { n: i.name }) });
    for (const [cat, k] of [["automations", "auto_err"], ["scripts", "script_err"]]) {
      const bad = data[cat].filter((x) => x.error);
      if (bad.length) list.push({ sev: "alert", t: bad.length === 1 ? tr(h, k + "1", { n: bad[0].name }) : tr(h, k + "n", { n: bad.length }) });
    }
    const offl = data.offline.filter((x) => x.active);
    if (offl.length) list.push({ sev: "warn", t: offl.length === 1 ? tr(h, "dev_off1", { n: offl[0].name }) : tr(h, "dev_offn", { n: offl.length }) });
    const low = data.batteries.filter((x) => x.active).length;
    if (low) list.push({ sev: "warn", t: low === 1 ? tr(h, "batt_low1") : tr(h, "batt_low", { n: low }) });
    list.sort((a, b) => (a.sev === b.sev ? 0 : a.sev === "alert" ? -1 : 1));
    return list;
  }

  _isNight(w) {
    const sun = this._hass.states["sun.sun"];
    if (sun) return sun.state === "below_horizon";
    if (w?.state === "clear-night") return true;
    const hr = new Date().getHours();
    return hr < 6 || hr >= 21;
  }

  _stationMap() {
    const h = this._hass, c = this._cfg, dev = c.station_device || "";
    if (!this._stCache || this._stCache.dev !== dev || this._stCache.ents !== h.entities) this._stCache = { dev, ents: h.entities, map: dev ? detectStation(h, dev) : {} };
    const out = { ...this._stCache.map };
    for (const k of STATION_KEYS) if (c[k]) { if (c[k] === "-") delete out[k]; else out[k] = c[k]; }
    return out;
  }

  // Wert einer Stationsgröße: raw in Basiseinheit (°C, km/h, mm, hPa), text in der Systemeinheit von Home Assistant
  _sv(key, map = this._stationMap()) {
    const h = this._hass, id = map[key], st = id && h.states[id];
    if (!st || ["unknown", "unavailable", ""].includes(st.state)) return null;
    let v = parseFloat(st.state);
    if (isNaN(v)) return null;
    const u = String(st.attributes.unit_of_measurement || "").trim(), ul = u.toLowerCase();
    const sysF = h.config?.unit_system?.temperature === "°F", metric = (h.config?.unit_system?.length || "km") === "km";
    const n = (x, d = 1) => numFmt(h, x, d);
    let raw = v, text;
    if (/temp|dewpoint|feels/.test(key)) {
      raw = u === "°F" ? (v - 32) * 5 / 9 : v;
      text = `${n(sysF ? raw * 9 / 5 + 32 : raw)} ${sysF ? "°F" : "°C"}`;
    } else if (/humidity/.test(key)) { text = `${Math.round(v)} %`; }
    else if (/^st_(wind|gust|max_gust)$/.test(key)) {
      raw = ul === "m/s" ? v * 3.6 : ul === "mph" ? v * 1.609344 : ul === "kn" || ul === "kt" ? v * 1.852 : ul === "ft/s" ? v * 1.09728 : v;
      text = metric ? `${n(raw)} km/h` : `${n(raw / 1.609344)} mph`;
    } else if (key === "st_wind_dir") { text = `${Math.round(v)}°`; }
    else if (/rain/.test(key)) {
      raw = ul.startsWith("in") ? v * 25.4 : ul.startsWith("cm") ? v * 10 : v;
      const rate = key === "st_rain_rate";
      text = metric ? `${n(raw, 1)} ${rate ? "mm/h" : "mm"}` : `${n(raw / 25.4, 2)} ${rate ? "in/h" : "in"}`;
    } else if (key === "st_pressure") {
      raw = ul === "kpa" ? v * 10 : ul === "pa" ? v / 100 : ul === "inhg" ? v * 33.8639 : ul === "mmhg" ? v * 1.33322 : v;
      text = metric ? `${n(raw)} hPa` : `${n(raw / 33.8639, 2)} inHg`;
    } else if (key === "st_uv") { text = n(v, v < 10 ? 1 : 0); }
    else if (key === "st_solar") { text = `${Math.round(v)} W/m²`; }
    else if (key === "st_lux") { text = `${Math.round(v)} lx`; }
    else text = `${n(v)} ${u}`.trim();
    return { id, raw, text, num: text.replace(/\s*[^\d.,\-]+$/, "") };
  }

  _compass(deg) {
    const list = tr(this._hass, "compass").split(" ");
    return list[Math.round((((deg % 360) + 360) % 360) / 22.5) % 16];
  }

  // Eigener Bereich für die Alarmanlage: Zustand, Farbe und Tipp für den Dialog
  _alarm(data) {
    const h = this._hass, c = this._cfg, id = c.alarm_entity;
    if (!id) return "";
    const st = h.states?.[id];
    if (!st) return "";
    const state = String(st.state || "unavailable");
    const text = tr(h, "alarm_" + state) || state;
    const cls = state === "triggered" ? "triggered" : (state === "pending" || state === "arming" || state === "disarming") ? "pending" : state.startsWith("armed") ? "armed" : "disarmed";
    const icon = state === "triggered" ? "mdi:alarm-light" : state.startsWith("armed") ? "mdi:shield-home" : "mdi:shield-off-outline";
    const open = state.startsWith("armed") && data ? [...(data.windows || []), ...(data.doors || [])].filter((i) => i.active && !i.quiet).length : 0;
    const sub = open ? tr(h, "alarm_open", { n: open }) : "";
    return `<div class="alarm ${cls}" data-more="${esc(id)}" role="button" tabindex="0"><ha-icon icon="${icon}"></ha-icon><div class="al"><div class="an">${esc(st.attributes?.friendly_name || id)}</div><div class="as">${esc(text)}${sub ? " · " + esc(sub) : ""}</div></div><ha-icon icon="mdi:chevron-right"></ha-icon></div>`;
  }


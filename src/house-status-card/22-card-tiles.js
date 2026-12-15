  // Zustand der Kachel: ok | idle | active | warn | alert | none
  // Geräte im Haus (Waschmaschine, Trockner …): nur sichtbar, solange sie laufen oder eine Störung melden
  _appliances() {
    const h = this._hass, ids = arr(this._cfg.appliance_devices);
    if (!ids.length) return "";
    const byDev = this._registry().byDev, out = [];
    const mins = (st) => {
      const v = parseFloat(st?.state);
      if (isNaN(v) || isTs(st)) return null;
      const u = String(st.attributes.unit_of_measurement || "min").toLowerCase();
      return u === "h" ? v * 60 : u === "s" ? v / 60 : v;
    };
    for (const dev of ids) {
      const d = h.devices?.[dev], list = (byDev[dev] || []).filter((id) => h.states[id]);
      if (!d || !list.length) continue;
      const ro = resolveAppliance(h, list, dev, this._cfg);
      const status = ro.status, st = status ? h.states[status] : null;
      const rem = h.states[ro.remaining], ela = h.states[ro.elapsed], end = h.states[ro.end];
      const prog = ro.program, phase = ro.phase, probId = ro.problem, doorId = ro.door;
      const sets = applianceStates(this._cfg, dev), sv = String(st?.state ?? "").toLowerCase();
      const fault = (probId && h.states[probId].state === "on") || (!!st && sets.fault.includes(sv));
      const paused = !!st && sets.pause.includes(sv);
      const running = !!st && (sets.run.includes(sv) || paused);
      const done = !!st && sets.done.includes(sv) && !(doorId && h.states[doorId].state === "on") && !["confirmed", "off"].includes(h.states[ro.finished]?.state);
      const intr = !!st && sets.wait.includes(sv) && INTR_STATES.includes(sv), waiting = !!st && sets.wait.includes(sv) && !intr;
      if (!running && !fault && !done && !waiting && !intr) continue;
      const startIn = mins(h.states[ro.start_in]);
      const fmt = (id) => {
        const x = id && h.states[id];
        if (!x || ["unknown", "unavailable"].includes(x.state)) return "";
        const v = h.formatEntityState ? h.formatEntityState(x) : x.state;
        if (v !== x.state || !/^[a-z0-9_]+$/.test(v)) return v;
        const t = v.replace(/^.*_program_/, "").replace(/_/g, " ");
        return t.charAt(0).toUpperCase() + t.slice(1);
      };
      let r = mins(rem); const e = mins(ela);
      if (r == null && isTs(end) && !isNaN(Date.parse(end.state))) r = Math.max(0, (Date.parse(end.state) - Date.now()) / 60000);
      let endTxt = "";
      const endMs = isTs(end) && !isNaN(Date.parse(end.state)) ? Date.parse(end.state) : r != null ? Date.now() + r * 60000 : null;
      if (endMs) endTxt = timeTxt(h, endMs);
      const name = d.name_by_user || d.name || status;
      const pg = parseFloat(h.states[ro.progress]?.state);
      const pct = !isNaN(pg) ? Math.max(3, Math.min(100, pg)) : r != null && e != null && r + e > 0 ? Math.max(3, Math.min(100, (e / (r + e)) * 100)) : null;
      out.push({ name, status, running, fault, done, waiting, intr, startIn, doneFor: done ? fmtDuration((Date.now() - Date.parse(st.last_changed)) / 60000) : "", paused, action: sv === "actionrequired", oven: !!ro.temp, icon: ICON_RE.test(this._cfg.appliance_map?.[dev]?._icon || "") ? this._cfg.appliance_map[dev]._icon : "", sub: [fmt(prog), fmt(phase), running && !paused && !/microwave|mikrowelle/i.test(h.states[ro.program]?.state || "") ? fmt(ro.temp) : ""].filter(Boolean).join(" · "), left: r != null ? fmtDuration(r) : "", endTxt: r != null || end ? endTxt : "", pct });
    }
    if (!out.length) return "";
    return `<div class="apps">${out.map((a) => `<div class="app ${a.fault ? "alert" : a.done ? "done" : ""}" data-more="${esc(a.status)}"><ha-icon icon="${a.icon || applianceIcon(a.name, a.oven)}"></ha-icon>
      <div class="ai"><div class="an">${esc(a.name)}${a.sub ? `<small>${esc(a.sub)}</small>` : ""}</div>${a.pct != null && !a.fault && a.running && !a.paused ? `<div class="ab"><i style="width:${a.pct.toFixed(0)}%"></i></div>` : ""}</div>
      <div class="aw">${a.fault ? `<b>${esc(tr(h, "app_fault"))}</b>` : a.done ? `<b>${esc(tr(h, "app_done"))}</b><small>${esc(tr(h, "app_done_since", { t: a.doneFor }))}</small>` : a.waiting ? `<b>${esc(a.startIn != null && a.startIn > 0 ? tr(h, "app_starts_in", { t: fmtDuration(a.startIn) }) : tr(h, "app_waiting"))}</b>` : a.intr ? `<b>${esc(tr(h, a.action ? "app_action" : "app_interrupted"))}</b>` : a.paused ? `<b>${esc(tr(h, "app_paused"))}</b>` : a.left ? `<b>${esc(tr(h, "app_left", { t: a.left }))}</b>` : ""}${a.running && !a.paused && a.endTxt ? `<small>${esc(tr(h, "app_end", { t: a.endTxt }))}</small>` : ""}</div></div>`).join("")}</div>`;
  }

  _tileState(cat, items) {
    items = items.filter((i) => !i.quiet);
    if (!items.length) return "none";
    if (cat === "smoke" || cat === "water") return items.some((i) => i.active) ? "alert" : items.some((i) => i.fault) ? "warn" : "ok";
    if (cat === "air") { const r = Math.max(...items.map((i) => i.rank)); return r >= 3 ? "alert" : r === 2 ? "warn" : r === 1 ? "active" : "ok"; }
    if (cat === "awnings") return items.some((i) => i.storm) ? "warn" : items.some((i) => i.active) ? "active" : "idle";
    if (cat === "thermostats") return items.some((i) => i.winOpen) ? "warn" : items.some((i) => i.active) ? "active" : "idle";
    if (cat === "power") {
      const sum = items.reduce((a, i) => a + i.w, 0), c = this._cfg;
      return c.power_alert > 0 && sum >= c.power_alert ? "alert" : c.power_warn > 0 && sum >= c.power_warn ? "warn" : items.some((i) => i.active) ? "active" : "idle";
    }
    if (cat === "offline") {
      const bad = items.filter((i) => i.active);
      return !bad.length ? "ok" : bad.some((i) => this._ageMin(i) >= 1440) ? "alert" : "warn";
    }
    if (CHRONO.includes(cat) && items.some((i) => i.error)) return "alert";
    const act = items.filter((i) => i.active);
    if (!act.length) return TILE_STATES[cat].includes("ok") ? "ok" : "idle";
    if (cat === "windows" || cat === "doors" || cat === "garage") {
      const st = act.map((i) => this._stage(i));
      return st.includes("alert") ? "alert" : st.includes("warn") ? "warn" : "active";
    }
    if (cat === "batteries") return act.some((i) => i.value != null && i.value < Number(this._cfg.battery_critical ?? 15)) ? "alert" : "warn";
    if (cat === "locks") return "warn";
    return "active";
  }

  _tileColor(cat, key) {
    const custom = colorOf(this._cfg[`col_${cat}_${key}`]);
    if (custom) return custom;
    if (key === "ok") return "var(--hrc-ok)";
    if (key === "warn") return "var(--hrc-warn)";
    if (key === "alert") return "var(--hrc-alert)";
    if (key === "active") return TILE_ACTIVE[cat] || "var(--hrc-open)";
    return "var(--hrc-muted)";
  }

  // Symbol je Kachel und Zustand: eigenes Symbol (ico_<kachel>_<zustand>), sonst Standard mit Rückfall auf den nächsten vorhandenen Zustand
  _icon(cat, key) {
    const ik = iconKey(cat, key), own = this._cfg[`ico_${cat}_${ik}`];
    return /^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(own || "") ? own : TILE_ICONS[cat][ik];
  }

  _tile(cat, items) {
    const h = this._hass, key = this._tileState(cat, items), act = items.filter((i) => i.active && !i.quiet).length;
    const color = this._tileColor(cat, key === "none" ? (TILE_STATES[cat].includes("idle") ? "idle" : "ok") : key);
    const col = key === "none" ? "var(--hrc-muted)" : color;
    const sev = key === "warn" || key === "alert" ? key : "";
    const icon = this._icon(cat, key);
    const visible = items.filter((i) => !i.quiet);
    const total = CHRONO.includes(cat) ? visible.filter((i) => i.enabled || i.error).length : visible.length;
    const badge = !visible.length ? "–" : cat === "power" ? fmtPower(h, visible.reduce((a, i) => a + i.w, 0)) : `${act} / ${total}`;
    const name = tr(h, cat);
    return `<button class="tile ${sev} st-${key} ${items.length ? "" : "dis"}" style="--tc:${col}" data-cat="${cat}" aria-label="${esc(name)}: ${esc(badge)}">
      <span class="bdg">${esc(badge)}</span><span class="ti"><ha-icon icon="${icon}"></ha-icon></span><span class="lbl">${esc(name)}</span></button>`;
  }

  _pb(cat, i) {
    const c = this._cfg, warn = Number(c[cat + "_warn_after"]), alert = Number(c[cat + "_alert_after"]);
    if (!["windows", "doors", "garage"].includes(cat) || !i.active || i.quiet || !(warn > 0)) return "";
    const m = this._ageMin(i);
    if (m < warn) return "";
    const span = alert > warn ? alert - warn : 0;
    const pct = span ? Math.min(100, ((m - warn) / span) * 100) : 100;
    return `<div class="pb ${pct >= 100 ? "alert" : "warn"}"><i style="width:${Math.max(4, pct)}%"></i></div>`;
  }

  _rowRight(cat, i) {
    const h = this._hass, now = Date.now(), t = () => fmtDuration(this._ageMin(i));
    if (cat === "presence") return tr(h, i.active ? "home" : "away");
    if (cat === "offline") return tr(h, "off_for", { t: t() });
    if (cat === "switches") return i.active ? tr(h, "on_since", { t: t() }) : tr(h, "off_since", { t: t() });
    if (cat === "media") return [i.artist, i.title].filter(Boolean).join(" – ") || tr(h, "on");
    if (CHRONO.includes(cat)) return i.error ? tr(h, "auto_error") : i.running ? tr(h, "running") : i.lt ? tr(h, "last_run", { t: fmtDuration((now - i.lt) / 60000) }) : tr(h, "never_run");
    if (cat === "batteries") return i.value != null ? Math.round(i.value) + " %" : tr(h, "on");
    if (cat === "windows" || cat === "doors" || cat === "garage") return i.active ? tr(h, "open_for", { t: t() }) : tr(h, "closed_s");
    if (cat === "lights") return i.active ? tr(h, "on_since", { t: t() }) : tr(h, "off_since", { t: t() });
    if (cat === "locks") return tr(h, i.active ? "unlocked_s" : "locked_s");
    if (cat === "motion") return i.active ? tr(h, "motion_now") : tr(h, "last_motion", { t: t() });
    if (cat === "awnings") return i.pos != null ? tr(h, "pct_extended", { n: Math.round(i.pos) }) : tr(h, i.active ? "extended" : "retracted");
    if (cat === "covers") return i.pos != null ? tr(h, "pct_open", { n: Math.round(i.pos) }) : tr(h, i.active ? "open" : "closed");
    if (cat === "smoke" || cat === "water") return i.fault ? tr(h, "unavailable") : i.active ? tr(h, "active_since", { t: t() }) : tr(h, "ok_short");
    if (cat === "thermostats") return i.winOpen ? tr(h, "win_open") : [fmtTemp(h, i.cur), i.tgt != null && i.mode !== "off" ? "→ " + fmtTemp(h, i.tgt) : ""].filter(Boolean).join(" ");
    if (cat === "power") return fmtPower(h, i.w);
    if (cat === "air") return this._airLabel(i);
    return i.active ? t() : "";
  }

  _areaName(i) { return i.area && this._hass.areas?.[i.area] ? this._hass.areas[i.area].name : ""; }

  _infoRow(cat, i) {
    const area = this._areaName(i);
    return `<div class="drow ${i.error ? "err" : ""} ${i.active ? "act" : ""}"><span class="rn" data-more="${esc(i.id)}">${esc(i.name)}${area ? `<small>${esc(area)}</small>` : ""}</span><span class="rr">${esc(this._rowRight(cat, i))}</span>${this._pb(cat, i)}</div>`;
  }


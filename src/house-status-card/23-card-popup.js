  _popupHtml(data) {
    if (this._popup === "weather") return this._weatherPopup();
    const h = this._hass, cat = this._popup, items = data[cat] || [], now = Date.now();
    const t = (k, v) => tr(h, k, v), dur = (i) => fmtDuration(this._ageMin(i));
    const sinceTxt = (i) => t("since", { t: dur(i) });
    let areaMode = false;
    const name = (i, sub = "") => {
      const sb = [areaMode ? esc(this._areaName(i)) : "", sub].filter(Boolean).join(" · ");
      return `<div class="n" data-more="${esc(i.id)}">${esc(i.name)}${sb ? `<div class="s">${sb}</div>` : ""}</div>`;
    };
    const status = (col, txt) => `<div class="s" style="color:${col};margin:0"><span class="dot" style="background:${col}"></span>${esc(txt)}</div>`;
    const arm = this._armed;
    let head = "", rowFn;

    if (cat === "lights") {
      head = `<button class="btn" data-act="all-on">${t("all_on")}</button><button class="btn" data-act="all-off">${t("all_off")}</button>`;
      rowFn = (i) => {
        const info = i.active ? t("on_since", { t: dur(i) }) + (i.bri != null ? ` · ${Math.round(i.bri / 2.55)} %` : "") : t("off_since", { t: dur(i) });
        return `<div class="row">${name(i, esc(info))}<div class="sw ${i.active ? "on" : ""}" data-act="light-toggle" data-id="${esc(i.id)}" role="switch" aria-checked="${i.active}" tabindex="0"></div></div>`;
      };
    } else if (cat === "switches") {
      head = `<button class="btn" data-act="all-on">${t("all_on")}</button><button class="btn" data-act="all-off">${t("all_off")}</button>`;
      rowFn = (i) => `<div class="row">${name(i, esc(i.active ? t("on_since", { t: dur(i) }) : t("off_since", { t: dur(i) })))}<div class="sw ${i.active ? "on" : ""}" data-act="switch-toggle" data-id="${esc(i.id)}" role="switch" aria-checked="${i.active}" tabindex="0"></div></div>`;
    } else if (cat === "media") {
      head = `<button class="btn" data-act="all-pause">${t("all_pause")}</button>`;
      rowFn = (i) => {
        const e = h.states[i.id], base = h.formatEntityState && e ? h.formatEntityState(e) : i.state;
        const info = (i.playing || i.state === "paused") && (i.title || i.artist) ? [i.artist, i.title].filter(Boolean).join(" – ") : base;
        const id = esc(i.id), b = (act, ic) => `<button class="ib" data-act="${act}" data-id="${id}">${icoPx(ic, 18, "currentColor")}</button>`;
        const ctl = i.live ? `<div class="ibs">${i.canPrev ? b("media-prev", "mdi:skip-previous") : ""}${i.canPP ? b("media-pp", i.playing ? "mdi:pause" : "mdi:play") : ""}${i.canNext ? b("media-next", "mdi:skip-next") : ""}</div>` : "";
        const sl = i.live && i.canVol && i.vol != null ? `<input class="rng" type="range" min="0" max="100" value="${Math.round(i.vol * 100)}" data-vol="${id}" aria-label="${esc(i.name)}">` : "";
        return `<div class="row">${name(i, esc(info))}${ctl}${sl}</div>`;
      };
    } else if (cat === "thermostats") {
      rowFn = (i) => {
        const id = esc(i.id), b = (act, ic) => `<button class="ib" data-act="${act}" data-id="${id}">${icoPx(ic, 18, "currentColor")}</button>`;
        const col = i.winOpen ? "var(--hrc-warn)" : i.active ? "var(--hrc-heat)" : "var(--hrc-muted)";
        const txt = i.winOpen ? t("win_open") : i.action === "heating" ? t("heating") : i.action === "cooling" ? t("cooling") : i.mode === "off" ? t("t_off") : t("t_idle");
        const temps = [i.cur != null ? `${t("t_actual")} ${fmtTemp(h, i.cur)}` : "", i.tgt != null && i.mode !== "off" ? `${t("t_target")} ${fmtTemp(h, i.tgt)}` : ""].filter(Boolean).join(" · ");
        const ctl = i.canTemp && i.tgt != null && i.mode !== "off" ? `<div class="ibs">${b("temp-down", "mdi:minus")}${b("temp-up", "mdi:plus")}</div>` : "";
        return `<div class="row">${name(i, esc(temps))}${status(col, txt)}${ctl}</div>`;
      };
    } else if (cat === "air") {
      rowFn = (i) => {
        const col = i.rank >= 3 ? "var(--hrc-alert)" : i.rank === 2 ? "var(--hrc-warn)" : i.rank === 1 ? "var(--hrc-open)" : "var(--hrc-ok)";
                const meas = [i.co2 != null ? t("m_co2", { v: numFmt(h, i.co2, 0) }) : "", i.pm != null ? t("m_pm", { v: numFmt(h, i.pm) }) : "", i.hum != null ? `${t("humid")} ${Math.round(i.hum)} %` : "", i.mould && i.mould !== "low" ? `${t("mould")}: ${t("risk_" + i.mould)}` : ""].filter(Boolean).join(" · ");
        const extra = [i.venting ? t("venting_for", { t: fmtDuration(i.ventMin || 0) }) : "", i.reason].filter(Boolean).join(" · ");
        const label = this._airLabel(i);
        return `<div class="row">${name(i, esc(meas) + (extra ? `<br>${esc(extra)}` : ""))}${status(col, label)}</div>`;
      };
    } else if (cat === "power") {
      rowFn = (i) => `<div class="row">${name(i)}<div class="s" style="margin:0;white-space:nowrap">${esc(fmtPower(h, i.w))}</div></div>`;
    } else if (CHRONO.includes(cat)) {
      rowFn = (i) => {
        const id = esc(i.id), isA = cat === "automations";
        const lr = i.lt ? t("last_run", { t: fmtDuration((now - i.lt) / 60000) }) : t("never_run");
        if (i.error) return `<div class="row">${name(i)}${status("var(--hrc-alert)", t("auto_error") + " · " + t("unavailable"))}</div>`;
        const info = i.running ? t("running") + " · " + lr : (i.enabled ? "" : t("disabled") + " · ") + lr;
        const armed = arm === "run:" + i.id;
        const run = i.running && !isA ? `<button class="btn" data-act="script-stop" data-id="${id}">${t("stop")}</button>` : `<button class="btn${armed ? " arm" : ""}" data-act="run" data-id="${id}">${armed ? t("tap_again") : t("run")}</button>`;
        const sw = isA ? `<div class="sw ${i.enabled ? "on" : ""}" data-act="auto-toggle" data-id="${id}" role="switch" aria-checked="${i.enabled}" tabindex="0"></div>` : "";
        return `<div class="row">${name(i, esc(info))}${run}${sw}</div>`;
      };
    } else if (cat === "covers" || cat === "awnings") {
      const aw = cat === "awnings";
      head = `<button class="btn" data-act="all-up">${t(aw ? "all_extend" : "all_up")}</button><button class="btn" data-act="all-down">${t(aw ? "all_retract" : "all_down")}</button>`;
      rowFn = (i) => {
        let info = t("unknown");
        if (i.state === "opening") info = t(aw ? "extending" : "opening");
        else if (i.state === "closing") info = t(aw ? "retracting" : "closing");
        else if (i.state === "closed" || i.pos === 0) info = t(aw ? "retracted" : "closed");
        else if (i.pos != null) info = t(aw ? "pct_extended" : "pct_open", { n: Math.round(i.pos) });
        else if (i.state === "open") info = t(aw ? "extended" : "open");
        if (aw && i.storm) info += " · " + t("storm", { v: i.stormText });
        const id = esc(i.id), b = (act, ic) => `<button class="ib" data-act="${act}" data-id="${id}">${icoPx(ic, 18, "currentColor")}</button>`;
        const sl = i.pos != null && i.canPos ? `<input class="rng" type="range" min="0" max="100" value="${Math.round(i.pos)}" data-pos="${id}" aria-label="${esc(i.name)}">` : "";
        // Lamellen: nur bei Beschattung (nicht Markisen) und nur, wenn der Cover die Lamellenposition setzen kann und einen Zahlenwert meldet
        const at = h.states[i.id]?.attributes || {}, tilt = at.current_tilt_position;
        const tl = !aw && ((Number(at.supported_features) || 0) & 128) && typeof tilt === "number"
          ? `<div class="tilt" style="width:100%;display:flex;align-items:center;gap:10px;font-size:12px;color:var(--hrc-text2)"><span>${t("tilt")}</span><input class="rng" type="range" min="0" max="100" value="${Math.round(tilt)}" data-tilt="${id}" aria-label="${esc(t("tilt") + " " + i.name)}" style="flex:1;width:auto;min-width:0"><span class="tv" style="min-width:40px;text-align:right;font-variant-numeric:tabular-nums">${Math.round(tilt)} %</span></div>`
          : "";
        return `<div class="row">${name(i, esc(info))}<div class="ibs">${b("cover-open", aw ? "mdi:unfold-more-horizontal" : "mdi:arrow-up")}${b("cover-stop", "mdi:stop")}${b("cover-close", aw ? "mdi:unfold-less-horizontal" : "mdi:arrow-down")}</div>${sl}${tl}</div>`;
      };
    } else if (cat === "windows" || cat === "doors") {
      rowFn = (i) => {
        const lvl = i.active && !i.quiet ? this._stage(i) : "";
        const col = i.quiet ? "var(--hrc-muted)" : !i.active ? (i.state === "on" || i.state === "off" ? "var(--hrc-ok)" : "var(--hrc-muted)") : lvl === "alert" ? "var(--hrc-alert)" : lvl === "warn" ? "var(--hrc-warn)" : "var(--hrc-open)";
        const txt = (i.quiet ? t("inner_door") + " · " : "") + (i.active ? t("open") + " · " + sinceTxt(i) : t("closed"));
        const icon = i.dc === "door" ? (i.active ? "mdi:door-open" : "mdi:door-closed") : i.dc === "opening" ? (i.active ? "mdi:square-rounded-outline" : "mdi:square-rounded") : i.active ? "mdi:window-open" : "mdi:window-closed";
        return `<div class="row"><span style="display:flex">${icoPx(icon, 22, col)}</span>${name(i)}${status(col, txt)}</div>`;
      };
    } else if (cat === "garage") {
      rowFn = (i) => {
        const opening = i.state === "opening", closing = i.state === "closing";
        const lvl = i.active ? this._stage(i) : "";
        const col = opening || closing ? "var(--hrc-moving)" : !i.active ? "var(--hrc-ok)" : lvl === "alert" ? "var(--hrc-alert)" : lvl === "warn" ? "var(--hrc-warn)" : "var(--hrc-open)";
        const label = opening ? t("door_opening") : closing ? t("door_closing") : i.active ? t("open") : t("closed");
        if (i.ctl === false) return `<div class="row">${name(i)}${status(col, label + (i.active ? " · " + sinceTxt(i) : ""))}</div>`;
        const id = esc(i.id), armed = arm === "open:" + i.id;
        return `<div style="padding:8px 0 4px"><div style="text-align:center">${icoPx(i.active ? "mdi:garage-open" : "mdi:garage", 72, col).replace("display:flex", "display:flex;margin:0 auto")}
          <div style="font-size:20px;font-weight:600;color:${col}">${esc(label)}</div><div class="s" data-more="${esc(i.id)}" style="cursor:pointer">${esc(i.name)}${areaMode && this._areaName(i) ? " · " + esc(this._areaName(i)) : ""}${i.active ? " · " + esc(sinceTxt(i)) : ""}</div></div>
          <div style="display:flex;gap:8px;margin-top:12px"><button class="btn big${armed ? " arm" : ""}" data-act="cover-open" data-id="${id}">${armed ? t("door_confirm") : t("up")}</button>
          <button class="btn big" data-act="cover-stop" data-id="${id}">${t("stop")}</button><button class="btn big" data-act="cover-close" data-id="${id}">${t("down")}</button></div></div>`;
      };
    } else if (cat === "locks") {
      rowFn = (i) => {
        const col = i.active ? "var(--hrc-warn)" : "var(--hrc-ok)", id = esc(i.id), armed = arm === "unlock:" + i.id;
        const btn = i.ctl === false ? "" : i.active ? `<button class="btn" data-act="lock-lock" data-id="${id}">${t("lock")}</button>` : `<button class="btn${armed ? " arm" : ""}" data-act="lock-unlock" data-id="${id}">${armed ? t("tap_again") : t("unlock")}</button>`;
        return `<div class="row">${name(i)}${status(col, i.active ? t("unlocked_s") : t("locked_s"))}${btn}</div>`;
      };
    } else if (cat === "smoke" || cat === "water") {
      rowFn = (i) => {
        const col = i.fault ? "var(--hrc-warn)" : i.active ? "var(--hrc-alert)" : "var(--hrc-ok)";
        const e = h.states[i.id], base = i.fault ? t("unavailable") : h.formatEntityState && e ? h.formatEntityState(e) : i.state;
        return `<div class="row">${name(i)}${status(col, base + (i.active ? " · " + sinceTxt(i) : ""))}</div>`;
      };
    } else if (cat === "batteries") {
      rowFn = (i) => {
        const v = i.value, ok = v != null && isFinite(v);
        const crit = Number(this._cfg.battery_critical ?? 15), low = Number(this._cfg.battery_threshold ?? 20);
        const col = !ok ? (i.active ? "var(--hrc-warn)" : "var(--hrc-muted)") : v < crit ? "var(--hrc-alert)" : v < low ? "var(--hrc-warn)" : "var(--hrc-ok)";
        return `<div class="row">${name(i)}<div class="s" style="color:${col};margin:0;display:flex;align-items:center;gap:4px;white-space:nowrap">${icoPx(batteryIcon(ok ? v : NaN), 16, col)}${ok ? Math.round(v) + " %" : t("on")}</div></div>`;
      };
      items.sort((a, b) => (a.value ?? 101) - (b.value ?? 101));
    } else if (cat === "motion") {
      rowFn = (i) => {
        const col = i.active ? "var(--hrc-ok)" : "var(--hrc-muted)";
        return `<div class="row">${name(i)}${status(col, i.active ? t("detected") : t("clear"))}</div>`;
      };
    } else {
      rowFn = (i) => {
        const col = i.active ? "var(--hrc-ok)" : "var(--hrc-muted)";
        return `<div class="row">${name(i)}${status(col, t(i.active ? "home" : "away"))}</div>`;
      };
    }

    // Aktive Einträge zuerst (mit Raumname), darunter die übrigen nach Raum gruppiert; Beschattung und Anwesenheit bleiben nach Raum gruppiert
    let custom = "";
    if (CHRONO.includes(cat)) {
      const byLt = (a, b) => (b.running - a.running) || ((b.lt || 0) - (a.lt || 0)) || a.name.localeCompare(b.name);
      const sec = (list, key) => (list.length ? `<div class="sec">${esc(t(key, { n: list.length }))}</div>` + list.map(rowFn).join("") : "");
      custom = sec(items.filter((i) => i.error), "err_n") + sec(items.filter((i) => !i.error && i.enabled).sort(byLt), "recent_n") + sec(items.filter((i) => !i.error && !i.enabled).sort(byLt), "off_n");
    }
    if (cat === "offline") {
      const bad = items.filter((i) => i.active), groups = {};
      for (const i of bad) (groups[i.integ] ||= []).push(i);
      const label = (k) => (k ? h.localize?.(`component.${k}.title`) || k.replace(/_/g, " ").replace(/^./, (m) => m.toUpperCase()) : t("no_room"));
      custom = bad.length ? Object.keys(groups).sort((a, b) => label(a).localeCompare(label(b))).map((k) => `<div class="sec">${esc(label(k))} (${groups[k].length})</div>` + groups[k].sort((a, b) => Date.parse(a.since) - Date.parse(b.since)).map((i) => `<div class="row">${name(i, esc(this._areaName(i)))}<div class="s" style="margin:0;white-space:nowrap">${esc(t("off_for", { t: dur(i) }))}</div></div>`).join("")).join("") : `<div class="empty">${t("all_reachable")}</div>`;
    }
    if (cat === "air" && items.length) {
      areaMode = false;
      const need = items.filter((i) => i.active), okr = items.filter((i) => !i.active);
      custom = (need.length ? `<div class="sec">${esc(t("active_n", { n: need.length }))}</div>` + need.map(rowFn).join("") : "") + (okr.length ? `<div class="sec">${esc(need.length ? t("more_n", { n: okr.length }) : t("all_ok_n", { n: okr.length }))}</div>` + okr.map(rowFn).join("") : "");
    }
    if (cat === "power" && items.length) {
      const live = items.filter((i) => i.active), total = items.reduce((a, i) => a + i.w, 0), byArea = new Map();
      for (const i of items) { const k = i.area || "", g = byArea.get(k) || { sum: 0, rows: [] }; g.sum += i.w; if (i.active) g.rows.push(i); byArea.set(k, g); }
      const alabel = (k) => (k && h.areas?.[k]?.name) || t("no_room");
      areaMode = false;
      custom = `<div class="row"><div class="n"><b>${esc(t("total"))}</b></div><div class="s" style="margin:0;font-size:20px;font-weight:600;color:var(--hrc-text);white-space:nowrap">${esc(fmtPower(h, total))}</div></div>`
        + (live.length ? [...byArea.entries()].filter(([, g]) => g.rows.length).sort((a, b) => b[1].sum - a[1].sum).map(([k, g]) => `<div class="sec">${esc(alabel(k))} · ${esc(fmtPower(h, g.sum))}</div>` + g.rows.map(rowFn).join("")).join("") : `<div class="empty">${t("no_consumers")}</div>`);
    }
    const split = !custom && !["covers", "awnings", "presence"].includes(cat);
    const act = split ? items.filter((i) => i.active) : [], rest = custom ? [] : split ? items.filter((i) => !i.active) : items;
    if (cat === "windows" || cat === "doors" || cat === "garage") act.sort((x, y) => Date.parse(x.since) - Date.parse(y.since));
    const groups = new Map();
    for (const i of rest) { const k = i.area || ""; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(i); }
    const label = (k) => (k && h.areas?.[k]?.name) || t("no_room");
    const keys = [...groups.keys()].sort((a, b) => (a === "" ? 1 : b === "" ? -1 : label(a).localeCompare(label(b))));
    const showSec = cat !== "presence" && keys.length > 1;
    let body = custom;
    if (act.length) {
      areaMode = true;
      body += `<div class="sec">${esc(t("active_n", { n: act.length }))}</div>` + act.map(rowFn).join("");
      areaMode = false;
    }
    if (rest.length) {
      if (act.length && !showSec) body += `<div class="sec">${esc(t("more_n", { n: rest.length }))}</div>`;
      body += keys.map((k) => (showSec ? `<div class="sec">${esc(label(k))}</div>` : "") + groups.get(k).map(rowFn).join("")).join("");
    }
    if (!body) { body = `<div class="empty">${t("empty")}</div>`; head = ""; }
    const rooms = arr(this._cfg.rooms), room = rooms.length === 1 ? h.areas?.[rooms[0]]?.name || "" : "";
    return this._dialog(`${esc(room)}${room ? " · " : ""}${esc(catTitle(h, cat))}`, head, body);
  }


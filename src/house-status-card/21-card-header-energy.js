  _header() {
    const h = this._hass, c = this._cfg, t = (k, v) => tr(h, k, v);
    const map = this._stationMap(), sv = (k) => this._sv(k, map);
    const w = c.weather && h.states[c.weather], hasStation = STATION_KEYS.some((k) => map[k]);
    let tone = "", wx = "";
    if (w || hasStation) {
      const cond = w?.state, night = this._isNight(w);
      const label = w ? (h.formatEntityState && h.formatEntityState(w)) || h.localize?.("component.weather.entity_component._.state." + cond) || cond : "";
      let icon = w ? WEATHER_ICONS[cond] || "mdi:weather-cloudy" : "mdi:thermometer";
      if (night && cond === "sunny") icon = "mdi:weather-night"; else if (night && cond === "partlycloudy") icon = "mdi:weather-night-partly-cloudy"; else if (!night && cond === "clear-night") icon = "mdi:weather-sunny";
      tone = !w ? "" : ["rainy", "pouring", "lightning", "lightning-rainy", "snowy", "snowy-rainy", "hail", "fog"].includes(cond) ? "wet" : night ? "night" : ["sunny", "partlycloudy"].includes(cond) ? "sun" : "cloud";
      const slots = [];
      // 1) Temperatur
      const tmp = sv("st_temp"), feels = sv("st_feels"), dew = sv("st_dewpoint");
      let tText = tmp?.text;
      if (!tmp && w && w.attributes.temperature != null) tText = numFmt(h, Math.round(w.attributes.temperature * 10) / 10) + " " + (w.attributes.temperature_unit || h.config?.unit_system?.temperature || "°C");
      let sub = esc(label || ""), subCol = "";
      if (tmp && feels && Math.abs(feels.raw - tmp.raw) >= 2) sub = [label, t("feels", { v: feels.text.replace(/ ?°[CF]$/, "°") })].filter(Boolean).map(esc).join(" · ");
      if (tmp && tmp.raw <= 1 && dew && dew.raw <= 0) { sub = icoPx("mdi:snowflake-alert", 13, "var(--hrc-open)") + " " + esc(t("frost")); subCol = "var(--hrc-open)"; }
      if (tText) slots.push(`<div class="hd wx" data-wx="1"><ha-icon icon="${icon}"></ha-icon><div class="wv"><div class="hv">${esc(tText)}</div><div class="hl"${subCol ? ` style="color:${subCol}"` : ""}>${sub}</div></div></div>`);
      // 2) Wind
      const wind = sv("st_wind"), gust = sv("st_gust"), mg = sv("st_max_gust"), dir = sv("st_wind_dir");
      if (wind) {
        const rot = dir ? (dir.raw + 180) % 360 : null;
        let ws = [dir ? this._compass(dir.raw) : "", gust ? t("gustl", { v: numFmt(h, (h.config?.unit_system?.length || "km") === "km" ? gust.raw : gust.raw / 1.609344, 0) }) : ""].filter(Boolean).join(" · "), wcol = "";
        if (mg && mg.raw >= Number(c.storm_gust)) { ws = t("storm", { v: mg.text }); wcol = "var(--hrc-warn)"; }
        slots.push(`<div class="hd wnd" data-wx="1">${rot != null ? `<ha-icon icon="mdi:navigation" style="transform:rotate(${rot}deg)"></ha-icon>` : '<ha-icon icon="mdi:weather-windy"></ha-icon>'}<div class="wv"><div class="hv">${esc(wind.text)}</div><div class="hl"${wcol ? ` style="color:${wcol}"` : ""}>${esc(ws)}</div></div></div>`);
      }
      // 3) Regen oder Luftfeuchte
      const rate = sv("st_rain_rate"), ev = sv("st_rain_event"), day = sv("st_rain_day"), hum = sv("st_humidity");
      if (rate && rate.raw > 0.05) {
        const heavy = rate.raw >= Number(c.heavy_rain), col = heavy ? "var(--hrc-alert)" : "var(--hrc-open)";
        slots.push(`<div class="hd rain" data-wx="1"><ha-icon icon="${heavy ? "mdi:weather-pouring" : "mdi:weather-rainy"}" style="color:${col}"></ha-icon><div class="wv"><div class="hv" style="color:${col}">${esc(rate.text)}</div><div class="hl">${esc(heavy ? t("heavy") + (day ? " · " + t("today_v", { v: day.text }) : "") : day ? t("today_v", { v: day.text }) : ev ? t("event_v", { v: ev.text }) : "")}</div></div></div>`);
      } else if (hum) {
        slots.push(`<div class="hd hum" data-wx="1"><ha-icon icon="mdi:water-percent"></ha-icon><div class="wv"><div class="hv">${esc(hum.text)}</div><div class="hl">${esc(dew ? t("dew_v", { v: dew.text.replace(/ ?°[CF]$/, "°") }) : day ? t("today_v", { v: day.text }) : "")}</div></div></div>`);
      } else if (rate) {
        slots.push(`<div class="hd hum" data-wx="1"><ha-icon icon="mdi:weather-rainy"></ha-icon><div class="wv"><div class="hv">${t("dry")}</div><div class="hl">${esc(day ? t("today_v", { v: day.text }) : "")}</div></div></div>`);
      }
      // 4) UV nur ab Index 3
      const uv = sv("st_uv");
      if (uv && uv.raw >= 3) {
        const col = uv.raw >= 6 ? "var(--hrc-warn)" : "var(--hrc-moving)";
        slots.push(`<div class="hd uv" data-wx="1"><ha-icon icon="mdi:sun-wireless-outline" style="color:${col}"></ha-icon><div class="wv"><div class="hv" style="color:${col}">${esc(t("uv_v", { v: uv.text }))}</div></div></div>`);
      }
      if (slots.length) wx = `<div class="head wxh ${tone}">${slots.join("")}</div>`;
    }
    // Energie-Kopfzeile nur ohne Energiefluss (mit Energiefluss stehen Solar und Batterie dort)
    let en = "";
    if (!c.energy_flow) {
      const parts = [], ec = this._ec();
      const solar = arr(ec.solar_power).filter((id) => h.states[id]);
      const val = (id) => entState(h, id), etxt = (st) => kwhTxt(h, st);
      if (solar.length) {
        const sum = solar.reduce((a, id) => a + (isNaN(toW(h.states[id])) ? 0 : toW(h.states[id])), 0);
        const extra = this._solarExtra("hl");
        parts.push(`<div class="hd sol" data-more="${esc(solar[0])}"><ha-icon icon="mdi:solar-power-variant"></ha-icon><div class="bw"><div class="hv">${fmtPower(h, sum)}</div>${extra || `<div class="hl">${tr(h, "solar")}</div>`}</div></div>`);
      }
      const en2 = this._energy();
      if (en2.house != null) {
        const ht = val(ec.house_today), g = en2.grid, imp = g != null && g >= 1, exp = g != null && g <= -1;
        const gl = g != null ? `<div class="hl" style="color:${imp ? "var(--hrc-open)" : exp ? "var(--hrc-ok)" : ""}">${esc(imp ? t("f_import") + " " + fmtPower(h, g) : exp ? t("f_export") + " " + fmtPower(h, -g) : t("f_grid") + " " + fmtPower(h, 0))}</div>` : "";
        parts.push(`<div class="hd hse"${en2.houseId ? ` data-more="${esc(en2.houseId)}"` : ""}><ha-icon icon="mdi:home-lightning-bolt-outline"></ha-icon><div class="bw"><div class="hv">${fmtPower(h, en2.house)}</div><div class="hl">${esc(ht ? t("today_v", { v: etxt(ht) }) : t("f_house"))}</div>${gl}</div></div>`);
      }
      const b = ec.battery && h.states[ec.battery];
      if (b) {
        const v = parseFloat(b.state), ok = !isNaN(v), pct = ok ? Math.max(0, Math.min(100, v)) : 0;
        let flow = 0, ptxt = "";
        if (en2.bat != null && Math.abs(en2.bat) >= en2.act) { flow = en2.bat > 0 ? 1 : -1; ptxt = fmtPower(h, Math.abs(en2.bat)); }
        const icon = batteryIcon(ok ? pct : NaN, flow > 0);
        const col = pct < nmv(this._cfg.soc_alert, 20) ? "alert" : pct < nmv(this._cfg.soc_warn, 40) ? "warn" : "ok";
        const label = flow > 0 ? tr(h, "charging", { p: ptxt }) : flow < 0 ? tr(h, "discharging", { p: ptxt }) : tr(h, "battery");
        const fcol = flow > 0 ? "var(--hrc-ok)" : "var(--hrc-heat)";
        const fico = flow ? `<span class="fa">${icoPx(flow > 0 ? "mdi:arrow-up-bold" : "mdi:arrow-down-bold", 14, fcol)}</span>` : "";
        parts.push(`<div class="hd bat ${col} ${flow > 0 ? "chg" : flow < 0 ? "dis" : ""}" data-more="${esc(ec.battery)}"><ha-icon icon="${icon}"></ha-icon><div class="bw"><div class="hv">${ok ? Math.round(v) + " %" : esc(b.state)}${fico}</div>
          <div class="bar"><i style="width:${pct}%"></i></div><div class="hl">${esc(label)}</div></div></div>`);
      }
      if (parts.length) en = `<div class="head en">${parts.join("")}</div>`;
    }
    return { wx, en };
  }

  _weatherPopup() {
    const h = this._hass, t = (k, v) => tr(h, k, v), map = this._stationMap(), sv = (k) => this._sv(k, map);
    const groups = [
      ["g_temp", ["st_temp", "st_feels", "st_dewpoint", "st_humidity"]],
      ["g_wind", ["st_wind", "st_wind_dir", "st_gust", "st_max_gust"]],
      ["g_rain", ["st_rain_rate", "st_rain_event", "st_rain_hour", "st_rain_day", "st_rain_week", "st_rain_month", "st_rain_year"]],
      ["g_air", ["st_pressure", "st_uv", "st_solar", "st_lux"]],
      ["g_indoor", ["st_in_temp", "st_in_humidity", "st_in_dewpoint"]],
    ];
    let body = "";
    for (const [g, keys] of groups) {
      const rows = keys.map((k) => {
        const v = sv(k);
        if (!v) return "";
        const txt = k === "st_wind_dir" ? `${v.text} (${this._compass(v.raw)})` : v.text;
        return `<div class="row"><div class="n" data-more="${esc(v.id)}">${esc(t(k))}</div><div class="s" style="color:var(--hrc-text);margin:0;white-space:nowrap">${esc(txt)}</div></div>`;
      }).join("");
      if (rows) body += `<div class="sec">${esc(t(g))}</div>${rows}`;
    }
    const w = this._cfg.weather && h.states[this._cfg.weather];
    if (w) body = `<div class="row"><div class="n" data-more="${esc(this._cfg.weather)}">${esc(t("weather"))}</div><div class="s" style="color:var(--hrc-text);margin:0">${esc((h.formatEntityState && h.formatEntityState(w)) || w.state)}</div></div>` + body;
    if (!body) body = `<div class="empty">${t("empty")}</div>`;
    return this._dialog(esc(t("weather")), "", body);
  }

  // Konfiguration mit Energiegerät: erkannte Sensoren füllen leere Felder; eigene Zuordnungen haben Vorrang
  _ec() {
    const c = this._cfg, dev = c.energy_device, h = this._hass;
    if (!dev || !h) return c;
    const ids = (this._registry().byDev[dev] || []).filter((id) => id.startsWith("sensor.") && h.states[id]);
    const key = dev + "|" + ids.join(",");
    if (this._ecKey === key && this._ecSrc === c) return this._ecVal;
    const m = detectEnergy(h, ids), pick = (v, a) => (v === "-" ? "" : v || a || "");
    const sp = arr(c.solar_power);
    const val = { ...c, _m: m, solar_power: sp.includes("-") ? [] : sp.length ? sp : m.solar_power ? [m.solar_power] : [], battery: pick(c.battery, m.battery), inverter_ac: pick(c.inverter_ac, m.inv_ac), solar_today: pick(c.solar_today, m.solar_today), house_today: pick(c.house_today, m.house_today), house_power: pick(c.house_power, m.house_power), battery_charge: pick(c.battery_charge, m.bat_charge), battery_discharge: pick(c.battery_discharge, m.bat_discharge), grid_power: pick(c.grid_power, m.grid_power), grid_import: pick(c.grid_import, m.grid_power ? "" : m.grid_import), grid_export: pick(c.grid_export, m.grid_power ? "" : m.grid_export) };
    this._ecKey = key; this._ecSrc = c; this._ecVal = val;
    return val;
  }

  _energy() {
    const h = this._hass, c = this._ec(), m = c._m || {};
    const w = (id) => { const v = id && h.states[id] ? toW(h.states[id]) : NaN; return isNaN(v) ? null : v; };
    const pair = (a, b) => { const x = w(a), y = w(b); return x == null && y == null ? null : Math.abs(x || 0) - Math.abs(y || 0); };
    const solarIds = arr(c.solar_power).filter((id) => h.states[id]);
    const sv = solarIds.map(w).filter((v) => v != null);
    const solar = sv.length ? sv.reduce((a, b) => a + b, 0) : null;
    let bat = null, grid = null;
    if (c.battery_power) { bat = w(c.battery_power); if (bat != null && c.battery_power_invert) bat = -bat; }
    else if (c.battery_charge || c.battery_discharge) bat = pair(c.battery_charge, c.battery_discharge);
    if (c.grid_power) { grid = w(c.grid_power); if (grid != null && c.grid_power_invert) grid = -grid; }
    else if (c.grid_import || c.grid_export) grid = pair(c.grid_import, c.grid_export);
    let house = w(c.house_power);
    if (house == null && (grid != null || bat != null) && (solar != null || grid != null)) house = Math.max(0, (solar || 0) + (grid || 0) - (bat || 0));
    const soc = c.battery && h.states[c.battery] ? parseFloat(h.states[c.battery].state) : NaN;
    const capSt = !(Number(c.battery_capacity) > 0) && m.capacity ? kwhOf(entState(h, m.capacity)) : null;
    const cap = Number(c.battery_capacity) > 0 ? Number(c.battery_capacity) : capSt > 0 ? capSt : 0;
    // Pfade nur, wenn die Integration die Aufteilung als vollständig meldet
    const ok = m.status && h.states[m.status]?.state === "complete";
    const paths = ok ? { sh: w(m.p_sh), sb: w(m.p_sb), bh: w(m.p_bh), gb: w(m.p_gb), gh: w(m.p_gh) } : null;
    // Wandlungsverlust: Solarleistung (DC) minus AC-Ausgang des Wechselrichters; nur plausible Werte (0 bis 30 %)
    const num = (v, d) => (v === undefined || v === "" || isNaN(Number(v)) ? d : Number(v));
    const act = Math.max(1, num(c.flow_min_power, 20)), ac = w(c.inverter_ac);
    // Energiebilanz am Hybrid-Wechselrichter (DC-Seite): Solar + Entladen - Laden - AC-Ausgang (AC negativ = Netzbezug in den Wechselrichter)
    let loss = null;
    if (solar != null && ac != null) {
      const chgW = bat != null && bat > 0 ? bat : 0, disW = bat != null && bat < 0 ? -bat : 0;
      const input = solar + disW + Math.max(0, -ac), lw = solar + disW - chgW - ac, pc = input > 0 ? (lw / input) * 100 : 0;
      if (input >= num(c.loss_min_solar, 50) && lw >= act && pc <= num(c.loss_max_pct, 30)) loss = { w: lw, pct: pc };
    }
    return { solar, loss, act, ac, acId: c.inverter_ac, bat, grid, house, soc: isNaN(soc) ? null : soc, cap, paths, solarId: solarIds[0], batId: c.battery_power || c.battery, gridId: c.grid_power || c.grid_import, houseId: c.house_power };
  }

  _arrow(dir, on, color, dim = false) {
    return `<svg class="ar ${dir} ${on ? "on" : dim ? "faint" : ""}" viewBox="0 0 44 16" width="44" height="16" style="color:${on || dim ? color : "var(--hrc-muted)"}" aria-hidden="true">
      <line x1="2" y1="8" x2="35" y2="8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 5"/><path d="M33 3 L42 8 L33 13 Z" fill="currentColor"/></svg>`;
  }

  // Senkrechter Pfeil (Solar -> Haus), ohne Drehung, damit er sich nicht mit Nachbarn überlagert
  _varrow(on, color, up = false) {
    return `<svg class="ar v ${up ? "u" : ""} ${on ? "on" : ""}" viewBox="0 0 16 44" width="16" height="44" style="color:${on ? color : "var(--hrc-muted)"}" aria-hidden="true">
      <line x1="8" y1="2" x2="8" y2="34" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 5"/><path d="M3 33 L8 42 L13 33 Z" fill="currentColor"/></svg>`;
  }

  // Solar: Ertrag heute, Prognose und Fortschrittsbalken (Kopfzeile: Zeilenklasse "hl"; Energiefluss: "nl" und Balken "nb")
  _solarExtra(line, barCls = "") {
    const h = this._hass, c = this._ec(), td = entState(h, c.solar_today), fc = entState(h, c.solar_forecast);
    let x = "";
    if (td) x += `<div class="${line}">${esc(tr(h, "today_v", { v: kwhTxt(h, td) }))}</div>`;
    if (fc) {
      const f = kwhOf(fc), d = td ? kwhOf(td) : null;
      if (f > 0 && d != null) x += `<div class="bar sb${barCls}${d >= f ? " done" : ""}"><i style="width:${Math.max(2, Math.min(100, (d / f) * 100)).toFixed(0)}%"></i></div>`;
      x += `<div class="${line}">${esc(td ? tr(h, "of", { n: kwhTxt(h, fc) }) : tr(h, "forecast_v", { v: kwhTxt(h, fc) }))}</div>`;
    }
    return x;
  }

  // Sonnenbogen hinter dem Energiefluss: Tagesbahn aus Standort und Datum, Punkt aus sun.sun (Elevation, Aufgang/Untergang); Zeiten oben in den Ecken
  _sunBg(h, arcOn, timesOn, nightOn) {
    const st = h.states["sun.sun"];
    if (!st) return "";
    const rad = Math.PI / 180, now = new Date();
    let inner = "", night = false;
    const lat = Number(h.config?.latitude);
    if (arcOn && !isNaN(lat)) {
      const doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5);
      const dec = -23.44 * rad * Math.cos((2 * Math.PI / 365) * (doy + 10)), phi = lat * rad;
      const sp = Math.sin(phi) * Math.sin(dec), cp = Math.cos(phi) * Math.cos(dec), cHs = -Math.tan(phi) * Math.tan(dec);
      if (cHs > -1 && cHs < 1 && cp) {
        const Hs = Math.acos(cHs), BASE = 66, AMP = 52, MAXE = 70, N = 40;
        const yOf = (e) => BASE - (Math.min(Math.max(e, 0), MAXE) / MAXE) * AMP, xOf = (H) => 4 + 92 * ((H + Hs) / (2 * Hs));
        const pts = [];
        for (let i = 0; i <= N; i++) { const H = -Hs + (2 * Hs * i) / N; pts.push(`${xOf(H).toFixed(1)} ${yOf(Math.asin(sp + cp * Math.cos(H)) / rad).toFixed(1)}`); }
        inner += `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M${pts.join(" L")}"/></svg>`;
        const el = Number(st.attributes?.elevation);
        if (!isNaN(el) && el > 0) {
          const Hn = Math.min(Math.acos(Math.max(-1, Math.min(1, (Math.sin(el * rad) - sp) / cp))), Hs);
          const rising = st.attributes?.rising ?? Number(st.attributes?.azimuth) < 180;
          inner += `<i class="sundot" style="left:${xOf(rising ? -Hn : Hn).toFixed(1)}%;top:${yOf(el).toFixed(1)}%"></i>`;
        } else if (nightOn && !isNaN(el)) {
          // Nacht: Mond mit aktueller Phase wandert zwischen Sonnenuntergang und nächstem Sonnenaufgang über den Bogen, dazu ein paar Sterne
          night = true;
          const t1 = Date.parse(st.attributes?.next_setting) - 864e5, t2 = Date.parse(st.attributes?.next_rising);
          if (t2 > t1) {
            const f = Math.max(0.03, Math.min(0.97, (now.getTime() - t1) / (t2 - t1))), Hm = -Hs + 2 * Hs * f;
            const phaseMap = ["new_moon", "waxing_crescent", "first_quarter", "waxing_gibbous", "full_moon", "waning_gibbous", "last_quarter", "waning_crescent"];
            let pi = phaseMap.indexOf(h.states["sensor.moon"]?.state);
            if (pi < 0) pi = Math.floor((((now.getTime() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / 29.530588853) % 1 + 1) % 1 * 8 + 0.5) % 8;
            const mi = ["moon-new", "moon-waxing-crescent", "moon-first-quarter", "moon-waxing-gibbous", "moon-full", "moon-waning-gibbous", "moon-last-quarter", "moon-waning-crescent"][pi];
            inner += `<i class="moonbg" style="left:${xOf(Hm).toFixed(1)}%;top:${yOf(Math.asin(sp + cp * Math.cos(Hm)) / rad).toFixed(1)}%">${icoPx("mdi:" + mi, 18, "var(--hrc-text)")}</i>`;
          }
          if (el < -4) inner += [[14, 16, 0], [27, 30, .7], [36, 9, 1.3], [63, 31, .4], [71, 11, 1.1], [88, 25, .2], [94, 8, 1.6]].map(([x, y, dl]) => `<i class="star" style="left:${x}%;top:${y}%;animation-delay:${dl}s"></i>`).join("");
        }
      }
    }
    if (timesOn) {
      // Heutige Zeiten: das nächste Ereignis kommt von sun.sun, ein bereits vergangenes liegt rund 24 h vor dem nächsten
      const tz = h.config?.time_zone || undefined, loc = h.locale?.language || h.language || undefined;
      const dayKey = (d) => { try { return d.toLocaleDateString("en-CA", { timeZone: tz }); } catch (e) { return d.toDateString(); } };
      const fmt = (d) => { try { return d.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit", timeZone: tz }); } catch (e) { return d.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit" }); } };
      const today = (iso) => { const d = new Date(iso); if (!iso || isNaN(d)) return null; return dayKey(d) === dayKey(now) ? d : new Date(d.getTime() - 864e5); };
      const up = today(st.attributes?.next_rising), down = today(st.attributes?.next_setting);
      if (up) inner += `<div class="suntm l${night ? " suntm-on" : ""}">${icoPx("mdi:weather-sunset-up", 14, "var(--hrc-light)")}<span>${esc(fmt(up))}</span></div>`;
      if (down) inner += `<div class="suntm r${night ? " suntm-off" : ""}">${icoPx("mdi:weather-sunset-down", 14, "var(--hrc-heat)")}<span>${esc(fmt(down))}</span></div>`;
    }
    return inner ? `<div class="sunbg${night ? " sunnight" : ""}" aria-hidden="true">${inner}</div>` : "";
  }

  _flow() {
    const h = this._hass, c = this._ec();
    if (!this._cfg.energy_flow) return "";
    const e = this._energy(), m = c._m || {}, P = e.paths, sun = this._cfg.sun_arc !== false || this._cfg.sun_times !== false ? this._sunBg(h, this._cfg.sun_arc !== false, this._cfg.sun_times !== false, this._cfg.sun_night !== false) : "";
    if (e.house == null || ![e.solar, e.bat, e.grid].some((v) => v != null)) return "";
    const ACT = e.act, node = (icon, val, label, id, col, extra = "") => `<div class="nd"${id ? ` data-more="${esc(id)}"` : ""}>${icoPx(icon, 24, col || "var(--hrc-text2)")}<div class="nv">${esc(val)}</div><div class="nl">${esc(label)}</div>${extra}</div>`;
    // Leistung eines einzelnen Pfads (nur mit vollständiger Aufteilung), eingefärbt nach Quelle
    const pl = (v, col) => (P && v != null && v >= ACT ? `<div class="pl" style="color:${col}">${esc(fmtPower(h, v))}</div>` : "");
    const cells = { solar: "", sa: "", sl: "", sr: "", bat: "", ba: "", house: "", ga: "", grid: "", wr: "", lc: "", hac: "", hl: "" };
    const hub = e.ac != null; // Wechselrichter als Mittelpunkt, wenn der AC-Ausgang vorhanden ist
    if (e.solar != null) {
      // Details stehen in den freien oberen Ecken: links Ertrag und Prognose, rechts der Wandlungsverlust
      const left = this._solarExtra("nl", " nb");
      cells.sl = left ? `<div class="cn l">${left}</div>` : "";
      cells.sr = e.loss && !hub ? `<div class="cn r"><div class="nl ls">${esc(tr(h, "f_loss", { v: fmtPower(h, e.loss.w), p: Math.round(e.loss.pct) }))}</div></div>` : "";
      cells.solar = node("mdi:solar-power-variant", fmtPower(h, e.solar), tr(h, "solar"), e.solarId, e.solar >= ACT ? "var(--hrc-light)" : "");
      cells.sa = `<div class="vc">${this._varrow(e.solar >= ACT, "var(--hrc-light)")}${hub ? (e.solar >= ACT ? `<div class="pl" style="color:var(--hrc-light)">${esc(fmtPower(h, e.solar))}</div>` : "") : P ? pl(P.sh, "var(--hrc-light)") : ""}</div>`;
    }
    const ht = entState(h, c.house_today);
    const hTk = kwhOf(ht), hIk = kwhOf(entState(h, m.t_import));
    const dayOk = hub && hTk > 0.2 && hIk != null;
    let hx = ht && !dayOk ? `<div class="nl">${esc(tr(h, "today_v", { v: kwhTxt(h, ht) }))}</div>` : "";
    if (P) {
      const tot = (P.sh || 0) + (P.bh || 0) + (P.gh || 0);
      if (tot >= ACT) {
        const cols = { solar: "var(--hrc-light)", battery: "var(--hrc-heat)", f_grid: "var(--hrc-open)" };
        const parts = [["solar", P.sh], ["battery", P.bh], ["f_grid", P.gh]].map(([k, v]) => [k, Math.round(((v || 0) / tot) * 100)]).filter(([, pc]) => pc >= Math.max(1, nmv(this._cfg.share_min_pct, 5)));
        if (parts.length >= 1) {
          if (dayOk) hx += `<div class="fcap">${esc(tr(h, "now_c").toUpperCase())}</div>`;
          hx += `<div class="sbar">${parts.map(([k, pc]) => `<i style="width:${pc}%;background:${cols[k]}"></i>`).join("")}</div>`;
          hx += `<div class="nl src">${parts.map(([k, pc]) => `<span style="color:${cols[k]}">${esc(tr(h, k))} ${pc} %</span>`).join(" · ")}</div>`;
        }
      }
    }
    if (dayOk) {
      // Tagesanteil: Netzbezug heute im Verhältnis zum Hausverbrauch heute; der Rest stammt aus Solar (inkl. zwischengespeichertem Solarstrom)
      const gp = Math.round(Math.max(0, Math.min(100, (hIk / hTk) * 100))), sp = 100 - gp;
      const seg = [["f_grid", gp, "var(--hrc-open)"], ["solar", sp, "var(--hrc-light)"]].filter(([, pc]) => pc > 0);
      hx += `<div class="fcap" style="margin-top:5px">${esc(tr(h, "today_c").toUpperCase())} · ${esc(kwhTxt(h, ht))}</div>`;
      hx += `<div class="sbar">${seg.map(([, pc, col]) => `<i style="width:${pc}%;background:${col}"></i>`).join("")}</div>`;
      hx += `<div class="nl src">${seg.map(([k, pc, col]) => `<span style="color:${col}">${esc(tr(h, k))} ${pc} %</span>`).join(" · ")}</div>`;
    }
    // Mit Wechselrichter-Ansicht stehen die Tageswerte und der Quellenbalken links neben dem Haus (spart Höhe)
    cells.house = node("mdi:home-lightning-bolt-outline", fmtPower(h, e.house), tr(h, "f_house"), e.houseId, "var(--acc)", hub ? "" : hx);
    if (hub && hx) cells.hl = `<div class="cn l hb">${hx}</div>`;
    if (e.bat != null) {
      const lvl = e.soc, okL = lvl != null, chg = e.bat >= ACT, dis = e.bat <= -ACT;
      // Darstellung wie in der Kopfzeile: Symbol nach Ladestand eingefärbt, Balken, Lade-/Entladehinweis
      const pct = okL ? Math.max(0, Math.min(100, lvl)) : 0, lc = pct < nmv(this._cfg.soc_alert, 20) ? "alert" : pct < nmv(this._cfg.soc_warn, 40) ? "warn" : "ok";
      const pw = fmtPower(h, Math.abs(e.bat)), fcol = chg ? "var(--hrc-ok)" : "var(--hrc-heat)";
      const fa = chg || dis ? `<span class="fa">${icoPx(chg ? "mdi:arrow-up-bold" : "mdi:arrow-down-bold", 12, fcol)}</span>` : "";
      let eta = "";
      const cap = e.cap;
      if (okL && cap > 0 && (chg || dis)) {
        const min = ((chg ? 100 - lvl : lvl) / 100) * cap * 1000 / Math.abs(e.bat) * 60;
        if (isFinite(min) && min > 0 && min < 48 * 60) eta = tr(h, chg ? "full_in" : "empty_in", { t: fmtDuration(min) });
      }
      const status0 = chg ? tr(h, "charging", { p: pw }) : dis ? tr(h, "discharging", { p: pw }) : tr(h, "battery"), status = status0.charAt(0).toUpperCase() + status0.slice(1);
      const iconCol = okL ? `var(--hrc-${lc})` : chg ? "var(--hrc-ok)" : dis ? "var(--hrc-heat)" : "";
      cells.bat = `<div class="nd bat ${okL ? lc : ""} ${chg ? "chg live" : dis ? "dis live" : ""}"${e.batId ? ` data-more="${esc(e.batId)}"` : ""}>${icoPx(batteryIcon(okL ? lvl : NaN, chg), 24, iconCol)}<div class="nv">${okL ? Math.round(lvl) + " %" : esc(pw)}${fa}</div>${okL ? `<div class="bar nb"><i style="width:${pct}%"></i></div>` : ""}<div class="nl"${chg || dis ? ` style="color:${fcol}"` : ""}>${esc(status)}</div>${eta ? `<div class="nl">${esc(eta)}</div>` : ""}</div>`;
      cells.ba = this._arrow(chg ? "l" : "r", chg || dis, chg ? "var(--hrc-ok)" : "var(--hrc-heat)") + (P ? (chg ? pl(P.sb, "var(--hrc-light)") + pl(P.gb, "var(--hrc-open)") : dis ? pl(Math.abs(e.bat), "var(--hrc-heat)") : "") : "");
    }

    if (e.grid != null) {
      // Richtung ab 1 W anzeigen (abgeblendet); Farbe und Animation erst ab der Schwelle für aktive Flüsse
      const gi = e.grid >= 1, ge = e.grid <= -1, imp = e.grid >= ACT, exp = e.grid <= -ACT, gcol = gi ? "var(--hrc-open)" : "var(--hrc-ok)";
      cells.grid = node("mdi:transmission-tower", fmtPower(h, Math.abs(e.grid)), tr(h, gi ? "f_import" : ge ? "f_export" : "f_grid"), e.gridId, imp ? "var(--hrc-open)" : exp ? "var(--hrc-ok)" : "");
      const glab = imp && P ? pl(P.gh, gcol) : gi || ge ? `<div class="pl" style="color:${imp || exp ? gcol : "var(--hrc-text2)"}">${esc(fmtPower(h, Math.abs(e.grid)))}</div>` : "";
      cells.ga = this._arrow(gi ? "l" : "r", imp || exp, imp || exp ? gcol : "var(--hrc-text2)", gi || ge) + glab;
    }
    if (hub) {
      // Solar -> Wechselrichter -> Haus; die Batterie hängt am Wechselrichter. AC-Ausgang negativ = Netzbezug in den Wechselrichter
      const acOn = Math.abs(e.ac) >= ACT, fromGrid = e.ac <= -ACT, acCol = fromGrid ? "var(--hrc-open)" : "var(--hrc-light)";
      const active = (e.solar || 0) >= ACT || acOn || Math.abs(e.bat || 0) >= ACT;
      cells.wr = `<div class="nd wr"${e.acId ? ` data-more="${esc(e.acId)}"` : ""}>${icoPx("mdi:current-ac", 28, active ? "var(--hrc-light)" : "")}<div class="nl">${esc(tr(h, "f_inverter"))}</div></div>`;
      // Oben rechts: Autarkie und Eigenverbrauch heute aus den Tageszählern (nur mit vorhandenen Werten)
      const sTd = kwhOf(entState(h, c.solar_today)), hTd = kwhOf(entState(h, c.house_today)), iTd = kwhOf(entState(h, m.t_import)), eTd = kwhOf(entState(h, m.t_export));
      const kpi = (label, pct, col) => `<div class="nl">${esc(label)} ${pct} %</div><div class="bar nb"><i style="width:${Math.max(2, pct)}%;background:${col}"></i></div>`;
      let kp = "";
      // Durchschnittsverbrauch seit Mitternacht (erst ab einer Stunde Tagesverlauf aussagekräftig)
      let hrs = 0;
      try { const pt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: h.config?.time_zone || undefined }).formatToParts(new Date()); hrs = Number(pt.find((p) => p.type === "hour")?.value) + Number(pt.find((p) => p.type === "minute")?.value) / 60; } catch (err) { const d0 = new Date(); hrs = d0.getHours() + d0.getMinutes() / 60; }
      if (hTd > 0.2 && hrs >= 1) kp += `<div class="nl">${esc(tr(h, "f_avg"))} ${esc(fmtPower(h, (hTd * 1000) / hrs))}</div>`;
      if (sTd > 0.1 && eTd != null) kp += kpi(tr(h, "f_selfuse"), Math.round(Math.max(0, Math.min(100, (1 - eTd / sTd) * 100))), "var(--hrc-light)");
      cells.sr = kp ? `<div class="cn r">${kp}</div>` : "";
      // Wandlungsverlust als ruhiger Fluss nach rechts: gedämpfter Pfeil, Watt und Prozent, Wärmesymbol am Ende (ab 10 % in Warnfarbe)
      if (e.loss) {
        const lcol = e.loss.pct >= nmv(this._cfg.loss_warn_pct, 10) ? "var(--hrc-warn)" : "var(--hrc-text2)", ltip = esc(tr(h, "f_loss", { v: fmtPower(h, e.loss.w), p: Math.round(e.loss.pct) }));
        cells.lc = `<div class="c4 r3 lossf" title="${ltip}">${this._arrow("r", true, lcol)}<div class="pl" style="color:${lcol}">${esc(fmtPower(h, e.loss.w))}</div><div class="pl pc" style="color:${lcol}">${Math.round(e.loss.pct)} %</div></div><div class="c5 r3 lossi" title="${ltip}">${icoPx("mdi:heat-wave", 20, lcol)}</div>`;
      }
      cells.hac = `<div class="vc">${this._varrow(acOn, acCol, fromGrid)}${acOn ? `<div class="pl" style="color:${acCol}">${esc(fmtPower(h, Math.abs(e.ac)))}</div>` : ""}</div>`;
    }
    // Tageswerte des Energiegeräts (nur vorhandene)
    const ft = [["f_import", m.t_import], ["f_export", m.t_export], ["ft_charged", m.t_charge], ["ft_discharged", m.t_discharge]]
      .map(([k, id]) => { const st = entState(h, id); return st ? tr(h, k) + " " + kwhTxt(h, st) : ""; }).filter(Boolean);
    const foot = ft.length ? `<div class="ft"><b>${esc(tr(h, "ft_today"))}</b>${ft.map((x) => `<span>${esc(x)}</span>`).join("")}</div>` : "";
    if (hub) return `<div class="flow">${sun}${cells.sl}<div class="c3 r1">${cells.solar}</div>${cells.sr}<div class="c3 r2">${cells.sa}</div>
      <div class="c1 r3">${cells.bat}</div><div class="c2 r3">${cells.ba}</div><div class="c3 r3">${cells.wr}</div>${cells.lc}<div class="c3 r4">${cells.hac}</div>
      ${cells.hl}<div class="c3 r5">${cells.house}</div><div class="c4 r5">${cells.ga}</div><div class="c5 r5">${cells.grid}</div>${foot.replace('class="ft"', 'class="ft" style="grid-row:6"')}</div>`;
    return `<div class="flow">${sun}${cells.sl}<div class="c3 r1">${cells.solar}</div>${cells.sr}<div class="c3 r2">${cells.sa}</div>
      <div class="c1 r3">${cells.bat}</div><div class="c2 r3">${cells.ba}</div><div class="c3 r3">${cells.house}</div><div class="c4 r3">${cells.ga}</div><div class="c5 r3">${cells.grid}</div>${foot}</div>`;
  }


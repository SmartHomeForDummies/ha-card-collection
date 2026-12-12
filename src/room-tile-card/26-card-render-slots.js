    // ---------- Slot-Renderer (p = Positions-Style, s = Slot-Konfiguration, id = Slot-Name) ----------
    // Farbe eines Zustands: eigene Einstellung (state_colors) oder Standardfarbe der Funktion
    const sc = (s, key, def) => stateColorOf(s?.state_colors, key) || def;
    const glowOf = (c, a = 55) => `filter:drop-shadow(0 0 5px color-mix(in srgb, ${c} ${a}%, transparent));`;

    // Komfort-/Eco-Pill: Tippen setzt die Temperatur, langer Druck öffnet die Details zum Bearbeiten des Werts.
    // Die Pill, deren Wert zum aktuellen Sollwert passt, ist hervorgehoben.
    const pillAt = (id, icon, p) => {
      if (!id || !st[id]) return '';
      const val = Number(st[id].state);
      const label = isNaN(val) ? '–' : f(val) + '°';
      const on = !noTemp && isFinite(val) && isFinite(t) && Math.abs(t - val) < 0.05;
      return `<div class="abs cx" style="${p}">
        <div class="pill${on ? ' on' : ''}" data-tap="set-temp" data-entity="${esc(id)}" data-hold="more-info" role="button">${ico(icon, 17, ACC)}${label}</div></div>`;
    };
    // Plus-/Minus-Taste für die Solltemperatur (mit appearance.temp_buttons: false ausgeblendet)
    const tempBtnAt = (act, icon, label, p) =>
      v.temp_buttons !== false && !noTemp && !isNaN(t)
        ? `<div class="abs cx tb" data-tap="${act}" data-entity="${esc(v.climate)}" role="button" aria-label="${label}" style="${p}">${ico(icon, 22, T3)}</div>`
        : '';

    // Symbol einer Gruppe (Licht, Schalter, Szenen, Leistung): Icon, Farbe, optional Badge, Text oder Tooltip; Tippen öffnet das Popup
    const tileHtml = (p, o) => {
      const icon = `<div${o.blink ? ' class="blink"' : ''}${o.title ? ` title="${esc(o.title)}"` : ''} style="position:relative">${slotIco(o.icon, S, o.col, o.glow || '')}${o.badge || ''}</div>`;
      return `<div class="abs cx" data-tap="${GROUP_DEFS[o.type].popup}" data-entity="${esc(v.climate)}" role="button" aria-label="${t_(GROUP_DEFS[o.type].title)}" style="${p}">${
        o.text ? `<div class="stack" style="width:${stackW}">${icon}<span style="${stackSpan}">${esc(o.text)}</span></div>` : icon
      }</div>`;
    };
    const groupTile = (type, p, s) => {
      const ids = this._groupIds(type);
      if (type !== 'light' && !ids.length) return '';
      const o = { type };
      if (type === 'scene') {
        const info = this._sceneInfo();
        const on = !!info.active;
        Object.assign(o, {
          icon: on ? ic('icon_scene_active') : ic('icon_scene'),
          col: on ? sc(s, 'active', ACC) : sc(s, 'idle', MUT),
          title: on ? st[info.active].attributes?.friendly_name || info.active : '',
        });
        o.glow = on ? glowOf(o.col) : '';
      } else if (type === 'safety') {
        const alarms = ids.filter((id) => st[id].state === 'on');
        const known = ids.some((id) => ['on', 'off'].includes(st[id].state));
        const alarm = alarms.length > 0;
        o.icon = alarm ? ic('icon_safety_alarm') : ic('icon_safety');
        o.col = alarm ? sc(s, 'alarm', ALERT_COLOR) : known ? sc(s, 'ok', MUT) : sc(s, 'unknown', MUT);
        o.glow = alarm ? glowOf(o.col, 65) : '';
        o.blink = alarm;
        o.badge = alarm ? badgeHtml(alarms.length, o.col) : '';
        o.title = alarms.map((id) => st[id].attributes?.friendly_name || id).join(', ');
      } else if (type === 'media') {
        const list = ids.map((id) => st[id]);
        const playing = list.filter((e) => ['playing', 'buffering'].includes(e.state));
        const active = playing.length + (s.on_is_active === false ? 0 : list.filter((e) => e.state === 'on').length);
        const paused = list.some((e) => e.state === 'paused');
        const on = active > 0;
        o.icon = on || paused ? ic('icon_media') : ic('icon_media_off');
        o.col = on ? sc(s, 'playing', ACC) : paused ? sc(s, 'paused', OPEN_COLOR) : sc(s, 'idle', MUT);
        o.glow = on ? glowOf(o.col) : '';
        o.badge = active > 1 ? badgeHtml(active, o.col) : '';
        const a = (playing[0] || {}).attributes || {};
        o.title = [a.media_artist, a.media_title].filter(Boolean).join(' – ');
      } else if (type === 'battery') {
        const bi = this._batteryGroupInfo();
        const known = !!bi.lowest;
        const weak = bi.weak > 0;
        o.icon = batteryIcon(bi.min);
        o.col = known ? batteryColor(bi.min, v) : MUT;
        o.glow = weak ? glowOf(o.col) : '';
        o.badge = weak ? badgeHtml(bi.weak, o.col) : '';
        o.text = known ? `${Math.round(bi.min)}%` : '–';
        o.title = known ? st[bi.lowest.id]?.attributes?.friendly_name || bi.lowest.id : '';
      } else if (type === 'power') {
        const pi = this._powerInfo();
        const active = isFinite(pi.total) && Math.abs(pi.total) >= 1;
        const hit = slotRanges(s).filter((r) => pi.total >= r.above).sort((a, b) => b.above - a.above)[0];
        o.icon = ic('icon_power');
        o.col = active ? colorOf(hit?.color) || colorOf(s.color) || ACC : MUT;
        o.glow = active ? glowOf(o.col) : '';
        o.text = fmtPower(pi.total, s.unit, lang);
      } else {
        const n = ids.filter((id) => st[id]?.state === 'on').length;
        const on = n > 0;
        o.icon = on ? ic(`icon_${type}`) : ic(`icon_${type}_off`);
        o.col = on ? sc(s, 'on', type === 'light' ? LIGHT_COLOR : ACC) : sc(s, 'off', MUT);
        o.glow = on ? glowOf(o.col) : '';
        o.badge = on ? badgeHtml(n, o.col) : '';
      }
      return tileHtml(p, o);
    };

    const renderers = {
      // Raum: Icon + Name. Ohne Name wächst das Icon, ohne Icon wächst der Name.
      room: (p, s, id) => {
        if (!roomName && !showIcon) return '';
        const iconSize = roomName ? 22 : 34;
        const nameSize = showIcon ? 14 : 22;
        const inner = `<div style="display:flex;align-items:center;gap:${U(roomName ? 6 : 0)};color:${T2}">
             ${showIcon ? slotIco(roomIcon, iconSize, ACC) : ''}
             ${roomName ? `<span style="font-size:${U(nameSize)};font-weight:500;line-height:1;white-space:nowrap">${esc(roomName)}</span>` : ''}
           </div>`;
        // In der linken oberen Ecke linksbündig, an anderen Positionen zentriert
        return id === 'corner_tl'
          ? `<div class="abs px" style="left:6%;top:5%">${inner}</div>`
          : `<div class="abs px cx" style="${p}">${inner}</div>`;
      },

      comfort: (p) => pillAt(v.comfort, ic('icon_comfort'), p),
      eco: (p) => pillAt(v.eco, ic('icon_eco'), p),
      temp_down: (p) => tempBtnAt('temp-down', TEMP_SLOT_ICONS.temp_down, t_('colder'), p),
      temp_up: (p) => tempBtnAt('temp-up', TEMP_SLOT_ICONS.temp_up, t_('warmer'), p),

      light: (p, s) => groupTile('light', p, s),
      switch: (p, s) => groupTile('switch', p, s),
      scene: (p, s) => groupTile('scene', p, s),
      power: (p, s) => groupTile('power', p, s),
      battery: (p, s) => groupTile('battery', p, s),
      media: (p, s) => groupTile('media', p, s),
      safety: (p, s) => groupTile('safety', p, s),

      cover: (p, s) => {
        if (!covers.length) return '';
        const isClosed = (id) => st[id].state === 'closed' || st[id].attributes.current_position === 0;
        const known = covers.some((id) => !['unavailable', 'unknown'].includes(st[id].state));
        const moving = covers.filter((id) => ['opening', 'closing'].includes(st[id].state));
        const openIds = covers.filter((id) => !isClosed(id) && !['unavailable', 'unknown'].includes(st[id].state));
        let icon = ic('icon_cover');
        let coverLevel = 0;
        let col = sc(s, 'unknown', MUT);
        let glow = '';
        if (known) {
          if (moving.length) {
            icon = st[moving[0]].state === 'opening' ? 'mdi:arrow-up-box' : 'mdi:arrow-down-box';
            col = sc(s, 'moving', MOVING_COLOR);
          } else if (!openIds.length) {
            icon = ic('icon_cover');
            col = sc(s, 'closed', MUT);
          } else {
            icon = ic('icon_cover_open');
            // „Offen seit“ (nur wenn Stufen eingestellt sind): die am längsten offene Beschattung bestimmt die Stufe
            const [cW, cA] = limitsOf(v, 'cover');
            const cMins = Math.max(-1, ...openIds.map((id) => minsSince(st[id])).filter(isFinite));
            coverLevel = cMins >= 0 ? openLevel(cMins, cW, cA) : 0;
            col = [sc(s, 'open', OPEN_COLOR), sc(s, 'warn', WARN_COLOR), sc(s, 'alert', ALERT_COLOR)][coverLevel];
            glow = glowOf(col);
          }
        }
        const badge = covers.length > 1 && openIds.length ? badgeHtml(openIds.length, col) : '';
        return `<div class="abs cx" data-tap="covers" data-entity="${esc(v.climate)}" role="button" aria-label="${t_('shading')}" style="${p}">
        <div class="${coverLevel === 2 ? 'blink' : ''}" style="position:relative">${slotIco(icon, S, col, glow)}${badge}</div></div>`;
      },

      window: (p, s) => {
        if (!wins.length) return '';
        // „Offen seit“: das am längsten offene Fenster bestimmt die Stufe (ohne Stufen gilt sofort Rot und Blinken bei laufender Heizung)
        const wi = windowInfo(v, hass, wins);
        const { open, staged, mins: wMins, ctx: vctx, level: wLevel } = wi;
        const known = wins.some((id) => ['on', 'off'].includes(st[id].state));
        const icon = open.length ? ic('icon_window_open') : ic('icon_window');
        const openCol = [sc(s, 'open', staged || vctx.role === 'go' ? OPEN_COLOR : ALERT_COLOR), sc(s, 'warn', WARN_COLOR), sc(s, 'alert', ALERT_COLOR)][wLevel];
        const col = !known ? sc(s, 'unknown', MUT) : open.length ? openCol : sc(s, 'closed', OK_COLOR);
        const badge = wins.length > 1 && open.length ? badgeHtml(open.length, col) : '';
        const heatWarn = open.length > 0 && !noTherm && cstate !== 'off' && vctx.role !== 'go' && (!staged || wLevel === 2);
        // Sensor-Modus: ohne Heizungsinformation blinkt das Symbol, sobald die rote Zeitstufe erreicht ist
        const warn = heatWarn || (v.mode === 'sensor' && open.length > 0 && vctx.role !== 'go' && staged && wLevel === 2);
        // Außentemperatur: Schneeflocke (Raum kühlt aus) oder Flamme (Raum überhitzt), nur im Thermostat-Modus und nur nach Temperaturen
        const risk = windowRiskFor(v, hass, cur, wi);
        const riskCol = risk ? colorOf(v.risk_colors?.[risk.kind]) || RISK_VARS[risk.kind] : '';
        const riskBadge = risk
          ? `<span style="position:absolute;top:${U(-6)};left:${U(-12)};width:${U(18)};height:${U(18)};border-radius:50%;background:var(--hrc-bg);display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 ${U(1)} ${riskCol}">${ico(riskIcon(v, risk.kind), 13, riskCol)}</span>`
          : '';
        const since = open.length && wMins >= 0 ? t_('window_since', { t: fmtDuration(wMins) }) : '';
        const riskTxt = risk ? t_(`risk_${risk.kind === 'heat' ? 'heat' : 'cold'}`, { o: `${fmtK(risk.out, lang)}°`, d: fmtK(Math.abs(risk.diff), lang), k: diffUnit(hass) }) : '';
        const ventTxt = open.length && vctx.role ? t_('window_vent', { r: vctx.text }) : '';
        const wTitle = [since || (heatWarn ? t_('window_warn') : ''), since && heatWarn ? t_('window_heat') : '', ventTxt, riskTxt].filter(Boolean).join(' – ');
        return `<div class="abs cx" data-tap="windows" data-entity="${esc(v.climate)}" role="button" aria-label="${t_('windows')}" style="${p}">
        <div class="${warn ? 'blink' : ''}" ${wTitle ? `title="${esc(wTitle)}"` : ''} style="position:relative">${slotIco(icon, S, col)}${badge}${riskBadge}</div></div>`;
      },

      // Bewegung / Präsenz: ein oder mehrere Melder.
      presence: (p, s) => {
        if (motions.length) {
          const active = motions.filter((id) => st[id].state === 'on');
          const known = motions.some((id) => ['on', 'off'].includes(st[id].state));
          const col = !known ? sc(s, 'unknown', MUT) : active.length ? sc(s, 'active', OK_COLOR) : sc(s, 'idle', MUT);
          const glow = active.length ? glowOf(col) : '';
          const badge = motions.length > 1 && active.length ? badgeHtml(active.length, col) : '';
          const tap = motions.length > 1 ? 'motion' : 'more-info';
          return `<div class="abs cx" data-tap="${tap}" data-entity="${esc(motions[0])}" role="button" aria-label="${t_('motion')}" style="${p}">
        <div style="position:relative">${slotIco(active.length ? ic('icon_presence') : ic('icon_presence_off'), S, col, glow)}${badge}</div></div>`;
        }
        return '';
      },

      // Heizmodus: Beschriftung zeigt, ob gerade geheizt wird (Heizt / Bereit), sonst den Modus
      mode: (p, s) => {
        let mIcon = ic('icon_mode_off');
        let mCol = isDown ? sc(s, 'offline', ALERT_COLOR) : sc(s, 'off', MUT);
        let mGlow = '';
        let mText = I18N[lang][cstate] || cstate;
        if (cstate === 'heat') {
          mIcon = ic('icon_mode');
          mCol = heating ? sc(s, 'heating', ALERT_COLOR) : sc(s, 'ready', HEAT_COLOR);
          mGlow = glowOf(mCol, 65);
          mText = heating ? t_('heating') : t_('ready');
        }
        return `<div class="abs cx" data-tap="mode" data-entity="${esc(v.climate)}" role="button" style="${p}">
      <div class="stack" style="width:${stackW}">${slotIco(mIcon, S, mCol, mGlow)}<span style="${stackSpan}">${esc(mText)}</span></div></div>`;
      },

      // Zeitplan: Tippen = Details des Zeitplans, langer Druck = Automation umschalten
      schedule: (p, s) => {
        if (!v.schedule_enabled) return '';
        const on = st[v.schedule_enabled]?.state === 'on';
        const schCol = on ? sc(s, 'on', ACC) : sc(s, 'off', MUT);
        const sch = st[v.schedule];
        const next = sch?.attributes?.next_event;
        let lbl = next
          ? new Date(next).toLocaleTimeString(hass.locale?.language || (lang === 'de' ? 'de-DE' : 'en-GB'), { hour: '2-digit', minute: '2-digit' })
          : '–';
        // Nächster Schritt: Zeitplan an -> danach Eco-Temperatur, Zeitplan aus -> danach Komfort-Temperatur
        if (next && sch) {
          const nextId = sch.state === 'on' ? v.eco : v.comfort;
          const nextVal = Number(st[nextId]?.state);
          if (nextId && st[nextId] && isFinite(nextVal)) {
            lbl += ` · ${Number.isInteger(nextVal) ? nextVal : f(nextVal)}°`;
          }
        }
        const detail = v.schedule && st[v.schedule] ? v.schedule : v.schedule_enabled;
        return `<div class="abs cx" data-tap="more-info" data-entity="${esc(detail)}"
          data-hold="toggle" data-hold-entity="${esc(v.schedule_enabled)}" style="${p}">
        <div class="stack" style="width:${stackW}">${slotIco(ic('icon_schedule'), S, schCol)}
          <span style="${stackSpan};color:${schCol}">${lbl}</span></div></div>`;
      },

      // Frei wählbare Entität (optional mit Warnfarben ab Schwellwerten)
      custom: (p, s) => {
        const id = s.entity;
        const e = id && st[id];
        if (!e) return '';
        const active = !INACTIVE_STATES.includes(e.state);
        // Farbe je Zustand (hat Vorrang), sonst Schwellwerte bei Zahlen, sonst Standardfarbe
        const stateCol = stateColorOf(s.state_colors, e.state);
        let base = stateCol || colorOf(s.color) || ACC;
        if (!stateCol && active && isNum(e.state)) {
          // Höchste passende Untergrenze gilt (inklusive); ohne eigene Farbe bleibt die Standardfarbe
          const val = Number(e.state);
          const hit = slotRanges(s)
            .filter((r) => val >= r.above)
            .sort((a, b) => b.above - a.above)[0];
          base = colorOf(hit?.color) || base;
        }
        const col = stateCol || (active ? base : MUT);
        const glow = stateCol || active ? `filter:drop-shadow(0 0 5px color-mix(in srgb, ${base} 55%, transparent));` : '';
        // Ohne eigenes Icon: das Icon, das Home Assistant selbst für die Entität nutzt
        const useStateIcon = !s.icon && !(!active && s.icon_off) && hasStateIcon();
        const iconHtml = useStateIcon
          ? IS === 'none' ? stateIco(id, S, col, glow) : chipWrap(stateIco(id, Math.round(S * 0.68), col, glow), S, col)
          : slotIco(slotIcon(v, s, hass, active), S, col, glow);
        let label = '';
        const mode = s.label || 'state';
        if (mode === 'state') {
          const unit = e.attributes.unit_of_measurement;
          label = hass.formatEntityState ? hass.formatEntityState(e) : `${e.state}${unit ? ' ' + unit : ''}`;
        } else if (mode === 'name') {
          label = e.attributes.friendly_name || id;
        } else if (mode === 'text') {
          label = s.label_text || '';
        }
        const tap = s.tap_action || 'more-info';
        const hold = s.hold_action || 'none';
        const tapAttr = tap === 'none' ? 'noop' : tap;
        const holdAttr = hold !== 'none' ? ` data-hold="${hold}" data-hold-entity="${esc(id)}"` : '';
        return `<div class="abs cx" data-tap="${tapAttr}" data-entity="${esc(id)}"${holdAttr} role="button" aria-label="${esc(e.attributes.friendly_name || id)}" style="${p}">
        <div class="stack" style="width:${stackW}">${iconHtml}${
          label ? `<span style="${stackSpan}">${esc(label)}</span>` : ''
        }</div></div>`;
      },
    };

    const slots = effectiveSlots(v);
    let slotsHtml = '';
    SLOT_IDS.forEach((id) => {
      const s = slots[id];
      if (!s || !s.type || s.type === 'none') return;
      if (noTherm && HEATING_SLOT_TYPES.includes(s.type)) return;
      const r = renderers[s.type];
      if (!r) return;
      const pos = SLOT_POS[id];
      // Große Symbol-Texte oder Symbole: untere Positionen nach oben schieben, damit Text nicht aus der Karte ragt (Standardwerte bleiben unverändert)
      const grow = ((S - DEFAULT_ICON_SIZE) * 1.2 + (TS - DEFAULT_TEXT_SIZE)) / 4;
      const lift = pos.y >= 80 && grow > 0 ? grow + 1.5 : 0;
      slotsHtml += r(`left:${pos.x}%;top:${Math.round((pos.y - lift) * 10) / 10}%`, s, id);
    });


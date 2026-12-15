  // Popup einer Gruppe: Titel, Kopfzeile (Alle an/aus) und Zeilen
  _groupPopup(type, { t, st, fname, onOff }) {
    const def = GROUP_DEFS[type];
    const groups = this._groups(type);
    const sec = (g) => (g.name ? `<div class="sec">${esc(g.name)}</div>` : '');
    let head = '';
    let body = '';
    if (type === 'light' || type === 'switch') {
      head = `<button class="btn" data-pop="all-on" data-id="${type}">${t('all_on')}</button><button class="btn" data-pop="all-off" data-id="${type}">${t('all_off')}</button>`;
      const row = (id) => {
        const s = st[id];
        const on = s.state === 'on';
        const info = onOff(s, s.attributes.brightness != null ? Math.round(s.attributes.brightness / 2.55) + ' %' : '');
        return `<div class="row"><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}<div class="s">${esc(info)}</div></div>
          <div class="sw ${on ? 'on' : ''}" data-pop="toggle" data-id="${esc(id)}"></div></div>`;
      };
      body = groups.map((g) => sec(g) + g.ids.map(row).join('')).join('');
    } else if (type === 'scene') {
      const info = this._sceneInfo();
      const actCol = this._sc('scene', 'active', 'var(--acc)');
      const row = (id) => {
        const s = st[id];
        const name = s.attributes?.friendly_name || id;
        const on = id === info.active;
        const at = Date.parse(s.state);
        const sub = s.state === 'unavailable' ? t('unavailable') : isFinite(at) ? t('scene_last', { t: fmtDuration((Date.now() - at) / 60000) }) : t('scene_never');
        return `<div class="row scn${on ? ' on' : ''}" data-pop="scene" data-id="${esc(id)}" title="${esc(name)}">
          <div class="n"><div class="nm">${esc(name)}</div><div class="s">${esc(sub)}</div></div>
          ${on ? `<div class="s" style="color:${actCol};margin:0;flex:none"><span class="dot" style="background:${actCol}"></span>${t('scene_active')}</div>` : ''}</div>`;
      };
      body = groups.map((g) => sec(g) + g.ids.map(row).join('')).join('');
    } else if (type === 'power') {
      const pi = this._powerInfo();
      const unit = this._slotOf('power')?.unit;
      const lang = this._lang();
      const watts = new Map(pi.items.map((x) => [x.id, x.w]));
      const row = (id) => {
        const w = watts.get(id);
        const txt = isFinite(w) ? fmtPower(w, unit, lang) : st[id].state === 'unavailable' ? t('unavailable') : t('unknown');
        return `<div class="row"><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}</div><div class="s" style="margin:0;color:var(--hrc-text);white-space:nowrap">${esc(txt)}</div></div>`;
      };
      const byValue = (g) => g.ids.slice().sort((a, b) => (watts.has(b) ? watts.get(b) : -Infinity) - (watts.has(a) ? watts.get(a) : -Infinity));
      const total = pi.items.length ? `<div class="row"><div class="n" style="cursor:default;font-weight:600">${t('power_total')}</div><div class="s" style="margin:0;color:var(--hrc-text);font-weight:600;white-space:nowrap">${esc(fmtPower(pi.total, unit, lang))}</div></div>` : '';
      body = groups.length ? total + groups.map((g) => sec(g) + byValue(g).map(row).join('')).join('') : '';
    }
    if (type === 'safety') {
      const hass = this._hass;
      const cols = [this._sc('safety', 'alarm', ALERT_COLOR), this._sc('safety', 'ok', 'var(--hrc-muted)'), this._sc('safety', 'unknown', 'var(--hrc-muted)')];
      const lvl = (e) => (e.state === 'on' ? 0 : e.state === 'off' ? 1 : 2);
      const row = (id) => {
        const e = st[id];
        const l = lvl(e);
        let txt = l === 2 ? (e.state === 'unavailable' ? t('unavailable') : t('unknown')) : hass.formatEntityState ? hass.formatEntityState(e) : e.state;
        if (l === 0 && isFinite(minsSince(e))) txt += ` · ${t('door_since', { t: fmtDuration(minsSince(e)) })}`;
        return `<div class="row"><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}</div>
          <div class="s" style="color:${cols[l]};margin:0"><span class="dot" style="background:${cols[l]}"></span>${esc(txt)}</div></div>`;
      };
      body = groups.map((g) => sec(g) + g.ids.slice().sort((a, b) => lvl(st[a]) - lvl(st[b])).map(row).join('')).join('');
    }
    if (type === 'media') {
      const hass = this._hass;
      const playing = (s) => ['playing', 'buffering'].includes(s.state);
      head = `<button class="btn" data-pop="media-pause-all">${t('media_pause_all')}</button>`;
      const row = (id) => {
        const s = st[id];
        const a = s.attributes || {};
        const feat = a.supported_features || 0;
        const live = !['off', 'unavailable', 'unknown'].includes(s.state);
        const stateTxt = hass.formatEntityState ? hass.formatEntityState(s) : s.state;
        const track = [a.media_artist, a.media_title].filter(Boolean).join(' – ');
        const sub = live && track && ['playing', 'buffering', 'paused'].includes(s.state) ? `${stateTxt} · ${track}` : stateTxt;
        const btn = (act, icon, key) => `<button class="ib" data-pop="${act}" data-id="${esc(id)}" title="${esc(t(key))}" aria-label="${esc(t(key))}">${icoPx(icon, 18, 'currentColor')}</button>`;
        const ctrl = live
          ? [
              feat & 16 ? btn('media-prev', 'mdi:skip-previous', 'media_prev') : '',
              feat & (1 | 16384) ? btn('media-toggle', playing(s) ? 'mdi:pause' : 'mdi:play', playing(s) ? 'media_pause' : 'media_play') : '',
              feat & 32 ? btn('media-next', 'mdi:skip-next', 'media_next') : '',
            ].join('')
          : '';
        const vol = a.volume_level;
        const slider =
          live && feat & 4 && isNum(vol)
            ? `<input class="rng" type="range" min="0" max="100" value="${Math.round(Number(vol) * 100)}" data-vol="${esc(id)}" aria-label="${esc(t('media_volume'))}">`
            : '';
        const name = a.friendly_name || id;
        return `<div class="row med"><div class="n" data-pop="info" data-id="${esc(id)}" title="${esc(name)}"><div class="nm">${esc(name)}</div><div class="s">${esc(sub)}</div></div>
          ${ctrl ? `<div class="ibs">${ctrl}</div>` : ''}${slider}</div>`;
      };
      const rank = (id) => ['playing', 'buffering', 'paused', 'on'].indexOf(st[id].state) + 1 || 9;
      body = groups.map((g) => sec(g) + g.ids.slice().sort((a, b) => rank(a) - rank(b)).map(row).join('')).join('');
    }
    if (type === 'battery') {
      const bi = this._batteryGroupInfo();
      const vals = new Map(bi.items.map((x) => [x.id, x]));
      const rank = (id) => (vals.get(id)?.ok ? vals.get(id).value : Infinity);
      const row = (id) => {
        const x = vals.get(id);
        const col = x.ok ? batteryColor(x.value, this._config) : 'var(--hrc-muted)';
        const raw = isNum(st[id].state) ? `${st[id].state} ${st[id].attributes?.unit_of_measurement || ''}`.trim() : '';
        const txt = x.ok ? `${Math.round(x.value)} %` : raw || (st[id].state === 'unavailable' ? t('unavailable') : t('unknown'));
        return `<div class="row"><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}</div>
          <div class="s" style="color:${col};margin:0;display:flex;align-items:center;gap:4px;white-space:nowrap">${icoPx(batteryIcon(x.value), 16, col)}${esc(txt)}</div></div>`;
      };
      body = groups.map((g) => sec(g) + g.ids.slice().sort((a, b) => rank(a) - rank(b)).map(row).join('')).join('');
    }
    if (!body) {
      const labelTxt = this._groupSpecs(type).map((x) => x.name).join(' / ');
      body = `<div class="empty">${labelTxt ? t(def.noneLabels, { l: esc(labelTxt) }) : t(def.none)}</div>`;
      head = '';
    }
    return { title: t(def.title), head, body };
  }

  // Bedienelemente per Tab erreichbar machen; der Fokus bleibt beim Neuaufbau am selben Element
  _focusable(root, selector) {
    root.querySelectorAll(selector).forEach((el) => {
      el.tabIndex = 0;
      if (!el.hasAttribute('role')) el.setAttribute('role', 'button');
    });
  }

  _keepFocus(root, selector, replace) {
    const index = [...root.querySelectorAll(selector)].indexOf(this.shadowRoot.activeElement);
    replace();
    if (index >= 0) root.querySelectorAll(selector)[index]?.focus?.();
  }

  _setPopup(kind) {
    this._popup = kind || false;
    const ov = this.shadowRoot.getElementById('overlay');
    ov.hidden = !kind;
    if (kind && !this._opener) this._opener = this.shadowRoot.activeElement;
    if (kind) {
      // Im Theme-Design: deckende Popup-Farbe aus dem Theme berechnen
      if (this._mode() === 'theme' && !colorOf(this._config?.card_background)) {
        try {
          ov.style.setProperty('--hrc-dlg-bg', opaqueThemeBg(this));
        } catch (e) {
          /* Fallback: CSS-Variable des Themes */
        }
      } else {
        ov.style.removeProperty('--hrc-dlg-bg');
      }
      this._renderPopup();
      ov.querySelector('[data-pop="close"]')?.focus();
    } else {
      this._armed = false;
      ov.innerHTML = '';
      ov._html = null;
      this._opener?.focus?.();
      this._opener = null;
    }
  }

  _renderPopup() {
    if (this._drag) return;
    const hass = this._hass;
    const st = hass.states;
    const kind = this._popup;
    const t = (k, v) => this._t(k, v);
    const area = hass.areas?.[this._config.light_area];
    const room = this._config.room_name || area?.name || '';
    const fname = (id) => esc(st[id]?.attributes?.friendly_name || id);
    // Zustand an/aus mit Dauer („An seit 12 min“); extra = zusätzlicher Wert (z. B. Helligkeit)
    const onOff = (s, extra = '') => {
      if (s.state === 'unavailable') return t('unavailable');
      const on = s.state === 'on';
      const m = minsSince(s);
      const base = isFinite(m) ? t(on ? 'since_on' : 'since_off', { t: fmtDuration(m) }) : on ? t('on_s') : t('off_s');
      return base + (on && extra ? ` · ${extra}` : '');
    };
    let title = '';
    let head = '';
    let body = '';

    if (GROUP_BY_POPUP[kind]) {
      ({ title, head, body } = this._groupPopup(GROUP_BY_POPUP[kind], { t, st, fname, onOff }));
    } else if (kind === 'covers') {
      title = t('shading');
      head = `<button class="btn" data-pop="covers-open">${t('all_up')}</button><button class="btn" data-pop="covers-close">${t('all_down')}</button>`;
      const row = (id) => {
        const s = st[id];
        const pos = s.attributes.current_position;
        const tilt = s.attributes.current_tilt_position;
        const tiltRow =
          ((Number(s.attributes.supported_features) || 0) & 128) && isNum(tilt)
            ? `<div class="tilt"><span>${t('tilt')}</span><input class="rng" type="range" min="0" max="100" value="${Math.round(Number(tilt))}" data-tilt="${esc(id)}" aria-label="${esc(t('tilt') + ' ' + (s.attributes.friendly_name || id))}"><span class="tv">${Math.round(Number(tilt))} %</span></div>`
            : '';
        const feat = s.attributes.supported_features || 0;
        let info = t('c_unknown');
        if (s.state === 'opening') info = t('opening');
        else if (s.state === 'closing') info = t('closing');
        else if (s.state === 'unavailable') info = t('unavailable');
        else if (s.state === 'closed' || pos === 0) info = t('c_closed');
        else if (pos != null) info = t('pct_open', { n: pos });
        else if (s.state === 'open') info = t('c_open');
        const slider =
          pos != null && (feat & 4)
            ? `<input class="rng" type="range" min="0" max="100" value="${pos}" data-pos="${esc(id)}" aria-label="${esc(st[id]?.attributes?.friendly_name || id)}">`
            : '';
        return `<div class="row"><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}<div class="s">${info}</div></div>
          <div class="ibs">
            <button class="ib" data-pop="cover-open" data-id="${esc(id)}">${icoPx('mdi:arrow-up', 18, 'currentColor')}</button>
            <button class="ib" data-pop="cover-stop" data-id="${esc(id)}">${icoPx('mdi:stop', 18, 'currentColor')}</button>
            <button class="ib" data-pop="cover-close" data-id="${esc(id)}">${icoPx('mdi:arrow-down', 18, 'currentColor')}</button>
          </div>${slider}${tiltRow}</div>`;
      };
      body = this._ids('cover').map(row).join('') || `<div class="empty">${t('no_covers')}</div>`;
    } else if (kind === 'windows') {
      title = t('windows');
      const wInfo = windowInfo(this._config, hass, this._ids('window'));
      const { wW, wA, ctx: ctxW } = wInfo;
      const row = (id) => {
        const s = st[id].state;
        const mins = s === 'on' ? minsSince(st[id]) : NaN;
        const lvl = windowLevel(mins, wW, wA, ctxW);
        const openCol = [this._sc('window', 'open', wW > 0 || wA > 0 || ctxW.role === 'go' ? OPEN_COLOR : ALERT_COLOR), this._sc('window', 'warn', WARN_COLOR), this._sc('window', 'alert', ALERT_COLOR)][lvl];
        const [txt, col] =
          s === 'on'
            ? [t('open') + (isFinite(mins) ? ` · ${t('door_since', { t: fmtDuration(mins) })}` : ''), openCol]
            : s === 'off'
            ? [t('closed'), this._sc('window', 'closed', OK_COLOR)]
            : [t('unknown'), this._sc('window', 'unknown', 'var(--hrc-muted)')];
        // Symbol je Sensorklasse: Tür, Fenster (eigene Icons aus der Konfiguration) oder allgemeine Öffnung
        const cls = st[id].attributes?.device_class;
        const cc = this._config;
        const isOn = s === 'on';
        const icon =
          cls === 'door'
            ? isOn ? 'mdi:door-open' : 'mdi:door-closed'
            : cls === 'opening'
            ? isOn ? 'mdi:square-rounded-outline' : 'mdi:square-rounded'
            : isOn ? cc.icon_window_open || DEFAULT_ICONS.icon_window_open : cc.icon_window || DEFAULT_ICONS.icon_window;
        return `<div class="row"><span style="display:flex">${icoPx(icon, 22, col)}</span><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}</div>
          <div class="s" style="color:${col};margin:0"><span class="dot" style="background:${col}"></span>${txt}</div></div>`;
      };
      // Außentemperatur im Vergleich zum Raum (nur Thermostat-Modus mit Außensensor)
      let outRow = '';
      const cfgW = this._config;
      if (cfgW.mode !== 'garage' && cfgW.outdoor_temperature && isNum(st[cfgW.outdoor_temperature]?.state)) {
        const out = tempOf(hass, cfgW.outdoor_temperature);
        const room = this._roomTemp();
        if (isFinite(room)) {
          const d = room - out;
          const r = windowRiskFor(cfgW, hass, room, wInfo);
          const col = r ? colorOf(cfgW.risk_colors?.[r.kind]) || RISK_VARS[r.kind] : 'var(--hrc-muted)';
          const dd = fmtK(Math.abs(d), this._lang());
          const o = fmtK(out, this._lang());
          const txt = Math.abs(d) < (isFahrenheit(hass) ? 0.9 : 0.5) ? t('out_same', { o }) : d > 0 ? t('out_colder', { o, d: dd, k: diffUnit(hass) }) : t('out_warmer', { o, d: dd, k: diffUnit(hass) });
          outRow = `<div class="row"><div class="n">${t('outdoor')}</div>
            <div class="s" style="color:${col};margin:0">${icoPx(r ? riskIcon(cfgW, r.kind) : 'mdi:thermometer', 16, col)}&nbsp;${txt}</div></div>`;
        }
      }
      body = outRow + (this._ids('window').map(row).join('') || `<div class="empty">${t('no_windows')}</div>`);
    } else if (kind === 'door') {
      title = t('door_title');
      const g = this._garageInfo();
      if (g) {
        const armed = !!this._armed;
        body = `<div style="text-align:center;padding:8px 0 4px">${icoPx(g.icon, 72, g.color)}
          <div style="font-size:20px;font-weight:600;color:${g.color}">${esc(g.label)}</div>
          <div class="s">${esc(g.sub)}</div></div>
          <div style="display:flex;gap:8px;margin-top:12px">
            <button class="btn big${armed ? ' arm' : ''}" data-pop="door-open" ${g.down ? 'disabled' : ''}>${armed ? t('door_confirm') : t('door_btn_open')}</button>
            <button class="btn big" data-pop="door-stop" ${g.down ? 'disabled' : ''}>${t('door_btn_stop')}</button>
            <button class="btn big" data-pop="door-close" ${g.down ? 'disabled' : ''}>${t('door_btn_close')}</button>
          </div>
          <div class="row" style="margin-top:12px"><div class="n" data-pop="info" data-id="${esc(this._config.door)}">${fname(this._config.door)}</div></div>`;
      }
    } else if (kind === 'climates') {
      title = t('climates');
      const lang = this._lang();
      const f1 = (x) => (isNaN(x) ? '–' : fmt(x, lang) + '°');
      const bats = this._climateAgg().batteries.list;
      const row = (id) => {
        const b = bats.find((x) => x.climate === id);
        const bc = b && b.ok ? batteryColor(b.value, this._config) : 'var(--hrc-muted)';
        const batHtml = b
          ? `<div class="s" data-pop="info" data-id="${esc(b.sensor)}" style="color:${bc};margin:0;display:flex;align-items:center;gap:4px;cursor:pointer">${icoPx(batteryIcon(b.ok ? b.value : NaN), 16, bc)}${b.ok ? b.value.toFixed(0) + ' %' : t('unavailable')}</div>`
          : '';
        const s = st[id];
        const a = s.attributes;
        const down = ['unavailable', 'unknown'].includes(s.state);
        const heating = a.hvac_action ? a.hvac_action === 'heating' : false;
        const status = down
          ? t('unavailable')
          : s.state === 'off'
          ? t('off')
          : heating
          ? t('heating')
          : s.state === 'heat'
          ? t('ready')
          : s.state;
        const col = down
          ? this._sc('mode', 'offline', ALERT_COLOR)
          : s.state === 'off'
          ? this._sc('mode', 'off', 'var(--hrc-muted)')
          : heating
          ? this._sc('mode', 'heating', ALERT_COLOR)
          : s.state === 'heat'
          ? this._sc('mode', 'ready', HEAT_COLOR)
          : OK_COLOR;
        const nums =
          s.state === 'off' || down
            ? ''
            : `${t('t_now')} ${f1(Number(a.current_temperature))} · ${t('t_set')} ${f1(Number(a.temperature))}`;
        return `<div class="row"><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}<div class="s">${nums}</div></div>
          ${batHtml}<div class="s" style="color:${col};margin:0"><span class="dot" style="background:${col}"></span>${esc(status)}</div></div>`;
      };
      body = this._climateAgg().ids.map(row).join('');
    } else if (kind === 'motion') {
      title = t('motion');
      const row = (id) => {
        const s = st[id].state;
        const [txt, col] =
          s === 'on'
            ? [t('detected'), this._sc('presence', 'active', OK_COLOR)]
            : s === 'off'
            ? [t('clear'), this._sc('presence', 'idle', 'var(--hrc-muted)')]
            : [t('unknown'), this._sc('presence', 'unknown', 'var(--hrc-muted)')];
        return `<div class="row"><div class="n" data-pop="info" data-id="${esc(id)}">${fname(id)}</div>
          <div class="s" style="color:${col};margin:0"><span class="dot" style="background:${col}"></span>${txt}</div></div>`;
      };
      body = this._ids('motion').map(row).join('') || `<div class="empty">${t('no_motion')}</div>`;
    }

    const html = `<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-title">
      <div class="dh"><div class="t" id="dlg-title">${esc(room)}${room ? ' · ' : ''}${title}</div>${head}
        <button class="btn" data-pop="close" aria-label="${t('close')}">✕</button></div>${body}</div>`;
    const ov = this.shadowRoot.getElementById('overlay');
    if (ov._html !== html) {
      ov._html = html;
      this._keepFocus(ov, '[data-pop]', () => {
        ov.innerHTML = html;
        this._focusable(ov, '[data-pop]:not(button)');
        ov.querySelectorAll('[data-pop="toggle"]').forEach((el) => {
          el.setAttribute('role', 'switch');
          el.setAttribute('aria-checked', String(el.classList.contains('on')));
          el.setAttribute('aria-label', el.closest('.row')?.querySelector('.n')?.firstChild?.textContent || '');
        });
      });
    }
  }


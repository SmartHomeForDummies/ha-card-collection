  // Service-Aufruf mit Fehlerbehandlung: Fehler landen in der Konsole und als Hinweis im Dashboard; onFail setzt die Anzeige zurück
  _call(domain, service, data, onFail) {
    const fail = (err) => {
      console.warn(this._t('log_failed', { d: domain, s: service }), err);
      try {
        if (onFail) onFail();
        this.dispatchEvent(
          new CustomEvent('hass-notification', { bubbles: true, composed: true, detail: { message: this._t('action_failed', { m: err?.message || String(err) }) } })
        );
      } catch (e) {
        /* Rückmeldung ist optional */
      }
    };
    try {
      const res = this._hass.callService(domain, service, data);
      if (res && typeof res.catch === 'function') res.catch(fail);
    } catch (err) {
      fail(err);
    }
  }

  _stepTemp(dir) {
    const hass = this._hass;
    const agg = this._climateAgg();
    if (!agg.active.length) return;
    const base = this._pend ? this._pend.val : agg.target;
    if (isNaN(base)) return;
    const step = agg.step;
    let nv = Math.round((base + dir * step) / step) * step;
    if (isFinite(agg.min)) nv = Math.max(agg.min, nv);
    if (isFinite(agg.max)) nv = Math.min(agg.max, nv);
    nv = Number(nv.toFixed(2));
    this._pend = { val: nv };
    this._sig = null;
    this._update();
    clearTimeout(this._tt);
    clearTimeout(this._pt);
    this._tt = setTimeout(() => {
      this._call('climate', 'set_temperature', { entity_id: agg.active, temperature: nv }, () => {
        clearTimeout(this._pt);
        this._pend = null;
        this._sig = null;
        this._update();
      });
      this._pt = setTimeout(() => {
        this._pend = null;
        this._sig = null;
        this._update();
      }, 8000);
    }, 700);
  }

  _toggleEntity(ent) {
    const hass = this._hass;
    const domain = String(ent).split('.')[0];
    if (domain === 'scene' || domain === 'script') {
      this._call('homeassistant', 'turn_on', { entity_id: ent });
    } else if (domain === 'button' || domain === 'input_button') {
      this._call(domain, 'press', { entity_id: ent });
    } else {
      this._call('homeassistant', 'toggle', { entity_id: ent });
    }
  }

  _act(action, entity) {
    const hass = this._hass;
    const cfg = this._config;
    if (!hass || !cfg) return;
    if (action === 'noop') return;
    if (['lights', 'switches', 'scenes', 'power', 'batteries', 'media', 'safety', 'covers', 'windows', 'motion', 'climates', 'door'].includes(action)) {
      this._setPopup(action);
      return;
    }
    if (action === 'temp-up' || action === 'temp-down') {
      this._stepTemp(action === 'temp-up' ? 1 : -1);
      return;
    }
    const ent = entity || cfg.climate || cfg.door;
    if (action === 'more-info') {
      this.dispatchEvent(
        new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: ent } })
      );
    } else if (action === 'mode') {
      const agg = this._climateAgg();
      this._call('climate', 'set_hvac_mode', {
        entity_id: agg.ids,
        hvac_mode: agg.state === 'heat' ? 'off' : 'heat',
      });
    } else if (action === 'toggle') {
      this._toggleEntity(ent);
    } else if (action === 'set-temp') {
      // Wert der Komfort-/Eco-Entität auf alle Thermostate des Raums übertragen
      const val = Number(hass.states[ent]?.state);
      if (!isNaN(val)) {
        const agg = this._climateAgg();
        this._call('climate', 'set_temperature', {
          entity_id: agg.live.length ? agg.live : [cfg.climate],
          hvac_mode: 'heat',
          temperature: val,
        });
      }
    }
  }

  _refs() {
    const v = this._config;
    const hass = this._hass;
    const st = hass.states;
    const ids = [
      v.climate, v.door, v.sensor_entity, ...[].concat(v.climates || []), v.temperature, v.humidity, v.outdoor_temperature, ...Object.values(v.batteries || {}), ...this._batterySensorIds(), v.vent, v.schedule, v.schedule_enabled, v.comfort, v.eco,
      ...[].concat(v.window || []),
      ...[].concat(v.cover || []),
      ...[].concat(v.motion || []),
      ...Object.keys(GROUP_DEFS).flatMap((tp) => (this._slotOf(tp) || (tp === 'power' && v.mode === 'sensor' && v.sensor_preset === 'power') ? this._groupRefs(tp) : [])),
      ...Object.values(effectiveSlots(v)).map((s) => s && s.entity),
    ];
    return [hass.areas, hass.entities, hass.devices, sysTempUnit(hass), this._labelsReady, this._pend ? this._pend.val : null, this._lang(),
      ...ids.map((id) => (id ? st[id] : undefined))];
  }

  // Versorgt <ha-state-icon>-Elemente mit hass und Zustand (die Elemente bekommen ihre Daten nur als Eigenschaften)
  _applyStateIcons() {
    const card = this.shadowRoot.getElementById('card');
    card.querySelectorAll('ha-state-icon[data-ent]').forEach((el) => {
      const so = this._hass.states[el.dataset.ent];
      if (el.hass !== this._hass) el.hass = this._hass;
      if (el.stateObj !== so) el.stateObj = so;
    });
  }

  // Kartenstil (Radius, Rahmen, Hintergrund, Weichzeichnung, Schatten) als CSS-Variablen; nur bei neuer Konfiguration
  _applyCardStyle() {
    const c = this._config;
    if (this._styleCfg === c) return;
    this._styleCfg = c;
    const set = (k, v) => (v === null ? this.style.removeProperty(k) : this.style.setProperty(k, v));
    const num = (x, lo, hi) => (isNum(x) ? Math.min(hi, Math.max(lo, Number(x))) : null);
    const radius = num(c.card_radius, 0, 50);
    const bw = num(c.card_border_width, 0, 8);
    const alpha = num(c.card_opacity, 0, 100);
    const blur = num(c.card_blur, 0, 40);
    const bg = colorOf(c.card_background);
    set('--hrc-radius', radius === null ? null : `${radius}px`);
    set('--hrc-border-w', bw === null ? null : `${bw}px`);
    set('--hrc-border-c', colorOf(c.card_border_color));
    set('--hrc-bg-base', bg);
    set('--hrc-dlg-bg', bg);
    set('--hrc-bg', alpha === null || alpha >= 100 ? null : `color-mix(in srgb, var(--hrc-bg-base) ${alpha}%, transparent)`);
    set('--hrc-blur', blur ? `blur(${blur}px)` : null);
    set('--hrc-shadow', c.card_shadow === false ? 'none' : null);
    // Hintergrundbild: nur lokale Pfade (/local/, /media/, /api/image/); darüber Abdunklung und Hintergrundfarbe als Filter
    const img = typeof c.card_image === 'string' ? c.card_image.trim() : '';
    const okImg = /^\/(local|media|api\/image)\/[\w\-./%~]+$/.test(img) && !img.includes('..');
    if (okImg) {
      const dim = num(c.card_image_dim, 0, 90) ?? 30;
      const tint = alpha === null ? 'transparent' : `color-mix(in srgb, var(--hrc-bg-base) ${alpha}%, transparent)`;
      set('--hrc-img', `linear-gradient(${tint}, ${tint}), linear-gradient(rgba(0,0,0,${dim / 100}), rgba(0,0,0,${dim / 100})), url("${img}")`);
      set('--hrc-img-size', c.card_image_size === 'contain' ? 'contain' : 'cover');
      const pos = { center: 'center', top: 'top', bottom: 'bottom', left: 'left', right: 'right', top_left: 'top left', top_right: 'top right', bottom_left: 'bottom left', bottom_right: 'bottom right' };
      set('--hrc-img-pos', pos[c.card_image_position] || null);
      set('--hrc-bg', 'var(--hrc-bg-base)');
    } else {
      ['--hrc-img', '--hrc-img-size', '--hrc-img-pos'].forEach((k) => set(k, null));
    }
    // Schrift: Schrift-Stapel aus FONT_STACKS oder eigener Name (Zeichen, die CSS verändern könnten, werden entfernt); „theme“ = Schrift des Dashboards
    const custom = typeof c.font_custom === 'string' ? c.font_custom.replace(/[^\p{L}\p{N}\s,'"-]/gu, '').trim() : '';
    set('--hrc-font', FONT_STACKS[c.font] || (c.font === 'custom' && custom ? `${custom}, sans-serif` : null));
  }

  _update() {
    if (!this._config || !this._hass) return;
    const design = this._mode();
    this.setAttribute('design', design);
    // Übergangszeit: alte card-mod-Selektoren auf [mode] weiter bedienen
    this.setAttribute('mode', design);
    this.style.setProperty('--acc', this._accent());
    this._applyCardStyle();
    const refs = this._refs();
    const same = this._sig && refs.length === this._sig.length && refs.every((r, i) => r === this._sig[i]);
    if (!same) {
      this._sig = refs;
      const html = this._render();
      if (html !== this._last) {
        this._last = html;
        const card = this.shadowRoot.getElementById('card');
        this._keepFocus(card, '[data-tap]', () => {
          card.innerHTML = html;
          this._focusable(card, '[data-tap]');
        });
      }
      this._applyStateIcons();
    }
    if (this._popup) this._renderPopup();
  }

  // Raumtemperatur wie auf der Karte: Thermostat(e), mit mehreren Thermostaten bevorzugt der Temperatursensor
  _roomTemp() {
    const v = this._config;
    const st = this._hass.states;
    const agg = this._climateAgg();
    let cur = isThermo(v) ? agg.current : NaN;
    if ((agg.ids.length > 1 || !isThermo(v)) && v.temperature && isNum(st[v.temperature]?.state)) cur = tempOf(this._hass, v.temperature);
    return cur;
  }

  // Läuft eine „offen seit“-Stufe? Dann braucht die Karte einen Takt, auch wenn sich kein Zustand ändert
  _timed() {
    if (['lights', 'switches', 'scenes', 'safety'].includes(this._popup)) return true; // Zeitangaben im Popup aktuell halten
    const st = this._hass.states;
    const c = this._config;
    const wi = windowInfo(c, this._hass, this._ids('window'));
    if (wi.open.length && (wi.staged || wi.ctx.role === 'stop')) return true;
    const coverOpen = this._ids('cover').some((id) => !['closed', 'unavailable', 'unknown'].includes(st[id].state) && st[id].attributes.current_position !== 0);
    return coverOpen && limitsOf(c, 'cover').some((x) => x > 0);
  }

  // Konfigurierte Entitäten eines Feldes (window / cover / motion), die im System existieren
  _ids(key) {
    const st = this._hass.states;
    return [].concat(this._config[key] || []).filter((id) => id && st[id]);
  }

  _slotOf(type) {
    return Object.values(effectiveSlots(this._config)).find((x) => x && x.type === type);
  }

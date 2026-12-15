  _bindOverlay() {
    const ov = this.shadowRoot.getElementById('overlay');
    // Tastatur: Escape schließt, Enter/Leertaste betätigt Zeilen und Schalter
    ov.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        this._setPopup(false);
        return;
      }
      const el = e.target.closest?.('[data-pop]');
      if (el && ['Enter', ' '].includes(e.key) && el.tagName !== 'BUTTON') {
        e.preventDefault();
        el.click();
      }
    });
    ov.addEventListener('click', (e) => {
      if (e.target === ov) {
        this._setPopup(false);
        return;
      }
      const el = e.target.closest('[data-pop]');
      if (!el) return;
      const act = el.dataset.pop;
      const id = el.dataset.id;
      const hass = this._hass;
      if (act === 'close') {
        this._setPopup(false);
      } else if (act === 'toggle') {
        this._call('homeassistant', 'toggle', { entity_id: id });
      } else if (act === 'all-on' || act === 'all-off') {
        const def = GROUP_DEFS[id];
        const ids = def?.service ? this._groupIds(id) : [];
        if (ids.length) {
          this._call(def.service, act === 'all-on' ? 'turn_on' : 'turn_off', { entity_id: ids });
        }
      } else if (act === 'media-toggle') {
        const st0 = hass.states[id];
        const feat = st0?.attributes?.supported_features || 0;
        if (['playing', 'buffering'].includes(st0?.state)) this._call('media_player', 'media_pause', { entity_id: id });
        else this._call('media_player', feat & 16384 ? 'media_play' : 'media_play_pause', { entity_id: id });
      } else if (act === 'media-prev' || act === 'media-next') {
        this._call('media_player', act === 'media-prev' ? 'media_previous_track' : 'media_next_track', { entity_id: id });
      } else if (act === 'media-pause-all') {
        const ids = this._groupIds('media').filter((x) => ['playing', 'buffering'].includes(hass.states[x]?.state));
        if (ids.length) this._call('media_player', 'media_pause', { entity_id: ids });
      } else if (act === 'scene') {
        this._call('scene', 'turn_on', { entity_id: id });
      } else if (act === 'cover-open') {
        this._call('cover', 'open_cover', { entity_id: id });
      } else if (act === 'cover-close') {
        this._call('cover', 'close_cover', { entity_id: id });
      } else if (act === 'cover-stop') {
        this._call('cover', 'stop_cover', { entity_id: id });
      } else if (act === 'covers-open' || act === 'covers-close') {
        const ids = this._ids('cover');
        if (ids.length) {
          this._call('cover', act === 'covers-open' ? 'open_cover' : 'close_cover', { entity_id: ids });
        }
      } else if (act === 'door-open') {
        // Öffnen erst nach zweitem Tipp (gegen versehentliches Öffnen)
        if (this._config.confirm_open !== false && !this._armed) {
          this._armed = true;
          clearTimeout(this._armT);
          this._armT = setTimeout(() => {
            this._armed = false;
            if (this._popup === 'door') this._renderPopup();
          }, 4000);
        } else {
          this._armed = false;
          clearTimeout(this._armT);
          this._call('cover', 'open_cover', { entity_id: this._config.door });
        }
        this._renderPopup();
      } else if (act === 'door-close' || act === 'door-stop') {
        this._armed = false;
        this._call('cover', act === 'door-close' ? 'close_cover' : 'stop_cover', { entity_id: this._config.door });
        this._renderPopup();
      } else if (act === 'info') {
        this._setPopup(false);
        this.dispatchEvent(
          new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: id } })
        );
      }
    });
    ov.addEventListener('pointerdown', (e) => {
      if (e.target.closest && e.target.closest('[data-pos], [data-vol], [data-tilt]')) this._drag = true;
    });
    ['pointerup', 'pointercancel'].forEach((ev) =>
      ov.addEventListener(ev, () => {
        setTimeout(() => {
          this._drag = false;
        }, 300);
      })
    );
    ov.addEventListener('input', (e) => {
      const tl = e.target.closest && e.target.closest('[data-tilt]');
      const tv = tl && tl.parentElement.querySelector('.tv');
      if (tv) tv.textContent = `${tl.value} %`;
    });
    ov.addEventListener('change', (e) => {
      const tilt = e.target.closest && e.target.closest('[data-tilt]');
      if (tilt) {
        this._drag = false;
        this._call('cover', 'set_cover_tilt_position', { entity_id: tilt.dataset.tilt, tilt_position: Number(tilt.value) });
        return;
      }
      const vol = e.target.closest && e.target.closest('[data-vol]');
      if (vol) {
        this._drag = false;
        this._call('media_player', 'volume_set', { entity_id: vol.dataset.vol, volume_level: Number(vol.value) / 100 });
        return;
      }
      const el = e.target.closest && e.target.closest('[data-pos]');
      this._drag = false;
      if (!el) return;
      this._call('cover', 'set_cover_position', {
        entity_id: el.dataset.pos,
        position: Number(el.value),
      });
    });
  }

  // Zusammenfassung aller Thermostate des Raums (Hauptthermostat + weitere)
  _climateAgg() {
    const st = this._hass.states;
    const v = this._config;
    const num = (x) => (x === null || x === undefined || x === '' ? NaN : Number(x));
    const mean = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : NaN);
    const ids = [...new Set([v.climate, ...[].concat(v.climates || [])])].filter((id) => id && st[id]);
    const live = ids.filter((id) => !['unavailable', 'unknown'].includes(st[id].state));
    const active = live.filter((id) => st[id].state !== 'off');
    const target = mean(active.map((id) => num(st[id].attributes.temperature)).filter(isFinite));
    const current = mean(live.map((id) => num(st[id].attributes.current_temperature)).filter(isFinite));
    const state = !live.length
      ? st[v.climate]?.state
      : live.some((id) => st[id].state === 'heat')
      ? 'heat'
      : live.every((id) => st[id].state === 'off')
      ? 'off'
      : st[live[0]].state;
    const heating = live.some((id) => {
      const x = st[id];
      const a = x.attributes.hvac_action;
      return a ? a === 'heating' : x.state === 'heat' && num(x.attributes.temperature) > num(x.attributes.current_temperature);
    });
    const mins = live.map((id) => num(st[id].attributes.min_temp)).filter(isFinite);
    const maxs = live.map((id) => num(st[id].attributes.max_temp)).filter(isFinite);
    return {
      ids, live, active, target, current, state, heating, batteries: this._batteryInfo(ids),
      min: mins.length ? Math.max(...mins) : NaN,
      max: maxs.length ? Math.min(...maxs) : NaN,
      step: Number(st[v.climate]?.attributes?.target_temp_step) || (isFahrenheit(this._hass) ? 1 : 0.5),
    };
  }

  // Lesbare Schriftfarbe (hell/dunkel) auf einer Hintergrundfarbe, auch für CSS-Variablen
  _ink(c) {
    if (this._inkTheme !== this._hass?.themes) {
      this._inkCache = {};
      this._inkTheme = this._hass?.themes;
    }
    this._inkCache = this._inkCache || {};
    const key = `${this._mode()}|${c}`;
    if (this._inkCache[key]) return this._inkCache[key];
    let out = '#fff';
    try {
      const span = document.createElement('span');
      span.style.color = c;
      span.style.display = 'none';
      this.shadowRoot.appendChild(span);
      const rgba = toRGBA(getComputedStyle(span).color);
      span.remove();
      if (rgba && (0.299 * rgba[0] + 0.587 * rgba[1] + 0.114 * rgba[2]) / 255 > 0.6) out = '#111';
    } catch (e) {
      /* Fallback: helle Schrift */
    }
    this._inkCache[key] = out;
    return out;
  }

  // Zustandsfarbe einer festen Funktion (aus dem ersten Slot dieses Typs), z. B. für die Popups
  _sc(type, key, def) {
    const slot = Object.values(effectiveSlots(this._config)).find((x) => x?.type === type);
    return stateColorOf(slot?.state_colors, key) || def;
  }

  // Ergebnis zwischenspeichern, solange sich die Abhängigkeiten (Objekt-Identität) nicht ändern
  _memo(name, deps, fn) {
    const c = (this._cache ||= {});
    const e = c[name];
    if (e && e.deps.length === deps.length && e.deps.every((d, i) => d === deps[i])) return e.val;
    const val = fn();
    c[name] = { deps, val };
    return val;
  }

  // Batteriesensor eines Thermostats (gleiches Gerät, Geräteklasse battery); wird bis zur nächsten Änderung der Entitätsliste gemerkt
  _findBattery(cid) {
    const hass = this._hass;
    const ents = hass?.entities;
    if (this._batCache?.ents !== ents) this._batCache = { ents, map: {} };
    const e = this._batCache.map[cid];
    const now = Date.now();
    if (e && (e.sensor ? hass.states[e.sensor] : now - e.t < 60000)) return e.sensor;
    const sensor = findBattery(hass, cid);
    this._batCache.map[cid] = { sensor, t: now };
    return sensor;
  }

  _batterySensorIds() {
    try {
      const ids = [...new Set([this._config.climate, ...[].concat(this._config.climates || [])])];
      return ids.map((id) => this._findBattery(id)).filter(Boolean);
    } catch (e) {
      return [];
    }
  }

  // Batteriesensor je Thermostat: Überschreibung (batteries[<climate>]) oder automatisch (gleiches Gerät, Geräteklasse battery)
  _batteryInfo(ids) {
    try {
      const hass = this._hass;
      const st = hass.states;
      const v = this._config;
      const list = [];
      ids.forEach((cid) => {
        const own = v.batteries?.[cid];
        const sensor = own && st[own] ? own : this._findBattery(cid);
        if (!sensor || !st[sensor]) return;
        const val = Number(st[sensor].state);
        list.push({ climate: cid, sensor, value: val, ok: isNum(st[sensor].state) && isFinite(val) });
      });
      const known = list.filter((b) => b.ok);
      let lowest = null;
      known.forEach((b) => {
        if (!lowest || b.value < lowest.value) lowest = b;
      });
      return { list, count: known.length, multi: known.length > 1, lowest, min: lowest ? lowest.value : NaN };
    } catch (e) {
      return { list: [], count: 0, multi: false, lowest: null, min: NaN };
    }
  }

  // Zustand des Tors: Text, Farbe, Warnstufe und Dauer seit dem Öffnen
  _garageInfo() {
    const v = this._config;
    const d = this._hass.states[v.door];
    if (!d) return null;
    const t = (k, x) => this._t(k, x);
    const s = d.state;
    const pos = isNum(d.attributes.current_position) ? Number(d.attributes.current_position) : null;
    const down = ['unavailable', 'unknown'].includes(s);
    const moving = s === 'opening' || s === 'closing';
    const closed = s === 'closed';
    const isOpen = !down && !moving && !closed;
    const mins = isOpen && d.last_changed ? (Date.now() - new Date(d.last_changed).getTime()) / 60000 : NaN;
    const warnAt = isNum(v.warn_after) ? Number(v.warn_after) : 15;
    const alertAt = isNum(v.alert_after) ? Number(v.alert_after) : 30;
    // Warnstufe: 0 = offen, 1 = lange offen, 2 = zu lange offen
    const level = !isOpen || isNaN(mins) ? 0 : alertAt > 0 && mins >= alertAt ? 2 : warnAt > 0 && mins >= warnAt ? 1 : 0;
    const doorCols = doorColorsOf(v);
    const pick = (key, def) => colorOf(doorCols[key]) || def;
    const color = down
      ? pick('offline', 'var(--hrc-muted)')
      : moving
      ? pick('moving', MOVING_COLOR)
      : closed
      ? pick('closed', OK_COLOR)
      : [pick('open', OPEN_COLOR), pick('warn', WARN_COLOR), pick('alert', ALERT_COLOR)][level];
    const label = down
      ? s === 'unavailable'
        ? t('unavail_short')
        : t('unknown_short')
      : s === 'opening'
      ? t('door_opening')
      : s === 'closing'
      ? t('door_closing')
      : closed
      ? t('closed')
      : t('open') + (pos != null && pos > 0 && pos < 100 ? ` · ${pos} %` : '');
    const sub = isOpen && !isNaN(mins) ? t('door_since', { t: fmtDuration(mins) }) : '';
    const icon = closed || down ? v.icon_door || DEFAULT_ICONS.icon_door : v.icon_door_open || DEFAULT_ICONS.icon_door_open;
    // Ring: Öffnungsgrad, wenn bekannt; sonst voller Ring in Statusfarbe
    const fill = (isOpen || moving) && pos != null ? Math.max(0.03, pos / 100) : 1;
    return { s, down, moving, closed, isOpen, level, color, label, sub, icon, fill };
  }


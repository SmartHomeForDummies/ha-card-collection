class RoomTileCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML =
      `<style>${STYLE}${DEV_BADGE_CSS}</style><div class="card" id="card"></div><div class="overlay" id="overlay" hidden></div>`;
    this._bind();
    this._bindOverlay();
  }

  setConfig(input) {
    const bad = badKeys(input);
    if (bad.length) throw new Error(I18N[resolveLang()].bad_keys.replace('{k}', bad.join(', ')));
    const config = fromUser(input);
    const garage = config?.mode === 'garage';
    if (!config || (config.mode === 'sensor' ? false : garage ? !config.door : !config.climate)) {
      throw new Error(I18N[resolveLang()][garage ? 'need_door' : 'need_climate']);
    }
    this._config = config;
    this._styleCfg = null;
    this._last = null;
    this._sig = null;
    this._update();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) this._loadLabels();
    this._update();
  }

  // Für die Anzeige "offen seit" ist ein Takt nötig, auch wenn sich der Zustand nicht ändert
  connectedCallback() {
    // Entwicklungsstand (Version mit -dev): Badge-Text für das CSS und Build-Kennung als Attribut
    if (BUILD.dev) {
      this.style.setProperty('--hrc-dev', JSON.stringify(`DEV ${BUILD.id}`));
      this.setAttribute('data-build', BUILD.full);
    }
    clearInterval(this._tick);
    this._tick = setInterval(() => {
      if (this._hass && this._config && (this._config.mode === 'garage' || this._timed())) {
        this._sig = null;
        this._update();
      }
    }, 30000);
  }

  disconnectedCallback() {
    clearInterval(this._tick);
  }

  getCardSize() {
    return 5;
  }

  getGridOptions() {
    return { columns: 6, min_columns: 3 };
  }

  _lang() {
    return resolveLang(this._hass);
  }

  _t(key, vars) {
    let s = I18N[this._lang()][key] ?? key;
    Object.entries(vars || {}).forEach(([k, v]) => {
      s = s.replace(`{${k}}`, v);
    });
    return s;
  }

  // Design: dark (Standard), theme, light oder glass; unbekannte Werte gelten als dark.
  // Das Design steht im Attribut "design". "mode" bleibt übergangsweise für bestehende card-mod-Selektoren gesetzt.
  _mode() {
    const d = this._config?.design;
    return ['theme', 'light', 'glass'].includes(d) ? d : 'dark';
  }

  _accent() {
    const a = this._config?.accent;
    if (typeof a === 'string' && a) return a;
    return this._mode() === 'theme' ? 'var(--primary-color, #03a9f4)' : DEFAULT_ACCENT;
  }

  async _loadLabels() {
    const byName = {};
    const byId = {};
    try {
      const list = await this._hass.callWS({ type: 'config/label_registry/list' });
      list.forEach((l) => {
        byName[l.name.toLowerCase()] = l.label_id;
        byId[l.label_id] = l.name;
      });
    } catch (e) {
      /* ohne Label-Registry gelten alle Lichter des Bereichs */
    }
    this._labelByName = byName;
    this._labelById = byId;
    this._labelsReady = true;
    this._sig = null;
    this._update();
  }

  // Ausschluss-Labels einer Gruppe: die globalen (labels_exclude) plus die eigenen; Ausschließen schlägt Einschließen
  _excludeIds(type) {
    return [...new Set([...[].concat(this._config?.labels_exclude || []), ...[].concat(this._config?.[GROUP_DEFS[type].exclude] || [])].filter(Boolean))];
  }

  _lightLabelSpecs() {
    if (!this._labelsReady) return [];
    const cfgLabels = [].concat(this._config?.light_labels || []).filter(Boolean);
    if (cfgLabels.length) {
      return cfgLabels.map((id) => ({ id, name: this._labelById[id] || id }));
    }
    const found = (lang) => DEFAULT_LABELS[lang].light.map((l) => ({ id: this._labelByName[l.toLowerCase()], name: l })).filter((x) => x.id);
    const own = found(this._lang());
    return own.length ? own : found(otherLang(this._lang()));
  }

  _bind() {
    const card = this.shadowRoot.getElementById('card');
    let timer;
    let held = false;
    card.addEventListener('pointerdown', (e) => {
      held = false;
      clearTimeout(timer);
      const el = e.target.closest('[data-hold]');
      if (el) {
        timer = setTimeout(() => {
          held = true;
          if (navigator.vibrate) navigator.vibrate(30);
          this._act(el.dataset.hold, el.dataset.holdEntity || el.dataset.entity);
        }, 500);
      }
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) =>
      card.addEventListener(ev, () => clearTimeout(timer))
    );
    card.addEventListener('click', (e) => {
      if (held) {
        held = false;
        return;
      }
      const el = e.target.closest('[data-tap]');
      this._act(el ? el.dataset.tap : 'more-info', el ? el.dataset.entity : this._config.climate || this._config.door);
    });
    card.addEventListener('contextmenu', (e) => e.preventDefault());
    // Tastatur: Enter/Leertaste = Tippen, Umschalt + Enter/Leertaste = langer Druck
    card.addEventListener('keydown', (e) => {
      const el = e.target.closest?.('[data-tap]');
      if (!el || !['Enter', ' '].includes(e.key)) return;
      e.preventDefault();
      const hold = e.shiftKey && el.dataset.hold;
      this._act(hold || el.dataset.tap, hold ? el.dataset.holdEntity || el.dataset.entity : el.dataset.entity);
    });
  }

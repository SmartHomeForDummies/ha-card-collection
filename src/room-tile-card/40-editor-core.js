class RoomTileCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._sel = 'top';

    const style = document.createElement('style');
    style.textContent = EDITOR_STYLE;

    this._formTop = this._mkForm();
    this._formRoom = this._mkForm();
    this._formSpec = this._mkForm();
    this._formHum = this._mkForm();
    this._formHeat = this._mkForm();
    this._formLabels = this._mkForm();
    // Hinweis nach einem Moduswechsel: Einstellungen anderer Modi sind noch gespeichert, mit „Jetzt entfernen“
    this._modeNote = mk('div', 'colors');
    this._modeNote.hidden = true;
    // Block „Raum“ (aufklappbar): Optionen, der Knopf „Entitäten dem Raum neu zuordnen“ und darin der Unterblock „Labels“
    this._fillBox = mk('div', 'colors');
    this._fillBox.hidden = true;
    this._labelsHint = mk('div', 'hint', '');
    this._labelsPanel = this._panel('labels', '', false);
    this._labelsPanel.body.append(this._labelsHint, this._formLabels);
    this._labelsBox = this._labelsPanel.el;
    this._roomPanel = this._panel('room', '', false);
    this._roomPanel.body.append(this._formRoom, this._fillBox, this._labelsBox);
    this._roomBox = this._roomPanel.el;
    // Sensor-Modus: Block „Ring-Anzeige“ mit Voreinstellung, Sensor und Skala, den Farben des Rings direkt darunter und dem Icon
    this._formSensA = this._mkForm();
    this._formSensB = this._mkForm();
    this._sensColors = mk('div', 'colors');
    this._sensColors.hidden = true;
    this._sensPanel = this._panel('sens', '', true);
    this._sensPanel.body.append(this._formSensA, this._sensColors, this._formSensB);
    this._sensBox = this._sensPanel.el;
    this._sensBox.hidden = true;
    // Block „Temperatur und Luftfeuchte“: je Sensor mit seinen Farben direkt darunter (Temperatur-Formular ist _formRest)
    this._numTempBox = mk('div', 'colors');
    this._numTempBox.hidden = true;
    this._numHumBox = mk('div', 'colors');
    this._numHumBox.hidden = true;
    this._batBox = document.createElement('div');
    this._formRest = this._mkForm();
    this._formRest2 = this._mkForm();
    this._formLook = this._mkForm();
    this._formRest3 = this._mkForm();
    this._formView = this._mkForm();
    this._formCard = this._mkForm();
    this._styleBox = mk('div', 'colors');
    this._styleBox.hidden = true;
    this._formVent = this._mkForm();

    this._mapSec = document.createElement('div');
    this._mapSec.className = 'mapsec';
    this._mapSec.innerHTML =
      '<h3 id="mt"></h3><div class="hint" id="mh"></div><div class="mapbox" id="mb"></div>' +
      '<div class="slotname" id="sn"></div><div class="hint" id="sh"></div><div id="sw"></div>';
    this._mapSec.querySelector('#mb').addEventListener('click', (e) => {
      const b = e.target.closest('[data-slot]');
      if (!b) return;
      this._sel = b.dataset.slot;
      this._apply();
    });

    this._slotForm = document.createElement('ha-form');
    this._slotForm.computeLabel = (s) => {
      const ed = this._ed();
      return ed.slotLabels[s.name] || ed.labels[s.name] || s.name;
    };
    this._slotForm.addEventListener('value-changed', (e) => {
      e.stopPropagation();
      this._onSlot(e.detail.value || {});
    });
    this._mapSec.querySelector('#sw').appendChild(this._slotForm);
    this._colorBox = mk('div', 'colors');
    this._mapSec.querySelector('#sw').appendChild(this._colorBox);
    this._doorBox = mk('div', 'colors');
    this._doorBox.hidden = true;
    this._batColorBox = mk('div', 'colors');
    this._batColorBox.hidden = true;
    this._ringBox = mk('div', 'colors');
    this._ringBox.hidden = true;
    this._riskBox = mk('div', 'colors');
    this._riskBox.hidden = true;
    this._ventBox = mk('div', 'colors');
    this._ventBox.hidden = true;
    this._accentBox = mk('div', 'colors');

    // „Darstellung“ fasst Design, Akzentfarbe, Größen und Kartenstil in einem ausklappbaren Bereich zusammen
    this._cardHead = mk('div', 'subh');
    this._lookPanel = document.createElement('ha-expansion-panel');
    this._lookPanel.outlined = true;
    this._lookPanel.expanded = false;
    this._lookPanel.addEventListener('expanded-changed', (e) => {
      if (e.target === this._lookPanel) this._open = { ...(this._open || {}), look: !!e.detail?.expanded };
    });
    this._resetBox = mk('div', 'colors');
    this._resetBox.hidden = true;
    this._lookPanel.append(this._formLook, this._accentBox, this._formView, this._cardHead, this._formCard, this._styleBox, this._resetBox);

    // Farben stehen direkt bei dem, was sie färben: Tor und Ring unter Tor bzw. Thermostaten, Batteriefarben unter den Batterien, Akzentfarbe unter „Aussehen“
    this._climPanel = this._panel('clim', '', true);
    this._climPanel.body.append(this._formRest, this._numTempBox, this._formHum, this._numHumBox);
    this._climBox = this._climPanel.el;
    this.shadowRoot.append(style, this._formTop, this._modeNote, this._roomBox, this._formSpec, this._sensBox, this._doorBox, this._ringBox, this._batBox, this._batColorBox, this._formHeat, this._climBox, this._formVent, this._ventBox, this._formRest2, this._riskBox, this._formRest3, this._mapSec, this._lookPanel);
  }

  _mkForm() {
    const form = document.createElement('ha-form');
    form.computeLabel = (s) => {
      const L = this._ed().labels;
      if (LABEL_INCLUDE_KEYS.has(s.name)) return L.group_include;
      if (s.name.endsWith('_exclude_labels')) return L.group_exclude;
      const text = L[s.name] || s.name;
      // Einheiten der Fenster-Warnung: in °F stehen °F-Differenzen und °F statt K und °C in den Beschriftungen
      if (isFahrenheit(this._hass) && ['cold_diff', 'heat_diff'].includes(s.name)) return text.replace('(K)', '(°F)');
      if (isFahrenheit(this._hass) && s.name === 'min_room_temp') return text.replace('(°C)', '(°F)');
      return text;
    };
    // Bei der Voreinstellung „Leistung“ erklären die Hinweise zu Preset und Skala, woher der Wert kommt und wie die Farben entstehen
    form.computeHelper = (s) => {
      const power = this._config?.sensor_preset === 'power';
      const h = this._ed().helpers;
      if (power && s.name === 'sensor_max') return h.sensor_max_power;
      if (power && s.name === 'sensor_preset') return h.sensor_preset_power;
      if (['window_labels', 'cover_labels', 'motion_labels'].includes(s.name)) return h.pick_include;
      if (s.name.endsWith('_exclude_labels')) return h.group_exclude;
      return h[s.name];
    };
    form.addEventListener('value-changed', (e) => {
      e.stopPropagation();
      let cfg = {};
      const value = e.detail.value || {};
      Object.entries(value).forEach(([k, val]) => {
        const empty =
          val === '' || val === undefined || val === null || (Array.isArray(val) && !val.length);
        if (!empty && !['thermostats', 'climate', 'climates'].includes(k)) cfg[k] = val;
      });
      // Das Auswahlfeld liefert das Gewicht als Text, gespeichert wird die Zahl; ein einzelnes Heizungs-Label bleibt ein Text
      if (cfg.value_weight !== undefined) cfg.value_weight = Number(cfg.value_weight);
      if (Array.isArray(cfg.heat_label) && cfg.heat_label.length === 1) cfg.heat_label = cfg.heat_label[0];
      // Nur Abweichungen speichern: Standardwerte bleiben aus der Konfiguration
      Object.entries(this._formDefaults()).forEach(([k, d]) => {
        if (cfg[k] === d) delete cfg[k];
      });
      // Diese Werte pflegen eigene Eingabeblöcke, nicht die Formulare
      ['battery_ranges', 'battery_color', 'accent', 'card_border_color', 'card_background', 'ring_colors', 'risk_colors', 'door_colors', 'temp_ranges', 'temp_color', 'humidity_ranges', 'humidity_color', 'vent_colors', 'vent_ranges', 'vent_color', 'sensor_ranges', 'sensor_color'].forEach((k) => {
        if (this._config?.[k] !== undefined) cfg[k] = this._config[k];
        else delete cfg[k];
      });
      // Alle Thermostate sind gleichwertig: das erste wird intern als "climate" geführt
      const th = [].concat(value.thermostats || []).filter(Boolean);
      if (th[0]) cfg.climate = th[0];
      if (th.length > 1) cfg.climates = th.slice(1);
      // Neuer Bereich gewählt: leere Felder automatisch befüllen
      // Moduswechsel: die Einstellungen der anderen Modi bleiben gespeichert (Sommer-/Winter-Umschalten); der Editor bietet „Jetzt entfernen“ an.
      // Der neue Modus befüllt seine leeren Felder aus dem Raum.
      const switched = !!this._config && ((this._config.mode || 'thermostat') !== (cfg.mode || 'thermostat') || cfg.sensor_preset !== this._config.sensor_preset);
      if (cfg.light_area && (cfg.light_area !== this._config?.light_area || switched)) {
        cfg = this._autoFill(cfg, this._config?.light_area);
      }
      this._config = cfg;
      this._fire();
      this._apply();
    });
    return form;
  }

  _fire() {
    this.dispatchEvent(
      new CustomEvent('config-changed', { detail: { config: toUser(this._config) }, bubbles: true, composed: true })
    );
  }

  _ed() {
    return ED[resolveLang(this._hass)];
  }

  setConfig(config) {
    this._config = fromUser(config);
    this._apply();
  }

  set hass(hass) {
    const prev = this._hass;
    this._hass = hass;
    if (!prev) this._loadLabel();
    // Zustände ändern sich ständig: dann bekommen die Formulare nur das neue hass. Neu aufgebaut wird bei Registries oder Sprache.
    if (!prev || prev.entities !== hass.entities || prev.areas !== hass.areas || prev.devices !== hass.devices || resolveLang(prev) !== resolveLang(hass) || sysTempUnit(prev) !== sysTempUnit(hass)) this._apply();
    else [...this._forms(), this._slotForm, ...Object.values(this._batForms || {})].forEach((f) => (f.hass = hass));
  }

  _forms() {
    return [this._formTop, this._formRoom, this._formSpec, this._formSensA, this._formSensB, this._formRest, this._formHum, this._formHeat, this._formLabels, this._formVent, this._formRest2, this._formRest3, this._formLook, this._formView, this._formCard];
  }

  async _loadLabel() {
    try {
      const list = await this._hass.callWS({ type: 'config/label_registry/list' });
      const lang = resolveLang(this._hass);
      const find = (l) => list.find((x) => x.name.toLowerCase() === DEFAULT_LABELS[l].heat.toLowerCase());
      const hit = find(lang) || find(otherLang(lang));
      this._defaultLabelId = hit ? hit.label_id : null;
    } catch (e) {
      this._defaultLabelId = DEFAULT_LABELS[resolveLang(this._hass)].heat.toLowerCase();
    }
    this._labelReady = true;
    this._schemaKey = null;
    this._apply();
  }

  // Befüllt nur leere Felder anhand des gewählten Bereichs (bereits gesetzte Werte bleiben)
  // Labels der Thermostat-Entitäten (Zeitplan, Automation, Sollwerte): die eigene Auswahl oder das Standard-Label der Sprache
  _heatIds(cfg) {
    const own = [].concat(cfg?.heat_label || []).filter(Boolean);
    return own.length ? own : this._labelReady && this._defaultLabelId ? [this._defaultLabelId] : [];
  }

  // Standardwerte der Editor-Felder; die Fenster-Warnung hat in °F eigene Standardwerte
  _formDefaults() {
    return isFahrenheit(this._hass) ? { ...FORM_DEFAULTS, ...riskDefaults(this._hass) } : FORM_DEFAULTS;
  }

  _autoFill(cfg, prevArea) {
    return autoFillFromArea(this._hass, cfg, this._heatIds(cfg), prevArea);
  }



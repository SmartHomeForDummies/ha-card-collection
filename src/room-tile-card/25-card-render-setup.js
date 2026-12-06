  _render() {
    const v = this._config;
    const hass = this._hass;
    const st = hass.states;
    const lang = this._lang();
    const t_ = (k, vars) => this._t(k, vars);
    const f = (x) => fmt(x, lang);
    const garage = v.mode === 'garage';
    const noTherm = !isThermo(v);
    const c = st[v.climate];
    if (!c && !noTherm) return `<div class="err">${t_('missing')}${esc(v.climate)}</div>`;

    // Alle Thermostate des Raums zusammenfassen (bei nur einem Thermostat identisch zu dessen Werten)
    const agg = this._climateAgg();
    const multi = agg.ids.length > 1;
    const cstate = agg.state;
    if (this._pend && Math.abs(agg.target - this._pend.val) < 0.001) this._pend = null;
    const t = this._pend ? this._pend.val : agg.target;
    let cur = noTherm ? NaN : agg.current;
    // Mit mehreren Thermostaten ist ein eigener Temperatursensor die genauere Raumtemperatur
    if ((multi || noTherm) && v.temperature && isNum(st[v.temperature]?.state)) cur = tempOf(hass, v.temperature);
    const area = hass.areas?.[v.light_area];

    const ACC = 'var(--acc)';
    const TXT = 'var(--hrc-text)';
    const T2 = 'var(--hrc-text2)';
    const T3 = 'var(--hrc-text3)';
    const MUT = 'var(--hrc-muted)';

    // Zustand ohne Solltemperatur: Aus / nicht verfügbar / unbekannt
    const isOff = cstate === 'off';
    const isDown = !agg.live.length;
    const noTemp = isOff || isDown;
    const stateText = isOff
      ? t_('off')
      : cstate === 'unavailable'
      ? t_('unavail_short')
      : t_('unknown_short');

    // Einstellbare Größen und Icons
    const S = Number(v.icon_size) || DEFAULT_ICON_SIZE;
    const TS = Number(v.text_size) || DEFAULT_TEXT_SIZE;
    const ic = (key) => v[key] || DEFAULT_ICONS[key];
    const stackW = U(Math.max(52, Math.round(S * 1.6)));
    const stackSpan = `font-size:${U(TS)};line-height:${U(TS + 2)}`;
    // Ring und Mitte: Ringstärke (0 = ohne Ring), Größe der Mitte in Prozent, Zeile mit Temperatur und Luftfeuchte
    const RW = isNum(v.ring_width) ? Math.min(12, Math.max(0, Number(v.ring_width))) : 4;
    const CS = isNum(v.center_scale) ? Math.min(150, Math.max(50, Number(v.center_scale))) / 100 : 1;
    const cs = (n) => Math.round(n * CS * 10) / 10;
    const showSub = v.sub_row !== false;
    // Große Zahlen: Gewicht (Standard 600) und gleichbreite Ziffern, damit der Wert beim Wechsel nicht springt
    const VW = FONT_WEIGHTS.includes(Number(v.value_weight)) ? Number(v.value_weight) : 600;
    const NUMSTYLE = `font-weight:${VW};font-variant-numeric:tabular-nums`;
    // Symbolstil der Positionen: ohne Hintergrund, rund oder abgerundet. Das Symbol sitzt in einem Hintergrund aus einer blassen Version seiner Farbe.
    const IS = ['circle', 'rounded'].includes(v.icon_style) ? v.icon_style : 'none';
    const chipWrap = (inner, size, color) => {
      const D = Math.round(size * 1.2);
      const a = color === MUT ? 10 : 18;
      return `<span style="display:flex;align-items:center;justify-content:center;width:${U(D)};height:${U(D)};box-sizing:border-box;border-radius:${IS === 'circle' ? '50%' : U(Math.round(D * 0.3))};background:color-mix(in srgb, ${color} ${a}%, transparent);box-shadow:inset 0 0 0 ${U(1)} color-mix(in srgb, ${color} ${a + 14}%, transparent)">${inner}</span>`;
    };
    const slotIco = (name, size, color, extra = '') => (IS === 'none' ? ico(name, size, color, extra) : chipWrap(ico(name, Math.round(size * 0.68), color, extra), size, color));

    const showName = v.show_room_name !== false;
    const showIcon = v.show_room_icon !== false;
    const roomName = showName ? v.room_name || area?.name || '' : '';
    const roomIcon = v.room_icon || area?.icon || 'mdi:home';

    const badgeHtml = (n, bg, color = this._ink(bg)) =>
      `<span style="position:absolute;top:${U(-5)};right:${U(-11)};min-width:${U(16)};height:${U(16)};padding:0 ${U(2)};box-sizing:border-box;border-radius:999px;background:${bg};color:${color};font-size:${U(11)};line-height:${U(16)};text-align:center;font-weight:600">${n}</span>`;

    // Vorbereitete Daten für die Slot-Renderer
    const covers = this._ids('cover');
    const wins = this._ids('window');
    const motions = this._ids('motion');
    const hum = Number(st[v.humidity]?.state);
    // Schwächster Batteriestand aller Thermostate; Farbe und Icon folgen diesem Wert
    const bat = agg.batteries;
    const b = bat.min;
    const bOk = bat.count > 0;
    const bIcon = batteryIcon(b);
    const bCol = bOk ? batteryColor(b, v) : MUT;
    const bLow = bat.lowest && batteryHit(bat.lowest.value, v) ? st[bat.lowest.climate]?.attributes?.friendly_name || bat.lowest.climate : '';

    let mn = agg.min;
    let mx = agg.max;
    if (!isFinite(mn) || !isFinite(mx) || mx <= mn) {
      mn = tF(5, isFahrenheit(hass));
      mx = tF(30, isFahrenheit(hass));
    }
    const pct = Math.min(1, Math.max(0, ((isNaN(t) ? mn : t) - mn) / (mx - mn)));
    const heating = agg.heating;
    // Ringfarben je Zustand (Standard: Heizt = Heizfarbe, Bereit = Akzent, Aus = grau, Offline/unbekannt = Warnfarbe, gestrichelt)
    const rc = (k, def) => colorOf(v.ring_colors?.[k]) || def;
    const offlineCol = rc('offline', ALERT_COLOR);
    const ring = noTemp ? (isDown ? offlineCol : rc('off', MUT)) : heating ? rc('heating', HEAT_COLOR) : rc('ready', ACC);

    // Marker für die gemessene Temperatur auf dem Ring (Ring beginnt bei 135° und läuft 270° im Uhrzeigersinn)
    let marker = '';
    if (!noTemp && !isNaN(cur) && RW > 0) {
      const pc = Math.min(1, Math.max(0, (cur - mn) / (mx - mn)));
      const ang = ((135 + 270 * pc) * Math.PI) / 180;
      const mxp = (50 + 46 * Math.cos(ang)).toFixed(2);
      const myp = (50 + 46 * Math.sin(ang)).toFixed(2);
      marker = `<circle cx="${mxp}" cy="${myp}" r="${Math.max(2.5, RW * 0.75).toFixed(1)}" style="fill:${rc('marker', 'var(--hrc-text)')};stroke:var(--hrc-bg);stroke-width:1.2"/>`;
    }


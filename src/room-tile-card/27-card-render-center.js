    // Lüftungsempfehlung (optional, in jedem Modus): im Thermostat- und im Sensor-Modus unter dem Fenster-Symbol, im Garagen-Modus unter dem Status
    let vent = '';
    let ventInline = '';
    const ve = v.vent ? st[v.vent] : null;
    if (ve && ve.state !== 'unavailable' && ve.state !== 'unknown') {
      const txt = hass.formatEntityState ? hass.formatEntityState(ve) : ve.state;
      const vc = ventColor(v, ve) || T2;
      ventInline = `<div style="display:flex;align-items:center;gap:${U(4)};font-size:${U(TS + 1)};line-height:${U(TS + 3)};color:${vc};white-space:nowrap">${ico(ic('icon_vent'), TS + 4, vc)}${esc(txt)}</div>`;
      vent = `<div class="abs px cx" style="left:50%;top:30%">${ventInline}</div>`;
    }

    // Antippbare Bereiche im Ring: Batterie, Soll-/Ist-Temperatur, Luftfeuchtigkeit -> Details der jeweiligen Entität
    const hit = (entity, inner, style = '') =>
      `<span class="hit" data-tap="more-info" data-entity="${esc(entity)}" style="display:flex;align-items:center;padding:${U(3)} ${U(5)};${style}">${inner}</span>`;
    const tempEntity = v.temperature && st[v.temperature] ? v.temperature : v.climate;
    const humEntity = v.humidity && st[v.humidity] ? v.humidity : v.climate;
    const batEntity = bat.lowest ? bat.lowest.sensor : v.climate;

    // Große Anzeige in der Mitte: Solltemperatur oder Zustandstext (bei mehreren Thermostaten öffnet ein Tipp die Übersicht)
    const bigTap = multi ? 'climates' : 'more-info';
    const bigValue = noTemp
      ? `<span class="hit" data-tap="${bigTap}" data-entity="${esc(v.climate)}" style="font-size:${U(cs(isOff ? 40 : 28))};height:${U(cs(46))};display:flex;align-items:center;gap:${U(6)};${NUMSTYLE};color:${isDown ? offlineCol : MUT};line-height:1">${isDown ? ico('mdi:link-off', cs(26), offlineCol) : ''}${esc(stateText)}</span>`
      : `<span class="hit" data-tap="${bigTap}" data-entity="${esc(v.climate)}" style="font-size:${U(cs(46))};${NUMSTYLE};color:${this._pend ? ACC : TXT};line-height:1">${isNaN(t) ? '–' : f(t)}°</span>`;

    const fillCircle = noTemp
      ? ''
      : `<circle cx="50" cy="50" r="46" fill="none" style="stroke:${ring}" stroke-width="${RW}" stroke-linecap="round" stroke-dasharray="${(217 * pct).toFixed(1)} 290" transform="rotate(135 50 50)"/>`;

    const batCount = bat.multi ? `<span style="color:${T2}">&nbsp;· ${bat.count}</span>` : '';
    const batteryRow = `<span class="hit" data-tap="${bat.multi ? 'climates' : 'more-info'}" data-entity="${esc(batEntity)}"${
      bLow ? ` title="${esc(t_('battery_low', { n: bLow }))}"` : ''
    } style="display:flex;align-items:center;padding:${U(3)} ${U(5)};font-size:${U(cs(13))};color:${bCol};gap:${U(2)}">${ico(bIcon, cs(18), bCol)}${
      bOk ? b.toFixed(0) + '%' : '–'
    }${batCount}</span>`;
    // Farbbereiche für Temperatur und Luftfeuchte (ohne Einstellung: Standardfarbe)
    const tCol = numColor(cur, v.temp_ranges, v.temp_color) || T2;
    const hCol = numColor(hum, v.humidity_ranges, v.humidity_color) || T2;
    const tempPart = hit(
      tempEntity,
      `${ico(ic('icon_temp'), cs(18), tCol)}${isNaN(cur) ? '–' : f(cur)}°`,
      `gap:${U(3)};color:${tCol}`
    );
    const humPart = hit(
      humEntity,
      `${ico(ic('icon_humidity'), cs(18), hCol)}${isNaN(hum) ? '–' : hum.toFixed(0) + '%'}`,
      `gap:${U(3)};color:${hCol}`
    );

    // Garagentor-Modus: Tor als Statusanzeige in der Mitte (ohne Heizungs-Elemente)
    if (garage) {
      const g = this._garageInfo();
      if (!g) return `<div class="err">${t_('missing')}${esc(v.door)}</div>`;
      const hasT = !!(v.temperature && st[v.temperature]);
      const hasH = !!(v.humidity && st[v.humidity]);
      const pulse = g.moving || g.level === 2 ? 'class="blink"' : '';
      const arc = (217 * g.fill).toFixed(1);
      const gdial = `<div class="abs px cx" style="left:50%;top:6%;width:88%;aspect-ratio:1/1">
        <div style="position:relative;width:100%;height:100%">
          <svg viewBox="0 0 100 100" style="width:100%;height:100%;filter:drop-shadow(0 0 4px color-mix(in srgb, ${g.color} 50%, transparent))">
            <circle cx="50" cy="50" r="46" fill="none" style="stroke:var(--hrc-track)" stroke-width="${RW}" stroke-linecap="round" stroke-dasharray="217 290" transform="rotate(135 50 50)"/>
            <circle ${pulse} cx="50" cy="50" r="46" fill="none" style="stroke:${g.color}" stroke-width="${RW}" stroke-linecap="round" stroke-dasharray="${arc} 290" transform="rotate(135 50 50)"/>
          </svg>
          <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${U(2)};padding-bottom:2%">
            <span class="hit" data-tap="door" data-entity="${esc(v.door)}" role="button" aria-label="${t_('door_title')}" style="display:flex;flex-direction:column;align-items:center;gap:${U(2)};padding:${U(4)} ${U(16)}">
              <span class="${g.level === 2 ? 'blink' : ''}" style="display:flex">${ico(g.icon, cs(84), g.color, g.level || g.isOpen ? `filter:drop-shadow(0 0 6px color-mix(in srgb, ${g.color} 55%, transparent));` : '')}</span>
              <span style="font-size:${U(cs(26))};${NUMSTYLE};color:${g.color};line-height:1">${esc(g.label)}</span>
              <span style="font-size:${U(cs(14))};color:${T2};line-height:${U(16)};min-height:${U(16)}">${esc(g.sub)}</span>
            </span>
            ${ventInline}
            ${showSub && (hasT || hasH) ? `<span style="font-size:${U(cs(15))};color:${T2};display:flex;align-items:center;white-space:nowrap">${hasT ? tempPart : ''}${hasT && hasH ? `<span style="margin:0 ${U(1)}">·</span>` : ''}${hasH ? humPart : ''}</span>` : ''}
          </div></div></div>`;
      return gdial + slotsHtml;
    }

    // Sensor-Modus: ein Messwert im Ring (Farbe nach Farbbereichen, Fortschritt nach der Skala der Voreinstellung; Temperatur in °C oder °F)
    if (v.mode === 'sensor') {
      const si = this._sensorInfo();
      const F = isFahrenheit(hass);
      const sp = NUM_COLOR_SPECS[si.P.colors];
      const own = !!(v[sp.rangesKey] || v[sp.colorKey]);
      const pr = typeof sp.preset === 'function' ? sp.preset(v, F) : sp.preset;
      const col = (si.ok ? numColor(si.val, own ? v[sp.rangesKey] : pr?.ranges, own ? v[sp.colorKey] : pr?.base) || ACC : null) || MUT;
      const dMin = F && si.P.minF !== undefined ? si.P.minF : si.P.min;
      const dMax = F && si.P.maxF !== undefined ? si.P.maxF : si.P.max;
      let lo = isNum(v.sensor_min) ? Number(v.sensor_min) : dMin;
      let hi = isNum(v.sensor_max) ? Number(v.sensor_max) : dMax;
      if (!(hi > lo)) [lo, hi] = [dMin, dMax];
      const fill = si.ok ? Math.min(1, Math.max(0, (si.val - lo) / (hi - lo))) : 0;
      // Hinweis nur, wenn kein Wert da ist
      const hint = !si.e && si.key !== 'power' ? t_('sensor_pick') : si.key !== 'power' && !si.ok ? (si.e.state === 'unavailable' ? t_('unavail_short') : t_('unknown_short')) : '';
      const tap = si.key === 'power' ? 'data-tap="power"' : si.e ? `data-tap="more-info" data-entity="${esc(si.id)}"` : '';
      const hasT = si.key !== 'temperature' && !!(v.temperature && st[v.temperature]);
      const hasH = si.key !== 'humidity' && !!(v.humidity && st[v.humidity]);
      // Ist die Position unten in der Mitte belegt, rückt der Inhalt nach oben; mit Lüftungsempfehlung (sitzt wie im Thermostat-Modus unter dem Fenster-Symbol) nach unten.
      // Ist beides der Fall, werden Icon und Wert etwas kleiner, damit nichts überlappt. Die Gesamtgröße steuert appearance.center_scale.
      const lc = slots.lower_center;
      const lowerBusy = !!(lc && lc.type && lc.type !== 'none' && !HEATING_SLOT_TYPES.includes(lc.type));
      const crowded = lowerBusy && !!vent;
      const iconPx = v.sensor_icon === false ? 0 : cs(crowded ? 30 : 48);
      const valuePx = cs(crowded ? 40 : 46);
      const arc = (217 * fill).toFixed(1);
      return `<div class="abs px cx" style="left:50%;top:6%;width:88%;aspect-ratio:1/1">
        <div style="position:relative;width:100%;height:100%">
          <svg viewBox="0 0 100 100" style="width:100%;height:100%;${si.ok ? `filter:drop-shadow(0 0 4px color-mix(in srgb, ${col} 50%, transparent))` : ''}">
            <circle cx="50" cy="50" r="46" fill="none" style="stroke:var(--hrc-track)" stroke-width="${RW}" stroke-linecap="round" stroke-dasharray="217 290" transform="rotate(135 50 50)"/>
            ${fill > 0 ? `<circle cx="50" cy="50" r="46" fill="none" style="stroke:${col}" stroke-width="${RW}" stroke-linecap="round" stroke-dasharray="${arc} 290" transform="rotate(135 50 50)"/>` : ''}
          </svg>
          <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${U(2)};padding:${vent ? '9%' : '0'} 0 ${lowerBusy ? '14%' : '2%'}">
            <span class="hit" ${tap}${tap ? ' role="button"' : ''} aria-label="${esc(si.name)}" style="display:flex;flex-direction:column;align-items:center;gap:${U(2)};padding:${U(4)} ${U(16)}">
              ${iconPx > 0 ? ico(v.icon_sensor || si.P.icon, iconPx, col) : ''}
              <span style="display:flex;align-items:baseline;gap:${U(3)};color:${TXT};line-height:1"><span style="font-size:${U(valuePx)};${NUMSTYLE}">${esc(si.num)}</span>${si.unit ? `<span style="font-size:${U(Math.max(10, Math.round(valuePx * 0.4)))};color:${T2}">${esc(si.unit)}</span>` : ''}</span>
              ${hint ? `<span style="font-size:${U(14)};color:${T2};line-height:${U(16)}">${esc(hint)}</span>` : ''}
            </span>
            ${showSub && (hasT || hasH) ? `<span style="font-size:${U(cs(15))};color:${T2};display:flex;align-items:center;white-space:nowrap">${hasT ? tempPart : ''}${hasT && hasH ? `<span style="margin:0 ${U(1)}">·</span>` : ''}${hasH ? humPart : ''}</span>` : ''}
          </div></div></div>${slotsHtml}${vent}`;
    }

    const dial = `<div class="abs px cx" style="left:50%;top:6%;width:88%;aspect-ratio:1/1">
      <div style="position:relative;width:100%;height:100%">
        <svg viewBox="0 0 100 100" style="width:100%;height:100%;${noTemp ? '' : `filter:drop-shadow(0 0 4px color-mix(in srgb, ${ring} 50%, transparent))`}">
          <circle cx="50" cy="50" r="46" fill="none" style="stroke:${noTemp ? (isDown ? offlineCol : rc('off', 'var(--hrc-track)')) : 'var(--hrc-track)'}" stroke-width="${RW}" stroke-linecap="${isDown ? 'butt' : 'round'}" stroke-dasharray="${isDown ? RING_DASHED : '217 290'}" transform="rotate(135 50 50)"/>
          ${fillCircle}
          ${marker}
        </svg>
        <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${U(1)};padding-bottom:2%">
          ${batteryRow}
          ${bigValue}
          ${showSub ? `<span style="font-size:${U(cs(15))};color:${T2};display:flex;align-items:center;white-space:nowrap">${tempPart}<span style="margin:0 ${U(1)}">·</span>${humPart}</span>` : ''}
        </div></div></div>`;

    return dial + slotsHtml + vent;
  }

  static getStubConfig(hass) {
    // Nur sinnvolle Werte: leere Felder und Standardwerte bleiben aus der Startkonfiguration
    const stub = Object.entries(roomStubConfig(hass)).filter(([k, v]) => v !== '' && v !== undefined && FORM_DEFAULTS[k] !== v);
    return toUser(Object.fromEntries(stub));
  }

  static getConfigElement() {
    return document.createElement('shfd-room-tile-card-editor');
  }
}


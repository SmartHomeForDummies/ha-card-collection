  // Farbzeile: Farbfeld, Hex-Eingabe und Knopf "Standard". Gespeichert wird Hex (#rrggbb); leer = Standardfarbe (onChange(null)).
  _colorRow(label, value, def, onChange) {
    const ed = this._ed();
    const cur = toRgb(value);
    const shown = cur || def || [128, 128, 128];
    const row = mk('div', 'crow');
    if (label) row.append(mk('div', 'clabel', label));
    const main = mk('div', 'cmain');
    const pick = mk('input');
    pick.type = 'color';
    pick.value = rgbToHex(shown);
    const txt = mk('input', 'hex');
    txt.type = 'text';
    txt.value = cur ? rgbToHex(cur) : '';
    txt.placeholder = rgbToHex(def || shown);
    const btn = mk('button', 'cbtn', ed.colorDefault);
    btn.type = 'button';
    btn.disabled = !cur;
    const hint = mk('div', 'chint', `${cur ? ed.colorValue : ed.colorDefaultHint}: ${rgbToHex(shown).toUpperCase()}`);
    const commit = (rgb) => onChange(rgb && def && sameRgb(rgb, def) ? null : rgb ? rgbToHex(rgb) : null);
    pick.addEventListener('change', () => commit(toRgb(pick.value)));
    txt.addEventListener('change', () => {
      const t = txt.value.trim();
      if (!t) return commit(null);
      const rgb = toRgb(t);
      if (!rgb) {
        txt.classList.add('bad');
        hint.textContent = ed.colorInvalid;
        return;
      }
      commit(rgb);
    });
    btn.addEventListener('click', () => onChange(null));
    main.append(pick, txt, btn);
    row.append(main, hint);
    return row;
  }

  _mutSlot(fn) {
    const slots = JSON.parse(JSON.stringify(effectiveSlots(this._config)));
    const cur = slots[this._sel] || { type: 'none' };
    fn(cur);
    slots[this._sel] = cur;
    this._config = { ...this._config, slots };
    this._fire();
    this._apply();
  }

  _mutCfg(fn) {
    const cfg = { ...this._config };
    fn(cfg);
    this._config = cfg;
    this._fire();
    this._apply();
  }

  // Farbbereiche: Grundbereich + Zeilen "Ab Wert" / "Unter Wert" mit Farbe, "×", Hinzufügen und Zurücksetzen.
  // o: { dir 'above'|'below', rows [{ lim, color }], baseValue, baseDef, baseLabel, onBase(hex|null), onRows(list), newColor, canReset, onReset, resetLabel }
  _rangesUI(box, o) {
    const ed = this._ed();
    const base = mk('div', 'rrow');
    const bl = mk('div', 'rlabel');
    bl.append(mk('div', 'clabel', ed.rangeBase));
    const all = mk('input', 'num');
    all.value = ed.rangeAll;
    all.disabled = true;
    bl.append(all);
    base.append(bl, this._colorRow(o.baseLabel, o.baseValue, o.baseDef, o.onBase));
    box.append(base);
    o.rows.forEach((r, i) => {
      const line = mk('div', 'rrow');
      const left = mk('div', 'rlabel');
      left.append(mk('div', 'clabel', o.dir === 'below' ? ed.rangeBelow : ed.rangeFrom));
      const num = mk('input', 'num');
      num.type = 'number';
      num.step = 'any';
      num.value = String(r.lim);
      num.addEventListener('change', () => {
        if (isNum(num.value)) o.onRows(o.rows.map((x, j) => (j === i ? { ...x, lim: Number(num.value) } : x)));
      });
      left.append(num);
      const cr = this._colorRow(ed.rangeColor, r.color, o.baseDef, (hex) => o.onRows(o.rows.map((x, j) => (j === i ? { ...x, color: hex || undefined } : x))));
      const del = mk('button', 'cbtn x', '×');
      del.type = 'button';
      del.title = ed.rangeRemove;
      del.addEventListener('click', () => o.onRows(o.rows.filter((_, j) => j !== i)));
      cr.querySelector('.cmain').append(del);
      line.append(left, cr);
      box.append(line);
    });
    const dup = o.rows.map((r) => r.lim).filter((a, i, arr) => arr.indexOf(a) !== i);
    if (dup.length) box.append(mk('div', 'cerr', ed.rangeDup.replace('{n}', [...new Set(dup)].join(', '))));
    const add = mk('button', 'cbtn wide', ed.rangeAdd);
    add.type = 'button';
    add.addEventListener('click', () => {
      const lims = o.rows.map((r) => r.lim);
      const next = lims.length ? Math.max(...lims) + (o.step ?? 10) : o.start ?? (o.dir === 'below' ? 20 : 0);
      o.onRows([...o.rows, { lim: next, color: o.newColor }]);
    });
    box.append(add);
    if (o.canReset) {
      const reset = mk('button', 'cbtn wide', o.resetLabel);
      reset.type = 'button';
      reset.addEventListener('click', o.onReset);
      box.append(reset);
    }
  }

  // Farben des gewählten Slots: je Zustand (feste Funktionen, Entitäten mit Zuständen) oder als Bereiche (Zahlenwerte)
  _renderColors(slot) {
    const ed = this._ed();
    const box = this._colorBox;
    // Slot „Batterie“: die Batteriefarben stehen hier wie die Farben der anderen Gruppen (dieselbe Einstellung wie bei den Thermostat-Batterien)
    if (slot.type === 'battery') {
      this._colorKey = null;
      box.hidden = false;
      this._batColorsInto(box, '_slotBatKey', true, 'slotbat', isThermo(this._config) && this._thermostats().length > 0 ? 'batSharedThermo' : null);
      return;
    }
    this._slotBatKey = null;
    const ent = this._hass.states[slot.entity];
    const custom = slot.type === 'custom' && !!ent;
    const power = slot.type === 'power';
    const numeric = power || (custom && this._numeric(ent));
    const incomplete = this._slotMissing(slot).length > 0;
    const mode = incomplete ? null : STATE_DEFS[slot.type] ? 'states' : numeric ? 'ranges' : custom ? 'states' : null;
    const states = incomplete ? [] : STATE_DEFS[slot.type] || (custom && !numeric ? this._statesFor(slot.entity) : []);
    const hidden = custom && !numeric && this._stdColorHidden(slot);
    const key = JSON.stringify([this._sel, mode, slot.type, slot.entity, slot.state_colors || null, slot.ranges || null, slot.color || null, states, hidden, resolveLang(this._hass), this._config.accent || null]);
    if (key === this._colorKey) return;
    this._colorKey = key;
    box.replaceChildren();
    if (!mode) return;

    const std = this._accentRgb();
    const mut = this._mutSlot;
    const resetAll = this._clear(['state_colors', 'ranges', 'color'], mut);
    const changed = !!(slot.state_colors || slot.ranges || slot.color);
    const body = this._detail(box, `slot:${this._sel}`, mode === 'ranges' ? ed.rangesTitle : ed.slotLabels.stateColors, changed);
    body.append(mk('div', 'hint', mode === 'ranges' ? ed.rangesInfo + (power ? ` ${ed.powerRangesHint}` : '') : custom ? ed.statesInfoCustom : ed.statesInfo));

    if (mode === 'states') {
      states.forEach((st) => body.append(this._colorRow(this._stateLabel(slot, st), rawStateColor(slot.state_colors, st), this._stateDefault(slot, st), this._putMap('state_colors', st, mut))));
      if (custom && !hidden) body.append(this._colorRow(ed.slotLabels.color, slot.color, std, this._put('color', mut)));
      if (custom) {
        const add = mk('div', 'addrow');
        const inp = mk('input', 'hex');
        inp.type = 'text';
        inp.placeholder = ed.slotLabels.state_extra;
        const btn = mk('button', 'cbtn', ed.stateAdd);
        btn.type = 'button';
        btn.addEventListener('click', () => {
          const name = inp.value.trim();
          if (!name) return;
          this._mutSlot((cur) => {
            cur.state_colors = { ...(cur.state_colors || {}), [name]: rgbToHex(this._accentRgb()) };
          });
        });
        add.append(inp, btn);
        body.append(add, mk('div', 'chint', ed.slotLabels.stateExtraHelp));
      }
      if (changed) this._button(body, ed.statesReset, resetAll);
    } else {
      this._rangesUI(body, {
        dir: 'above', rows: slotRanges(slot).map((r) => ({ lim: r.above, color: r.color })), baseLabel: ed.slotLabels.color, baseValue: slot.color, baseDef: std, newColor: HEX.warn,
        onBase: this._put('color', mut), onRows: this._rows('ranges', 'above', { mut }), canReset: changed, onReset: resetAll, resetLabel: ed.rangeReset,
      });
    }
  }


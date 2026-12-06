  _statusStateKeys(kind) {
    if (["window", "door", "motion", "smoke"].includes(kind)) {
      return ["on", "off"];
    }

    if (kind === "lock") {
      return [
        "locked",
        "unlocked",
        "locking",
        "unlocking",
        "jammed",
        "open",
        "opening",
      ];
    }

    if (kind === "ventilation") {
      return [
        "wait",
        "ventilate",
        "ok",
        "do_not_ventilate",
        "close",
      ];
    }

    return [];
  }

  _updateStatusItem(index, values) {
    const items = [...(this._config.status_items || [])];

    items[index] = {
      ...items[index],
      ...values,
    };

    this._config = {
      ...this._config,
      status_items: items,
    };

    this._emitConfig();
  }

  _updateStatusState(itemIndex, stateKey, values) {
    const items = [...(this._config.status_items || [])];
    const states = { ...(items[itemIndex].states || {}) };

    states[stateKey] = {
      ...states[stateKey],
      ...values,
    };

    items[itemIndex] = {
      ...items[itemIndex],
      states,
    };

    this._config = {
      ...this._config,
      status_items: items,
    };

    this._emitConfig();
  }

  _updateStatusRange(itemIndex, rangeIndex, values) {
    const items = [...(this._config.status_items || [])];
    const ranges = [...(items[itemIndex].ranges || [])];

    ranges[rangeIndex] = {
      ...ranges[rangeIndex],
      ...values,
    };

    items[itemIndex] = {
      ...items[itemIndex],
      ranges,
    };

    this._config = {
      ...this._config,
      status_items: items,
    };

    this._emitConfig();
  }

  _addStatusRange(itemIndex) {
    const items = [...(this._config.status_items || [])];

    items[itemIndex] = {
      ...items[itemIndex],
      ranges: [
        ...(items[itemIndex].ranges || []),
        { color: "" },
      ],
    };

    this._config = {
      ...this._config,
      status_items: items,
    };

    this._openSections.add("status_items");
    this._render();
    this._emitConfig();
  }

  _removeStatusRange(itemIndex, rangeIndex) {
    const items = [...(this._config.status_items || [])];
    const ranges = [...(items[itemIndex].ranges || [])];

    ranges.splice(rangeIndex, 1);

    items[itemIndex] = {
      ...items[itemIndex],
      ranges,
    };

    this._config = {
      ...this._config,
      status_items: items,
    };

    this._render();
    this._emitConfig();
  }

  _moveStatusRange(itemIndex, rangeIndex, direction) {
    const items = [...(this._config.status_items || [])];
    const ranges = [...(items[itemIndex].ranges || [])];
    const target = rangeIndex + direction;

    if (target < 0 || target >= ranges.length) return;

    [ranges[rangeIndex], ranges[target]] = [
      ranges[target],
      ranges[rangeIndex],
    ];

    items[itemIndex] = {
      ...items[itemIndex],
      ranges,
    };

    this._config = {
      ...this._config,
      status_items: items,
    };

    this._render();
    this._emitConfig();
  }

  _renderStatusRanges(item, index) {
    const box = document.createElement("fieldset");
    const legend = document.createElement("legend");
    legend.textContent = "Messwertfarben"; box.append(legend);
    const latest = () => this._config.status_items[index];
    const save = (rows, redraw = true) => {
      this._updateStatusItem(index, { ranges: rows });
      if (redraw) this._render();
    };
    const label = document.createElement("label");
    label.className = "room-color-theme";
    const enabled = document.createElement("input");
    enabled.type = "checkbox"; enabled.checked = item.colors_enabled !== false;
    label.append(enabled, document.createTextNode("Messwertfarben aktivieren")); box.append(label);
    const controls = document.createElement("fieldset");
    controls.className = "room-color-controls"; controls.disabled = !enabled.checked;
    enabled.addEventListener("change", () => {
      this._updateStatusItem(index, { colors_enabled: enabled.checked });
      controls.disabled = !enabled.checked;
    });
    box.append(controls);
    const note = document.createElement("p"); note.className = "empty";
    note.textContent = "Genau ein Grundbereich; jede numerische Untergrenze nur einmal. Höchste passende Untergrenze gilt inklusive. Leere Farbe = neutral.";
    controls.append(note);
    const rows = roomStatusRanges(item);
    if (!roomNewRanges(rows)) {
      const warning = document.createElement("p"); warning.className = "room-color-error";
      warning.textContent = "Bestehende Von/Bis-Regeln bleiben unverändert wirksam. Für das neue Schema bitte die Standardfarben wiederherstellen. Die alten Regeln werden nicht stillschweigend umgerechnet.";
      controls.append(warning);
    } else {
      const errors = document.createElement("p"); errors.className = "room-color-error";
      errors.setAttribute("role", "status"); errors.textContent = roomColorIssues(rows).join(" "); controls.append(errors);
      const entries = rows.map((row, i) => ({row, i})).sort((a, b) =>
        (a.row.above === null ? -Infinity : Number(a.row.above)) - (b.row.above === null ? -Infinity : Number(b.row.above))
      );
      for (const {row, i} of entries) {
        const line = document.createElement("div"); line.className = "room-color-rule";
        const label = document.createElement("label");
        label.textContent = row.above === null ? "Grundbereich" : "Ab Wert";
        const limit = document.createElement("input"); limit.type = "number"; limit.step = "any";
        limit.value = row.above ?? ""; limit.placeholder = "Alle";
        // Preserve the only base; a duplicate base can be corrected or removed.
        limit.disabled = row.above === null && rows.filter(r => r.above === null).length === 1;
        limit.addEventListener("input", () => limit.setCustomValidity(""));
        limit.addEventListener("change", () => {
          if (!limit.checkValidity() || limit.validity.badInput) { limit.reportValidity(); return; }
          const value = roomColorNumber(limit.value), next = roomStatusRanges(latest());
          if (value === null || next.some((r, j) => j !== i && r.above !== null && roomColorNumber(r.above) === value)) {
            limit.setCustomValidity("Gültige, noch nicht verwendete Untergrenze eingeben."); limit.reportValidity(); return;
          }
          next[i] = {...next[i], above: value}; save(next);
        });
        label.append(limit); line.append(label);
        line.append(this._colorField("Farbe", row.color ?? "", value => {
          const next = roomStatusRanges(latest()); next[i] = {...next[i], color: value}; save(next, false);
        }, {placeholder: "Leer = neutral"}));
        const remove = this._button("×", () => {
          const next = roomStatusRanges(latest()); next.splice(i, 1); save(next);
        }, row.above === null && rows.filter(r => r.above === null).length === 1);
        remove.title = "Farbbereich entfernen"; line.append(remove); controls.append(line);
      }
      if (!rows.some(r => r.above === null)) controls.append(this._button("Grundbereich hinzufügen", () => {
        save([{above: null, color: ""}, ...roomStatusRanges(latest())]);
      }));
      controls.append(this._button("Bereich hinzufügen", () => {
        const next = roomStatusRanges(latest());
        const used = new Set(next.filter(r => r.above !== null).map(r => roomColorNumber(r.above)));
        let above = 0; while (used.has(above)) above++;
        next.push({above, color: "#A5D6A7"}); save(next);
      }));
    }
    if (item.icon_color) {
      const note = document.createElement("p"); note.className = "empty";
      note.textContent = "Eine ältere feste Farbe überschreibt noch die Messwertregeln.";
      box.append(note, this._button("Feste Farbe entfernen", () => {
        this._updateStatusItem(index, {icon_color: ""}); this._render();
      }));
    }
    box.append(this._button("Standardfarben wiederherstellen", () => {
      this._updateStatusItem(index, {ranges: structuredClone(ROOM_STATUS_COLOR_DEFAULTS[item.kind]), icon_color: ""});
      this._render();
    }));
    return box;
  }

  _renderStatusItem(item, index) {
    const container = document.createElement("div");
    container.className = "item";

    const title = document.createElement("div");
    title.className = "item-title";
    title.textContent = `Eintrag ${index + 1}`;
    container.append(title);

    const kind = item.kind || "window";
    const stateKeys = this._statusStateKeys(kind);
    const isNumeric = ["temperature", "humidity"].includes(kind);

    const previousKind = kind;

    container.append(
      this._createForm(
        [
          ["entity", "Entity", { entity: {} }],
          ["name", "Anzeigename", { text: {} }],
          [
            "kind",
            "Statusart",
            {
              select: {
                mode: "dropdown",
                options: RAUM_STATUS_KINDS,
              },
            },
          ],
          [
            "icon",
            isNumeric
              ? "Icon (fest)"
              : "Icon (fest, optional)",
            { icon: {} },
          ],
          ...(!isNumeric ? [["icon_color", "Farbe (fest, optional)", { text: {} }]] : []),
        ],
        item,
        (values) => {
          this._updateStatusItem(index, values);

          if ((values.kind || "window") !== previousKind) {
            this._openSections.add("status_items");
            this._render();
          }
        }
      )
    );

    if (stateKeys.length) {
      const stateBox = document.createElement("fieldset");
      stateBox.className = "item";

      const stateLegend = document.createElement("legend");
      stateLegend.textContent = "Zustände";
      stateBox.append(stateLegend);

      const stateNote = document.createElement("p");
      stateNote.className = "empty";
      stateNote.textContent =
        "Leere Felder verwenden das automatische Standard-Icon " +
        "bzw. die Standardfarbe. Leere Farbe = neutral. Eine feste Farbe hat Vorrang vor Zustandsfarben.";
      stateBox.append(stateNote);

      stateKeys.forEach((stateKey) => {
        const stateData = item.states?.[stateKey] || {};

        const row = document.createElement("div");
        row.className = "item";

        const stateTitle = document.createElement("div");
        stateTitle.className = "item-title";
        stateTitle.textContent =
          ({
            window: { on: "Offen", off: "Geschlossen" },
            door: { on: "Offen", off: "Geschlossen" },
            motion: { on: "Bewegung / Anwesenheit erkannt", off: "Keine Bewegung / abwesend" },
            smoke: { on: "Rauchalarm", off: "Kein Rauchalarm" },
          }[kind]?.[stateKey]) || RAUM_STATUS_STATE_LABELS[stateKey] || stateKey;
        row.append(stateTitle);

        row.append(
          this._createForm(
            [
              ["label", "Text (optional)", { text: {} }],
              ...(kind !== "ventilation" ? [["icon", "Icon (optional)", { icon: {} }]] : []),
              ["color", "Farbe (optional)", { text: {} }],
            ],
            stateData,
            (values) => {
              this._updateStatusState(index, stateKey, values);
            }
          )
        );

        stateBox.append(row);
      });

      container.append(stateBox);
    }

    if (isNumeric) container.append(this._renderStatusRanges(item, index));

    const actions = document.createElement("div");
    actions.className = "actions";
    actions.append(
      this._button("Nach oben", () => this._moveItem("status_items", index, -1), index === 0),
      this._button("Nach unten", () => this._moveItem("status_items", index, 1), index === (this._config.status_items || []).length - 1),
      this._button("Entfernen", () => this._removeItem("status_items", index))
    );
    container.append(actions);

    return container;
  }


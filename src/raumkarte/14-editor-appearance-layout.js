  _layoutDraft() {
    const current = this._config.layout || {};
    const customSections = this._config.custom_sections || [];
    const customKeys = customSections.map((section) => section.key);

    const defaultOrder = [
      ...Object.keys(RAUM_LAYOUT_DEFAULTS),
      ...customKeys,
    ];

    const configuredOrder = Array.isArray(current.order)
      ? current.order
      : [];
    const configuredSections =
      current.sections &&
      typeof current.sections === "object" &&
      !Array.isArray(current.sections)
        ? current.sections
        : {};

    const requestedOrder = [
      ...new Set(
        configuredOrder.filter((key) => defaultOrder.includes(key))
      ),
    ];
    const order = [
      ...requestedOrder,
      ...defaultOrder.filter((key) => !requestedOrder.includes(key)),
    ];

    return {
      order,
      sections: Object.fromEntries(
        order.map((key) => {
          const section = RAUM_EDITOR_SECTIONS.find(
            (item) => item.key === key
          );
          const customSection = customSections.find(
            (item) => item.key === key
          );
          const settings = configuredSections[key] || {};

          return [
            key,
            {
              title: customSection
                ? customSection.title
                : section.title,
              columns:
                settings.columns ??
                (customSection
                  ? customSection.columns ?? 3
                  : RAUM_LAYOUT_DEFAULTS[key]),
              visible: settings.visible !== false,
            },
          ];
        })
      ),
    };
  }

  _renderAppearance() {
    const sectionKey = "appearance";
    const draft = structuredClone(this._config.appearance || {});
    const details = document.createElement("details");
    details.open = this._openSections.has(sectionKey);
    details.addEventListener("toggle", () => {
      if (!this.shadowRoot.contains(details)) return;
      if (details.open) this._openSections.add(sectionKey);
      else this._openSections.delete(sectionKey);
    });
    const summary = document.createElement("summary"); summary.textContent = "Darstellung";
    details.append(summary);
    const form = document.createElement("form"); form.className = "section-body room-appearance";
    form.addEventListener("submit", event => event.preventDefault());
    details.append(form);
    const note = document.createElement("p"); note.className = "empty";
    note.textContent = "Einstellungen gelten nur für diese Raumkarte. Leere Zahlen-/Farbfelder verwenden den bisherigen Standard. Änderungen mit Darstellung übernehmen speichern. Die Geräteanzeigen bleiben transparent und ohne eigenen Rahmen.";
    form.append(note);
    const body = document.createElement("div"); form.append(body);
    const get = path => path.split(".").reduce((value, key) => value?.[key], draft);
    const set = (path, value) => {
      const keys = path.split("."); let parent = draft;
      for (const key of keys.slice(0, -1)) parent = parent[key] ||= {};
      if (value === undefined) delete parent[keys.at(-1)];
      else parent[keys.at(-1)] = value;
    };
    const group = title => {
      const fieldset = document.createElement("fieldset");
      const legend = document.createElement("legend"); legend.textContent = title;
      fieldset.append(legend); body.append(fieldset); return fieldset;
    };
    const number = (parent, path, title, fallback, max = 100, description = "", disabled = false) => {
      const label = document.createElement("label"); label.className = "room-appearance-number";
      label.textContent = title;
      const input = document.createElement("input"); input.type = "number";
      input.min = "0"; input.max = String(max); input.step = "any";
      // Display defaults without writing them into the draft or configuration.
      input.value = get(path) ?? fallback;
      input.disabled = disabled;
      input.addEventListener("input", () => {
        if (input.validity.badInput) return;
        set(path, input.value === "" ? undefined : Number(input.value));
      });
      input.addEventListener("change", () => {
        if (input.value === "" && !input.validity.badInput) input.value = String(fallback);
      });
      label.append(input); parent.append(label);
      if (description) {
        const help = document.createElement("p"); help.className = "empty";
        help.textContent = description; parent.append(help);
      }
    };
    const color = (parent, path, title, fallback) => {
      parent.append(this._colorField(title, get(path) ?? "", value => {
        set(path, value || undefined);
      }, {placeholder: "Standard: " + fallback}));
    };
    const check = (parent, path, title) => {
      const label = document.createElement("label"); label.className = "room-color-theme";
      const input = document.createElement("input"); input.type = "checkbox";
      input.checked = get(path) ?? true;
      input.addEventListener("change", () => { set(path, input.checked); renderBody(); });
      label.append(input, document.createTextNode(title)); parent.append(label);
    };
    const select = (parent, path, title, fallback, choices, onChange) => {
      const label = document.createElement("label"); label.className = "room-appearance-number";
      label.textContent = title;
      const input = document.createElement("select");
      for (const [value, title] of choices) {
        const option = document.createElement("option"); option.value = value; option.textContent = title;
        input.append(option);
      }
      input.value = get(path) ?? fallback;
      input.addEventListener("change", () => {
        set(path, input.value);
        if (onChange) onChange(input.value);
        renderBody();
      });
      label.append(input); parent.append(label);
    };
    const renderBody = () => {
      body.replaceChildren();
      const spacing = group("Abstände");
      number(spacing, "padding", "Abstand zum Kartenrand (px)", 6, 100,
        "Platz zwischen dem äußeren Rahmen und dem Karteninhalt. Standard: 6 px. Größere Werte schaffen mehr Platz am Rand; 0 entfernt diesen zusätzlichen Randabstand.");
      number(spacing, "status_item_gap", "Abstand zwischen Statusanzeigen (px)", get("item_gap") ?? 8, 100,
        "Platz zwischen den Einträgen im Statusbereich, zum Beispiel Fenster, Temperatur und Luftfeuchte. Standard: 8 px. 0 entfernt den zusätzlichen Grid-Abstand, nicht die internen Abstände der Mushroom-Karten.");
      number(spacing, "device_item_gap", "Abstand zwischen Geräteanzeigen (px)", get("item_gap") ?? 10, 100,
        "Platz zwischen Einträgen innerhalb eines Gerätebereichs, zum Beispiel zwischen zwei Lampen. Gilt auch für eigene Bereiche. Standard: 10 px. Ändert nicht den Abstand zwischen ganzen Bereichen.");
      const autoLabel = document.createElement("label"); autoLabel.className = "room-color-theme";
      const automatic = document.createElement("input"); automatic.type = "checkbox";
      automatic.checked = get("section_spacing") === undefined;
      automatic.addEventListener("change", () => {
        set("section_spacing", automatic.checked ? undefined : 16);
        renderBody();
      });
      autoLabel.append(automatic, document.createTextNode("Bisherige Bereichsabstände beibehalten (Standard)"));
      spacing.append(autoLabel);
      const autoHelp = document.createElement("p"); autoHelp.className = "empty";
      autoHelp.textContent = "Eingeschaltet bleibt die bisherige Darstellung unverändert. Für einen eigenen Abstand zwischen ganzen Bereichen den Schalter ausschalten. Die darunter angezeigten 16 px sind der Startwert für eine eigene Einstellung, nicht die gemessene Gesamthöhe des bisherigen Abstands.";
      spacing.append(autoHelp);
      number(spacing, "section_spacing", "Eigener Abstand zwischen Inhaltsbereichen (px)", 16, 100,
        "Vertikaler Freiraum zwischen ganzen Bereichen, etwa zwischen Status und Beleuchtung. Startwert: 16 px; 0 entfernt den zusätzlichen Freiraum. Die Stärke einer sichtbaren Trennlinie kommt hinzu. Der Kopfbereich bleibt unverändert.", automatic.checked);
      spacing.append(this._button("Standardabstände wiederherstellen", () => {
        for (const key of ["padding", "section_spacing", "item_gap", "status_item_gap", "device_item_gap"]) set(key, undefined);
        renderBody();
      }));
      const dividers = group("Trennlinien"); check(dividers, "dividers.enabled", "Trennlinien anzeigen");
      const dividerControls = document.createElement("fieldset"); dividerControls.disabled = get("dividers.enabled") === false;
      dividers.append(dividerControls);
      number(dividerControls, "dividers.width", "Linienstärke (px)", 1, 10);
      color(dividerControls, "dividers.color", "Linienfarbe", "rgba(255,255,255,0.12)");
      const background = group("Hintergrund");
      select(background, "background.mode", "Hintergrund", "theme", [["theme", "Theme verwenden"], ["transparent", "Transparent"], ["custom", "Eigene Farbe"]], mode => {
        if (mode === "custom" && !get("background.color")) set("background.color", "#202124");
      });
      if (get("background.mode") === "custom") color(background, "background.color", "Hintergrundfarbe", "#202124");
      const border = group("Rahmen und Ecken"); check(border, "border.enabled", "Rahmen anzeigen");
      number(border, "border.radius", "Eckenradius (px)", 18);
      const borderControls = document.createElement("fieldset"); borderControls.disabled = get("border.enabled") === false;
      border.append(borderControls);
      number(borderControls, "border.width", "Rahmenstärke (px)", 1, 10);
      color(borderControls, "border.color", "Rahmenfarbe", "rgba(255, 255, 255, 0.20)");
      const shadow = group("Schatten");
      select(shadow, "shadow.mode", "Schattenstil", "default", [
        ["default", "Bisheriger Schatten"],
        ["none", "Kein Schatten"],
        ...Object.entries(ROOM_APPEARANCE_SHADOW_PRESETS).map(([key, preset]) => [key, preset.label]),
        ["custom", "Eigener CSS-Schatten"],
      ], mode => {
        if (mode === "custom" && !get("shadow.value")) set("shadow.value", ROOM_APPEARANCE_SHADOW);
      });
      const selectedShadow = get("shadow.mode") ?? "default";
      const preset = ROOM_APPEARANCE_SHADOW_PRESETS[selectedShadow];
      const shadowHelp = document.createElement("p"); shadowHelp.className = "empty";
      shadowHelp.textContent = "Wähle eine Vorlage oder definiere einen eigenen CSS-Schatten. Die Vorlagen ändern nur den Schatten, nicht Rahmen oder Hintergrund. Änderungen mit Darstellung übernehmen speichern.";
      shadow.append(shadowHelp);
      if (preset || selectedShadow === "default") {
        const cssValue = preset?.value ?? ROOM_APPEARANCE_SHADOW;
        const example = document.createElement("code");
        example.className = "room-shadow-example"; example.textContent = cssValue;
        shadow.append(example);
        shadow.append(this._button("Als eigenen Schatten bearbeiten", () => {
          set("shadow.value", cssValue); set("shadow.mode", "custom"); renderBody();
        }));
      }
      if (get("shadow.mode") === "custom") {
        const label = document.createElement("label"); label.className = "room-appearance-number";
        label.textContent = "CSS box-shadow (erweitert)";
        const input = document.createElement("input"); input.type = "text"; input.maxLength = 512;
        input.value = get("shadow.value") ?? "";
        input.addEventListener("input", () => set("shadow.value", input.value.trim() || undefined));
        label.append(input); shadow.append(label);
      }
    };
    renderBody();
    const error = document.createElement("p"); error.className = "room-color-error";
    error.setAttribute("role", "status"); form.append(error);
    const actions = document.createElement("div"); actions.className = "actions";
    actions.append(this._button("Darstellung übernehmen", () => {
      if (!form.reportValidity()) return;
      try { roomAppearance(draft); }
      catch (e) { error.textContent = e.message; return; }
      this._config = { ...this._config, appearance: structuredClone(draft) };
      this._openSections.add(sectionKey); this._emitConfig(); this._render();
    }), this._button("Darstellung auf Standard zurücksetzen", () => {
      const config = {...this._config}; delete config.appearance;
      this._config = config; this._openSections.add(sectionKey); this._emitConfig(); this._render();
    }));
    form.append(actions); return details;
  }

  _renderLayout() {
    const sectionKey = "layout";
    const draft = this._layoutDraft();

    const details = document.createElement("details");
    details.open = this._openSections.has(sectionKey);

    details.addEventListener("toggle", () => {
      if (!this.shadowRoot.contains(details)) return;

      if (details.open) {
        this._openSections.add(sectionKey);
      } else {
        this._openSections.delete(sectionKey);
      }
    });

    const summary = document.createElement("summary");
    summary.textContent = "Layout";
    details.append(summary);

    const form = document.createElement("form");
    form.className = "section-body";
    details.append(form);

    const note = document.createElement("p");
    note.className = "empty";
    note.textContent =
      "Leere Bereiche werden weiterhin nicht angezeigt. " +
      "Änderungen zuerst mit „Layout übernehmen“ speichern.";
    form.append(note);

    const orderList = document.createElement("div");
    form.append(orderList);

    const renderOrder = () => {
      orderList.replaceChildren();

      draft.order.forEach((key, index) => {
        const settings = draft.sections[key];
        const row = document.createElement("div");
        row.className = "layout-item";

        const title = document.createElement("div");
        title.className = "item-title";
        title.textContent = settings.title;
        row.append(title);

        const controls = document.createElement("div");
        controls.className = "layout-controls";

        const columnsLabel = document.createElement("label");
        columnsLabel.textContent = "Spalten";

        const columns = document.createElement("select");
        for (let value = 1; value <= 6; value++) {
          const option = document.createElement("option");
          option.value = String(value);
          option.textContent = String(value);
          option.selected = settings.columns === value;
          columns.append(option);
        }

        columns.addEventListener("change", () => {
          settings.columns = Number(columns.value);
        });

        columnsLabel.append(columns);

        const visibleLabel = document.createElement("label");
        visibleLabel.className = "layout-visible";

        const visible = document.createElement("input");
        visible.type = "checkbox";
        visible.checked = settings.visible;

        visible.addEventListener("change", () => {
          settings.visible = visible.checked;
        });

        visibleLabel.append(
          visible,
          document.createTextNode("Anzeigen")
        );

        controls.append(columnsLabel, visibleLabel);
        row.append(controls);

        const actions = document.createElement("div");
        actions.className = "actions";

        actions.append(
          this._button(
            "Nach oben",
            () => {
              const target = index - 1;
              if (target < 0) return;

              [draft.order[index], draft.order[target]] = [
                draft.order[target],
                draft.order[index],
              ];

              renderOrder();
            },
            index === 0
          ),
          this._button(
            "Nach unten",
            () => {
              const target = index + 1;
              if (target >= draft.order.length) return;

              [draft.order[index], draft.order[target]] = [
                draft.order[target],
                draft.order[index],
              ];

              renderOrder();
            },
            index === draft.order.length - 1
          )
        );

        row.append(actions);
        orderList.append(row);
      });
    };

    renderOrder();

    const actions = document.createElement("div");
    actions.className = "actions";

    actions.append(
      this._button("Layout übernehmen", () => {
        this._config = {
          ...this._config,
          layout: {
            order: [...draft.order],
            sections: Object.fromEntries(
              draft.order.map((key) => [
                key,
                {
                  columns: draft.sections[key].columns,
                  visible: draft.sections[key].visible,
                },
              ])
            ),
          },
        };

        this._openSections.add(sectionKey);
        this._render();
        this._emitConfig();
      }),

      this._button("Auf Standard zurücksetzen", () => {
        const config = { ...this._config };
        delete config.layout;

        this._config = config;
        this._openSections.add(sectionKey);
        this._render();
        this._emitConfig();
      })
    );

    form.append(actions);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
    });

    return details;
  }


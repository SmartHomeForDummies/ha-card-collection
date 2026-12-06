  _renderTitleColors() {
    const sectionKey = "title_color";

    const current = this._config.title_color;

    const draft =
      current === undefined
        ? {
            room_label: "",
            default: "#FFFFFF",
            rules: [
              {
                label: "Hauptbeleuchtung",
                color: "#FFD600",
              },
              {
                label: "Ambiente Beleuchtung",
                color: "#FF9800",
              },
            ],
          }
        : {
            room_label: current.room_label ?? "",
            default:
              current.default ?? "var(--primary-text-color)",
            rules: (current.rules ?? []).map((rule) => ({
              label: rule.label,
              color: rule.color,
            })),
          };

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
    summary.textContent = "Titelfarben";
    details.append(summary);

    const form = document.createElement("form");
    form.className = "section-body";
    details.append(form);

    const note = document.createElement("p");
    note.className = "empty";
    note.textContent =
      "Die erste passende Regel gewinnt. " +
      "Ein leeres Raumlabel verwendet den Raumnamen. " +
      "Änderungen hier zuerst mit „Farbregeln übernehmen“ speichern.";
    form.append(note);

    const field = (parent, title, value, onChange, options = {}) => {
      if (options.color) {
        const field = this._colorField(title, value, onChange, options);
        parent.append(field);
        return field.colorInput;
      }
      const label = document.createElement("label");
      label.className = "room-color-field";
      label.textContent = title;
      const input = document.createElement("input");
      input.type = "text"; input.value = value ?? "";
      input.addEventListener("change", () => onChange(input.value));
      label.append(input); parent.append(label);
      return input;
    };

    field(
      form,
      "Raumlabel — leer = Raumname",
      draft.room_label,
      (value) => {
        draft.room_label = value;
      }
    );

    field(
      form,
      "Standardfarbe",
      draft.default,
      (value) => {
        draft.default = value;
      },
      {
        required: true,
        color: true,
        theme: true,
      }
    );

    const ruleList = document.createElement("div");
    form.append(ruleList);

    const renderRules = () => {
      ruleList.replaceChildren();

      if (!draft.rules.length) {
        const empty = document.createElement("p");
        empty.className = "empty";
        empty.textContent =
          "Keine Regeln: Der Titel verwendet immer die Standardfarbe.";
        ruleList.append(empty);
      }

      draft.rules.forEach((rule, index) => {
        const row = document.createElement("div");
        row.className = "item";

        const title = document.createElement("div");
        title.className = "item-title";
        title.textContent = `Regel ${index + 1}`;
        row.append(title);

        field(
          row,
          "Beleuchtungslabel",
          rule.label,
          (value) => {
            rule.label = value;
          },
          { required: true }
        );

        field(
          row,
          "Farbe",
          rule.color,
          (value) => {
            rule.color = value;
          },
          { required: true, color: true }
        );

        const actions = document.createElement("div");
        actions.className = "actions";

        const move = (direction) => {
          const target = index + direction;
          if (target < 0 || target >= draft.rules.length) return;

          [draft.rules[index], draft.rules[target]] = [
            draft.rules[target],
            draft.rules[index],
          ];

          renderRules();
        };

        actions.append(
          this._button(
            "Nach oben",
            () => move(-1),
            index === 0
          ),
          this._button(
            "Nach unten",
            () => move(1),
            index === draft.rules.length - 1
          ),
          this._button("Entfernen", () => {
            draft.rules.splice(index, 1);
            renderRules();
          })
        );

        row.append(actions);
        ruleList.append(row);
      });
    };

    renderRules();

    const actions = document.createElement("div");
    actions.className = "actions";

    actions.append(
      this._button("+ Farbregel", () => {
        draft.rules.push({
          label: "",
          color: "#FFD600",
        });
        renderRules();
      }),

      this._button("Farbregeln übernehmen", () => {
        if (!form.reportValidity()) return;

        const roomLabel = draft.room_label.trim();

        const titleColor = {
          ...(roomLabel ? { room_label: roomLabel } : {}),
          default: draft.default.trim(),
          rules: draft.rules.map((rule) => ({
            label: rule.label.trim(),
            color: rule.color.trim(),
          })),
        };

        this._config = {
          ...this._config,
          title_color: titleColor,
        };

        this._openSections.add(sectionKey);
        this._render();
        this._emitConfig();
      }),

      this._button("Auf Standard zurücksetzen", () => {
        const config = { ...this._config };
        delete config.title_color;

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


  _validateTitleColor(value) {
    if (value === undefined) return;

    if (
      value === null ||
      typeof value !== "object" ||
      Array.isArray(value)
    ) {
      throw new Error("'title_color' muss ein Objekt sein.");
    }

    if (
      value.room_label !== undefined &&
      (typeof value.room_label !== "string" || !value.room_label.trim())
    ) {
      throw new Error(
        "'title_color.room_label' muss ein nicht leeres Label sein."
      );
    }

    const validColor = (color) => roomValidColor(color);

    if (value.default !== undefined && !validColor(value.default)) {
      throw new Error(
        "'title_color.default': Verwende eine Hex-Farbe, einen CSS-Farbnamen oder var(--primary-text-color)."
      );
    }

    if (value.rules !== undefined && !Array.isArray(value.rules)) {
      throw new Error("'title_color.rules' muss eine Liste sein.");
    }

    for (const [index, rule] of (value.rules || []).entries()) {
      if (!rule || typeof rule !== "object" || Array.isArray(rule)) {
        throw new Error(
          `Titelfarbregel ${index + 1} muss ein Objekt sein.`
        );
      }

      if (typeof rule.label !== "string" || !rule.label.trim()) {
        throw new Error(
          `Titelfarbregel ${index + 1}: Bitte ein Label angeben.`
        );
      }

      if (!validColor(rule.color)) {
        throw new Error(
          `Titelfarbregel ${index + 1}: Bitte eine gültige Farbe angeben.`
        );
      }
    }
  }

  _titleColorTemplate() {
    const c = this._config;

    const settings =
      c.title_color === undefined
        ? {
            room_label: c.raum,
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
            room_label: c.title_color.room_label ?? c.raum,
            default: c.title_color.default ?? "var(--primary-text-color)",
            rules: c.title_color.rules ?? [],
          };

    const rules = settings.rules.map((rule) => ({
      label: rule.label,
      color: rule.color.trim(),
    }));

    const roomLabel = JSON.stringify(settings.room_label);
    const defaultColor = JSON.stringify(settings.default.trim());
    const ruleData = JSON.stringify(rules);

    return `
      {% set room_lights = label_entities(${roomLabel})
        | select('match', '^light\\\\.')
        | select('is_state', 'on')
        | list %}

      {% set rules = ${ruleData} %}

      {% set ns = namespace(
        color=${defaultColor},
        matched=false
      ) %}

      {% for rule in rules %}
        {% if not ns.matched %}
          {% set matching = room_lights
            | select('in', label_entities(rule.label))
            | list %}

          {% if matching | count > 0 %}
            {% set ns.color = rule.color %}
            {% set ns.matched = true %}
          {% endif %}
        {% endif %}
      {% endfor %}

      --card-primary-color: {{ ns.color }};
    `;
  }

  _header() {
    const c = this._config;
    const person = JSON.stringify(c.anwesenheit || "");

    return {
      type: "custom:mushroom-template-card",
      primary: c.raum,

      secondary: `
        {% set e = ${person} %}
        {% if not e %}
          {{ '' }}
        {% elif is_state(e, 'home') %}
          Zuhause
        {% elif states(e) in ['unknown', 'unavailable'] %}
          Unbekannt
        {% else %}
          Abwesend
        {% endif %}
      `,

      icon: `
        {% set e = ${person} %}
        {% if not e %}
          {{ '' }}
        {% elif states(e) in ['unknown', 'unavailable'] %}
          mdi:account-question
        {% elif is_state(e, 'home') %}
          mdi:account-check
        {% else %}
          mdi:account-off
        {% endif %}
      `,

      icon_color: `
        {% set e = ${person} %}
        {{ 'green' if e and is_state(e, 'home') else 'grey' }}
      `,

      layout: "horizontal",
      fill_container: true,
      tap_action: { action: "none" },
      hold_action: { action: "none" },

      uix: {
        style: {
          ".": `
            ha-card {
              background: transparent;
              box-shadow: none;
              border: none;
              padding: 4px 12px 8px;
              margin: 0;

              --card-primary-font-size: 22px;
              --card-primary-font-weight: 400;
              --card-secondary-font-size: 13px;

              ${this._titleColorTemplate()}
            }

            .primary {
              position: absolute;
              left: 50%;
              top: 50%;
              transform: translate(-50%, -50%);
              width: max-content;
              max-width: 80%;
              text-align: center;
            }
          `,

          "mushroom-state-item$": `
            .container {
              display: flex !important;
              flex-direction: row-reverse !important;
              align-items: center !important;
              justify-content: center !important;
              width: max-content !important;
              max-width: 100%;
              margin-inline: auto !important;
              gap: 12px !important;
            }

            .container > * {
              flex: 0 0 auto !important;
              width: auto !important;
              margin: 0 !important;
            }
          `,

          "mushroom-state-info$": `
            .container {
              align-items: center !important;
              text-align: center !important;
            }
          `,
        },
      },
    };
  }


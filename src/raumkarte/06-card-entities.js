  _light(item) {
    return this._styled({
      type: "custom:mushroom-light-card",
      entity: item.entity,
      ...this._named(item),
      use_light_color: true,
      show_brightness_control: true,
      collapsible_controls: true,
      tap_action: { action: "toggle" },
      hold_action: { action: "more-info" },
    });
  }

  _scene(item) {
    return this._styled({
      type: "custom:mushroom-entity-card",
      entity: item.entity,
      ...this._named(item),
      layout: "horizontal",
      fill_container: true,
      primary_info: "name",
      secondary_info: "none",
      icon: "mdi:palette",
      icon_color: item.icon_color || "purple",

      tap_action: {
        action: "perform-action",
        perform_action: "scene.turn_on",
        target: {
          entity_id: item.entity,
        },
      },

      hold_action: { action: "more-info" },
    });
  }

  _switch(item) {
    return this._styled({
      type: "custom:mushroom-entity-card",
      entity: item.entity,
      ...this._named(item),
      ...(item.icon ? { icon: item.icon } : {}),
      layout: "horizontal",
      fill_container: true,
      primary_info: "name",
      secondary_info: "state",
      icon_color: "amber",
      tap_action: { action: "more-info" },
    });
  }

  _cover(item) {
    const entity = JSON.stringify(item.entity);

    return {
      type: "custom:mushroom-cover-card",
      entity: item.entity,
      ...this._named(item),

      layout: "horizontal",
      fill_container: true,
      show_buttons_control: true,
      show_position_control: true,

      tap_action: { action: "more-info" },
      hold_action: { action: "more-info" },

      uix: {
        style: {
          ".": `
            {% set e = ${entity} %}
            {% set s = states(e) %}
            {% set p = state_attr(e, 'current_position') | float(-1) %}

            {% if s in ['unknown', 'unavailable'] %}
              {% set rgb = '158, 158, 158' %}
            {% elif p == 100 %}
              {% set rgb = '255, 235, 59' %}
            {% elif p == 0 or s == 'closed' %}
              {% set rgb = '158, 158, 158' %}
            {% elif p > 0 or s in ['open', 'opening', 'closing'] %}
              {% set rgb = '255, 152, 0' %}
            {% else %}
              {% set rgb = '158, 158, 158' %}
            {% endif %}

            ha-card {
              --raum-rollladen-rgb: {{ rgb }};
              background: transparent;
              box-shadow: none;
              border: none;
              padding: 0 !important;
              margin: 0 !important;
              --card-primary-font-size: 14px;
              --card-secondary-font-size: 12px;
            }

            ha-state-icon {
              color: rgb(var(--raum-rollladen-rgb)) !important;
            }
          `,

          "mushroom-shape-icon$": `
            .shape {
              --shape-color:
                rgba(var(--raum-rollladen-rgb), 0.2) !important;
            }
          `,
        },
      },
    };
  }

  _climate(item) {
    return this._styled({
      type: "custom:mushroom-climate-card",
      entity: item.entity,
      ...this._named(item),
      show_temperature_control: true,
      collapsible_controls: true,
      tap_action: { action: "more-info" },
    });
  }

  _media(item) {
    return this._styled({
      type: "custom:mushroom-media-player-card",
      entity: item.entity,
      ...this._named(item),
      use_media_info: true,
      show_volume_level: true,
      collapsible_controls: true,
    });
  }

  _alarm(item) {
    const cards = [
      this._styled({
        type: "custom:mushroom-template-card",
        entity: item.entity,
        primary: item.name ?? "",

        secondary: `
          {% set h = state_attr(entity, 'hour') %}
          {% set m = state_attr(entity, 'minute') %}

          {% if states(entity) in ['unknown', 'unavailable', 'none']
                or h is none or m is none %}
            Nicht verfügbar
          {% else %}
            {{ '%02d:%02d' | format(h | int, m | int) }}
          {% endif %}
        `,

        icon: "mdi:alarm",

        icon_color: `
          {{ 'grey'
             if states(entity) in ['unknown', 'unavailable', 'none']
             else 'blue' }}
        `,

        layout: "horizontal",
        fill_container: true,
        tap_action: { action: "more-info" },
      }),
    ];

    if (item.lichtwecker) {
      cards.push(
        this._styled({
          type: "custom:mushroom-template-card",
          entity: item.lichtwecker,
          primary: item.lichtwecker_name || "Lichtwecker",

          secondary: `
            {% set s = states(entity) %}
            {% if s == 'on' %}
              Aktiv
            {% elif s == 'off' %}
              Deaktiviert
            {% else %}
              Nicht verfügbar
            {% endif %}
          `,

          icon: "mdi:weather-sunset-up",

          icon_color: `
            {{ 'amber' if is_state(entity, 'on') else 'grey' }}
          `,

          layout: "horizontal",
          fill_container: true,

          tap_action: {
            action: "perform-action",
            perform_action: "automation.toggle",
            target: {
              entity_id: item.lichtwecker,
            },
          },

          hold_action: { action: "more-info" },
        })
      );
    }

    return {
      type: "horizontal-stack",
      cards,
    };
  }


  _status(item) {
    const kind = item.kind || "";
    const kindJson = JSON.stringify(kind);

    const fixedIcon = item.icon || "";
    const fixedColor = item.icon_color || "";

    const stateConfig = item.states || {};
    // A configured state is supported; arbitrary other values must never
    // inherit an off/closed/OK presentation. Reserved missing values always fail.
    const knownStates = {
      window: ["on", "off"], door: ["on", "off"],
      motion: ["on", "off"], smoke: ["on", "off"],
      lock: ["locked", "unlocked", "locking", "unlocking", "jammed", "open", "opening"],
      ventilation: ["wait", "ventilate", "ok", "do_not_ventilate", "close"],
    }[kind] || [];
    const stateGuard = `
      {% set s = states(entity) %}
      {% set cfg = ${JSON.stringify(JSON.stringify(stateConfig))} | from_json %}
      {% set missing = s in ['unknown', 'unavailable', 'none', '', none] %}
      {% set numeric = ${["temperature", "humidity"].includes(kind) ? 'true' : 'false'} %}
      {% set supported = is_number(s) if numeric else
        (s in ${JSON.stringify(knownStates)} or s in cfg) %}
      {% set failed = missing or not supported %}
    `;
    const failureIcon = item.icon || {
      window: "mdi:window-closed-variant", door: "mdi:door-closed",
      motion: "mdi:motion-sensor", smoke: "mdi:smoke-detector",
      lock: "mdi:lock-question", ventilation: "mdi:weather-windy",
      temperature: "mdi:thermometer", humidity: "mdi:water-percent",
    }[kind] || "mdi:information-outline";
    const ranges = roomStatusRanges(item);

    const stateConfigJson = JSON.stringify(stateConfig);
    const rangesJson = JSON.stringify(JSON.stringify(ranges));
    const newRanges = roomNewRanges(ranges);
    const validRanges = newRanges && roomColorIssues(ranges).length === 0;
    const fixedIconJson = JSON.stringify(fixedIcon);
    const fixedColorJson = JSON.stringify(fixedColor);

    const defaultNumericColor =
      kind === "temperature" ? "deep-orange" : "blue";
    const defaultNumericColorJson = JSON.stringify(defaultNumericColor);

    return this._styled({
      type: "custom:mushroom-template-card",
      entity: item.entity,
      primary: item.name ?? "",

      secondary: `${stateGuard}
        {% if failed %}
          {% if s == 'unknown' %}Unbekannt
          {% elif missing %}Nicht verfügbar
          {% else %}Unerwarteter Zustand: {{ s }}{% endif %}
        {% else %}
        {% set k = ${kindJson} %}
        {% set s = states(entity) %}
        {% set cfg = ${stateConfigJson} %}

        {% if s == 'unknown' %}
          Unbekannt
        {% elif s in ['unavailable', 'none', None] %}
          Nicht verfügbar
        {% elif cfg.get(s, {}).get('label') %}
          {{ cfg[s].label }}
        {% elif k in ['window', 'door'] %}
          {{ 'Offen' if s == 'on' else 'Geschlossen' }}
        {% elif k == 'smoke' %}
          {{ 'Alarm!' if s == 'on' else 'OK' }}
        {% elif k in ['temperature', 'humidity'] %}
          {{ s }} {{ state_attr(entity, 'unit_of_measurement') or '' }}
        {% else %}
          {{ state_translated(entity) }}
        {% endif %}{% endif %}
      `,

      icon: `${stateGuard}
        {% if failed %}{{ ${JSON.stringify(failureIcon)} }}
        {% else %}
        {% set k = ${kindJson} %}
        {% set s = states(entity) %}
        {% set cfg = ${stateConfigJson} %}
        {% set fixed = ${fixedIconJson} %}

        {% if s in ['unknown', 'unavailable'] %}
          {{ fixed or {
            'window': 'mdi:window-closed-variant', 'door': 'mdi:door-closed',
            'motion': 'mdi:motion-sensor', 'smoke': 'mdi:smoke-detector',
            'lock': 'mdi:lock-question', 'temperature': 'mdi:thermometer',
            'humidity': 'mdi:water-percent', 'ventilation': 'mdi:weather-windy'
          }.get(k, 'mdi:information-outline') }}
        {% elif k == 'ventilation' %}
          {{ fixed or 'mdi:weather-windy' }}
        {% elif fixed %}
          {{ fixed }}
        {% elif cfg.get(s, {}).get('icon') %}
          {{ cfg[s].icon }}
        {% elif k == 'window' %}
          {{ 'mdi:window-open-variant' if s == 'on'
             else 'mdi:window-closed-variant' }}
        {% elif k == 'door' %}
          {{ 'mdi:door-open' if s == 'on' else 'mdi:door-closed' }}
        {% elif k == 'motion' %}
          {{ 'mdi:motion-sensor' if s == 'on'
             else 'mdi:motion-sensor-off' }}
        {% elif k == 'smoke' %}
          {{ 'mdi:smoke-detector-alert' if s == 'on'
             else 'mdi:smoke-detector' }}
        {% elif k == 'lock' %}
          {{ {
            'locked': 'mdi:lock',
            'unlocked': 'mdi:lock-open-variant',
            'locking': 'mdi:lock-clock',
            'unlocking': 'mdi:lock-clock',
            'jammed': 'mdi:lock-alert',
            'open': 'mdi:lock-open-variant',
            'opening': 'mdi:lock-clock'
          }.get(s, 'mdi:lock-question') }}
        {% elif k == 'ventilation' %}
          mdi:weather-windy
        {% elif k == 'temperature' %}
          mdi:thermometer
        {% elif k == 'humidity' %}
          mdi:water-percent
        {% else %}
          mdi:information-outline
        {% endif %}{% endif %}
      `,

      icon_color: `${stateGuard}
        {% if failed %}grey
        {% else %}
        {% set k = ${kindJson} %}
        {% set s = states(entity) %}
        {% set cfg = ${stateConfigJson} %}
        {% set ranges = ${rangesJson} | from_json %}
        {% set fixed = ${fixedColorJson} %}

        {% if s in ['unknown', 'unavailable', 'none', None] %}
          grey
        {% elif k in ['temperature', 'humidity'] and not is_number(s) %}
          grey
        {% elif k in ['temperature', 'humidity'] and ${item.colors_enabled === false ? 'true' : 'false'} %}
          {{ '' }}
        {% elif fixed %}
          {{ fixed }}
        {% elif 'color' in cfg.get(s, {}) %}
          {{ cfg[s].color }}
        {% elif k in ['temperature', 'humidity'] %}
          {% if ${newRanges ? 'true' : 'false'} %}
            {% if ${validRanges ? 'true' : 'false'} %}
              {% set value = s | float %}
              {% set ns = namespace(color='', limit=none) %}
              {% for r in ranges %}
                {% if r.above is none %}
                  {% if ns.limit is none %}{% set ns.color = r.color | default('') %}{% endif %}
                {% elif value >= r.above and (ns.limit is none or r.above > ns.limit) %}
                  {% set ns.limit = r.above %}
                  {% set ns.color = r.color | default('') %}
                {% endif %}
              {% endfor %}
              {{ ns.color }}
            {% else %}{{ '' }}{% endif %}
          {% else %}
            {# Compatibility with existing below/from/to YAML rules. #}
            {% set value = s | float %}
            {% set ns = namespace(color=${defaultNumericColorJson}, matched=false) %}
            {% for r in ranges %}
              {% if not ns.matched %}
                {% set below_ok = r.below is defined and r.below is number and value < r.below %}
                {% set range_ok = r.from is defined and r.from is number and r.to is defined and r.to is number and value >= r.from and value < r.to %}
                {% set from_ok = r.from is defined and r.from is number and r.to is not defined and value >= r.from %}
                {% if below_ok or range_ok or from_ok %}
                  {% set ns.color = r.color | default('') %}
                  {% set ns.matched = true %}
                {% endif %}
              {% endif %}
            {% endfor %}
            {{ ns.color }}
          {% endif %}
        {% elif k in ['window', 'door', 'smoke', 'motion'] %}
          {{ 'red' if s == 'on' else 'green' }}
        {% elif k == 'lock' %}
          {{ {
            'locked': 'green',
            'unlocked': 'red',
            'locking': 'orange',
            'unlocking': 'orange',
            'jammed': 'red',
            'open': 'red',
            'opening': 'orange'
          }.get(s, 'grey') }}
        {% elif k == 'ventilation' %}
          {{ {
            'wait': 'yellow',
            'ventilate': 'blue',
            'ok': 'green',
            'do_not_ventilate': 'red',
            'close': 'orange'
          }.get(s, 'grey') }}
        {% else %}
          grey
        {% endif %}{% endif %}
      `,

      badge_icon: `${stateGuard}
        {% if failed %}mdi:exclamation-thick{% endif %}
      `,

      badge_color: "red",

      layout: "horizontal",
      fill_container: true,
      tap_action: { action: "more-info" },
    });
  }


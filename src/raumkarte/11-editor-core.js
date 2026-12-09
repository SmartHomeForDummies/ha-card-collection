class RaumKarteEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._forms = [];
    this._openSections = new Set();
    this._fieldId = 0;
  }

  setConfig(config) {
    const unchanged =
      JSON.stringify(this._config) === JSON.stringify(config);

    this._config = {
      ...config,
      type: "custom:raum-karte",
    };

    if (!unchanged || !this._rendered) {
      this._render();
    }
  }

  set hass(hass) {
    this._hass = hass;

    for (const form of this._forms) {
      form.hass = hass;
    }
  }

  _emitConfig() {
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: true,
        composed: true,
      })
    );
  }

  _commit(patch, { open, render = false } = {}) {
    const config = { ...this._config, ...patch };

    for (const key of Object.keys(patch)) {
      if (patch[key] === undefined) delete config[key];
    }

    this._config = config;

    if (open) this._openSections.add(open);
    if (render) this._render();

    this._emitConfig();
  }

  _schema(fields) {
    return fields.map(([name, label, selector]) => ({
      name,
      label,
      selector,
    }));
  }

  _roomEntities() {
    const hass = this._hass;
    const room = this._config?.room;

    if (!hass || !room) return new Set();

    const entities = hass.entities || {};
    const devices = hass.devices || {};
    const result = new Set();

    Object.entries(entities).forEach(([entityId, entity]) => {
      const areaId =
        entity?.area_id ||
        (entity?.device_id ? devices[entity.device_id]?.area_id : null);

      if (areaId === room) result.add(entityId);
    });

    return result;
  }

  _sectionDomains(key) {
    return RAUM_SECTION_DOMAINS[key] || [];
  }

  _entitySelector(key) {
    const hass = this._hass;
    const room = this._config?.room;
    const roomFilter = this._config?.room_filter !== false;
    const domains = this._sectionDomains(key);
    const selector = domains.length === 1 ? { domain: domains[0] } : {};

    if (!hass || !room || !roomFilter || !domains.length) {
      return { entity: selector };
    }

    const roomEntities = this._roomEntities();
    const entityIds = Object.keys(hass.entities || {})
      .filter((entityId) => {
        const domain = entityId.split(".")[0];

        return (
          domains.includes(domain) &&
          roomEntities.has(entityId) &&
          !!hass.states?.[entityId]
        );
      })
      .sort();

    return {
      entity: {
        ...selector,
        include_entities: entityIds.length ? entityIds : ["none.none"],
      },
    };
  }

  _createForm(fields, data, onChange) {
    const colorFields = fields.filter(([name]) => name.includes("color"));
    if (colorFields.length) {
      const host = document.createElement("div");
      let values = { ...data };
      const otherFields = fields.filter(([name]) => !name.includes("color"));
      if (otherFields.length) host.append(this._createForm(otherFields, data, (next) => {
        values = { ...values, ...next };
        onChange(values);
      }));
      for (const [name, label] of colorFields) {
        host.append(this._colorField(label, data[name], (value) => {
          values = { ...values, [name]: value };
          onChange(values);
        }));
      }
      return host;
    }
    const form = document.createElement("ha-form");

    form.hass = this._hass;
    form.schema = this._schema(fields);

    form.data = Object.fromEntries(
      Object.entries(data).map(([key, value]) => [
        key,
        value === null ? "" : value,
      ])
    );

    form.computeLabel = (schema) => schema.label || schema.name;

    form.addEventListener("value-changed", (event) => {
      event.stopPropagation();

      const values = event.detail.value;
      form.data = values;

      onChange(values);
    });

    this._forms.push(form);
    return form;
  }

  _colorField(title, value, onChange, options = {}) {
    const container = document.createElement("div");
    container.className = "room-color-field";
    const label = document.createElement("label");
    label.textContent = title;
    const row = document.createElement("div");
    row.className = "room-color-row";
    const picker = document.createElement("input");
    picker.type = "color";
    picker.setAttribute("aria-label", title + " auswählen");
    const text = document.createElement("input");
    text.type = "text";
    text.value = value ?? "";
    text.placeholder = options.placeholder || "Leer = neutral / automatisch";
    text.id = "room-color-" + (++this._fieldId);
    label.htmlFor = text.id;
    const sync = () => {
      let color = text.value.trim();
      const variable = color.match(/^var\((--[a-zA-Z0-9_-]+)\)$/);
      if (variable) color = getComputedStyle(this).getPropertyValue(variable[1]).trim();
      const context = document.createElement("canvas").getContext("2d");
      picker.value = "#808080";
      if (context && color && CSS.supports("color", color)) {
        context.fillStyle = color;
        if (/^#[0-9a-f]{6}$/i.test(context.fillStyle)) picker.value = context.fillStyle;
      }
    };
    const apply = () => {
      const color = text.value.trim();
      text.setCustomValidity(roomValidColor(color) ? "" : "Gültige CSS-Farbe eingeben.");
      if (!text.checkValidity()) { text.reportValidity(); return; }
      sync(); onChange(color);
    };
    picker.addEventListener("change", () => {
      text.value = picker.value; text.setCustomValidity(""); apply();
    });
    text.addEventListener("input", () => text.setCustomValidity(""));
    text.addEventListener("change", apply);
    row.append(picker, text);
    container.append(label);
    if (options.theme) {
      const themeLabel = document.createElement("label");
      themeLabel.className = "room-color-theme";
      const check = document.createElement("input");
      check.type = "checkbox";
      check.checked = text.value.trim() === "var(--primary-text-color)";
      let saved = check.checked ? "#FFFFFF" : text.value;
      const visibility = () => { row.hidden = check.checked; text.disabled = check.checked; picker.disabled = check.checked; };
      check.addEventListener("change", () => {
        if (check.checked) { saved = text.value; text.value = "var(--primary-text-color)"; }
        else text.value = saved || "#FFFFFF";
        visibility(); apply();
      });
      themeLabel.append(check, document.createTextNode("Textfarbe des Themes verwenden"));
      container.append(themeLabel); visibility();
    }
    container.append(row);
    sync();
    container.colorInput = text;
    return container;
  }

  _fieldsFor(section) {
    if (section.fields) {
      return section.fields;
    }

    return [
      [
        "entity",
        "Entity",
        { entity: { domain: section.domain } },
      ],
      ["name", "Anzeigename", { text: {} }],
      ...(section.extraFields || []),
    ];
  }

  _button(label, onClick, disabled = false) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.disabled = disabled;
    button.addEventListener("click", onClick);
    return button;
  }

  _updateItem(key, index, values) {
    const items = [...(this._config[key] || [])];

    items[index] = {
      ...items[index],
      ...values,
    };

    this._commit({ [key]: items });
  }

  _addItem(section) {
    const items = [...(this._config[section.key] || [])];

    items.push(
      section.key === "status_items"
        ? { entity: "", name: "", kind: "window" }
        : { entity: "", name: "" }
    );

    this._commit(
      { [section.key]: items },
      { open: section.key, render: true }
    );
  }

  _removeItem(key, index) {
    const items = [...(this._config[key] || [])];
    items.splice(index, 1);

    this._commit({ [key]: items }, { render: true });
  }

  _moveItem(key, index, direction) {
    const items = [...(this._config[key] || [])];
    const target = index + direction;

    if (target < 0 || target >= items.length) return;

    [items[index], items[target]] = [items[target], items[index]];

    this._commit({ [key]: items }, { render: true });
  }

  _detailsSection(key, title) {
    const details = document.createElement("details");
    details.open = this._openSections.has(key);

    details.addEventListener("toggle", () => {
      if (!this.shadowRoot.contains(details)) return;

      if (details.open) {
        this._openSections.add(key);
      } else {
        this._openSections.delete(key);
      }
    });

    const summary = document.createElement("summary");
    summary.textContent = title;
    details.append(summary);

    return details;
  }

}

if (!customElements.get("raum-karte-editor")) {
  customElements.define("raum-karte-editor", RaumKarteEditor);
}

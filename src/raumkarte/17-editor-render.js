    _render() {
    if (!this._config) return;

    this._forms = [];
    this._rendered = true;

    const style = document.createElement("style");
    style.textContent = `
      .room-shadow-example { display: block; white-space: normal; overflow-wrap: anywhere; margin: 8px 0; font-size: 12px; }
      .room-appearance fieldset { min-width: 0; border: 1px solid var(--divider-color); border-radius: 8px; margin: 12px 0; }
      .room-appearance fieldset:disabled { opacity: .5; }
      .room-appearance-number { display: flex; flex-direction: column; gap: 6px; margin: 12px 0; }
      .room-appearance-number input, .room-appearance-number select {
        box-sizing: border-box; width: 100%; min-width: 0; padding: 10px; font: inherit;
        border: 1px solid var(--divider-color); border-radius: 8px;
        background: var(--secondary-background-color); color: var(--primary-text-color);
      }

      .room-color-field {display:flex;flex-direction:column;gap:6px;margin:12px 0;min-width:0;}
      .room-color-row {display:grid;grid-template-columns:44px minmax(0,1fr);gap:8px;align-items:center;}
      .room-color-row input[type="color"] {width:44px;height:38px;padding:0;border:0;background:none;cursor:pointer;}
      .room-color-row input[type="text"], .room-color-rule input[type="number"], .room-color-field > input {
        box-sizing:border-box;width:100%;min-width:0;padding:10px;border:1px solid var(--divider-color);
        border-radius:8px;background:var(--secondary-background-color);color:var(--primary-text-color);font:inherit;
      }
      .room-color-row[hidden] {display:none;}
      .room-color-rule {display:grid;grid-template-columns:minmax(85px,1fr) minmax(120px,2fr) auto;gap:8px;align-items:center;}
      .room-color-rule > label {display:flex;flex-direction:column;gap:6px;}
      .room-color-controls {min-width:0;border:0;padding:0;margin:12px 0;}
      .room-color-controls:disabled {opacity:.45;}
      .room-color-error {color:var(--error-color,#db4437);font-size:13px;}
      .room-color-theme {display:flex;align-items:center;gap:8px;margin:10px 0;}
      @media(max-width:400px) { .room-color-rule {grid-template-columns:minmax(65px,1fr) minmax(90px,2fr) auto;gap:4px;} }

      :host {
        display: block;
        color: var(--primary-text-color);
      }

      .intro {
        margin: 0 0 16px;
        color: var(--secondary-text-color);
        line-height: 1.5;
      }

      .general {
        margin-bottom: 20px;
      }

      details {
        margin: 12px 0;
        border: 1px solid var(--divider-color);
        border-radius: 12px;
        overflow: hidden;
      }

      summary {
        padding: 14px;
        cursor: pointer;
        font-weight: 500;
      }

      .section-body {
        padding: 0 12px 12px;
      }

      .item {
        border-top: 1px solid var(--divider-color);
        padding: 12px 0;
      }

      .item-title {
        margin-bottom: 10px;
        font-weight: 500;
      }

      .actions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-top: 10px;
      }

      button {
        padding: 8px 12px;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
        font: inherit;
        cursor: pointer;
      }

      button:hover {
        border-color: var(--primary-color);
      }

      button:disabled {
        opacity: 0.4;
        cursor: default;
      }

      .layout-item {
        border-top: 1px solid var(--divider-color);
        padding: 12px 0;
      }

      .layout-controls {
        display: flex;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
        margin-bottom: 8px;
      }

      .layout-controls label {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        color: var(--secondary-text-color);
      }

      .layout-controls select {
        padding: 6px 8px;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
        font: inherit;
      }

      .layout-visible {
        color: var(--primary-text-color) !important;
        cursor: pointer;
      }

      .layout-visible input {
        width: 18px;
        height: 18px;
        margin: 0;
        accent-color: var(--primary-color);
        cursor: pointer;
      }

      .title-color-field {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 12px 0;
      }

      .title-color-field > label {
        font-size: 14px;
        color: var(--secondary-text-color);
      }

      .title-color-controls {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .title-color-controls input[type="text"] {
        box-sizing: border-box;
        flex: 1;
        min-width: 0;
        width: 100%;
        padding: 12px;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
        font: inherit;
      }

      .title-color-picker {
        box-sizing: border-box;
        flex: 0 0 52px;
        width: 52px;
        height: 44px;
        padding: 4px;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        background: var(--secondary-background-color);
        cursor: pointer;
      }

      .title-color-controls input:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 1px;
      }

      .empty {
        margin: 0 0 12px;
        color: var(--secondary-text-color);
      }

      .title-color-theme {
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        color: var(--primary-text-color);
        font-size: 14px;
        line-height: 1.5;
      }

      .title-color-theme input[type="checkbox"] {
        width: 18px;
        height: 18px;
        margin: 0;
        accent-color: var(--primary-color);
        cursor: pointer;
      }

      .title-color-controls[hidden] {
        display: none;
      }
    `;

    const container = document.createElement("div");

    const intro = document.createElement("p");
    intro.className = "intro";
    intro.textContent =
      "Konfiguriere Raum, Layout und Bereiche. Leere Bereiche werden nicht angezeigt.";
    container.append(intro);

    const general = document.createElement("div");
    general.className = "general";

    general.append(
      this._createForm(
        [
          ["raum", "Raumname", { text: {} }],
          ["room", "Raum in Home Assistant", { area: {} }],
          ["room_filter", "Nur Raum-Entities", { boolean: {} }],
          [
            "anwesenheit",
            "Anwesenheit (optional)",
            { entity: { domain: "person" } },
          ],
        ],
        {
          raum: this._config.raum || "",
          room: this._config.room || "",
          room_filter: this._config.room_filter !== false,
          anwesenheit: this._config.anwesenheit || "",
        },
        (values) => {
          this._commit(values);
        }
      )
    );

    container.append(general);
    container.append(this._renderLayout());
    container.append(this._renderAppearance());
    container.append(this._renderTitleColors());
    container.append(this._renderCustomSections());

    for (const section of RAUM_EDITOR_SECTIONS) {
      const items = this._config[section.key] || [];

      const details = this._detailsSection(section.key, `${section.title} (${items.length})`);

      const body = document.createElement("div");
      body.className = "section-body";

      if (!items.length) {
        const empty = document.createElement("p");
        empty.className = "empty";
        empty.textContent = "Noch keine Einträge.";
        body.append(empty);
      }

      items.forEach((item, index) => {
        if (section.key === "status_items") {
          body.append(this._renderStatusItem(item, index));
          return;
        }

        const row = document.createElement("div");
        row.className = "item";

        const title = document.createElement("div");
        title.className = "item-title";
        title.textContent = `Eintrag ${index + 1}`;
        row.append(title);

        row.append(
          this._createForm(
            this._fieldsFor(section),
            item,
            (values) => {
              this._updateItem(section.key, index, values);
            }
          )
        );

        const actions = document.createElement("div");
        actions.className = "actions";

        actions.append(
          this._button(
            "Nach links",
            () => this._moveItem(section.key, index, -1),
            index === 0
          ),
          this._button(
            "Nach rechts",
            () => this._moveItem(section.key, index, 1),
            index === items.length - 1
          ),
          this._button(
            "Entfernen",
            () => this._removeItem(section.key, index)
          )
        );

        row.append(actions);
        body.append(row);
      });

      body.append(
        this._button(
          "+ Eintrag hinzufügen",
          () => this._addItem(section)
        )
      );

      details.append(body);
      container.append(details);
    }

    this.shadowRoot.replaceChildren(style, container);
  }

  _fieldsFor(section) {
    if (section.key === "szenen") {
      return [
        ["entity", "Szene", this._entitySelector("szenen")],
        ["name", "Anzeigename", { text: {} }],
        ["icon_color", "Icon-Farbe, z. B. orange", { text: {} }],
      ];
    }

    if (section.fields) {
      return section.fields;
    }

    return [
      [
        "entity",
        "Entity",
        this._entitySelector(section.key),
      ],
      ["name", "Anzeigename", { text: {} }],
      ...(section.extraFields || []),
    ];
  }
}

if (!customElements.get("raum-karte-editor")) {
  customElements.define("raum-karte-editor", class extends RaumKarteEditor {});
}

if (!customElements.get("shfd-room-card-editor")) {
  customElements.define("shfd-room-card-editor", RaumKarteEditor);
}

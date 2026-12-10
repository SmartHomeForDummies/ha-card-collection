  _sectionCards(key) {
    const c = this._config;

    const customSection = (this._customSections || []).find(
      (section) => section.key === key
    );

    if (customSection) {
      return (customSection.items || [])
        .filter(
          (item) =>
            typeof item.entity === "string" && item.entity.trim().length > 0
        )
        .map((item) => this._customItem(item));
    }

    const items = (c[key] || []).filter(
      (item) =>
        typeof item.entity === "string" && item.entity.trim().length > 0
    );

    switch (key) {
      case "status_items":
        return items.map((item) => this._status(item));

      case "wecker":
        return items.map((item) => this._alarm(item));

      case "szenen":
        return items.map((item) => this._scene(item));

      case "lampen":
        return items.map((item) => this._light(item));

      case "schalter":
        return items.map((item) => this._switch(item));

      case "rolllaeden":
        return items.map((item) => this._cover(item));

      case "thermostate":
        return items.map((item) => this._climate(item));

      case "mediaplayer":
        return items.map((item) => this._media(item));

      default:
        return [];
    }
  }

  _createCardConfig() {
    const appearance = this._appearance || roomAppearance();
    const layout = this._layout || {
      order: ROOM_LISTS,
      sections: {},
    };

    const visibleSections = layout.order
      .filter((key) => layout.sections[key]?.visible !== false)
      .map((key) => ({
        key,
        cards: this._sectionCards(key),
      }))
      .filter((section) => section.cards.length > 0);

    const cards = visibleSections.map((section, index) => {
      const settings = layout.sections[section.key] || {};
      const isLast = index === visibleSections.length - 1;
      const sectionGap = section.key === "status_items"
        ? appearance.statusItemGap ?? appearance.itemGap ?? 8
        : appearance.deviceItemGap ?? appearance.itemGap ?? 10;

      return this._section(
        section.cards,
        settings.columns,
        sectionGap,
        !isLast
      );
    });

    return {
      type: "custom:mod-card",

      uix: {
        style: `
          ha-card {
            background: ${appearance.background};
            border-radius: ${appearance.radius}px;
            border: ${appearance.borderEnabled && appearance.borderWidth > 0
              ? `${appearance.borderWidth}px solid ${appearance.borderColor}` : "none"};
            box-shadow: ${appearance.shadow};
            overflow: hidden;
            padding: ${appearance.padding}px;
          }
        `,
      },

      card: {
        type: "vertical-stack",
        // Only the content sections use the explicit inter-section spacing.
        // The header keeps its existing padding and separation.
        cards: [this._header(), ...(appearance.sectionSpacing === null || !cards.length ? cards : [{
          type: "vertical-stack",
          uix: { style: `
            :host { --vertical-stack-card-gap: 0px; }
            #root { gap: 0 !important; }
            #root > * { margin-top: 0 !important; margin-bottom: 0 !important; }
          ` },
          cards,
        }])],
      },
    };
  }

  async _buildCard() {
    const generation = ++this._generation;

    try {
      const cardConfig = this._createCardConfig();
      const helpers = await window.loadCardHelpers();

      if (generation !== this._generation) return;

      const card = helpers.createCardElement(cardConfig);

      if (this._hass) {
        card.hass = this._hass;
      }

      const style = document.createElement("style");
      style.textContent = `
        :host {
          display: block;
          min-width: 0;
        }
      `;

      this._card = card;
      this.shadowRoot.replaceChildren(style, card);
    } catch (error) {
      if (generation !== this._generation) return;

      this._card = null;

      const message = document.createElement("ha-card");
      message.style.padding = "16px";
      message.textContent =
        `Raumkarte konnte nicht geladen werden: ${error.message}`;

      this.shadowRoot.replaceChildren(message);
      console.error("Raumkarte:", error);
    }
  }
}

if (!customElements.get("shfd-room-card")) {
  customElements.define("shfd-room-card", RaumKarte);
}

/* Alias: bestehende Dashboards mit "custom:raum-karte" laufen weiter. */
if (!customElements.get("raum-karte")) {
  customElements.define("raum-karte", class extends RaumKarte {});
}


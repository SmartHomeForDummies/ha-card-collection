  set hass(hass) {
    this._hass = hass;

    if (this._card) {
      this._card.hass = hass;
    }
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return this._card?.getCardSize?.() ?? 6;
  }

  _styled(card) {
    return {
      ...card,
      uix: {
        style: ROOM_ITEM_STYLE,
      },
    };
  }

  _named(item) {
    return Object.prototype.hasOwnProperty.call(item, "name")
      ? { name: item.name ?? "" }
      : {};
  }

  _section(items, columns = 3, gap = 10, divider = true) {
    if (!items.length) return null;
    const a = this._appearance || roomAppearance();
    const paddingBottom = a.sectionSpacing === null ? 8 : divider ? a.sectionSpacing / 2 : 0;
    const marginBottom = a.sectionSpacing === null ? 8 : divider ? a.sectionSpacing / 2 : 0;
    return {
      type: "custom:mod-card",
      uix: {
        // The inner grid has no ha-card. Set its inherited gap on this
        // UIX-styled wrapper instead of relying on styles attached to the grid.
        style: `
          :host, hui-grid-card {
            --grid-card-gap: ${gap}px !important;
          }
          ha-card {
            --grid-card-gap: ${gap}px !important;
            background: transparent;
            box-shadow: none;
            border: none;
            ${divider && a.dividerEnabled && a.dividerWidth > 0
              ? `border-bottom: ${a.dividerWidth}px solid ${a.dividerColor};`
              : ""}
            border-radius: 0;
            padding-bottom: ${paddingBottom}px;
            margin-bottom: ${marginBottom}px;
          }
        `,
      },
      card: {
        type: "grid",
        columns,
        square: false,
        cards: items,
      },
    };
  }

  _customItem(item) {
    const card = {
      type: "custom:mushroom-entity-card",
      entity: item.entity,
      layout: "horizontal",
      fill_container: true,
      primary_info: "name",
      secondary_info: "state",
      tap_action: { action: "more-info" },
    };

    if (item.name) card.name = item.name;
    if (item.icon) card.icon = item.icon;
    if (item.icon_color) card.icon_color = item.icon_color;

    return this._styled(card);
  }


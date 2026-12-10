const ROOM_ITEM_STYLE = `
  ha-card {
    background: transparent;
    box-shadow: none;
    border: none;
    padding: 0 !important;
    margin: 0 !important;
    --card-primary-font-size: 14px;
    --card-secondary-font-size: 12px;
  }
`;

class RaumKarte extends HTMLElement {
  constructor() {
    super();

    this.attachShadow({ mode: "open" });

    this._generation = 0;
    this._card = null;
    this._hass = null;
    this._customSections = [];
  }

  static getConfigElement() {
    return document.createElement("shfd-room-card-editor");
  }

  static getStubConfig() {
    return {
      type: "custom:shfd-room-card",
      raum: "Neuer Raum",
      anwesenheit: "",
      status_items: [],
      wecker: [],
      szenen: [],
      lampen: [],
      schalter: [],
      rolllaeden: [],
      thermostate: [],
      mediaplayer: [],
      custom_sections: [],
    };
  }

  setConfig(config) {
    const isObject = (value) =>
      value !== null &&
      typeof value === "object" &&
      !Array.isArray(value);

    if (!isObject(config)) {
      throw new Error("Die Kartenkonfiguration muss ein Objekt sein.");
    }

    if (typeof config.raum !== "string" || !config.raum.trim()) {
      throw new Error("Bitte einen Raumnamen unter 'raum' angeben.");
    }

    for (const key of ROOM_LISTS) {
      if (config[key] !== undefined && !Array.isArray(config[key])) {
        throw new Error(`'${key}' muss eine Liste sein.`);
      }

      for (const item of config[key] || []) {
        if (!isObject(item)) {
          throw new Error(
            "Einträge unter '" + key + "' müssen Objekte mit einer Entity sein."
          );
        }

        if (
          key === "status_items" &&
          item.states !== undefined &&
          !isObject(item.states)
        ) {
          throw new Error(
            "'states' eines Statuseintrags muss ein Objekt sein."
          );
        }

        if (
          key === "status_items" &&
          item.ranges !== undefined &&
          !Array.isArray(item.ranges)
        ) {
          throw new Error(
            "'ranges' eines Statuseintrags muss eine Liste sein."
          );
        }
      }
    }

    const customSections =
      config.custom_sections === undefined ? [] : config.custom_sections;

    if (!Array.isArray(customSections)) {
      throw new Error("'custom_sections' muss eine Liste sein.");
    }

    const customKeys = new Set();

    for (const [index, section] of customSections.entries()) {
      if (!isObject(section)) {
        throw new Error(
          "Jeder eigene Bereich unter 'custom_sections' muss ein Objekt sein."
        );
      }

      if (typeof section.key !== "string" || !section.key.trim()) {
        throw new Error(
          `Eigener Bereich ${index + 1}: Bitte einen 'key' angeben.`
        );
      }

      const key = section.key.trim();

      if (ROOM_LISTS.includes(key) || customKeys.has(key)) {
        throw new Error(
          `Eigener Bereich '${key}': Der Bereichsname ist bereits vorhanden.`
        );
      }

      if (typeof section.title !== "string" || !section.title.trim()) {
        throw new Error(
          `Eigener Bereich '${key}': Bitte einen 'title' angeben.`
        );
      }

      if (
        section.columns !== undefined &&
        (!Number.isInteger(section.columns) ||
          section.columns < 1 ||
          section.columns > 6)
      ) {
        throw new Error(
          `Eigener Bereich '${key}': 'columns' muss eine ganze Zahl zwischen 1 und 6 sein.`
        );
      }

      if (
        section.domain !== undefined &&
        section.domain !== null &&
        typeof section.domain !== "string"
      ) {
        throw new Error(
          `Eigener Bereich '${key}': 'domain' muss eine Zeichenkette sein.`
        );
      }

      if (
        section.visible !== undefined &&
        typeof section.visible !== "boolean"
      ) {
        throw new Error(
          `Eigener Bereich '${key}': 'visible' muss true oder false sein.`
        );
      }

      if (section.items !== undefined && !Array.isArray(section.items)) {
        throw new Error(
          `Eigener Bereich '${key}': 'items' muss eine Liste sein.`
        );
      }

      for (const item of section.items || []) {
        if (!isObject(item)) {
          throw new Error(
            `Eigener Bereich '${key}': Jeder Eintrag muss ein Objekt sein.`
          );
        }
      }

      customKeys.add(key);
    }

    this._validateTitleColor(config.title_color);

    const defaultColumns = {
      status_items: 3,
      wecker: 1,
      szenen: 3,
      lampen: 2,
      schalter: 3,
      rolllaeden: 1,
      thermostate: 2,
      mediaplayer: 1,
    };

    const layout = config.layout === undefined ? {} : config.layout;

    if (!isObject(layout)) {
      throw new Error("'layout' muss ein Objekt sein.");
    }

    const knownKeys = [...ROOM_LISTS, ...customKeys];
    const allowedLayoutKeys = new Set(["order", "sections"]);

    for (const key of Object.keys(layout)) {
      if (!allowedLayoutKeys.has(key)) {
        throw new Error("Unbekannte Layout-Option: '" + key + "'");
      }
    }

    const requestedOrder = layout.order === undefined ? [] : layout.order;

    if (!Array.isArray(requestedOrder)) {
      throw new Error("'layout.order' muss eine Liste sein.");
    }

    const seen = new Set();

    for (const key of requestedOrder) {
      if (typeof key !== "string" || !knownKeys.includes(key)) {
        throw new Error(
          "'layout.order' enthält einen unbekannten Bereich."
        );
      }

      if (seen.has(key)) {
        throw new Error(`'layout.order' enthält '${key}' mehrfach.`);
      }

      seen.add(key);
    }

    const order = [
      ...requestedOrder,
      ...knownKeys.filter((key) => !seen.has(key)),
    ];

    const configuredSections =
      layout.sections === undefined ? {} : layout.sections;

    if (!isObject(configuredSections)) {
      throw new Error("'layout.sections' muss ein Objekt sein.");
    }

    for (const key of Object.keys(configuredSections)) {
      if (!knownKeys.includes(key)) {
        throw new Error(
          "Unbekannter Bereich unter 'layout.sections': '" + key + "'"
        );
      }
    }

    const sections = {};

    for (const key of knownKeys) {
      const customSection = customSections.find(
        (section) => section.key.trim() === key
      );

      const settings =
        configuredSections[key] === undefined ? {} : configuredSections[key];

      if (!isObject(settings)) {
        throw new Error(`'layout.sections.${key}' muss ein Objekt sein.`);
      }

      for (const option of Object.keys(settings)) {
        if (!["columns", "visible"].includes(option)) {
          throw new Error(
            "Unbekannte Option unter 'layout.sections." + key + "'"
          );
        }
      }

      if (
        settings.columns !== undefined &&
        (!Number.isInteger(settings.columns) ||
          settings.columns < 1 ||
          settings.columns > 6)
      ) {
        throw new Error(
          `'layout.sections.${key}.columns' muss eine ganze Zahl zwischen 1 und 6 sein.`
        );
      }

      if (
        settings.visible !== undefined &&
        typeof settings.visible !== "boolean"
      ) {
        throw new Error(
          `'layout.sections.${key}.visible' muss true oder false sein.`
        );
      }

      sections[key] = {
        columns:
          settings.columns ??
          (customSection ? customSection.columns ?? 3 : defaultColumns[key]),
        visible:
          settings.visible ??
          (customSection ? customSection.visible ?? true : true),
      };
    }

    this._customSections = customSections.map((section) => ({
      ...section,
      key: section.key.trim(),
    }));

    this._appearance = roomAppearance(config.appearance);

    this._config = {
      ...RaumKarte.getStubConfig(),
      ...config,
    };

    this._layout = {
      order,
      sections,
    };

    this._buildCard();
  }


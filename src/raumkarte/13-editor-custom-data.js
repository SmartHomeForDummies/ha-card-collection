  _addCustomSection() {
    const sections = [...(this._config.custom_sections || [])];

    let index = sections.length + 1;
    let key = `custom_${index}`;

    while (
      sections.some((section) => section.key === key) ||
      ROOM_LISTS.includes(key)
    ) {
      index += 1;
      key = `custom_${index}`;
    }

    sections.push({
      key,
      title: `Eigener Bereich ${index}`,
      columns: 3,
      domain: "",
      visible: true,
      items: [],
    });

    const layout = this._config.layout;

    if (
      layout &&
      Array.isArray(layout.order) &&
      !layout.order.includes(key)
    ) {
      this._config = {
        ...this._config,
        custom_sections: sections,
        layout: {
          ...layout,
          order: [...layout.order, key],
        },
      };
    } else {
      this._config = {
        ...this._config,
        custom_sections: sections,
      };
    }

    this._openSections.add(`custom_${key}`);
    this._render();
    this._emitConfig();
  }

  _removeCustomSection(index) {
    const sections = [...(this._config.custom_sections || [])];
    const removed = sections.splice(index, 1)[0];

    const config = {
      ...this._config,
      custom_sections: sections,
    };

    const layout = this._config.layout;

    if (layout && removed) {
      const nextLayout = { ...layout };

      if (Array.isArray(layout.order)) {
        nextLayout.order = layout.order.filter(
          (orderKey) => orderKey !== removed.key
        );
      }

      if (
        layout.sections &&
        typeof layout.sections === "object" &&
        !Array.isArray(layout.sections)
      ) {
        const nextSections = { ...layout.sections };
        delete nextSections[removed.key];
        nextLayout.sections = nextSections;
      }

      config.layout = nextLayout;
    }

    this._config = config;

    this._render();
    this._emitConfig();
  }

  _updateCustomSection(index, values) {
    const sections = [...(this._config.custom_sections || [])];

    sections[index] = {
      ...sections[index],
      ...values,
    };

    this._config = {
      ...this._config,
      custom_sections: sections,
    };

    this._emitConfig();
  }

  _addCustomItem(sectionIndex) {
    const sections = [...(this._config.custom_sections || [])];

    sections[sectionIndex] = {
      ...sections[sectionIndex],
      items: [
        ...(sections[sectionIndex].items || []),
        { entity: "", name: "" },
      ],
    };

    this._config = {
      ...this._config,
      custom_sections: sections,
    };

    this._openSections.add(`custom_${sections[sectionIndex].key}`);
    this._render();
    this._emitConfig();
  }

  _updateCustomItem(sectionIndex, itemIndex, values) {
    const sections = [...(this._config.custom_sections || [])];
    const items = [...(sections[sectionIndex].items || [])];

    items[itemIndex] = {
      ...items[itemIndex],
      ...values,
    };

    sections[sectionIndex] = {
      ...sections[sectionIndex],
      items,
    };

    this._config = {
      ...this._config,
      custom_sections: sections,
    };

    this._emitConfig();
  }

  _removeCustomItem(sectionIndex, itemIndex) {
    const sections = [...(this._config.custom_sections || [])];
    const items = [...(sections[sectionIndex].items || [])];

    items.splice(itemIndex, 1);

    sections[sectionIndex] = {
      ...sections[sectionIndex],
      items,
    };

    this._config = {
      ...this._config,
      custom_sections: sections,
    };

    this._render();
    this._emitConfig();
  }

  _moveCustomItem(sectionIndex, itemIndex, direction) {
    const sections = [...(this._config.custom_sections || [])];
    const items = [...(sections[sectionIndex].items || [])];
    const target = itemIndex + direction;

    if (target < 0 || target >= items.length) return;

    [items[itemIndex], items[target]] = [
      items[target],
      items[itemIndex],
    ];

    sections[sectionIndex] = {
      ...sections[sectionIndex],
      items,
    };

    this._config = {
      ...this._config,
      custom_sections: sections,
    };

    this._render();
    this._emitConfig();
  }


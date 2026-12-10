  _customItems(sectionIndex) {
    return [...(this._config.custom_sections?.[sectionIndex]?.items || [])];
  }

  _patchCustomSection(index, patch, options) {
    const sections = [...(this._config.custom_sections || [])];

    sections[index] = {
      ...sections[index],
      ...patch,
    };

    this._commit({ custom_sections: sections }, options);
  }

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

    const patch = { custom_sections: sections };
    const layout = this._config.layout;

    if (
      layout &&
      Array.isArray(layout.order) &&
      !layout.order.includes(key)
    ) {
      patch.layout = {
        ...layout,
        order: [...layout.order, key],
      };
    }

    this._commit(patch, { open: "custom_sections", render: true });
  }

  _removeCustomSection(index) {
    const sections = [...(this._config.custom_sections || [])];
    const removed = sections.splice(index, 1)[0];

    const patch = { custom_sections: sections };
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

      patch.layout = nextLayout;
    }

    this._commit(patch, { render: true });
  }

  _updateCustomSection(index, values) {
    this._patchCustomSection(index, values);
  }

  _addCustomItem(sectionIndex) {
    const items = [...this._customItems(sectionIndex), { entity: "", name: "" }];

    this._patchCustomSection(
      sectionIndex,
      { items },
      { open: "custom_sections", render: true }
    );
  }

  _updateCustomItem(sectionIndex, itemIndex, values) {
    const items = this._customItems(sectionIndex);

    items[itemIndex] = {
      ...items[itemIndex],
      ...values,
    };

    this._patchCustomSection(sectionIndex, { items });
  }

  _removeCustomItem(sectionIndex, itemIndex) {
    const items = this._customItems(sectionIndex);

    items.splice(itemIndex, 1);

    this._patchCustomSection(sectionIndex, { items }, { render: true });
  }

  _moveCustomItem(sectionIndex, itemIndex, direction) {
    const items = this._customItems(sectionIndex);
    const target = itemIndex + direction;

    if (target < 0 || target >= items.length) return;

    [items[itemIndex], items[target]] = [
      items[target],
      items[itemIndex],
    ];

    this._patchCustomSection(sectionIndex, { items }, { render: true });
  }


  _renderCustomSections() {
    const sections = this._config.custom_sections || [];

    const domainOptions = [
      { value: "", label: "Beliebig" },
      ...RAUM_CUSTOM_DOMAINS.map((domain) => ({
        value: domain,
        label: domain,
      })),
    ];

    const details = this._detailsSection("custom_sections", `Eigene Bereiche (${sections.length})`);

    const body = document.createElement("div");
    body.className = "section-body";

    const note = document.createElement("p");
    note.className = "empty";
    note.textContent =
      "Eigene Bereiche erscheinen wie feste Bereiche. Die Reihenfolge wird im Layout-Bereich geändert.";
    body.append(note);

    sections.forEach((section, sectionIndex) => {
      const box = document.createElement("fieldset");
      box.className = "item";

      const legend = document.createElement("legend");
      legend.textContent = section.title || section.key;
      box.append(legend);

      const previousDomain = section.domain || "";

      box.append(
        this._createForm(
          [
            ["title", "Titel (Layout)", { text: {} }],
            ["columns", "Spalten", { number: {} }],
            [
              "domain",
              "Domain-Filter",
              {
                select: {
                  mode: "dropdown",
                  options: domainOptions,
                },
              },
            ],
          ],
          {
            title: section.title || "",
            columns: section.columns ?? 3,
            domain: section.domain || "",
          },
          (values) => {
            this._updateCustomSection(sectionIndex, values);

            if ((values.domain || "") !== previousDomain) {
              this._openSections.add("custom_sections");
              this._render();
            }
          }
        )
      );

      const customDomain = section.domain || "";
      let customSelector = customDomain ? { domain: customDomain } : {};

      if (this._config?.room && this._config?.room_filter !== false) {
        const hass = this._hass;
        const roomEntities = this._roomEntities();
        const entityIds = [...roomEntities]
          .filter((entityId) => {
            const entityDomain = entityId.split(".")[0];

            return (
              (!customDomain || entityDomain === customDomain) &&
              !!hass?.states?.[entityId]
            );
          })
          .sort();

        customSelector = {
          ...customSelector,
          include_entities: entityIds.length ? entityIds : ["none.none"],
        };
      }

      (section.items || []).forEach((item, itemIndex) => {
        const row = document.createElement("div");
        row.className = "item";

        const title = document.createElement("div");
        title.className = "item-title";
        title.textContent = `Eintrag ${itemIndex + 1}`;
        row.append(title);

        row.append(
          this._createForm(
            [
              [
                "entity",
                "Entity",
                { entity: customSelector },
              ],
              ["name", "Anzeigename", { text: {} }],
              ["icon", "Icon (optional)", { icon: {} }],
              ["icon_color", "Icon-Farbe (optional)", { text: {} }],
            ],
            item,
            (values) => {
              this._updateCustomItem(sectionIndex, itemIndex, values);
            }
          )
        );

        const actions = document.createElement("div");
        actions.className = "actions";

        actions.append(
          this._button(
            "Nach links",
            () =>
              this._moveCustomItem(sectionIndex, itemIndex, -1),
            itemIndex === 0
          ),
          this._button(
            "Nach rechts",
            () =>
              this._moveCustomItem(sectionIndex, itemIndex, 1),
            itemIndex === (section.items || []).length - 1
          ),
          this._button("Entfernen", () =>
            this._removeCustomItem(sectionIndex, itemIndex)
          )
        );

        row.append(actions);
        box.append(row);
      });

      const sectionActions = document.createElement("div");
      sectionActions.className = "actions";

      sectionActions.append(
        this._button("+ Eintrag hinzufügen", () =>
          this._addCustomItem(sectionIndex)
        ),
        this._button("Bereich entfernen", () =>
          this._removeCustomSection(sectionIndex)
        )
      );

      box.append(sectionActions);
      body.append(box);
    });

    const addSection = document.createElement("div");
    addSection.className = "actions";
    addSection.append(
      this._button("+ Eigener Bereich hinzufügen", () =>
        this._addCustomSection()
      )
    );

    body.append(addSection);
    details.append(body);

    return details;
  }

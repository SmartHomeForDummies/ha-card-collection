  _renderCustomSections() {
    const sections = this._config.custom_sections || [];

    const domainOptions = [
      { value: "", label: "Beliebig" },
      ...RAUM_CUSTOM_DOMAINS.map((domain) => ({
        value: domain,
        label: domain,
      })),
    ];

    const details = document.createElement("details");
    details.open = this._openSections.has("custom_sections");

    details.addEventListener("toggle", () => {
      if (!this.shadowRoot.contains(details)) return;

      if (details.open) {
        this._openSections.add("custom_sections");
      } else {
        this._openSections.delete("custom_sections");
      }
    });

    const summary = document.createElement("summary");
    summary.textContent = `Eigene Bereiche (${sections.length})`;
    details.append(summary);

    const body = document.createElement("div");
    body.className = "section-body";

    const note = document.createElement("p");
    note.className = "empty";
    note.textContent =
      "Eigene Bereiche erscheinen wie die festen Bereiche ohne eigene " +
      "Überschrift. Die Reihenfolge wird im Layout-Bereich geändert.";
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
              this._openSections.add(`custom_${section.key}`);
              this._render();
            }
          }
        )
      );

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
                {
                  entity: section.domain
                    ? { domain: section.domain }
                    : {},
                },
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
            "Nach oben",
            () =>
              this._moveCustomItem(sectionIndex, itemIndex, -1),
            itemIndex === 0
          ),
          this._button(
            "Nach unten",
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


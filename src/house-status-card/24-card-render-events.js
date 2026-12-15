  _render() {
    if (!this._cfg || !this._hass) return;
    if (this._drag) return;
    this._bindTilt();
    this._lastRender = Date.now();
    const h = this._hass, c = this._cfg;
    const data = this._collect(), issues = this._issues(data), hd = this._header(), flow = this._flow(), apps = this._appliances();
    const sev = issues.some((i) => i.sev === "alert") ? "alert" : issues.length ? "warn" : "";
    const sig = JSON.stringify([hd, flow, apps, CATS.map((k) => data[k].map((i) => [i.id, i.active, i.value, i.bri, i.pos, i.cat === "covers" ? h.states[i.id]?.attributes?.current_tilt_position ?? null : null, i.state, i.lt, i.title, i.running, Math.floor(Date.parse(i.since) / 60000)])), issues.map((i) => i.t), this._popup, this._armed, h.language, c])
      + Math.floor(Date.now() / 30000);
    if (sig === this._sig) return;
    this._sig = sig;

    const cols = c.columns || 3, hide = arr(c.autohide), cells = [];
    for (const cat of this._layout) {
      if (!cat) { cells.push("<div></div>"); continue; }
      if (hide.includes(cat) && ["ok", "idle", "none"].includes(this._tileState(cat, data[cat]))) continue;
      cells.push(this._tile(cat, data[cat]));
    }
    while (cells.length && cells[cells.length - 1] === "<div></div>") cells.pop();
    const tiles = cells.join("");
    const shown = issues.slice(0, 2).map((i) => i.t).join(" · "), rest = issues.length - 2;
    const summary = issues.length
      ? `${issues.length === 1 ? tr(h, "hint") : tr(h, "hints", { n: issues.length })}: ${esc(shown)}${rest > 0 ? " " + tr(h, "more", { n: rest }) : ""}`
      : tr(h, "ok");
    let details = "";
    for (const cat of this._cats) {
      const items = data[cat].filter((i) => cat === "presence" || (CHRONO.includes(cat) ? i.error || i.running : i.active || i.fault));
      if (!items.length) continue;
      details += `<div class="grp"><div class="gh"><ha-icon icon="${this._icon(cat, TILE_ICONS[cat].active ? "active" : "alert")}"></ha-icon>${esc(tr(h, cat))}</div>${items.map((i) => this._infoRow(cat, i)).join("")}</div>`;
    }
    if (!details) details = `<div class="empty">${tr(h, "none_here")}</div>`;

    const img = IMAGE_RE.test(c.image || "") ? c.image : "";
    const dim = Math.max(0, Math.min(90, Number(c.image_dim))) / 100;
    const accent = colorOf(c.accent);
    this.setAttribute("design", ["theme", "dark", "light", "glass"].includes(c.design) ? c.design : "theme");
    if (accent) this.style.setProperty("--acc", accent); else this.style.removeProperty("--acc");
    const bg = img ? `<div class="bg" style="background-image:url('${img}');background-size:${c.image_size === "contain" ? "contain" : "cover"};background-position:${POSITIONS.includes(c.image_position) ? c.image_position : "center"}"></div><div class="dim" style="background:rgba(0,0,0,${dim})"></div>` : "";
    const openCls = this._expanded ? "open" : "";
    const pick = (v, list) => (list.includes(v) ? v : list[0]), num = (v, lo, hi, d) => { const n = Number(v); return v === undefined || v === "" || isNaN(n) ? d : Math.max(lo, Math.min(hi, n)); };
    const dyn = [`.grid{gap:${num(c.tile_gap, 0, 32, 8)}px}`, `ha-card{--tint:${num(c.tile_tint, 5, 60, 18)}%}`, `.tile,.head,.flow,.sum,.app{border-radius:${num(c.radius, 0, 32, 16)}px}`, num(c.scale, 50, 200, 100) !== 100 ? `.in{zoom:${num(c.scale, 50, 200, 100) / 100}}` : ""].join("");
    const hid = arr(c.section_hidden), blocks = orderOf(c.section_order).filter((k) => !hid.includes(k));
    const parts = {
      weather: hd.wx, energy: hd.en + flow, alarm: this._alarm(data), appliances: apps,
      tiles: cells.length ? `<div class="grid${cols >= 5 ? " dense" : ""}" style="--cols:${cols}">${tiles}</div>` : "",
      summary: `<div class="sumwrap"><div class="sum ${sev}" data-toggle="1" role="button" tabindex="0"><span class="sd"></span><span class="st">${summary}</span><ha-icon class="chev ${openCls}" icon="mdi:chevron-down"></ha-icon></div>
      <div class="details ${openCls}"><div class="dc">${details}</div></div></div>`,
    };
    const oldDlg = this.shadowRoot.querySelector(".dlg"), keep = oldDlg && this._shown === this._popup ? oldDlg.scrollTop : 0;
    // Anker: erster sichtbare Eintrag (unterhalb der fixierten Kopfzeile) und sein Abstand, damit die Ansicht bei neuen oder entfernten Einträgen nicht verrutscht
    let anchor = null;
    if (keep > 0) {
      const top = oldDlg.getBoundingClientRect().top + (oldDlg.querySelector(".dh")?.offsetHeight || 0);
      for (const el of oldDlg.querySelectorAll("[data-more]")) { const r = el.getBoundingClientRect(); if (r.bottom > top + 1) { anchor = { id: el.getAttribute("data-more"), off: r.top - top }; break; } }
    }
    this._shown = this._popup;
    this.shadowRoot.innerHTML = `<style>${STYLE}</style><style>${dyn}</style><ha-card class="${[c.calm ? "calm" : "", "ts-" + pick(c.tile_style, STYLE_OPTS.tile_style), "tc-" + pick(c.tile_fill, STYLE_OPTS.tile_fill), "bs-" + pick(c.badge_style, STYLE_OPTS.badge_style)].filter(Boolean).join(" ")}">${bg}<div class="in"><div class="stack">${blocks.map((k) => parts[k]).filter(Boolean).join("")}</div></div></ha-card>${this._popup ? this._popupHtml(data) : ""}`;
    if (keep) {
      const dlg = this.shadowRoot.querySelector(".dlg");
      if (dlg) {
        dlg.scrollTop = keep;
        const el = anchor && [...dlg.querySelectorAll("[data-more]")].find((e) => e.getAttribute("data-more") === anchor.id);
        if (el) dlg.scrollTop += el.getBoundingClientRect().top - (dlg.getBoundingClientRect().top + (dlg.querySelector(".dh")?.offsetHeight || 0)) - anchor.off;
      }
    }
  }

  _closePopup() { this._popup = null; this._armed = null; this._sig = ""; this._render(); }

  _arm(key) {
    this._armed = key; this._sig = ""; this._render();
    clearTimeout(this._armT);
    this._armT = setTimeout(() => { this._armed = null; this._sig = ""; this._render(); }, 4000);
  }

  _call(domain, service, data) {
    Promise.resolve(this._hass.callService(domain, service, data)).catch((err) => console.warn("shfd-house-status-card:", domain + "." + service, err));
  }

  _items(cat) { return (this._collect()[cat] || []).filter((i) => i.state !== "unavailable"); }

  _click(e) {
    const t = e.target, act = t.closest("[data-act]");
    if (act && !act.matches("input")) {
      const id = act.dataset.id, a = act.dataset.act;
      if (a === "light-toggle") this._call("light", "toggle", { entity_id: id });
      else if (a === "switch-toggle") this._call("switch", "toggle", { entity_id: id });
      else if (a === "auto-toggle") this._call("automation", "toggle", { entity_id: id });
      else if (a === "media-prev") this._call("media_player", "media_previous_track", { entity_id: id });
      else if (a === "media-next") this._call("media_player", "media_next_track", { entity_id: id });
      else if (a === "media-pp") this._call("media_player", "media_play_pause", { entity_id: id });
      else if (a === "all-pause") {
        const ids = this._items("media").filter((i) => i.playing).map((i) => i.id);
        if (ids.length) this._call("media_player", "media_pause", { entity_id: ids });
      } else if (a === "script-stop") this._call("script", "turn_off", { entity_id: id });
      else if (a === "run") {
        if (this._armed !== "run:" + id) { this._arm("run:" + id); return; }
        this._armed = null;
        if (id.startsWith("automation.")) this._call("automation", "trigger", { entity_id: id, skip_condition: true });
        else this._call("script", "turn_on", { entity_id: id });
      } else if (a === "all-on" || a === "all-off") {
        const sw = this._popup === "switches", ids = this._items(sw ? "switches" : "lights").map((i) => i.id);
        if (ids.length) this._call(sw ? "switch" : "light", a === "all-on" ? "turn_on" : "turn_off", { entity_id: ids });
      } else if (a === "all-up" || a === "all-down") {
        const ids = this._items(this._popup === "awnings" ? "awnings" : "covers").map((i) => i.id);
        if (ids.length) this._call("cover", a === "all-up" ? "open_cover" : "close_cover", { entity_id: ids });
      } else if (a === "cover-open") {
        const garage = this._popup === "garage";
        if (garage && this._armed !== "open:" + id) { this._arm("open:" + id); return; }
        this._armed = null; this._call("cover", "open_cover", { entity_id: id });
      } else if (a === "cover-close") this._call("cover", "close_cover", { entity_id: id });
      else if (a === "cover-stop") this._call("cover", "stop_cover", { entity_id: id });
      else if (a === "temp-up" || a === "temp-down") {
        const at = this._hass.states[id]?.attributes || {}, cur = Number(at.temperature), step = Number(at.target_temp_step) || (tempUnit(this._hass) === "°F" ? 1 : 0.5);
        if (!isNaN(cur)) {
          let nv = cur + (a === "temp-up" ? step : -step);
          if (at.min_temp != null) nv = Math.max(Number(at.min_temp), nv);
          if (at.max_temp != null) nv = Math.min(Number(at.max_temp), nv);
          this._call("climate", "set_temperature", { entity_id: id, temperature: Math.round(nv * 10) / 10 });
        }
      } else if (a === "lock-lock") this._call("lock", "lock", { entity_id: id });
      else if (a === "lock-unlock") {
        if (this._armed !== "unlock:" + id) { this._arm("unlock:" + id); return; }
        this._armed = null; this._call("lock", "unlock", { entity_id: id });
      }
      return;
    }
    if (t.closest("input")) return;
    if (t.closest("[data-wx]") && !t.closest("[data-more]")) { this._popup = "weather"; this._sig = ""; this._render(); return; }
    const more = t.closest("[data-more]");
    if (more) {
      if (this._popup) this._closePopup();
      this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: more.dataset.more } }));
      return;
    }
    if (t.closest(".dlg") && !t.closest(".cl")) return;
    if (t.closest("[data-close]")) { this._closePopup(); return; }
    const tile = t.closest("[data-cat]");
    if (tile) { this._popup = tile.dataset.cat; this._sig = ""; this._render(); return; }
    if (t.closest("[data-toggle]")) {
      this._expanded = !this._expanded;
      this.shadowRoot.querySelector(".details")?.classList.toggle("open", this._expanded);
      this.shadowRoot.querySelector(".chev")?.classList.toggle("open", this._expanded);
    }
  }

  // Lamellen-Regler: Prozentwert beim Ziehen live anzeigen (der Listener wird einmal am Shadow-Root gebunden)
  _bindTilt() {
    if (this._tiltBound) return;
    this._tiltBound = true;
    this.shadowRoot.addEventListener("input", (e) => {
      const el = e.target.closest?.("[data-tilt]"), tv = el?.parentElement?.querySelector(".tv");
      if (tv) tv.textContent = el.value + " %";
    });
  }

  _change(e) {
    const el = e.target.closest?.(".rng");
    if (!el) return;
    if (el.dataset.vol) this._call("media_player", "volume_set", { entity_id: el.dataset.vol, volume_level: Number(el.value) / 100 });
    else if (el.dataset.tilt) this._call("cover", "set_cover_tilt_position", { entity_id: el.dataset.tilt, tilt_position: Number(el.value) });
    else this._call("cover", "set_cover_position", { entity_id: el.dataset.pos, position: Number(el.value) });
    this._drag = false;
  }
}


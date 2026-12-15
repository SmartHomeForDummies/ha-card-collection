const STYLE = `
  /* Design "dark" (Standard): eigenes dunkles Design */
  :host {
    display: block;
    --acc: ${DEFAULT_ACCENT};
    --hrc-bg-base: #0f172a;
    --hrc-bg: var(--hrc-bg-base);
    --hrc-dlg-bg: #0f172a;
    --hrc-surface: #1e293b;
    --hrc-surface2: #334155;
    --hrc-track: #1e293b;
    --hrc-line: #1e293b;
    --hrc-text: #f8fafc;
    --hrc-text2: #94a3b8;
    --hrc-text3: #cbd5e1;
    --hrc-muted: #64748b;
    --hrc-ok: ${HEX.ok};
    --hrc-warn: ${HEX.warn};
    --hrc-alert: ${HEX.alert};
    --hrc-heat: ${HEX.heat};
    --hrc-moving: ${HEX.moving};
    --hrc-open: ${HEX.open};
    --hrc-light: ${HEX.light};
    --hrc-risk-cold: ${RISK_COLORS.cold};
    --hrc-risk-heat: ${RISK_COLORS.heat};
    ${Object.entries(VENT_GROUPS).map(([g, c]) => `--hrc-v-${g}: ${c};`).join(' ')}
    --hrc-radius: 24px;
    --hrc-border-w: 1px;
    --hrc-border-c: color-mix(in srgb, var(--acc) 18%, transparent);
    --hrc-border: var(--hrc-border-w) solid var(--hrc-border-c);
    --hrc-shadow: 0 0 24px color-mix(in srgb, var(--acc) 8%, transparent);
    --hrc-font: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
  }
  /* Design "theme": übernimmt das Theme des Dashboards */
  :host([mode="theme"]) {
    --hrc-bg-base: var(--ha-card-background, var(--card-background-color, #fff));
    --hrc-bg: var(--hrc-bg-base);
    --hrc-dlg-bg: var(--card-background-color, #fff);
    --hrc-surface: color-mix(in srgb, var(--primary-text-color, #888) 14%, transparent);
    --hrc-surface2: var(--switch-unchecked-track-color, color-mix(in srgb, var(--primary-text-color, #888) 30%, transparent));
    --hrc-track: color-mix(in srgb, var(--primary-text-color, #888) 22%, transparent);
    --hrc-line: var(--divider-color, rgba(128,128,128,0.3));
    --hrc-text: var(--primary-text-color, #212121);
    --hrc-text2: var(--secondary-text-color, #727272);
    --hrc-text3: var(--primary-text-color, #212121);
    --hrc-muted: color-mix(in srgb, var(--secondary-text-color, #727272) 80%, transparent);
    --hrc-ok: var(--success-color, #43a047);
    --hrc-warn: var(--warning-color, #ffa600);
    --hrc-alert: var(--error-color, #db4437);
    --hrc-heat: var(--state-climate-heat-color, #ff8c3a);
    --hrc-moving: var(--warning-color, #ffa600);
    --hrc-open: var(--info-color, #039be5);
    --hrc-light: var(--state-light-active-color, #ffc107);
    --hrc-risk-cold: var(--state-climate-cool-color, #039be5);
    --hrc-risk-heat: var(--state-climate-heat-color, #ff8c3a);
    --hrc-v-red: var(--error-color, #db4437);
    --hrc-v-orange: var(--warning-color, #ffa600);
    --hrc-v-blue: var(--info-color, #039be5);
    --hrc-v-yellow: var(--warning-color, #ffa600);
    --hrc-v-green: var(--success-color, #43a047);
    --hrc-v-cyan: var(--state-climate-cool-color, #00bcd4);
    --hrc-v-grey: var(--secondary-text-color, #727272);
    --hrc-radius: var(--ha-card-border-radius, 12px);
    --hrc-border-w: var(--ha-card-border-width, 1px);
    --hrc-border-c: var(--ha-card-border-color, var(--divider-color, rgba(128,128,128,0.3)));
    --hrc-border: var(--hrc-border-w) solid var(--hrc-border-c);
    --hrc-shadow: var(--ha-card-box-shadow, none);
    --hrc-font: var(--primary-font-family, var(--paper-font-body1_-_font-family, Roboto, sans-serif));
  }
  /* Design "light": helle Flächen mit dunkler Schrift, unabhängig vom Theme */
  :host([mode="light"]) {
    --hrc-bg-base: #ffffff;
    --hrc-bg: var(--hrc-bg-base);
    --hrc-dlg-bg: #ffffff;
    --hrc-surface: #f1f5f9;
    --hrc-surface2: #cbd5e1;
    --hrc-track: #e2e8f0;
    --hrc-line: #e2e8f0;
    --hrc-text: #0f172a;
    --hrc-text2: #64748b;
    --hrc-text3: #334155;
    --hrc-muted: #94a3b8;
    --hrc-ok: #16a34a;
    --hrc-warn: #d97706;
    --hrc-alert: #dc2626;
    --hrc-heat: #ea580c;
    --hrc-moving: #ca8a04;
    --hrc-open: #0284c7;
    --hrc-light: #ca8a04;
    --hrc-risk-cold: #0891b2;
    --hrc-risk-heat: #ea580c;
    --hrc-border-c: color-mix(in srgb, var(--acc) 22%, transparent);
    --hrc-shadow: 0 1px 8px rgba(15, 23, 42, 0.08);
  }
  /* Design "glass": dunkel, halbtransparent mit Weichzeichnung (Deckkraft und Weichzeichnung sind unter Kartenstil änderbar) */
  :host([mode="glass"]) {
    --hrc-bg-base: #0f172a;
    --hrc-bg: color-mix(in srgb, var(--hrc-bg-base) 70%, transparent);
    --hrc-dlg-bg: rgba(15, 23, 42, 0.92);
    --hrc-surface: rgba(255, 255, 255, 0.10);
    --hrc-surface2: rgba(255, 255, 255, 0.22);
    --hrc-track: rgba(255, 255, 255, 0.14);
    --hrc-line: rgba(255, 255, 255, 0.14);
    --hrc-text2: #cbd5e1;
    --hrc-border-c: rgba(255, 255, 255, 0.18);
    --hrc-blur: blur(12px);
  }
  .card {
    position: relative; aspect-ratio: 1 / 1; overflow: hidden; box-sizing: border-box;
    container-type: inline-size;
    border-radius: var(--hrc-radius); background: var(--hrc-bg);
    background-image: var(--hrc-img, none); background-size: var(--hrc-img-size, cover); background-position: var(--hrc-img-pos, center); background-repeat: no-repeat;
    border: var(--hrc-border); box-shadow: var(--hrc-shadow);
    -webkit-backdrop-filter: var(--hrc-blur, none); backdrop-filter: var(--hrc-blur, none);
    cursor: pointer; user-select: none; -webkit-tap-highlight-color: transparent;
    font-family: var(--hrc-font);
  }
  .abs { position: absolute; }
  .px { pointer-events: none; }
  .hit { pointer-events: auto; cursor: pointer; }
  .cx { transform: translateX(-50%); }
  .stack { display: flex; flex-direction: column; align-items: center; gap: ${U(2)}; }
  .stack span { color: var(--hrc-text2); white-space: nowrap; }
  .pill {
    display: flex; align-items: center; gap: ${U(5)}; background: var(--hrc-surface); border-radius: 999px;
    padding: ${U(5)} ${U(12)}; font-size: ${U(14)}; color: var(--hrc-text3); white-space: nowrap;
  }
  .pill.on { background: color-mix(in srgb, var(--acc) 28%, transparent); box-shadow: inset 0 0 0 ${U(1.5)} var(--acc); color: var(--hrc-text); }
  .tb {
    display: flex; align-items: center; justify-content: center;
    width: ${U(34)}; height: ${U(34)}; border-radius: 50%; background: var(--hrc-surface);
  }
  .tb:active { background: color-mix(in srgb, var(--acc) 35%, transparent); }
  .blink { animation: blink 1.1s ease-in-out infinite; }
  @media (prefers-reduced-motion: reduce) { .blink { animation: none; } }
  @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
  .err { padding: 16px; color: var(--hrc-alert); font-size: 13px; }
  [data-tap]:focus-visible, [data-pop]:focus-visible, .btn:focus-visible { outline: 2px solid var(--acc); outline-offset: 2px; border-radius: 8px; }

  .overlay {
    position: fixed; inset: 0; z-index: 8; background: rgba(0,0,0,0.6);
    -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center;
    padding: 16px; box-sizing: border-box;
  }
  .overlay[hidden] { display: none; }
  .dlg {
    width: min(400px, 100%); max-height: 80vh; overflow: auto; box-sizing: border-box;
    background: var(--hrc-dlg-bg); border: 1px solid color-mix(in srgb, var(--acc) 25%, transparent);
    border-radius: var(--hrc-radius);
    box-shadow: 0 10px 40px rgba(0,0,0,0.5); color: var(--hrc-text); padding: 16px;
    font-family: var(--hrc-font);
  }
  .dh { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; flex-wrap: wrap; }
  .dh .t { flex: 1; font-size: 16px; font-weight: 600; min-width: 120px; }
  .btn {
    border: none; background: var(--hrc-surface); color: var(--hrc-text3); border-radius: 999px;
    padding: 6px 12px; font-size: 13px; cursor: pointer;
  }
  .sec { font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--acc); margin: 12px 4px 2px; }
  .row { display: flex; align-items: center; gap: 12px; padding: 10px 4px; border-top: 1px solid var(--hrc-line); flex-wrap: wrap; }
  .row .n { flex: 1; font-size: 14px; cursor: pointer; min-width: 100px; }
  .row .s { font-size: 12px; color: var(--hrc-text2); margin-top: 2px; }
  .sw { width: 44px; height: 24px; border-radius: 999px; background: var(--hrc-surface2); position: relative; cursor: pointer; flex: none; }
  .sw::after {
    content: ''; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px;
    border-radius: 50%; background: #fff; transition: left 0.15s;
  }
  .sw.on { background: var(--acc); }
  .sw.on::after { left: 23px; }
  .ibs { display: flex; gap: 6px; flex: none; }
  .ib {
    width: 32px; height: 32px; border: none; border-radius: 50%; background: var(--hrc-surface); color: var(--hrc-text3);
    display: flex; align-items: center; justify-content: center; cursor: pointer; padding: 0; overflow: hidden;
  }
  .btn.big { flex: 1; padding: 16px 8px; font-size: 16px; font-weight: 600; border-radius: 16px; }
  .btn.arm { background: ${ALERT_COLOR}; color: #fff; }
  .btn:disabled { opacity: 0.4; cursor: default; }
  .rng { width: 100%; accent-color: var(--acc); margin: 2px 0 0; }
  .tilt { width: 100%; display: flex; align-items: center; gap: 10px; font-size: 12px; color: var(--hrc-text2); }
  .tilt .rng { flex: 1; width: auto; min-width: 0; }
  .tilt .tv { min-width: 40px; text-align: right; font-variant-numeric: tabular-nums; }
  .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 6px; }
  .empty { padding: 8px 4px; color: var(--hrc-text2); font-size: 14px; }
  .row.med .n { min-width: 0; overflow: hidden; }
  .row.med .nm, .row.med .n .s { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .row.scn { flex-wrap: nowrap; cursor: pointer; }
  .row.scn .n { min-width: 0; overflow: hidden; }
  .row.scn .nm, .row.scn .n .s { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .row.scn.on { background: color-mix(in srgb, var(--acc) 12%, transparent); border-radius: 8px; }
`;


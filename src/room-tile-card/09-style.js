const STYLE = `
  ${DESIGN_TOKENS_CSS}
  :host {
    display: block;
    --acc: ${DEFAULT_ACCENT};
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
  .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 6px; }
  .empty { padding: 8px 4px; color: var(--hrc-text2); font-size: 14px; }
  .row.med .n { min-width: 0; overflow: hidden; }
  .row.med .nm, .row.med .n .s { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .row.scn { flex-wrap: nowrap; cursor: pointer; }
  .row.scn .n { min-width: 0; overflow: hidden; }
  .row.scn .nm, .row.scn .n .s { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .row.scn.on { background: color-mix(in srgb, var(--acc) 12%, transparent); border-radius: 8px; }
`;

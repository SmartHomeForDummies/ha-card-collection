const STYLE = `
  :host {
    display: block;
    --acc: #2dd4bf;
    --hrc-bg: #0f172a; --hrc-dlg-bg: #0f172a; --hrc-surface: #1e293b; --hrc-surface2: #334155; --hrc-line: #1e293b;
    --hrc-text: #f8fafc; --hrc-text2: #94a3b8; --hrc-text3: #cbd5e1; --hrc-muted: #64748b;
    --hrc-ok: #4ade80; --hrc-warn: #f59e0b; --hrc-alert: #ef4444; --hrc-heat: #f97316; --hrc-moving: #facc15; --hrc-open: #38bdf8; --hrc-light: #facc15;
    --hrc-radius: 24px; --hrc-border-w: 1px; --hrc-border-c: color-mix(in srgb, var(--acc) 18%, transparent);
    --hrc-border: var(--hrc-border-w) solid var(--hrc-border-c); --hrc-shadow: 0 0 24px color-mix(in srgb, var(--acc) 8%, transparent);
    --hrc-font: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
  }
  :host([design="theme"]) {
    --acc: var(--primary-color, #2dd4bf);
    --hrc-bg: var(--ha-card-background, var(--card-background-color, #fff)); --hrc-dlg-bg: var(--card-background-color, #fff);
    --hrc-surface: color-mix(in srgb, var(--primary-text-color, #888) 14%, transparent);
    --hrc-surface2: var(--switch-unchecked-track-color, color-mix(in srgb, var(--primary-text-color, #888) 30%, transparent));
    --hrc-line: var(--divider-color, rgba(128,128,128,0.3));
    --hrc-text: var(--primary-text-color, #212121); --hrc-text2: var(--secondary-text-color, #727272); --hrc-text3: var(--primary-text-color, #212121);
    --hrc-muted: color-mix(in srgb, var(--secondary-text-color, #727272) 80%, transparent);
    --hrc-ok: var(--success-color, #43a047); --hrc-warn: var(--warning-color, #ffa600); --hrc-alert: var(--error-color, #db4437);
    --hrc-heat: var(--state-climate-heat-color, #ff8c3a); --hrc-moving: var(--warning-color, #ffa600); --hrc-open: var(--info-color, #039be5); --hrc-light: var(--state-light-active-color, #ffc107);
    --hrc-radius: var(--ha-card-border-radius, 12px); --hrc-border-w: var(--ha-card-border-width, 1px);
    --hrc-border-c: var(--ha-card-border-color, var(--divider-color, rgba(128,128,128,0.3)));
    --hrc-shadow: var(--ha-card-box-shadow, none);
    --hrc-font: var(--primary-font-family, var(--paper-font-body1_-_font-family, Roboto, sans-serif));
  }
  :host([design="light"]) {
    --hrc-bg: #ffffff; --hrc-dlg-bg: #ffffff; --hrc-surface: #f1f5f9; --hrc-surface2: #cbd5e1; --hrc-line: #e2e8f0;
    --hrc-text: #0f172a; --hrc-text2: #64748b; --hrc-text3: #334155; --hrc-muted: #94a3b8;
    --hrc-ok: #16a34a; --hrc-warn: #d97706; --hrc-alert: #dc2626; --hrc-open: #0284c7;
    --hrc-border-c: color-mix(in srgb, var(--acc) 22%, transparent); --hrc-shadow: 0 1px 8px rgba(15,23,42,.08);
  }
  :host([design="glass"]) {
    --hrc-bg: #0f172a; --hrc-dlg-bg: rgba(15,23,42,.92); --hrc-surface: rgba(255,255,255,.10); --hrc-surface2: rgba(255,255,255,.22); --hrc-line: rgba(255,255,255,.14);
    --hrc-text2: #cbd5e1; --hrc-border-c: rgba(255,255,255,.18);
  }
  ha-card { position: relative; overflow: hidden; background: var(--hrc-bg); color: var(--hrc-text); border-radius: var(--hrc-radius); border: var(--hrc-border); box-shadow: var(--hrc-shadow); font-family: var(--hrc-font); }
  .bg, .dim { position: absolute; inset: 0; background-repeat: no-repeat; pointer-events: none; }
  .in { position: relative; padding: 14px; }
  :host([design="glass"]) .tile, :host([design="glass"]) .sum, :host([design="glass"]) .head { -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }
  .alarm { display: flex; align-items: center; gap: 12px; padding: 12px; margin-bottom: 10px; border-radius: 16px; background: var(--hrc-surface); cursor: pointer; }
  .alarm .al { flex: 1; min-width: 0; }
  .alarm .an { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .alarm .as { font-size: 12px; color: var(--hrc-muted); }
  .alarm.armed ha-icon:first-child { color: var(--hrc-ok); }
  .alarm.pending { background: color-mix(in srgb, var(--hrc-warn) 18%, var(--hrc-surface)); }
  .alarm.pending ha-icon:first-child { color: var(--hrc-warn); }
  .alarm.triggered { background: color-mix(in srgb, var(--hrc-alert) 26%, var(--hrc-surface)); }
  .alarm.triggered ha-icon:first-child, .alarm.triggered .as { color: var(--hrc-alert); }
  .head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 12px; margin-bottom: 10px; border-radius: 16px; flex-wrap: wrap; background: var(--hrc-surface); transition: background .6s; }
  .head.sun { background: linear-gradient(120deg, rgba(250,204,21,.20), var(--hrc-surface) 70%); }
  .head.night { background: linear-gradient(120deg, rgba(59,91,219,.28), var(--hrc-surface) 70%); }
  .head.cloud { background: linear-gradient(120deg, rgba(148,163,184,.22), var(--hrc-surface) 70%); }
  .head.wet { background: linear-gradient(120deg, rgba(56,117,200,.25), var(--hrc-surface) 70%); }
  .hd { display: flex; align-items: center; gap: 8px; cursor: pointer; min-width: 0; }
  .hd ha-icon { --mdc-icon-size: 28px; color: var(--hrc-text2); }
  .hd.wx ha-icon { color: var(--acc); } .hd.sol ha-icon { color: var(--hrc-light); }
  .hd.bat.ok ha-icon { color: var(--hrc-ok); } .hd.bat.warn ha-icon { color: var(--hrc-warn); } .hd.bat.alert ha-icon { color: var(--hrc-alert); }
  .hv { font-size: 1.15em; font-weight: 600; line-height: 1.1; } .hl { font-size: .75em; color: var(--hrc-text2); }
  .bw { min-width: 74px; } .bar { height: 4px; border-radius: 2px; background: var(--hrc-surface2); margin: 3px 0 2px; overflow: hidden; }
  .bar i { display: block; height: 100%; border-radius: 2px; background: var(--hrc-ok); transition: width .6s; }
  .bat.warn .bar i { background: var(--hrc-warn); } .bat.alert .bar i { background: var(--hrc-alert); }
  .grid { display: grid; grid-template-columns: repeat(var(--cols, 3), minmax(0, 1fr)); gap: 8px; }
  .grid.dense .tile { min-height: 92px; padding: 8px 4px; } .grid.dense .ti ha-icon { --mdc-icon-size: 34px; } .grid.dense .lbl { font-size: 11px; }
  .lbl { overflow-wrap: anywhere; }
  .tile { all: unset; box-sizing: border-box; cursor: pointer; position: relative; display: flex; flex-direction: column; align-items: center; min-height: 112px;
    padding: 10px 6px 9px; border-radius: 16px; background: var(--hrc-surface); text-align: center; transition: background .3s, box-shadow .3s; -webkit-tap-highlight-color: transparent; }
  .tile:active { background: color-mix(in srgb, var(--acc) 22%, transparent); }
  .tile:focus-visible, .sum:focus-visible { outline: 2px solid var(--acc); outline-offset: 2px; }
  .tile.dis { opacity: .5; }
  .ti { flex: 1; display: grid; place-items: center; margin-top: 6px; }
  .ti ha-icon { --mdc-icon-size: 46px; color: var(--tc, var(--hrc-muted)); transition: color .4s; }
  .lbl { font-size: 12px; color: var(--hrc-text2); line-height: 1.2; }
  .bdg { position: absolute; top: 8px; right: 8px; font-size: 11px; font-weight: 600; line-height: 1; padding: 4px 7px; border-radius: 999px; background: var(--hrc-surface2); color: var(--hrc-text3); transition: background .4s, color .4s; }
  .tile.warn .bdg, .tile.alert .bdg { background: color-mix(in srgb, var(--tc) 24%, transparent); color: var(--tc); }
  .tile.alert { box-shadow: 0 0 0 1px color-mix(in srgb, var(--tc) 55%, transparent); }
  .tile.alert .ti ha-icon { animation: soft 2s ease-in-out infinite; }
  .sum { display: flex; align-items: center; gap: 10px; margin-top: 10px; padding: 10px 12px; border-radius: 14px; cursor: pointer; background: var(--hrc-surface); }
  .sd { flex: none; width: 9px; height: 9px; border-radius: 50%; background: var(--hrc-ok); transition: background .4s; }
  .sum.warn .sd { background: var(--hrc-warn); } .sum.alert .sd { background: var(--hrc-alert); }
  .st { flex: 1; font-size: .85em; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .chev { --mdc-icon-size: 20px; color: var(--hrc-text2); transition: transform .3s; } .chev.open { transform: rotate(180deg); }
  .details { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s ease; } .details.open { grid-template-rows: 1fr; }
  .dc { overflow: hidden; min-height: 0; }
  .grp { margin-top: 10px; } .gh { display: flex; align-items: center; gap: 6px; font-size: 12px; text-transform: uppercase; letter-spacing: .06em; color: var(--acc); padding: 0 4px 2px; }
  .gh ha-icon { --mdc-icon-size: 16px; }
  .apps { display: flex; flex-direction: column; gap: 6px; margin: 0 0 8px; }
  .app { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 14px; background: var(--hrc-surface); cursor: pointer; }
  .app > ha-icon { --mdc-icon-size: 30px; color: var(--acc); flex: none; }
  .app.done > ha-icon, .app.done .aw b { color: var(--hrc-ok); }
  .app.alert > ha-icon, .app.alert .aw b { color: var(--hrc-alert); }
  .ai { flex: 1; min-width: 0; }
  .an { font-size: 14px; font-weight: 600; color: var(--hrc-text); display: flex; flex-direction: column; }
  .an small { font-size: 12px; font-weight: 400; color: var(--hrc-text2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ab { height: 4px; border-radius: 2px; background: var(--hrc-surface2); margin-top: 6px; overflow: hidden; }
  .ab i { display: block; height: 100%; background: var(--acc); border-radius: 2px; transition: width .6s; }
  .aw { display: flex; flex-direction: column; align-items: flex-end; flex: none; text-align: right; }
  .aw b { font-size: 14px; color: var(--hrc-text); }
  .aw small { font-size: 12px; color: var(--hrc-text2); }
  .drow.err .rr { color: var(--hrc-alert); }
  .drow { position: relative; display: flex; justify-content: space-between; gap: 10px; padding: 10px 4px 12px; border-top: 1px solid var(--hrc-line); font-size: 14px; }
  .rn { display: flex; flex-direction: column; min-width: 0; cursor: pointer; } .rn small { color: var(--hrc-text2); font-size: 12px; }
  .rr { color: var(--hrc-text2); white-space: nowrap; font-size: 12px; align-self: center; } .drow.act .rr { color: var(--hrc-text); }
  .pb { position: absolute; left: 4px; right: 4px; bottom: 3px; height: 3px; border-radius: 2px; background: var(--hrc-surface2); overflow: hidden; }
  .pb i { display: block; height: 100%; border-radius: 2px; background: var(--hrc-warn); transition: width .6s; } .pb.alert i { background: var(--hrc-alert); }
  .empty { padding: 8px 4px; color: var(--hrc-text2); font-size: 14px; }

  .flow { position: relative; isolation: isolate; display: grid; grid-template-columns: minmax(0, 1fr) minmax(44px, auto) minmax(0, 1fr) minmax(44px, auto) minmax(0, 1fr); container-type: inline-size; align-items: center; justify-items: center; gap: 4px 4px; padding: 12px 10px 10px; margin-bottom: 10px; border-radius: 16px; background: var(--hrc-surface); }
  .sunbg { position: absolute; inset: 0; z-index: -1; pointer-events: none; overflow: hidden; border-radius: inherit; }
  .sunbg svg { width: 100%; height: 100%; display: block; }
  .sunbg path { fill: none; stroke: var(--hrc-light); stroke-opacity: .25; stroke-width: 1.5; stroke-linecap: round; vector-effect: non-scaling-stroke; }
  .sunbg .suntm { position: absolute; top: 7px; display: flex; align-items: center; gap: 3px; font-size: 10.5px; line-height: 1; color: var(--hrc-text2); }
  .sunbg.sunnight path { stroke: var(--hrc-open); stroke-opacity: .35; }
  .sunbg .moonbg { position: absolute; width: 18px; height: 18px; margin: -9px 0 0 -9px; display: flex; opacity: .9; filter: drop-shadow(0 0 5px rgba(200,215,255,.5)); }
  .sunbg .star { position: absolute; width: 3px; height: 3px; border-radius: 50%; background: var(--hrc-text); opacity: .5; animation: twinkle 3.2s ease-in-out infinite; }
  @keyframes twinkle { 50% { opacity: .12; } }
  .sunbg .suntm.suntm-on { color: var(--hrc-text); } .sunbg .suntm.suntm-off { opacity: .55; }
  .sunbg .suntm.l { left: 12px; } .sunbg .suntm.r { right: 12px; }
  .sunbg .sundot { position: absolute; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: var(--hrc-light); opacity: .8; box-shadow: 0 0 9px 2px var(--hrc-light); }
  .c1 { grid-column: 1; } .c2 { grid-column: 2; } .c3 { grid-column: 3; } .c4 { grid-column: 4; } .c5 { grid-column: 5; }
  .r1 { grid-row: 1; } .r2 { grid-row: 2; } .r3 { grid-row: 3; } .r4 { grid-row: 4; } .r5 { grid-row: 5; }
  .nd { display: flex; flex-direction: column; align-items: center; min-width: 0; cursor: pointer; text-align: center; }
  .nv { font-size: 15px; font-weight: 600; line-height: 1.2; white-space: nowrap; } .nl { font-size: 11px; color: var(--hrc-text2); }
  .flow .nl { font-size: 10.5px; line-height: 1.25; }
  .cn { display: flex; flex-direction: column; gap: 1px; grid-row: 1; min-width: 0; }
  .cn.l { grid-column: 1 / 3; justify-self: end; align-items: flex-end; text-align: right; padding-right: 8px; }
  .cn.r { grid-column: 4 / 6; justify-self: start; align-items: flex-start; text-align: left; padding-left: 8px; }
  .cn.hb { grid-row: 5; }
  .cn .sbar { width: 84px; }
  .fcap { font-size: 9.5px; letter-spacing: .07em; color: var(--hrc-muted); line-height: 1.2; }
  .cn .bar.nb { margin: 2px 0; } .cn .nl { overflow-wrap: anywhere; }
  @container (max-width: 300px) { .flow .nv { font-size: 13px; } .flow .nl { font-size: 10px; } .cn.l { padding-right: 4px; } .cn.r { padding-left: 4px; } }
  .flow .src span { white-space: nowrap; }
  .sbar { display: flex; width: 64px; height: 4px; border-radius: 2px; overflow: hidden; background: var(--hrc-surface2); margin: 3px 0 2px; }
  .sbar i { display: block; height: 100%; }
  .nd.wr { padding: 0; gap: 1px; max-width: 100%; box-sizing: border-box; min-width: 0; }
  .nd.wr .inv { color: var(--hrc-text2); }
  .nd.wr .nl { color: var(--hrc-text2); font-weight: 500; font-size: 9.5px; letter-spacing: .06em; white-space: nowrap; max-width: 100%; }
  .lossf .ar { opacity: .6; margin: 0 auto; } .lossf .ar line { animation-duration: 3s; } .lossf .pl { font-weight: 500; opacity: .9; } .lossf .pl.pc { font-size: 9px; opacity: .75; }
  .lossi { justify-self: start; margin-left: 2px; opacity: .8; }
  .vc { position: relative; display: flex; justify-content: center; align-items: center; height: 44px; width: 100%; }
  .vc .pl { position: absolute; left: calc(50% + 14px); top: 50%; transform: translateY(-50%); }
  .pl { font-size: 10px; font-weight: 600; line-height: 1.15; white-space: nowrap; text-align: center; }
  .ft { grid-column: 1 / -1; grid-row: 4; display: flex; flex-wrap: wrap; justify-content: center; gap: 2px 12px; width: 100%; box-sizing: border-box; font-size: 10.5px; color: var(--hrc-text2); margin-top: 6px; padding-top: 6px; border-top: 1px solid var(--hrc-line); }
  .ft b { font-weight: 600; text-transform: uppercase; letter-spacing: .05em; font-size: 10px; }
  .ar { display: block; opacity: .35; } .ar.on { opacity: 1; } .ar:not(.on):not(.faint) path { display: none; } .ar.faint { opacity: .9; }
  .ar.l { transform: scaleX(-1); } .ar.v.u { transform: scaleY(-1); }
  .ar.on line { animation: flow 1.4s linear infinite; }
  @keyframes flow { to { stroke-dashoffset: -9; } }

  .hv .fa, .nv .fa { display: inline-flex; vertical-align: middle; margin-left: 2px; animation: soft 1.6s ease-in-out infinite; }
  .bar i { position: relative; overflow: hidden; }
  .bat.chg .bar i::after, .bat.dis .bar i::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,.5), transparent); }
  .bat.chg .bar i::after { transform: translateX(-100%); animation: sweepR 1.8s linear infinite; }
  .bat.dis .bar i::after { transform: translateX(100%); animation: sweepL 1.8s linear infinite; }
  .bar.nb { width: 56px; margin: 3px 0 2px; }
  .nd.live ha-icon { animation: soft 2s ease-in-out infinite; }
  @keyframes sweepR { to { transform: translateX(100%); } } @keyframes sweepL { to { transform: translateX(-100%); } }
  @keyframes soft { 50% { opacity: .5; } }

  .head.wxh { gap: 8px; flex-wrap: nowrap; } .head.wxh .hd { flex: 1 1 0; min-width: 0; }
  .wv { min-width: 0; } .wv .hv, .wv .hl { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .hd.wnd ha-icon { color: var(--acc); transition: transform .8s ease; } .hd.rain ha-icon, .hd.hum ha-icon { color: var(--hrc-open); }
  .head.en { margin-top: -2px; }
  .hd.hse ha-icon { color: var(--acc); }
  .bar.sb i { background: var(--hrc-light); } .bar.sb.done i { background: var(--hrc-ok); }

  /* Popups: Design der Room Tile Card */
  .overlay {
    position: fixed; inset: 0; z-index: 8; background: rgba(0,0,0,0.6);
    -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center; padding: 16px; box-sizing: border-box;
    color: var(--hrc-text); font-family: var(--hrc-font);
  }
  .dlg {
    width: min(400px, 100%); max-height: 80vh; overflow: auto; box-sizing: border-box;
    background: var(--hrc-dlg-bg); border: 1px solid color-mix(in srgb, var(--acc) 25%, transparent);
    border-radius: var(--hrc-radius); box-shadow: 0 10px 40px rgba(0,0,0,0.5); color: var(--hrc-text); padding: 16px; font-family: var(--hrc-font);
  }
  .dh { display: flex; align-items: center; gap: 8px; margin: -16px -16px 4px; padding: 16px 16px 10px; flex-wrap: wrap; position: sticky; top: -16px; z-index: 3; background: var(--hrc-dlg-bg); border-bottom: 1px solid var(--hrc-line); }
  .dh .t { flex: 1; font-size: 16px; font-weight: 600; min-width: 120px; }
  .btn { border: none; background: var(--hrc-surface); color: var(--hrc-text3); border-radius: 999px; padding: 6px 12px; font-size: 13px; cursor: pointer; font-family: inherit; }
  .sec { font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--acc); margin: 12px 4px 2px; }
  .row { display: flex; align-items: center; gap: 12px; padding: 10px 4px; border-top: 1px solid var(--hrc-line); flex-wrap: wrap; }
  .row .n { flex: 1; font-size: 14px; cursor: pointer; min-width: 100px; }
  .row .s, .s { font-size: 12px; color: var(--hrc-text2); margin-top: 2px; }
  .sw { width: 44px; height: 24px; border-radius: 999px; background: var(--hrc-surface2); position: relative; cursor: pointer; flex: none; }
  .sw::after { content: ''; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; transition: left 0.15s; }
  .sw.on { background: var(--acc); } .sw.on::after { left: 23px; }
  .ibs { display: flex; gap: 6px; flex: none; }
  .ib { width: 32px; height: 32px; border: none; border-radius: 50%; background: var(--hrc-surface); color: var(--hrc-text3); display: flex; align-items: center; justify-content: center; cursor: pointer; padding: 0; overflow: hidden; }
  .btn.big { flex: 1; padding: 16px 8px; font-size: 16px; font-weight: 600; border-radius: 16px; }
  .btn.arm { background: var(--hrc-alert); color: #fff; }
  .rng { width: 100%; accent-color: var(--acc); margin: 2px 0 0; }
  .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 6px; }
  [data-act]:focus-visible, [data-more]:focus-visible, .btn:focus-visible { outline: 2px solid var(--acc); outline-offset: 2px; border-radius: 8px; }
  ha-card.calm *, ha-card.calm ~ .overlay * { animation: none !important; transition: none !important; }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }

  .stack { display: flex; flex-direction: column; gap: 10px; }
  .stack > * { margin: 0 !important; }
  .sumwrap > .sum { margin: 0; }
  .ts-compact .tile { min-height: 72px; padding: 8px 4px; justify-content: center; }
  .ts-compact .lbl { display: none; }
  .ts-compact .ti { margin-top: 0; }
  .ts-compact .ti ha-icon { --mdc-icon-size: 34px; }
  .ts-wide .tile { flex-direction: row; min-height: 56px; padding: 8px 12px; gap: 12px; text-align: left; align-items: center; }
  .ts-wide .ti { flex: none; margin-top: 0; }
  .ts-wide .ti ha-icon { --mdc-icon-size: 32px; }
  .ts-wide .lbl { flex: 1; font-size: 13px; }
  .ts-wide .bdg { position: static; flex: none; }
  .ts-compact .grid.dense .tile { min-height: 64px; }
  .ts-wide .grid.dense .tile { min-height: 52px; }
  .tc-tint .tile.st-active, .tc-tint .tile.st-warn, .tc-tint .tile.st-alert { background: color-mix(in srgb, var(--tc) var(--tint, 18%), var(--hrc-surface)); }
  .tc-outline .tile { background: transparent; box-shadow: inset 0 0 0 1px var(--hrc-line); }
  .tc-outline .tile.st-active, .tc-outline .tile.st-warn, .tc-outline .tile.st-alert { box-shadow: inset 0 0 0 2px var(--tc); }
  .bs-none .bdg { display: none; }
  .bs-dot .tile .bdg { font-size: 0; padding: 0; width: 10px; height: 10px; top: 10px; right: 10px; background: var(--tc); }
  .bs-dot .tile.st-ok .bdg, .bs-dot .tile.st-idle .bdg, .bs-dot .tile.st-none .bdg { display: none; }
`;


/**
 * The illustrated map's plates and pins, in one place.
 *
 * --plate-fs / --plate-max (and the -m pair for the phone) are the one knob a map
 * sets for its own picture: a map whose labels have room takes the defaults, and a
 * map whose pins are packed sets a smaller plate until its labels are re-measured.
 *
 * Every grade's map is the same landscape component with its own picture, its own
 * twelve places and its own unit names, so the label styling lives here once: a
 * near-solid plate with full-contrast text, sized to read at arm's length on a 390
 * screen. --px and --py are per-pin nudges, measured against the map, that keep each
 * label on open ground clear of its own landmark and of its neighbours.
 */
export const MAP_CSS = `
        .um-wrap{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;background:#162f49}
        .um-scroll{position:relative;width:100%;aspect-ratio:1672/941;max-height:100%;overflow:hidden}
        .um-track{position:absolute;inset:0}
        .um-art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
        .um-art--tall{display:none}
        .u-pin{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:0;color:inherit;font:inherit;padding:0;cursor:pointer}
        .u-num{width:34px;height:34px;border-radius:9999px;display:grid;place-items:center;font-weight:900;font-size:15px;color:#020617;background:linear-gradient(#fef3c7,#f59e0b);border:2px solid #fffbeb;box-shadow:0 8px 20px rgba(0,0,0,.5)}
        .u-plate{background:rgba(9,16,30,.95);border:1.5px solid rgba(253,230,138,.9);border-radius:12px;padding:4px 9px;font-size:var(--plate-fs,12px);font-weight:900;max-width:var(--plate-max,128px);line-height:1.3;text-align:center;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.6);box-shadow:0 8px 20px rgba(0,0,0,.6)}
        .u-lock{opacity:.55;cursor:default}
        .u-lock .u-num{background:linear-gradient(#475569,#1e293b);color:#e2e8f0;border-color:#94a3b8}
        .u-hint{display:none}
        /* The number always sits on its landmark. On a phone the plate of a pin
           near an edge is nudged inwards, so a long unit name is not cut off. */
        .u-pin--edge .u-plate{transform:translate(48px,var(--py,0px))}
        .u-pin--edge-r .u-plate{transform:translate(-14px,var(--py,0px))}
        @media(max-width:700px){.u-plate{transform:translate(var(--px,0px),var(--py,0px))}}
        /* On a phone the number sits on its landmark and the plate is placed on open
           ground or sky beside it. --px is a delta from the pin's own edge rule, so a
           plate near an edge can be pulled further in than the edge rule alone. */
        @media(max-width:700px){.u-pin--edge .u-plate{transform:translate(calc(48px + var(--px,0px)),var(--py,0px))}}
        @media(max-width:700px){.u-pin--edge-r .u-plate{transform:translate(calc(-14px + var(--px,0px)),var(--py,0px))}}
        @media(max-width:700px){
          .um-scroll{position:absolute;inset:0;width:auto;aspect-ratio:auto;height:100%;max-height:none;overflow:hidden;display:flex;justify-content:center;direction:ltr}
          .um-track{position:relative;inset:auto;height:calc(100% - 50px);margin-top:50px;width:max-content}
          .um-art--wide{display:none}
          .um-art--tall{display:block;position:relative;inset:auto;width:auto;height:100%;max-width:none;object-fit:fill}
          .u-pin{left:var(--mx);top:var(--my)}
          .u-num{width:44px;height:44px;font-size:19px}
          .u-plate{font-size:var(--plate-fs-m,13px);max-width:var(--plate-max-m,120px);line-height:1.3;padding:3px 8px;background:rgba(9,16,30,.96)}
          .u-hint{display:grid;place-items:center;position:absolute;top:0;bottom:0;right:0;width:54px;background:linear-gradient(90deg,#02061700,#020617e0);color:#fde68a;pointer-events:none;animation:umHint 1.9s ease-in-out infinite}
        }
        @keyframes umHint{0%,100%{opacity:.45;transform:translateX(4px)}50%{opacity:1;transform:translateX(-4px)}}
        @media(prefers-reduced-motion:reduce){.u-hint{animation:none}}
      `;

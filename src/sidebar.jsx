// ============================================================
// SIDEBAR — 4 variants, now with About (5 nav items)
// ============================================================
const { useState, useEffect, useRef, useMemo } = React;

const NAV_ITEMS = [
  { id: "home",     label: "HOME",  code: "01" },
  { id: "projects", label: "WORK",  code: "02" },
  { id: "blog",     label: "BLOG",  code: "03" },
  { id: "about",    label: "ABOUT", code: "04" },
  { id: "contact",  label: "LINK",  code: "05" },
];

const N = NAV_ITEMS.length; // 5

const NavIcon = ({ name, size = 18 }) => {
  const props = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" };
  if (name === "home")     return (<svg {...props}><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>);
  if (name === "projects") return (<svg {...props}><rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/><path d="M7 7h.01M7 17h.01"/></svg>);
  if (name === "blog")     return (<svg {...props}><path d="M4 4h12a4 4 0 014 4v12H8a4 4 0 01-4-4V4z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>);
  if (name === "about")    return (<svg {...props}><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>);
  if (name === "contact")  return (<svg {...props}><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>);
  return null;
};

// ── V1: Glass pill, icon-only, expands on hover ──────────────
function SidebarGlass({ current, onNav }) {
  const [hovered, setHovered] = useState(false);
  return (
    <aside className="fixed top-1/2 right-6 -translate-y-1/2 z-50"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative">
        <div className="absolute inset-0 rounded-full blur-2xl bg-violet-500/20" />
        <div
          className="relative rounded-full border border-white/10 bg-black/40 backdrop-blur-xl px-2 py-3 flex flex-col gap-1 transition-all duration-500"
          style={{ width: hovered ? 168 : 56 }}
        >
          {NAV_ITEMS.map(item => {
            const active = current === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNav(item.id)}
                className="group relative h-10 flex items-center gap-3 px-2.5 rounded-full transition-all overflow-hidden"
                style={{
                  background: active ? "rgba(167,139,250,0.18)" : "transparent",
                  color: active ? "#c4b5fd" : "rgba(255,255,255,0.65)",
                }}
              >
                <span className="shrink-0 grid place-items-center w-6 h-6">
                  <NavIcon name={item.id} />
                </span>
                <span
                  className="text-[11px] tracking-[0.18em] font-medium whitespace-nowrap transition-opacity"
                  style={{ opacity: hovered ? 1 : 0 }}
                >
                  {item.label}
                </span>
                {active && <span className="absolute right-2 w-1 h-1 rounded-full bg-violet-300 shadow-[0_0_8px_rgba(196,181,253,0.9)]" />}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

// ── V2: Vertical timeline rail with dots ─────────────────────
function SidebarTimeline({ current, onNav }) {
  const idx = NAV_ITEMS.findIndex(i => i.id === current);
  const pct = (1 / N) * 100;
  return (
    <aside className="fixed top-1/2 right-8 -translate-y-1/2 z-50">
      <div className="relative flex flex-col items-end gap-8 py-4">
        <div className="absolute top-0 bottom-0 right-[19px] w-px bg-white/8" />
        <div
          className="absolute right-[19px] w-px bg-gradient-to-b from-violet-400 via-violet-400 to-transparent transition-all duration-700"
          style={{ top: 0, height: `${(idx + 1) * pct}%`, boxShadow: "0 0 12px rgba(167,139,250,0.7)" }}
        />
        {NAV_ITEMS.map((item, i) => {
          const active = current === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNav(item.id)}
              className="group relative flex items-center gap-4 text-right"
            >
              <span className={`text-[10px] tracking-[0.3em] font-mono transition-all ${active ? "text-violet-300 opacity-100" : "text-white/40 opacity-0 group-hover:opacity-100"}`}>
                {item.code} / {item.label}
              </span>
              <span
                className="relative grid place-items-center w-10 h-10 rounded-full transition-all"
                style={{
                  borderWidth: 1, borderStyle: "solid",
                  borderColor: active ? "rgba(167,139,250,0.7)" : "rgba(255,255,255,0.15)",
                  background:  active ? "rgba(167,139,250,0.12)" : "rgba(0,0,0,0.4)",
                  color:       active ? "#c4b5fd" : "rgba(255,255,255,0.6)",
                  boxShadow:   active ? "0 0 24px rgba(167,139,250,0.35)" : "none",
                }}
              >
                <NavIcon name={item.id} size={16} />
                {active && <span className="absolute inset-0 rounded-full animate-ping border border-violet-400/50" />}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

// ── V3: HUD panel with status indicators ─────────────────────
function SidebarHUD({ current, onNav }) {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <aside className="fixed top-6 right-6 bottom-6 z-50 flex flex-col">
      <div className="flex-1 w-[88px] rounded-2xl border border-violet-500/15 bg-gradient-to-b from-black/70 to-black/40 backdrop-blur-xl p-3 flex flex-col">
        <div className="border-b border-white/5 pb-3 mb-3">
          <div className="text-[8px] tracking-[0.25em] font-mono text-violet-300/80">SYS.NAV</div>
          <div className="mt-1 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
            <span className="text-[9px] font-mono text-white/50">ONLINE</span>
          </div>
        </div>
        <nav className="flex flex-col gap-1.5 mb-auto">
          {NAV_ITEMS.map(item => {
            const active = current === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNav(item.id)}
                className="group relative rounded-lg p-1.5 transition-all"
                style={{
                  background: active ? "rgba(167,139,250,0.15)" : "transparent",
                  border: active ? "1px solid rgba(167,139,250,0.4)" : "1px solid transparent",
                }}
              >
                <div className="flex flex-col items-center gap-1">
                  <div
                    className="grid place-items-center w-9 h-9 rounded-md border transition-colors"
                    style={{
                      borderColor: active ? "rgba(167,139,250,0.5)" : "rgba(255,255,255,0.08)",
                      color: active ? "#c4b5fd" : "rgba(255,255,255,0.55)",
                    }}
                  >
                    <NavIcon name={item.id} size={15} />
                  </div>
                  <span
                    className="text-[7px] tracking-[0.2em] font-mono"
                    style={{ color: active ? "#c4b5fd" : "rgba(255,255,255,0.4)" }}
                  >
                    {item.code}
                  </span>
                </div>
              </button>
            );
          })}
        </nav>
        <div className="border-t border-white/5 pt-3 mt-3 space-y-2">
          <div className="font-mono text-[8px] text-white/40 leading-tight">
            <div className="text-violet-300/70">TIME</div>
            <div className="text-white/70 tabular-nums">{now.toLocaleTimeString("en-US", { hour12: false })}</div>
          </div>
          <div className="font-mono text-[8px] text-white/40 leading-tight">
            <div className="text-violet-300/70">GEO</div>
            <div className="text-white/70">DHAKA</div>
          </div>
          <div className="h-1 w-full rounded-full bg-white/5 overflow-hidden">
            <div className="h-full w-[72%] bg-gradient-to-r from-violet-500 to-fuchsia-400" />
          </div>
        </div>
      </div>
    </aside>
  );
}

// ── V4: Minimal rotating numbers ─────────────────────────────
function SidebarNumbers({ current, onNav }) {
  const idx = NAV_ITEMS.findIndex(i => i.id === current);
  const pct = (1 / N) * 100;
  return (
    <aside className="fixed top-1/2 right-10 -translate-y-1/2 z-50">
      <div className="relative">
        <div className="flex flex-col gap-5 items-end">
          {NAV_ITEMS.map((item, i) => {
            const active = current === item.id;
            return (
              <button key={item.id} onClick={() => onNav(item.id)} className="group flex items-center gap-3">
                <span className={`text-[10px] tracking-[0.3em] font-mono uppercase transition-all duration-500 ${active ? "text-violet-300 translate-x-0 opacity-100" : "text-white/40 translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"}`}>
                  {item.label}
                </span>
                <div className="relative w-10 h-10 grid place-items-center">
                  <span
                    className="font-serif italic text-2xl transition-all duration-500"
                    style={{
                      color: active ? "#c4b5fd" : "rgba(255,255,255,0.3)",
                      transform: active ? "scale(1.4)" : "scale(1)",
                      textShadow: active ? "0 0 16px rgba(167,139,250,0.6)" : "none",
                    }}
                  >{item.code}</span>
                </div>
              </button>
            );
          })}
        </div>
        <div className="absolute -left-6 top-0 bottom-0 w-px overflow-hidden">
          <div
            className="absolute left-0 w-px bg-violet-400 transition-all duration-700"
            style={{ top: `${idx * pct}%`, height: `${pct}%`, boxShadow: "0 0 12px #a78bfa" }}
          />
          <div className="absolute inset-0 bg-white/8" />
        </div>
      </div>
    </aside>
  );
}

const SIDEBAR_VARIANTS = {
  glass:    { label: "Glass Pill",       component: SidebarGlass    },
  timeline: { label: "Timeline Rail",    component: SidebarTimeline },
  hud:      { label: "HUD Panel",        component: SidebarHUD      },
  numbers:  { label: "Roman Numerals",   component: SidebarNumbers  },
};

window.SIDEBAR_VARIANTS = SIDEBAR_VARIANTS;
window.NavIcon   = NavIcon;
window.NAV_ITEMS = NAV_ITEMS;

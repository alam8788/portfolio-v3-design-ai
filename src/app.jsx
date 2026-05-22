// ============================================================
// APP — routing, themes, DesignLab, Background Patterns
// ============================================================

// ── 5 Dark theme definitions ──────────────────────────────────
const THEMES = {
  charcoal: { label:"Soft Charcoal",  bg:"#08080d", surface:"#04040a", desc:"Deep charcoal · signature creamy accents"  },
  nordic:   { label:"Nordic Slate",   bg:"#071020", surface:"#040c18", desc:"Cool blue-grey · frosty premium vibe"       },
  obsidian: { label:"Total Obsidian", bg:"#000000", surface:"#030305", desc:"Pure jet black · maximum contrast"          },
  espresso: { label:"Warm Espresso",  bg:"#110905", surface:"#0a0503", desc:"Ultra-dark warm brown · earthy tone"        },
  cyber:    { label:"Matte Cyber",    bg:"#0f1114", surface:"#0a0c0f", desc:"Dark industrial grey · sharp definition"    },
};

// ══════════════════════════════════════════════════════════════
//  BACKGROUND PATTERN SYSTEM (5 styles: 3 static, 2 animated)
// ══════════════════════════════════════════════════════════════

// Style 1 — Stark Blueprint Grid: crisp intersecting lines
function PatternBlueprintGrid() {
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:1, overflow:"hidden" }}>
      {/* Main grid */}
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:"linear-gradient(rgba(167,139,250,0.065) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.065) 1px, transparent 1px)",
        backgroundSize:"56px 56px",
      }} />
      {/* Large grid overlay */}
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:"linear-gradient(rgba(167,139,250,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.1) 1px, transparent 1px)",
        backgroundSize:"280px 280px",
      }} />
      {/* Corner dot at intersections (via radial gradient) */}
      <div style={{
        position:"absolute", inset:0, opacity:0.4,
        backgroundImage:"radial-gradient(circle, rgba(196,181,253,0.35) 1px, transparent 1px)",
        backgroundSize:"56px 56px",
      }} />
    </div>
  );
}

// Style 2 — Minimalist Polka Dot Matrix: tiny cream dots
function PatternPolkaDotMatrix() {
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:1 }}>
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:"radial-gradient(circle, rgba(196,181,253,0.2) 1.2px, transparent 1.2px)",
        backgroundSize:"26px 26px",
      }} />
    </div>
  );
}

// Style 3 — Asymmetric Geometry: distant static abstract lines
function PatternAsymmetricGeometry() {
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:1, overflow:"hidden" }}>
      <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%" }} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        {/* Large diagonal lines */}
        <line x1="-200" y1="900" x2="1200" y2="-100" stroke="rgba(167,139,250,0.07)" strokeWidth="1"/>
        <line x1="200"  y1="900" x2="1600" y2="-100" stroke="rgba(167,139,250,0.05)" strokeWidth="1"/>
        <line x1="600"  y1="900" x2="2000" y2="-100" stroke="rgba(167,139,250,0.04)" strokeWidth="1"/>
        {/* Opposite direction */}
        <line x1="1640" y1="900" x2="240"  y2="-100" stroke="rgba(167,139,250,0.06)" strokeWidth="1"/>
        <line x1="1240" y1="900" x2="-160" y2="-100" stroke="rgba(167,139,250,0.04)" strokeWidth="1"/>
        {/* Geometric shapes deep in background */}
        <rect x="1100" y="600" width="400" height="400" fill="none" stroke="rgba(167,139,250,0.06)" strokeWidth="1" transform="rotate(18 1300 800)"/>
        <rect x="-100" y="-80" width="350" height="350" fill="none" stroke="rgba(167,139,250,0.05)" strokeWidth="1" transform="rotate(-12 75 95)"/>
        <circle cx="1380" cy="120" r="180" fill="none" stroke="rgba(167,139,250,0.05)" strokeWidth="1"/>
        <circle cx="60"   cy="780" r="140" fill="none" stroke="rgba(167,139,250,0.04)" strokeWidth="1"/>
        <polygon points="720,0 820,200 620,200" fill="none" stroke="rgba(167,139,250,0.05)" strokeWidth="1"/>
      </svg>
    </div>
  );
}

// Style 4 — Subtle Floating Dust: tiny particles drift upward
function PatternFloatingDust() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let particles = [];

    const init = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = Array.from({ length: 55 }, () => ({
        x:    Math.random() * canvas.width,
        y:    Math.random() * canvas.height,
        r:    Math.random() * 1.4 + 0.4,
        vy:  -(Math.random() * 0.35 + 0.08),
        vx:   (Math.random() - 0.5) * 0.18,
        a:    Math.random() * 0.28 + 0.06,
        life: Math.random() * 200,
      }));
    };

    init();
    window.addEventListener("resize", init);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.y   += p.vy;
        p.x   += p.vx;
        p.life++;
        if (p.y < -8) {
          p.y = canvas.height + 8;
          p.x = Math.random() * canvas.width;
        }
        const alpha = p.a * (0.5 + 0.5 * Math.sin(p.life * 0.025));
        ctx.globalAlpha = alpha;
        ctx.fillStyle   = "rgba(196,181,253,1)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", init); };
  }, []);

  return (
    <canvas ref={canvasRef} style={{ position:"fixed", inset:0, width:"100%", height:"100%", pointerEvents:"none", zIndex:1, opacity:0.7 }} />
  );
}

// Style 5 — Infinite Matrix Wave: smooth looping horizontal grid shift
function PatternMatrixWave() {
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:1, overflow:"hidden" }}>
      <div style={{
        position:"absolute",
        top:"-60px", left:"-60px", right:"-60px", bottom:"-60px",
        backgroundImage:"linear-gradient(rgba(167,139,250,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.055) 1px, transparent 1px)",
        backgroundSize:"58px 58px",
        animation:"matrixWave 5s linear infinite",
      }} />
      {/* Diagonal shimmer overlay */}
      <div style={{
        position:"absolute", inset:0,
        background:"linear-gradient(135deg, rgba(167,139,250,0.0) 0%, rgba(167,139,250,0.04) 25%, rgba(167,139,250,0.0) 50%, rgba(167,139,250,0.03) 75%, rgba(167,139,250,0.0) 100%)",
        backgroundSize:"200% 200%",
        animation:"matrixShimmer 8s ease-in-out infinite",
      }} />
      <style>{`
        @keyframes matrixWave    { 0% { transform:translate(0,0); } 100% { transform:translate(58px,0); } }
        @keyframes matrixShimmer { 0%,100% { background-position:0% 0%; } 50% { background-position:100% 100%; } }
      `}</style>
    </div>
  );
}

// ── Pattern registry ──────────────────────────────────────────
const BG_PATTERNS = {
  none:     { label:"None",                component: null                 },
  grid:     { label:"Blueprint Grid",      component: PatternBlueprintGrid },
  dots:     { label:"Polka Dot Matrix",    component: PatternPolkaDotMatrix },
  geometry: { label:"Asymmetric Geometry", component: PatternAsymmetricGeometry },
  dust:     { label:"Floating Dust",       component: PatternFloatingDust  },
  wave:     { label:"Infinite Matrix Wave",component: PatternMatrixWave    },
};

function BackgroundPattern({ kind }) {
  const entry = BG_PATTERNS[kind];
  if (!entry || !entry.component) return null;
  const Comp = entry.component;
  return <Comp />;
}

// ── Home page wrapper ─────────────────────────────────────────
function HomePage({ heroVariant, marqueeVariant, onNav }) {
  const Hero = window.HERO_VARIANTS[heroVariant].component;
  return (
    <div className="h-screen w-full relative" data-screen-label="Home">
      <Hero marquee={marqueeVariant} onNav={onNav} />
    </div>
  );
}

// ── DesignLab panel ───────────────────────────────────────────
function DesignLab({ tweaks, setTweak, panelOpen, setPanelOpen }) {
  const tabs = [
    { id:"hero",   label:"HERO"  },
    { id:"marquee",label:"MARQ"  },
    { id:"sidebar",label:"SIDE"  },
    { id:"trans",  label:"TX"    },
    { id:"cards",  label:"CRDS"  },
    { id:"blog",   label:"BLOG"  },
    { id:"about",  label:"ABOT"  },
    { id:"bg",     label:"BG"    },
    { id:"theme",  label:"THM"   },
  ];
  const [tab, setTab] = useState("hero");

  if (!panelOpen) {
    return (
      <button onClick={() => setPanelOpen(true)}
        className="fixed bottom-6 left-6 z-[200] group flex items-center gap-2 px-4 py-3 rounded-full bg-black/70 backdrop-blur-md border border-violet-400/30 text-white hover:border-violet-400/60 transition-all">
        <span className="relative">
          <span className="absolute inset-0 rounded-full bg-violet-400/40 animate-ping" />
          <span className="relative block w-2 h-2 rounded-full bg-violet-400" />
        </span>
        <span className="font-mono text-[11px] tracking-[0.25em] text-white/85 group-hover:text-violet-300 transition-colors">DESIGN_LAB</span>
      </button>
    );
  }

  const VBtn = ({ active, label, code, onClick }) => (
    <button onClick={onClick}
      className="text-left rounded-lg border p-3 transition-all"
      style={{
        borderColor: active ? "rgba(167,139,250,0.6)" : "rgba(255,255,255,0.08)",
        background:  active ? "rgba(167,139,250,0.12)" : "rgba(255,255,255,0.02)",
      }}>
      <div className="font-mono text-[9px] tracking-[0.25em] text-violet-300/70">{code}</div>
      <div className="text-sm mt-0.5" style={{ color: active ? "#c4b5fd" : "rgba(255,255,255,0.82)" }}>{label}</div>
    </button>
  );

  const SLabel = ({ children }) => (
    <div className="font-mono text-[9px] tracking-[0.25em] text-white/38 mb-2.5 mt-4 first:mt-0">{children}</div>
  );

  return (
    <div className="fixed bottom-6 left-6 z-[200] w-[368px] rounded-2xl border border-violet-400/20 bg-black/90 backdrop-blur-xl shadow-2xl shadow-black/60 overflow-hidden">

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/8">
        <div className="flex items-center gap-2">
          <span className="relative">
            <span className="absolute inset-0 rounded-full bg-violet-400/40 animate-ping" />
            <span className="relative block w-2 h-2 rounded-full bg-violet-400" />
          </span>
          <span className="font-mono text-[11px] tracking-[0.25em] text-violet-300">DESIGN_LAB</span>
        </div>
        <button onClick={() => setPanelOpen(false)} className="text-white/45 hover:text-white transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>

      {/* Tab bar — 9 tabs */}
      <div className="flex border-b border-white/8 overflow-x-auto" style={{ scrollbarWidth:"none" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className="flex-1 py-2.5 font-mono text-[8px] tracking-[0.12em] transition-colors shrink-0"
            style={{
              color:        tab === t.id ? "#c4b5fd" : "rgba(255,255,255,0.4)",
              borderBottom: tab === t.id ? "1px solid rgba(167,139,250,0.7)" : "1px solid transparent",
              background:   tab === t.id ? "rgba(167,139,250,0.06)" : "transparent",
              minWidth: 38,
            }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="p-4 max-h-[480px] overflow-y-auto">

        {/* HERO */}
        {tab === "hero" && (
          <div>
            <SLabel>HOME → ANIMATED_BACKGROUNDS</SLabel>
            <div className="grid grid-cols-1 gap-2">
              {["particles","glitch","aurora","orbits","rings"].map((k,i) => (
                <VBtn key={k} active={tweaks.heroVariant===k} code={`BG_${String(i+1).padStart(2,"0")}`} label={window.HERO_VARIANTS[k].label} onClick={() => setTweak({heroVariant:k})} />
              ))}
            </div>
            <SLabel>HOME → LAYOUT_VARIANTS</SLabel>
            <div className="grid grid-cols-1 gap-2">
              {[{key:"layoutA",code:"LYT_01",label:"Minimalist Typographic"},{key:"layoutB",code:"LYT_02",label:"Splitscreen + Image"},{key:"layoutC",code:"LYT_03",label:"Asymmetric Float"}].map(v => (
                <VBtn key={v.key} active={tweaks.heroVariant===v.key} code={v.code} label={v.label} onClick={() => setTweak({heroVariant:v.key})} />
              ))}
            </div>
          </div>
        )}

        {/* MARQUEE */}
        {tab === "marquee" && (
          <div>
            <SLabel>HOME → MARQUEE_STYLE</SLabel>
            <div className="grid grid-cols-1 gap-2">
              {Object.entries(window.MARQUEE_VARIANTS).map(([k,v],i) => (
                <VBtn key={k} active={tweaks.marqueeVariant===k} code={`MARQ_${String(i+1).padStart(2,"0")}`} label={v.label} onClick={() => setTweak({marqueeVariant:k})} />
              ))}
            </div>
          </div>
        )}

        {/* SIDEBAR */}
        {tab === "sidebar" && (
          <div>
            <SLabel>SIDEBAR_STYLE</SLabel>
            <div className="grid grid-cols-1 gap-2">
              {Object.entries(window.SIDEBAR_VARIANTS).map(([k,v],i) => (
                <VBtn key={k} active={tweaks.sidebarVariant===k} code={`SIDE_${String(i+1).padStart(2,"0")}`} label={v.label} onClick={() => setTweak({sidebarVariant:k})} />
              ))}
            </div>
          </div>
        )}

        {/* TRANSITIONS */}
        {tab === "trans" && (
          <div>
            <SLabel>PAGE_TRANSITION</SLabel>
            <div className="grid grid-cols-1 gap-2">
              {Object.entries(window.TRANSITION_VARIANTS).map(([k,v],i) => (
                <VBtn key={k} active={tweaks.transitionVariant===k} code={`TX_${String(i+1).padStart(2,"0")}`} label={v.label} onClick={() => setTweak({transitionVariant:k})} />
              ))}
            </div>
            <p className="mt-3 text-[10px] text-white/30 leading-relaxed font-mono">Click a sidebar nav item to preview the transition.</p>
          </div>
        )}

        {/* CARDS */}
        {tab === "cards" && (
          <div>
            <SLabel>PROJECTS → CARD_STYLE</SLabel>
            <div className="grid grid-cols-1 gap-2">
              {[{id:"v1",code:"CARD_01",label:"Orbital — gradient glow"},{id:"v2",code:"CARD_02",label:"Editorial — left accent"},{id:"v3",code:"CARD_03",label:"Terminal — JSON block"}].map(v => (
                <VBtn key={v.id} active={tweaks.cardVariant===v.id} code={v.code} label={v.label} onClick={() => setTweak({cardVariant:v.id})} />
              ))}
            </div>
            <SLabel>PROJECTS → MODAL_DETAIL_STYLE</SLabel>
            <div className="grid grid-cols-1 gap-2">
              {[{id:"d1",code:"DTAIL_01",label:"Split — visual + content"},{id:"d2",code:"DTAIL_02",label:"Stage — editorial strip"},{id:"d3",code:"DTAIL_03",label:"Terminal — README viewer"}].map(v => (
                <VBtn key={v.id} active={tweaks.cardDetailVariant===v.id} code={v.code} label={v.label} onClick={() => setTweak({cardDetailVariant:v.id})} />
              ))}
            </div>
          </div>
        )}

        {/* BLOG */}
        {tab === "blog" && (
          <div>
            <SLabel>BLOG → CARD_LAYOUT</SLabel>
            <div className="grid grid-cols-1 gap-2">
              {[{id:"b1",code:"BLOG_01",label:"Featured — hero + grid"},{id:"b2",code:"BLOG_02",label:"Chronicle — editorial rows"},{id:"b3",code:"BLOG_03",label:"Archive — numbered tiles"}].map(v => (
                <VBtn key={v.id} active={tweaks.blogCardVariant===v.id} code={v.code} label={v.label} onClick={() => setTweak({blogCardVariant:v.id})} />
              ))}
            </div>
            <SLabel>BLOG → DETAIL_STYLE</SLabel>
            <div className="grid grid-cols-1 gap-2">
              {[{id:"bd1",code:"BDTL_01",label:"Overlay — full screen"},{id:"bd2",code:"BDTL_02",label:"Column — sidebar panel"},{id:"bd3",code:"BDTL_03",label:"Reader — clean reading"}].map(v => (
                <VBtn key={v.id} active={tweaks.blogDetailVariant===v.id} code={v.code} label={v.label} onClick={() => setTweak({blogDetailVariant:v.id})} />
              ))}
            </div>
          </div>
        )}

        {/* ABOUT */}
        {tab === "about" && (
          <div>
            <SLabel>ABOUT → TECH_STACK_CARDS</SLabel>
            <div className="grid grid-cols-1 gap-2">
              {[
                {id:"s1",code:"STCK_01",label:"Glow-Border — perimeter accent"},
                {id:"s2",code:"STCK_02",label:"Frosted Glass — high contrast"},
                {id:"s3",code:"STCK_03",label:"Structural Blocks — stark border"},
                {id:"s4",code:"STCK_04",label:"Left-Accent Bars — color stripe"},
                {id:"s5",code:"STCK_05",label:"Floating Elevate — hover lift"},
              ].map(v => (
                <VBtn key={v.id} active={tweaks.aboutStackVariant===v.id} code={v.code} label={v.label} onClick={() => setTweak({aboutStackVariant:v.id})} />
              ))}
            </div>
            <SLabel>ABOUT → PAGE_LAYOUT</SLabel>
            <div className="grid grid-cols-1 gap-2">
              {[
                {id:"la",code:"LYAB_A",label:"Structure A — Timeline + Stack"},
                {id:"lb",code:"LYAB_B",label:"Structure B — Split + Tabs"},
                {id:"lc",code:"LYAB_C",label:"Structure C — Asymmetric Rows"},
              ].map(v => (
                <VBtn key={v.id} active={tweaks.aboutLayoutVariant===v.id} code={v.code} label={v.label} onClick={() => setTweak({aboutLayoutVariant:v.id})} />
              ))}
            </div>
          </div>
        )}

        {/* BACKGROUND PATTERNS */}
        {tab === "bg" && (
          <div>
            <SLabel>GLOBAL → BACKGROUND_PATTERN</SLabel>
            <div className="grid grid-cols-1 gap-2">
              {[
                {id:"none",     code:"PAT_00",label:"Off — no pattern"},
                {id:"grid",     code:"PAT_01",label:"Blueprint Grid (static)"},
                {id:"dots",     code:"PAT_02",label:"Polka Dot Matrix (static)"},
                {id:"geometry", code:"PAT_03",label:"Asymmetric Geometry (static)"},
                {id:"dust",     code:"PAT_04",label:"Floating Dust (animated)"},
                {id:"wave",     code:"PAT_05",label:"Infinite Matrix Wave (animated)"},
              ].map(v => (
                <VBtn key={v.id} active={tweaks.bgPattern===v.id} code={v.code} label={v.label} onClick={() => setTweak({bgPattern:v.id})} />
              ))}
            </div>
            <p className="mt-3 font-mono text-[9px] text-white/28 leading-relaxed">
              Patterns render above page background at low opacity — subtly texture without obscuring content.
            </p>
          </div>
        )}

        {/* THEME */}
        {tab === "theme" && (
          <div>
            <SLabel>GLOBAL_DARK_THEME</SLabel>
            <div className="grid grid-cols-1 gap-2">
              {Object.entries(THEMES).map(([k,v],i) => {
                const active = (tweaks.theme || "charcoal") === k;
                return (
                  <button key={k} onClick={() => setTweak({theme:k})}
                    className="text-left rounded-lg border p-3 transition-all flex items-center gap-3"
                    style={{ borderColor: active ? "rgba(167,139,250,0.6)" : "rgba(255,255,255,0.08)", background: active ? "rgba(167,139,250,0.12)" : "rgba(255,255,255,0.02)" }}>
                    <div className="shrink-0 w-8 h-8 rounded-lg border border-white/15 relative overflow-hidden" style={{ background:v.bg }}>
                      <div className="absolute bottom-0 right-0 w-4 h-4 rounded-tl-lg" style={{ background:"rgba(167,139,250,0.45)" }} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[9px] tracking-[0.25em] text-violet-300/70 mb-0.5">THEME_{String(i+1).padStart(2,"0")}</div>
                      <div className="text-sm font-medium" style={{ color: active ? "#c4b5fd" : "rgba(255,255,255,0.85)" }}>{v.label}</div>
                      <div className="font-mono text-[9px] text-white/30 mt-0.5 truncate">{v.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-white/8 font-mono text-[9px] tracking-[0.2em] text-white/35 flex justify-between">
        <span>v3.0 // mahabub.dev</span>
        <span className="text-violet-300/65">LIVE_EDIT</span>
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────
function App() {
  const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
    "heroVariant": "particles",
    "marqueeVariant": "wiggle",
    "sidebarVariant": "glass",
    "transitionVariant": "curtain",
    "cardVariant": "v1",
    "cardDetailVariant": "d1",
    "blogCardVariant": "b1",
    "blogDetailVariant": "bd1",
    "aboutStackVariant": "s1",
    "aboutLayoutVariant": "la",
    "bgPattern": "none",
    "theme": "charcoal"
  }/*EDITMODE-END*/;

  const [tweaks, _setTweak] = window.useTweaks
    ? window.useTweaks(TWEAK_DEFAULTS)
    : [TWEAK_DEFAULTS, () => {}];

  const setTweak = (key, val) => {
    if (typeof key === "object") _setTweak(key);
    else _setTweak({ [key]: val });
  };

  const [page,    setPage]    = useState("home");
  const [labOpen, setLabOpen] = useState(true);

  const themeKey = tweaks.theme || "charcoal";
  const theme    = THEMES[themeKey] || THEMES.charcoal;

  // Inject theme CSS overrides
  useEffect(() => {
    let el = document.getElementById("__theme-inject");
    if (!el) { el = document.createElement("style"); el.id = "__theme-inject"; document.head.appendChild(el); }
    el.textContent = `
      html, body, #root          { background: ${theme.bg} !important; }
      #__boot                    { background: ${theme.bg} !important; }
      .bg-\\[\\#08080d\\]        { background-color: ${theme.bg}      !important; }
      .bg-\\[\\#04040a\\]        { background-color: ${theme.surface} !important; }
      .bg-\\[\\#030308\\]        { background-color: ${theme.surface} !important; }
      [data-theme-page]          { background: ${theme.bg}            !important; }
    `;
  }, [themeKey]);

  const Sidebar = window.SIDEBAR_VARIANTS[tweaks.sidebarVariant].component;

  const renderPage = () => {
    switch (page) {
      case "home":     return <HomePage heroVariant={tweaks.heroVariant} marqueeVariant={tweaks.marqueeVariant} onNav={setPage} />;
      case "projects": return <window.ProjectsPage cardVariant={tweaks.cardVariant} cardDetailVariant={tweaks.cardDetailVariant} />;
      case "blog":     return <window.BlogPage blogCardVariant={tweaks.blogCardVariant} blogDetailVariant={tweaks.blogDetailVariant} />;
      case "about":    return <window.AboutPage stackVariant={tweaks.aboutStackVariant} layoutVariant={tweaks.aboutLayoutVariant} />;
      case "contact":  return <window.ContactPage />;
      default:         return null;
    }
  };

  return (
    <div className="relative w-full min-h-screen text-white overflow-x-hidden"
      style={{ background: theme.bg, fontFamily:"'Inter', system-ui, sans-serif" }}>

      {/* Background pattern layer — fixed, pointer-events none, z-index 1 */}
      <BackgroundPattern kind={tweaks.bgPattern} />

      {/* Page content — z-index 2 to sit above pattern */}
      <div style={{ position:"relative", zIndex:2 }}>
        <window.PageTransition pageKey={page} kind={tweaks.transitionVariant}>
          {renderPage()}
        </window.PageTransition>
      </div>

      {/* Sidebar and DesignLab always above everything */}
      <div style={{ position:"relative", zIndex:50 }}>
        <Sidebar current={page} onNav={setPage} />
      </div>

      <DesignLab tweaks={tweaks} setTweak={setTweak} panelOpen={labOpen} setPanelOpen={setLabOpen} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

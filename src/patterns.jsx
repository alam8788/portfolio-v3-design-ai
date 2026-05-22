// ============================================================
// BACKGROUND PATTERNS — 6 variants, all theme-aware
// z-index: 1 always | content: z-index 2 | cursors: z-index 9999
// ============================================================

// ── helpers ──────────────────────────────────────────────────
function patternRgba(theme, alpha) {
  const rgb = theme && theme.primaryRgb ? theme.primaryRgb : "167,139,250";
  return "rgba(" + rgb + "," + alpha + ")";
}

// ── PAT_01: Blueprint Grid (static) ──────────────────────────
function PatternBlueprintGrid({ theme }) {
  const g = patternRgba(theme, 0.18);
  const g2 = patternRgba(theme, 0.28);
  const d = patternRgba(theme, 0.22);
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:1, overflow:"hidden" }}>
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:"linear-gradient(" + g + " 1px, transparent 1px), linear-gradient(90deg, " + g + " 1px, transparent 1px)",
        backgroundSize:"56px 56px",
      }} />
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:"linear-gradient(" + g2 + " 1px, transparent 1px), linear-gradient(90deg, " + g2 + " 1px, transparent 1px)",
        backgroundSize:"280px 280px",
      }} />
      <div style={{
        position:"absolute", inset:0, opacity:0.55,
        backgroundImage:"radial-gradient(circle, " + d + " 1.2px, transparent 1.2px)",
        backgroundSize:"56px 56px",
      }} />
    </div>
  );
}

// ── PAT_02: Polka Dot Matrix (static) ────────────────────────
function PatternPolkaDotMatrix({ theme }) {
  const d = patternRgba(theme, 0.22);
  const d2 = patternRgba(theme, 0.12);
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:1 }}>
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:"radial-gradient(circle, " + d + " 1.5px, transparent 1.5px)",
        backgroundSize:"28px 28px",
      }} />
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:"radial-gradient(circle, " + d2 + " 1px, transparent 1px)",
        backgroundSize:"14px 14px",
        backgroundPosition:"7px 7px",
      }} />
    </div>
  );
}

// ── PAT_03: Asymmetric Geometry (static) ─────────────────────
function PatternAsymmetricGeometry({ theme }) {
  const s = patternRgba(theme, 0.10);
  const s2 = patternRgba(theme, 0.07);
  const s3 = patternRgba(theme, 0.05);
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:1, overflow:"hidden" }}>
      <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%" }} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <line x1="-200" y1="900" x2="1200" y2="-100" stroke={s} strokeWidth="1"/>
        <line x1="200"  y1="900" x2="1600" y2="-100" stroke={s2} strokeWidth="1"/>
        <line x1="600"  y1="900" x2="2000" y2="-100" stroke={s3} strokeWidth="1"/>
        <line x1="1640" y1="900" x2="240"  y2="-100" stroke={s} strokeWidth="1"/>
        <line x1="1240" y1="900" x2="-160" y2="-100" stroke={s2} strokeWidth="1"/>
        <rect x="1100" y="600" width="400" height="400" fill="none" stroke={s2} strokeWidth="1" transform="rotate(18 1300 800)"/>
        <rect x="-100" y="-80" width="350" height="350" fill="none" stroke={s3} strokeWidth="1" transform="rotate(-12 75 95)"/>
        <circle cx="1380" cy="120" r="180" fill="none" stroke={s2} strokeWidth="1"/>
        <circle cx="60"   cy="780" r="140" fill="none" stroke={s3} strokeWidth="1"/>
        <polygon points="720,0 820,200 620,200" fill="none" stroke={s} strokeWidth="1"/>
      </svg>
    </div>
  );
}

// ── PAT_04: Floating Dust (animated canvas) ───────────────────
function PatternFloatingDust({ theme }) {
  const canvasRef = useRef(null);
  const rgb = theme && theme.primaryRgb ? theme.primaryRgb : "196,181,253";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let particles = [];

    const init = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = Array.from({ length: 65 }, () => ({
        x:    Math.random() * canvas.width,
        y:    Math.random() * canvas.height,
        r:    Math.random() * 1.5 + 0.4,
        vy:  -(Math.random() * 0.4 + 0.1),
        vx:   (Math.random() - 0.5) * 0.2,
        a:    Math.random() * 0.32 + 0.08,
        life: Math.random() * 200,
      }));
    };

    init();
    window.addEventListener("resize", init);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.y += p.vy; p.x += p.vx; p.life++;
        if (p.y < -8) { p.y = canvas.height + 8; p.x = Math.random() * canvas.width; }
        const alpha = p.a * (0.5 + 0.5 * Math.sin(p.life * 0.025));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = "rgba(" + rgb + ",1)";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", init); };
  }, [rgb]);

  return (
    <canvas ref={canvasRef} style={{ position:"fixed", inset:0, width:"100%", height:"100%", pointerEvents:"none", zIndex:1, opacity:0.75 }} />
  );
}

// ── PAT_05: Infinite Matrix Wave (animated) ───────────────────
function PatternMatrixWave({ theme }) {
  const g = patternRgba(theme, 0.08);
  const id = "mw-" + (theme ? theme.primaryRgb.replace(/,/g,"") : "default");
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:1, overflow:"hidden" }}>
      <style>{`
        @keyframes ${id}-wave    { 0% { transform:translate(0,0); } 100% { transform:translate(58px,0); } }
        @keyframes ${id}-shimmer { 0%,100% { opacity:0.03; } 50% { opacity:0.07; } }
      `}</style>
      <div style={{
        position:"absolute", top:"-60px", left:"-60px", right:"-60px", bottom:"-60px",
        backgroundImage:"linear-gradient(" + g + " 1px, transparent 1px), linear-gradient(90deg, " + g + " 1px, transparent 1px)",
        backgroundSize:"58px 58px",
        animation: id + "-wave 5s linear infinite",
      }} />
      <div style={{
        position:"absolute", inset:0,
        background: "linear-gradient(135deg, transparent 0%, " + patternRgba(theme, 0.05) + " 50%, transparent 100%)",
        animation: id + "-shimmer 8s ease-in-out infinite",
      }} />
    </div>
  );
}

// ── PAT_06: Isometric Grid (new, static) ─────────────────────
function PatternIsometricGrid({ theme }) {
  const s = patternRgba(theme, 0.18);
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:1, overflow:"hidden" }}>
      <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%" }}>
        <defs>
          <pattern id="iso-grid" x="0" y="0" width="80" height="46" patternUnits="userSpaceOnUse">
            {/* Down-right diagonal */}
            <line x1="0"  y1="0"  x2="40" y2="23" stroke={s} strokeWidth="0.6" />
            <line x1="40" y1="23" x2="80" y2="0"  stroke={s} strokeWidth="0.6" />
            <line x1="0"  y1="46" x2="40" y2="23" stroke={s} strokeWidth="0.6" />
            <line x1="40" y1="23" x2="80" y2="46" stroke={s} strokeWidth="0.6" />
            {/* Horizontal */}
            <line x1="0" y1="23" x2="80" y2="23" stroke={s} strokeWidth="0.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#iso-grid)" />
      </svg>
      {/* Vignette fade at edges */}
      <div style={{
        position:"absolute", inset:0,
        background:"radial-gradient(ellipse 90% 90% at center, transparent 40%, rgba(0,0,0,0.7) 100%)",
      }} />
    </div>
  );
}

// ── PAT_07: Radial Dot Bloom (new, static) ───────────────────
function PatternRadialDotBloom({ theme }) {
  const d = patternRgba(theme, 0.28);
  const d2 = patternRgba(theme, 0.15);
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:1 }}>
      {/* Center-concentrated bloom */}
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:"radial-gradient(circle, " + d + " 1.5px, transparent 1.5px)",
        backgroundSize:"30px 30px",
        maskImage:"radial-gradient(ellipse 75% 75% at center, black 0%, transparent 65%)",
        WebkitMaskImage:"radial-gradient(ellipse 75% 75% at center, black 0%, transparent 65%)",
      }} />
      {/* Sparse outer ring */}
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:"radial-gradient(circle, " + d2 + " 1px, transparent 1px)",
        backgroundSize:"40px 40px",
        backgroundPosition:"20px 20px",
        maskImage:"radial-gradient(ellipse 85% 85% at center, transparent 40%, black 65%, transparent 95%)",
        WebkitMaskImage:"radial-gradient(ellipse 85% 85% at center, transparent 40%, black 65%, transparent 95%)",
      }} />
    </div>
  );
}

// ── PAT_08: Diagonal Crosshatch (new, static) ────────────────
function PatternDiagonalCrosshatch({ theme }) {
  const h = patternRgba(theme, 0.15);
  const h2 = patternRgba(theme, 0.08);
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:1, overflow:"hidden" }}>
      <div style={{
        position:"absolute", inset:"-50px",
        backgroundImage:
          "linear-gradient(45deg, " + h + " 1px, transparent 1px), " +
          "linear-gradient(-45deg, " + h + " 1px, transparent 1px)",
        backgroundSize:"44px 44px",
      }} />
      {/* Finer secondary layer, offset */}
      <div style={{
        position:"absolute", inset:"-50px",
        backgroundImage:
          "linear-gradient(45deg, " + h2 + " 0.5px, transparent 0.5px), " +
          "linear-gradient(-45deg, " + h2 + " 0.5px, transparent 0.5px)",
        backgroundSize:"22px 22px",
        backgroundPosition:"11px 11px",
      }} />
      {/* Center fade */}
      <div style={{
        position:"absolute", inset:0,
        background:"radial-gradient(ellipse 60% 60% at center, rgba(0,0,0,0.45) 0%, transparent 70%)",
      }} />
    </div>
  );
}

// ── Pattern registry + selector ──────────────────────────────
const BG_PATTERNS = {
  none:        { label:"None",                  component: null                    },
  grid:        { label:"Blueprint Grid",        component: PatternBlueprintGrid    },
  dots:        { label:"Polka Dot Matrix",       component: PatternPolkaDotMatrix   },
  geometry:    { label:"Asymmetric Geometry",   component: PatternAsymmetricGeometry },
  dust:        { label:"Floating Dust",         component: PatternFloatingDust     },
  wave:        { label:"Matrix Wave",           component: PatternMatrixWave       },
  isometric:   { label:"Isometric Grid",        component: PatternIsometricGrid    },
  bloom:       { label:"Radial Dot Bloom",      component: PatternRadialDotBloom   },
  crosshatch:  { label:"Diagonal Crosshatch",   component: PatternDiagonalCrosshatch },
};

function BackgroundPattern({ kind, theme }) {
  const entry = BG_PATTERNS[kind];
  if (!entry || !entry.component) return null;
  const Comp = entry.component;
  return <Comp theme={theme} />;
}

window.BG_PATTERNS       = BG_PATTERNS;
window.BackgroundPattern = BackgroundPattern;

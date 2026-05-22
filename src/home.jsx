// ============================================================
// HOME PAGE — Hero variants (5 original) + Layout variants (3 new)
// ============================================================

// ---------- ANIMATED BACKGROUNDS ----------

function ParticleField({ density = 1 }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf, particles = [];
    const init = () => {
      const w = (canvas.width  = canvas.offsetWidth  * devicePixelRatio);
      const h = (canvas.height = canvas.offsetHeight * devicePixelRatio);
      const count = Math.floor((w * h) / (28000 / density));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.3, a: Math.random() * 0.6 + 0.2,
      }));
    };
    init();
    window.addEventListener("resize", init);
    const tick = () => {
      const w = canvas.width, h = canvas.height;
      ctx.fillStyle = "rgba(10,10,18,0.18)";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120 * devicePixelRatio) {
            ctx.strokeStyle = `rgba(167,139,250,${(1 - d / (120 * devicePixelRatio)) * 0.18})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(196,181,253,${p.a})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", init); };
  }, [density]);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full" />;
}

function GridScanlines() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 opacity-40" style={{
        backgroundImage: "linear-gradient(rgba(167,139,250,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.08) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
        maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
      }} />
      <div className="absolute left-0 right-0 h-[3px] opacity-60" style={{
        background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.9), transparent)",
        animation: "scanY 6s linear infinite",
        boxShadow: "0 0 24px rgba(167,139,250,0.6)",
      }} />
      <style>{`@keyframes scanY { 0% { top: -10%; } 100% { top: 110%; } }`}</style>
    </div>
  );
}

function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 6 }).map((_, i) => {
        const size = 200 + Math.random() * 320;
        return (
          <div key={i} className="absolute rounded-full" style={{
            width: size, height: size,
            left: `${(i * 17 + 10) % 80}%`, top: `${(i * 23 + 5) % 70}%`,
            background: i % 2 === 0 ? "radial-gradient(circle, rgba(167,139,250,0.25), transparent 60%)" : "radial-gradient(circle, rgba(139,92,246,0.18), transparent 60%)",
            filter: "blur(40px)",
            animation: `float${i % 3} ${15 + i * 3}s ease-in-out infinite`,
          }} />
        );
      })}
      <style>{`
        @keyframes float0 { 0%,100% { transform:translate(0,0); } 50% { transform:translate(40px,-30px); } }
        @keyframes float1 { 0%,100% { transform:translate(0,0); } 50% { transform:translate(-50px,40px); } }
        @keyframes float2 { 0%,100% { transform:translate(0,0); } 50% { transform:translate(30px,50px); } }
      `}</style>
    </div>
  );
}

function GeometricOrbits() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="strokeGrad" x1="0" x2="1">
            <stop offset="0" stopColor="#a78bfa" stopOpacity="0.5" />
            <stop offset="1" stopColor="#a78bfa" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[18, 28, 38, 48].map((r, i) => (
          <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="url(#strokeGrad)" strokeWidth="0.08"
            strokeDasharray={`${2 + i} ${1 + i}`}
            style={{ transformOrigin: "50px 50px", animation: `spinO ${20 + i * 8}s linear ${i % 2 ? "reverse" : ""} infinite` }} />
        ))}
      </svg>
      {[0,1,2,3,4].map(i => (
        <div key={i} className="absolute left-1/2 top-1/2 origin-center" style={{ width:12, height:12, animation:`spinShape ${18+i*4}s linear ${i%2?"reverse":""} infinite`, transform:"translate(-50%,-50%)" }}>
          <div className="absolute" style={{ width:8, height:8, left:180+i*60, top:0, background:i%3===0?"transparent":"rgba(167,139,250,0.7)", border:"1px solid rgba(167,139,250,0.8)", transform:i%2?"rotate(45deg)":"none", borderRadius:i===2?"50%":0, boxShadow:"0 0 12px rgba(167,139,250,0.5)" }} />
        </div>
      ))}
      <style>{`
        @keyframes spinShape { from{transform:translate(-50%,-50%) rotate(0)} to{transform:translate(-50%,-50%) rotate(360deg)} }
        @keyframes spinO     { from{transform:rotate(0)} to{transform:rotate(360deg)} }
      `}</style>
    </div>
  );
}

function PulsingRings() {
  return (
    <div className="absolute inset-0 grid place-items-center pointer-events-none overflow-hidden">
      <div className="relative">
        {[0,1,2,3,4].map(i => (
          <div key={i} className="absolute left-1/2 top-1/2 rounded-full border border-violet-400/40"
            style={{ width:240, height:240, transform:"translate(-50%,-50%)", animation:`pulseRing 4s ease-out ${i*0.8}s infinite` }} />
        ))}
      </div>
      <style>{`
        @keyframes pulseRing {
          0%   { width:200px; height:200px; opacity:.8; border-color:rgba(167,139,250,.7); }
          100% { width:1400px; height:1400px; opacity:0; border-color:rgba(167,139,250,0); }
        }
      `}</style>
    </div>
  );
}

// ---------- MARQUEE VARIANTS ----------
function MarqueeWiggle() {
  const chars = ("JUNIOR FULL STACK DEVELOPER" + "   ✦   ").split("");
  return (
    <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none select-none" style={{ height:"clamp(120px,18vh,220px)" }}>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />
      <div className="absolute bottom-0 left-0 flex whitespace-nowrap" style={{ animation:"marqueeR 22s linear infinite" }}>
        {Array.from({length:6}).map((_,j) => (
          <span key={j} className="flex">
            {chars.map((c,i) => (
              <span key={`${j}-${i}`} className="font-black leading-none" style={{
                fontSize:"clamp(64px,11vh,140px)", WebkitTextStroke:"1.5px rgba(196,181,253,0.85)",
                color:"transparent", display:"inline-block", margin:"0 0.05em",
  
                fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.02em",
              }}>{c===" "?"\u00A0":c}</span>
            ))}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marqueeR { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes bob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
      `}</style>
    </div>
  );
}

function MarqueeGlitch() {
  const text = "JUNIOR FULL STACK DEVELOPER  •  ";
  return (
    <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none select-none" style={{ height:"clamp(120px,18vh,200px)" }}>
      <div className="relative h-full flex items-end">
        <div className="flex whitespace-nowrap" style={{ animation:"marqueeR 18s linear infinite" }}>
          {Array.from({length:8}).map((_,j) => (
            <div key={j} className="relative" style={{ padding:"0 0.3em" }}>
              <span className="absolute inset-0 font-black" style={{ fontSize:"clamp(60px,10vh,120px)", color:"rgba(236,72,153,0.85)", transform:"translate(-3px,0)", fontFamily:"'Space Grotesk',sans-serif", mixBlendMode:"screen", animation:"glitchR 3.2s infinite steps(1)", letterSpacing:"-0.02em" }}>{text}</span>
              <span className="absolute inset-0 font-black" style={{ fontSize:"clamp(60px,10vh,120px)", color:"rgba(34,211,238,0.85)", transform:"translate(3px,0)", fontFamily:"'Space Grotesk',sans-serif", mixBlendMode:"screen", animation:"glitchG 3.2s infinite steps(1)", letterSpacing:"-0.02em" }}>{text}</span>
              <span className="relative font-black" style={{ fontSize:"clamp(60px,10vh,120px)", color:"rgba(255,255,255,0.95)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.02em" }}>{text}</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes glitchR { 0%,90%,100%{transform:translate(-3px,0)} 92%{transform:translate(-8px,2px)} 94%{transform:translate(-2px,-3px)} 96%{transform:translate(-12px,1px)} }
        @keyframes glitchG { 0%,88%,100%{transform:translate(3px,0)} 91%{transform:translate(9px,-2px)} 93%{transform:translate(2px,3px)} 95%{transform:translate(11px,-1px)} }
      `}</style>
    </div>
  );
}

function MarqueeGradient() {
  const text = "JUNIOR FULL STACK DEVELOPER  ◆  ";
  return (
    <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none select-none" style={{ height:"clamp(120px,18vh,200px)" }}>
      <div className="absolute bottom-0 left-0 flex whitespace-nowrap items-end" style={{ animation:"marqueeR 20s linear infinite" }}>
        {Array.from({length:8}).map((_,j) => (
          <span key={j} className="font-black leading-none" style={{
            fontSize:"clamp(60px,10vh,130px)", fontFamily:"'Space Grotesk',sans-serif",
            backgroundImage:"linear-gradient(90deg,#c4b5fd,#a78bfa,#6366f1,#a78bfa,#c4b5fd)",
            backgroundSize:"200% 100%", WebkitBackgroundClip:"text", backgroundClip:"text",
            color:"transparent", WebkitTextStroke:"1px rgba(167,139,250,0.4)",
            padding:"0 0.1em", animation:"gradShift 4s linear infinite", letterSpacing:"-0.02em",
          }}>{text}</span>
        ))}
      </div>
      <style>{`@keyframes gradShift { from{background-position:0% 0} to{background-position:200% 0} }`}</style>
    </div>
  );
}

function MarqueeMixed() {
  const text = "JUNIOR FULL STACK DEVELOPER ".split("");
  return (
    <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none select-none" style={{ height:"clamp(120px,18vh,200px)" }}>
      <div className="absolute bottom-2 left-0 flex whitespace-nowrap items-end" style={{ animation:"marqueeR 24s linear infinite" }}>
        {Array.from({length:10}).map((_,j) => (
          <span key={j} className="flex items-end">
            {text.map((c,i) => {
              const mode = (i+j) % 4;
              const styles = {
                0: { color:"#fff", WebkitTextStroke:"0" },
                1: { color:"transparent", WebkitTextStroke:"1.4px rgba(255,255,255,0.85)" },
                2: { color:"#a78bfa", WebkitTextStroke:"0" },
                3: { color:"transparent", WebkitTextStroke:"1.4px rgba(167,139,250,0.7)" },
              }[mode];
              const sizes = [1, 0.78, 1.05, 0.86];
              return (
                <span key={`${j}-${i}`} className="font-black leading-none" style={{
                  fontSize:`calc(clamp(60px,10vh,130px) * ${sizes[(i+j)%4]})`,
                  fontFamily:"'Space Grotesk',sans-serif", margin:"0 0.04em", letterSpacing:"-0.03em", ...styles,
                }}>{c===" "?"\u00A0":c}</span>
              );
            })}
            <span className="mx-2 text-violet-300/70" style={{ fontSize:"clamp(40px,7vh,80px)" }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const MARQUEE_VARIANTS = {
  wiggle:   { label: "Outline + Wave Bob",   component: MarqueeWiggle   },
  glitch:   { label: "RGB Split / Glitch",   component: MarqueeGlitch   },
  gradient: { label: "Gradient Flow",        component: MarqueeGradient },
  mixed:    { label: "Mixed Sizes",          component: MarqueeMixed    },
};

// ---------- HERO PHOTO ----------
function HeroPhoto({ effect = "none" }) {
  return (
    <div className="relative w-full h-full grid place-items-center">
      <img src="assets/photo.png" alt="Mohammad Mahabub Alam"
        className="relative z-10 object-contain"
        style={{ height:"min(82vh,720px)", maxWidth:"70%",
          filter:(effect==="duotone"?"grayscale(100%) contrast(1.05) brightness(0.95)":"none")+" drop-shadow(0 30px 80px rgba(0,0,0,0.7))" }} />
      <div className="absolute inset-0 pointer-events-none" style={{
        background:"radial-gradient(ellipse at center, transparent 30%, rgba(10,10,18,0.6) 80%)",
      }} />
    </div>
  );
}

// ---------- HERO NAME BLOCK ----------
function HeroNameBlock({ variant = "default" }) {
  if (variant === "hud") return (
    <>
      <div className="absolute top-8 left-8 z-30 font-mono text-[10px] tracking-[0.25em] text-violet-300/80 space-y-1">
        <div>◆ MAHABUB.SYS</div>
        <div className="text-white/40">VER 3.0 // ACTIVE</div>
      </div>
      <div className="absolute top-1/2 -translate-y-1/2 left-8 z-30 max-w-[28%]">
        <div className="font-mono text-[10px] tracking-[0.3em] text-violet-300 mb-3">IDENTITY ▌</div>
        <h1 className="font-black leading-[0.9] text-white" style={{ fontSize:"clamp(40px,5.4vw,86px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.03em" }}>
          MOHAMMAD<br/>
          <span style={{ color:"transparent", WebkitTextStroke:"1.5px rgba(196,181,253,0.9)" }}>MAHABUB</span><br/>
          ALAM<span className="text-violet-400">.</span>
        </h1>
        <div className="mt-6 font-mono text-[11px] text-white/50 space-y-1.5">
          <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399] animate-pulse"/> AVAILABLE FOR HIRE</div>
          <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-violet-400"/> DHAKA, BANGLADESH</div>
        </div>
      </div>
    </>
  );
  if (variant === "orbit") return (
    <>
      <div className="absolute top-8 left-8 z-30 font-mono text-[10px] tracking-[0.3em] text-violet-300/80">◇ MAHABUB</div>
      <div className="absolute top-1/2 -translate-y-1/2 left-8 z-30 max-w-[30%]">
        <div className="font-mono text-[10px] tracking-[0.4em] text-violet-300/80 mb-4">— PORTFOLIO / 2024</div>
        <h1 className="font-light leading-[0.95] text-white" style={{ fontSize:"clamp(36px,4.6vw,76px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.02em" }}>
          <span className="block opacity-60">Mohammad</span>
          <span className="block font-black">Mahabub<br/>Alam</span>
        </h1>
        <p className="mt-5 text-white/55 text-sm max-w-xs leading-relaxed">Building production-grade interfaces at the intersection of design and engineering.</p>
      </div>
      <div className="absolute top-1/2 -translate-y-1/2 right-8 z-30 max-w-[20%] text-right space-y-3">
        <div className="font-mono text-[10px] tracking-[0.3em] text-violet-300">CURRENT</div>
        <div className="text-white/80 text-sm">Frontend Engineer<br/>at ATI Limited</div>
      </div>
    </>
  );
  return (
    <>
      <div className="absolute top-8 left-8 z-30 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse shadow-[0_0_10px_#a78bfa]" />
        <span className="font-mono text-[11px] tracking-[0.25em] text-white/70">MAHABUB.DEV</span>
      </div>
      <div className="absolute top-1/2 -translate-y-1/2 left-8 z-30 max-w-[26%]">
        <div className="font-mono text-[10px] tracking-[0.3em] text-violet-300/80 mb-3">— INTRODUCING</div>
        <h1 className="font-black leading-[0.9] text-white" style={{ fontSize:"clamp(40px,5vw,84px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.03em" }}>
          Mohammad<br/>Mahabub<br/>Alam<span className="text-violet-400">.</span>
        </h1>
      </div>
      <div className="absolute top-1/2 -translate-y-1/2 right-8 z-30 max-w-[18%] text-right space-y-2">
        <div className="font-mono text-[10px] tracking-[0.3em] text-violet-300/80">DHAKA — BD</div>
        <div className="text-white/70 text-sm leading-relaxed">Available for select<br/>frontend + full-stack work.</div>
        <div className="flex gap-2 justify-end pt-2">
          <span className="text-[10px] font-mono px-2 py-1 rounded-full border border-white/15 text-white/60">NEXT.JS</span>
          <span className="text-[10px] font-mono px-2 py-1 rounded-full border border-violet-400/40 text-violet-300">TYPESCRIPT</span>
        </div>
      </div>
    </>
  );
}

// ---------- ORIGINAL 5 HERO VARIANTS ----------
function HeroParticles({ marquee }) {
  const Marquee = MARQUEE_VARIANTS[marquee].component;
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#08080d]">
      <ParticleField density={1.2} />
      <div className="absolute inset-0 pointer-events-none" style={{ background:"radial-gradient(circle at center, transparent 0%, rgba(8,8,13,0.4) 60%, #08080d 100%)" }} />
      <HeroNameBlock />
      <HeroPhoto effect="duotone" />
      <Marquee />
    </div>
  );
}

function HeroGlitch({ marquee }) {
  const Marquee = MARQUEE_VARIANTS[marquee].component;
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#08080d]">
      <GridScanlines />
      <HeroNameBlock variant="hud" />
      <HeroPhoto effect="duotone" />
      <Marquee />
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] mix-blend-overlay" style={{
        backgroundImage:"url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }} />
    </div>
  );
}

function HeroAurora({ marquee }) {
  const Marquee = MARQUEE_VARIANTS[marquee].component;
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#08080d]">
      <FloatingOrbs />
      <HeroNameBlock />
      <HeroPhoto />
      <Marquee />
    </div>
  );
}

function HeroOrbits({ marquee }) {
  const Marquee = MARQUEE_VARIANTS[marquee].component;
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#08080d]">
      <GeometricOrbits />
      <HeroNameBlock variant="orbit" />
      <HeroPhoto effect="duotone" />
      <Marquee />
    </div>
  );
}

function HeroRings({ marquee }) {
  const Marquee = MARQUEE_VARIANTS[marquee].component;
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#08080d]">
      <PulsingRings />
      <HeroNameBlock />
      <HeroPhoto />
      <Marquee />
    </div>
  );
}

// ============================================================
// NEW LAYOUT VARIANTS (A / B / C) — receive onNav for CTAs
// ============================================================

// ── CTA Button components ────────────────────────────────────
function CTAPrimary({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group flex items-center justify-between gap-3 px-7 py-4 rounded-2xl font-mono tracking-[0.15em] font-bold text-[13px] transition-all hover:bg-violet-300"
      style={{ background: "#a78bfa", color: "#1a0533" }}
    >
      {label}
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
        className="transition-transform group-hover:translate-x-1"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
    </button>
  );
}

function CTASecondary({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group flex items-center justify-between gap-3 px-7 py-4 rounded-2xl font-mono tracking-[0.15em] text-[13px] text-white/75 transition-all hover:border-violet-400/50 hover:text-white hover:bg-violet-500/[0.08]"
      style={{ border: "1px solid rgba(255,255,255,0.12)" }}
    >
      {label}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><path d="M7 17L17 7M7 7h10v10"/></svg>
    </button>
  );
}

// ── VARIANT A: Minimalist Typographic — no image ─────────────
function HeroLayoutA({ onNav }) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#08080d] flex items-center">
      {/* Subtle grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: "linear-gradient(rgba(167,139,250,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.055) 1px, transparent 1px)",
        backgroundSize: "88px 88px",
        maskImage: "radial-gradient(ellipse 80% 80% at center, black 20%, transparent 75%)",
      }} />
      {/* Corner glow */}
      <div className="absolute top-0 right-0 w-[55vw] h-[55vh] pointer-events-none" style={{
        background: "radial-gradient(ellipse at top right, rgba(109,40,217,0.14), transparent 60%)",
      }} />

      {/* Top logo */}
      <div className="absolute top-8 left-8 z-30 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse shadow-[0_0_10px_#a78bfa]" />
        <span className="font-mono text-[11px] tracking-[0.3em] text-white/65">MAHABUB.DEV</span>
      </div>

      {/* Main content grid */}
      <div className="relative z-10 w-full px-[max(64px,8vw)]">
        <div className="grid grid-cols-12 items-center gap-10">

          {/* Left — Display name */}
          <div className="col-span-7">
            <div className="font-mono text-[10px] tracking-[0.45em] text-violet-300/65 mb-7">
              — PORTFOLIO 2024 · FULL STACK DEVELOPER
            </div>
            <h1 className="font-black text-white leading-[0.85]" style={{
              fontSize: "clamp(68px, 11vw, 190px)",
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "-0.042em",
            }}>
              MOHAM-<br />
              MAD<br />
              <span style={{ color: "transparent", WebkitTextStroke: "2px rgba(196,181,253,0.8)" }}>MAHA-</span><br />
              <span style={{ color: "transparent", WebkitTextStroke: "2px rgba(196,181,253,0.8)" }}>BUB.</span>
            </h1>
            {/* Accent rule */}
            <div className="mt-10 h-px w-[60%]" style={{
              background: "linear-gradient(90deg, rgba(167,139,250,0.85), rgba(167,139,250,0))",
            }} />
          </div>

          {/* Right — Bio + CTAs */}
          <div className="col-span-5 space-y-8">
            <p className="text-white/58 text-[16px] leading-[1.75] text-pretty max-w-sm">
              Engineering pixel-precise interfaces and resilient full-stack systems for clinical, ERP, and education platforms.
            </p>

            <div className="flex flex-col gap-3 max-w-[280px]">
              <CTAPrimary    label="VIEW WORK"    onClick={() => onNav?.("projects")} />
              <CTASecondary  label="GET IN TOUCH" onClick={() => onNav?.("contact")}  />
            </div>

            <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.22em] text-white/38">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399] animate-pulse" />
              AVAILABLE FOR HIRE · DHAKA, BD
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// ── VARIANT B: Splitscreen Graphic — with image ──────────────
function HeroLayoutB({ onNav }) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#08080d] grid" style={{ gridTemplateColumns: "1fr 1fr" }}>

      {/* LEFT — Text */}
      <div className="relative flex items-center px-[max(48px,6vw)] z-10">
        <div>
          <div className="font-mono text-[10px] tracking-[0.36em] text-violet-300/70 mb-6">
            01 / JUNIOR FULL STACK DEVELOPER
          </div>
          <h1 className="font-black leading-[0.87] text-white mb-7" style={{
            fontSize: "clamp(44px, 6vw, 100px)",
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: "-0.04em",
          }}>
            Moham-<br />
            mad<br />
            Maha-<br />
            <span style={{ color: "transparent", WebkitTextStroke: "1.5px rgba(196,181,253,0.9)" }}>bub Alam</span>
            <span className="text-violet-400">.</span>
          </h1>
          <p className="text-white/55 text-[14px] leading-relaxed max-w-[280px] mb-8">
            Crafting production-grade frontends and full-stack systems. Next.js · TypeScript · Node.js.
          </p>
          <div className="flex flex-col gap-3 max-w-[260px]">
            <CTAPrimary   label="VIEW WORK" onClick={() => onNav?.("projects")} />
            <CTASecondary label="ABOUT ME"  onClick={() => onNav?.("about")}   />
          </div>
          <div className="mt-6 font-mono text-[9px] tracking-[0.28em] text-white/32 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            OPEN TO OPPORTUNITIES
          </div>
        </div>
      </div>

      {/* RIGHT — Image */}
      <div className="relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000"
          alt="Abstract tech visualization"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "brightness(0.72) contrast(1.12) saturate(0.85)" }}
        />
        {/* Gradient blends image into bg on left edge */}
        <div className="absolute inset-0" style={{
          background: "linear-gradient(90deg, #08080d 0%, rgba(8,8,13,0.25) 28%, transparent 55%)",
        }} />
        <div className="absolute inset-0" style={{
          background: "linear-gradient(0deg, #08080d 0%, transparent 35%)",
        }} />
        {/* Top-right label */}
        <div className="absolute top-8 right-8 font-mono text-[9px] tracking-[0.32em] text-white/28 text-right">
          <div>PORTFOLIO 2024</div>
          <div className="text-violet-300/40 mt-1">FULL_STACK_DEV</div>
        </div>
        {/* Bottom label */}
        <div className="absolute bottom-8 right-8 font-mono text-[9px] tracking-[0.28em] text-white/22">
          DHAKA, BD
        </div>
      </div>
    </div>
  );
}

// ── VARIANT C: Asymmetric Floating — with image ──────────────
function HeroLayoutC({ onNav }) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#08080d] flex items-center">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 80% at 70% 50%, rgba(109,40,217,0.1), transparent 65%)",
      }} />

      <div className="relative z-10 w-full px-[max(64px,8vw)] flex items-center gap-12">

        {/* Left — Name + CTAs */}
        <div className="flex-none w-[42%]">
          <div className="font-mono text-[10px] tracking-[0.42em] text-violet-300/60 mb-6">
            ◆ DEVELOPER / DESIGNER
          </div>
          <h1 className="font-black leading-[0.87] text-white" style={{
            fontSize: "clamp(50px, 7vw, 116px)",
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: "-0.042em",
          }}>
            MOHAM-<br />
            MAD<br />
            MAHA-<br />
            BUB<span className="text-violet-400">.</span>
          </h1>

          <p className="mt-6 text-white/52 text-sm leading-relaxed max-w-[260px]">
            Full-stack developer specializing in the Next.js + TypeScript ecosystem.
          </p>

          <div className="flex flex-col gap-3 mt-7 max-w-[260px]">
            <CTAPrimary   label="VIEW WORK" onClick={() => onNav?.("projects")} />
            <CTASecondary label="ABOUT ME"  onClick={() => onNav?.("about")}   />
          </div>
        </div>

        {/* Right — Asymmetric image frame */}
        <div className="flex-1 relative" style={{ height: "72vh" }}>
          {/* Back geometric card (offset left + down) */}
          <div className="absolute" style={{
            top: "3%", left: "-4%", width: "90%", height: "90%",
            border: "1px solid rgba(167,139,250,0.28)",
            borderRadius: "28px",
            background: "rgba(167,139,250,0.03)",
          }} />
          {/* Second offset card */}
          <div className="absolute" style={{
            top: "6%", left: "3%", width: "90%", height: "90%",
            border: "1px solid rgba(167,139,250,0.12)",
            borderRadius: "24px",
          }} />

          {/* Main image card */}
          <div className="absolute overflow-hidden" style={{
            top: "9%", left: "7%", width: "88%", height: "82%",
            borderRadius: "20px",
            border: "1px solid rgba(255,255,255,0.09)",
            boxShadow: "0 32px 80px -20px rgba(0,0,0,0.7)",
          }}>
            <img
              src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1000"
              alt="Abstract gradient glassmorphism"
              className="w-full h-full object-cover"
              style={{ filter: "brightness(0.78) contrast(1.08) saturate(0.9)" }}
            />
            <div className="absolute inset-0" style={{
              background: "linear-gradient(150deg, rgba(109,40,217,0.18) 0%, transparent 45%, rgba(0,0,0,0.28) 100%)",
            }} />
          </div>

          {/* Status floating card */}
          <div className="absolute z-20 rounded-2xl px-5 py-4"
            style={{
              bottom: "6%", left: "-2%",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(8,8,13,0.82)",
              backdropFilter: "blur(16px)",
              minWidth: "190px",
            }}
          >
            <div className="font-mono text-[9px] tracking-[0.28em] text-violet-300/65 mb-1.5">STATUS</div>
            <div className="flex items-center gap-2 text-[13px] text-white/80">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399] animate-pulse" />
              Available for hire
            </div>
            <div className="mt-1.5 font-mono text-[9px] tracking-[0.22em] text-white/30">DHAKA, BD</div>
          </div>

          {/* Top-right label */}
          <div className="absolute top-[6%] right-0 z-20 font-mono text-[9px] tracking-[0.28em] text-white/25 text-right leading-loose">
            <div>FULL STACK</div>
            <div className="text-violet-300/38">DEVELOPER</div>
          </div>
        </div>

      </div>
    </div>
  );
}

// ── HERO VARIANTS registry ────────────────────────────────────
const HERO_VARIANTS = {
  particles: { label: "Particle Network",       component: HeroParticles  },
  glitch:    { label: "HUD Grid + Glitch",       component: HeroGlitch     },
  aurora:    { label: "Aurora Orbs",             component: HeroAurora     },
  orbits:    { label: "Geometric Orbits",        component: HeroOrbits     },
  rings:     { label: "Pulsing Rings",           component: HeroRings      },
  layoutA:   { label: "Minimalist Typographic",  component: HeroLayoutA    },
  layoutB:   { label: "Splitscreen + Image",     component: HeroLayoutB    },
  layoutC:   { label: "Asymmetric Float",        component: HeroLayoutC    },
};

window.HERO_VARIANTS    = HERO_VARIANTS;
window.MARQUEE_VARIANTS = MARQUEE_VARIANTS;

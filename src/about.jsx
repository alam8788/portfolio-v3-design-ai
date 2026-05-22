// ============================================================
// ABOUT PAGE — Bio, 5 Stack Variants, 3 Layout Variants
// ============================================================

// ── Social icon ───────────────────────────────────────────────
function SocialIconA({ name, size = 18 }) {
  const fill = { width:size, height:size, viewBox:"0 0 24 24", fill:"currentColor" };
  if (name === "github")   return (<svg {...fill}><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.9c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18.92-.25 1.9-.38 2.88-.39.98.01 1.96.14 2.88.39 2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.82 1.18 3.08 0 4.41-2.69 5.38-5.25 5.66.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.79.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z"/></svg>);
  if (name === "linkedin") return (<svg {...fill}><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 11.001-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .78 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .78 23.2 0 22.22 0z"/></svg>);
  if (name === "twitter")  return (<svg {...fill}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>);
  return null;
}

// ── Stat card ─────────────────────────────────────────────────
function StatCard({ label, value, highlight }) {
  return (
    <div className="rounded-2xl border p-6 flex flex-col justify-between min-h-[130px]"
      style={{
        border: highlight ? "1px solid rgba(167,139,250,0.35)" : "1px solid rgba(255,255,255,0.07)",
        background: highlight ? "linear-gradient(135deg, rgba(167,139,250,0.12) 0%, rgba(0,0,0,0.5) 100%)" : "rgba(255,255,255,0.025)",
      }}>
      <div className="font-mono text-[9px] tracking-[0.28em] text-white/35">{label.toUpperCase().replace(/ /g,"_")}</div>
      <div className="font-black leading-none" style={{
        fontSize:"clamp(38px,4.5vw,58px)", fontFamily:"'Space Grotesk',sans-serif",
        letterSpacing:"-0.03em", color: highlight ? "#c4b5fd" : "rgba(255,255,255,0.9)",
      }}>{value}</div>
    </div>
  );
}

// ── Bio card (shared) ─────────────────────────────────────────
function BioCard({ d }) {
  return (
    <div className="relative rounded-2xl overflow-hidden p-8"
      style={{ border:"1px solid rgba(255,255,255,0.08)", background:"linear-gradient(135deg, rgba(167,139,250,0.1) 0%, rgba(0,0,0,0.5) 100%)" }}>
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none"
        style={{ background:"radial-gradient(circle, rgba(167,139,250,0.28), transparent 60%)", filter:"blur(55px)" }} />
      <div className="relative">
        <div className="font-mono text-[10px] tracking-[0.3em] text-violet-300/70 mb-5">// OPERATOR_BIO</div>
        <div className="flex items-center gap-5 mb-6">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border border-violet-400/30 bg-violet-500/10 shrink-0">
            <img src="assets/photo.png" alt={d.name} className="w-full h-full object-cover"
              style={{ objectPosition:"center 15%", filter:"grayscale(35%) contrast(1.05)" }} />
          </div>
          <div>
            <h2 className="text-white font-bold text-2xl" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{d.name}</h2>
            <div className="text-white/45 text-sm font-mono mt-1 tracking-[0.12em]">{d.role.toUpperCase().replace(/ /g,"_")}</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399] animate-pulse" />
              <span className="font-mono text-[10px] text-white/50 tracking-[0.18em]">AVAILABLE FOR HIRE</span>
            </div>
          </div>
        </div>
        <p className="text-white/65 leading-relaxed text-[15px] text-pretty">{d.bio}</p>
        <div className="grid grid-cols-2 gap-x-8 gap-y-4 mt-6 pt-5 border-t border-white/8">
          <div>
            <div className="font-mono text-[9px] tracking-[0.28em] text-white/35 mb-1">LOCATION</div>
            <div className="text-white/80 text-sm">{d.location}</div>
          </div>
          <div>
            <div className="font-mono text-[9px] tracking-[0.28em] text-white/35 mb-1">EMAIL</div>
            <div className="text-white/80 text-sm break-all">{d.email}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Social tiles (shared) ─────────────────────────────────────
function SocialTiles({ socials }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {socials.map(s => (
        <a key={s.id} href={s.url} target="_blank"
          className="group relative rounded-2xl p-4 overflow-hidden transition-all duration-300"
          style={{ border:"1px solid rgba(255,255,255,0.08)", background:"rgba(0,0,0,0.3)" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(167,139,250,0.4)"; e.currentTarget.style.background="rgba(167,139,250,0.06)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.08)"; e.currentTarget.style.background="rgba(0,0,0,0.3)"; }}>
          <div className="text-white/55 group-hover:text-violet-300 transition-colors"><SocialIconA name={s.id} size={20} /></div>
          <div className="font-mono text-[9px] tracking-[0.25em] text-white/35 mt-3">{s.label}</div>
          <div className="text-xs text-white/60 mt-1 truncate">{s.handle}</div>
          <div className="absolute top-3 right-3 text-white/25 group-hover:text-violet-300 transition-colors">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10"/></svg>
          </div>
        </a>
      ))}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
//  TECH STACK CARD VARIANTS
// ══════════════════════════════════════════════════════════════

// S1 — GLOW-BORDER: deep dark + perimeter glow accent
function StackGlowBorder({ cat }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      borderRadius: 20, overflow: "hidden",
      border: `1px solid ${hov ? cat.accent.replace("1)","0.5)") : "rgba(196,181,253,0.1)"}`,
      background: "#040410",
      boxShadow: hov
        ? `0 0 0 1px ${cat.accent.replace("1)","0.08)")}, 0 0 50px -6px ${cat.accent.replace("1)","0.28)")}, inset 0 0 60px -30px ${cat.accent.replace("1)","0.1)")}`
        : "0 0 0 1px rgba(167,139,250,0.03)",
      transition: "all 0.4s ease",
    }}>
      <div style={{ padding:"20px 24px 16px", borderBottom:`1px solid ${cat.accent.replace("1)","0.12)")}` }}>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, letterSpacing:"0.32em", color: cat.accent.replace("1)","0.6)"), marginBottom:4 }}>{cat.code} / STACK</div>
        <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:20, fontWeight:900, color:"#fff", letterSpacing:"-0.02em" }}>{cat.label}</div>
      </div>
      <div style={{ padding:"16px 20px 20px", display:"flex", flexWrap:"wrap", gap:8 }}>
        {cat.items.map(skill => {
          const [sh, setSh] = useState(false);
          return (
            <span key={skill} onMouseEnter={() => setSh(true)} onMouseLeave={() => setSh(false)} style={{
              fontFamily:"'JetBrains Mono',monospace", fontSize:11, padding:"6px 12px", borderRadius:8, cursor:"default",
              border: `1px solid ${sh ? cat.accent.replace("1)","0.5)") : "rgba(255,255,255,0.08)"}`,
              background: sh ? cat.accent.replace("1)","0.1)") : "rgba(255,255,255,0.02)",
              color: sh ? "#fff" : "rgba(255,255,255,0.65)",
              boxShadow: sh ? `0 0 18px -2px ${cat.accent.replace("1)","0.3)")}` : "none",
              transition: "all 0.2s ease",
            }}>{skill}</span>
          );
        })}
      </div>
    </div>
  );
}

// S2 — FROSTED GLASS: high-opacity glass + bright contrast
function StackFrostedGlass({ cat }) {
  return (
    <div style={{
      borderRadius: 20, overflow: "hidden",
      border: "1px solid rgba(255,255,255,0.14)",
      background: "rgba(255,255,255,0.07)",
      backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
    }}>
      <div style={{ padding:"20px 24px 16px", borderBottom:"1px solid rgba(255,255,255,0.1)", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div>
          <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, letterSpacing:"0.3em", color: cat.accent, marginBottom:4 }}>{cat.code} / STACK</div>
          <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:20, fontWeight:900, color:"#ffffff", letterSpacing:"-0.02em" }}>{cat.label}</div>
        </div>
        <div style={{
          width:40, height:40, borderRadius:12, display:"grid", placeItems:"center",
          background: cat.accent.replace("1)","0.2)"), border:`1px solid ${cat.accent.replace("1)","0.45)")}`,
          fontFamily:"'JetBrains Mono',monospace", fontSize:13, fontWeight:700, color: cat.accent,
        }}>{cat.items.length}</div>
      </div>
      <div style={{ padding:"16px 20px 20px", display:"flex", flexWrap:"wrap", gap:7 }}>
        {cat.items.map(skill => (
          <span key={skill} style={{
            fontFamily:"'JetBrains Mono',monospace", fontSize:11, padding:"5px 12px", borderRadius:6,
            background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.18)",
            color:"rgba(255,255,255,0.92)",
          }}>{skill}</span>
        ))}
      </div>
    </div>
  );
}

// S3 — STRUCTURAL BLOCKS: solid dark + stark cream 2px border + numbered list
function StackStructural({ cat }) {
  return (
    <div style={{ borderRadius:6, border:"2px solid rgba(196,181,253,0.55)", background:"#040408", overflow:"hidden" }}>
      <div style={{ padding:"22px 28px 18px", borderBottom:"2px solid rgba(196,181,253,0.18)", background:"rgba(167,139,250,0.03)" }}>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, letterSpacing:"0.42em", color:cat.accent.replace("1)","0.5)"), marginBottom:6 }}>{cat.code}</div>
        <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:24, fontWeight:900, color:"#fff", letterSpacing:"-0.03em" }}>{cat.label.toUpperCase()}</div>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, color:"rgba(255,255,255,0.3)", marginTop:4 }}>{cat.items.length} technologies</div>
      </div>
      <div style={{ padding:"6px 0 6px" }}>
        {cat.items.map((skill, i) => (
          <div key={skill} style={{
            padding:"9px 28px", display:"flex", alignItems:"center", gap:12,
            borderBottom: i < cat.items.length - 1 ? "1px solid rgba(255,255,255,0.045)" : "none",
          }}>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, color:cat.accent.replace("1)","0.4)"), width:20, flexShrink:0 }}>
              {String(i+1).padStart(2,"0")}
            </span>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"rgba(255,255,255,0.85)" }}>{skill}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// S4 — LEFT-ACCENT BARS: solid colored left stripe + clean tag layout
function StackLeftAccent({ cat }) {
  return (
    <div style={{
      borderRadius:16, border:"1px solid rgba(255,255,255,0.07)",
      background:"rgba(255,255,255,0.025)", overflow:"hidden", display:"flex",
    }}>
      <div style={{
        width:5, flexShrink:0,
        background:`linear-gradient(180deg, ${cat.accent}, ${cat.accent.replace("1)","0.25)")})`,
      }} />
      <div style={{ flex:1, padding:"20px 20px 20px 18px" }}>
        <div style={{ marginBottom:16 }}>
          <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, letterSpacing:"0.3em", color:cat.accent.replace("1)","0.55)"), marginBottom:4 }}>{cat.code} / STACK</div>
          <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:19, fontWeight:900, color:"#fff", letterSpacing:"-0.02em" }}>{cat.label}</div>
        </div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
          {cat.items.map(skill => (
            <span key={skill} style={{
              fontFamily:"'JetBrains Mono',monospace", fontSize:11, padding:"4px 10px", borderRadius:4, cursor:"default",
              background:"rgba(255,255,255,0.04)", color:"rgba(255,255,255,0.75)",
              borderLeft:`3px solid ${cat.accent.replace("1)","0.6)")}`,
              border:`1px solid rgba(255,255,255,0.06)`, borderLeftWidth:3,
              borderLeftColor: cat.accent.replace("1)","0.6)"),
            }}>{skill}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// S5 — FLOATING ELEVATE GRID: hover elevation + shadow + contrast boost
function StackElevateGrid({ cat }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      borderRadius:18, overflow:"hidden",
      border:`1px solid ${hov ? cat.accent.replace("1)","0.42)") : "rgba(255,255,255,0.07)"}`,
      background: hov ? cat.glow : "rgba(255,255,255,0.025)",
      boxShadow: hov ? `0 24px 60px -12px rgba(0,0,0,0.75), 0 0 0 1px ${cat.accent.replace("1)","0.06)")}` : "0 2px 20px -8px rgba(0,0,0,0.45)",
      transform: hov ? "translateY(-7px)" : "translateY(0)",
      transition: "all 0.38s cubic-bezier(0.34,1.2,0.64,1)",
    }}>
      <div style={{
        padding:"20px 24px 16px",
        borderBottom:`1px solid ${hov ? cat.accent.replace("1)","0.22)") : "rgba(255,255,255,0.06)"}`,
        display:"flex", alignItems:"center", justifyContent:"space-between",
        transition:"border-color 0.38s ease",
      }}>
        <div>
          <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, letterSpacing:"0.3em", color: hov ? cat.accent : cat.accent.replace("1)","0.45)"), marginBottom:4, transition:"color 0.38s" }}>{cat.code} / STACK</div>
          <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:20, fontWeight:900, letterSpacing:"-0.02em", color: hov ? "#fff" : "rgba(255,255,255,0.85)", transition:"color 0.38s" }}>{cat.label}</div>
        </div>
        <div style={{
          width:36, height:36, borderRadius:10, display:"grid", placeItems:"center",
          background: hov ? cat.accent.replace("1)","0.18)") : "rgba(255,255,255,0.04)",
          border:`1px solid ${hov ? cat.accent.replace("1)","0.5)") : "rgba(255,255,255,0.08)"}`,
          fontFamily:"'JetBrains Mono',monospace", fontSize:12, fontWeight:700,
          color: hov ? cat.accent : "rgba(255,255,255,0.4)",
          transition:"all 0.38s ease",
        }}>{cat.items.length}</div>
      </div>
      <div style={{ padding:"16px 20px 20px", display:"flex", flexWrap:"wrap", gap:7 }}>
        {cat.items.map(skill => (
          <span key={skill} style={{
            fontFamily:"'JetBrains Mono',monospace", fontSize:11, padding:"5px 11px", borderRadius:7, cursor:"default",
            background: hov ? cat.accent.replace("1)","0.09)") : "rgba(255,255,255,0.03)",
            border:`1px solid ${hov ? cat.accent.replace("1)","0.3)") : "rgba(255,255,255,0.07)"}`,
            color: hov ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.55)",
            transition:"all 0.38s ease",
          }}>{skill}</span>
        ))}
      </div>
    </div>
  );
}

// ── Stack section renderer ─────────────────────────────────────
function TechStackSection({ variant, stackCategories }) {
  const VARIANTS = { s1:StackGlowBorder, s2:StackFrostedGlass, s3:StackStructural, s4:StackLeftAccent, s5:StackElevateGrid };
  const Card = VARIANTS[variant] || StackGlowBorder;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      {stackCategories.map(cat => <Card key={cat.id} cat={cat} />)}
    </div>
  );
}

// ── Stack section header ────────────────────────────────────────
function TechStackHeader({ totalCount }) {
  return (
    <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
      <div>
        <div className="font-mono text-[11px] tracking-[0.3em] text-violet-300/80 mb-2">// TECHNICAL_ARSENAL</div>
        <h2 className="font-black text-white leading-[0.9]"
          style={{ fontSize:"clamp(40px,6vw,88px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.038em" }}>
          TECH<br/>
          <span style={{ color:"transparent", WebkitTextStroke:"1.5px rgba(167,139,250,0.75)" }}>STACK</span>
        </h2>
      </div>
      <div className="font-mono text-[10px] text-white/30 tracking-[0.2em] self-end pb-1">{totalCount} TECHNOLOGIES</div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
//  LAYOUT VARIANT A — Linear Chronological (Timeline + Stack)
// ══════════════════════════════════════════════════════════════

const TIMELINE_MILESTONES = [
  { year:"2021", title:"First Line of Code",       detail:"Discovered web development. HTML, CSS, vanilla JS — the foundation.",          dot:"bg-white/40" },
  { year:"2022", title:"React & First Projects",   detail:"Dove into React ecosystem. Built first client projects as freelancer.",          dot:"bg-violet-400" },
  { year:"2023", title:"Joined ATI Limited",        detail:"Onboarded as Junior Frontend Developer. Ship React apps in production daily.",    dot:"bg-violet-400" },
  { year:"2024", title:"Frontend Lead — KYAMCH",   detail:"Led UI/UX for Bangladesh's first clinical research platform. TypeScript + Next.js.", dot:"bg-emerald-400" },
  { year:"NOW",  title:"Available for Hire",        detail:"Open to new challenges — full-stack, product-focused engineering roles.",         dot:"bg-emerald-400" },
];

function AboutLayoutA({ d, stackCategories, socials, stackVariant }) {
  return (
    <div className="min-h-screen bg-[#08080d] pt-24 pb-32 px-[max(48px,7vw)]" data-screen-label="About">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-baseline justify-between">
          <div className="font-mono text-[11px] tracking-[0.3em] text-violet-300/80">04 / ABOUT_ME</div>
          <div className="font-mono text-[10px] tracking-[0.3em] text-white/40">DHAKA, BD</div>
        </div>
        <h1 className="mt-2 font-black text-white leading-[0.85]"
          style={{ fontSize:"clamp(64px,10vw,152px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.04em" }}>
          <span>WHO I</span><br/>
          <span style={{ color:"transparent", WebkitTextStroke:"1.5px rgba(167,139,250,0.85)" }}>AM</span>
          <span className="text-violet-400">.</span>
        </h1>

        {/* Bio + Timeline side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-16">
          {/* Left: bio + socials */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <BioCard d={d} />
            <SocialTiles socials={socials} />
          </div>

          {/* Right: vertical timeline */}
          <div className="lg:col-span-7">
            <div className="font-mono text-[10px] tracking-[0.3em] text-violet-300/70 mb-8">// JOURNEY_LOG</div>
            <div className="relative">
              {/* Rail */}
              <div className="absolute left-[11px] top-3 bottom-3 w-px bg-gradient-to-b from-violet-400/60 via-violet-400/30 to-transparent" />
              <div className="space-y-0">
                {TIMELINE_MILESTONES.map((m, i) => (
                  <div key={i} className="group relative flex gap-8 pb-10 last:pb-0">
                    {/* Dot */}
                    <div className="shrink-0 mt-1 relative">
                      <div className={`w-[23px] h-[23px] rounded-full border-2 border-[#08080d] ${m.dot} shadow-[0_0_16px_rgba(167,139,250,0.5)] relative z-10`} />
                    </div>
                    {/* Content */}
                    <div className="flex-1 rounded-2xl p-5 transition-all duration-300 group-hover:bg-white/[0.025]"
                      style={{ border:"1px solid rgba(255,255,255,0.06)" }}>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-mono text-[10px] tracking-[0.3em] text-violet-300/70 font-bold">{m.year}</span>
                        {m.year === "NOW" && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_#34d399]" />}
                      </div>
                      <div className="font-bold text-white text-[17px] mb-2" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{m.title}</div>
                      <div className="text-sm text-white/50 leading-relaxed">{m.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-10">
          {d.stats.map((s, i) => <StatCard key={i} label={s.label} value={s.value} highlight={i===0} />)}
        </div>

        {/* Tech Stack */}
        <div className="mt-20">
          <TechStackHeader totalCount={stackCategories.reduce((a,c) => a+c.items.length, 0)} />
          <TechStackSection variant={stackVariant} stackCategories={stackCategories} />
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
//  LAYOUT VARIANT B — Split Interactive (Static bio | Tabs panel)
// ══════════════════════════════════════════════════════════════

const EXPERIENCE_DATA = [
  { role:"Frontend Lead", company:"KYAMCH-BRS", period:"2024 — Present", desc:"Led UI for BD's first CRO platform. Clinical research + bioequivalence UX.", tag:"CLINICAL" },
  { role:"Full Stack Dev", company:"ATI Limited", period:"2023 — Present", desc:"Corporate site + ERP suite. Sales, HR, CRM, inventory modules.", tag:"ENTERPRISE" },
  { role:"Frontend Dev", company:"Freelance", period:"2022 — 2023", desc:"Built client projects across e-commerce, education, and portfolio domains.", tag:"FREELANCE" },
];
const CERTS_DATA = [
  { name:"Next.js Full Stack", issuer:"Udemy", year:"2023" },
  { name:"TypeScript Professional", issuer:"Zero to Mastery", year:"2023" },
  { name:"React & Redux Advanced", issuer:"Udemy", year:"2022" },
  { name:"MongoDB for Developers", issuer:"MongoDB University", year:"2023" },
];

function AboutLayoutB({ d, stackCategories, socials, stackVariant }) {
  const [tab, setTab] = useState("skills");
  const tabs = [
    { id:"skills", label:"SKILLS" },
    { id:"experience", label:"EXPERIENCE" },
    { id:"certs", label:"CERTS" },
  ];

  return (
    <div className="min-h-screen bg-[#08080d] pt-24 pb-32 px-[max(48px,7vw)]" data-screen-label="About">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-baseline justify-between mb-2">
          <div className="font-mono text-[11px] tracking-[0.3em] text-violet-300/80">04 / ABOUT_ME</div>
          <div className="font-mono text-[10px] tracking-[0.3em] text-white/40">DHAKA, BD</div>
        </div>
        <h1 className="font-black text-white leading-[0.85] mb-12"
          style={{ fontSize:"clamp(56px,8vw,128px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.04em" }}>
          <span>WHO I</span><br/>
          <span style={{ color:"transparent", WebkitTextStroke:"1.5px rgba(167,139,250,0.85)" }}>AM</span>
          <span className="text-violet-400">.</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: static identity */}
          <div className="lg:col-span-4 flex flex-col gap-4 lg:sticky lg:top-24">
            <BioCard d={d} />
            <div className="grid grid-cols-2 gap-3">
              {d.stats.map((s,i) => <StatCard key={i} label={s.label} value={s.value} highlight={i===0} />)}
            </div>
            <SocialTiles socials={socials} />
          </div>

          {/* Right column: tab panel */}
          <div className="lg:col-span-8">
            {/* Tab bar */}
            <div className="flex gap-1 p-1.5 rounded-2xl mb-8" style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.07)" }}>
              {tabs.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)}
                  className="flex-1 py-3 rounded-xl font-mono text-[11px] tracking-[0.22em] transition-all"
                  style={{
                    background: tab === t.id ? "rgba(167,139,250,0.2)" : "transparent",
                    color: tab === t.id ? "#c4b5fd" : "rgba(255,255,255,0.45)",
                    border: tab === t.id ? "1px solid rgba(167,139,250,0.4)" : "1px solid transparent",
                  }}>
                  {t.label}
                </button>
              ))}
            </div>

            {/* Tab: Skills */}
            {tab === "skills" && (
              <div style={{ animation:"fadeIn 0.3s ease" }}>
                <TechStackSection variant={stackVariant} stackCategories={stackCategories} />
              </div>
            )}

            {/* Tab: Experience */}
            {tab === "experience" && (
              <div className="space-y-4" style={{ animation:"fadeIn 0.3s ease" }}>
                {EXPERIENCE_DATA.map((exp, i) => (
                  <div key={i} className="rounded-2xl p-6" style={{ border:"1px solid rgba(255,255,255,0.08)", background:"rgba(255,255,255,0.025)" }}>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="text-white font-bold text-lg" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{exp.role}</div>
                        <div className="text-violet-300/80 text-sm font-mono">{exp.company}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-[9px] tracking-[0.25em] px-2.5 py-1 rounded border border-violet-500/25 bg-violet-500/10 text-violet-300/80">{exp.tag}</div>
                        <div className="font-mono text-[10px] text-white/32 mt-2">{exp.period}</div>
                      </div>
                    </div>
                    <p className="text-sm text-white/55 leading-relaxed">{exp.desc}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Tab: Certifications */}
            {tab === "certs" && (
              <div className="space-y-3" style={{ animation:"fadeIn 0.3s ease" }}>
                {CERTS_DATA.map((cert, i) => (
                  <div key={i} className="flex items-center gap-6 px-6 py-5 rounded-2xl transition-all"
                    style={{ border:"1px solid rgba(255,255,255,0.08)", background:"rgba(255,255,255,0.02)" }}>
                    <div className="w-10 h-10 rounded-xl grid place-items-center shrink-0"
                      style={{ background:"rgba(167,139,250,0.12)", border:"1px solid rgba(167,139,250,0.3)" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c4b5fd" strokeWidth="1.5"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/></svg>
                    </div>
                    <div className="flex-1">
                      <div className="text-white font-semibold text-sm">{cert.name}</div>
                      <div className="text-white/45 font-mono text-[11px] mt-0.5">{cert.issuer}</div>
                    </div>
                    <div className="font-mono text-[11px] text-violet-300/55">{cert.year}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
//  LAYOUT VARIANT C — Bold Asymmetric Rows
// ══════════════════════════════════════════════════════════════

function AboutLayoutC({ d, stackCategories, socials, stackVariant }) {
  return (
    <div className="min-h-screen bg-[#08080d] pt-24 pb-32" data-screen-label="About">
      {/* Row 1: Full-width hero name */}
      <div className="px-[max(48px,7vw)] max-w-[1600px] mx-auto">
        <div className="flex items-baseline justify-between mb-2">
          <div className="font-mono text-[11px] tracking-[0.3em] text-violet-300/80">04 / ABOUT_ME</div>
          <div className="font-mono text-[10px] tracking-[0.3em] text-white/40">DHAKA, BD</div>
        </div>
        <h1 className="font-black text-white leading-[0.82]"
          style={{ fontSize:"clamp(72px,13vw,200px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.048em" }}>
          MOHAM-<br/>
          MAD<br/>
          <span style={{ color:"transparent", WebkitTextStroke:"clamp(1.5px,0.15vw,3px) rgba(167,139,250,0.8)" }}>MAHA-</span><br/>
          <span style={{ color:"transparent", WebkitTextStroke:"clamp(1.5px,0.15vw,3px) rgba(167,139,250,0.8)" }}>BUB<span style={{ color:"#a78bfa", WebkitTextStroke:"0" }}>.</span></span>
        </h1>
        {/* Rule */}
        <div className="mt-8 h-px" style={{ background:"linear-gradient(90deg, rgba(167,139,250,0.7), rgba(167,139,250,0))" }} />
      </div>

      {/* Row 2: Bio left | Stats right */}
      <div className="mt-16 px-[max(48px,7vw)] max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <div className="font-mono text-[10px] tracking-[0.32em] text-violet-300/65 mb-6">// BIO</div>
          <p className="text-white/72 text-[clamp(16px,1.6vw,22px)] leading-[1.72] text-pretty max-w-2xl">{d.bio}</p>
          <div className="mt-8 flex gap-4">
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_#34d399]" />
              <span className="font-mono text-[11px] tracking-[0.2em] text-white/52">AVAILABLE FOR HIRE</span>
            </div>
            <span className="text-white/18">·</span>
            <span className="font-mono text-[11px] tracking-[0.2em] text-white/40">{d.location}</span>
          </div>
          <div className="mt-8">
            <SocialTiles socials={socials} />
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-3">
            {d.stats.map((s,i) => <StatCard key={i} label={s.label} value={s.value} highlight={i===0} />)}
          </div>
        </div>
      </div>

      {/* Row 3: Tech stack — full-bleed with offset header */}
      <div className="mt-24 px-[max(48px,7vw)] max-w-[1280px] mx-auto">
        <TechStackHeader totalCount={stackCategories.reduce((a,c) => a+c.items.length, 0)} />
        <TechStackSection variant={stackVariant} stackCategories={stackCategories} />
      </div>

      {/* Row 4: Identity card — wide format */}
      <div className="mt-16 px-[max(48px,7vw)] max-w-[1280px] mx-auto">
        <BioCard d={d} />
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
//  MAIN ABOUT PAGE
// ══════════════════════════════════════════════════════════════

function AboutPage({ stackVariant = "s1", layoutVariant = "la" }) {
  const d = window.PORTFOLIO_DATA;

  const stackCategories = [
    {
      id:"frontend", label:"Frontend", code:"01",
      accent:"rgba(167,139,250,1)", border:"rgba(167,139,250,0.22)", glow:"rgba(167,139,250,0.07)",
      items: d.skills.Frontend,
    },
    {
      id:"backend", label:"Backend", code:"02",
      accent:"rgba(52,211,153,1)", border:"rgba(52,211,153,0.22)", glow:"rgba(52,211,153,0.06)",
      items: ["Node.js","Express.js","REST API","Axios","Postman"],
    },
    {
      id:"others", label:"Others", code:"03",
      accent:"rgba(251,191,36,1)", border:"rgba(251,191,36,0.22)", glow:"rgba(251,191,36,0.06)",
      items: ["MongoDB","Firebase","Git","GitHub","Figma"],
    },
  ];

  const socials = [
    { id:"github",   label:"GITHUB",      handle:"alam8718",         url:d.socials.github },
    { id:"linkedin", label:"LINKEDIN",    handle:"mahabubalam3004",  url:d.socials.linkedin },
    { id:"twitter",  label:"X / TWITTER", handle:"@Mohamma75670029", url:d.socials.twitter },
  ];

  const LAYOUTS = { la: AboutLayoutA, lb: AboutLayoutB, lc: AboutLayoutC };
  const Layout  = LAYOUTS[layoutVariant] || AboutLayoutA;

  return <Layout d={d} stackCategories={stackCategories} socials={socials} stackVariant={stackVariant} />;
}

window.AboutPage = AboutPage;

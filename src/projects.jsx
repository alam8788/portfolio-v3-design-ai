// ============================================================
// PROJECTS PAGE — 3 card variants + Animated Floating Modal
// ============================================================

function TechPill({ name }) {
  const colorMap = {
    "Next.js":        "from-white/10 to-white/5 text-white",
    "TypeScript":     "from-blue-500/20 to-blue-500/5 text-blue-300",
    "Tailwind":       "from-cyan-500/20 to-cyan-500/5 text-cyan-300",
    "TanStack Query": "from-orange-500/20 to-orange-500/5 text-orange-300",
    "Redux Toolkit":  "from-violet-500/20 to-violet-500/5 text-violet-300",
    "React.js":       "from-sky-500/20 to-sky-500/5 text-sky-300",
  };
  const cls = colorMap[name] || "from-white/10 to-white/5 text-white/70";
  return (
    <span className={`text-[10px] font-mono tracking-wider px-2.5 py-1 rounded-full bg-gradient-to-r ${cls} border border-white/10`}>
      {name}
    </span>
  );
}

// ══════════════════════════════════════════════════════════════
//  COLLAPSED CARD VARIANTS
// ══════════════════════════════════════════════════════════════

function CardOrbital({ project, onToggle, index }) {
  return (
    <div onClick={onToggle}
      className="group relative cursor-pointer rounded-2xl overflow-hidden transition-all duration-500 min-h-[280px] flex flex-col p-6 hover:border-violet-400/35"
      style={{ border:"1px solid rgba(255,255,255,0.08)", background:"linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 100%)" }}>
      <div className="absolute -top-24 -right-24 w-56 h-56 rounded-full pointer-events-none opacity-20 group-hover:opacity-50 transition-opacity duration-700"
        style={{ background:"radial-gradient(circle, rgba(167,139,250,0.65), transparent 70%)", filter:"blur(35px)" }} />

      <div className="relative flex items-start justify-between mb-auto">
        <div>
          <div className="font-mono text-[10px] tracking-[0.3em] text-violet-300/80">
            {String(index + 1).padStart(2, "0")} / {project.tag}
          </div>
          <h3 className="mt-2 text-[24px] font-black text-white group-hover:text-violet-100 transition-colors"
            style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.022em" }}>
            {project.title}
          </h3>
        </div>
        <div className="font-mono text-[10px] text-white/40 shrink-0 ml-3">{project.year}</div>
      </div>

      <p className="relative text-sm text-white/50 leading-relaxed mt-4 mb-5 line-clamp-2">{project.blurb}</p>

      <div className="relative flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 3).map(t => <TechPill key={t} name={t} />)}
          {project.tech.length > 3 && <span className="text-[10px] font-mono text-white/40 self-center">+{project.tech.length - 3}</span>}
        </div>
        <div className="w-8 h-8 rounded-full border border-white/15 grid place-items-center text-white/55 group-hover:bg-violet-400/15 group-hover:border-violet-400/50 group-hover:text-violet-300 transition-all shrink-0 ml-2">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M7 7h10v10"/></svg>
        </div>
      </div>

      {project.private && (
        <div className="absolute top-3 right-3 font-mono text-[9px] tracking-[0.2em] px-2 py-0.5 rounded-sm bg-amber-500/15 text-amber-300/90 border border-amber-500/30">PRIVATE</div>
      )}
    </div>
  );
}

function CardEditorial({ project, onToggle, index }) {
  return (
    <div onClick={onToggle}
      className="group relative cursor-pointer rounded-2xl overflow-hidden transition-all duration-500 min-h-[280px] flex flex-col p-7"
      style={{ border:"1px solid rgba(255,255,255,0.07)", background:"rgba(255,255,255,0.02)" }}>
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-violet-400/50 via-violet-500/35 to-violet-400/15 group-hover:from-violet-400 group-hover:via-violet-500/65 group-hover:to-violet-400/35 transition-all duration-500" />
      <div className="absolute -bottom-5 -right-2 font-black select-none pointer-events-none leading-none"
        style={{ fontSize:160, color:"rgba(255,255,255,0.032)", fontFamily:"'Space Grotesk',sans-serif" }}>
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="relative flex items-center justify-between">
        <span className="text-[9px] font-mono tracking-[0.3em] px-2 py-1 rounded border border-violet-500/25 bg-violet-500/10 text-violet-300/90">{project.tag}</span>
        <span className="font-mono text-[10px] text-white/35">{project.year}</span>
      </div>

      <div className="relative mt-auto pt-5">
        <h3 className="text-[26px] font-black text-white leading-tight group-hover:text-violet-100 transition-colors"
          style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.025em" }}>
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm text-white/45 leading-relaxed line-clamp-2">{project.blurb}</p>
      </div>

      <div className="relative mt-5 flex items-center justify-between">
        <span className="text-[10px] font-mono text-white/35">{project.role}</span>
        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-violet-300/55 group-hover:text-violet-300 group-hover:translate-x-1 transition-all">
          EXPAND
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </span>
      </div>

      {project.private && (
        <div className="absolute top-4 right-4 font-mono text-[9px] tracking-[0.2em] px-2 py-0.5 rounded-sm bg-amber-500/15 text-amber-300/90 border border-amber-500/30">PRIVATE</div>
      )}
    </div>
  );
}

function CardTerminal({ project, onToggle, index }) {
  const techStr = project.tech.slice(0, 3).map(t => `"${t}"`).join(", ") + (project.tech.length > 3 ? ", ..." : "");
  return (
    <div onClick={onToggle}
      className="group relative cursor-pointer overflow-hidden transition-all duration-500 min-h-[280px] flex flex-col"
      style={{ background:"#04040a", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"12px" }}>
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/8"
        style={{ background:"rgba(255,255,255,0.025)" }}>
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
        <span className="ml-3 font-mono text-[10px] text-white/30 tracking-[0.12em]">
          project_{String(index + 1).padStart(2, "0")}.json
        </span>
        {project.private && <span className="ml-auto font-mono text-[9px] text-amber-300/60">PRIVATE</span>}
      </div>

      <div className="flex-1 p-5 font-mono text-[12.5px] leading-[2.1]" style={{ fontFamily:"'JetBrains Mono',monospace" }}>
        <div className="text-white/20">{"{"}</div>
        <div className="pl-5"><span className="text-violet-400">"title"</span><span className="text-white/25">: </span><span className="text-emerald-300/80">"{project.title}"</span><span className="text-white/15">,</span></div>
        <div className="pl-5"><span className="text-violet-400">"role"</span><span className="text-white/25">: </span><span className="text-sky-300/80">"{project.role}"</span><span className="text-white/15">,</span></div>
        <div className="pl-5"><span className="text-violet-400">"year"</span><span className="text-white/25">: </span><span className="text-amber-300/80">{project.year}</span><span className="text-white/15">,</span></div>
        <div className="pl-5"><span className="text-violet-400">"tech"</span><span className="text-white/25">: </span><span className="text-white/40">[{techStr}]</span></div>
        <div className="text-white/20">{"}"}</div>
      </div>

      <div className="px-5 py-3 border-t border-white/8 flex items-center justify-between"
        style={{ background:"rgba(255,255,255,0.018)" }}>
        <span className="font-mono text-[10px]">
          <span className="text-violet-400">$</span>
          <span className="text-white/35"> open --id {String(index + 1).padStart(2, "0")}</span>
        </span>
        <span className="font-mono text-[10px] text-violet-300/35 group-hover:text-violet-300/80 transition-colors tracking-[0.2em]">↵ ENTER</span>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
//  DETAIL VARIANTS (rendered inside the floating modal)
// ══════════════════════════════════════════════════════════════

function DetailSplit({ project, onToggle, index }) {
  return (
    <div className="relative grid grid-cols-12 gap-8 p-8 animate-[fadeIn_0.4s_ease]">
      <div className="col-span-5 relative rounded-xl overflow-hidden min-h-[380px]"
        style={{ background:"linear-gradient(135deg, rgba(109,40,217,0.2) 0%, #000 100%)", border:"1px solid rgba(255,255,255,0.06)" }}>
        <div className="absolute inset-0 opacity-25" style={{
          backgroundImage:"linear-gradient(rgba(167,139,250,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.2) 1px, transparent 1px)",
          backgroundSize:"28px 28px",
        }} />
        <div className="absolute inset-0 grid place-items-center">
          <div className="font-black leading-none select-none"
            style={{ fontSize:140, color:"rgba(255,255,255,0.04)", fontFamily:"'Space Grotesk',sans-serif" }}>
            {String(index + 1).padStart(2, "0")}
          </div>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex justify-between font-mono text-[9px] tracking-[0.25em] text-violet-300/50">
          <span>SCREENSHOT_PLACEHOLDER</span><span>1920×1080</span>
        </div>
        <div className="absolute top-4 left-4 flex gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-400/50" /><span className="w-2 h-2 rounded-full bg-yellow-400/50" /><span className="w-2 h-2 rounded-full bg-emerald-400/50" />
        </div>
      </div>

      <div className="col-span-7 flex flex-col">
        <div className="flex items-start justify-between">
          <div>
            <div className="font-mono text-[10px] tracking-[0.3em] text-violet-300/80">{String(index + 1).padStart(2, "0")} / {project.tag}</div>
            <h3 className="mt-2 font-black text-white" style={{ fontSize:"clamp(34px,4vw,54px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.03em" }}>{project.title}</h3>
          </div>
          <button onClick={(e) => { e.stopPropagation(); onToggle(); }}
            className="ml-4 w-9 h-9 rounded-full border border-white/15 grid place-items-center text-white/60 hover:bg-white/5 hover:border-white/30 transition-all shrink-0">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6 py-4 border-y border-white/8">
          {[["ROLE", project.role],["YEAR", project.year],["STATUS", project.private ? "PRIVATE" : "LIVE"]].map(([l,v]) => (
            <div key={l}>
              <div className="font-mono text-[9px] tracking-[0.25em] text-white/35">{l}</div>
              <div className="text-sm text-white/80 mt-1 flex items-center gap-1.5">
                {l === "STATUS" && <span className={`w-1.5 h-1.5 rounded-full ${project.private ? "bg-amber-400":"bg-emerald-400"}`} />}
                {v}
              </div>
            </div>
          ))}
        </div>

        <p className="text-[15px] text-white/62 leading-[1.75] mt-5">{project.details}</p>
        <div className="mt-5 flex flex-wrap gap-2">{project.tech.map(t => <TechPill key={t} name={t} />)}</div>

        <div className="mt-auto pt-6 flex items-center gap-3">
          {!project.private ? (
            <a href={project.link} target="_blank" onClick={e => e.stopPropagation()}
              className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-400 text-violet-950 font-semibold text-sm hover:bg-violet-300 transition-colors">
              VIEW LIVE
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"><path d="M7 17L17 7M7 7h10v10"/></svg>
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-amber-500/30 text-amber-300/85 text-sm font-mono">PRIVATE BUILD — NDA</span>
          )}
          <span className="text-[10px] font-mono text-white/28">{project.link !== "#" ? project.link.replace(/^https?:\/\//, "") : ""}</span>
        </div>
      </div>
    </div>
  );
}

function DetailStage({ project, onToggle, index }) {
  return (
    <div className="relative p-8 animate-[fadeIn_0.4s_ease]">
      <div className="absolute right-6 top-0 font-black select-none pointer-events-none leading-[0.8]"
        style={{ fontSize:230, color:"rgba(167,139,250,0.038)", fontFamily:"'Space Grotesk',sans-serif" }}>
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="relative flex items-start justify-between gap-8">
        <div className="flex-1">
          <div className="font-mono text-[10px] tracking-[0.4em] text-violet-300/70 mb-3">{project.tag}</div>
          <h3 className="font-black text-white leading-[0.88]"
            style={{ fontSize:"clamp(46px,5.5vw,84px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.04em" }}>
            {project.title}
          </h3>
        </div>
        <button onClick={(e) => { e.stopPropagation(); onToggle(); }}
          className="w-10 h-10 rounded-full border border-white/15 grid place-items-center text-white/55 hover:bg-white/5 hover:border-white/30 transition-all shrink-0 mt-1">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>

      <div className="relative grid grid-cols-4 mt-8 border-y border-white/10">
        {[{l:"ROLE",v:project.role},{l:"YEAR",v:project.year},{l:"STATUS",v:project.private?"PRIVATE":"LIVE",dot:true},{l:"TYPE",v:project.tag.replace(/_/g," ")}].map((item,i) => (
          <div key={i} className={`py-5 px-5 ${i < 3 ? "border-r border-white/10" : ""}`}>
            <div className="font-mono text-[9px] tracking-[0.3em] text-white/35 mb-1.5">{item.l}</div>
            <div className="text-sm font-medium text-white/78 flex items-center gap-2">
              {item.dot && <span className={`w-1.5 h-1.5 rounded-full ${project.private?"bg-amber-400":"bg-emerald-400"} shadow-[0_0_5px_currentColor]`} />}
              {item.v}
            </div>
          </div>
        ))}
      </div>

      <div className="relative mt-8 grid grid-cols-12 gap-10">
        <div className="col-span-8">
          <p className="text-[16px] text-white/62 leading-[1.82]">{project.details}</p>
          <div className="mt-8">
            {!project.private ? (
              <a href={project.link} target="_blank" onClick={e => e.stopPropagation()}
                className="group/btn inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-violet-400 text-violet-950 font-semibold text-sm hover:bg-violet-300 transition-colors">
                VIEW LIVE PROJECT
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"><path d="M7 17L17 7M7 7h10v10"/></svg>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-amber-500/30 text-amber-300/80 text-sm font-mono">PRIVATE BUILD — NDA PROTECTED</span>
            )}
          </div>
        </div>
        <div className="col-span-4">
          <div className="font-mono text-[9px] tracking-[0.3em] text-white/35 mb-4">TECH_STACK</div>
          {project.tech.map((t, i) => (
            <div key={t} className="py-2.5 border-b border-white/6 last:border-b-0 flex items-center gap-3">
              <span className="font-mono text-[9px] text-violet-400/55 w-5 tabular-nums shrink-0">{String(i+1).padStart(2,"0")}</span>
              <span className="text-sm text-white/60 font-mono">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DetailTerminal({ project, onToggle, index }) {
  return (
    <div className="animate-[fadeIn_0.4s_ease] overflow-hidden" style={{ background:"#030308", borderRadius:"inherit" }}>
      <div className="flex items-center gap-3 px-5 py-3 border-b border-white/8" style={{ background:"rgba(255,255,255,0.02)" }}>
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500/65" /><span className="w-3 h-3 rounded-full bg-yellow-500/65" /><span className="w-3 h-3 rounded-full bg-emerald-500/65" />
        </div>
        <div className="flex-1 text-center font-mono text-[10px] text-white/30 tracking-[0.12em]">
          ~/projects/{project.title.toLowerCase().replace(/[\s()]+/g, "-")}/README.md
        </div>
        <button onClick={(e) => { e.stopPropagation(); onToggle(); }} className="text-white/35 hover:text-white/80 transition-colors">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>

      <div className="p-8 grid grid-cols-12 gap-10">
        <div className="col-span-8" style={{ fontFamily:"'JetBrains Mono',monospace" }}>
          <div className="text-violet-300 text-2xl font-bold mb-1 tracking-tight"><span className="text-violet-500/80"># </span>{project.title}</div>
          <div className="text-white/32 text-[13px] mb-8"><span className="text-violet-500/50">&gt; </span>{project.tag} &nbsp;·&nbsp; {project.year} &nbsp;·&nbsp; {project.role}</div>

          <div className="text-emerald-400/65 text-[11px] tracking-[0.22em] mb-2">## DESCRIPTION</div>
          <p className="text-white/58 text-[14px] leading-[1.85] mb-7" style={{ fontFamily:"'Inter',sans-serif" }}>{project.details}</p>

          <div className="text-emerald-400/65 text-[11px] tracking-[0.22em] mb-3">## STACK</div>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map(t => (
              <span key={t} className="font-mono text-[11px] px-3 py-1 rounded border border-violet-500/25 bg-violet-500/10 text-violet-200/75">`{t}`</span>
            ))}
          </div>

          <div className="border-t border-white/8 pt-5">
            {!project.private ? (
              <a href={project.link} target="_blank" onClick={e => e.stopPropagation()}
                className="group/btn inline-flex items-center gap-3 text-[14px] text-white/50 hover:text-violet-300 transition-colors">
                <span className="text-violet-400">$</span>
                <span>open <span className="text-violet-300/75">{project.link.replace(/^https?:\/\//, "")}</span></span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover/btn:translate-x-0.5"><path d="M7 17L17 7M7 7h10v10"/></svg>
              </a>
            ) : (
              <div className="text-[14px] text-amber-300/55 flex items-center gap-3">
                <span className="text-amber-500/80">$</span>
                <span>access --restricted <span className="text-amber-300/35">// NDA protected</span></span>
              </div>
            )}
          </div>
        </div>

        <div className="col-span-4" style={{ fontFamily:"'JetBrains Mono',monospace" }}>
          <div className="text-emerald-400/65 text-[11px] tracking-[0.22em] mb-4">## META</div>
          <div className="space-y-3.5 text-[13px]">
            {[["role",project.role],["year",project.year],["status",project.private?"private":"live"],["tag",project.tag.toLowerCase()]].map(([k,v]) => (
              <div key={k}><span className="text-violet-400/65">{k}</span><span className="text-white/22">: </span><span className="text-white/52">{v}</span></div>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-white/6 font-mono text-[9px] tracking-[0.3em] text-white/20">ENTRY_{String(index + 1).padStart(3,"0")}</div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
//  ANIMATED FLOATING MODAL
// ══════════════════════════════════════════════════════════════

function ProjectModal({ project, index, onClose, detailVariant }) {
  const [show, setShow] = useState(false);

  // Double-rAF ensures the browser has painted the initial (hidden) state
  // before we animate to the visible state — guarantees smooth entrance.
  useEffect(() => {
    const r1 = requestAnimationFrame(() => {
      const r2 = requestAnimationFrame(() => setShow(true));
      return () => cancelAnimationFrame(r2);
    });
    return () => cancelAnimationFrame(r1);
  }, []);

  // Lock body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleClose = () => {
    setShow(false);          // triggers exit animation
    setTimeout(onClose, 400); // unmount after animation completes
  };

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") handleClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const DETAILS = { d1: DetailSplit, d2: DetailStage, d3: DetailTerminal };
  const Detail = DETAILS[detailVariant] || DetailSplit;

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 500,
        background: show ? "rgba(0,0,0,0.86)" : "rgba(0,0,0,0)",
        backdropFilter: show ? "blur(10px)" : "blur(0px)",
        WebkitBackdropFilter: show ? "blur(10px)" : "blur(0px)",
        transition: "background 0.38s ease, backdrop-filter 0.4s ease",
        cursor: "pointer",
      }}
      onClick={handleClose}
    >
      {/* ── Prominent Close button — always on top ── */}
      <button
        onClick={(e) => { e.stopPropagation(); handleClose(); }}
        style={{
          position: "absolute", top: 20, right: 20, zIndex: 510,
          width: 48, height: 48, borderRadius: "50%",
          display: "grid", placeItems: "center",
          background: show ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0)",
          border: "1px solid rgba(255,255,255,0.2)",
          color: "#fff", cursor: "pointer",
          backdropFilter: "blur(8px)",
          opacity: show ? 1 : 0,
          transform: show ? "scale(1) rotate(0deg)" : "scale(0.6) rotate(-45deg)",
          transition: "opacity 0.3s 0.15s, transform 0.35s 0.15s cubic-bezier(0.34,1.4,0.64,1), background 0.2s, border-color 0.2s",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "rgba(167,139,250,0.25)"; e.currentTarget.style.borderColor = "rgba(167,139,250,0.65)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M18 6L6 18M6 6l12 12"/>
        </svg>
      </button>

      {/* ── Modal container ── */}
      <div
        style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "clamp(24px, 4vw, 72px)",
          cursor: "default",
        }}
        onClick={e => e.stopPropagation()}
      >
        <div
          style={{
            maxWidth: 1120, width: "100%", maxHeight: "90vh",
            overflowY: "auto", borderRadius: 24,
            border: "1px solid rgba(167,139,250,0.32)",
            boxShadow: show
              ? "0 48px 140px -24px rgba(0,0,0,0.95), 0 0 80px -16px rgba(167,139,250,0.1), inset 0 1px 0 rgba(255,255,255,0.05)"
              : "none",
            background: "linear-gradient(150deg, rgba(18,10,40,0.99) 0%, rgba(4,4,10,0.99) 100%)",
            transform: show ? "scale(1) translateY(0px)" : "scale(0.88) translateY(48px)",
            opacity: show ? 1 : 0,
            transition: "transform 0.44s cubic-bezier(0.22,1.2,0.36,1), opacity 0.36s ease, box-shadow 0.44s ease",
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(167,139,250,0.2) transparent",
          }}
        >
          <Detail project={project} onToggle={handleClose} index={index} />
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
//  UNIFIED CARD COMPONENT (collapsed-only, modal handles expanded)
// ══════════════════════════════════════════════════════════════

function ProjectCard({ project, onOpen, index, cardVariant }) {
  const CARDS = { v1: CardOrbital, v2: CardEditorial, v3: CardTerminal };
  const Card  = CARDS[cardVariant] || CardOrbital;
  return (
    <div className="col-span-1">
      <Card project={project} onToggle={onOpen} index={index} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
//  PAGE
// ══════════════════════════════════════════════════════════════

function ProjectsPage({ cardVariant = "v1", cardDetailVariant = "d1" }) {
  const [selected,     setSelected]     = useState(null); // { project, index }
  const [activeFilter, setActiveFilter] = useState("all");
  const projects = window.PORTFOLIO_DATA.projects;

  const filters = [
    { id: "all",        label: "ALL_SYSTEMS" },
    { id: "production", label: "PRODUCTION"  },
    { id: "private",    label: "PRIVATE"     },
    { id: "personal",   label: "PERSONAL"    },
  ];

  const filtered = useMemo(() => {
    if (activeFilter === "production") return projects.filter(p => !p.private && !p.old);
    if (activeFilter === "private")    return projects.filter(p => p.private);
    if (activeFilter === "personal")   return projects.filter(p => p.old);
    return projects;
  }, [activeFilter, projects]);

  // Clear selection on filter change
  useEffect(() => { setSelected(null); }, [cardVariant, cardDetailVariant, activeFilter]);

  return (
    <div className="min-h-screen bg-[#08080d] pt-24 pb-32 px-[max(48px,7vw)]" data-screen-label="Projects">
      <div className="max-w-[1280px] mx-auto">

        <div className="flex items-baseline justify-between mb-2">
          <div className="font-mono text-[11px] tracking-[0.3em] text-violet-300/80">02 / WORK_ARCHIVE</div>
          <div className="font-mono text-[10px] tracking-[0.3em] text-white/40 tabular-nums">
            {String(filtered.length).padStart(2, "0")} ENTRIES
          </div>
        </div>

        <h1 className="font-black text-white leading-[0.9]"
          style={{ fontSize:"clamp(64px,9vw,140px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.04em" }}>
          PROJECT<br/>
          <span style={{ color:"transparent", WebkitTextStroke:"1.5px rgba(196,181,253,0.7)" }}>ECOSYSTEM</span>
        </h1>

        <p className="mt-6 text-white/50 max-w-xl leading-relaxed">
          A repository of production builds, private engagements, and experimental work. Click any card to open the full case file.
        </p>

        <div className="flex flex-wrap gap-2 mt-10">
          {filters.map(f => (
            <button key={f.id} onClick={() => setActiveFilter(f.id)}
              className="text-[10px] font-mono tracking-[0.2em] px-4 py-2 rounded-full border transition-all"
              style={{
                borderColor: activeFilter === f.id ? "rgba(167,139,250,0.6)" : "rgba(255,255,255,0.1)",
                background:  activeFilter === f.id ? "rgba(167,139,250,0.15)" : "transparent",
                color:       activeFilter === f.id ? "#c4b5fd" : "rgba(255,255,255,0.6)",
              }}>
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {filtered.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              onOpen={() => setSelected({ project: p, index: i })}
              cardVariant={cardVariant}
            />
          ))}
        </div>
      </div>

      {/* Floating Modal Overlay */}
      {selected && (
        <ProjectModal
          project={selected.project}
          index={selected.index}
          onClose={() => setSelected(null)}
          detailVariant={cardDetailVariant}
        />
      )}
    </div>
  );
}

window.ProjectsPage = ProjectsPage;

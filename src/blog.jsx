// ============================================================
// BLOG PAGE — 3 card variants + 3 detail variants + Thumbnails
// ============================================================

function blogTagCls(tag) {
  return {
    DESIGN_SYSTEMS: "text-violet-300 border-violet-500/30 bg-violet-500/10",
    FRONTEND:       "text-cyan-300   border-cyan-500/30   bg-cyan-500/10",
    ARCHITECTURE:   "text-amber-300  border-amber-500/30  bg-amber-500/10",
  }[tag] || "text-white/65 border-white/15 bg-white/5";
}

// ── Thumbnail slot: real image or geometric placeholder ───────
function ThumbnailBanner({ src, tag, height = 180 }) {
  const tagColors = {
    DESIGN_SYSTEMS: { a: "rgba(167,139,250,0.35)", b: "rgba(109,40,217,0.18)", c: "rgba(139,92,246,0.12)" },
    FRONTEND:       { a: "rgba(34,211,238,0.3)",   b: "rgba(6,182,212,0.18)",  c: "rgba(8,145,178,0.1)"  },
    ARCHITECTURE:   { a: "rgba(251,191,36,0.3)",   b: "rgba(245,158,11,0.18)", c: "rgba(217,119,6,0.1)"  },
  }[tag] || { a: "rgba(167,139,250,0.2)", b: "rgba(109,40,217,0.1)", c: "rgba(0,0,0,0.1)" };

  if (src) {
    return (
      <div style={{ height, overflow: "hidden", flexShrink: 0, position: "relative" }}>
        <img src={src} alt="" style={{
          width: "100%", height: "100%", objectFit: "cover",
          filter: "brightness(0.75) contrast(1.08) saturate(0.85)",
          display: "block",
        }} />
        {/* Gradient fade to card background */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(4,4,10,0.88) 100%)",
        }} />
        {/* Subtle grain */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.03,
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }} />
      </div>
    );
  }

  // ── Geometric placeholder ──────────────────────────────────
  return (
    <div style={{
      height, flexShrink: 0, position: "relative", overflow: "hidden",
      background: `linear-gradient(135deg, ${tagColors.a} 0%, ${tagColors.b} 50%, ${tagColors.c} 100%)`,
    }}>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        viewBox="0 0 500 180" preserveAspectRatio="xMidYMid slice">
        <circle cx="420" cy="-10" r="140" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <circle cx="420" cy="-10" r="100" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
        <circle cx="420" cy="-10" r="60"  fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
        <line x1="0" y1="180" x2="500" y2="20" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
        <line x1="0" y1="130" x2="500" y2="70" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
        <rect x="30" y="90" width="60" height="60" transform="rotate(-18 60 120)"
          fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <polygon points="200,160 240,80 280,160" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
      </svg>
      <div style={{
        position: "absolute", bottom: 10, left: 16,
        fontFamily: "'JetBrains Mono', monospace", fontSize: 9,
        color: "rgba(255,255,255,0.28)", letterSpacing: "0.25em",
      }}>
        THUMBNAIL_PLACEHOLDER
      </div>
    </div>
  );
}

// Small square thumbnail for Chronicle layout
function ThumbnailSquare({ src, tag, size = 72 }) {
  const tagColors = {
    DESIGN_SYSTEMS: "rgba(167,139,250,0.25)",
    FRONTEND:       "rgba(34,211,238,0.2)",
    ARCHITECTURE:   "rgba(251,191,36,0.2)",
  }[tag] || "rgba(167,139,250,0.15)";

  if (src) {
    return (
      <div style={{ width: size, height: size, borderRadius: 10, overflow: "hidden", flexShrink: 0, border: "1px solid rgba(255,255,255,0.08)" }}>
        <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.8) saturate(0.85)" }} />
      </div>
    );
  }
  return (
    <div style={{
      width: size, height: size, borderRadius: 10, flexShrink: 0,
      background: tagColors, border: "1px solid rgba(255,255,255,0.07)",
      display: "grid", placeItems: "center",
      fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "rgba(255,255,255,0.3)",
    }}>
      IMG
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
//  CARD VARIANTS
// ══════════════════════════════════════════════════════════════

// B1 — FEATURED GRID
function BlogCardFeatured({ post, onOpen, index }) {
  const cls = blogTagCls(post.tag);

  if (post.featured) {
    return (
      <article onClick={onOpen}
        className="group cursor-pointer col-span-1 md:col-span-2 relative rounded-2xl overflow-hidden border border-white/10 flex flex-col"
        style={{ background:"linear-gradient(135deg, rgba(109,40,217,0.14) 0%, #07070e 100%)", minHeight: 460 }}>

        {/* Thumbnail banner at top */}
        <ThumbnailBanner src={post.thumbnail} tag={post.tag} height={220} />

        {/* Subtle glow behind content */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none"
          style={{ background:"radial-gradient(circle, rgba(167,139,250,0.18), transparent 60%)", filter:"blur(52px)" }} />

        <div className="relative p-8 flex-1 flex flex-col">
          <div className="flex items-center gap-3">
            <span className={`text-[9px] font-mono tracking-[0.3em] px-2 py-1 rounded border ${cls}`}>FEATURED · {post.tag}</span>
            <span className="font-mono text-[10px] text-white/38">{post.date}</span>
            <span className="font-mono text-[10px] text-white/38">{post.readTime} READ</span>
          </div>

          <h2 className="text-white mt-5 font-black leading-[0.95] group-hover:text-violet-200 transition-colors"
            style={{ fontSize:"clamp(26px,3.2vw,48px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.03em" }}>
            {post.title}
          </h2>
          <p className="mt-4 text-white/52 max-w-2xl leading-relaxed">{post.excerpt}</p>

          <div className="mt-8 flex items-center justify-between">
            <div className="font-mono text-[11px] tracking-[0.3em] text-violet-300 flex items-center gap-2">
              READ_ENTRY
              <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </div>
            <div className="font-mono text-[10px] text-white/22">ENTRY_{String(index + 1).padStart(3,"0")}</div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article onClick={onOpen}
      className="group cursor-pointer relative rounded-2xl overflow-hidden border border-white/8 flex flex-col hover:border-violet-400/28 transition-all"
      style={{ background:"rgba(255,255,255,0.02)", minHeight: 280 }}>

      {/* Thumbnail */}
      <ThumbnailBanner src={post.thumbnail} tag={post.tag} height={130} />

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between">
          <span className={`text-[9px] font-mono tracking-[0.3em] px-2 py-1 rounded border ${cls}`}>{post.tag}</span>
          <span className="font-mono text-[9px] text-white/28">{post.id}</span>
        </div>
        <h3 className="text-white mt-4 font-bold leading-[1.1] group-hover:text-violet-200 transition-colors"
          style={{ fontSize:"clamp(17px,1.4vw,22px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.02em" }}>
          {post.title}
        </h3>
        <p className="mt-2.5 text-sm text-white/42 leading-relaxed line-clamp-2">{post.excerpt}</p>
        <div className="mt-5 pt-4 border-t border-white/6 flex items-center justify-between">
          <span className="font-mono text-[10px] text-white/32">{post.date}</span>
          <span className="font-mono text-[10px] text-violet-300/55 flex items-center gap-1">
            READ <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </article>
  );
}

// B2 — CHRONICLE: editorial horizontal rows
function BlogCardChronicle({ post, onOpen, index }) {
  const cls = blogTagCls(post.tag);
  return (
    <article onClick={onOpen}
      className={`group cursor-pointer flex items-start gap-5 px-4 -mx-4 border-b border-white/7 last:border-b-0 hover:bg-white/[0.025] transition-colors rounded-lg ${post.featured ? "py-8" : "py-5"}`}>

      {/* Thumbnail square */}
      <ThumbnailSquare src={post.thumbnail} tag={post.tag} size={post.featured ? 88 : 64} />

      {/* Date */}
      <div className="shrink-0 w-24 pt-0.5">
        <div className="font-mono text-[10px] tracking-[0.15em] text-white/32 leading-snug">{post.date}</div>
        {post.featured && <div className="font-mono text-[8px] tracking-[0.3em] text-violet-300/65 mt-1">FEATURED</div>}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className={`font-bold text-white group-hover:text-violet-200 transition-colors leading-snug ${post.featured ? "text-[22px]" : "text-[18px]"}`}
          style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.022em" }}>
          {post.title}
        </h3>
        <p className="mt-1.5 text-sm text-white/38 leading-relaxed line-clamp-1">{post.excerpt}</p>
      </div>

      {/* Right meta */}
      <div className="shrink-0 flex flex-col items-end gap-2 pt-0.5">
        <span className={`text-[9px] font-mono tracking-[0.22em] px-2 py-0.5 rounded border ${cls}`}>{post.tag}</span>
        <span className="font-mono text-[9px] text-white/28">{post.readTime} READ</span>
        <span className="font-mono text-[10px] text-violet-300/38 group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </article>
  );
}

// B3 — ARCHIVE: numbered tiles
function BlogCardArchive({ post, onOpen, index }) {
  const cls = blogTagCls(post.tag);
  return (
    <article onClick={onOpen}
      className="group cursor-pointer relative rounded-2xl overflow-hidden border border-white/8 flex flex-col hover:border-violet-400/25 transition-all"
      style={{ background:"rgba(255,255,255,0.02)", minHeight: 280 }}>

      {/* Thumbnail at top */}
      <ThumbnailBanner src={post.thumbnail} tag={post.tag} height={150} />

      {/* Ghost number */}
      <div className="absolute -bottom-4 -right-2 font-black select-none pointer-events-none leading-none"
        style={{ fontSize:118, color:"rgba(255,255,255,0.032)", fontFamily:"'Space Grotesk',sans-serif" }}>
        {post.id}
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="font-mono text-[10px] tracking-[0.3em] text-violet-300/48">{post.id}</div>

        <h3 className="relative mt-3 text-[21px] font-bold text-white leading-[1.1] group-hover:text-violet-200 transition-colors"
          style={{ fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.022em" }}>
          {post.title}
        </h3>

        <div className="relative mt-auto pt-4 border-t border-white/6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className={`font-mono text-[9px] tracking-[0.2em] px-2 py-0.5 rounded border ${cls}`}>{post.tag}</span>
            <span className="font-mono text-[9px] text-white/28">{post.date}</span>
          </div>
          <span className="font-mono text-[10px] text-violet-300/38 group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </article>
  );
}

// ══════════════════════════════════════════════════════════════
//  DETAIL VARIANTS
// ══════════════════════════════════════════════════════════════

function BlogDetailOverlay({ post, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
  const cls = blogTagCls(post.tag);

  return (
    <div className="fixed inset-0 z-[100] bg-[#08080d]/96 backdrop-blur-xl overflow-y-auto animate-[fadeIn_0.3s_ease]"
      data-screen-label="Blog Detail">
      <div className="min-h-screen flex flex-col">
        <div className="sticky top-0 z-10 backdrop-blur-md bg-[#08080d]/80 border-b border-white/8">
          <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
            <button onClick={onClose} className="font-mono text-[11px] tracking-[0.25em] text-white/55 hover:text-violet-300 transition-colors flex items-center gap-2">← BACK_TO_BLOG</button>
            <div className="font-mono text-[10px] tracking-[0.3em] text-white/32">ENTRY · {post.id}</div>
          </div>
        </div>

        <article className="max-w-3xl mx-auto px-6 py-16 flex-1">
          {/* Hero thumbnail if present */}
          {post.thumbnail && (
            <div className="rounded-2xl overflow-hidden mb-10" style={{ height: 280 }}>
              <img src={post.thumbnail} alt="" style={{ width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.8) contrast(1.05) saturate(0.85)" }} />
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className={`text-[10px] font-mono tracking-[0.3em] px-2.5 py-1 rounded border ${cls}`}>{post.tag}</span>
            <span className="font-mono text-[10px] text-white/42">{post.date}</span>
            <span className="font-mono text-[10px] text-white/42">· {post.readTime} READ</span>
          </div>

          <h1 className="font-black text-white leading-[1] mb-8"
            style={{ fontSize:"clamp(38px,5vw,76px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.03em" }}>
            {post.title}
          </h1>

          <div className="text-violet-200/55 italic text-xl leading-relaxed mb-12 pb-12 border-b border-white/8">{post.excerpt}</div>
          <div className="space-y-7 text-white/67 text-[17px] leading-[1.75]" style={{ textWrap:"pretty" }}>
            {(post.body || ["More content coming soon."]).map((para, i) => <p key={i}>{para}</p>)}
          </div>

          <div className="mt-16 pt-8 border-t border-white/8">
            <div className="font-mono text-[10px] tracking-[0.3em] text-violet-300/65 mb-4">— END_OF_ENTRY</div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-violet-500/20 grid place-items-center text-violet-300 font-bold text-sm">MA</div>
                <div>
                  <div className="text-white text-sm font-medium">Mohammad Mahabub Alam</div>
                  <div className="text-white/38 text-xs font-mono">JR_FULL_STACK_DEV</div>
                </div>
              </div>
              <button onClick={onClose} className="text-[11px] font-mono text-white/45 hover:text-violet-300 transition-colors">CLOSE ✕</button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

function BlogDetailColumn({ post, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
  const cls = blogTagCls(post.tag);

  return (
    <div className="fixed inset-0 z-[100] flex animate-[fadeIn_0.3s_ease]" data-screen-label="Blog Detail">
      <div className="w-68 shrink-0 border-r border-white/8 overflow-y-auto flex flex-col p-8" style={{ width:"272px", background:"#05050c" }}>
        <button onClick={onClose} className="font-mono text-[11px] tracking-[0.25em] text-white/45 hover:text-violet-300 transition-colors flex items-center gap-2 mb-10">← BACK</button>
        <div className="font-mono text-[9px] tracking-[0.3em] text-white/28 mb-1.5">ENTRY</div>
        <div className="font-black text-white text-3xl mb-8" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{post.id}</div>
        <div className="space-y-7">
          <div>
            <div className="font-mono text-[9px] tracking-[0.25em] text-white/28 mb-2">CATEGORY</div>
            <span className={`text-[10px] font-mono tracking-[0.22em] px-2.5 py-1 rounded border ${cls}`}>{post.tag}</span>
          </div>
          <div>
            <div className="font-mono text-[9px] tracking-[0.25em] text-white/28 mb-1.5">DATE</div>
            <div className="text-sm text-white/60 font-mono">{post.date}</div>
          </div>
          <div>
            <div className="font-mono text-[9px] tracking-[0.25em] text-white/28 mb-1.5">READ TIME</div>
            <div className="text-sm text-white/60 font-mono">{post.readTime}</div>
          </div>
        </div>
        <div className="mt-auto pt-8 border-t border-white/8">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-violet-500/20 grid place-items-center text-violet-300 font-bold text-sm shrink-0">MA</div>
            <div>
              <div className="text-white text-xs font-medium">Mahabub Alam</div>
              <div className="text-white/32 text-[10px] font-mono">JR_FULL_STACK</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-[#08080d]">
        <article className="max-w-2xl mx-auto px-10 py-16">
          {post.thumbnail && (
            <div className="rounded-xl overflow-hidden mb-10" style={{ height: 220 }}>
              <img src={post.thumbnail} alt="" style={{ width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.8) saturate(0.85)" }} />
            </div>
          )}
          <h1 className="font-black text-white leading-[1.02] mb-6"
            style={{ fontSize:"clamp(32px,4vw,62px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.03em" }}>
            {post.title}
          </h1>
          <div className="text-violet-200/52 italic text-lg leading-relaxed mb-10 pb-10 border-b border-white/8">{post.excerpt}</div>
          <div className="space-y-6 text-white/65 text-[17px] leading-[1.78]" style={{ textWrap:"pretty" }}>
            {(post.body || ["More content coming soon."]).map((para, i) => <p key={i}>{para}</p>)}
          </div>
          <div className="mt-14 pt-8 border-t border-white/8 font-mono text-[10px] tracking-[0.3em] text-violet-300/55">— END_OF_ENTRY</div>
        </article>
      </div>
    </div>
  );
}

function BlogDetailReader({ post, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
  const cls = blogTagCls(post.tag);

  return (
    <div className="fixed inset-0 z-[100] bg-[#08080d] overflow-y-auto animate-[fadeIn_0.3s_ease]" data-screen-label="Blog Detail">
      <div className="sticky top-0 z-10 px-8 py-5">
        <button onClick={onClose} className="font-mono text-[10px] tracking-[0.3em] text-white/38 hover:text-violet-300 transition-colors flex items-center gap-2">← BACK_TO_BLOG</button>
      </div>

      <article className="max-w-[680px] mx-auto px-8 pb-28">
        {post.thumbnail && (
          <div className="rounded-2xl overflow-hidden mb-10 -mx-8" style={{ height: 260 }}>
            <img src={post.thumbnail} alt="" style={{ width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.75) contrast(1.05) saturate(0.9)" }} />
          </div>
        )}

        <div className="flex items-center gap-3 mb-10">
          <span className={`text-[9px] font-mono tracking-[0.3em] px-2.5 py-1 rounded border ${cls}`}>{post.tag}</span>
          <span className="text-white/25">·</span>
          <span className="font-mono text-[10px] text-white/32">{post.date}</span>
          <span className="text-white/25">·</span>
          <span className="font-mono text-[10px] text-white/32">{post.readTime} READ</span>
        </div>

        <h1 className="font-black text-white leading-[1.04] mb-8"
          style={{ fontSize:"clamp(34px,5vw,70px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.035em" }}>
          {post.title}
        </h1>

        <p className="text-white/52 text-xl leading-[1.68] mb-12 pb-12 border-b border-white/6 italic">{post.excerpt}</p>
        <div className="space-y-6 text-white/65 text-[18px] leading-[1.82]" style={{ textWrap:"pretty" }}>
          {(post.body || ["More content coming soon."]).map((para, i) => <p key={i}>{para}</p>)}
        </div>
        <div className="mt-20 font-mono text-[10px] tracking-[0.3em] text-white/18">{"/* end of entry */"}</div>
      </article>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
//  PAGE
// ══════════════════════════════════════════════════════════════

function BlogPage({ blogCardVariant = "b1", blogDetailVariant = "bd1" }) {
  const [open,   setOpen]   = useState(null);
  const [filter, setFilter] = useState("all");
  const posts = window.PORTFOLIO_DATA.blog;

  const filters = [
    { id: "all",            label: "ALL_POSTS"      },
    { id: "DESIGN_SYSTEMS", label: "DESIGN_SYSTEMS" },
    { id: "FRONTEND",       label: "FRONTEND"       },
    { id: "ARCHITECTURE",   label: "ARCHITECTURE"   },
  ];
  const filtered = filter === "all" ? posts : posts.filter(p => p.tag === filter);

  const CARD_COMPS   = { b1: BlogCardFeatured, b2: BlogCardChronicle, b3: BlogCardArchive };
  const DETAIL_COMPS = { bd1: BlogDetailOverlay, bd2: BlogDetailColumn, bd3: BlogDetailReader };
  const CardComp   = CARD_COMPS[blogCardVariant]     || BlogCardFeatured;
  const DetailComp = DETAIL_COMPS[blogDetailVariant] || BlogDetailOverlay;

  const renderGrid = () => {
    if (blogCardVariant === "b2") {
      return (
        <div className="mt-12 border-t border-white/8">
          {filtered.map((post, i) => <CardComp key={post.id} post={post} index={i} onOpen={() => setOpen(post)} />)}
        </div>
      );
    }
    if (blogCardVariant === "b3") {
      return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
          {filtered.map((post, i) => <CardComp key={post.id} post={post} index={i} onOpen={() => setOpen(post)} />)}
        </div>
      );
    }
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 auto-rows-fr">
        {filtered.map((post, i) => <CardComp key={post.id} post={post} index={i} onOpen={() => setOpen(post)} />)}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#08080d] pt-24 pb-32 px-[max(48px,7vw)]" data-screen-label="Blog">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-baseline justify-between">
          <div className="font-mono text-[11px] tracking-[0.3em] text-violet-300/80">03 / BLOG_ARCHIVE</div>
          <div className="font-mono text-[10px] tracking-[0.3em] text-white/40 tabular-nums">{String(filtered.length).padStart(2, "0")} ENTRIES</div>
        </div>

        <h1 className="mt-2 font-black text-white leading-[0.9]"
          style={{ fontSize:"clamp(64px,9vw,140px)", fontFamily:"'Space Grotesk',sans-serif", letterSpacing:"-0.04em" }}>
          BLOG<span style={{ color:"#a78bfa" }}>_</span>
        </h1>

        <div className="mt-10 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
          <div className="flex-1 relative">
            <input type="text" placeholder="search.parameters( ... )"
              className="w-full bg-black/40 border border-white/8 rounded-full px-5 py-3 text-sm font-mono text-white placeholder:text-white/22 focus:border-violet-400/50 focus:outline-none transition-colors" />
            <svg className="absolute right-5 top-1/2 -translate-y-1/2 text-white/32" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map(f => (
              <button key={f.id} onClick={() => setFilter(f.id)}
                className="text-[10px] font-mono tracking-[0.2em] px-4 py-2 rounded-full border transition-all"
                style={{
                  borderColor: filter === f.id ? "rgba(167,139,250,0.6)" : "rgba(255,255,255,0.1)",
                  background:  filter === f.id ? "rgba(167,139,250,0.15)" : "transparent",
                  color:       filter === f.id ? "#c4b5fd" : "rgba(255,255,255,0.6)",
                }}>
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {renderGrid()}
      </div>

      {open && <DetailComp post={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

window.BlogPage = BlogPage;

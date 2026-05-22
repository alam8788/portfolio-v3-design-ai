// ============================================================
// PAGE TRANSITIONS — 4 variants
// ============================================================

// Wrapper that re-mounts content on key change to allow CSS transitions
function PageTransition({ pageKey, kind, children }) {
  const [displayKey, setDisplayKey] = useState(pageKey);
  const [phase, setPhase] = useState("idle"); // idle | out | in
  const [renderedChildren, setRenderedChildren] = useState(children);

  useEffect(() => {
    if (pageKey !== displayKey) {
      setPhase("out");
      const t1 = setTimeout(() => {
        setDisplayKey(pageKey);
        setRenderedChildren(children);
        setPhase("in");
        const t2 = setTimeout(() => setPhase("idle"), 700);
        return () => clearTimeout(t2);
      }, 500);
      return () => clearTimeout(t1);
    } else {
      setRenderedChildren(children);
    }
  }, [pageKey, children]);

  // Curtain wipe overlay
  return (
    <>
      <div className="w-full">{renderedChildren}</div>
      <TransitionOverlay kind={kind} phase={phase} />
    </>
  );
}

function TransitionOverlay({ kind, phase }) {
  if (kind === "curtain") {
    return (
      <div
        className="fixed inset-0 z-[9000] pointer-events-none"
        style={{
          background: "linear-gradient(90deg, #0a0a14 50%, #1a0a2e 100%)",
          transform: phase === "out" ? "translateX(0)" : phase === "in" ? "translateX(100%)" : "translateX(-100%)",
          transition: "transform 0.7s cubic-bezier(0.85, 0, 0.15, 1)",
        }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-violet-300 tracking-[0.4em] text-sm" style={{ opacity: phase === "out" ? 1 : 0, transition: "opacity 0.3s" }}>
          ◇ LOADING
        </div>
      </div>
    );
  }
  if (kind === "glitch") {
    return (
      <div className={`fixed inset-0 z-[9000] pointer-events-none ${phase !== "idle" ? "block" : "hidden"}`}>
        <div
          className="absolute inset-0 bg-[#0a0a14]"
          style={{
            clipPath: phase === "out"
              ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
              : phase === "in"
                ? "polygon(0 0, 100% 0, 100% 0, 0 0)"
                : "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
            transition: "clip-path 0.5s steps(8)",
          }}
        />
        <div className="absolute inset-0 mix-blend-screen" style={{
          background: "repeating-linear-gradient(0deg, rgba(167,139,250,0.15) 0px, rgba(167,139,250,0.15) 2px, transparent 2px, transparent 6px)",
          opacity: phase === "out" ? 1 : 0,
          transition: "opacity 0.3s",
        }} />
      </div>
    );
  }
  if (kind === "circular") {
    return (
      <div className={`fixed inset-0 z-[9000] pointer-events-none ${phase !== "idle" ? "block" : "hidden"}`}>
        <div
          className="absolute inset-0 bg-[#0a0a14]"
          style={{
            clipPath:
              phase === "out"
                ? "circle(140% at 100% 50%)"
                : phase === "in"
                  ? "circle(0% at 100% 50%)"
                  : "circle(0% at 100% 50%)",
            transition: "clip-path 0.7s cubic-bezier(0.65, 0, 0.35, 1)",
          }}
        />
      </div>
    );
  }
  // fade (default)
  return (
    <div
      className="fixed inset-0 z-[9000] pointer-events-none bg-[#0a0a14]"
      style={{
        opacity: phase === "out" ? 1 : 0,
        transition: "opacity 0.5s ease-out",
      }}
    />
  );
}

const TRANSITION_VARIANTS = {
  fade: { label: "Smooth Fade" },
  curtain: { label: "Curtain Wipe" },
  glitch: { label: "Glitch Cut" },
  circular: { label: "Circular Reveal" },
};

window.PageTransition = PageTransition;
window.TRANSITION_VARIANTS = TRANSITION_VARIANTS;

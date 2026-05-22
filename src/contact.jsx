// ============================================================
// CONTACT PAGE — Form only, beautifully centered
// ============================================================
const { useState, useEffect } = React;

function SocialIcon({ name, size = 18 }) {
  const fill = { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor" };
  if (name === "mail") return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>);
  return null;
}

function FormField({ label, value, onChange, placeholder, type = "text", multiline, focused, onFocus, onBlur }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="font-mono text-[10px] tracking-[0.25em] text-violet-300/80">{label}</div>
        {focused && <div className="font-mono text-[9px] tracking-[0.2em] text-violet-300/60 animate-pulse">▌LIVE</div>}
      </div>
      <div className="relative">
        {multiline ? (
          <textarea
            value={value}
            onChange={e => onChange(e.target.value)}
            onFocus={onFocus}
            onBlur={onBlur}
            placeholder={placeholder}
            rows={6}
            className="w-full bg-black/30 border rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none resize-none transition-all"
            style={{ borderColor: focused ? "rgba(167,139,250,0.6)" : "rgba(255,255,255,0.08)" }}
          />
        ) : (
          <input
            type={type}
            value={value}
            onChange={e => onChange(e.target.value)}
            onFocus={onFocus}
            onBlur={onBlur}
            placeholder={placeholder}
            className="w-full bg-black/30 border rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none transition-all"
            style={{ borderColor: focused ? "rgba(167,139,250,0.6)" : "rgba(255,255,255,0.08)" }}
          />
        )}
        {focused && (
          <div className="absolute -bottom-px left-3 right-3 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
        )}
      </div>
    </div>
  );
}

function ContactPage() {
  const [form, setForm]     = useState({ name: "", email: "", subject: "Project Inquiry", payload: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success
  const [focused, setFocused] = useState(null);
  const data = window.PORTFOLIO_DATA;

  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.payload) return;
    setStatus("sending");
    setTimeout(() => setStatus("success"), 1500);
    setTimeout(() => {
      setStatus("idle");
      setForm({ name: "", email: "", subject: "Project Inquiry", payload: "" });
    }, 4500);
  };

  return (
    <div className="min-h-screen bg-[#08080d] pt-24 pb-32 px-[max(48px,7vw)]" data-screen-label="Contact">

      {/* Ambient glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(109,40,217,0.08), transparent 65%)", filter: "blur(80px)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(167,139,250,0.07), transparent 65%)", filter: "blur(80px)" }} />
      </div>

      <div className="relative max-w-[1280px] mx-auto">

        {/* ── Page header ── */}
        <div className="flex items-baseline justify-between">
          <div className="font-mono text-[11px] tracking-[0.3em] text-violet-300/80">05 / ESTABLISH_LINK</div>
          <div className="font-mono text-[10px] tracking-[0.3em] text-white/40">SIGNAL: STRONG</div>
        </div>

        {/* ── Display heading ── */}
        <div className="mt-2 mb-14">
          <h1
            className="font-black text-white leading-[0.85]"
            style={{ fontSize: "clamp(64px, 10vw, 152px)", fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.04em" }}
          >
            <span>GET IN</span><br />
            <span style={{ color: "transparent", WebkitTextStroke: "1.5px rgba(167,139,250,0.85)" }}>TOUCH</span>
            <span className="text-violet-400">.</span>
          </h1>
          <p className="mt-5 text-white/50 leading-relaxed max-w-md text-[15px]">
            Available for full-time roles, freelance engagements,<br />and design-engineering collaborations.
          </p>
        </div>

        {/* ── Centred form ── */}
        <div className="max-w-[780px] mx-auto">

          {/* Thin rule */}
          <div className="flex items-center gap-4 mb-10">
            <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, rgba(167,139,250,0.5), transparent)" }} />
            <span className="font-mono text-[9px] tracking-[0.35em] text-violet-300/50">COMPOSE_MESSAGE</span>
            <div className="flex-1 h-px" style={{ background: "linear-gradient(270deg, rgba(167,139,250,0.5), transparent)" }} />
          </div>

          <form onSubmit={submit}>
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                border: "1px solid rgba(167,139,250,0.18)",
                background: "linear-gradient(145deg, rgba(167,139,250,0.04) 0%, rgba(0,0,0,0.55) 100%)",
                boxShadow: "0 40px 120px -30px rgba(109,40,217,0.25), inset 0 1px 0 rgba(255,255,255,0.04)",
              }}
            >
              {/* Glow behind card */}
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full pointer-events-none"
                style={{ background: "radial-gradient(ellipse, rgba(167,139,250,0.12), transparent 65%)", filter: "blur(50px)" }} />

              <div className="relative p-10 md:p-12">

                {/* Header label */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]" />
                  <div className="font-mono text-[10px] tracking-[0.3em] text-violet-300/70">// TRANSMISSION</div>
                </div>

                {/* Name + Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <FormField
                    label="IDENTITY"
                    value={form.name}
                    onChange={v => setForm({ ...form, name: v })}
                    placeholder="Your name"
                    focused={focused === "name"}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                  />
                  <FormField
                    label="SOURCE_MAIL"
                    type="email"
                    value={form.email}
                    onChange={v => setForm({ ...form, email: v })}
                    placeholder="you@domain.com"
                    focused={focused === "email"}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                  />
                </div>

                {/* Subject */}
                <div className="mb-6">
                  <div className="font-mono text-[10px] tracking-[0.25em] text-violet-300/80 mb-3">SUBJECT_VECTOR</div>
                  <div className="flex flex-wrap gap-2">
                    {["Project Inquiry", "Full-time Role", "Freelance", "Just say hi"].map(s => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setForm({ ...form, subject: s })}
                        className="text-[11px] font-mono tracking-wider px-3 py-1.5 rounded-full border transition-all"
                        style={{
                          borderColor: form.subject === s ? "rgba(167,139,250,0.6)" : "rgba(255,255,255,0.1)",
                          background:  form.subject === s ? "rgba(167,139,250,0.18)" : "transparent",
                          color:       form.subject === s ? "#c4b5fd" : "rgba(255,255,255,0.6)",
                        }}
                      >{s}</button>
                    ))}
                  </div>
                </div>

                {/* Payload */}
                <div className="mb-8">
                  <FormField
                    label="REQUEST_PAYLOAD"
                    value={form.payload}
                    onChange={v => setForm({ ...form, payload: v })}
                    placeholder="Describe your project, timeline, and any references..."
                    multiline
                    focused={focused === "payload"}
                    onFocus={() => setFocused("payload")}
                    onBlur={() => setFocused(null)}
                  />
                </div>

                {/* Footer row */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-6 border-t border-white/8">
                  <div className="font-mono text-[10px] tracking-[0.22em] text-white/38 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399] animate-pulse" />
                    END_TO_END_ENCRYPTED · NO TRACKING
                  </div>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-violet-400 text-violet-950 font-bold text-sm tracking-wide overflow-hidden transition-all hover:bg-violet-300 disabled:opacity-70"
                  >
                    <span className="relative z-10 font-mono tracking-[0.15em]">
                      {status === "idle"    && "EXECUTE_TRANSMIT"}
                      {status === "sending" && "TRANSMITTING..."}
                      {status === "success" && "SIGNAL RECEIVED ✓"}
                    </span>
                    {status === "idle" && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                        className="relative z-10 transition-transform group-hover:translate-x-1">
                        <path d="M5 12h14M13 5l7 7-7 7"/>
                      </svg>
                    )}
                    {status === "sending" && (
                      <span className="absolute inset-0 bg-violet-300/40" style={{ animation: "loadbar 1.5s ease-out" }} />
                    )}
                  </button>
                </div>

              </div>
            </div>
          </form>
        </div>

        {/* ── Bottom CTA strip ── */}
        <div className="mt-16 max-w-[780px] mx-auto rounded-2xl border border-white/8 bg-gradient-to-r from-violet-950/30 via-black to-violet-950/30 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-mono text-[10px] tracking-[0.3em] text-violet-300/80 mb-2">// PREFER_DIRECT</div>
            <div className="text-white text-xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Or skip the form — send a direct signal.
            </div>
          </div>
          <a
            href={`mailto:${data.email}`}
            className="font-mono text-sm tracking-wider px-5 py-3 rounded-full border border-violet-400/40 text-violet-200 hover:bg-violet-400/10 transition-all flex items-center gap-2 whitespace-nowrap"
          >
            <SocialIcon name="mail" size={16} /> {data.email}
          </a>
        </div>

      </div>

      <style>{`
        @keyframes loadbar { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
      `}</style>
    </div>
  );
}

window.ContactPage = ContactPage;

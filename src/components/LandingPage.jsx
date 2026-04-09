import { useState, useEffect, useRef, Fragment } from "react";

/* ─── Magnetic Button Hook ─── */
function useMagnetic(strength = 0.35) {
  const ref = useRef(null);
  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * strength;
    const dy = (e.clientY - cy) * strength;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  };
  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };
  return { ref, onMouseMove: handleMove, onMouseLeave: handleLeave };
}

/* ─── Animated Counter ─── */
function Counter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const num = parseInt(target.replace(/\D/g, ""), 10);
      let start = 0;
      const step = Math.ceil(num / 40);
      const timer = setInterval(() => {
        start += step;
        if (start >= num) { setCount(num); clearInterval(timer); }
        else setCount(start);
      }, 30);
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  const prefix = target.match(/^[^\d]*/)?.[0] || "";
  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

/* ─── Particle Background ─── */
function ParticleField() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const N = 55;
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.5,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.18)";
        ctx.fill();
      });
      pts.forEach((a, i) => {
        pts.slice(i + 1).forEach(b => {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 110) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(255,255,255,${0.06 * (1 - d / 110)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        });
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

/* ─── Feature Card ─── */
const FEATURES = [
  { icon: "◎", title: "Resume Score",   desc: "Real-time score out of 100 with detailed feedback and pinpointed improvement tips.",   accent: "#6366f1" },
  { icon: "◈", title: "ATS Checker",    desc: "Guarantee your resume clears Applicant Tracking Systems at every top company.",         accent: "#06b6d4" },
  { icon: "◇", title: "AI Improver",    desc: "Transform weak bullet points into sharp, impactful statements that recruiters love.",    accent: "#8b5cf6" },
  { icon: "◉", title: "Interview Prep", desc: "AI-generated interview questions tailored precisely to your skills and experience.",     accent: "#06b6d4" },
  { icon: "◆", title: "Project Ideas",  desc: "Five impressive, recruiter-approved projects crafted for your specific field.",          accent: "#f59e0b" },
  { icon: "◐", title: "Job Targeting",  desc: "Paste any job description — AI remolds your resume to match it perfectly.",             accent: "#10b981" },
  { icon: "▣", title: "Pro Templates",  desc: "Modern, Minimal, and Executive templates with one-click switching.",                    accent: "#6366f1" },
  { icon: "↓", title: "PDF Export",     desc: "Crystal-clean PDF output, formatted and ready to drop into any recruiter's inbox.",     accent: "#8b5cf6" },
];

const STEPS = [
  { n: "01", title: "Fill Your Details",  desc: "Smart guided form for info, education, skills, and projects.",     accent: "#6366f1" },
  { n: "02", title: "AI Optimizes It",    desc: "Instant score, ATS audit, and section-by-section AI improvements.", accent: "#8b5cf6" },
  { n: "03", title: "Download & Apply",   desc: "One-click PDF — start applying to dream companies today.",          accent: "#10b981" },
];

const STATS = [["50K+", "Resumes Created"], ["95%", "ATS Pass Rate"], ["5", "Templates"], ["100%", "Free Forever"]];

/* ═══════════════════════════════════════════════════════ */
export default function LandingPage({ onStart, onBuildFresh, onImport }) {
  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState("");
  const [navScrolled, setNavScrolled] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const magCTA = useMagnetic(0.28);
  const magNav = useMagnetic(0.2);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleBuildFresh = () => (onBuildFresh || onStart)();
  const handleImport = () => {
    if (importText.trim() && onImport) {
      onImport(importText.trim());
      setImportText(""); setShowImport(false);
    } else setShowImport(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --ink: #08090a;
          --ink2: #1c1d1f;
          --muted: #6b7280;
          --muted2: #9ca3af;
          --indigo: #6366f1;
          --violet: #8b5cf6;
          --cyan: #06b6d4;
          --surface: #f4f4f5;
          --border: #e4e4e7;
          --white: #ffffff;
          --font-display: 'Syne', sans-serif;
          --font-body: 'DM Sans', sans-serif;
        }

        .lp-root { font-family: var(--font-body); background: var(--white); color: var(--ink); overflow-x: hidden; }

        /* ── scroll reveal ── */
        .reveal { opacity: 0; transform: translateY(28px); transition: opacity .65s cubic-bezier(.22,1,.36,1), transform .65s cubic-bezier(.22,1,.36,1); }
        .reveal.visible { opacity: 1; transform: none; }

        /* ── nav ── */
        .lp-nav {
          position: sticky; top: 0; z-index: 100;
          padding: 0 32px;
          height: 64px; display: flex; align-items: center; justify-content: space-between;
          transition: background .3s, box-shadow .3s;
        }
        .lp-nav.scrolled { background: rgba(255,255,255,0.92); backdrop-filter: blur(16px); box-shadow: 0 1px 0 var(--border); }
        .lp-logo { font-family: var(--font-display); font-weight: 800; font-size: 17px; letter-spacing: -0.03em; display: flex; align-items: center; gap: 9px; color: var(--ink); text-decoration: none; }
        .lp-logo-mark {
          width: 32px; height: 32px; border-radius: 10px; display: flex; align-items: center; justify-content: center;
          background: linear-gradient(135deg, var(--indigo), var(--violet)); color: #fff; font-size: 14px; font-weight: 900;
          box-shadow: 0 4px 14px rgba(99,102,241,.35);
        }
        .nav-btn-ghost { background: none; border: none; cursor: pointer; font-family: var(--font-body); font-size: 14px; font-weight: 500; color: var(--muted); padding: 6px 14px; border-radius: 8px; transition: color .2s, background .2s; }
        .nav-btn-ghost:hover { color: var(--ink); background: var(--surface); }
        .nav-btn-cta {
          background: var(--ink); color: #fff; border: none; cursor: pointer;
          font-family: var(--font-body); font-size: 13px; font-weight: 600; letter-spacing: .01em;
          padding: 9px 20px; border-radius: 10px;
          box-shadow: 0 2px 12px rgba(0,0,0,.18);
          transition: transform .18s, box-shadow .18s, background .18s;
        }
        .nav-btn-cta:hover { background: var(--ink2); transform: translateY(-1px); box-shadow: 0 6px 20px rgba(0,0,0,.24); }

        /* ── hero ── */
        .lp-hero {
          position: relative; overflow: hidden; min-height: 100vh;
          background: #08090a;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 80px 24px 64px;
          text-align: center;
        }
        .hero-glow {
          position: absolute; width: 700px; height: 700px; border-radius: 50%;
          background: radial-gradient(circle, rgba(99,102,241,.22) 0%, transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%, -50%);
          animation: pulseGlow 6s ease-in-out infinite;
          pointer-events: none;
        }
        .hero-glow-2 {
          position: absolute; width: 400px; height: 400px; border-radius: 50%;
          background: radial-gradient(circle, rgba(139,92,246,.18) 0%, transparent 70%);
          top: 20%; right: 10%; pointer-events: none;
          animation: pulseGlow 8s ease-in-out 2s infinite;
        }
        @keyframes pulseGlow { 0%,100%{opacity:.6;transform:translate(-50%,-50%) scale(1)} 50%{opacity:1;transform:translate(-50%,-50%) scale(1.12)} }

        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 6px 16px; border-radius: 999px; font-size: 12px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase;
          background: rgba(99,102,241,.12); border: 1px solid rgba(99,102,241,.28); color: #a5b4fc;
          margin-bottom: 32px; animation: fadeSlideUp .7s .1s both;
        }
        .hero-badge-dot { width: 6px; height: 6px; border-radius: 50%; background: #818cf8; animation: blink 2s infinite; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.3} }

        .hero-h1 {
          font-family: var(--font-display); font-weight: 800; line-height: 1.04; letter-spacing: -0.03em;
          font-size: clamp(38px, 6.5vw, 72px);
          color: #fff; margin-bottom: 24px;
          animation: fadeSlideUp .7s .2s both;
        }
        .hero-gradient-text {
          background: linear-gradient(90deg, #a5f3fc 0%, #c4b5fd 50%, #fbbf24 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .hero-sub {
          font-size: 17px; color: #6b7280; line-height: 1.65; max-width: 480px; margin: 0 auto 44px;
          animation: fadeSlideUp .7s .3s both;
        }
        .hero-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; animation: fadeSlideUp .7s .4s both; }

        .btn-primary {
          padding: 14px 32px; border-radius: 12px; border: none; cursor: pointer;
          font-family: var(--font-body); font-size: 15px; font-weight: 700; letter-spacing: .01em;
          background: linear-gradient(135deg, var(--indigo), var(--violet));
          color: #fff;
          box-shadow: 0 4px 24px rgba(99,102,241,.4), 0 0 0 0 rgba(99,102,241,.3);
          transition: transform .2s, box-shadow .2s;
          position: relative; overflow: hidden;
        }
        .btn-primary::after {
          content:''; position:absolute; inset:0; border-radius:12px;
          background: linear-gradient(135deg, rgba(255,255,255,.15), transparent);
          opacity:0; transition: opacity .2s;
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 36px rgba(99,102,241,.5); }
        .btn-primary:hover::after { opacity:1; }

        .btn-ghost-hero {
          padding: 14px 32px; border-radius: 12px; cursor: pointer;
          font-family: var(--font-body); font-size: 15px; font-weight: 600;
          background: rgba(255,255,255,.06); border: 1.5px solid rgba(255,255,255,.14); color: #e5e7eb;
          transition: background .2s, transform .2s, border-color .2s;
        }
        .btn-ghost-hero:hover { background: rgba(255,255,255,.11); border-color: rgba(255,255,255,.25); transform: translateY(-2px); }

        /* stats row */
        .hero-stats { display: flex; justify-content: center; gap: 48px; flex-wrap: wrap; margin-top: 72px; animation: fadeSlideUp .7s .55s both; }
        .stat-item { text-align: center; }
        .stat-val { font-family: var(--font-display); font-size: 32px; font-weight: 800; color: #fff; letter-spacing: -0.03em; line-height: 1; }
        .stat-lbl { font-size: 12px; color: #4b5563; margin-top: 6px; font-weight: 500; text-transform: uppercase; letter-spacing: .06em; }

        /* divider */
        .stat-divider { width: 1px; height: 36px; background: rgba(255,255,255,.08); align-self: center; }

        /* scroll cue */
        .scroll-cue { position: absolute; bottom: 28px; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 6px; animation: fadeSlideUp .7s .7s both; }
        .scroll-cue-line { width: 1px; height: 40px; background: linear-gradient(to bottom, rgba(255,255,255,.3), transparent); }
        .scroll-cue-txt { font-size: 10px; color: #4b5563; letter-spacing: .1em; text-transform: uppercase; }

        @keyframes fadeSlideUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:none} }

        /* ── section wrapper ── */
        .section-wrap { max-width: 1100px; margin: 0 auto; padding: 0 24px; }

        /* ── features section ── */
        .lp-features { background: var(--surface); padding: 100px 24px; }
        .section-eyebrow { font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--indigo); margin-bottom: 12px; }
        .section-h2 { font-family: var(--font-display); font-size: clamp(26px,4vw,42px); font-weight: 800; letter-spacing: -0.03em; color: var(--ink); line-height: 1.1; margin-bottom: 12px; }
        .section-sub { font-size: 15px; color: var(--muted); line-height: 1.6; }

        .features-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; margin-top: 56px; }

        .feat-card {
          background: var(--white); border: 1px solid var(--border); border-radius: 16px;
          padding: 24px; cursor: default; position: relative; overflow: hidden;
          transition: transform .25s cubic-bezier(.22,1,.36,1), box-shadow .25s, border-color .25s;
        }
        .feat-card::before {
          content:''; position:absolute; inset:0; opacity:0; border-radius:16px;
          transition: opacity .25s;
        }
        .feat-card:hover { transform: translateY(-4px); box-shadow: 0 16px 48px rgba(0,0,0,.1); border-color: transparent; }
        .feat-card:hover::before { opacity:1; }

        .feat-icon-wrap { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 20px; margin-bottom: 18px; transition: transform .25s; }
        .feat-card:hover .feat-icon-wrap { transform: scale(1.12) rotate(-4deg); }

        .feat-title { font-family: var(--font-display); font-size: 15px; font-weight: 700; color: var(--ink); margin-bottom: 8px; letter-spacing: -0.01em; }
        .feat-desc { font-size: 13px; color: var(--muted); line-height: 1.65; }

        /* ── steps section ── */
        .lp-steps { background: var(--white); padding: 100px 24px; }
        .steps-grid { display: flex; justify-content: center; gap: 0; flex-wrap: wrap; margin-top: 64px; position: relative; }
        .steps-grid::before {
          content:''; position:absolute; top: 30px; left: 50%; transform: translateX(-50%);
          width: 60%; height: 1px; background: linear-gradient(90deg, transparent, var(--border), transparent);
        }
        .step-card { flex: 1; min-width: 200px; max-width: 260px; text-align: center; padding: 0 24px; position: relative; }
        .step-num {
          width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
          font-family: var(--font-display); font-size: 16px; font-weight: 800; margin: 0 auto 20px;
          position: relative; z-index: 1;
          background: var(--white); border: 2px solid var(--border);
          transition: transform .3s, border-color .3s, box-shadow .3s;
        }
        .step-card:hover .step-num { transform: scale(1.1); box-shadow: 0 8px 28px rgba(0,0,0,.12); }
        .step-title { font-family: var(--font-display); font-size: 15px; font-weight: 700; color: var(--ink); margin-bottom: 10px; letter-spacing: -0.01em; }
        .step-desc { font-size: 13px; color: var(--muted); line-height: 1.65; }

        /* ── CTA section ── */
        .lp-cta {
          position: relative; overflow: hidden; padding: 100px 24px;
          background: var(--ink);
          text-align: center;
        }
        .cta-glow { position:absolute; width:600px; height:600px; border-radius:50%; top:50%; left:50%; transform:translate(-50%,-50%); background:radial-gradient(circle,rgba(99,102,241,.2) 0%,transparent 70%); pointer-events:none; }
        .cta-h2 { font-family: var(--font-display); font-size: clamp(28px, 4.5vw, 52px); font-weight: 800; color: #fff; letter-spacing: -0.03em; margin-bottom: 16px; }
        .cta-sub { font-size: 16px; color: #6b7280; margin-bottom: 40px; }

        /* ── footer ── */
        .lp-footer { background: #050506; padding: 24px; text-align: center; font-size: 12px; color: #374151; letter-spacing: .04em; }

        /* ── modal ── */
        .modal-overlay { position:fixed; inset:0; z-index:200; display:flex; align-items:center; justify-content:center; padding:16px; background:rgba(0,0,0,.7); backdrop-filter:blur(6px); animation:fadeIn .2s; }
        .modal-box { background:#fff; border-radius:20px; padding:32px; width:100%; max-width:500px; animation:scaleIn .25s cubic-bezier(.22,1,.36,1); box-shadow:0 32px 100px rgba(0,0,0,.35); }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes scaleIn { from{opacity:0;transform:scale(.94)} to{opacity:1;transform:none} }

        .modal-title { font-family: var(--font-display); font-size: 20px; font-weight: 800; color: var(--ink); margin-bottom: 6px; letter-spacing: -0.02em; }
        .modal-sub { font-size: 13px; color: var(--muted); margin-bottom: 20px; }
        .modal-textarea {
          width:100%; height:160px; resize:none; padding:14px 16px;
          font-family: var(--font-body); font-size: 13px; color: var(--ink);
          background: var(--surface); border: 1.5px solid var(--border); border-radius: 12px;
          outline: none; transition: border-color .2s;
          line-height: 1.6;
        }
        .modal-textarea:focus { border-color: var(--indigo); box-shadow: 0 0 0 3px rgba(99,102,241,.1); }
        .modal-actions { display:flex; gap:10px; margin-top:16px; }
        .modal-btn-primary {
          flex:1; padding:12px; border-radius:10px; border:none; cursor:pointer;
          font-family: var(--font-body); font-size:14px; font-weight:700;
          background: var(--ink); color:#fff;
          transition: transform .18s, box-shadow .18s;
        }
        .modal-btn-primary:hover:not(:disabled) { transform:translateY(-1px); box-shadow:0 6px 20px rgba(0,0,0,.2); }
        .modal-btn-primary:disabled { opacity:.35; cursor:not-allowed; }
        .modal-btn-cancel {
          padding:12px 20px; border-radius:10px; border:none; cursor:pointer;
          font-family: var(--font-body); font-size:14px; font-weight:600; color:var(--muted);
          background: var(--surface); transition: background .2s, color .2s;
        }
        .modal-btn-cancel:hover { background: var(--border); color: var(--ink); }

        /* ── noise overlay ── */
        .noise { position:absolute; inset:0; pointer-events:none; opacity:.025; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); background-size:200px; }
      `}</style>

      <div className="lp-root">

        {/* ── Navbar ── */}
        <nav className={`lp-nav ${navScrolled ? "scrolled" : ""}`}>
          <a className="lp-logo" href="#">
            <span className="lp-logo-mark">✦</span>
            SmartResume
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <button className="nav-btn-ghost">Login</button>
            <div {...magNav}>
              <button className="nav-btn-cta" onClick={handleBuildFresh}>Get Started Free</button>
            </div>
          </div>
        </nav>

        {/* ── Hero ── */}
        <section className="lp-hero">
          <div className="noise" />
          <ParticleField />
          <div className="hero-glow" />
          <div className="hero-glow-2" />

          <div style={{ position: "relative", zIndex: 2, maxWidth: 760, margin: "0 auto" }}>
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              AI-Powered · 100% Free for Students & Freshers
            </div>

            <h1 className="hero-h1">
              Build a Resume That<br />
              <span className="hero-gradient-text">Gets You Hired</span>
            </h1>

            <p className="hero-sub">
              Real-time preview, AI suggestions, ATS optimization, and instant PDF —
              everything a fresher needs to land their first role.
            </p>

            <div className="hero-actions">
              <div {...magCTA}>
                <button className="btn-primary" onClick={handleBuildFresh}>
                  Build Fresh Resume →
                </button>
              </div>
              <button className="btn-ghost-hero" onClick={() => setShowImport(true)}>
                Import Existing Resume
              </button>
            </div>

            {/* Stats */}
            <div className="hero-stats">
              {STATS.map(([v, l], i) => (
                <Fragment key={l}>
                  {i > 0 && <div className="stat-divider" />}
                  <div className="stat-item">
                    <div className="stat-val">
                      <Counter target={v} />
                    </div>
                    <div className="stat-lbl">{l}</div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>

          <div className="scroll-cue">
            <span className="scroll-cue-txt">Scroll</span>
            <div className="scroll-cue-line" />
          </div>
        </section>

        {/* ── Features ── */}
        <section className="lp-features">
          <div className="section-wrap">
            <RevealBlock>
              <div className="section-eyebrow">Features</div>
              <h2 className="section-h2">Everything to Land<br />Your Dream Job</h2>
              <p className="section-sub">8 powerful AI features — all in one beautifully designed builder</p>
            </RevealBlock>

            <div className="features-grid">
              {FEATURES.map((f, i) => (
                <RevealBlock key={f.title} delay={i * 45}>
                  <div
                    className="feat-card"
                    style={{
                      "--card-accent": f.accent,
                      "--card-accent-bg": f.accent + "10",
                      boxShadow: hoveredCard === i ? `0 0 0 1.5px ${f.accent}40, 0 20px 60px rgba(0,0,0,.1)` : undefined,
                    }}
                    onMouseEnter={() => setHoveredCard(i)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div className="feat-icon-wrap"
                      style={{ background: f.accent + "14", color: f.accent }}>
                      {f.icon}
                    </div>
                    <div className="feat-title">{f.title}</div>
                    <div className="feat-desc">{f.desc}</div>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* ── How it Works ── */}
        <section className="lp-steps">
          <div className="section-wrap" style={{ textAlign: "center" }}>
            <RevealBlock>
              <div className="section-eyebrow">Process</div>
              <h2 className="section-h2">Resume Ready in 3 Steps</h2>
              <p className="section-sub">Straightforward. Guided. Fast.</p>
            </RevealBlock>

            <div className="steps-grid">
              {STEPS.map((s, i) => (
                <RevealBlock key={s.n} delay={i * 100}>
                  <div className="step-card">
                    <div className="step-num" style={{ color: s.accent, borderColor: s.accent + "30" }}>
                      {s.n}
                    </div>
                    <div className="step-title">{s.title}</div>
                    <div className="step-desc">{s.desc}</div>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="lp-cta">
          <div className="noise" />
          <div className="cta-glow" />
          <div style={{ position: "relative", zIndex: 1 }}>
            <RevealBlock>
              <h2 className="cta-h2">Ready to Get Hired?</h2>
              <p className="cta-sub">Join 50,000+ students who launched their careers with SmartResume</p>
              <div {...magCTA}>
                <button className="btn-primary" onClick={handleBuildFresh}
                  style={{ fontSize: 16, padding: "16px 40px" }}>
                  Build Your Resume — Free →
                </button>
              </div>
            </RevealBlock>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="lp-footer">
          © 2025 SmartResume Builder · Built for Students & Freshers · Powered by AI
        </footer>

        {/* ── Import Modal ── */}
        {showImport && (
          <div className="modal-overlay" onClick={() => setShowImport(false)}>
            <div className="modal-box" onClick={e => e.stopPropagation()}>
              <div className="modal-title">Import Your Resume</div>
              <p className="modal-sub">Paste your existing resume text — we'll pre-fill the builder instantly.</p>
              <textarea
                className="modal-textarea"
                value={importText}
                onChange={e => setImportText(e.target.value)}
                placeholder="Paste resume text here…"
              />
              <div className="modal-actions">
                <button className="modal-btn-primary" onClick={handleImport} disabled={!importText.trim()}>
                  Import & Build →
                </button>
                <button className="modal-btn-cancel" onClick={() => { setShowImport(false); setImportText(""); }}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

/* ── Scroll Reveal Wrapper ── */
function RevealBlock({ children, delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
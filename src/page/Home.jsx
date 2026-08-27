import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  Upload,
  ScanEye,
  Bot,
  ShieldCheck,
  ArrowRight,
  Check,
  X,
  CircleHelp,
  Sparkles,
  Clock,
  Menu,
  X as XIcon,
  FileStack,
  Radar,
  Users,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  DATA — every section renders from these arrays. Edit here only.   */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { id: "masalah", label: "Masalah" },
  { id: "solusi", label: "Cara Kerja" },
  { id: "fitur", label: "Fitur" },
  { id: "perbandingan", label: "Perbandingan" },
  { id: "harga", label: "Harga" },
  { id: "pasar", label: "Pasar" },
];

const PAIN_POINTS = [
  {
    icon: Radar,
    title: "Flow ribet, UX tidak praktis",
    body: "Alur pelaporan CoreTax berbelit — bahkan wajib pajak yang terbiasa digital tetap kebingungan.",
  },
  {
    icon: FileStack,
    title: "Isi kolom satu per satu",
    body: "Tidak ada bantuan konteks yang memadai, semua field diisi manual dari awal sampai akhir.",
  },
  {
    icon: Clock,
    title: "Workflow repetitif",
    body: "Proses yang berulang setiap bulan/tahun menguras waktu yang seharusnya bisa dipakai bekerja.",
  },
];

const STATS = [
  { value: 86.7, suffix: " Juta", label: "Penduduk terdaftar Wajib Pajak (2024)" },
  { value: 1.6, suffix: " Juta", label: "UMKM Wajib Pajak (>Rp500jt/tahun)" },
  { value: 2, suffix: "–4 Jam", label: "Waktu yang dihemat per SPT" },
];

const STEPS = [
  {
    n: "01",
    icon: Upload,
    title: "Upload dokumen",
    body: "Unggah invoice, bukti potong, slip gaji, atau rekening koran ke satu platform terpusat.",
  },
  {
    n: "02",
    icon: ScanEye,
    title: "AI membaca & memvalidasi",
    body: "OCR dan AI mengekstrak data penting, lalu memvalidasinya terhadap korpus regulasi pajak.",
  },
  {
    n: "03",
    icon: Bot,
    title: "Agent mengisi CoreTax",
    body: "Agentic AI menjalankan browser automation untuk mengisi dan menyiapkan filing secara mandiri.",
  },
  {
    n: "04",
    icon: ShieldCheck,
    title: "Review & submit",
    body: "Anda meninjau audit trail yang transparan, lalu cukup klik submit. Selesai.",
  },
];

const FEATURES = [
  {
    icon: ScanEye,
    title: "Document Intelligence & AI Validation",
    body: "AI dan OCR mengekstrak serta memvalidasi data dokumen untuk mengurangi human error dan proses manual.",
  },
  {
    icon: Bot,
    title: "Autonomous CoreTax Filing Agent",
    body: "Agentic AI yang mampu menjalankan proses filing CoreTax secara otomatis melalui browser automation.",
  },
  {
    icon: ShieldCheck,
    title: "Audit Trail & Transparent Review",
    body: "Seluruh aktivitas filing tercatat secara transparan untuk mempermudah tracking, review, dan audit.",
  },
];

const COMPARISON_ROWS = [
  { fitur: "Automated document intelligence", konsultan: false, kompetitor: true, sajak: true },
  { fitur: "CoreTax filing automation", konsultan: false, kompetitor: false, sajak: true },
  { fitur: "Audit trail transparan", konsultan: "?", kompetitor: "?", sajak: true },
  { fitur: "Bisa handle bulk document", konsultan: true, kompetitor: true, sajak: true },
  { fitur: "Biaya rata-rata", konsultan: "Rp5jt – ratusan juta", kompetitor: "Rp5–50jt/bulan", sajak: "Mulai Rp19rb/filing" },
];

const PRICING = [
  {
    name: "Pay-per-Filing",
    price: "Rp 19rb – 49rb",
    unit: "/ SPT",
    tag: "D2C",
    body: "Rp49rb untuk SPT Tahunan, Rp19rb untuk SPT Masa. Barrier masuk paling rendah.",
  },
  {
    name: "Unlimited",
    price: "Rp 199rb",
    unit: "/ bulan",
    tag: "D2C",
    body: "Filing tanpa batas untuk individu atau UMKM dengan banyak kewajiban pajak.",
    highlight: true,
  },
  {
    name: "SaaS Konsultan / KAP",
    price: "Rp 800rb – 3jt",
    unit: "/ bulan",
    tag: "B2B",
    body: "Dashboard multi-klien, automation workflow, dan filing monitoring untuk kantor akuntan.",
  },
  {
    name: "Enterprise PPh 21",
    price: "Rp 5jt – 20jt",
    unit: "/ bulan",
    tag: "B2B",
    body: "Agent memproses laporan PPh 21 seluruh karyawan langsung dari export payroll.",
  },
];

const MARKET = [
  { key: "TAM", value: "Rp 38 Triliun", desc: "Seluruh pasar digital tax & compliance di Indonesia.", size: 100 },
  { key: "SAM", value: "Rp 4.8 Triliun", desc: "Individu (freelancer, digital kreatif) + UMKM.", size: 68 },
  { key: "SOM", value: "Rp 55 Miliar", desc: "1.15% dari SAM — target adopsi awal 3–5 tahun.", size: 38 },
];

const TEAM = [
  { name: "Abraham Gregorius Anderson Thio", role: "CEO" },
  { name: "Axel Sanjiro Yang", role: "COO" },
  { name: "Stanislaus Alva Jufinto", role: "CTO" },
];

const LOG_STEPS = [
  {
    label: "Upload",
    lines: ["bukti_potong_2026.pdf diterima", "slip_gaji_maret.pdf diterima", "2 dokumen masuk antrean OCR"],
  },
  {
    label: "Ekstraksi AI",
    lines: ["Membaca field NPWP & masa pajak", "Mencocokkan ke korpus PMK/PP terbaru", "Validasi data: cocok, 0 anomali"],
  },
  {
    label: "Mengisi CoreTax",
    lines: ["Membuka portal CoreTax", "Mengisi SPT Tahunan Orang Pribadi", "Menyimpan draft otomatis"],
  },
  {
    label: "Selesai",
    lines: ["Audit trail siap ditinjau", "Menunggu konfirmasi Anda", "Status: siap submit"],
  },
];

/* ------------------------------------------------------------------ */
/*  UTILITIES                                                          */
/* ------------------------------------------------------------------ */

function useInView(options) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, ...options }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []); // eslint-disable-line

  return [ref, inView];
}

function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "reveal--in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function CountUp({ value, suffix = "", decimals }) {
  const [ref, inView] = useInView();
  const [display, setDisplay] = useState(0);
  const places = decimals ?? (value % 1 !== 0 ? 1 : 0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="countup">
      {display.toFixed(places)}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  SIGNATURE ELEMENT — the live "agent at work" mock console          */
/* ------------------------------------------------------------------ */

function AgentWorkspace() {
  const [step, setStep] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    setVisibleLines(0);
    const lineTimer = setInterval(() => {
      setVisibleLines((v) => Math.min(v + 1, LOG_STEPS[step].lines.length));
    }, 550);
    const stepTimer = setTimeout(() => {
      setStep((s) => (s + 1) % LOG_STEPS.length);
    }, 2600);
    return () => {
      clearInterval(lineTimer);
      clearTimeout(stepTimer);
    };
  }, [step]);

  return (
    <div className="workspace">
      <div className="workspace__chrome">
        <span className="dot dot--r" />
        <span className="dot dot--y" />
        <span className="dot dot--g" />
        <span className="workspace__title">sajak — live automation workspace</span>
      </div>

      <div className="workspace__body">
        <div className="workspace__rail">
          {LOG_STEPS.map((s, i) => (
            <div key={s.label} className={`rail__item ${i === step ? "rail__item--active" : ""} ${i < step ? "rail__item--done" : ""}`}>
              <span className="rail__dot">{i < step ? <Check size={11} /> : i + 1}</span>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="workspace__log">
          {LOG_STEPS[step].lines.slice(0, visibleLines).map((line, i) => (
            <div className="log__line" key={`${step}-${i}`}>
              <span className="log__caret">›</span> {line}
            </div>
          ))}
          <div className="log__cursor" />
        </div>
      </div>

      <div className="workspace__footer">
        <span>
          <Sparkles size={13} /> Ditenagai agentic AI
        </span>
        <span>Hemat 2–4 jam / SPT</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SMALL PRESENTATIONAL PIECES                                       */
/* ------------------------------------------------------------------ */

function Logo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M6 26 L6 6 L26 6 L26 16 L16 16 L16 26 Z" fill="var(--yellow)" />
      <path d="M16 26 L36 26 L36 46 L16 46 L16 36 L26 36 L26 26 Z" fill="var(--navy)" />
    </svg>
  );
}

function CellMark({ v }) {
  if (v === true) return <Check className="cell cell--yes" size={18} />;
  if (v === false) return <X className="cell cell--no" size={18} />;
  if (v === "?") return <CircleHelp className="cell cell--maybe" size={18} />;
  return <span className="cell cell--text">{v}</span>;
}

/* ------------------------------------------------------------------ */
/*  APP                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = useCallback((id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="sajak">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

        :root{
          --bg-0:#0f2622;
          --bg-1:#1c3f39;
          --bg-2:#345f57;
          --panel: rgba(255,255,255,0.055);
          --panel-strong: rgba(255,255,255,0.09);
          --border: rgba(255,255,255,0.14);
          --orange:#e8632e;
          --orange-soft: rgba(232,99,46,0.16);
          --yellow:#f4c430;
          --navy:#232f6b;
          --mint:#8fd9ac;
          --mint-soft: rgba(143,217,172,0.14);
          --text:#f3f6f4;
          --muted: rgba(243,246,244,0.66);
          --faint: rgba(243,246,244,0.4);
          --display: 'Sora', sans-serif;
          --body: 'Inter', sans-serif;
          --mono: 'JetBrains Mono', monospace;
        }

        .sajak{
          background: linear-gradient(165deg, var(--bg-0) 0%, var(--bg-1) 48%, var(--bg-2) 100%);
          color: var(--text);
          font-family: var(--body);
          min-height: 100vh;
          overflow-x: hidden;
          position: relative;
        }
        .sajak *{ box-sizing: border-box; }
        .sajak h1, .sajak h2, .sajak h3{ font-family: var(--display); margin: 0; letter-spacing: -0.01em; }
        .sajak p{ margin: 0; }
        .sajak a{ color: inherit; text-decoration: none; }

        .glow{
          position: fixed; inset: 0; pointer-events: none; z-index: 0;
        }
        .glow::before, .glow::after{
          content:''; position: absolute; border-radius: 50%; filter: blur(90px); opacity: 0.35;
          animation: drift 22s ease-in-out infinite alternate;
        }
        .glow::before{ width: 46vw; height: 46vw; background: var(--orange); top: -12%; right: -10%; }
        .glow::after{ width: 38vw; height: 38vw; background: var(--yellow); bottom: -14%; left: -8%; animation-duration: 26s; animation-delay: -6s; }
        @keyframes drift{
          0%{ transform: translate(0,0) scale(1); }
          100%{ transform: translate(4%, 6%) scale(1.12); }
        }

        .section{ position: relative; z-index: 1; padding: 7rem clamp(1.25rem, 5vw, 5rem); }
        .section__head{ max-width: 46rem; margin-bottom: 3rem; }
        .eyebrow{
          display:inline-flex; align-items:center; gap:.5rem; font-family: var(--mono); font-size:.72rem;
          letter-spacing: .16em; text-transform: uppercase; color: var(--orange);
          background: var(--orange-soft); border: 1px solid rgba(232,99,46,0.35);
          padding: .4rem .85rem; border-radius: 999px; margin-bottom: 1.1rem;
        }
        .section__title{ font-size: clamp(1.9rem, 3.6vw, 2.9rem); font-weight: 700; }
        .section__body{ color: var(--muted); font-size: 1.05rem; margin-top: .9rem; line-height: 1.6; max-width: 40rem; }

        /* ---------- reveal animation ---------- */
        .reveal{ opacity: 0; transform: translateY(28px); transition: opacity .7s cubic-bezier(.2,.7,.2,1), transform .7s cubic-bezier(.2,.7,.2,1); }
        .reveal--in{ opacity: 1; transform: translateY(0); }

        /* ---------- nav ---------- */
        .nav{
          position: fixed; top:0; left:0; right:0; z-index: 50;
          display:flex; align-items:center; justify-content:space-between;
          padding: 1.1rem clamp(1.25rem, 5vw, 5rem);
          transition: background .3s ease, border-color .3s ease, backdrop-filter .3s ease;
          border-bottom: 1px solid transparent;
        }
        .nav--scrolled{
          background: rgba(15,38,34,0.78); backdrop-filter: blur(14px); border-color: var(--border);
        }
        .nav__brand{ display:flex; align-items:center; gap:.65rem; font-family: var(--display); font-weight: 800; font-size: 1.15rem; letter-spacing: .04em; }
        .nav__brand small{ display:block; font-family: var(--mono); font-weight: 400; font-size: .58rem; letter-spacing: .22em; color: var(--muted); }
        .nav__links{ display:flex; gap: 2rem; align-items:center; }
        .nav__link{ font-size: .92rem; color: var(--muted); transition: color .2s ease; cursor: pointer; background:none; border:none; font-family: var(--body); }
        .nav__link:hover{ color: var(--text); }
        .nav__cta{ display:none; }
        .nav__burger{ display:none; background:none; border:none; color: var(--text); cursor:pointer; }

        @media (max-width: 880px){
          .nav__links{
            position: fixed; inset: 0 0 0 auto; height: 100vh; width: min(80vw, 320px);
            background: var(--bg-0); flex-direction: column; justify-content: center; align-items: flex-start;
            gap: 1.6rem; padding: 2rem; transform: translateX(100%); transition: transform .35s ease;
            border-left: 1px solid var(--border);
          }
          .nav__links--open{ transform: translateX(0); }
          .nav__burger{ display:block; z-index: 60; }
        }

        /* ---------- buttons ---------- */
        .btn{
          display:inline-flex; align-items:center; gap:.55rem; font-weight:600; font-size:.94rem;
          padding:.85rem 1.5rem; border-radius: 999px; border: 1px solid transparent; cursor:pointer;
          transition: transform .2s ease, box-shadow .2s ease, background .2s ease, border-color .2s ease;
          font-family: var(--body);
        }
        .btn--primary{ background: var(--orange); color: #fff; box-shadow: 0 10px 30px -10px rgba(232,99,46,0.7); }
        .btn--primary:hover{ transform: translateY(-2px); box-shadow: 0 14px 34px -8px rgba(232,99,46,0.85); }
        .btn--ghost{ background: transparent; border-color: var(--border); color: var(--text); }
        .btn--ghost:hover{ border-color: var(--mint); color: var(--mint); }

        /* ---------- hero ---------- */
        .hero{
          min-height: 100vh; display:flex; flex-direction:column; justify-content:center;
          padding-top: 6rem;
        }
        .hero__grid{ display:grid; grid-template-columns: 1.05fr .95fr; gap: 3.5rem; align-items:center; }
        @media (max-width: 980px){ .hero__grid{ grid-template-columns: 1fr; } }
        .hero__eyebrow{ display:flex; align-items:center; gap:.6rem; font-family: var(--mono); font-size:.75rem; letter-spacing:.16em; text-transform:uppercase; color: var(--mint); margin-bottom: 1.4rem; }
        .hero__eyebrow::before{ content:''; width: 7px; height: 7px; border-radius:50%; background: var(--mint); box-shadow: 0 0 0 4px var(--mint-soft); }
        .hero h1{ font-size: clamp(2.4rem, 5.4vw, 4.2rem); font-weight: 800; line-height: 1.05; }
        .hero h1 span{ color: var(--orange); }
        .hero__lead{ margin-top: 1.4rem; font-size: 1.12rem; color: var(--muted); max-width: 34rem; line-height: 1.65; }
        .hero__ctas{ display:flex; flex-wrap:wrap; gap: 1rem; margin-top: 2.2rem; }
        .hero__stats{ display:flex; gap: 2.4rem; margin-top: 3rem; flex-wrap: wrap; }
        .hero__stat b{ display:block; font-family: var(--display); font-size: 1.6rem; }
        .hero__stat span{ font-size: .8rem; color: var(--faint); }

        /* ---------- workspace mock ---------- */
        .workspace{
          background: linear-gradient(160deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
          border: 1px solid var(--border); border-radius: 20px; overflow:hidden;
          box-shadow: 0 30px 60px -20px rgba(0,0,0,0.5);
          backdrop-filter: blur(6px);
        }
        .workspace__chrome{ display:flex; align-items:center; gap:.5rem; padding: .85rem 1.1rem; background: rgba(0,0,0,0.18); border-bottom: 1px solid var(--border); }
        .dot{ width:9px; height:9px; border-radius:50%; }
        .dot--r{ background:#e8632e; } .dot--y{ background:#f4c430; } .dot--g{ background:#8fd9ac; }
        .workspace__title{ margin-left:.6rem; font-family: var(--mono); font-size:.72rem; color: var(--faint); }
        .workspace__body{ display:grid; grid-template-columns: 150px 1fr; min-height: 230px; }
        .workspace__rail{ border-right: 1px solid var(--border); padding: 1.1rem .9rem; display:flex; flex-direction:column; gap:.9rem; }
        .rail__item{ display:flex; align-items:center; gap:.6rem; font-size:.78rem; color: var(--faint); transition: color .3s ease; }
        .rail__dot{ width:20px; height:20px; border-radius:50%; border:1px solid var(--border); display:flex; align-items:center; justify-content:center; font-size:.65rem; flex-shrink:0; }
        .rail__item--active{ color: var(--text); }
        .rail__item--active .rail__dot{ background: var(--orange); border-color: var(--orange); color:#fff; }
        .rail__item--done .rail__dot{ background: var(--mint); border-color: var(--mint); color:#0f2622; }
        .workspace__log{ padding: 1.2rem 1.3rem; font-family: var(--mono); font-size:.82rem; display:flex; flex-direction:column; gap:.65rem; }
        .log__line{ color: var(--text); animation: lineIn .4s ease both; }
        .log__caret{ color: var(--mint); margin-right: .3rem; }
        @keyframes lineIn{ from{ opacity:0; transform: translateY(4px); } to{ opacity:1; transform:none; } }
        .log__cursor{ width:7px; height:14px; background: var(--mint); animation: blink 1s step-end infinite; margin-top:.2rem; }
        @keyframes blink{ 50%{ opacity:0; } }
        .workspace__footer{ display:flex; justify-content:space-between; align-items:center; padding: .8rem 1.2rem; border-top:1px solid var(--border); font-size:.72rem; color: var(--faint); }
        .workspace__footer span{ display:flex; align-items:center; gap:.35rem; }

        /* ---------- pain points ---------- */
        .grid-3{ display:grid; grid-template-columns: repeat(3, 1fr); gap: 1.4rem; }
        @media (max-width: 900px){ .grid-3{ grid-template-columns: 1fr; } }
        .card{
          background: var(--panel); border: 1px solid var(--border); border-radius: 18px; padding: 1.8rem;
          transition: transform .3s ease, border-color .3s ease, background .3s ease;
        }
        .card:hover{ transform: translateY(-4px); border-color: rgba(232,99,46,0.4); background: var(--panel-strong); }
        .card__icon{
          width: 44px; height: 44px; border-radius: 12px; display:flex; align-items:center; justify-content:center;
          background: var(--orange-soft); color: var(--orange); margin-bottom: 1.1rem;
        }
        .card__title{ font-family: var(--display); font-weight: 700; font-size: 1.05rem; margin-bottom: .5rem; }
        .card__body{ color: var(--muted); font-size: .92rem; line-height: 1.55; }

        .stat-row{ display:flex; gap: clamp(1.5rem,4vw,4rem); margin-top: 3rem; flex-wrap:wrap; }
        .stat{ min-width: 180px; }
        .stat .countup{ font-family: var(--display); font-size: clamp(1.8rem,3vw,2.4rem); font-weight: 800; color: var(--mint); }
        .stat span{ display:block; margin-top:.35rem; font-size:.85rem; color: var(--muted); max-width: 15rem; }

        /* ---------- steps ---------- */
        .steps{ display:grid; grid-template-columns: repeat(4, 1fr); gap: 1.2rem; counter-reset: step; }
        @media (max-width: 980px){ .steps{ grid-template-columns: repeat(2,1fr); } }
        @media (max-width: 620px){ .steps{ grid-template-columns: 1fr; } }
        .step{ position:relative; padding: 1.9rem 1.5rem; background: var(--panel); border:1px solid var(--border); border-radius: 18px; }
        .step__n{ font-family: var(--mono); color: var(--faint); font-size: .8rem; letter-spacing: .1em; }
        .step__icon{ width: 42px; height:42px; border-radius: 12px; background: var(--mint-soft); color: var(--mint); display:flex; align-items:center; justify-content:center; margin: .9rem 0 1rem; }
        .step__title{ font-weight: 700; font-size: 1.02rem; margin-bottom:.45rem; }
        .step__body{ font-size: .88rem; color: var(--muted); line-height: 1.55; }
        .step__arrow{ position:absolute; top: 2rem; right: -1.35rem; color: var(--faint); z-index: 2; }
        @media (max-width: 980px){ .step__arrow{ display:none; } }

        /* ---------- comparison ---------- */
        .table-wrap{ overflow-x:auto; border-radius: 18px; border: 1px solid var(--border); }
        table.compare{ width:100%; border-collapse: collapse; min-width: 640px; background: var(--panel); }
        table.compare th, table.compare td{ padding: 1rem 1.3rem; text-align:center; border-bottom: 1px solid var(--border); font-size: .9rem; }
        table.compare th:first-child, table.compare td:first-child{ text-align:left; color: var(--muted); }
        table.compare thead th{ font-family: var(--display); font-size: .85rem; color: var(--muted); font-weight:600; background: rgba(0,0,0,0.15); }
        table.compare thead th.col--sajak{ color: #fff; background: var(--orange); }
        table.compare td.col--sajak{ background: rgba(232,99,46,0.1); font-weight:600; }
        table.compare tbody tr:last-child td{ border-bottom:none; }
        .cell--yes{ color: var(--mint); }
        .cell--no{ color: rgba(243,246,244,0.35); }
        .cell--maybe{ color: var(--yellow); }
        .cell--text{ font-family: var(--mono); font-size: .8rem; }

        /* ---------- pricing ---------- */
        .grid-4{ display:grid; grid-template-columns: repeat(4,1fr); gap: 1.2rem; }
        @media (max-width: 1080px){ .grid-4{ grid-template-columns: repeat(2,1fr); } }
        @media (max-width: 620px){ .grid-4{ grid-template-columns: 1fr; } }
        .price-card{ background: var(--panel); border: 1px solid var(--border); border-radius: 18px; padding: 1.8rem; display:flex; flex-direction:column; gap: .9rem; transition: transform .3s ease, border-color .3s ease; }
        .price-card:hover{ transform: translateY(-4px); }
        .price-card--highlight{ border-color: var(--orange); background: linear-gradient(160deg, rgba(232,99,46,0.14), rgba(232,99,46,0.02)); }
        .price-card__tag{ font-family: var(--mono); font-size:.66rem; letter-spacing:.14em; text-transform:uppercase; color: var(--mint); align-self:flex-start; background: var(--mint-soft); padding: .25rem .6rem; border-radius: 999px; }
        .price-card__name{ font-weight:700; font-size: 1.05rem; }
        .price-card__price{ font-family: var(--display); font-size: 1.7rem; font-weight: 800; }
        .price-card__price sub{ font-family: var(--body); font-size: .8rem; color: var(--muted); font-weight:400; }
        .price-card__body{ font-size: .86rem; color: var(--muted); line-height: 1.55; }

        /* ---------- market ---------- */
        .market{ display:flex; align-items:flex-end; gap: 2.2rem; flex-wrap: wrap; }
        .market__circle{
          border-radius: 50%; border: 1px solid var(--border); background: radial-gradient(circle at 30% 30%, rgba(232,99,46,0.25), rgba(255,255,255,0.02));
          display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding: 1.2rem;
          transition: transform .4s ease;
        }
        .market__circle:hover{ transform: scale(1.04); }
        .market__key{ font-family: var(--mono); font-size: .75rem; letter-spacing:.2em; color: var(--orange); }
        .market__value{ font-family: var(--display); font-weight: 800; font-size: clamp(1.1rem, 2vw, 1.6rem); margin: .3rem 0; }
        .market__list{ flex:1; min-width: 260px; display:flex; flex-direction:column; gap: 1.4rem; }
        .market__row{ display:flex; gap: 1rem; align-items:flex-start; }
        .market__row b{ font-family: var(--mono); color: var(--orange); font-size: .8rem; width: 3.5rem; flex-shrink:0; padding-top:.15rem; }
        .market__row p{ color: var(--muted); font-size: .92rem; line-height: 1.55; }

        /* ---------- footer ---------- */
        .footer{ position:relative; z-index:1; padding: 5rem clamp(1.25rem,5vw,5rem) 2.5rem; border-top: 1px solid var(--border); }
        .footer__top{ display:flex; justify-content:space-between; align-items:flex-start; gap: 2rem; flex-wrap:wrap; }
        .footer__tagline{ max-width: 24rem; color: var(--muted); font-size: .95rem; margin-top: .8rem; line-height:1.6; }
        .team{ display:flex; gap: 1.6rem; flex-wrap:wrap; }
        .team__member{ font-size:.85rem; }
        .team__member b{ display:block; font-family: var(--display); font-weight:700; }
        .team__member span{ color: var(--faint); font-family: var(--mono); font-size:.72rem; letter-spacing:.08em; text-transform:uppercase; }
        .footer__bottom{ margin-top: 3rem; display:flex; justify-content:space-between; flex-wrap:wrap; gap: 1rem; font-size:.78rem; color: var(--faint); }

        @media (prefers-reduced-motion: reduce){
          .reveal, .glow::before, .glow::after, .log__line, .log__cursor{ animation: none !important; transition: none !important; opacity:1 !important; transform:none !important; }
        }
      `}</style>

      <div className="glow" />

      {/* ---------------- NAV ---------------- */}
      <nav className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
        <div className="nav__brand">
          <Logo />
          <span>
            SAJAK
            <small>SAHABAT PAJAK</small>
          </span>
        </div>
        <div className={`nav__links ${menuOpen ? "nav__links--open" : ""}`}>
          {NAV_LINKS.map((l) => (
            <button key={l.id} className="nav__link" onClick={() => goTo(l.id)}>
              {l.label}
            </button>
          ))}
          <button className="btn btn--primary" onClick={() => goTo("harga")}>
            Coba Gratis <ArrowRight size={16} />
          </button>
        </div>
        <button className="nav__burger" onClick={() => setMenuOpen((m) => !m)} aria-label="Menu">
          {menuOpen ? <XIcon size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* ---------------- HERO ---------------- */}
      <header className="section hero" id="hero">
        <div className="hero__grid">
          <div>
            <Reveal className="hero__eyebrow">Automated Tax Compliance for Indonesia</Reveal>
            <Reveal as="h1" delay={80}>
              Stop pusingin pajak, <span>pakai Sajak.</span>
            </Reveal>
            <Reveal delay={160} className="hero__lead">
              Sajak adalah agentic AI yang benar-benar mengerjakan proses filing di CoreTax —
              bukan sekadar memandu Anda melakukannya. Upload dokumen, agent bekerja, Anda tinggal review.
            </Reveal>
            <Reveal delay={240} className="hero__ctas">
              <button className="btn btn--primary" onClick={() => goTo("harga")}>
                Coba Gratis 1x Filing <ArrowRight size={16} />
              </button>
              <button className="btn btn--ghost" onClick={() => goTo("solusi")}>
                Lihat cara kerja
              </button>
            </Reveal>
            <Reveal delay={320} className="hero__stats">
              <div className="hero__stat">
                <b>Upload → Review → Submit</b>
                <span>Alur kerja paling sederhana</span>
              </div>
              <div className="hero__stat">
                <b>Rp 19rb</b>
                <span>Mulai dari, per filing</span>
              </div>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <AgentWorkspace />
          </Reveal>
        </div>
      </header>

      {/* ---------------- PROBLEM ---------------- */}
      <section className="section" id="masalah">
        <Reveal className="section__head">
          <span className="eyebrow">Common Nightmare</span>
          <h2 className="section__title">CoreTax adalah momok tahunan bagi Subjek Wajib Pajak</h2>
          <p className="section__body">
            Setiap bulan Maret, seluruh wajib pajak harus melapor SPT tahunan. Platform yang seharusnya
            memudahkan justru menambah beban — bukannya integrasi, yang muncul malah kerumitan.
          </p>
        </Reveal>
        <div className="grid-3">
          {PAIN_POINTS.map((p, i) => (
            <Reveal as="div" delay={i * 100} key={p.title} className="card">
              <div className="card__icon">
                <p.icon size={20} />
              </div>
              <div className="card__title">{p.title}</div>
              <div className="card__body">{p.body}</div>
            </Reveal>
          ))}
        </div>
        <div className="stat-row">
          {STATS.map((s, i) => (
            <Reveal as="div" delay={i * 90} key={s.label} className="stat">
              <CountUp value={s.value} suffix={s.suffix} />
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- SOLUTION ---------------- */}
      <section className="section" id="solusi">
        <Reveal className="section__head">
          <span className="eyebrow">Cara Kerja</span>
          <h2 className="section__title">Empat langkah, nol pemahaman CoreTax dibutuhkan</h2>
          <p className="section__body">
            Ini bukan chatbot pajak yang menjelaskan caranya — ini agent yang benar-benar mengerjakannya.
          </p>
        </Reveal>
        <div className="steps">
          {STEPS.map((s, i) => (
            <Reveal as="div" delay={i * 110} key={s.n} className="step">
              <div className="step__n">{s.n}</div>
              <div className="step__icon">
                <s.icon size={19} />
              </div>
              <div className="step__title">{s.title}</div>
              <div className="step__body">{s.body}</div>
              {i < STEPS.length - 1 && (
                <span className="step__arrow">
                  <ArrowRight size={18} />
                </span>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- FEATURES ---------------- */}
      <section className="section" id="fitur">
        <Reveal className="section__head">
          <span className="eyebrow">Key Features</span>
          <h2 className="section__title">Dibangun agar Anda tidak perlu membuka CoreTax sama sekali</h2>
        </Reveal>
        <div className="grid-3">
          {FEATURES.map((f, i) => (
            <Reveal as="div" delay={i * 100} key={f.title} className="card">
              <div className="card__icon">
                <f.icon size={20} />
              </div>
              <div className="card__title">{f.title}</div>
              <div className="card__body">{f.body}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- COMPARISON ---------------- */}
      <section className="section" id="perbandingan">
        <Reveal className="section__head">
          <span className="eyebrow">Unique Selling Point</span>
          <h2 className="section__title">Satu-satunya agentic AI yang mengerjakan filing, bukan menjelaskannya</h2>
        </Reveal>
        <Reveal className="table-wrap">
          <table className="compare">
            <thead>
              <tr>
                <th>Fitur</th>
                <th>Konsultan Konvensional</th>
                <th>Kompetitor SaaS</th>
                <th className="col--sajak">SAJAK</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((r) => (
                <tr key={r.fitur}>
                  <td>{r.fitur}</td>
                  <td>
                    <CellMark v={r.konsultan} />
                  </td>
                  <td>
                    <CellMark v={r.kompetitor} />
                  </td>
                  <td className="col--sajak">
                    <CellMark v={r.sajak} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      {/* ---------------- PRICING ---------------- */}
      <section className="section" id="harga">
        <Reveal className="section__head">
          <span className="eyebrow">Multiple Revenue Streams</span>
          <h2 className="section__title">Harga yang tumbuh bersama kebutuhan Anda</h2>
          <p className="section__body">Dari individu yang lapor sendiri, sampai KAP yang menangani ratusan klien.</p>
        </Reveal>
        <div className="grid-4">
          {PRICING.map((p, i) => (
            <Reveal
              as="div"
              delay={i * 90}
              key={p.name}
              className={`price-card ${p.highlight ? "price-card--highlight" : ""}`}
            >
              <span className="price-card__tag">{p.tag}</span>
              <div className="price-card__name">{p.name}</div>
              <div className="price-card__price">
                {p.price} <sub>{p.unit}</sub>
              </div>
              <div className="price-card__body">{p.body}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- MARKET ---------------- */}
      <section className="section" id="pasar">
        <Reveal className="section__head">
          <span className="eyebrow">Market Opportunity</span>
          <h2 className="section__title">Potensi pasar Sajak: TAM, SAM, SOM</h2>
        </Reveal>
        <div className="market">
          <div style={{ display: "flex", alignItems: "flex-end", gap: "1.4rem" }}>
            {MARKET.map((m, i) => (
              <Reveal
                as="div"
                delay={i * 120}
                key={m.key}
                className="market__circle"
                style={{ width: `${140 + m.size}px`, height: `${140 + m.size}px` }}
              >
                <span className="market__key">{m.key}</span>
                <span className="market__value">{m.value}</span>
              </Reveal>
            ))}
          </div>
          <div className="market__list">
            {MARKET.map((m, i) => (
              <Reveal as="div" delay={200 + i * 100} key={m.key} className="market__row">
                <b>{m.key}</b>
                <p>{m.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- FOOTER / CTA ---------------- */}
      <footer className="footer" id="tim">
        <div className="footer__top">
          <div>
            <div className="nav__brand">
              <Logo size={30} />
              <span>
                SAJAK
                <small>SAHABAT PAJAK</small>
              </span>
            </div>
            <p className="footer__tagline">
              Fakta dan data menunjukkan kebutuhan akan Sajak sangat nyata — UMKM, pekerja kreatif, hingga
              KAP dan enterprise akan menjadi semakin efisien.
            </p>
            <div style={{ marginTop: "1.6rem" }}>
              <button className="btn btn--primary" onClick={() => goTo("harga")}>
                Mulai lapor tanpa pusing <ArrowRight size={16} />
              </button>
            </div>
          </div>
          <div className="team">
            {TEAM.map((t) => (
              <div className="team__member" key={t.name}>
                <b>{t.name}</b>
                <span>{t.role}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Sajak — Sahabat Pajak. UREEKA Team.</span>
          <span style={{ display: "flex", alignItems: "center", gap: ".4rem" }}>
            <Users size={14} /> Dibangun untuk TechSprint Innovation Cup
          </span>
        </div>
      </footer>
    </div>
  );
}

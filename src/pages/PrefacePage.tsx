import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Network } from 'lucide-react';
import { EXHIBITION_CATEGORIES, EXHIBITION_PREFACE } from '../data/exhibitionData';
import { Header } from '../components/Header';

const ORBIT_TICKS = Array.from({ length: 48 }, (_, i) => {
  const rad = (i * 7.5 * Math.PI) / 180;
  const isMajor = i % 4 === 0;
  const r1 = isMajor ? 390 : 398;
  const r2 = 410;
  return {
    i,
    isMajor,
    x1: 1080 + r1 * Math.cos(rad),
    y1: 380 + r1 * Math.sin(rad),
    x2: 1080 + r2 * Math.cos(rad),
    y2: 380 + r2 * Math.sin(rad),
  };
});

const PREFACE_STARS = Array.from({ length: 46 }, (_, i) => {
  const n = i + 1 + 91;
  const palette = ['#EAE3D2', '#CBB07A', '#C8C4BC', '#9FAEC2'];
  const rx = Math.abs(Math.sin(n * 19.31 + 42.17) * 38124.71) % 1;
  const ry = Math.abs(Math.sin(n * 73.11 + 11.83) * 29143.43) % 1;
  const rs = Math.abs(Math.sin(n * 31.77 + 63.12) * 19532.12) % 1;
  const rc = Math.abs(Math.sin(n * 53.91 + 7.45) * 21831.94) % 1;
  const rt = Math.abs(Math.sin(n * 41.29 + 15.61) * 16721.38) % 1;
  const rd = Math.abs(Math.sin(n * 83.47 + 29.04) * 31291.52) % 1;
  const isMajor = rs > 0.84;
  return {
    id: i,
    x: Math.round(rx * 1440 * 10) / 10,
    y: Math.round(ry * 820 * 10) / 10,
    r: isMajor ? 1.6 : rs > 0.45 ? 1.05 : 0.75,
    color: palette[Math.floor(rc * palette.length)],
    cross: rs > 0.88,
    min: isMajor ? 0.22 : 0.12,
    max: isMajor ? 0.92 : 0.68,
    dur: `${(2.8 + rt * 4.0).toFixed(2)}s`,
    delay: `${(rd * 5.2).toFixed(2)}s`,
  };
});

export function PrefacePage() {
  const navigate = useNavigate();

  const handleEnterNetwork = () => {
    navigate('/network');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0C0C0E] text-[#F2EFE9]">
      <Header />

      {/* Click-anywhere Obsidian Copperplate Preface Stage */}
      <motion.main
        initial={{ opacity: 0.45 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        onClick={handleEnterNetwork}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleEnterNetwork();
          }
        }}
        aria-label="点击页面任意位置进入《真实与谎言》神经网络图"
        className="flex-1 cursor-pointer group relative overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 68% 54% at 24% 20%, rgba(132, 163, 196, 0.08), transparent 65%), radial-gradient(ellipse 56% 50% at 78% 72%, rgba(200, 120, 104, 0.08), transparent 65%)',
        }}
      >
        {/* Subtle Bronze Astronomical Chart Linework */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-75"
        >
          <defs>
            <radialGradient id="preface-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#CBB07A" stopOpacity="0.11" />
              <stop offset="55%" stopColor="#84A3C4" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#0C0C0E" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="1080" cy="380" r="460" fill="url(#preface-aura)" />
          <g fill="none">
            <g className="astrolabe-drift" style={{ transformOrigin: '1080px 380px' }}>
              <circle cx="1080" cy="380" r="240" stroke="#36343E" strokeWidth="0.9" strokeDasharray="3 7" />
              <circle cx="1080" cy="380" r="410" stroke="#5A4F3E" strokeWidth="1.05" strokeOpacity="0.7" />
              {ORBIT_TICKS.map((t) => (
                <line
                  key={t.i}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke={t.isMajor ? '#CBB07A' : '#3C3C46'}
                  strokeWidth={t.isMajor ? 1.15 : 0.75}
                  strokeOpacity={t.isMajor ? 0.72 : 0.45}
                />
              ))}
            </g>
            <g className="astrolabe-drift-reverse" style={{ transformOrigin: '1080px 380px' }}>
              <circle cx="1080" cy="380" r="560" stroke="#2D2C34" strokeWidth="0.85" strokeDasharray="5 8" />
              <ellipse
                cx="1080"
                cy="380"
                rx="490"
                ry="210"
                transform="rotate(-18 1080 380)"
                stroke="#857456"
                strokeWidth="0.9"
                strokeOpacity="0.46"
              />
            </g>
            <line x1="1080" y1="0" x2="1080" y2="820" stroke="#2A2932" strokeWidth="0.75" strokeOpacity="0.55" />
            <line x1="420" y1="380" x2="1440" y2="380" stroke="#2A2932" strokeWidth="0.75" strokeOpacity="0.55" />
          </g>
          {/* Twinkling Copperplate Star Points */}
          {PREFACE_STARS.map((star) => (
            <g
              key={`preface-star-${star.id}`}
              className="star-twinkle"
              style={
                {
                  '--star-min': star.min,
                  '--star-max': star.max,
                  '--star-dur': star.dur,
                  '--star-delay': star.delay,
                } as React.CSSProperties
              }
            >
              {star.cross && (
                <circle
                  cx={star.x}
                  cy={star.y}
                  r={star.r * 3.6}
                  fill={star.color}
                  fillOpacity="0.16"
                />
              )}
              <circle cx={star.x} cy={star.y} r={star.r} fill={star.color} />
              {star.cross && (
                <path
                  d={`M ${star.x - 5.5} ${star.y} L ${star.x + 5.5} ${star.y} M ${star.x} ${star.y - 5.5} L ${star.x} ${star.y + 5.5}`}
                  stroke={star.color}
                  strokeWidth="0.7"
                  strokeOpacity="0.72"
                />
              )}
            </g>
          ))}
        </svg>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 lg:py-16 space-y-12 relative z-10">
          {/* Top Index Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#26252B] text-xs font-mono text-[#98958E]">
            <span className="tracking-wider">{EXHIBITION_PREFACE.edition}</span>
            <span className="inline-flex items-center gap-2 text-[#CBB07A] font-medium">
              <Network className="w-3.5 h-3.5" aria-hidden="true" />
              <span>点击画面任意位置进入星象神经网络展厅 →</span>
            </span>
          </div>

          {/* Main Asymmetric Editorial Preface */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left 7 Columns: Title & Curatorial Preface */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <div className="font-display italic text-base sm:text-lg tracking-[0.18em] text-[#CBB07A]/90">
                  {EXHIBITION_PREFACE.englishTitle}
                </div>
                <h1
                  className="font-display font-semibold tracking-[-0.025em] leading-[1.04] text-[#F2EFE9] [text-wrap:balance]"
                  style={{ fontSize: 'clamp(2.9rem, 6.2vw, 5.4rem)' }}
                >
                  {EXHIBITION_PREFACE.title}
                </h1>
                <p className="text-lg sm:text-xl font-normal text-[#DCD8CF] leading-relaxed max-w-[42ch]">
                  {EXHIBITION_PREFACE.subtitle}
                </p>
              </div>

              {/* Brass Astrolabe Divider */}
              <div className="flex items-center gap-3 pt-2">
                <span className="w-12 h-px bg-[#CBB07A]/70" />
                <span className="text-[#CBB07A] text-xs leading-none" aria-hidden="true">◇</span>
                <span className="flex-1 h-px bg-[#26252B]" />
              </div>

              {/* Preface Essay */}
              <div className="space-y-5">
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-[#98958E]">
                  <span>展览序言 · CURATORIAL PREFACE</span>
                  <span className="text-[#CBB07A]/80">NO. 01 — 04</span>
                </div>
                <div className="space-y-4 text-[15.5px] sm:text-base leading-[1.9] text-[#D6D2CA] max-w-[64ch]">
                  {EXHIBITION_PREFACE.paragraphs.map((p, idx) => (
                    <p key={idx} className={idx === 0 ? 'editorial-dropcap' : ''}>
                      {p}
                    </p>
                  ))}
                </div>
                <blockquote className="py-4 border-y border-[#26252B] text-[15px] font-serif-sc italic text-[#C8C3BA] leading-relaxed">
                  {EXHIBITION_PREFACE.quote}
                </blockquote>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <span className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#151519] text-[#EAE3D2] border border-[#3E3930] text-xs font-medium tracking-wider group-hover:bg-[#CBB07A] group-hover:border-[#CBB07A] group-hover:text-[#0C0C0E] transition-colors duration-200 shadow-[0_14px_34px_rgba(0,0,0,0.65)]">
                  <span>点击任意位置，进入星象神经网络图</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
                <span className="font-display italic text-sm text-[#86837C]">
                  Seven Generations · Archive to Synthetic Reality
                </span>
              </div>
            </div>

            {/* Right 5 Columns: Curated Museum Triptych + 4 Constellations Architecture */}
            <div className="lg:col-span-5 space-y-8">
              {/* Featured Museum Plate Triptych */}
              <div className="space-y-3">
                <div className="museum-matte p-2 sm:p-2.5 group/plate">
                  <div className="relative overflow-hidden aspect-[16/10] bg-[#0A0A0D]">
                    <img
                      src="/assets/exhibition/fauna_centaur_field.jpg"
                      alt="Joan Fontcuberta — Fauna 档案图版"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover saturate-[0.88] contrast-[1.04] group-hover:saturate-100 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-baseline justify-between gap-2 text-[11px]">
                      <span className="font-display italic text-[#EAE3D2]">
                        Fig. I · Joan Fontcuberta — Fauna
                      </span>
                      <span className="font-mono text-[10px] text-[#CBB07A]">1987</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="museum-matte p-1.5">
                    <div className="relative overflow-hidden aspect-[4/3] bg-[#0A0A0D]">
                      <img
                        src="/assets/exhibition/fontcuberta_sputnik.jpg"
                        alt="Sputnik 宇航员肖像"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover saturate-[0.86] group-hover:saturate-100 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-2 left-2.5 right-2.5 font-display italic text-[11px] text-[#EAE3D2]">
                        Fig. II · Sputnik
                      </div>
                    </div>
                  </div>

                  <div className="museum-matte p-1.5">
                    <div className="relative overflow-hidden aspect-[4/3] bg-[#0A0A0D]">
                      <img
                        src="/assets/exhibition/bigdada_still_zuckerberg.jpg"
                        alt="Big Dada 合成影像"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover saturate-[0.86] group-hover:saturate-100 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-2 left-2.5 right-2.5 font-display italic text-[11px] text-[#EAE3D2]">
                        Fig. III · Big Dada
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean Hairline Constellations Index */}
              <div className="border-t border-[#2C2A26] pt-6 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#98958E]">
                    星图结构 · 从核心主题辐射
                  </span>
                  <span className="font-display italic text-sm text-[#CBB07A]">
                    IV Constellations
                  </span>
                </div>

                <div className="divide-y divide-[#222229] border-b border-[#222229]">
                  {EXHIBITION_CATEGORIES.map((cat) => (
                    <div
                      key={cat.id}
                      className="py-3.5 first:pt-1 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span
                          className="inline-flex items-center gap-2 font-display text-base font-semibold"
                          style={{ color: cat.accentColor }}
                        >
                          <span className="text-[10px]" aria-hidden="true">✦</span>
                          <span>{cat.code} · {cat.title}</span>
                        </span>
                        <span className="font-display italic text-xs text-[#86837C]">
                          {cat.englishTitle}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[#ABA79F]">
                        {cat.description}
                      </p>
                      <div className="font-mono text-[10.5px] text-[#7A7770]">
                        {cat.subtitle}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.main>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Network } from 'lucide-react';
import {
  DEFAULT_ARTIST_ID,
  EXHIBITION_EPILOGUE,
} from '../data/exhibitionData';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

const EPILOGUE_STARS = Array.from({ length: 40 }, (_, i) => {
  const n = i + 1 + 143;
  const palette = ['#EAE3D2', '#CBB07A', '#C8C4BC', '#9FAEC2'];
  const rx = Math.abs(Math.sin(n * 23.17 + 19.43) * 41293.19) % 1;
  const ry = Math.abs(Math.sin(n * 61.83 + 27.11) * 32941.73) % 1;
  const rs = Math.abs(Math.sin(n * 37.29 + 51.67) * 18423.41) % 1;
  const rc = Math.abs(Math.sin(n * 47.53 + 13.89) * 24193.61) % 1;
  const rt = Math.abs(Math.sin(n * 29.41 + 33.27) * 15821.84) % 1;
  const rd = Math.abs(Math.sin(n * 79.13 + 41.09) * 28491.37) % 1;
  const isMajor = rs > 0.84;
  return {
    id: i,
    x: Math.round(rx * 1440 * 10) / 10,
    y: Math.round(ry * 760 * 10) / 10,
    r: isMajor ? 1.55 : rs > 0.45 ? 1.05 : 0.75,
    color: palette[Math.floor(rc * palette.length)],
    cross: rs > 0.88,
    min: isMajor ? 0.22 : 0.12,
    max: isMajor ? 0.9 : 0.65,
    dur: `${(2.9 + rt * 4.1).toFixed(2)}s`,
    delay: `${(rd * 5.0).toFixed(2)}s`,
  };
});

export function EpiloguePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0C0C0E] text-[#F2EFE9]">
      <Header currentArtistId={DEFAULT_ARTIST_ID} />

      <motion.main
        initial={{ opacity: 0.45 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 relative overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 55% at 75% 22%, rgba(203, 176, 122, 0.08), transparent 65%), radial-gradient(ellipse 55% 50% at 22% 78%, rgba(126, 169, 156, 0.07), transparent 65%)',
        }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
        >
          <g fill="none">
            <g className="astrolabe-drift" style={{ transformOrigin: '320px 400px' }}>
              <circle cx="320" cy="400" r="220" stroke="#36343E" strokeWidth="0.9" strokeDasharray="3 6" />
              <circle cx="320" cy="400" r="380" stroke="#5A4F3E" strokeWidth="1.05" strokeOpacity="0.62" />
            </g>
            <g className="astrolabe-drift-reverse" style={{ transformOrigin: '320px 400px' }}>
              <circle cx="320" cy="400" r="540" stroke="#2D2C34" strokeWidth="0.85" strokeDasharray="5 7" />
            </g>
          </g>
          {EPILOGUE_STARS.map((star) => (
            <g
              key={`epilogue-star-${star.id}`}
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
                  r={star.r * 3.5}
                  fill={star.color}
                  fillOpacity="0.15"
                />
              )}
              <circle cx={star.x} cy={star.y} r={star.r} fill={star.color} />
              {star.cross && (
                <path
                  d={`M ${star.x - 5} ${star.y} L ${star.x + 5} ${star.y} M ${star.x} ${star.y - 5} L ${star.x} ${star.y + 5}`}
                  stroke={star.color}
                  strokeWidth="0.7"
                  strokeOpacity="0.65"
                />
              )}
            </g>
          ))}
        </svg>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 lg:py-16 space-y-14 relative z-10">
          {/* Top Breadcrumb Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#26252B] text-xs font-mono text-[#98958E]">
            <span className="font-display italic text-sm tracking-[0.14em] text-[#CBB07A]">
              {EXHIBITION_EPILOGUE.englishTitle}
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[#ABA79F] hover:text-[#F2EFE9] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>返回展览总序言</span>
            </Link>
          </div>

          {/* Epilogue Main Essay + Closing Thesis */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pb-12 border-b border-[#26262E]">
            <div className="lg:col-span-7 space-y-7">
              <h1
                className="font-display font-semibold tracking-[-0.02em] leading-[1.08] text-[#F2EFE9] [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.25rem, 4.6vw, 3.75rem)' }}
              >
                {EXHIBITION_EPILOGUE.title}
              </h1>

              <div className="flex items-center gap-3">
                <span className="w-12 h-px bg-[#CBB07A]/70" />
                <span className="text-[#CBB07A] text-xs leading-none" aria-hidden="true">◇</span>
                <span className="flex-1 h-px bg-[#26252B]" />
              </div>

              <div className="space-y-4 text-[15.5px] sm:text-base leading-[1.9] text-[#D6D2CA] max-w-[65ch]">
                {EXHIBITION_EPILOGUE.paragraphs.map((p, idx) => (
                  <p key={idx} className={idx === 0 ? 'editorial-dropcap' : ''}>
                    {p}
                  </p>
                ))}
              </div>

              <blockquote className="py-5 border-y border-[#2E2D29] font-display text-lg sm:text-xl font-medium italic text-[#EAE3D2] leading-relaxed max-w-[46ch]">
                {EXHIBITION_EPILOGUE.closingThesis}
              </blockquote>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/network"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#EAE3D2] text-[#0C0C0E] hover:bg-[#CBB07A] transition-colors"
                >
                  <Network className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>重返星象神经网络图</span>
                </Link>
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium border border-[#34312C] bg-[#151519] text-[#F2EFE9] hover:border-[#CBB07A] transition-colors"
                >
                  <span>浏览全部展品</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right 5 Columns: Curatorial Credits, Acknowledgements & Copyright */}
            <aside className="lg:col-span-5 space-y-5">
              <div className="museum-matte p-6 sm:p-8 space-y-6">
                <div className="space-y-2 pb-5 border-b border-[#24242C]">
                  <div className="font-mono text-[11px] tracking-wider text-[#CBB07A]">
                    {EXHIBITION_EPILOGUE.curatorialTeamTitle}
                  </div>
                  <div className="font-display text-xl font-semibold tracking-wide text-[#F2EFE9]">
                    {EXHIBITION_EPILOGUE.curatorialTeam}
                  </div>
                </div>

                <div className="space-y-2.5 pb-5 border-b border-[#24242C]">
                  <h2 className="font-mono text-[11px] tracking-wider text-[#7EA99C]">
                    {EXHIBITION_EPILOGUE.acknowledgementsTitle}
                  </h2>
                  <p className="text-sm leading-[1.85] text-[#D6D2CA]">
                    {EXHIBITION_EPILOGUE.acknowledgements}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <h2 className="font-mono text-[11px] tracking-wider text-[#98958E]">
                    {EXHIBITION_EPILOGUE.copyrightTitle}
                  </h2>
                  <p className="text-xs leading-[1.8] text-[#ABA79F]">
                    {EXHIBITION_EPILOGUE.copyright}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </motion.main>

      <Footer />
    </div>
  );
}

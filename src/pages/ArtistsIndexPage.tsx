import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ARTISTS, DEFAULT_ARTIST_ID, getCategoryById } from '../data/exhibitionData';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export function ArtistsIndexPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0C0C0E] text-[#F2EFE9]">
      <Header currentArtistId={DEFAULT_ARTIST_ID} />

      <motion.main
        initial={{ opacity: 0.45 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-12 space-y-12"
      >
        <div className="border-b border-[#26252B] pb-8 space-y-3">
          <div className="font-display italic text-sm tracking-[0.14em] text-[#CBB07A]">
            Lineage of Transmission · Generations 01 — {String(ARTISTS.length).padStart(2, '0')}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F2EFE9]">
            传递脉络中的艺术家
          </h1>
          <p className="text-[15px] leading-relaxed text-[#ABA79F] max-w-[65ch]">
            {ARTISTS.length} 组艺术家按概念传递的时间顺序排列——从 1977 年的机构档案重构与自然历史博物馆伪造标本，到 2024 年起对 AI 超写实图像传播与深度伪造的社会取证剖析。
          </p>
        </div>

        <div className="divide-y divide-[#222228] border-b border-[#222228]">
          {ARTISTS.map((artist) => {
            const category = getCategoryById(artist.categoryId);
            return (
              <article
                key={artist.id}
                className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center group"
              >
                <div className="lg:col-span-2 font-mono text-xs text-[#98958E] space-y-1.5 tabular-nums">
                  <div className="font-display italic text-4xl leading-none text-[#CBB07A]/75 group-hover:text-[#CBB07A] transition-colors">
                    {String(artist.generation).padStart(2, '0')}
                  </div>
                  <div style={{ color: category.accentColor }} className="pt-1 font-medium">
                    {category.code} · {category.title}
                  </div>
                  <div>{artist.years}</div>
                  <div className="text-[#86837C]">{artist.location}</div>
                </div>

                <div className="lg:col-span-3">
                  <Link
                    to={`/artist/${artist.id}`}
                    className="block museum-matte p-1.5 overflow-hidden hover:border-[#5E5749] transition-colors"
                  >
                    <div className="overflow-hidden bg-[#09090B]">
                      <img
                        src={artist.portraitThumbnail}
                        alt={artist.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-48 object-cover saturate-[0.86] group-hover:saturate-100 transition-all duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  </Link>
                </div>

                <div className="lg:col-span-5 space-y-2.5">
                  <h2 className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#F2EFE9]">
                    <Link
                      to={`/artist/${artist.id}`}
                      className="hover:text-[#CBB07A] transition-colors"
                    >
                      {artist.name}
                    </Link>
                  </h2>
                  <div className="text-xs text-[#86837C]">
                    {artist.disciplines.join(' · ')}
                  </div>
                  <p className="text-sm leading-[1.78] text-[#D6D2CA]">
                    {artist.shortBio}
                  </p>
                </div>

                <div className="lg:col-span-2 flex lg:justify-end">
                  <Link
                    to={`/artist/${artist.id}`}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#34312C] bg-[#141418] text-[#EAE3D2] hover:bg-[#CBB07A] hover:text-[#0C0C0E] hover:border-[#CBB07A] transition-colors whitespace-nowrap"
                  >
                    <span>进入艺术家页面</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </motion.main>

      <Footer />
    </div>
  );
}

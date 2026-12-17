import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  ARTISTS,
  DEFAULT_ARTIST_ID,
  EXHIBITION_CATEGORIES,
  EXHIBITION_EPILOGUE,
  getAllArtworks,
  getCategoryById,
} from '../data/exhibitionData';
import { CategoryId } from '../types/exhibition';
import { TRUTH_GAME_SESSION_KEY } from '../data/truthGameData';
import { DIARY_GAME_SESSION_KEY } from '../data/hitlerDiaryGameData';
import { CREATURES_GAME_SESSION_KEY } from '../data/creaturesGameData';
import { IDENTITY_GAME_SESSION_KEY } from '../data/identityGameData';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TruthOrLieGame } from '../components/TruthOrLieGame';
import { HitlerDiaryGame } from '../components/HitlerDiaryGame';
import { FictionalCreaturesGame } from '../components/FictionalCreaturesGame';
import { BecomingAnotherMeGame } from '../components/BecomingAnotherMeGame';

export function ExplorePage() {
  const [catFilter, setCatFilter] = useState<'all' | CategoryId>('all');
  const [section01Unlocked, setSection01Unlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(TRUTH_GAME_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [section01View, setSection01View] = useState<'game' | 'preface'>(() =>
    section01Unlocked ? 'preface' : 'game'
  );
  const [section02Unlocked, setSection02Unlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(DIARY_GAME_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [section02View, setSection02View] = useState<'game' | 'preface'>(() =>
    section02Unlocked ? 'preface' : 'game'
  );
  const [section03Unlocked, setSection03Unlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(CREATURES_GAME_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [section03View, setSection03View] = useState<'game' | 'preface'>(() =>
    section03Unlocked ? 'preface' : 'game'
  );
  const [section04Unlocked, setSection04Unlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(IDENTITY_GAME_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [section04View, setSection04View] = useState<'game' | 'preface'>(() =>
    section04Unlocked ? 'preface' : 'game'
  );

  const handleSelectFilter = (next: 'all' | CategoryId, forceGame?: boolean) => {
    setCatFilter(next);
    if (next === 'making-and-spread-of-lies') {
      setSection01View(forceGame ? 'game' : section01Unlocked ? 'preface' : 'game');
    } else if (next === 'evidence-and-truth') {
      setSection02View(forceGame ? 'game' : section02Unlocked ? 'preface' : 'game');
    } else if (next === 'constructing-fictional-realities') {
      setSection03View(forceGame ? 'game' : section03Unlocked ? 'preface' : 'game');
    } else if (next === 'self-presentation-and-identity') {
      setSection04View(forceGame ? 'game' : section04Unlocked ? 'preface' : 'game');
    }
  };

  const unlockSection01 = () => {
    setSection01Unlocked(true);
    setSection01View('preface');
    try {
      sessionStorage.setItem(TRUTH_GAME_SESSION_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
  };

  const unlockSection02 = () => {
    setSection02Unlocked(true);
    setSection02View('preface');
    try {
      sessionStorage.setItem(DIARY_GAME_SESSION_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
  };

  const unlockSection03 = () => {
    setSection03Unlocked(true);
    setSection03View('preface');
    try {
      sessionStorage.setItem(CREATURES_GAME_SESSION_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
  };

  const unlockSection04 = () => {
    setSection04Unlocked(true);
    setSection04View('preface');
    try {
      sessionStorage.setItem(IDENTITY_GAME_SESSION_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
  };
  const allWorks = useMemo(() => getAllArtworks(), []);

  const filtered = useMemo(() => {
    if (catFilter === 'all') return allWorks;
    return allWorks.filter((w) => w.categoryId === catFilter);
  }, [allWorks, catFilter]);

  const activeCategory = useMemo(
    () => (catFilter === 'all' ? null : getCategoryById(catFilter)),
    [catFilter]
  );

  const getArtist = (id: string) => ARTISTS.find((a) => a.id === id);

  return (
    <div className="min-h-screen flex flex-col bg-[#0C0C0E] text-[#F2EFE9]">
      <Header currentArtistId={DEFAULT_ARTIST_ID} />

      <motion.main
        initial={{ opacity: 0.45 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-12 space-y-12"
      >
        {/* Top Filter & Title Bar */}
        <div className="border-b border-[#26252B] pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="font-display italic text-sm tracking-[0.14em] text-[#CBB07A]">
              Exhibition Catalogue · {allWorks.length} Archival Works · IV Constellations
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F2EFE9] [text-wrap:balance]">
              作品分类总览
            </h1>
            <p className="text-[15px] leading-relaxed text-[#ABA79F] max-w-[62ch]">
              依四大策展分类单元阅读完整策展导语，并浏览对应的核心展品与延伸馆藏摄影、影像、手稿及声音档案。
            </p>
          </div>

          <div
            role="tablist"
            aria-label="按展览分类筛选作品"
            className="flex flex-wrap items-center gap-1 border border-[#26262C] bg-[#09090B] p-1 self-start lg:self-end"
          >
            <button
              type="button"
              role="tab"
              aria-selected={catFilter === 'all'}
              onClick={() => handleSelectFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                catFilter === 'all'
                  ? 'bg-[#F2EFE9] text-[#0C0C0E]'
                  : 'text-[#98958E] hover:text-[#F2EFE9] hover:bg-[#151519]'
              }`}
            >
              全部作品
            </button>
            {EXHIBITION_CATEGORIES.map((cat) => {
              const active = catFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectFilter(cat.id)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'text-[#0C0C0E] font-semibold'
                      : 'text-[#98958E] hover:text-[#F2EFE9] hover:bg-[#151519]'
                  }`}
                  style={active ? { backgroundColor: cat.accentColor } : undefined}
                >
                  {cat.code}｜{cat.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full 3-Paragraph Curatorial Essays Section (with Stage 1 Interactive Games before Sections 01 & 02) */}
        {activeCategory ? (
          activeCategory.id === 'making-and-spread-of-lies' && section01View === 'game' ? (
            <section
              aria-label="01｜谎言的制造与传播 展前真假辨识互动游戏"
              className="border border-[#2A2A32] bg-[#141418] relative"
            >
              <div
                className="h-[3px] w-full"
                style={{ backgroundColor: activeCategory.accentColor }}
              />
              <div className="p-6 sm:p-10">
                <TruthOrLieGame
                  onProceedToPreface={unlockSection01}
                  onSkipToPreface={unlockSection01}
                  onComplete={() => {
                    setSection01Unlocked(true);
                    try {
                      sessionStorage.setItem(TRUTH_GAME_SESSION_KEY, 'true');
                    } catch {
                      // Ignore storage restrictions
                    }
                  }}
                  proceedLabel="展开 01｜谎言的制造与传播 展区序言"
                />
              </div>
            </section>
          ) : activeCategory.id === 'evidence-and-truth' && section02View === 'game' ? (
            <section
              aria-label="02｜证据与真相 展前希特勒日记伪造事件互动"
              className="border border-[#2A2A32] bg-[#141418] relative"
            >
              <div
                className="h-[3px] w-full"
                style={{ backgroundColor: activeCategory.accentColor }}
              />
              <div className="p-6 sm:p-10">
                <HitlerDiaryGame
                  onProceedToPreface={unlockSection02}
                  onSkipToPreface={unlockSection02}
                  onComplete={() => {
                    setSection02Unlocked(true);
                    try {
                      sessionStorage.setItem(DIARY_GAME_SESSION_KEY, 'true');
                    } catch {
                      // Ignore storage restrictions
                    }
                  }}
                  proceedLabel="展开 02｜证据与真相 展区序言"
                />
              </div>
            </section>
          ) : activeCategory.id === 'constructing-fictional-realities' && section03View === 'game' ? (
            <section
              aria-label="03｜虚构现实的建构 展前奇异生物真伪辨识互动"
              className="border border-[#2A2A32] bg-[#141418] relative"
            >
              <div
                className="h-[3px] w-full"
                style={{ backgroundColor: activeCategory.accentColor }}
              />
              <div className="p-6 sm:p-10">
                <FictionalCreaturesGame
                  onProceedToPreface={unlockSection03}
                  onSkipToPreface={unlockSection03}
                  onComplete={() => {
                    setSection03Unlocked(true);
                    try {
                      sessionStorage.setItem(CREATURES_GAME_SESSION_KEY, 'true');
                    } catch {
                      // Ignore storage restrictions
                    }
                  }}
                  proceedLabel="展开 03｜虚构现实的建构 展区序言"
                />
              </div>
            </section>
          ) : activeCategory.id === 'self-presentation-and-identity' && section04View === 'game' ? (
            <section
              aria-label="04｜自我呈现与身份表演 展前身份转换互动"
              className="border border-[#2A2A32] bg-[#141418] relative"
            >
              <div
                className="h-[3px] w-full"
                style={{ backgroundColor: activeCategory.accentColor }}
              />
              <div className="p-6 sm:p-10">
                <BecomingAnotherMeGame
                  onProceedToPreface={unlockSection04}
                  onSkipToPreface={unlockSection04}
                  onComplete={() => {
                    setSection04Unlocked(true);
                    try {
                      sessionStorage.setItem(IDENTITY_GAME_SESSION_KEY, 'true');
                    } catch {
                      // Ignore storage restrictions
                    }
                  }}
                  proceedLabel="展开 04｜自我呈现与身份表演 展区序言"
                />
              </div>
            </section>
          ) : (
            <section
              aria-label={`${activeCategory.code}｜${activeCategory.title} 策展导语`}
              className="border border-[#2A2A32] bg-[#141418] relative"
            >
              <div
                className="h-[3px] w-full"
                style={{ backgroundColor: activeCategory.accentColor }}
              />
              <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 space-y-4">
                  <div className="font-mono text-xs tracking-wider" style={{ color: activeCategory.accentColor }}>
                    单元 {activeCategory.code} · {activeCategory.englishTitle}
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F2EFE9]">
                    {activeCategory.code}｜{activeCategory.title}
                  </h2>
                  {activeCategory.id === 'making-and-spread-of-lies' && (
                    <button
                      type="button"
                      onClick={() => setSection01View('game')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#3A3A44] bg-[#18181E] text-[#DC8E7E] hover:text-[#F2EFE9] hover:border-[#C87868] transition-colors cursor-pointer"
                    >
                      <span>重玩展前真假辨识测试</span>
                    </button>
                  )}
                  {activeCategory.id === 'evidence-and-truth' && (
                    <button
                      type="button"
                      onClick={() => setSection02View('game')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#3A3A44] bg-[#18181E] text-[#98C8B9] hover:text-[#F2EFE9] hover:border-[#7EA99C] transition-colors cursor-pointer"
                    >
                      <span>重玩展前日记辨识互动</span>
                    </button>
                  )}
                  {activeCategory.id === 'constructing-fictional-realities' && (
                    <button
                      type="button"
                      onClick={() => setSection03View('game')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#3A3A44] bg-[#18181E] text-[#9BBCE0] hover:text-[#F2EFE9] hover:border-[#84A3C4] transition-colors cursor-pointer"
                    >
                      <span>重玩展前生物辨识互动</span>
                    </button>
                  )}
                  {activeCategory.id === 'self-presentation-and-identity' && (
                    <button
                      type="button"
                      onClick={() => setSection04View('game')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#3A3A44] bg-[#18181E] text-[#DFC690] hover:text-[#F2EFE9] hover:border-[#CBB07A] transition-colors cursor-pointer"
                    >
                      <span>重玩展前身份转换互动</span>
                    </button>
                  )}
                  <div className="pt-3 border-t border-[#24242C] space-y-2">
                    <div className="font-mono text-[11px] text-[#86837C]">对应展品</div>
                    <div className="flex flex-col gap-1.5">
                      {activeCategory.featuredWorks.map((fw) => (
                        <Link
                          key={fw.artworkId}
                          to={`/artist/${fw.artistId}/artwork/${fw.artworkId}`}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F2EFE9] hover:text-[#DC8E7E] transition-colors"
                        >
                          <span>{fw.title}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-4 text-[15.5px] leading-[1.9] text-[#D6D2CA] max-w-[68ch]">
                  {activeCategory.paragraphs.map((p, idx) => (
                    <p key={idx} className={idx === 0 ? 'editorial-dropcap' : ''}>
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </section>
          )
        ) : (
          <section aria-label="四大策展单元导语全文" className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-semibold tracking-tight text-[#F2EFE9]">
                四大策展单元导语全文
              </h2>
              <span className="font-mono text-xs text-[#98958E]">
                点击对应卡片按钮可筛选该单元馆藏
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {EXHIBITION_CATEGORIES.map((cat) => (
                <article
                  key={cat.id}
                  className="museum-matte flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="h-[2px] w-full"
                      style={{ backgroundColor: cat.accentColor }}
                    />
                    <div className="p-6 sm:p-7 space-y-5">
                      <div className="border-b border-[#24242C] pb-4 flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <div
                            className="font-display italic text-xs tracking-[0.12em]"
                            style={{ color: cat.accentColor }}
                          >
                            {cat.englishTitle}
                          </div>
                          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F2EFE9]">
                            {cat.code} · {cat.title}
                          </h3>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {cat.id === 'making-and-spread-of-lies' && (
                            <button
                              type="button"
                              onClick={() => handleSelectFilter(cat.id, true)}
                              className="px-3 py-1.5 text-xs font-medium border border-[#C87868]/60 bg-[#231718] text-[#F2EFE9] hover:bg-[#C87868] hover:text-[#0C0C0E] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              展前真假测试
                            </button>
                          )}
                          {cat.id === 'evidence-and-truth' && (
                            <button
                              type="button"
                              onClick={() => handleSelectFilter(cat.id, true)}
                              className="px-3 py-1.5 text-xs font-medium border border-[#7EA99C]/60 bg-[#14201E] text-[#F2EFE9] hover:bg-[#7EA99C] hover:text-[#0C0C0E] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              展前日记互动
                            </button>
                          )}
                          {cat.id === 'constructing-fictional-realities' && (
                            <button
                              type="button"
                              onClick={() => handleSelectFilter(cat.id, true)}
                              className="px-3 py-1.5 text-xs font-medium border border-[#84A3C4]/60 bg-[#141C26] text-[#F2EFE9] hover:bg-[#84A3C4] hover:text-[#0C0C0E] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              展前生物辨识
                            </button>
                          )}
                          {cat.id === 'self-presentation-and-identity' && (
                            <button
                              type="button"
                              onClick={() => handleSelectFilter(cat.id, true)}
                              className="px-3 py-1.5 text-xs font-medium border border-[#CBB07A]/60 bg-[#211D15] text-[#F2EFE9] hover:bg-[#CBB07A] hover:text-[#0C0C0E] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              展前身份互动
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleSelectFilter(cat.id)}
                            className="px-3 py-1.5 text-xs font-medium border border-[#32323C] bg-[#1A1A20] text-[#DCD8CF] hover:border-[#F2EFE9] hover:text-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            筛选此单元
                          </button>
                        </div>
                      </div>

                      <div className="space-y-3.5 text-sm leading-[1.85] text-[#D6D2CA] max-w-[65ch]">
                        {cat.paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-4 border-t border-[#22222A] bg-[#101014] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                    <span className="font-mono text-[11px] text-[#86837C]">对应展品：</span>
                    {cat.featuredWorks.map((fw) => (
                      <Link
                        key={fw.artworkId}
                        to={`/artist/${fw.artistId}/artwork/${fw.artworkId}`}
                        className="inline-flex items-center gap-1 font-medium text-[#F2EFE9] hover:text-[#DC8E7E] transition-colors"
                      >
                        <span>{fw.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Works Index Grid */}
        <section aria-label="馆藏作品目录" className="space-y-6 pt-2 border-t border-[#24242C]">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold tracking-tight text-[#F2EFE9]">
              {activeCategory ? `${activeCategory.code} ${activeCategory.title} · 馆藏作品` : '全部馆藏作品档案'}
            </h2>
            <span className="font-mono text-xs text-[#98958E] tabular-nums">
              共 {filtered.length} 件
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 items-start">
            {filtered.map((work) => {
              const artist = getArtist(work.artistId);
              const category = getCategoryById(work.categoryId);
              const previewSrc = work.posterSrc || work.src;

              return (
                <article key={work.id} className="group space-y-3.5">
                  <Link
                    to={`/artist/${work.artistId}/artwork/${work.id}`}
                    className="block museum-matte p-2 sm:p-2.5 overflow-hidden hover:border-[#5E5749] transition-colors"
                  >
                    {previewSrc ? (
                      <div className="overflow-hidden bg-[#09090B]">
                        <img
                          src={previewSrc}
                          alt={work.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-auto block object-contain saturate-[0.86] group-hover:saturate-100 transition-all duration-500 group-hover:scale-[1.015]"
                        />
                      </div>
                    ) : (
                      <div className="p-6 bg-[#141418] min-h-[220px] flex flex-col justify-between">
                        <div className="font-mono text-[11px] text-[#CBB07A]">
                          {work.mediaType === 'audio' ? '档案音频样本' : '文献文本卷宗'}
                        </div>
                        <div className="space-y-2">
                          <div className="font-display text-lg font-medium text-[#F2EFE9]">
                            {work.title}
                          </div>
                          <p className="text-xs text-[#ABA79F] line-clamp-3 leading-relaxed">
                            {work.textExcerpt?.body[0] || work.audioProfile?.transcript || work.description}
                          </p>
                        </div>
                      </div>
                    )}
                  </Link>

                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#98958E] tabular-nums">
                      <span style={{ color: category.accentColor }}>
                        {category.code} · {category.title}
                      </span>
                      <span>{work.year}</span>
                    </div>

                    <h3 className="font-display text-lg font-medium leading-snug text-[#F2EFE9]">
                      <Link
                        to={`/artist/${work.artistId}/artwork/${work.id}`}
                        className="hover:text-[#CBB07A] transition-colors inline-flex items-baseline gap-1"
                      >
                        <span>{work.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60" aria-hidden="true" />
                      </Link>
                    </h3>

                    <div className="text-xs text-[#98958E]">
                      <Link
                        to={`/artist/${work.artistId}`}
                        className="hover:text-[#F2EFE9] underline decoration-[#3A3A44] underline-offset-2"
                      >
                        {artist?.name}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Closing Epilogue Bridge */}
        <section
          aria-label="尾声｜真实的边界"
          className="border border-[#2A2A32] bg-[#131317] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-2.5 max-w-[68ch]">
            <div className="font-mono text-xs text-[#CBB07A]">
              {EXHIBITION_EPILOGUE.englishTitle}
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#F2EFE9]">
              {EXHIBITION_EPILOGUE.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#D6D2CA]">
              {EXHIBITION_EPILOGUE.closingThesis}
            </p>
          </div>
          <Link
            to="/epilogue"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#F2EFE9] text-[#0C0C0E] hover:bg-[#C86D5B] transition-colors shrink-0 self-start lg:self-center"
          >
            <span>阅读完整尾声与鸣谢</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </section>
      </motion.main>

      <Footer />
    </div>
  );
}

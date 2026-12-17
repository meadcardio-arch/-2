import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Highlighter,
  Lightbulb,
  RotateCcw,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  ARCHIVE_SOURCE_LINKS,
  DIARY_CLUES,
  DIARY_CURATORIAL_COPY,
  DIARY_SPREADS,
  DIARY_TIMELINE,
  DiaryClueDefinition,
  EVIDENCE_AUDIT_ROWS,
  REVEAL_ARCHIVAL_PHOTOS,
  TOTAL_CLUE_COUNT,
} from '../data/hitlerDiaryGameData';

interface HitlerDiaryGameProps {
  onProceedToPreface: () => void;
  onSkipToPreface?: () => void;
  onComplete?: () => void;
  proceedLabel?: string;
  compact?: boolean;
}

interface LightboxPhoto {
  src: string;
  title: string;
  caption: string;
  institution?: string;
  sourceUrl?: string;
}

function playSubtleTone(type: 'flip' | 'circle' | 'reveal') {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'flip') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.045);
      gain.gain.setValueAtTime(0.022, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (type === 'circle') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(510, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.04);
      gain.gain.setValueAtTime(0.028, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.055);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(293.66, now);
      osc.frequency.setValueAtTime(349.23, now + 0.08);
      osc.frequency.setValueAtTime(440, now + 0.16);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.32);
    }
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 400);
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

export function HitlerDiaryGame({
  onProceedToPreface,
  onSkipToPreface,
  onComplete,
  proceedLabel = '进入 02｜证据与真相 展区序言',
  compact = false,
}: HitlerDiaryGameProps) {
  const topAnchorRef = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<'flipbook' | 'revealed'>('flipbook');
  const [pageIndex, setPageIndex] = useState(0);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');
  const [isFlipping, setIsFlipping] = useState(false);

  // In-page keyword circling & clue inference states
  const [activeClueId, setActiveClueId] = useState<string | null>(null);
  const [inferredClues, setInferredClues] = useState<Record<string, string>>({});
  const [showClueHints, setShowClueHints] = useState(false);
  const [gentleTip, setGentleTip] = useState<string | null>(null);

  // Reveal-stage states
  const [showAllDebunkClues, setShowAllDebunkClues] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const totalPages = DIARY_SPREADS.length;
  const currentSpread = DIARY_SPREADS[pageIndex];
  const isLastPage = pageIndex === totalPages - 1;

  // Clue IDs present on the current page
  const currentPageClueIds = useMemo(() => {
    const ids: string[] = [];
    currentSpread.passages.forEach((p) => {
      p.tokens.forEach((t) => {
        if (t.clueId && !ids.includes(t.clueId)) ids.push(t.clueId);
      });
    });
    return ids;
  }, [currentSpread]);

  const currentPageExtractedCount = currentPageClueIds.filter(
    (id) => Boolean(inferredClues[id])
  ).length;

  // Ordered list of all clues extracted across the 5 pages
  const extractedClueEntries = useMemo(() => {
    const allClues = Object.values(DIARY_CLUES);
    return allClues
      .filter((clue) => Boolean(inferredClues[clue.id]))
      .map((clue) => {
        const optionId = inferredClues[clue.id];
        const chosenOption = clue.options.find((o) => o.id === optionId);
        return {
          clue,
          chosenLabel: chosenOption?.label ?? '',
        };
      });
  }, [inferredClues]);

  const activeClue: DiaryClueDefinition | null = activeClueId
    ? DIARY_CLUES[activeClueId] ?? null
    : null;

  const goToPage = useCallback(
    (nextIndex: number, focusClueId?: string | null) => {
      if (nextIndex < 0 || nextIndex >= totalPages) return;
      if (nextIndex === pageIndex) {
        if (focusClueId !== undefined) setActiveClueId(focusClueId);
        return;
      }
      setFlipDirection(nextIndex > pageIndex ? 'next' : 'prev');
      setIsFlipping(true);
      setGentleTip(null);
      playSubtleTone('flip');
      window.setTimeout(() => {
        setPageIndex(nextIndex);
        setActiveClueId(focusClueId ?? null);
        setIsFlipping(false);
      }, 110);
    },
    [pageIndex, totalPages]
  );

  // Keyboard shortcuts: Left / Right to flip pages, Escape to close lightbox or active clue popover
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxPhoto) {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          setLightboxPhoto(null);
        }
        return;
      }
      if (phase !== 'flipbook') return;
      if (e.key === 'Escape' && activeClueId) {
        e.stopPropagation();
        setActiveClueId(null);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPage(pageIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToPage(pageIndex + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [lightboxPhoto, phase, pageIndex, activeClueId, goToPage]);

  const handleTokenClick = (text: string, clueId?: string) => {
    if (clueId && DIARY_CLUES[clueId]) {
      playSubtleTone('circle');
      setGentleTip(null);
      setActiveClueId((prev) => (prev === clueId ? null : clueId));
      return;
    }
    const cleanSample = text.replace(/[「」！？。，：——（）]/g, '').trim();
    if (!cleanSample) return;
    setActiveClueId(null);
    setGentleTip(
      `「${cleanSample.slice(0, 14)}${cleanSample.length > 14 ? '…' : ''}」属于叙述衔接语，试着点击人名、年份、政治机构或实物特征词组来圈出线索。`
    );
  };

  const handleChooseInference = (clueId: string, optionId: string) => {
    playSubtleTone('circle');
    setInferredClues((prev) => ({ ...prev, [clueId]: optionId }));
  };

  const handleRemoveClue = (clueId: string) => {
    setInferredClues((prev) => {
      const next = { ...prev };
      delete next[clueId];
      return next;
    });
    if (activeClueId === clueId) {
      setActiveClueId(null);
    }
  };

  const handleReveal = () => {
    playSubtleTone('reveal');
    setActiveClueId(null);
    setGentleTip(null);
    setPhase('revealed');
    onComplete?.();
    requestAnimationFrame(() => {
      topAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleRestart = () => {
    setPageIndex(0);
    setActiveClueId(null);
    setInferredClues({});
    setShowClueHints(false);
    setGentleTip(null);
    setShowAllDebunkClues(false);
    setLightboxPhoto(null);
    setPhase('flipbook');
    requestAnimationFrame(() => {
      topAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const jumpToCluePage = (clue: DiaryClueDefinition) => {
    const targetIdx = DIARY_SPREADS.findIndex((s) => s.pageNumber === clue.pageNumber);
    if (targetIdx >= 0) {
      goToPage(targetIdx, clue.id);
    }
  };

  const clueProgressPct = Math.round((extractedClueEntries.length / TOTAL_CLUE_COUNT) * 100);
  const sampleExtractedPhrases = extractedClueEntries
    .slice(0, 3)
    .map((e) => `「${e.clue.phrase}」`)
    .join('、');

  return (
    <div ref={topAnchorRef} className={compact ? 'space-y-6' : 'space-y-8'}>
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#25252D] pb-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-[#7EA99C] font-semibold">02 展前文献辨识与线索提取</span>
            <span className="text-[#4E4E5A]" aria-hidden="true">·</span>
            <span className="text-[#98958E] tracking-wider">ARCHIVAL CLUE EXTRACTION</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F2EFE9] [text-wrap:balance]">
            {phase === 'flipbook'
              ? '匿名日记本：圈出关键词，拼凑主人的身份线索'
              : '真相揭晓：你圈出的线索，全部来自一场战后伪造'}
          </h2>
          <p className="text-sm leading-relaxed text-[#ABA79F] max-w-[70ch]">
            {phase === 'flipbook'
              ? '左右翻阅 5 页真实历史档案影像与 1:1 译文；直接在右页译文中点击圈出你认为关键的词组，推测它们背后的含义并汇入下方线索板，最后点击揭晓真相。'
              : '这 5 页看似细节满满、指向明确的私人日记，最终在 1983 年 5 月被德国联邦档案馆联合多机构正式证伪。'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <div className="font-mono text-xs tabular-nums text-[#D6D2CA]">
            {phase === 'flipbook' ? (
              <span>
                已提取线索 <strong className="text-[#CBB07A]">{extractedClueEntries.length}</strong> /{' '}
                {TOTAL_CLUE_COUNT}
              </span>
            ) : (
              <span>1983 年证伪档案全览</span>
            )}
          </div>

          {phase === 'flipbook' && onSkipToPreface && (
            <button
              type="button"
              onClick={onSkipToPreface}
              className="text-xs font-medium text-[#98958E] hover:text-[#F2EFE9] underline underline-offset-4 decoration-[#3A3A44] hover:decoration-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              跳过，直接读 02 序言
            </button>
          )}
        </div>
      </div>

      {/* PHASE 1: 5-PAGE VINTAGE FLIPBOOK + IN-PAGE KEYWORD CIRCLING + LIVE CLUE BOARD */}
      {phase === 'flipbook' ? (
        <div className="space-y-5">
          {/* Open Vintage Book Stage */}
          <div className="relative bg-[#100F0D] border border-[#342E26] p-2 sm:p-3 shadow-[0_24px_64px_rgba(0,0,0,0.78)]">
            <div className="relative border border-[#2C2720] bg-[#181512] overflow-hidden">
              {/* Central Book Spine Shadow on Desktop */}
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 z-10"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.48) 46%, rgba(88,76,60,0.22) 50%, rgba(0,0,0,0.46) 54%, rgba(0,0,0,0) 100%)',
                }}
              />

              <div
                className={`grid grid-cols-1 lg:grid-cols-2 items-stretch transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isFlipping
                    ? flipDirection === 'next'
                      ? 'opacity-30 -translate-x-2'
                      : 'opacity-30 translate-x-2'
                    : 'opacity-100 translate-x-0'
                }`}
              >
                {/* LEFT PAGE: Real Archival Photograph */}
                <div className="bg-[#13110F] border-b lg:border-b-0 lg:border-r border-[#2B261F] p-5 sm:p-7 flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-[#9E9587]">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#CBB07A]" aria-hidden="true" />
                      <span>原始档案照 · 第 {currentSpread.pageNumber} 页</span>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxPhoto({
                          src: currentSpread.photoSrc,
                          title: currentSpread.tabLabel,
                          caption: currentSpread.photoCaptionBeforeReveal,
                        })
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#3A332A] bg-[#1B1814] text-[11px] text-[#E6E0D4] hover:border-[#CBB07A] hover:text-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ZoomIn className="w-3 h-3" aria-hidden="true" />
                      <span>放大细看</span>
                    </button>
                  </div>

                  {/* Full Uncropped Archival Photo Frame */}
                  <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] bg-[#0B0A09] border border-[#29241D] flex items-center justify-center p-3 sm:p-4 overflow-hidden group">
                    {!failedImages[currentSpread.id] ? (
                      <img
                        src={currentSpread.photoSrc}
                        alt={currentSpread.photoAltBeforeReveal}
                        referrerPolicy="no-referrer"
                        onClick={() =>
                          setLightboxPhoto({
                            src: currentSpread.photoSrc,
                            title: currentSpread.tabLabel,
                            caption: currentSpread.photoCaptionBeforeReveal,
                          })
                        }
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [currentSpread.id]: true }))
                        }
                        className="max-h-[360px] w-auto max-w-full object-contain block cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="text-center p-6 space-y-2">
                        <div className="font-mono text-xs text-[#CBB07A]">档案影像暂不可用</div>
                        <div className="text-xs text-[#9E9587]">
                          {currentSpread.photoCaptionBeforeReveal}
                        </div>
                      </div>
                    )}
                  </div>

                  <p className="text-xs leading-relaxed text-[#A89F91]">
                    {currentSpread.photoCaptionBeforeReveal}
                  </p>
                </div>

                {/* RIGHT PAGE: Phrase-Split Interactive Diary Translation + Inline Inference Drawer */}
                <div
                  className="bg-[#1B1814] p-5 sm:p-7 flex flex-col justify-between gap-5"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(to bottom, transparent 0px, transparent 35px, rgba(203, 176, 122, 0.06) 35px, rgba(203, 176, 122, 0.06) 36px)',
                  }}
                >
                  {/* Right Page Top Utility Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#322C24] pb-3 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5 text-[#D8D1C5]">
                      <Highlighter className="w-3.5 h-3.5 text-[#CBB07A]" aria-hidden="true" />
                      <span className="tabular-nums">
                        本页线索 {currentPageExtractedCount} / {currentPageClueIds.length}
                      </span>
                    </span>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setShowClueHints((v) => !v)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 border text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                          showClueHints
                            ? 'bg-[#F2EFE9] text-[#0C0C0E] border-[#F2EFE9] font-semibold'
                            : 'bg-[#14120F] text-[#B5AC9D] border-[#383128] hover:text-[#F2EFE9] hover:border-[#CBB07A]'
                        }`}
                      >
                        <Lightbulb className="w-3 h-3" aria-hidden="true" />
                        <span>{showClueHints ? '隐藏关键词提示' : '提示本页关键词'}</span>
                      </button>
                      <span className="tabular-nums text-[#CBB07A]">
                        {currentSpread.pageNumber} / 0{totalPages}
                      </span>
                    </div>
                  </div>

                  {/* Interactive Phrase-Split Diary Text */}
                  <div className="space-y-6 py-1">
                    {currentSpread.passages.map((block) => (
                      <div key={block.dateLabel} className="space-y-2.5">
                        <div className="font-mono text-xs font-medium tracking-wide text-[#CBB07A] tabular-nums">
                          {block.dateLabel}
                        </div>

                        <p className="font-display text-[17px] sm:text-[18px] leading-[2.05] text-[#EFECE5] tracking-[0.01em]">
                          {block.tokens.map((token, tIdx) => {
                            const clueId = token.clueId;
                            const isClue = Boolean(clueId);
                            const isActive = Boolean(clueId && activeClueId === clueId);
                            const isInferred = Boolean(clueId && inferredClues[clueId]);

                            let tokenClass =
                              'inline rounded-sm transition-colors duration-150 cursor-pointer ';
                            if (isActive) {
                              tokenClass +=
                                'px-1.5 py-0.5 mx-0.5 bg-[#F2EFE9] text-[#0C0C0E] font-semibold ring-1 ring-[#CBB07A]';
                            } else if (isInferred) {
                              tokenClass +=
                                'px-1.5 py-0.5 mx-0.5 border border-[#CBB07A] bg-[#CBB07A]/16 text-[#F2EFE9] font-medium hover:bg-[#CBB07A]/26';
                            } else if (isClue && showClueHints) {
                              tokenClass +=
                                'px-1 py-0.5 border-b border-dashed border-[#CBB07A] text-[#F2EFE9] hover:bg-[#CBB07A]/18';
                            } else {
                              tokenClass +=
                                'hover:bg-[#2B261F] hover:text-[#F2EFE9] px-0.5';
                            }

                            return (
                              <button
                                key={`${block.dateLabel}-${tIdx}`}
                                type="button"
                                onClick={() => handleTokenClick(token.text, clueId)}
                                className={tokenClass}
                              >
                                {token.text}
                              </button>
                            );
                          })}
                        </p>

                        {block.originalGerman && (
                          <p className="font-mono text-[11px] leading-relaxed text-[#9C9385] italic pt-0.5">
                            左页手迹原文：{block.originalGerman}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Inline Clue Inference Popover / Gentle Tip Area */}
                  <div className="pt-2">
                    {activeClue ? (
                      <div
                        role="region"
                        aria-label={`推测关键词「${activeClue.phrase}」的含义`}
                        className="border border-[#CBB07A]/70 bg-[#12100E] p-4 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="font-mono text-[11px] text-[#CBB07A]">
                              已圈出关键词 · 「{activeClue.phrase}」
                            </div>
                            <div className="text-xs sm:text-sm font-medium text-[#F2EFE9]">
                              {activeClue.prompt}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveClueId(null)}
                            aria-label="收起推测面板"
                            className="w-7 h-7 inline-flex items-center justify-center border border-[#34302A] text-[#9E9587] hover:text-[#F2EFE9] hover:border-[#F2EFE9] transition-colors cursor-pointer shrink-0"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div
                          role="radiogroup"
                          aria-label={`推测「${activeClue.phrase}」代表的含义`}
                          className="space-y-2"
                        >
                          {activeClue.options.map((opt) => {
                            const selected = inferredClues[activeClue.id] === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                onClick={() => handleChooseInference(activeClue.id, opt.id)}
                                className={`w-full text-left px-3.5 py-2.5 text-xs leading-relaxed border transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-[#F2EFE9] text-[#0C0C0E] border-[#F2EFE9] font-semibold'
                                    : 'bg-[#191714] text-[#DCD6CC] border-[#312C25] hover:border-[#CBB07A] hover:text-[#F2EFE9]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>

                        {inferredClues[activeClue.id] && (
                          <div className="pt-1 flex items-center justify-between text-[11px] font-mono">
                            <span className="text-[#CBB07A]">已同步记录至下方线索板</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveClue(activeClue.id)}
                              className="text-[#9E9587] hover:text-[#F2EFE9] underline underline-offset-2 cursor-pointer"
                            >
                              取消此条圈选
                            </button>
                          </div>
                        )}
                      </div>
                    ) : gentleTip ? (
                      <div className="border border-[#332E27] bg-[#14120F] px-3.5 py-2.5 text-xs text-[#C7BFB1] flex items-center justify-between gap-3">
                        <span>{gentleTip}</span>
                        <button
                          type="button"
                          onClick={() => setGentleTip(null)}
                          aria-label="关闭提示"
                          className="text-[#8E867A] hover:text-[#F2EFE9] cursor-pointer shrink-0"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="border-t border-[#322C24] pt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#9E9587]">
                        <span>点击上方译文中的词组即可圈出线索，支持键盘 ← / → 翻页</span>
                        <span className="tabular-nums text-[#CBB07A]">
                          本页可圈出 {currentPageClueIds.length} 处线索
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Flipbook 5-Page Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#141418] border border-[#26262F] px-3.5 py-2.5">
            <button
              type="button"
              disabled={pageIndex === 0}
              onClick={() => goToPage(pageIndex - 1)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                pageIndex === 0
                  ? 'border-[#23232B] bg-[#111115] text-[#55534E] cursor-not-allowed'
                  : 'border-[#34343E] bg-[#1A1A20] text-[#F2EFE9] hover:border-[#CBB07A] cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>上一页</span>
            </button>

            <div
              role="tablist"
              aria-label="切换 5 页日记档案"
              className="flex flex-wrap items-center justify-center gap-1.5"
            >
              {DIARY_SPREADS.map((spread, idx) => {
                const active = idx === pageIndex;
                const spreadClueIds = spread.passages.flatMap((p) =>
                  p.tokens.map((t) => t.clueId).filter((id): id is string => Boolean(id))
                );
                const doneOnSpread = spreadClueIds.filter((id) => Boolean(inferredClues[id])).length;
                return (
                  <button
                    key={spread.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => goToPage(idx)}
                    className={`px-2.5 py-1.5 text-xs font-mono border transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                      active
                        ? 'bg-[#F2EFE9] text-[#0C0C0E] border-[#F2EFE9] font-semibold'
                        : 'bg-[#111115] text-[#B8B4AC] border-[#2B2B34] hover:text-[#F2EFE9] hover:border-[#5C5C68]'
                    }`}
                  >
                    <span>{spread.tabLabel}</span>
                    {doneOnSpread > 0 && (
                      <span
                        className={`ml-1.5 text-[10px] ${
                          active ? 'text-[#2B2B32]' : 'text-[#CBB07A]'
                        }`}
                      >
                        ({doneOnSpread}/{spreadClueIds.length})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={isLastPage}
              onClick={() => goToPage(pageIndex + 1)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                isLastPage
                  ? 'border-[#23232B] bg-[#111115] text-[#55534E] cursor-not-allowed'
                  : 'border-[#34343E] bg-[#1A1A20] text-[#F2EFE9] hover:border-[#CBB07A] cursor-pointer'
              }`}
            >
              <span>下一页</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Live Synced Clue Board (Below Flipbook) */}
          <section
            aria-label="已提取线索汇总板"
            className="border border-[#282832] bg-[#131318] p-4 sm:p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#23232C] pb-3">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="text-[#CBB07A] font-semibold">线索汇集板</span>
                <span className="text-[#4E4E5A]" aria-hidden="true">·</span>
                <span className="text-[#D6D2CA] tabular-nums">
                  已提取 {extractedClueEntries.length} / {TOTAL_CLUE_COUNT} 条核心线索（{clueProgressPct}%）
                </span>
              </div>

              <div className="w-32 sm:w-44 h-1.5 bg-[#202028] overflow-hidden shrink-0">
                <div
                  className="h-full bg-[#CBB07A] transition-all duration-200"
                  style={{ width: `${clueProgressPct}%` }}
                />
              </div>
            </div>

            {extractedClueEntries.length === 0 ? (
              <p className="text-xs leading-relaxed text-[#98958E] py-1">
                尚未提取线索——在上方日记右页的译文中，点击任意你觉得指向主人身份的词组（人名、年份、机构或器物细节）并选择推测含义，它们会在这里实时汇集成你的证据清单。
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {extractedClueEntries.map(({ clue, chosenLabel }) => (
                  <div
                    key={clue.id}
                    className="border border-[#2C2B34] bg-[#18171C] p-3 flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => jumpToCluePage(clue)}
                        className="text-left group cursor-pointer"
                      >
                        <div className="font-mono text-[10px] text-[#98958E] tabular-nums">
                          第 {clue.pageNumber} 页 · 点击回看修改
                        </div>
                        <div className="font-display text-sm font-semibold text-[#CBB07A] group-hover:text-[#F2EFE9] transition-colors mt-0.5">
                          「{clue.phrase}」
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleRemoveClue(clue.id)}
                        aria-label={`移除线索「${clue.phrase}」`}
                        className="text-[#6E6B65] hover:text-[#F2EFE9] p-0.5 cursor-pointer shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xs leading-relaxed text-[#D6D2CA]">
                      推测：{chosenLabel}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Bottom Reflection & Direct Reveal Action Bar */}
          <div className="pt-4 border-t border-[#25252D] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-display text-base sm:text-lg font-medium text-[#F2EFE9]">
                {extractedClueEntries.length > 0
                  ? `你已从日记中提取了 ${extractedClueEntries.length} 条线索——心中是否已经锁定了它的主人？`
                  : '翻阅这些图文与词组线索后，你心中是否已经浮现出主人的名字？'}
              </p>
              <p className="text-xs text-[#98958E]">
                随时可点击右侧按钮揭晓这批日记的真实来历，并对照查验你刚才圈出的每一条线索。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {onSkipToPreface && (
                <button
                  type="button"
                  onClick={onSkipToPreface}
                  className="px-3.5 py-2.5 text-xs font-medium border border-[#2E2E36] bg-[#16161B] text-[#ABA79F] hover:text-[#F2EFE9] hover:border-[#52525E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  跳过互动
                </button>
              )}
              <button
                type="button"
                onClick={handleReveal}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#7EA99C] text-[#0C0C0E] hover:bg-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>带着线索，揭晓真相</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* PHASE 2: PERSONALIZED CLUE DEBUNKING + 1983 REAL ARCHIVAL EVIDENCE WALL */
        <div className="space-y-7">
          {/* Twist Reveal Banner */}
          <div
            role="status"
            aria-live="polite"
            className="border border-[#7EA99C]/70 bg-[#121918] p-5 sm:p-7 space-y-5"
          >
            <div className="space-y-2 border-b border-[#253633] pb-4">
              <div className="font-mono text-xs text-[#98C8B9] tracking-wider">
                真相披露 · 1983 年「希特勒日记」伪造事件 · 全部为战后伪造品
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F2EFE9] leading-snug [text-wrap:balance]">
                {extractedClueEntries.length > 0
                  ? `你亲手圈出了 ${sampleExtractedPhrases} 等 ${extractedClueEntries.length} 条指向「阿道夫·希特勒」的线索——但真相是：这些日记全部都是战后伪造品。`
                  : '你心中浮现的名字，或许正是 1983 年《明星》周刊向全世界宣告的「阿道夫·希特勒」——但真相是：这些日记全部都是战后伪造品。'}
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 space-y-3 text-sm leading-[1.85] text-[#DCE2DF] max-w-[68ch]">
                <p>{DIARY_CURATORIAL_COPY.intro}</p>
                <p>{DIARY_CURATORIAL_COPY.reveal}</p>
              </div>

              <div className="lg:col-span-4 border border-[#283B37] bg-[#0F1413] p-4 space-y-2">
                <div className="font-mono text-[11px] text-[#98C8B9]">策展核心追问</div>
                <p className="font-display text-[15px] leading-[1.75] text-[#F2EFE9]">
                  {DIARY_CURATORIAL_COPY.coreQuestion}
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <div className="font-mono text-xs text-[#98C8B9]">
                伪造者：康拉德·库尧（Konrad Kujau） · 《明星》接洽记者：格尔德·海德曼（Gerd Heidemann）
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#324642] bg-[#131918] text-[#D6D2CA] hover:text-[#F2EFE9] hover:border-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>重新翻阅与圈词</span>
                </button>
                <button
                  type="button"
                  onClick={onProceedToPreface}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#F2EFE9] text-[#0C0C0E] hover:bg-[#7EA99C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{proceedLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Clue Debunking Audit: Your Circled Clues vs. 1983 Forensic Reality */}
          <section aria-label="线索复盘对照" className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#25252D] pb-3">
              <h3 className="font-display text-lg font-semibold text-[#F2EFE9]">
                线索复盘：造假者想让你联想到什么 vs. 1983 年如何被戳破
              </h3>
              <button
                type="button"
                onClick={() => setShowAllDebunkClues((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-mono text-[#98C8B9] hover:text-[#F2EFE9] cursor-pointer"
              >
                <span>
                  {showAllDebunkClues
                    ? '仅看我圈出的线索'
                    : `展开全部 ${TOTAL_CLUE_COUNT} 条线索拆解`}
                </span>
                {showAllDebunkClues ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {(() => {
              const cluesToShow =
                showAllDebunkClues || extractedClueEntries.length === 0
                  ? Object.values(DIARY_CLUES)
                  : extractedClueEntries.map((e) => e.clue);

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {cluesToShow.map((clue) => {
                    const userChoiceId = inferredClues[clue.id];
                    const userChoiceLabel = userChoiceId
                      ? clue.options.find((o) => o.id === userChoiceId)?.label
                      : null;

                    return (
                      <article
                        key={clue.id}
                        className="border border-[#272731] bg-[#141419] p-4 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#22222B] pb-2">
                          <span className="font-display text-sm font-semibold text-[#CBB07A]">
                            「{clue.phrase}」
                          </span>
                          <span className="font-mono text-[10px] text-[#86837C] tabular-nums">
                            第 {clue.pageNumber} 页{userChoiceLabel ? ' · 你已圈出' : ''}
                          </span>
                        </div>

                        {userChoiceLabel && (
                          <div className="text-xs leading-relaxed text-[#F2EFE9] bg-[#1A1A22] px-3 py-2 border border-[#2A2A34]">
                            <span className="font-mono text-[#98958E] mr-1.5">你的推测：</span>
                            <span>{userChoiceLabel}</span>
                          </div>
                        )}

                        <p className="text-xs leading-relaxed text-[#D6D2CA]">
                          <span className="font-mono text-[#CBB07A] mr-1.5">表面诱饵：</span>
                          {clue.surfaceTrap}
                        </p>
                        <p className="text-xs leading-relaxed text-[#B8D2C9]">
                          <span className="font-mono text-[#7EA99C] mr-1.5">证伪真相：</span>
                          {clue.forensicDebunk}
                        </p>
                      </article>
                    );
                  })}
                </div>
              );
            })()}
          </section>

          {/* 1983 Real Historical Archival Photographs from PDF & Archive Links */}
          <section aria-label="1983 年历史档案影像证物" className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#25252D] pb-3">
              <h3 className="font-display text-lg font-semibold text-[#F2EFE9]">
                1983 年真实历史档案影像：从媒体抢发到官方证伪
              </h3>
              <span className="font-mono text-[11px] text-[#86837C]">
                影像采自官方机构公开档案 · 点击放大原图
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {REVEAL_ARCHIVAL_PHOTOS.map((item) => (
                <article
                  key={item.id}
                  className="border border-[#26262F] bg-[#15151A] flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[4/3] bg-[#0A0A0D] border-b border-[#23232B] overflow-hidden flex items-center justify-center p-2 group">
                      {!failedImages[item.id] ? (
                        <img
                          src={item.src}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          onClick={() =>
                            setLightboxPhoto({
                              src: item.src,
                              title: item.title,
                              caption: item.caption,
                              institution: item.institution,
                              sourceUrl: item.sourceUrl,
                            })
                          }
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="max-h-full max-w-full object-contain block cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <span className="text-xs text-[#86837C]">档案影像加载受阻</span>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxPhoto({
                            src: item.src,
                            title: item.title,
                            caption: item.caption,
                            institution: item.institution,
                            sourceUrl: item.sourceUrl,
                          })
                        }
                        aria-label={`放大查看 ${item.title}`}
                        className="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-1 bg-[#0C0C0E]/88 border border-[#3E3E4A] text-[10px] text-[#F2EFE9] hover:border-[#7EA99C] transition-colors cursor-pointer"
                      >
                        <ZoomIn className="w-3 h-3" aria-hidden="true" />
                        <span>放大</span>
                      </button>
                    </div>

                    <div className="p-4 space-y-2">
                      <div className="font-mono text-[10px] text-[#7EA99C] tabular-nums">
                        {item.tag}
                      </div>
                      <h4 className="font-display text-sm font-semibold leading-snug text-[#F2EFE9]">
                        {item.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-[#ABA79F]">{item.caption}</p>
                    </div>
                  </div>

                  <div className="px-4 py-2.5 border-t border-[#22222A] bg-[#111115] flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-[#86837C] truncate">
                      {item.institution}
                    </span>
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-mono text-[10px] text-[#CBB07A] hover:text-[#F2EFE9] shrink-0"
                    >
                      <span>原页</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Chronological Timeline (1981 - 1985) */}
          <section aria-label="1983 年希特勒日记伪造事件时间线" className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#25252D] pb-3">
              <h3 className="font-display text-lg font-semibold text-[#F2EFE9]">
                真实历史事件脉络（1981–1985）
              </h3>
              <span className="font-mono text-[11px] text-[#86837C]">
                骗局事件为真实历史 · 日记文本为战后伪造
              </span>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {DIARY_TIMELINE.map((item) => (
                <li
                  key={item.date}
                  className="border border-[#26262F] bg-[#15151A] p-4 space-y-2 flex flex-col"
                >
                  <div className="font-mono text-[11px] font-semibold text-[#7EA99C] tabular-nums">
                    {item.date}
                  </div>
                  <div className="font-display text-sm font-semibold text-[#F2EFE9]">
                    {item.title}
                  </div>
                  <p className="text-xs leading-[1.7] text-[#B8B4AC]">{item.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Evidence Boundary Audit */}
          <section aria-label="证据边界核查" className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#25252D] pb-3">
              <h3 className="font-display text-lg font-semibold text-[#F2EFE9]">
                证据边界核查：它能证明什么，又不能证明什么？
              </h3>
              <span className="font-mono text-[11px] text-[#86837C]">
                EVIDENCE BOUNDARY AUDIT
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {EVIDENCE_AUDIT_ROWS.map((row) => (
                <article
                  key={row.artifact}
                  className="border border-[#26262F] bg-[#141419] p-4 space-y-3"
                >
                  <h4 className="font-display text-sm font-semibold text-[#F2EFE9] border-b border-[#23232B] pb-2">
                    {row.artifact}
                  </h4>
                  <div className="space-y-2 text-xs leading-relaxed">
                    <div>
                      <span className="font-mono text-[#7EA99C] mr-1.5">它能证明：</span>
                      <span className="text-[#D6D2CA]">{row.canProve}</span>
                    </div>
                    <div>
                      <span className="font-mono text-[#CBB07A] mr-1.5">不能证明：</span>
                      <span className="text-[#ABA79F]">{row.cannotProve}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Official Archive References */}
          <section
            aria-label="官方馆藏与档案查证来源"
            className="border-t border-[#25252D] pt-5 space-y-3"
          >
            <div className="font-mono text-[11px] text-[#86837C]">
              原始来源与版权核验入口 · 影像仅作展览研究引用，请以各机构原始页面版权说明为准
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ARCHIVE_SOURCE_LINKS.map((src) => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-[#26262F] bg-[#131318] hover:border-[#7EA99C] px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="font-mono text-[10px] text-[#7EA99C] truncate">
                      {src.institution}
                    </div>
                    <div className="text-xs text-[#DCD8CF] group-hover:text-[#F2EFE9] truncate">
                      {src.title}
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#86837C] group-hover:text-[#F2EFE9] shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </section>

          {/* Bottom Continue Bar */}
          <div className="pt-5 border-t border-[#25252D] flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-[#ABA79F]">
              带着“实体材料与自洽线索为何仍可能是伪造”的追问，进入第二展区序言。
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#32323C] bg-[#16161B] text-[#D6D2CA] hover:text-[#F2EFE9] hover:border-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>重新翻阅与圈词</span>
              </button>
              <button
                type="button"
                onClick={onProceedToPreface}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#F2EFE9] text-[#0C0C0E] hover:bg-[#7EA99C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{proceedLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full-Resolution Archival Photograph Lightbox */}
      {lightboxPhoto && typeof document !== 'undefined'
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`放大检视：${lightboxPhoto.title}`}
              onClick={() => setLightboxPhoto(null)}
              className="fixed inset-0 z-[90] bg-[#040406]/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-5xl max-h-[92vh] bg-[#121216] border border-[#383844] flex flex-col overflow-hidden shadow-[0_28px_90px_rgba(0,0,0,0.95)]"
              >
                <div className="px-4 sm:px-6 py-3.5 border-b border-[#25252D] flex items-center justify-between gap-4 bg-[#0E0E12]">
                  <div className="min-w-0">
                    <div className="font-display text-sm sm:text-base font-medium text-[#F2EFE9] truncate">
                      {lightboxPhoto.title}
                    </div>
                    {lightboxPhoto.institution && (
                      <div className="font-mono text-[11px] text-[#7EA99C] truncate">
                        {lightboxPhoto.institution}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxPhoto(null)}
                    aria-label="关闭高清影像检视"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#32323B] bg-[#18181E] text-[#F2EFE9] hover:border-[#F2EFE9] transition-colors cursor-pointer shrink-0"
                  >
                    <span>关闭</span>
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex-1 bg-[#08080A] flex items-center justify-center p-3 sm:p-6 overflow-auto min-h-0">
                  <img
                    src={lightboxPhoto.src}
                    alt={lightboxPhoto.title}
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-[66vh] object-contain block"
                  />
                </div>

                <div className="px-4 sm:px-6 py-3.5 border-t border-[#25252D] bg-[#101014] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <p className="text-[#D6D2CA] max-w-[68ch] leading-relaxed">
                    {lightboxPhoto.caption}
                  </p>
                  {lightboxPhoto.sourceUrl && (
                    <a
                      href={lightboxPhoto.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#7EA99C] hover:text-[#F2EFE9] font-mono whitespace-nowrap shrink-0"
                    >
                      <span>查看机构原始档案页</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}

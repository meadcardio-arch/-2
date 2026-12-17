import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  TRUTH_CHALLENGE_PHOTOS,
  TruthChallengePhoto,
  TruthChoice,
  getVerdictSummary,
} from '../data/truthGameData';

interface TruthOrLieGameProps {
  onProceedToPreface: () => void;
  onSkipToPreface?: () => void;
  onComplete?: (correctCount: number, total: number) => void;
  proceedLabel?: string;
  compact?: boolean;
}

function playSubtleTone(type: 'pick' | 'reveal') {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'pick') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.045);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.start(now);
      osc.stop(now + 0.06);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(330, now);
      osc.frequency.setValueAtTime(440, now + 0.07);
      osc.frequency.setValueAtTime(554.37, now + 0.14);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.3);
    }
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 400);
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

export function TruthOrLieGame({
  onProceedToPreface,
  onSkipToPreface,
  onComplete,
  proceedLabel = '进入 01｜谎言的制造与传播 展区序言',
  compact = false,
}: TruthOrLieGameProps) {
  const [selections, setSelections] = useState<Record<string, TruthChoice>>({});
  const [phase, setPhase] = useState<'playing' | 'revealed'>('playing');
  const [zoomedId, setZoomedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const totalCount = TRUTH_CHALLENGE_PHOTOS.length;
  const selectedCount = Object.keys(selections).length;
  const allSelected = selectedCount === totalCount;

  const correctCount = TRUTH_CHALLENGE_PHOTOS.reduce((acc, photo) => {
    const pick = selections[photo.id];
    if (!pick) return acc;
    const isCorrect = (pick === 'real') === photo.isReal;
    return acc + (isCorrect ? 1 : 0);
  }, 0);

  const accuracyPct = Math.round((correctCount / totalCount) * 100);
  const verdict = getVerdictSummary(correctCount, totalCount);

  const handleSelect = useCallback(
    (photoId: string, choice: TruthChoice) => {
      if (phase === 'revealed') return;
      playSubtleTone('pick');
      setSelections((prev) => ({ ...prev, [photoId]: choice }));
    },
    [phase]
  );

  const handleSubmit = () => {
    if (!allSelected) return;
    playSubtleTone('reveal');
    setPhase('revealed');
    onComplete?.(correctCount, totalCount);
  };

  const handleRestart = () => {
    setSelections({});
    setPhase('playing');
    setZoomedId(null);
  };

  const zoomedIndex = zoomedId
    ? TRUTH_CHALLENGE_PHOTOS.findIndex((p) => p.id === zoomedId)
    : -1;
  const zoomedPhoto: TruthChallengePhoto | null =
    zoomedIndex >= 0 ? TRUTH_CHALLENGE_PHOTOS[zoomedIndex] : null;

  useEffect(() => {
    if (!zoomedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        setZoomedId(null);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prevIdx =
          (zoomedIndex - 1 + TRUTH_CHALLENGE_PHOTOS.length) %
          TRUTH_CHALLENGE_PHOTOS.length;
        setZoomedId(TRUTH_CHALLENGE_PHOTOS[prevIdx].id);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const nextIdx = (zoomedIndex + 1) % TRUTH_CHALLENGE_PHOTOS.length;
        setZoomedId(TRUTH_CHALLENGE_PHOTOS[nextIdx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [zoomedPhoto, zoomedIndex]);

  return (
    <div className={compact ? 'space-y-6' : 'space-y-7'}>
      {/* Intro & Live Progress Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#25252D] pb-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-[#C87868] font-semibold">01 展前互动试炼</span>
            <span className="text-[#4E4E5A]" aria-hidden="true">·</span>
            <span className="text-[#98958E] tracking-wider">VISUAL AUTHENTICITY TEST</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F2EFE9] [text-wrap:balance]">
            真假之间：你认为哪张是真，哪张是假？
          </h2>
          <p className="text-sm leading-relaxed text-[#ABA79F] max-w-[68ch]">
            进入第一展区序言前，请先凭直觉与细节观察为以下 6 张日常影像逐一选择「真」或「假」；点击任意照片可放大排查细节，全部选完后统一揭晓真相。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <div className="font-mono text-xs tabular-nums text-[#D6D2CA]">
            {phase === 'playing' ? (
              <span>
                已判断 <strong className="text-[#F2EFE9]">{selectedCount}</strong> / {totalCount} 张
              </span>
            ) : (
              <span>
                本次得分 <strong className="text-[#C87868]">{correctCount}</strong> / {totalCount}（{accuracyPct}%）
              </span>
            )}
          </div>

          {phase === 'playing' && onSkipToPreface && (
            <button
              type="button"
              onClick={onSkipToPreface}
              className="text-xs font-medium text-[#98958E] hover:text-[#F2EFE9] underline underline-offset-4 decoration-[#3A3A44] hover:decoration-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              跳过，直接读 01 序言
            </button>
          )}
        </div>
      </div>

      {/* Unified Twist Reveal Banner (Only visible after submit) */}
      {phase === 'revealed' && (
        <div
          role="status"
          aria-live="polite"
          className="border border-[#C87868]/65 bg-[#1B1314] p-5 sm:p-7 space-y-4 transition-opacity duration-200"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#3A2426] pb-4">
            <div className="space-y-1.5">
              <div className="font-mono text-xs text-[#DC8E7E] tracking-wider">
                真相揭晓 · 0 张真实拍摄 / 6 张全部由 AI 生成
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F2EFE9] [text-wrap:balance]">
                这 6 张照片，全部都是 AI 生成的。
              </h3>
            </div>

            <div className="flex items-baseline gap-3 shrink-0 font-mono tabular-nums">
              <span className="text-3xl sm:text-4xl font-semibold text-[#F2EFE9]">
                {correctCount}
                <span className="text-base text-[#98958E]"> / {totalCount}</span>
              </span>
              <span className="text-xs text-[#DC8E7E]">识破率 {accuracyPct}%</span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-1 max-w-[66ch]">
              <div className="text-sm font-semibold text-[#F2EFE9]">{verdict.headline}</div>
              <p className="text-xs sm:text-sm leading-[1.75] text-[#D6D2CA]">{verdict.body}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#3A3A44] bg-[#141418] text-[#D6D2CA] hover:text-[#F2EFE9] hover:border-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>重玩本轮测试</span>
              </button>
              <button
                type="button"
                onClick={onProceedToPreface}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#F2EFE9] text-[#0C0C0E] hover:bg-[#C87868] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{proceedLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6-Photo Simultaneous Inspection Grid (3x2 on desktop, 2x3 tablet, 1 col mobile) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {TRUTH_CHALLENGE_PHOTOS.map((photo) => {
          const choice = selections[photo.id];
          const isCorrect = phase === 'revealed' && choice === 'ai';
          const isWrong = phase === 'revealed' && choice === 'real';

          const cardBorderClass =
            phase === 'revealed'
              ? isCorrect
                ? 'border-[#7EA99C]/75'
                : 'border-[#C87868]/80'
              : choice
                ? 'border-[#4A4A56]'
                : 'border-[#272730]';

          return (
            <article
              key={photo.id}
              className={`bg-[#15151A] border ${cardBorderClass} flex flex-col justify-between transition-colors duration-150`}
            >
              <div>
                {/* Image Stage with Zoom Trigger */}
                <div className="relative aspect-[4/3] bg-[#0B0B0E] overflow-hidden border-b border-[#23232B] group">
                  {!failedImages[photo.id] ? (
                    <img
                      src={photo.src}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      onClick={() => setZoomedId(photo.id)}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                      }
                      className="w-full h-full object-cover cursor-zoom-in transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-xs text-[#98958E]">
                      <span>图像加载受阻</span>
                      <span className="mt-1 font-display text-[#F2EFE9]">{photo.title}</span>
                    </div>
                  )}

                  {/* Subtle Top Gradient Scrim for Legible Controls */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-black/70 via-black/25 to-transparent" />

                  <div className="absolute top-2.5 left-3 font-mono text-[11px] font-medium text-[#F2EFE9]/90 tabular-nums">
                    {photo.index}
                  </div>

                  <button
                    type="button"
                    onClick={() => setZoomedId(photo.id)}
                    aria-label={`放大检视照片 ${photo.index}`}
                    className="absolute top-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 bg-[#0C0C0E]/88 border border-[#3E3E4A] text-[11px] font-medium text-[#F2EFE9] hover:border-[#F2EFE9] hover:bg-[#1B1B22] transition-colors cursor-pointer"
                  >
                    <ZoomIn className="w-3 h-3" aria-hidden="true" />
                    <span>放大</span>
                  </button>

                  {/* Bottom Verdict Bar Overlay when Revealed */}
                  {phase === 'revealed' && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/75 to-transparent px-3 pt-6 pb-2.5 flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#DC8E7E]">
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>假 · AI 生成</span>
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-mono font-semibold ${
                          isCorrect ? 'text-[#8EC4B4]' : 'text-[#E39B8D]'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>判断正确</span>
                          </>
                        ) : (
                          <>
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>误判为真</span>
                          </>
                        )}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Dual-State Selection Controls or Compact Verdict Row */}
              {phase === 'playing' ? (
                <div className="p-3">
                  <div
                    role="radiogroup"
                    aria-label={`判断照片 ${photo.index} 的真假`}
                    className="grid grid-cols-2 gap-2"
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={choice === 'real'}
                      onClick={() => handleSelect(photo.id, 'real')}
                      className={`inline-flex items-center justify-center px-3 py-2 text-xs font-medium border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        choice === 'real'
                          ? 'bg-[#F2EFE9] text-[#0C0C0E] border-[#F2EFE9] font-semibold'
                          : 'bg-[#101014] text-[#D6D2CA] border-[#2E2E38] hover:border-[#8F8C85] hover:text-[#F2EFE9]'
                      }`}
                    >
                      <span>真</span>
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={choice === 'ai'}
                      onClick={() => handleSelect(photo.id, 'ai')}
                      className={`inline-flex items-center justify-center px-3 py-2 text-xs font-medium border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        choice === 'ai'
                          ? 'bg-[#F2EFE9] text-[#0C0C0E] border-[#F2EFE9] font-semibold'
                          : 'bg-[#101014] text-[#D6D2CA] border-[#2E2E38] hover:border-[#8F8C85] hover:text-[#F2EFE9]'
                      }`}
                    >
                      <span>假</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="px-3.5 py-2.5 flex items-center justify-between font-mono text-[11px] text-[#98958E]">
                  <span>
                    你的选择：
                    <strong className={isWrong ? 'text-[#DC8E7E]' : 'text-[#8EC4B4]'}>
                      {choice === 'real' ? '真' : '假'}
                    </strong>
                  </span>
                  <span>答案：假（AI 生成）</span>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Bottom Action Bar */}
      <div className="pt-5 border-t border-[#25252D] flex flex-wrap items-center justify-between gap-4">
        {phase === 'playing' ? (
          <>
            <div className="text-xs font-mono text-[#98958E] tabular-nums">
              {allSelected
                ? '全部 6 张均已完成标记，可随时修改或提交揭晓答案。'
                : `还差 ${totalCount - selectedCount} 张未做判断，全部选完即可统一揭晓真相。`}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {onSkipToPreface && (
                <button
                  type="button"
                  onClick={onSkipToPreface}
                  className="px-3.5 py-2 text-xs font-medium border border-[#2E2E36] bg-[#16161B] text-[#ABA79F] hover:text-[#F2EFE9] hover:border-[#52525E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  跳过测试
                </button>
              )}
              <button
                type="button"
                disabled={!allSelected}
                onClick={handleSubmit}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  allSelected
                    ? 'bg-[#C87868] text-[#0C0C0E] hover:bg-[#F2EFE9] cursor-pointer'
                    : 'bg-[#22222A] text-[#6E6B65] border border-[#2C2C34] cursor-not-allowed'
                }`}
              >
                <span>提交判断，揭晓真相</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="text-xs text-[#ABA79F]">
              记住刚才被“熟悉感”说服的瞬间，现在进入第一展区序言。
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#32323C] bg-[#16161B] text-[#D6D2CA] hover:text-[#F2EFE9] hover:border-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>再玩一次</span>
              </button>
              <button
                type="button"
                onClick={onProceedToPreface}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#F2EFE9] text-[#0C0C0E] hover:bg-[#C87868] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{proceedLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Full-Resolution Photo Detail Inspection Lightbox */}
      {zoomedPhoto && typeof document !== 'undefined'
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`放大检视：${zoomedPhoto.title}`}
              onClick={() => setZoomedId(null)}
              className="fixed inset-0 z-[90] bg-[#040406]/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
            >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[92vh] bg-[#121216] border border-[#383844] flex flex-col overflow-hidden shadow-[0_28px_90px_rgba(0,0,0,0.95)]"
          >
            {/* Top Bar */}
            <div className="px-4 sm:px-6 py-3.5 border-b border-[#25252D] flex items-center justify-between gap-4 bg-[#0E0E12]">
              <div className="font-mono text-xs text-[#C87868] font-semibold tabular-nums">
                {zoomedPhoto.index} / 06
              </div>

              <button
                type="button"
                onClick={() => setZoomedId(null)}
                aria-label="关闭放大检视"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#32323B] bg-[#18181E] text-[#F2EFE9] hover:border-[#F2EFE9] transition-colors cursor-pointer shrink-0"
              >
                <span>关闭</span>
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Image Viewer */}
            <div className="flex-1 bg-[#08080A] flex items-center justify-center p-3 sm:p-5 overflow-auto min-h-0">
              <img
                src={zoomedPhoto.src}
                alt={zoomedPhoto.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[62vh] object-contain block"
              />
            </div>

            {/* Bottom Controls inside Zoom View */}
            <div className="px-4 sm:px-6 py-3.5 border-t border-[#25252D] bg-[#101014] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const prevIdx =
                      (zoomedIndex - 1 + TRUTH_CHALLENGE_PHOTOS.length) %
                      TRUTH_CHALLENGE_PHOTOS.length;
                    setZoomedId(TRUTH_CHALLENGE_PHOTOS[prevIdx].id);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs border border-[#2E2E36] bg-[#16161B] text-[#D6D2CA] hover:text-[#F2EFE9] hover:border-[#52525E] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>上一张</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (zoomedIndex + 1) % TRUTH_CHALLENGE_PHOTOS.length;
                    setZoomedId(TRUTH_CHALLENGE_PHOTOS[nextIdx].id);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs border border-[#2E2E36] bg-[#16161B] text-[#D6D2CA] hover:text-[#F2EFE9] hover:border-[#52525E] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>下一张</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {phase === 'playing' ? (
                <div className="flex items-center gap-2">
                  <span className="hidden md:inline font-mono text-[11px] text-[#98958E] mr-1">
                    直接标记此图：
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelect(zoomedPhoto.id, 'real')}
                    className={`inline-flex items-center justify-center min-w-[64px] px-4 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      selections[zoomedPhoto.id] === 'real'
                        ? 'bg-[#F2EFE9] text-[#0C0C0E] border-[#F2EFE9] font-semibold'
                        : 'bg-[#16161B] text-[#D6D2CA] border-[#32323B] hover:border-[#8F8C85] hover:text-[#F2EFE9]'
                    }`}
                  >
                    <span>真</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelect(zoomedPhoto.id, 'ai')}
                    className={`inline-flex items-center justify-center min-w-[64px] px-4 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      selections[zoomedPhoto.id] === 'ai'
                        ? 'bg-[#F2EFE9] text-[#0C0C0E] border-[#F2EFE9] font-semibold'
                        : 'bg-[#16161B] text-[#D6D2CA] border-[#32323B] hover:border-[#8F8C85] hover:text-[#F2EFE9]'
                    }`}
                  >
                    <span>假</span>
                  </button>
                </div>
              ) : (
                <div className="font-mono text-xs text-[#DC8E7E]">
                  答案：假（AI 生成）
                </div>
              )}

              <button
                type="button"
                onClick={() => setZoomedId(null)}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs text-[#ABA79F] hover:text-[#F2EFE9] cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>返回六图总览</span>
              </button>
            </div>
          </div>
        </div>,
            document.body
          )
        : null}
    </div>
  );
}

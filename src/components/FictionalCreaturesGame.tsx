import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  ZoomOut,
} from 'lucide-react';
import {
  CREATURE_SPECIMENS,
  CreatureChoice,
  CreatureSpecimen,
  TOTAL_CREATURE_COUNT,
  getCreaturesVerdictSummary,
} from '../data/creaturesGameData';

interface FictionalCreaturesGameProps {
  onProceedToPreface: () => void;
  onSkipToPreface?: () => void;
  onComplete?: (correctCount: number, total: number) => void;
  proceedLabel?: string;
  compact?: boolean;
}

function playSubtleTone(type: 'pick' | 'reveal') {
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
    if (type === 'pick') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(480, now);
      osc.frequency.exponentialRampToValueAtTime(590, now + 0.045);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.start(now);
      osc.stop(now + 0.06);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(311.13, now);
      osc.frequency.setValueAtTime(392.0, now + 0.08);
      osc.frequency.setValueAtTime(466.16, now + 0.16);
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

export function FictionalCreaturesGame({
  onProceedToPreface,
  onSkipToPreface,
  onComplete,
  proceedLabel = '进入 03｜虚构现实的建构 展区序言',
  compact = false,
}: FictionalCreaturesGameProps) {
  const topAnchorRef = useRef<HTMLDivElement | null>(null);
  const [selections, setSelections] = useState<Record<string, CreatureChoice>>({});
  const [phase, setPhase] = useState<'playing' | 'revealed'>('playing');
  const [filterMode, setFilterMode] = useState<'all' | 'pending'>('all');
  const [zoomedId, setZoomedId] = useState<string | null>(null);
  const [zoomMagnified, setZoomMagnified] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const selectedCount = Object.keys(selections).length;
  const allSelected = selectedCount === TOTAL_CREATURE_COUNT;
  const remainingCount = TOTAL_CREATURE_COUNT - selectedCount;

  const correctCount = useMemo(
    () =>
      CREATURE_SPECIMENS.reduce((acc, specimen) => {
        const pick = selections[specimen.id];
        if (!pick) return acc;
        const isCorrect = (pick === 'real') === specimen.isReal;
        return acc + (isCorrect ? 1 : 0);
      }, 0),
    [selections]
  );

  const accuracyPct = Math.round((correctCount / TOTAL_CREATURE_COUNT) * 100);
  const verdict = getCreaturesVerdictSummary(correctCount, TOTAL_CREATURE_COUNT);

  const visibleSpecimens = useMemo(() => {
    if (phase === 'revealed' || filterMode === 'all') return CREATURE_SPECIMENS;
    return CREATURE_SPECIMENS.filter((s) => !selections[s.id]);
  }, [phase, filterMode, selections]);

  const openZoom = (id: string) => {
    setZoomMagnified(false);
    setZoomedId(id);
  };

  const handleSelect = useCallback(
    (specimenId: string, choice: CreatureChoice) => {
      if (phase === 'revealed') return;
      playSubtleTone('pick');
      setSelections((prev) => ({ ...prev, [specimenId]: choice }));
    },
    [phase]
  );

  const handleSubmit = () => {
    if (!allSelected) return;
    playSubtleTone('reveal');
    setPhase('revealed');
    setFilterMode('all');
    onComplete?.(correctCount, TOTAL_CREATURE_COUNT);
    requestAnimationFrame(() => {
      topAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleRestart = () => {
    setSelections({});
    setPhase('playing');
    setFilterMode('all');
    setZoomedId(null);
    setZoomMagnified(false);
    requestAnimationFrame(() => {
      topAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const zoomedIndex = zoomedId
    ? CREATURE_SPECIMENS.findIndex((s) => s.id === zoomedId)
    : -1;
  const zoomedSpecimen: CreatureSpecimen | null =
    zoomedIndex >= 0 ? CREATURE_SPECIMENS[zoomedIndex] : null;

  useEffect(() => {
    if (!zoomedSpecimen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        setZoomedId(null);
        setZoomMagnified(false);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prevIdx =
          (zoomedIndex - 1 + CREATURE_SPECIMENS.length) % CREATURE_SPECIMENS.length;
        setZoomMagnified(false);
        setZoomedId(CREATURE_SPECIMENS[prevIdx].id);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const nextIdx = (zoomedIndex + 1) % CREATURE_SPECIMENS.length;
        setZoomMagnified(false);
        setZoomedId(CREATURE_SPECIMENS[nextIdx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [zoomedSpecimen, zoomedIndex]);

  const lightboxNode = zoomedSpecimen ? (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`放大检视：${zoomedSpecimen.index}. ${zoomedSpecimen.name}`}
      onClick={() => {
        setZoomedId(null);
        setZoomMagnified(false);
      }}
      className="fixed inset-0 z-[90] bg-[#040406]/94 backdrop-blur-md flex items-center justify-center p-2 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl max-h-[94vh] bg-[#121216] border border-[#383844] flex flex-col overflow-hidden shadow-[0_28px_90px_rgba(0,0,0,0.95)]"
      >
        {/* Lightbox Top Bar */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-[#25252D] flex items-center justify-between gap-4 bg-[#0E0E12]">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs min-w-0">
            <span className="text-[#84A3C4] font-semibold tabular-nums">
              {zoomedSpecimen.index} / {TOTAL_CREATURE_COUNT}
            </span>
            <span className="text-[#4E4E5A]" aria-hidden="true">·</span>
            <span className="text-[#F2EFE9] font-display text-sm sm:text-base font-medium truncate">
              {zoomedSpecimen.name}
            </span>
            {phase === 'revealed' && (
              <>
                <span className="text-[#4E4E5A]" aria-hidden="true">·</span>
                <span className="italic text-[#9BBCE0] truncate">
                  {zoomedSpecimen.latinName}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setZoomMagnified((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#32323B] bg-[#18181E] text-[#DCD8CF] hover:text-[#F2EFE9] hover:border-[#84A3C4] transition-colors cursor-pointer whitespace-nowrap"
            >
              {zoomMagnified ? (
                <>
                  <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>恢复全图</span>
                </>
              ) : (
                <>
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>细节再放大</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setZoomedId(null);
                setZoomMagnified(false);
              }}
              aria-label="关闭放大检视"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#32323B] bg-[#18181E] text-[#F2EFE9] hover:border-[#F2EFE9] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <span>关闭</span>
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Lightbox Enlarged Image Stage */}
        <div className="flex-1 bg-[#08080A] flex flex-col items-center justify-center p-3 sm:p-6 overflow-auto min-h-0 gap-4">
          <div className="relative flex items-center justify-center border border-[#24242D] bg-[#050507] max-w-full overflow-auto">
            <img
              src={zoomedSpecimen.photoSrc}
              alt={zoomedSpecimen.name}
              referrerPolicy="no-referrer"
              onClick={() => setZoomMagnified((v) => !v)}
              className={`block transition-all duration-200 ${
                zoomMagnified
                  ? 'w-[min(1280px,140vw)] max-w-none h-auto cursor-zoom-out'
                  : 'w-[min(980px,88vw)] max-h-[68vh] object-contain cursor-zoom-in'
              }`}
            />
            {phase === 'playing' && !zoomMagnified && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-[#08080A]/98 border-t border-[#262630] px-4 flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#98958E]">
                  SPECIMEN PLATE {zoomedSpecimen.index} · {zoomedSpecimen.name}
                </span>
                <span className="text-[#84A3C4]">点击图片可切换细节放大</span>
              </div>
            )}
          </div>

          {phase === 'revealed' && (
            <div className="w-full max-w-3xl text-center space-y-1">
              <p className="text-xs sm:text-sm leading-relaxed text-[#9BBCE0]">
                {zoomedSpecimen.habitatAndTaxonomy} · 来源：{zoomedSpecimen.sourceAttribution}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-[#D6DCE4]">
                {zoomedSpecimen.realityNote}
              </p>
            </div>
          )}
        </div>

        {/* Lightbox Bottom Controls */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-[#25252D] bg-[#101014] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const prevIdx =
                  (zoomedIndex - 1 + CREATURE_SPECIMENS.length) %
                  CREATURE_SPECIMENS.length;
                setZoomMagnified(false);
                setZoomedId(CREATURE_SPECIMENS[prevIdx].id);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs border border-[#2E2E36] bg-[#16161B] text-[#D6D2CA] hover:text-[#F2EFE9] hover:border-[#52525E] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>上一个</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const nextIdx = (zoomedIndex + 1) % CREATURE_SPECIMENS.length;
                setZoomMagnified(false);
                setZoomedId(CREATURE_SPECIMENS[nextIdx].id);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs border border-[#2E2E36] bg-[#16161B] text-[#D6D2CA] hover:text-[#F2EFE9] hover:border-[#52525E] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>下一个</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {phase === 'playing' ? (
            <div className="flex items-center gap-2">
              <span className="hidden md:inline font-mono text-[11px] text-[#98958E] mr-1">
                直接标记此物种：
              </span>
              <button
                type="button"
                onClick={() => handleSelect(zoomedSpecimen.id, 'real')}
                className={`inline-flex items-center justify-center min-w-[78px] px-4 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  selections[zoomedSpecimen.id] === 'real'
                    ? 'bg-[#F2EFE9] text-[#0C0C0E] border-[#F2EFE9] font-semibold'
                    : 'bg-[#16161B] text-[#D6D2CA] border-[#32323B] hover:border-[#84A3C4] hover:text-[#F2EFE9]'
                }`}
              >
                <span>真实存在</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelect(zoomedSpecimen.id, 'ai')}
                className={`inline-flex items-center justify-center min-w-[78px] px-4 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  selections[zoomedSpecimen.id] === 'ai'
                    ? 'bg-[#F2EFE9] text-[#0C0C0E] border-[#F2EFE9] font-semibold'
                    : 'bg-[#16161B] text-[#D6D2CA] border-[#32323B] hover:border-[#84A3C4] hover:text-[#F2EFE9]'
                }`}
              >
                <span>AI 虚构</span>
              </button>
            </div>
          ) : (
            <div className="font-mono text-xs text-[#9BBCE0]">答案：地球真实物种</div>
          )}

          <button
            type="button"
            onClick={() => {
              setZoomedId(null);
              setZoomMagnified(false);
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs text-[#ABA79F] hover:text-[#F2EFE9] cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>返回档案柜</span>
          </button>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <div ref={topAnchorRef} className={compact ? 'space-y-6' : 'space-y-8'}>
      {/* Intro & Live Progress Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#25252D] pb-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-[#84A3C4] font-semibold">03 展前物种真伪辨识</span>
            <span className="text-[#4E4E5A]" aria-hidden="true">·</span>
            <span className="text-[#98958E] tracking-wider">SPECIMEN REALITY TEST</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F2EFE9] [text-wrap:balance]">
            博物档案柜：这些奇异生物，哪些真实存在，哪些是 AI 虚构？
          </h2>
          <p className="text-sm leading-relaxed text-[#ABA79F] max-w-[70ch]">
            进入第三展区「虚构现实的建构」前，请仅凭影像与名称判断以下 15 种生物是地球上的真实物种，还是由 AI 虚构拼接的幻想造物；点击「放大」可近距离查看细节，全部标记后统一揭晓真相。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <div className="font-mono text-xs tabular-nums text-[#D6D2CA]">
            {phase === 'playing' ? (
              <span>
                已判断 <strong className="text-[#84A3C4]">{selectedCount}</strong> / {TOTAL_CREATURE_COUNT} 种
              </span>
            ) : (
              <span>
                识真率 <strong className="text-[#84A3C4]">{correctCount}</strong> / {TOTAL_CREATURE_COUNT}（{accuracyPct}%）
              </span>
            )}
          </div>

          {phase === 'playing' && onSkipToPreface && (
            <button
              type="button"
              onClick={onSkipToPreface}
              className="text-xs font-medium text-[#98958E] hover:text-[#F2EFE9] underline underline-offset-4 decoration-[#3A3A44] hover:decoration-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              跳过，直接读 03 序言
            </button>
          )}
        </div>
      </div>

      {/* Unified Twist Reveal Banner (Only visible after submit) */}
      {phase === 'revealed' && (
        <div
          role="status"
          aria-live="polite"
          className="border border-[#84A3C4]/65 bg-[#121820] p-5 sm:p-7 space-y-5 transition-opacity duration-200"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#253242] pb-4">
            <div className="space-y-1.5">
              <div className="font-mono text-xs text-[#9BBCE0] tracking-wider">
                真相揭晓 · 15 种全部为地球真实物种 / 0 种为 AI 虚构
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F2EFE9] [text-wrap:balance]">
                这 15 种看似像 AI 幻想造物的奇异生物，全部都在地球上真实存在。
              </h3>
            </div>

            <div className="flex items-baseline gap-3 shrink-0 font-mono tabular-nums">
              <span className="text-3xl sm:text-4xl font-semibold text-[#F2EFE9]">
                {correctCount}
                <span className="text-base text-[#98958E]"> / {TOTAL_CREATURE_COUNT}</span>
              </span>
              <span className="text-xs text-[#9BBCE0]">判断正确 {accuracyPct}%</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-2 max-w-[66ch]">
              <div className="text-sm font-semibold text-[#F2EFE9]">{verdict.headline}</div>
              <p className="text-xs sm:text-sm leading-[1.8] text-[#D6DCE4]">{verdict.body}</p>
            </div>

            <div className="lg:col-span-5 border border-[#283647] bg-[#0E1319] p-4 space-y-2">
              <div className="font-mono text-[11px] text-[#9BBCE0]">与 03 展区《Fauna》的策展镜像</div>
              <p className="text-xs leading-[1.75] text-[#D6DCE4]">
                紧接着在第三展区中，艺术家丰特库贝塔与福米格拉恰恰反向运用自然史博物馆的冷静分类语法，把纯属虚构的“嵌合体生物”包装得比真实物种更令人信服——决定我们相信的，往往不是物种有多合理，而是它披上了何种权威外衣。
              </p>
            </div>
          </div>

          <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-[#8EA7C2]">
              下方 15 张档案卡已解除来源遮罩，并附学名、科属分布与真实生物学注解
            </span>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#324154] bg-[#131922] text-[#D6D2CA] hover:text-[#F2EFE9] hover:border-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>重玩本轮辨识</span>
              </button>
              <button
                type="button"
                onClick={onProceedToPreface}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#F2EFE9] text-[#0C0C0E] hover:bg-[#84A3C4] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{proceedLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Playing-Stage Utility Filter & Progress Bar */}
      {phase === 'playing' && (
        <div className="flex flex-wrap items-center justify-between gap-3 border border-[#262630] bg-[#101014] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                filterMode === 'all'
                  ? 'bg-[#84A3C4] text-[#0C0C0E] font-semibold'
                  : 'text-[#ABA79F] hover:text-[#F2EFE9] hover:bg-[#191920]'
              }`}
            >
              全部档案 ({TOTAL_CREATURE_COUNT})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('pending')}
              className={`px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                filterMode === 'pending'
                  ? 'bg-[#84A3C4] text-[#0C0C0E] font-semibold'
                  : 'text-[#ABA79F] hover:text-[#F2EFE9] hover:bg-[#191920]'
              }`}
            >
              尚未判断 ({remainingCount})
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline font-mono text-[11px] text-[#8F8C85]">
              点击图片或右上角「放大」可近距离检视并标记
            </span>
            <div className="w-28 sm:w-36 h-1.5 bg-[#202028] overflow-hidden shrink-0">
              <div
                className="h-full bg-[#84A3C4] transition-all duration-200"
                style={{
                  width: `${Math.round((selectedCount / TOTAL_CREATURE_COUNT) * 100)}%`,
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Empty Filter State when all 15 are marked and user is on 'pending' */}
      {phase === 'playing' && filterMode === 'pending' && visibleSpecimens.length === 0 ? (
        <div className="border border-[#2A3544] bg-[#12171E] p-8 text-center space-y-3">
          <div className="font-display text-lg font-medium text-[#F2EFE9]">
            全部 {TOTAL_CREATURE_COUNT} 种奇异生物均已完成判断
          </div>
          <p className="text-xs text-[#9BBCE0]">
            你可以切回全部档案复核选择，或直接点击下方「提交判断，揭晓真相」。
          </p>
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className="inline-flex items-center px-4 py-2 text-xs font-medium border border-[#3B4B61] bg-[#18212C] text-[#F2EFE9] hover:border-[#84A3C4] transition-colors cursor-pointer"
          >
            查看全部 15 份生物档案
          </button>
        </div>
      ) : (
        /* 15-Creature Specimen Grid (3 columns desktop, 2 tablet, 1 mobile) */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleSpecimens.map((specimen) => {
            const choice = selections[specimen.id];
            const isCorrect = phase === 'revealed' && choice === 'real';
            const isWrong = phase === 'revealed' && choice === 'ai';

            const cardBorderClass =
              phase === 'revealed'
                ? isCorrect
                  ? 'border-[#7EA99C]/75'
                  : 'border-[#C87868]/80'
                : choice
                  ? 'border-[#84A3C4]/60'
                  : 'border-[#272730]';

            return (
              <article
                key={specimen.id}
                className={`bg-[#15151A] border ${cardBorderClass} flex flex-col justify-between transition-colors duration-150`}
              >
                <div>
                  {/* Image Stage */}
                  <div className="relative aspect-[16/10] bg-[#0B0B0E] overflow-hidden border-b border-[#23232B] group">
                    {!failedImages[specimen.id] ? (
                      <img
                        src={specimen.photoSrc}
                        alt={`${specimen.index}. ${specimen.name}`}
                        referrerPolicy="no-referrer"
                        onClick={() => openZoom(specimen.id)}
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [specimen.id]: true }))
                        }
                        className={`w-full h-full cursor-zoom-in transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                          specimen.portrait
                            ? `object-contain ${phase === 'playing' ? 'pb-11' : ''}`
                            : 'object-cover object-center'
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-xs text-[#98958E]">
                        <span>生物图像加载受阻</span>
                        <span className="mt-1 font-display text-[#F2EFE9]">{specimen.name}</span>
                      </div>
                    )}

                    {/* Subtle Top Gradient Scrim */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-black/75 via-black/30 to-transparent" />

                    <div className="absolute top-2.5 left-3 font-mono text-[11px] font-medium text-[#F2EFE9] tabular-nums">
                      SP-{specimen.index}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openZoom(specimen.id);
                      }}
                      aria-label={`放大检视 ${specimen.index}. ${specimen.name}`}
                      className="absolute top-2 right-2 z-10 inline-flex items-center gap-1 px-2.5 py-1 bg-[#0C0C0E]/88 border border-[#3E3E4A] text-[11px] font-medium text-[#F2EFE9] hover:border-[#84A3C4] hover:bg-[#1B1B22] transition-colors cursor-pointer"
                    >
                      <ZoomIn className="w-3 h-3" aria-hidden="true" />
                      <span>放大</span>
                    </button>

                    {/* During guessing, conceal bottom-left publication watermark with clean museum plate strip */}
                    {phase === 'playing' ? (
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-11 bg-[#0B0B0E]/96 border-t border-[#25252E] px-3 flex items-center justify-between font-mono text-[10px]">
                        <span className="text-[#98958E] tracking-wider">SPECIMEN PLATE {specimen.index}</span>
                        <span className={choice ? 'text-[#9BBCE0]' : 'text-[#6E6B65]'}>
                          {choice === 'real'
                            ? '已选：真实物种'
                            : choice === 'ai'
                              ? '已选：AI 虚构'
                              : '待判断真伪'}
                        </span>
                      </div>
                    ) : (
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/92 via-black/75 to-transparent px-3 pt-6 pb-2.5 flex items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#9BBCE0]">
                          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>真 · 地球真实物种</span>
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
                              <span>误判为 AI</span>
                            </>
                          )}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Specimen Name Only (No Description Before Reveal) */}
                  <div className="px-4 pt-3.5 pb-2 space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-[#F2EFE9]">
                        {specimen.index}. {specimen.name}
                      </h3>
                      {phase === 'revealed' && (
                        <span className="font-mono text-[10px] italic text-[#84A3C4] truncate">
                          {specimen.latinName}
                        </span>
                      )}
                    </div>

                    {phase === 'revealed' && (
                      <div className="pt-2 border-t border-[#23232C] space-y-1.5 pb-1">
                        <div className="font-mono text-[10px] text-[#84A3C4]">
                          {specimen.habitatAndTaxonomy} · 来源：{specimen.sourceAttribution}
                        </div>
                        <p className="text-[11px] leading-[1.65] text-[#B8D2C9]">
                          {specimen.realityNote}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Selection Controls or Result Footer */}
                {phase === 'playing' ? (
                  <div className="px-4 pb-4 pt-1">
                    <div
                      role="radiogroup"
                      aria-label={`判断 ${specimen.name} 是否真实存在`}
                      className="grid grid-cols-2 gap-2"
                    >
                      <button
                        type="button"
                        role="radio"
                        aria-checked={choice === 'real'}
                        onClick={() => handleSelect(specimen.id, 'real')}
                        className={`inline-flex items-center justify-center px-3 py-2 text-xs font-medium border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                          choice === 'real'
                            ? 'bg-[#F2EFE9] text-[#0C0C0E] border-[#F2EFE9] font-semibold'
                            : 'bg-[#101014] text-[#D6D2CA] border-[#2E2E38] hover:border-[#84A3C4] hover:text-[#F2EFE9]'
                        }`}
                      >
                        <span>真实存在</span>
                      </button>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={choice === 'ai'}
                        onClick={() => handleSelect(specimen.id, 'ai')}
                        className={`inline-flex items-center justify-center px-3 py-2 text-xs font-medium border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                          choice === 'ai'
                            ? 'bg-[#F2EFE9] text-[#0C0C0E] border-[#F2EFE9] font-semibold'
                            : 'bg-[#101014] text-[#D6D2CA] border-[#2E2E38] hover:border-[#84A3C4] hover:text-[#F2EFE9]'
                        }`}
                      >
                        <span>AI 虚构</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="px-4 py-2.5 border-t border-[#22222A] bg-[#111115] flex items-center justify-between font-mono text-[11px] text-[#98958E]">
                    <span>
                      你的判断：
                      <strong className={isWrong ? 'text-[#E39B8D]' : 'text-[#8EC4B4]'}>
                        {choice === 'real' ? '真实存在' : 'AI 虚构'}
                      </strong>
                    </span>
                    <span className="text-[#9BBCE0]">答案：真实物种</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Bottom Action Bar */}
      <div className="pt-5 border-t border-[#25252D] flex flex-wrap items-center justify-between gap-4">
        {phase === 'playing' ? (
          <>
            <div className="text-xs font-mono text-[#98958E] tabular-nums">
              {allSelected
                ? `全部 ${TOTAL_CREATURE_COUNT} 种生物均已完成标记，可随时修改或提交揭晓真相。`
                : `还差 ${remainingCount} 种未作判断，全部选完即可统一揭晓真相。`}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {onSkipToPreface && (
                <button
                  type="button"
                  onClick={onSkipToPreface}
                  className="px-3.5 py-2 text-xs font-medium border border-[#2E2E36] bg-[#16161B] text-[#ABA79F] hover:text-[#F2EFE9] hover:border-[#52525E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  跳过互动
                </button>
              )}
              <button
                type="button"
                disabled={!allSelected}
                onClick={handleSubmit}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  allSelected
                    ? 'bg-[#84A3C4] text-[#0C0C0E] hover:bg-[#F2EFE9] cursor-pointer'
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
              当地球本身就能演化出如此超现实的生命，我们又该如何辨认被人为建构的“虚构现实”？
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
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#F2EFE9] text-[#0C0C0E] hover:bg-[#84A3C4] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{proceedLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </div>

      {lightboxNode && typeof document !== 'undefined'
        ? createPortal(lightboxNode, document.body)
        : null}
    </div>
  );
}

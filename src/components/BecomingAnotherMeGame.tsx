import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Eye,
  MoveHorizontal,
  RotateCcw,
  Shuffle,
  Undo2,
} from 'lucide-react';
import {
  BAG_LABELS,
  BASE_PERSONA,
  EARRING_LABELS,
  EXPRESSION_OPTIONS,
  EYEWEAR_LABELS,
  HAIRSTYLE_OPTIONS,
  HEADWEAR_LABELS,
  NECKWEAR_LABELS,
  POSE_OPTIONS,
  PersonaConfig,
  SOCIAL_GROUPS,
  formatAccessoriesSummary,
  getGroupById,
  getOutfitById,
} from '../data/identityGameData';
import { EditorialPersonaSvg } from './EditorialPersonaSvg';

type StudioStep = 'select-group' | 'customize' | 'enter-group' | 'compare' | 'ending';

interface BecomingAnotherMeGameProps {
  onProceedToPreface: () => void;
  onSkipToPreface?: () => void;
  onComplete?: () => void;
  proceedLabel?: string;
  compact?: boolean;
}

const STEP_META: { id: StudioStep; code: string; label: string }[] = [
  { id: 'select-group', code: '01', label: '选择群体' },
  { id: 'customize', code: '02', label: '塑造身份' },
  { id: 'enter-group', code: '03', label: '进入群体' },
  { id: 'compare', code: '04', label: '身份对照' },
  { id: 'ending', code: '05', label: '终章沉思' },
];

export function BecomingAnotherMeGame({
  onProceedToPreface,
  onSkipToPreface,
  onComplete,
  proceedLabel = '进入 04｜自我呈现与身份表演 展区序言',
  compact = false,
}: BecomingAnotherMeGameProps) {
  const topAnchorRef = useRef<HTMLDivElement | null>(null);
  const sliderBoxRef = useRef<HTMLDivElement | null>(null);
  const isDraggingSliderRef = useRef(false);

  const [step, setStep] = useState<StudioStep>('select-group');
  const [persona, setPersona] = useState<PersonaConfig>(BASE_PERSONA);
  const [history, setHistory] = useState<PersonaConfig[]>([]);
  const [studioBackdropMode, setStudioBackdropMode] = useState<'scene' | 'darkroom'>('scene');
  const [isEnteringScene, setIsEnteringScene] = useState(false);
  const [highlightProtagonist, setHighlightProtagonist] = useState(false);
  const [sliderPct, setSliderPct] = useState(50);
  const [compareViewMode, setCompareViewMode] = useState<'slider' | 'side-by-side'>('slider');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeGroup = useMemo(() => getGroupById(persona.groupId), [persona.groupId]);
  const activeOutfit = useMemo(() => getOutfitById(persona.outfitId), [persona.outfitId]);
  const baseOutfit = useMemo(() => getOutfitById(BASE_PERSONA.outfitId), []);

  const currentStepIndex = STEP_META.findIndex((s) => s.id === step);

  const scrollToTop = useCallback(() => {
    requestAnimationFrame(() => {
      topAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const updatePersona = useCallback(
    (updater: (prev: PersonaConfig) => PersonaConfig) => {
      setPersona((prev) => {
        const next = updater(prev);
        setHistory((h) => [...h.slice(-24), prev]);
        return next;
      });
    },
    []
  );

  // STEP 01 -> STEP 02 when selecting a group card
  const handleChooseGroup = (groupId: PersonaConfig['groupId']) => {
    const group = getGroupById(groupId);
    setPersona(group.starterPreset);
    setHistory([BASE_PERSONA]);
    setStudioBackdropMode('scene');
    setStep('customize');
    scrollToTop();
  };

  // Switch group inside STEP 02: update outfit, accessories, and backdrop to match group
  const handleSwitchGroupInEditor = (groupId: PersonaConfig['groupId']) => {
    if (groupId === persona.groupId) return;
    const nextGroup = getGroupById(groupId);
    updatePersona((prev) => ({
      ...prev,
      groupId: nextGroup.id,
      outfitId: nextGroup.outfits[0].id,
      eyewearId: nextGroup.accessoryOptions.eyewear.includes(prev.eyewearId)
        ? prev.eyewearId
        : nextGroup.starterPreset.eyewearId,
      headwearId: nextGroup.accessoryOptions.headwear.includes(prev.headwearId)
        ? prev.headwearId
        : 'none',
      earringId: nextGroup.accessoryOptions.earring.includes(prev.earringId)
        ? prev.earringId
        : 'none',
      neckwearId: nextGroup.accessoryOptions.neckwear.includes(prev.neckwearId)
        ? prev.neckwearId
        : 'none',
      bagId: nextGroup.accessoryOptions.bag.includes(prev.bagId)
        ? prev.bagId
        : nextGroup.starterPreset.bagId,
    }));
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setPersona(previous);
  };

  const handleResetToBase = () => {
    updatePersona((prev) => ({
      ...BASE_PERSONA,
      groupId: prev.groupId,
    }));
  };

  const handleRandomize = () => {
    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    const g = activeGroup;
    updatePersona(() => ({
      groupId: g.id,
      outfitId: pick(g.outfits).id,
      hairstyleId: pick(HAIRSTYLE_OPTIONS).id,
      poseId: pick(POSE_OPTIONS).id,
      expressionId: pick(EXPRESSION_OPTIONS).id,
      eyewearId: pick(g.accessoryOptions.eyewear),
      headwearId: pick(g.accessoryOptions.headwear),
      earringId: pick(g.accessoryOptions.earring),
      neckwearId: pick(g.accessoryOptions.neckwear),
      bagId: pick(g.accessoryOptions.bag),
    }));
  };

  const handleEnterGroupScene = () => {
    setHighlightProtagonist(false);
    setStep('enter-group');
    setIsEnteringScene(true);
    scrollToTop();
  };

  useEffect(() => {
    if (!isEnteringScene) return;
    const timer = window.setTimeout(() => {
      setIsEnteringScene(false);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [isEnteringScene]);

  const handleFinishExperience = () => {
    setStep('ending');
    onComplete?.();
    scrollToTop();
  };

  const handleRestartAll = () => {
    setPersona(BASE_PERSONA);
    setHistory([]);
    setSliderPct(50);
    setHighlightProtagonist(false);
    setStep('select-group');
    scrollToTop();
  };

  // Before / After comparison slider pointer handling
  const updateSliderFromClientX = useCallback((clientX: number) => {
    const box = sliderBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPct(Math.max(4, Math.min(96, Math.round(pct * 10) / 10)));
  }, []);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!isDraggingSliderRef.current) return;
      updateSliderFromClientX(e.clientX);
    };
    const handlePointerUp = () => {
      isDraggingSliderRef.current = false;
    };
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [updateSliderFromClientX]);

  const hairLabel =
    HAIRSTYLE_OPTIONS.find((h) => h.id === persona.hairstyleId)?.name || '';
  const poseLabel = POSE_OPTIONS.find((p) => p.id === persona.poseId)?.name || '';
  const expressionLabel =
    EXPRESSION_OPTIONS.find((e) => e.id === persona.expressionId)?.name || '';
  const accessoriesSummary = formatAccessoriesSummary(persona);

  const baseHairLabel =
    HAIRSTYLE_OPTIONS.find((h) => h.id === BASE_PERSONA.hairstyleId)?.name || '';
  const basePoseLabel =
    POSE_OPTIONS.find((p) => p.id === BASE_PERSONA.poseId)?.name || '';
  const baseExpressionLabel =
    EXPRESSION_OPTIONS.find((e) => e.id === BASE_PERSONA.expressionId)?.name || '';

  return (
    <div ref={topAnchorRef} className="space-y-6">
      {/* Studio Exhibition Header & Step Navigation */}
      {step !== 'ending' && (
        <div className="border-b border-[#25252D] pb-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-[70ch]">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#CBB07A]">
                <span>展厅 04 互动摄影工作室</span>
                <span aria-hidden="true" className="text-[#4E4E5A]">·</span>
                <span>BECOMING ANOTHER ME</span>
              </div>
              <h2
                className={`font-display font-semibold tracking-tight text-[#F2EFE9] [text-wrap:balance] ${
                  compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'
                }`}
              >
                成为另一个我
              </h2>
              <p className="text-sm leading-relaxed text-[#CFCBC2]">
                参考妮基·S·李（Nikki S. Lee）摄影系列《Projects》：在不同的社会群体中，我们通过衣着、发型、姿态与表情重构自己的形象。从基础原型出发，亲手完成一次身份转换。
              </p>
              <p className="text-sm font-serif-sc italic text-[#CBB07A]">
                「你是在表达自己，还是在成为别人眼中的自己？」
              </p>
            </div>

            {onSkipToPreface && (
              <button
                type="button"
                onClick={onSkipToPreface}
                className="self-start lg:self-end px-3.5 py-2 text-xs font-medium border border-[#32323B] bg-[#16161B] text-[#B8B4AC] hover:text-[#F2EFE9] hover:border-[#CBB07A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                跳过互动，阅读 04 展区导语 →
              </button>
            )}
          </div>

          {/* Minimalist Museum Step Bar */}
          <div
            role="navigation"
            aria-label="互动步骤进度"
            className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1"
          >
            {STEP_META.map((item, idx) => {
              const isCurrent = item.id === step;
              const isReachable = idx <= currentStepIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={!isReachable || isCurrent}
                  onClick={() => {
                    if (isReachable && !isCurrent) {
                      setStep(item.id);
                    }
                  }}
                  className={`px-3 py-2 text-left border transition-colors ${
                    isCurrent
                      ? 'border-[#CBB07A] bg-[#211D15] text-[#F2EFE9]'
                      : isReachable
                        ? 'border-[#2D2D36] bg-[#141418] text-[#ABA79F] hover:border-[#6A5F47] hover:text-[#F2EFE9] cursor-pointer'
                        : 'border-[#202026] bg-[#101014] text-[#5E5C57] cursor-default'
                  }`}
                >
                  <div className="font-mono text-[10px] tracking-wider tabular-nums">
                    STEP {item.code}
                  </div>
                  <div className="text-xs font-medium mt-0.5 whitespace-nowrap">
                    {item.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* STEP 01: 选择你想进入的群体 */}
      {/* ===================================================================== */}
      {step === 'select-group' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 4 Columns: Base Unstyled Individual Portrait */}
          <aside className="lg:col-span-4 border border-[#2A2A32] bg-[#101014] flex flex-col">
            <div className="px-4 py-3 border-b border-[#24242C] flex items-center justify-between font-mono text-[11px] text-[#ABA79F]">
              <span>BASE FIGURE · 00</span>
              <span>基础人物原型</span>
            </div>

            <div className="relative aspect-[3/4] bg-[#0B0B0E] flex items-end justify-center overflow-hidden p-4">
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(ellipse 65% 65% at 50% 44%, rgba(203, 176, 122, 0.08), rgba(8, 8, 10, 0.94))',
                }}
              />
              <EditorialPersonaSvg
                config={BASE_PERSONA}
                className="relative z-10 h-full w-auto max-w-full"
                ariaLabel="未加群体修饰的基础人物肖像"
              />
              <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between text-[11px] font-mono text-[#98958E] bg-[#0B0B0E]/80 px-2.5 py-1.5 border border-[#24242C]">
                <span>素颜 · 极简日常服</span>
                <span>待定义身份</span>
              </div>
            </div>

            <div className="p-4 border-t border-[#24242C] space-y-2 text-xs leading-relaxed text-[#B8B4AC]">
              <div className="font-display text-sm font-medium text-[#F2EFE9]">
                最初的个体站在群体之外
              </div>
              <p>
                在走入具体场景前，他只是一具尚未携带明确社会符号的基础轮廓。请在右侧选择你想进入的社会群体，开启形象与身份转换。
              </p>
            </div>
          </aside>

          {/* Right 8 Columns: 6 Social Group Cards */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-medium text-[#F2EFE9]">
                STEP 01 · 选择你想进入的社会群体（6 种真实生活切片）
              </h3>
              <span className="font-mono text-xs text-[#98958E]">
                点击任意卡片进入造型工作室
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {SOCIAL_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => handleChooseGroup(group.id)}
                  className="group text-left border border-[#2B2B34] bg-[#141418] hover:border-[#CBB07A] transition-colors flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E0E12] border-b border-[#25252D]">
                    {!failedImages[group.id] ? (
                      <img
                        src={group.scenePhotoSrc}
                        alt={`${group.name}场景`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [group.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-[#171614] text-center">
                        <Camera className="w-6 h-6 text-[#CBB07A] mb-2" aria-hidden="true" />
                        <span className="font-display text-sm text-[#F2EFE9]">
                          {group.environmentName}
                        </span>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                    />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2">
                      <div>
                        <div className="font-mono text-[10px] tracking-wider text-[#CBB07A]">
                          {group.code} · {group.englishName}
                        </div>
                        <div className="font-display text-lg font-semibold text-[#F2EFE9] leading-tight">
                          {group.name}
                        </div>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-[#CBB07A] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                    <p className="text-xs leading-relaxed text-[#CFCBC2]">
                      {group.shortDesc}
                    </p>
                    <ul className="pt-2 border-t border-[#22222A] space-y-1 text-[11px] font-mono text-[#98958E]">
                      {group.visualElements.map((el) => (
                        <li key={el}>· {el}</li>
                      ))}
                    </ul>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* STEP 02: 塑造你的新身份 (Left-Right Split Studio) */}
      {/* ===================================================================== */}
      {step === 'customize' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Real-Time Portrait Studio Preview */}
          <div className="lg:col-span-5 border border-[#2C2C36] bg-[#101014] flex flex-col justify-between">
            <div className="px-4 py-3 border-b border-[#24242C] flex items-center justify-between gap-2">
              <div className="font-mono text-[11px] text-[#CBB07A] truncate">
                {activeGroup.code} · {activeGroup.name}（{activeGroup.englishName}）
              </div>
              <button
                type="button"
                onClick={() =>
                  setStudioBackdropMode((m) => (m === 'scene' ? 'darkroom' : 'scene'))
                }
                className="px-2.5 py-1 text-[11px] font-mono border border-[#32323B] bg-[#18181E] text-[#D6D2CA] hover:border-[#CBB07A] hover:text-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap"
              >
                {studioBackdropMode === 'scene' ? '切换纯黑棚背景' : '切换实景环境背景'}
              </button>
            </div>

            <div className="relative flex-1 min-h-[430px] sm:min-h-[500px] bg-[#09090C] flex items-end justify-center overflow-hidden">
              {studioBackdropMode === 'scene' && !failedImages[activeGroup.id] ? (
                <>
                  <img
                    src={activeGroup.scenePhotoSrc}
                    alt={activeGroup.environmentName}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [activeGroup.id]: true }))
                    }
                    className="absolute inset-0 w-full h-full object-cover scale-[1.03] opacity-75"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{ backgroundImage: activeGroup.ambientOverlay }}
                  />
                </>
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'radial-gradient(ellipse 68% 65% at 50% 42%, rgba(203, 176, 122, 0.1), rgba(8, 8, 11, 0.96))',
                  }}
                />
              )}

              {/* Darkroom Viewfinder Hairline Frame */}
              <div
                aria-hidden="true"
                className="absolute inset-3 border border-[#CBB07A]/20 pointer-events-none"
              />

              <div className="relative z-10 w-full max-w-[310px] px-4 pt-6 pb-2 flex items-end justify-center">
                <EditorialPersonaSvg
                  config={persona}
                  filterCss={
                    studioBackdropMode === 'scene'
                      ? activeGroup.figureColorFilter
                      : undefined
                  }
                  className="w-full h-auto max-h-[445px] drop-shadow-[0_18px_36px_rgba(0,0,0,0.8)]"
                  ariaLabel={`${activeGroup.name}形象实时预览`}
                />
              </div>

              <div className="absolute top-5 left-5 font-mono text-[10px] text-[#EAE4D8]/80 bg-black/55 px-2 py-1 border border-white/10">
                35MM PORTRAIT STUDY · {activeGroup.environmentName}
              </div>
            </div>

            {/* Live Archival Spec Readout */}
            <div className="p-4 border-t border-[#24242C] bg-[#131317] space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-[#98958E] font-mono text-[11px]">
                <span>实时造型记录</span>
                <span>{activeOutfit.name}</span>
              </div>
              <div className="text-[#D6D2CA] leading-relaxed">
                发型：{hairLabel} · 姿态：{poseLabel} · 表情：{expressionLabel}
              </div>
              <div className="text-[#98958E] truncate">
                配饰：{accessoriesSummary}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Attribute Controls */}
          <div className="lg:col-span-7 border border-[#2C2C36] bg-[#131317] p-4 sm:p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-5">
              {/* Studio Control Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#24242C]">
                <span className="font-mono text-xs text-[#CBB07A]">
                  STEP 02 · 调整外在符号与身体语言
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={history.length === 0}
                    onClick={handleUndo}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap ${
                      history.length > 0
                        ? 'border-[#34343E] bg-[#191920] text-[#F2EFE9] hover:border-[#CBB07A] cursor-pointer'
                        : 'border-[#24242C] bg-[#111115] text-[#5C5A55] cursor-not-allowed'
                    }`}
                  >
                    <Undo2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>撤销</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetToBase}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#34343E] bg-[#191920] text-[#D6D2CA] hover:border-[#CBB07A] hover:text-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>重置</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRandomize}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#6E5F42] bg-[#211D15] text-[#CBB07A] hover:bg-[#CBB07A] hover:text-[#0C0C0E] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>随机搭配</span>
                  </button>
                </div>
              </div>

              {/* Quick Group Switcher */}
              <div className="space-y-2">
                <div className="font-mono text-[11px] text-[#98958E]">
                  切换社会群体（同步更新服装、配饰与环境）
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SOCIAL_GROUPS.map((g) => {
                    const selected = g.id === persona.groupId;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => handleSwitchGroupInEditor(g.id)}
                        className={`px-2.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                          selected
                            ? 'border-[#CBB07A] bg-[#CBB07A] text-[#0C0C0E] font-semibold'
                            : 'border-[#2C2C34] bg-[#18181E] text-[#CFCBC2] hover:border-[#6A5F47] hover:text-[#F2EFE9]'
                        }`}
                      >
                        {g.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 1. 服装 */}
              <div className="space-y-2">
                <div className="font-mono text-[11px] text-[#98958E]">
                  服装 · {activeGroup.name}专属款式
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {activeGroup.outfits.map((outfit) => {
                    const selected = persona.outfitId === outfit.id;
                    return (
                      <button
                        key={outfit.id}
                        type="button"
                        onClick={() =>
                          updatePersona((prev) => ({ ...prev, outfitId: outfit.id }))
                        }
                        className={`p-2.5 text-left border transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#CBB07A] bg-[#211D15] text-[#F2EFE9]'
                            : 'border-[#2A2A32] bg-[#16161B] text-[#CFCBC2] hover:border-[#4F4F5C]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3 h-3 shrink-0 border border-white/20"
                            style={{ backgroundColor: outfit.primaryColor }}
                            aria-hidden="true"
                          />
                          <span className="text-xs font-medium truncate">
                            {outfit.name}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#98958E] mt-1 line-clamp-1">
                          {outfit.detail}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. 发型 */}
              <div className="space-y-2">
                <div className="font-mono text-[11px] text-[#98958E]">发型</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {HAIRSTYLE_OPTIONS.map((hair) => {
                    const selected = persona.hairstyleId === hair.id;
                    return (
                      <button
                        key={hair.id}
                        type="button"
                        onClick={() =>
                          updatePersona((prev) => ({ ...prev, hairstyleId: hair.id }))
                        }
                        className={`px-3 py-2 text-left border transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#CBB07A] bg-[#211D15] text-[#F2EFE9]'
                            : 'border-[#2A2A32] bg-[#16161B] text-[#CFCBC2] hover:border-[#4F4F5C]'
                        }`}
                      >
                        <div className="text-xs font-medium">{hair.name}</div>
                        <div className="text-[10.5px] text-[#8E8B84]">{hair.note}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. 配饰（眼镜、帽子、耳饰、项链、包） */}
              <div className="space-y-2.5 pt-1 border-t border-[#22222A]">
                <div className="font-mono text-[11px] text-[#98958E]">
                  配饰 · 随群体切换的细节符号（眼镜 / 帽子 / 耳饰 / 项链 / 包）
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                  {/* Eyewear */}
                  <div className="space-y-1">
                    <div className="text-[11px] text-[#ABA79F]">眼镜</div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeGroup.accessoryOptions.eyewear.map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() =>
                            updatePersona((prev) => ({ ...prev, eyewearId: id }))
                          }
                          className={`px-2.5 py-1 text-[11px] border transition-colors cursor-pointer whitespace-nowrap ${
                            persona.eyewearId === id
                              ? 'border-[#CBB07A] bg-[#CBB07A] text-[#0C0C0E] font-medium'
                              : 'border-[#2B2B34] bg-[#17171C] text-[#CFCBC2] hover:border-[#52525E]'
                          }`}
                        >
                          {EYEWEAR_LABELS[id]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Headwear */}
                  <div className="space-y-1">
                    <div className="text-[11px] text-[#ABA79F]">帽子</div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeGroup.accessoryOptions.headwear.map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() =>
                            updatePersona((prev) => ({ ...prev, headwearId: id }))
                          }
                          className={`px-2.5 py-1 text-[11px] border transition-colors cursor-pointer whitespace-nowrap ${
                            persona.headwearId === id
                              ? 'border-[#CBB07A] bg-[#CBB07A] text-[#0C0C0E] font-medium'
                              : 'border-[#2B2B34] bg-[#17171C] text-[#CFCBC2] hover:border-[#52525E]'
                          }`}
                        >
                          {HEADWEAR_LABELS[id]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Earrings */}
                  <div className="space-y-1">
                    <div className="text-[11px] text-[#ABA79F]">耳饰</div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeGroup.accessoryOptions.earring.map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() =>
                            updatePersona((prev) => ({ ...prev, earringId: id }))
                          }
                          className={`px-2.5 py-1 text-[11px] border transition-colors cursor-pointer whitespace-nowrap ${
                            persona.earringId === id
                              ? 'border-[#CBB07A] bg-[#CBB07A] text-[#0C0C0E] font-medium'
                              : 'border-[#2B2B34] bg-[#17171C] text-[#CFCBC2] hover:border-[#52525E]'
                          }`}
                        >
                          {EARRING_LABELS[id]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Neckwear */}
                  <div className="space-y-1">
                    <div className="text-[11px] text-[#ABA79F]">项链 / 颈饰</div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeGroup.accessoryOptions.neckwear.map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() =>
                            updatePersona((prev) => ({ ...prev, neckwearId: id }))
                          }
                          className={`px-2.5 py-1 text-[11px] border transition-colors cursor-pointer whitespace-nowrap ${
                            persona.neckwearId === id
                              ? 'border-[#CBB07A] bg-[#CBB07A] text-[#0C0C0E] font-medium'
                              : 'border-[#2B2B34] bg-[#17171C] text-[#CFCBC2] hover:border-[#52525E]'
                          }`}
                        >
                          {NECKWEAR_LABELS[id]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bag */}
                  <div className="space-y-1 sm:col-span-2">
                    <div className="text-[11px] text-[#ABA79F]">随身包袋</div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeGroup.accessoryOptions.bag.map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() =>
                            updatePersona((prev) => ({ ...prev, bagId: id }))
                          }
                          className={`px-2.5 py-1 text-[11px] border transition-colors cursor-pointer whitespace-nowrap ${
                            persona.bagId === id
                              ? 'border-[#CBB07A] bg-[#CBB07A] text-[#0C0C0E] font-medium'
                              : 'border-[#2B2B34] bg-[#17171C] text-[#CFCBC2] hover:border-[#52525E]'
                          }`}
                        >
                          {BAG_LABELS[id]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. 姿态 & 5. 表情 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 border-t border-[#22222A]">
                <div className="space-y-2">
                  <div className="font-mono text-[11px] text-[#98958E]">姿态</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {POSE_OPTIONS.map((pose) => {
                      const selected = persona.poseId === pose.id;
                      return (
                        <button
                          key={pose.id}
                          type="button"
                          onClick={() =>
                            updatePersona((prev) => ({ ...prev, poseId: pose.id }))
                          }
                          className={`px-2.5 py-2 text-left border transition-colors cursor-pointer ${
                            selected
                              ? 'border-[#CBB07A] bg-[#211D15] text-[#F2EFE9]'
                              : 'border-[#2A2A32] bg-[#16161B] text-[#CFCBC2] hover:border-[#4F4F5C]'
                          }`}
                        >
                          <div className="text-xs font-medium">{pose.name}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="font-mono text-[11px] text-[#98958E]">表情</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {EXPRESSION_OPTIONS.map((exp) => {
                      const selected = persona.expressionId === exp.id;
                      return (
                        <button
                          key={exp.id}
                          type="button"
                          onClick={() =>
                            updatePersona((prev) => ({ ...prev, expressionId: exp.id }))
                          }
                          className={`px-2.5 py-2 text-left border transition-colors cursor-pointer ${
                            selected
                              ? 'border-[#CBB07A] bg-[#211D15] text-[#F2EFE9]'
                              : 'border-[#2A2A32] bg-[#16161B] text-[#CFCBC2] hover:border-[#4F4F5C]'
                          }`}
                        >
                          <div className="text-xs font-medium">{exp.name}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Step Actions */}
            <div className="pt-4 border-t border-[#24242C] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep('select-group')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border border-[#32323B] bg-[#18181E] text-[#CFCBC2] hover:border-[#F2EFE9] hover:text-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>重选社会群体</span>
              </button>

              <button
                type="button"
                onClick={handleEnterGroupScene}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold bg-[#CBB07A] text-[#0C0C0E] hover:bg-[#DFC690] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>进入这个世界</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* STEP 03: 进入群体（群体合照与融入体验） */}
      {/* ===================================================================== */}
      {step === 'enter-group' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="font-mono text-xs text-[#CBB07A]">
                STEP 03 · 群体合照快照 · {activeGroup.code} {activeGroup.name}
              </div>
              <p className="text-sm text-[#CFCBC2]">
                当独立肖像走入真实群体的瞬间——服装、姿态与光线共同抹去了“外来者”的边界。
              </p>
            </div>

            <button
              type="button"
              onClick={() => setHighlightProtagonist((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                highlightProtagonist
                  ? 'border-[#CBB07A] bg-[#211D15] text-[#CBB07A]'
                  : 'border-[#32323B] bg-[#17171C] text-[#DCD8CF] hover:border-[#CBB07A]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{highlightProtagonist ? '隐藏我的取景框' : '标出我的位置'}</span>
            </button>
          </div>

          {/* 35mm Group Photograph Stage */}
          <div className="relative border border-[#34343E] bg-[#08080A] overflow-hidden">
            <div className="relative w-full h-[400px] sm:h-[520px] overflow-hidden">
              {!failedImages[activeGroup.id] ? (
                <img
                  src={activeGroup.scenePhotoSrc}
                  alt={`${activeGroup.name}群体合照现场`}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                    isEnteringScene ? 'scale-[1.06]' : 'scale-100'
                  }`}
                />
              ) : (
                <div className="absolute inset-0 bg-[#151412]" />
              )}

              {/* Film Flash & Vignette Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{ backgroundImage: activeGroup.ambientOverlay }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/75 via-transparent to-black/35"
              />

              {/* Subtle 35mm Shutter Transition Veil */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-[#050507] pointer-events-none transition-opacity duration-700 ${
                  isEnteringScene ? 'opacity-80' : 'opacity-0'
                }`}
              />

              {/* 5-Person Group Composition (4 Companions + Protagonist) */}
              <div
                className={`relative z-10 w-full h-full max-w-4xl mx-auto transition-all duration-700 ${
                  isEnteringScene ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
                }`}
              >
                {activeGroup.companions.map((comp) => (
                  <div
                    key={comp.id}
                    style={{
                      left: `calc(50% + ${comp.offsetXPct}%)`,
                      bottom: `${18 + comp.offsetYPx}px`,
                      zIndex: comp.zIndex,
                      transform: `translateX(-50%) scale(${comp.scale})`,
                      transformOrigin: 'bottom center',
                    }}
                    className="absolute w-[150px] sm:w-[200px] pointer-events-none"
                  >
                    <EditorialPersonaSvg
                      config={comp.config}
                      skinTone={comp.skinTone}
                      hairColor={comp.hairColor}
                      filterCss={activeGroup.figureColorFilter}
                      className="w-full h-auto drop-shadow-[0_14px_26px_rgba(0,0,0,0.75)]"
                      ariaLabel={comp.roleLabel}
                    />
                  </div>
                ))}

                {/* Protagonist integrated center-frame */}
                <div
                  style={{
                    left: '50%',
                    bottom: '12px',
                    zIndex: 20,
                    transform: 'translateX(-50%)',
                  }}
                  className="absolute w-[165px] sm:w-[220px]"
                >
                  <EditorialPersonaSvg
                    config={persona}
                    filterCss={activeGroup.figureColorFilter}
                    highlighted={highlightProtagonist}
                    className="w-full h-auto drop-shadow-[0_16px_32px_rgba(0,0,0,0.85)]"
                    ariaLabel="融入群体中的你"
                  />
                  {highlightProtagonist && (
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-[#CBB07A] text-[#0C0C0E] font-mono text-[10px] font-semibold px-2 py-0.5 whitespace-nowrap">
                      你 · 融入群体之中
                    </div>
                  )}
                </div>
              </div>

              {/* Analog Film Camera Corner Metadata & Amber Date Stamp */}
              <div className="absolute top-3 left-3 right-3 z-30 flex items-center justify-between text-[11px] font-mono text-[#EAE4D8]/85 pointer-events-none">
                <span className="bg-black/60 px-2.5 py-1 border border-white/10">
                  PROJECTS ARCHIVE · {activeGroup.englishName}
                </span>
                <span className="bg-black/60 px-2.5 py-1 border border-white/10">
                  5 人现场合照 · {activeGroup.environmentName}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="absolute bottom-3 right-4 z-30 font-mono text-sm tracking-widest text-[#E88D48]/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] pointer-events-none"
              >
                {activeGroup.filmStamp}
              </div>
            </div>

            {/* Snapshot Group Legend */}
            <div className="px-4 sm:px-6 py-3.5 border-t border-[#24242C] bg-[#121216] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="text-[#D6D2CA]">
                同场群体成员：{activeGroup.companions.map((c) => c.roleLabel).join(' · ')} · 以及融入其中的你
              </div>
              <div className="font-mono text-[11px] text-[#98958E]">
                像妮基·S·李的作品一样，抓拍让身份转换显得毫不费力
              </div>
            </div>
          </div>

          {/* Step 03 Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => setStep('customize')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border border-[#32323B] bg-[#18181E] text-[#CFCBC2] hover:border-[#F2EFE9] hover:text-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>返回调整造型</span>
            </button>

            <button
              type="button"
              onClick={() => setStep('compare')}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold bg-[#CBB07A] text-[#0C0C0E] hover:bg-[#DFC690] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>进入身份对照与档案</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* STEP 04: 身份对照（对比滑块 + 身份档案卡片） */}
      {/* ===================================================================== */}
      {step === 'compare' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <div className="font-mono text-xs text-[#CBB07A]">
                STEP 04 · BEFORE / AFTER 身份对照实验
              </div>
              <p className="text-sm text-[#CFCBC2]">
                左右拖动中间对比滑块，观察人物在服装、发型、姿态、表情与环境上的系统性转变。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <div className="flex items-center border border-[#2F2F38] bg-[#121216] p-0.5">
                <button
                  type="button"
                  onClick={() => setCompareViewMode('slider')}
                  className={`px-2.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                    compareViewMode === 'slider'
                      ? 'bg-[#CBB07A] text-[#0C0C0E] font-semibold'
                      : 'text-[#B8B4AC] hover:text-[#F2EFE9]'
                  }`}
                >
                  拖动滑块对比
                </button>
                <button
                  type="button"
                  onClick={() => setCompareViewMode('side-by-side')}
                  className={`px-2.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                    compareViewMode === 'side-by-side'
                      ? 'bg-[#CBB07A] text-[#0C0C0E] font-semibold'
                      : 'text-[#B8B4AC] hover:text-[#F2EFE9]'
                  }`}
                >
                  并排完整对照
                </button>
              </div>

              {compareViewMode === 'slider' && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSliderPct(88)}
                    className="px-2.5 py-1 border border-[#2F2F38] bg-[#16161B] text-[#CFCBC2] hover:border-[#CBB07A] cursor-pointer whitespace-nowrap"
                  >
                    看最初的我
                  </button>
                  <button
                    type="button"
                    onClick={() => setSliderPct(50)}
                    className="px-2.5 py-1 border border-[#2F2F38] bg-[#16161B] text-[#CFCBC2] hover:border-[#CBB07A] cursor-pointer whitespace-nowrap"
                  >
                    对半对照
                  </button>
                  <button
                    type="button"
                    onClick={() => setSliderPct(12)}
                    className="px-2.5 py-1 border border-[#2F2F38] bg-[#16161B] text-[#CFCBC2] hover:border-[#CBB07A] cursor-pointer whitespace-nowrap"
                  >
                    看融入后
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 7 Columns: Draggable Before / After Comparator or Side-by-Side Full View */}
            <div className="lg:col-span-7 space-y-4">
              {compareViewMode === 'slider' ? (
                <div
                  ref={sliderBoxRef}
                  onPointerDown={(e) => {
                    isDraggingSliderRef.current = true;
                    updateSliderFromClientX(e.clientX);
                  }}
                  className="relative w-full h-[420px] sm:h-[490px] border border-[#34343E] bg-[#09090C] overflow-hidden select-none cursor-ew-resize touch-none isolate"
                >
                  {/* AFTER Layer (Right / Base Layer — isolated z-0 so child z-10 never leaks above BEFORE) */}
                  <div className="absolute inset-0 z-0 isolate flex items-end justify-center overflow-hidden">
                    {!failedImages[activeGroup.id] && (
                      <img
                        src={activeGroup.scenePhotoSrc}
                        alt={activeGroup.environmentName}
                        referrerPolicy="no-referrer"
                        draggable={false}
                        className="absolute inset-0 w-full h-full object-cover opacity-80"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{ backgroundImage: activeGroup.ambientOverlay }}
                    />
                    <div className="relative z-10 w-[235px] sm:w-[275px] pb-3">
                      <EditorialPersonaSvg
                        config={persona}
                        filterCss={activeGroup.figureColorFilter}
                        className="w-full h-auto drop-shadow-[0_16px_32px_rgba(0,0,0,0.85)]"
                        ariaLabel="融入群体后的我"
                      />
                    </div>
                  </div>

                  {/* BEFORE Layer (Left Clipped Layer — z-10 isolate so BASE_PERSONA cleanly sits on top in [0..sliderPct%]) */}
                  <div
                    style={{ clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}
                    className="absolute inset-0 z-10 isolate bg-[#0D0D10] flex items-end justify-center overflow-hidden"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        backgroundImage:
                          'radial-gradient(ellipse 65% 65% at 50% 44%, rgba(203, 176, 122, 0.08), rgba(8, 8, 10, 0.96))',
                      }}
                    />
                    <div className="relative z-10 w-[235px] sm:w-[275px] pb-3">
                      <EditorialPersonaSvg
                        config={BASE_PERSONA}
                        className="w-full h-auto drop-shadow-[0_16px_32px_rgba(0,0,0,0.85)]"
                        ariaLabel="最初的我"
                      />
                    </div>
                  </div>

                  {/* Top Corner Labels */}
                  <div className="absolute top-3 left-3 z-20 px-2.5 py-1 bg-[#0A0A0D]/88 border border-[#34343E] font-mono text-[11px] text-[#D6D2CA] pointer-events-none">
                    BEFORE · 最初的我
                  </div>
                  <div className="absolute top-3 right-3 z-20 px-2.5 py-1 bg-[#0A0A0D]/88 border border-[#CBB07A]/60 font-mono text-[11px] text-[#CBB07A] pointer-events-none">
                    AFTER · {activeGroup.name}
                  </div>

                  {/* Divider Hairline & Interactive Handle */}
                  <div
                    style={{ left: `${sliderPct}%` }}
                    className="absolute top-0 bottom-0 z-30 -translate-x-1/2 pointer-events-none"
                  >
                    <div className="w-px h-full bg-[#CBB07A]" />
                    <button
                      type="button"
                      role="slider"
                      aria-label="左右拖动对比身份改变前后"
                      aria-valuemin={4}
                      aria-valuemax={96}
                      aria-valuenow={Math.round(sliderPct)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowLeft') {
                          e.preventDefault();
                          setSliderPct((v) => Math.max(4, v - 5));
                        } else if (e.key === 'ArrowRight') {
                          e.preventDefault();
                          setSliderPct((v) => Math.min(96, v + 5));
                        }
                      }}
                      className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#121216] border border-[#CBB07A] text-[#CBB07A] flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.85)] cursor-ew-resize"
                    >
                      <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Side-by-Side BEFORE */}
                  <div className="relative h-[400px] sm:h-[460px] border border-[#34343E] bg-[#0D0D10] flex items-end justify-center overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        backgroundImage:
                          'radial-gradient(ellipse 65% 65% at 50% 44%, rgba(203, 176, 122, 0.08), rgba(8, 8, 10, 0.96))',
                      }}
                    />
                    <div className="absolute top-3 left-3 z-20 px-2.5 py-1 bg-[#0A0A0D]/88 border border-[#34343E] font-mono text-[11px] text-[#D6D2CA]">
                      BEFORE · 最初的我
                    </div>
                    <div className="relative z-10 w-[210px] sm:w-[235px] pb-3">
                      <EditorialPersonaSvg
                        config={BASE_PERSONA}
                        className="w-full h-auto drop-shadow-[0_16px_32px_rgba(0,0,0,0.85)]"
                        ariaLabel="最初的我"
                      />
                    </div>
                  </div>

                  {/* Side-by-Side AFTER */}
                  <div className="relative h-[400px] sm:h-[460px] border border-[#6E5F42] bg-[#09090C] flex items-end justify-center overflow-hidden">
                    {!failedImages[activeGroup.id] && (
                      <img
                        src={activeGroup.scenePhotoSrc}
                        alt={activeGroup.environmentName}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover opacity-80"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{ backgroundImage: activeGroup.ambientOverlay }}
                    />
                    <div className="absolute top-3 left-3 z-20 px-2.5 py-1 bg-[#0A0A0D]/88 border border-[#CBB07A]/60 font-mono text-[11px] text-[#CBB07A]">
                      AFTER · {activeGroup.name}
                    </div>
                    <div className="relative z-10 w-[210px] sm:w-[235px] pb-3">
                      <EditorialPersonaSvg
                        config={persona}
                        filterCss={activeGroup.figureColorFilter}
                        className="w-full h-auto drop-shadow-[0_16px_32px_rgba(0,0,0,0.85)]"
                        ariaLabel="融入群体后的我"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Side-by-Side Structured Change Table */}
              <div className="border border-[#2A2A32] bg-[#121216] divide-y divide-[#22222A] text-xs">
                <div className="grid grid-cols-12 px-4 py-2.5 font-mono text-[11px] text-[#8E8B84] bg-[#16161B]">
                  <div className="col-span-3">变化维度</div>
                  <div className="col-span-4">最初的我 (BEFORE)</div>
                  <div className="col-span-5 text-[#CBB07A]">融入群体后 (AFTER)</div>
                </div>
                <div className="grid grid-cols-12 px-4 py-2.5 gap-2">
                  <div className="col-span-3 text-[#98958E]">服装</div>
                  <div className="col-span-4 text-[#B8B4AC]">{baseOutfit.name}</div>
                  <div className="col-span-5 text-[#F2EFE9]">{activeOutfit.name}</div>
                </div>
                <div className="grid grid-cols-12 px-4 py-2.5 gap-2">
                  <div className="col-span-3 text-[#98958E]">发型</div>
                  <div className="col-span-4 text-[#B8B4AC]">{baseHairLabel}</div>
                  <div className="col-span-5 text-[#F2EFE9]">{hairLabel}</div>
                </div>
                <div className="grid grid-cols-12 px-4 py-2.5 gap-2">
                  <div className="col-span-3 text-[#98958E]">配饰</div>
                  <div className="col-span-4 text-[#B8B4AC]">无额外配饰</div>
                  <div className="col-span-5 text-[#F2EFE9]">{accessoriesSummary}</div>
                </div>
                <div className="grid grid-cols-12 px-4 py-2.5 gap-2">
                  <div className="col-span-3 text-[#98958E]">姿态与表情</div>
                  <div className="col-span-4 text-[#B8B4AC]">
                    {basePoseLabel} · {baseExpressionLabel}
                  </div>
                  <div className="col-span-5 text-[#F2EFE9]">
                    {poseLabel} · {expressionLabel}
                  </div>
                </div>
                <div className="grid grid-cols-12 px-4 py-2.5 gap-2">
                  <div className="col-span-3 text-[#98958E]">所处环境</div>
                  <div className="col-span-4 text-[#B8B4AC]">中性暗房摄影棚</div>
                  <div className="col-span-5 text-[#F2EFE9]">{activeGroup.environmentName}</div>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Archival Identity Card */}
            <aside className="lg:col-span-5 border border-[#6E5F42] bg-[#141311] flex flex-col justify-between">
              <div>
                <div className="h-[3px] w-full bg-[#CBB07A]" />
                <div className="p-5 sm:p-6 space-y-5">
                  <div className="flex items-start justify-between gap-3 border-b border-[#2C2820] pb-4">
                    <div className="space-y-1">
                      <div className="font-mono text-[11px] tracking-wider text-[#CBB07A]">
                        IDENTITY ARCHIVE CARD · 04-ID
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#F2EFE9]">
                        {activeGroup.name}
                      </h3>
                      <div className="font-mono text-[11px] text-[#9E9788]">
                        {activeGroup.englishName} · {activeGroup.environmentName}
                      </div>
                    </div>
                  </div>

                  {/* Final Framed Portrait Snapshot inside Card */}
                  <div className="relative h-56 border border-[#322E25] bg-[#0B0B0D] overflow-hidden flex items-end justify-center">
                    {!failedImages[activeGroup.id] && (
                      <img
                        src={activeGroup.scenePhotoSrc}
                        alt={activeGroup.name}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover opacity-70"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{ backgroundImage: activeGroup.ambientOverlay }}
                    />
                    <EditorialPersonaSvg
                      config={persona}
                      filterCss={activeGroup.figureColorFilter}
                      className="relative z-10 h-[92%] w-auto"
                      ariaLabel={`${activeGroup.name}最终档案肖像`}
                    />
                    <div className="absolute bottom-2 right-2.5 z-20 font-mono text-[10px] text-[#E88D48]/85">
                      {activeGroup.filmStamp}
                    </div>
                  </div>

                  {/* Selected Outfit / Hair / Accessories Dossier */}
                  <dl className="divide-y divide-[#28241C] text-xs">
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#9E9788] shrink-0">群体身份</dt>
                      <dd className="text-[#F2EFE9] text-right font-medium">
                        {activeGroup.name}（{activeGroup.code}）
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#9E9788] shrink-0">所选服装</dt>
                      <dd className="text-[#F2EFE9] text-right">{activeOutfit.name}</dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#9E9788] shrink-0">发型与神态</dt>
                      <dd className="text-[#F2EFE9] text-right">
                        {hairLabel} · {poseLabel} · {expressionLabel}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#9E9788] shrink-0">身份配饰</dt>
                      <dd className="text-[#F2EFE9] text-right">{accessoriesSummary}</dd>
                    </div>
                  </dl>

                  {/* Summary Reflection Quote */}
                  <blockquote className="pt-3 border-t border-[#2C2820] text-sm font-serif-sc leading-relaxed text-[#DFC690]">
                    「{activeGroup.reflectionQuote}」
                  </blockquote>
                </div>
              </div>

              <div className="p-5 sm:p-6 pt-0 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleRestartAll}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border border-[#3B362C] bg-[#1B1915] text-[#D6D2CA] hover:border-[#CBB07A] hover:text-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>重新塑造</span>
                </button>

                <button
                  type="button"
                  onClick={handleFinishExperience}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold bg-[#CBB07A] text-[#0C0C0E] hover:bg-[#DFC690] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>完成体验</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 终章：独立的黑色结尾页面 */}
      {/* ===================================================================== */}
      {step === 'ending' && (
        <div className="bg-[#050507] border border-[#2B271F] px-6 py-14 sm:px-12 sm:py-20 text-center flex flex-col items-center justify-center space-y-10 min-h-[520px]">
          <div className="space-y-4">
            <div className="font-mono text-xs tracking-[0.28em] text-[#CBB07A]">
              BECOMING ANOTHER ME
            </div>
            <h2
              className="font-display font-semibold tracking-tight text-[#F2EFE9]"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)' }}
            >
              成为另一个我
            </h2>
            <div className="w-24 h-px bg-[#CBB07A]/60 mx-auto pt-0.5" aria-hidden="true" />
          </div>

          <div className="max-w-[54ch] space-y-6">
            <p className="text-base sm:text-lg leading-[1.9] text-[#D6D2CA] font-serif-sc">
              「当我们改变外在形象，尝试融入不同的群体，我们是在隐藏原本的自己，还是在发现自己尚未展现的另一面？」
            </p>
            <p className="text-lg sm:text-xl leading-[1.85] text-[#CBB07A] font-serif-sc font-medium">
              「你是在成为别人眼中的自己，还是在创造一个新的自己？」
            </p>
          </div>

          <div className="pt-4 border-t border-[#201E19] flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleRestartAll}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium border border-[#343026] bg-[#11100E] text-[#D6D2CA] hover:border-[#CBB07A] hover:text-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>再塑造一个新身份</span>
            </button>

            <button
              type="button"
              onClick={onProceedToPreface}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold bg-[#CBB07A] text-[#0C0C0E] hover:bg-[#DFC690] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{proceedLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

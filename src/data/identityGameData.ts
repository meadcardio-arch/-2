export const IDENTITY_GAME_SESSION_KEY = 'truth_lies_section04_identity_done';

export type GroupId = 'punk' | 'business' | 'art' | 'sports' | 'retro' | 'casual';

export type HairstyleId =
  | 'short-textured'
  | 'slicked-back'
  | 'wavy-bob'
  | 'low-bun'
  | 'spiky-fringe'
  | 'retro-part';

export type PoseId =
  | 'standing'
  | 'hands-in-pockets'
  | 'crossed-arms'
  | 'walking';

export type ExpressionId = 'natural' | 'smile' | 'serious' | 'detached';

export type EyewearId = 'none' | 'metal-glasses' | 'dark-shades' | 'aviator-tint';
export type HeadwearId = 'none' | 'beanie' | 'bucket-hat' | 'cap' | 'beret';
export type EarringId = 'none' | 'silver-hoops' | 'stud-piercing' | 'sculptural-drop';
export type NeckwearId =
  | 'none'
  | 'chain-necklace'
  | 'silk-tie'
  | 'vintage-scarf'
  | 'lanyard-badge';
export type BagId =
  | 'none'
  | 'crossbody-strap'
  | 'leather-briefcase'
  | 'canvas-tote'
  | 'duffel-sling'
  | 'retro-camera-bag';

export interface PersonaConfig {
  groupId: GroupId;
  outfitId: string;
  hairstyleId: HairstyleId;
  poseId: PoseId;
  expressionId: ExpressionId;
  eyewearId: EyewearId;
  headwearId: HeadwearId;
  earringId: EarringId;
  neckwearId: NeckwearId;
  bagId: BagId;
}

export interface OutfitOption {
  id: string;
  name: string;
  detail: string;
  silhouette:
    | 'minimal-tee'
    | 'moto-jacket'
    | 'punk-vest'
    | 'graffiti-coat'
    | 'double-suit'
    | 'trench-coat'
    | 'three-piece'
    | 'chore-jacket'
    | 'studio-apron'
    | 'oversized-knit'
    | 'track-jacket'
    | 'mesh-jersey'
    | 'hoodie-vest'
    | 'camp-shirt'
    | 'corduroy-blazer'
    | 'retro-polo'
    | 'denim-jacket'
    | 'coach-hoodie'
    | 'striped-overshirt';
  primaryColor: string;
  secondaryColor: string;
  innerColor: string;
  trouserColor: string;
  shoeColor: string;
  accentColor: string;
}

export interface CompanionSpec {
  id: string;
  roleLabel: string;
  skinTone: 'fair' | 'warm' | 'olive' | 'deep';
  hairColor: string;
  scale: number;
  offsetXPct: number;
  offsetYPx: number;
  zIndex: number;
  config: PersonaConfig;
}

export interface SocialGroupDefinition {
  id: GroupId;
  code: string;
  name: string;
  englishName: string;
  environmentName: string;
  shortDesc: string;
  visualElements: string[];
  scenePhotoSrc: string;
  filmStamp: string;
  ambientOverlay: string;
  figureColorFilter: string;
  outfits: OutfitOption[];
  recommendedHairstyles: HairstyleId[];
  recommendedPoses: PoseId[];
  recommendedExpressions: ExpressionId[];
  accessoryOptions: {
    eyewear: EyewearId[];
    headwear: HeadwearId[];
    earring: EarringId[];
    neckwear: NeckwearId[];
    bag: BagId[];
  };
  starterPreset: PersonaConfig;
  reflectionQuote: string;
  companions: CompanionSpec[];
}

export const BASE_OUTFIT: OutfitOption = {
  id: 'base-minimal',
  name: '极简棉质圆领T恤与直筒长裤',
  detail: '无风格修饰的基础日常着装',
  silhouette: 'minimal-tee',
  primaryColor: '#A9A49A',
  secondaryColor: '#8B867D',
  innerColor: '#A9A49A',
  trouserColor: '#2B2C32',
  shoeColor: '#DCD7CC',
  accentColor: '#98958E',
};

export const BASE_PERSONA: PersonaConfig = {
  groupId: 'casual',
  outfitId: 'base-minimal',
  hairstyleId: 'short-textured',
  poseId: 'standing',
  expressionId: 'natural',
  eyewearId: 'none',
  headwearId: 'none',
  earringId: 'none',
  neckwearId: 'none',
  bagId: 'none',
};

export const HAIRSTYLE_OPTIONS: { id: HairstyleId; name: string; note: string }[] = [
  { id: 'short-textured', name: '自然短碎发', note: '利落微纹理短发' },
  { id: 'slicked-back', name: '背头偏分', note: '冷峻整洁轮廓' },
  { id: 'wavy-bob', name: '随性齐颌微卷', note: '松弛垂坠线条' },
  { id: 'low-bun', name: '低挽束发', note: '克制干练发髻' },
  { id: 'spiky-fringe', name: '反叛碎刺刘海', note: '锋利张扬层次' },
  { id: 'retro-part', name: '复古中分长发', note: '年代感流畅分线' },
];

export const POSE_OPTIONS: { id: PoseId; name: string; note: string }[] = [
  { id: 'standing', name: '直立凝视', note: '标准肖像站姿' },
  { id: 'hands-in-pockets', name: '双手插兜', note: '松弛带有距离感' },
  { id: 'crossed-arms', name: '交叉双臂', note: '防御或自信姿态' },
  { id: 'walking', name: '自然行走', note: '抓拍瞬间的动态' },
];

export const EXPRESSION_OPTIONS: { id: ExpressionId; name: string; note: string }[] = [
  { id: 'natural', name: '自然', note: '平和不加修饰' },
  { id: 'smile', name: '微笑', note: '友善与融入信号' },
  { id: 'serious', name: '严肃', note: '专注并具权威感' },
  { id: 'detached', name: '冷漠', note: '疏离的旁观神态' },
];

export const EYEWEAR_LABELS: Record<EyewearId, string> = {
  none: '无眼镜',
  'metal-glasses': '细框金属眼镜',
  'dark-shades': '深色方框墨镜',
  'aviator-tint': '浅茶色复古镜片',
};

export const HEADWEAR_LABELS: Record<HeadwearId, string> = {
  none: '不戴帽',
  beanie: '针织冷帽',
  'bucket-hat': '工装渔夫帽',
  cap: '弯檐棒球帽',
  beret: '呢料贝雷帽',
};

export const EARRING_LABELS: Record<EarringId, string> = {
  none: '无耳饰',
  'silver-hoops': '银质圆环耳饰',
  'stud-piercing': '多枚金属耳钉',
  'sculptural-drop': '几何金属吊坠',
};

export const NECKWEAR_LABELS: Record<NeckwearId, string> = {
  none: '无颈饰',
  'chain-necklace': '粗链条金属项链',
  'silk-tie': '真丝领带',
  'vintage-scarf': '丝质复古领巾',
  'lanyard-badge': '工牌/通行挂绳',
};

export const BAG_LABELS: Record<BagId, string> = {
  none: '不背包袋',
  'crossbody-strap': '斜挎机能胸包',
  'leather-briefcase': '硬挺皮质公文包',
  'canvas-tote': '素色帆布托特包',
  'duffel-sling': '运动训练斜挎包',
  'retro-camera-bag': '做旧皮革相机包',
};

export const SOCIAL_GROUPS: SocialGroupDefinition[] = [
  {
    id: 'punk',
    code: 'GRP-01',
    name: '朋克青年',
    englishName: 'PUNK CULTURE',
    environmentName: '城市街头夜间巷道',
    shortDesc: '以皮革、金属与破碎廓形对抗主流规训，在街头边缘建立鲜明的群体边界。',
    visualElements: ['皮革外套、铆钉、金属饰品', '个性发型、鲜明的姿态', '城市街头背景'],
    scenePhotoSrc: '/src/assets/images/scene_punk_street_1797409176398.jpg',
    filmStamp: "'99 10 14",
    ambientOverlay:
      'radial-gradient(ellipse 75% 65% at 50% 45%, rgba(210, 145, 85, 0.14), rgba(10, 10, 14, 0.56))',
    figureColorFilter: 'contrast(1.06) saturate(0.92) sepia(0.08)',
    recommendedHairstyles: ['spiky-fringe', 'short-textured', 'wavy-bob'],
    recommendedPoses: ['hands-in-pockets', 'crossed-arms', 'walking'],
    recommendedExpressions: ['detached', 'serious', 'natural'],
    accessoryOptions: {
      eyewear: ['none', 'dark-shades', 'aviator-tint'],
      headwear: ['none', 'beanie'],
      earring: ['none', 'stud-piercing', 'silver-hoops'],
      neckwear: ['none', 'chain-necklace'],
      bag: ['none', 'crossbody-strap'],
    },
    outfits: [
      {
        id: 'punk-moto',
        name: '铆钉机车皮衣套装',
        detail: '不对称翻领皮夹克 · 银色铆钉与锁链细节',
        silhouette: 'moto-jacket',
        primaryColor: '#19191D',
        secondaryColor: '#2A2A32',
        innerColor: '#2E2B2B',
        trouserColor: '#141418',
        shoeColor: '#111113',
        accentColor: '#C9C6BE',
      },
      {
        id: 'punk-vest',
        name: '做旧马甲与格纹长裤',
        detail: '别针装饰无袖马甲 · 暗红格纹束缚长裤',
        silhouette: 'punk-vest',
        primaryColor: '#222126',
        secondaryColor: '#36343D',
        innerColor: '#18181C',
        trouserColor: '#4A2424',
        shoeColor: '#121214',
        accentColor: '#C87868',
      },
      {
        id: 'punk-graffiti',
        name: '廓形做旧丹宁夹克',
        detail: '宽肩深灰水洗外套 · 做旧乐队内搭与重型靴',
        silhouette: 'graffiti-coat',
        primaryColor: '#2A2C32',
        secondaryColor: '#1A1B1F',
        innerColor: '#EAE4D8',
        trouserColor: '#19191D',
        shoeColor: '#0E0E10',
        accentColor: '#CBB07A',
      },
    ],
    starterPreset: {
      groupId: 'punk',
      outfitId: 'punk-moto',
      hairstyleId: 'spiky-fringe',
      poseId: 'crossed-arms',
      expressionId: 'detached',
      eyewearId: 'dark-shades',
      headwearId: 'none',
      earringId: 'stud-piercing',
      neckwearId: 'chain-necklace',
      bagId: 'crossbody-strap',
    },
    reflectionQuote:
      '当皮革、金属与冷漠神态成为群体的通行证，反叛的外表本身也构成了一套高度一致的着装规范。',
    companions: [
      {
        id: 'punk-c1',
        roleLabel: '地下乐手',
        skinTone: 'fair',
        hairColor: '#17171B',
        scale: 0.96,
        offsetXPct: -32,
        offsetYPx: 8,
        zIndex: 10,
        config: {
          groupId: 'punk',
          outfitId: 'punk-vest',
          hairstyleId: 'spiky-fringe',
          poseId: 'hands-in-pockets',
          expressionId: 'serious',
          eyewearId: 'none',
          headwearId: 'none',
          earringId: 'silver-hoops',
          neckwearId: 'chain-necklace',
          bagId: 'none',
        },
      },
      {
        id: 'punk-c2',
        roleLabel: '街头画手',
        skinTone: 'olive',
        hairColor: '#26201D',
        scale: 0.92,
        offsetXPct: -16,
        offsetYPx: -6,
        zIndex: 8,
        config: {
          groupId: 'punk',
          outfitId: 'punk-graffiti',
          hairstyleId: 'wavy-bob',
          poseId: 'standing',
          expressionId: 'detached',
          eyewearId: 'aviator-tint',
          headwearId: 'beanie',
          earringId: 'stud-piercing',
          neckwearId: 'none',
          bagId: 'crossbody-strap',
        },
      },
      {
        id: 'punk-c3',
        roleLabel: '贝斯手',
        skinTone: 'warm',
        hairColor: '#141418',
        scale: 0.95,
        offsetXPct: 19,
        offsetYPx: 2,
        zIndex: 9,
        config: {
          groupId: 'punk',
          outfitId: 'punk-moto',
          hairstyleId: 'slicked-back',
          poseId: 'crossed-arms',
          expressionId: 'serious',
          eyewearId: 'none',
          headwearId: 'none',
          earringId: 'stud-piercing',
          neckwearId: 'chain-necklace',
          bagId: 'none',
        },
      },
      {
        id: 'punk-c4',
        roleLabel: '独立刊物编辑',
        skinTone: 'fair',
        hairColor: '#2C231F',
        scale: 0.9,
        offsetXPct: 34,
        offsetYPx: 10,
        zIndex: 11,
        config: {
          groupId: 'punk',
          outfitId: 'punk-vest',
          hairstyleId: 'short-textured',
          poseId: 'walking',
          expressionId: 'natural',
          eyewearId: 'dark-shades',
          headwearId: 'none',
          earringId: 'silver-hoops',
          neckwearId: 'none',
          bagId: 'canvas-tote',
        },
      },
    ],
  },
  {
    id: 'business',
    code: 'GRP-02',
    name: '商务精英',
    englishName: 'BUSINESS ELITE',
    environmentName: '现代玻璃幕墙办公大堂',
    shortDesc: '通过精密剪裁的西装、克制神态与规范仪态，将个体情绪转化为可信赖的职业符号。',
    visualElements: ['西装、衬衫、正式配饰', '整洁发型、挺拔姿态', '现代办公空间背景'],
    scenePhotoSrc: '/src/assets/images/scene_business_office_1797409176665.jpg',
    filmStamp: "'00 03 22",
    ambientOverlay:
      'radial-gradient(ellipse 80% 70% at 50% 42%, rgba(132, 163, 196, 0.14), rgba(8, 10, 15, 0.45))',
    figureColorFilter: 'contrast(1.03) saturate(0.95)',
    recommendedHairstyles: ['slicked-back', 'low-bun', 'short-textured'],
    recommendedPoses: ['standing', 'crossed-arms', 'walking'],
    recommendedExpressions: ['serious', 'natural', 'smile'],
    accessoryOptions: {
      eyewear: ['none', 'metal-glasses', 'dark-shades'],
      headwear: ['none'],
      earring: ['none', 'sculptural-drop'],
      neckwear: ['none', 'silk-tie', 'lanyard-badge'],
      bag: ['none', 'leather-briefcase'],
    },
    outfits: [
      {
        id: 'biz-suit',
        name: '深炭灰双排扣西装',
        detail: '结构感羊毛西服 · 挺括白衬衫与牛津皮鞋',
        silhouette: 'double-suit',
        primaryColor: '#23262E',
        secondaryColor: '#323640',
        innerColor: '#EDEAE2',
        trouserColor: '#1E2027',
        shoeColor: '#151210',
        accentColor: '#CBB07A',
      },
      {
        id: 'biz-trench',
        name: '建筑感驼色风衣',
        detail: '沙驼色长款风衣 · 黑色高领针织与垂坠西裤',
        silhouette: 'trench-coat',
        primaryColor: '#8B7355',
        secondaryColor: '#6D583F',
        innerColor: '#18181C',
        trouserColor: '#1B1C20',
        shoeColor: '#181310',
        accentColor: '#D6CEBE',
      },
      {
        id: 'biz-vest',
        name: '石板灰三件套正装',
        detail: '修身马甲叠穿西装外套 · 隐约怀表链与胸袋巾',
        silhouette: 'three-piece',
        primaryColor: '#343741',
        secondaryColor: '#484C59',
        innerColor: '#F1EFE9',
        trouserColor: '#282B33',
        shoeColor: '#1B1512',
        accentColor: '#98A8BD',
      },
    ],
    starterPreset: {
      groupId: 'business',
      outfitId: 'biz-suit',
      hairstyleId: 'slicked-back',
      poseId: 'standing',
      expressionId: 'serious',
      eyewearId: 'metal-glasses',
      headwearId: 'none',
      earringId: 'none',
      neckwearId: 'silk-tie',
      bagId: 'leather-briefcase',
    },
    reflectionQuote:
      '挺括的肩线与克制的微笑掩去了私密情绪，让人在镜头前迅速呈现出符合制度期待的可靠面孔。',
    companions: [
      {
        id: 'biz-c1',
        roleLabel: '投行合伙人',
        skinTone: 'olive',
        hairColor: '#201D1A',
        scale: 0.96,
        offsetXPct: -31,
        offsetYPx: 6,
        zIndex: 10,
        config: {
          groupId: 'business',
          outfitId: 'biz-trench',
          hairstyleId: 'low-bun',
          poseId: 'crossed-arms',
          expressionId: 'serious',
          eyewearId: 'metal-glasses',
          headwearId: 'none',
          earringId: 'sculptural-drop',
          neckwearId: 'none',
          bagId: 'leather-briefcase',
        },
      },
      {
        id: 'biz-c2',
        roleLabel: '战略顾问',
        skinTone: 'warm',
        hairColor: '#18181C',
        scale: 0.92,
        offsetXPct: -15,
        offsetYPx: -5,
        zIndex: 8,
        config: {
          groupId: 'business',
          outfitId: 'biz-vest',
          hairstyleId: 'slicked-back',
          poseId: 'standing',
          expressionId: 'smile',
          eyewearId: 'none',
          headwearId: 'none',
          earringId: 'none',
          neckwearId: 'silk-tie',
          bagId: 'none',
        },
      },
      {
        id: 'biz-c3',
        roleLabel: '法务总监',
        skinTone: 'deep',
        hairColor: '#121215',
        scale: 0.95,
        offsetXPct: 18,
        offsetYPx: 3,
        zIndex: 9,
        config: {
          groupId: 'business',
          outfitId: 'biz-suit',
          hairstyleId: 'short-textured',
          poseId: 'hands-in-pockets',
          expressionId: 'natural',
          eyewearId: 'metal-glasses',
          headwearId: 'none',
          earringId: 'none',
          neckwearId: 'lanyard-badge',
          bagId: 'none',
        },
      },
      {
        id: 'biz-c4',
        roleLabel: '并购分析师',
        skinTone: 'fair',
        hairColor: '#3A2E25',
        scale: 0.91,
        offsetXPct: 33,
        offsetYPx: 9,
        zIndex: 11,
        config: {
          groupId: 'business',
          outfitId: 'biz-trench',
          hairstyleId: 'wavy-bob',
          poseId: 'walking',
          expressionId: 'smile',
          eyewearId: 'none',
          headwearId: 'none',
          earringId: 'sculptural-drop',
          neckwearId: 'lanyard-badge',
          bagId: 'leather-briefcase',
        },
      },
    ],
  },
  {
    id: 'art',
    code: 'GRP-03',
    name: '艺术学生',
    englishName: 'ART STUDENT',
    environmentName: '自然采光当代艺术工作室',
    shortDesc: '宽松轮廓、未加刻意整理的发丝与颜料痕迹，构建出看似松弛自由的创作人设。',
    visualElements: ['宽松服装、帆布包、创意配饰', '自然随性的发型', '艺术工作室背景'],
    scenePhotoSrc: '/src/assets/images/scene_art_studio_1797409175783.jpg',
    filmStamp: "'01 05 18",
    ambientOverlay:
      'radial-gradient(ellipse 80% 70% at 50% 45%, rgba(215, 208, 195, 0.1), rgba(14, 14, 16, 0.42))',
    figureColorFilter: 'contrast(0.98) saturate(0.94) sepia(0.05)',
    recommendedHairstyles: ['wavy-bob', 'low-bun', 'retro-part'],
    recommendedPoses: ['standing', 'hands-in-pockets', 'walking'],
    recommendedExpressions: ['natural', 'detached', 'smile'],
    accessoryOptions: {
      eyewear: ['none', 'metal-glasses', 'aviator-tint'],
      headwear: ['none', 'beret', 'beanie'],
      earring: ['none', 'sculptural-drop', 'silver-hoops'],
      neckwear: ['none', 'vintage-scarf'],
      bag: ['none', 'canvas-tote'],
    },
    outfits: [
      {
        id: 'art-chore',
        name: '颜料斑驳丹宁工装',
        detail: '做旧靛蓝工装夹克 · 隐约油彩印迹与阔腿灯芯绒',
        silhouette: 'chore-jacket',
        primaryColor: '#364454',
        secondaryColor: '#283340',
        innerColor: '#DCD6CA',
        trouserColor: '#3D372F',
        shoeColor: '#2A2622',
        accentColor: '#CBB07A',
      },
      {
        id: 'art-apron',
        name: '宽大亚麻衬衫与画室围裙',
        detail: '米白亚麻廓形衬衣 · 深炭帆布口袋工装围裙',
        silhouette: 'studio-apron',
        primaryColor: '#232327',
        secondaryColor: '#333339',
        innerColor: '#E8E3D9',
        trouserColor: '#27262A',
        shoeColor: '#3A3229',
        accentColor: '#C87868',
      },
      {
        id: 'art-knit',
        name: '落肩粗针毛衣与工装长裤',
        detail: '松垮燕麦灰针织衫 · 层次叠搭领口与帆布鞋',
        silhouette: 'oversized-knit',
        primaryColor: '#6E6A61',
        secondaryColor: '#545049',
        innerColor: '#F0ECE3',
        trouserColor: '#23252A',
        shoeColor: '#DDD7CC',
        accentColor: '#84A3C4',
      },
    ],
    starterPreset: {
      groupId: 'art',
      outfitId: 'art-chore',
      hairstyleId: 'wavy-bob',
      poseId: 'hands-in-pockets',
      expressionId: 'natural',
      eyewearId: 'metal-glasses',
      headwearId: 'beret',
      earringId: 'sculptural-drop',
      neckwearId: 'vintage-scarf',
      bagId: 'canvas-tote',
    },
    reflectionQuote:
      '“不经意的随性”同样是一套精密编码的审美语言——帆布包与宽松剪裁无声宣告了创作者的归属。',
    companions: [
      {
        id: 'art-c1',
        roleLabel: '雕塑系同学',
        skinTone: 'warm',
        hairColor: '#221C18',
        scale: 0.95,
        offsetXPct: -32,
        offsetYPx: 8,
        zIndex: 10,
        config: {
          groupId: 'art',
          outfitId: 'art-apron',
          hairstyleId: 'low-bun',
          poseId: 'crossed-arms',
          expressionId: 'serious',
          eyewearId: 'metal-glasses',
          headwearId: 'none',
          earringId: 'sculptural-drop',
          neckwearId: 'none',
          bagId: 'none',
        },
      },
      {
        id: 'art-c2',
        roleLabel: '版画系访问生',
        skinTone: 'fair',
        hairColor: '#362A22',
        scale: 0.91,
        offsetXPct: -15,
        offsetYPx: -6,
        zIndex: 8,
        config: {
          groupId: 'art',
          outfitId: 'art-knit',
          hairstyleId: 'retro-part',
          poseId: 'standing',
          expressionId: 'smile',
          eyewearId: 'none',
          headwearId: 'beanie',
          earringId: 'silver-hoops',
          neckwearId: 'vintage-scarf',
          bagId: 'canvas-tote',
        },
      },
      {
        id: 'art-c3',
        roleLabel: '影像实验者',
        skinTone: 'olive',
        hairColor: '#161619',
        scale: 0.94,
        offsetXPct: 19,
        offsetYPx: 2,
        zIndex: 9,
        config: {
          groupId: 'art',
          outfitId: 'art-chore',
          hairstyleId: 'short-textured',
          poseId: 'hands-in-pockets',
          expressionId: 'detached',
          eyewearId: 'aviator-tint',
          headwearId: 'none',
          earringId: 'none',
          neckwearId: 'none',
          bagId: 'retro-camera-bag',
        },
      },
      {
        id: 'art-c4',
        roleLabel: '策展研究助理',
        skinTone: 'deep',
        hairColor: '#111114',
        scale: 0.9,
        offsetXPct: 33,
        offsetYPx: 10,
        zIndex: 11,
        config: {
          groupId: 'art',
          outfitId: 'art-knit',
          hairstyleId: 'wavy-bob',
          poseId: 'walking',
          expressionId: 'natural',
          eyewearId: 'metal-glasses',
          headwearId: 'beret',
          earringId: 'sculptural-drop',
          neckwearId: 'none',
          bagId: 'canvas-tote',
        },
      },
    ],
  },
  {
    id: 'sports',
    code: 'GRP-04',
    name: '运动爱好者',
    englishName: 'SPORTS COMMUNITY',
    environmentName: '暮色户外社区运动场',
    shortDesc: '线条感机能装备与舒展活跃的身体姿态，让团队默契在视觉层面提前成立。',
    visualElements: ['运动服、运动鞋、运动配件', '活跃的身体姿态', '运动场地背景'],
    scenePhotoSrc: '/src/assets/images/scene_sports_court_1797409176150.jpg',
    filmStamp: "'02 07 09",
    ambientOverlay:
      'radial-gradient(ellipse 75% 65% at 50% 42%, rgba(126, 169, 156, 0.14), rgba(10, 12, 18, 0.5))',
    figureColorFilter: 'contrast(1.05) saturate(1.0)',
    recommendedHairstyles: ['short-textured', 'low-bun', 'spiky-fringe'],
    recommendedPoses: ['walking', 'standing', 'hands-in-pockets'],
    recommendedExpressions: ['smile', 'natural', 'serious'],
    accessoryOptions: {
      eyewear: ['none', 'dark-shades'],
      headwear: ['none', 'cap', 'beanie'],
      earring: ['none', 'stud-piercing'],
      neckwear: ['none', 'lanyard-badge'],
      bag: ['none', 'duffel-sling', 'crossbody-strap'],
    },
    outfits: [
      {
        id: 'sport-track',
        name: '复古拼色运动夹克',
        detail: '侧边条纹运动夹克 · 压缩立领与轻量跑鞋',
        silhouette: 'track-jacket',
        primaryColor: '#253B38',
        secondaryColor: '#D6D1C6',
        innerColor: '#191B1F',
        trouserColor: '#1D2126',
        shoeColor: '#EAE6DD',
        accentColor: '#7EA99C',
      },
      {
        id: 'sport-jersey',
        name: '网眼球衣与防风外套',
        detail: '透气网眼背心叠穿 · 宽松运动短裤与长筒袜',
        silhouette: 'mesh-jersey',
        primaryColor: '#283345',
        secondaryColor: '#C87868',
        innerColor: '#1D1E22',
        trouserColor: '#232832',
        shoeColor: '#F0EDE6',
        accentColor: '#CBB07A',
      },
      {
        id: 'sport-hoodie',
        name: '训练连帽卫衣与机能马甲',
        detail: '防风轻量马甲 · 束脚运动长裤与缓震球鞋',
        silhouette: 'hoodie-vest',
        primaryColor: '#292D34',
        secondaryColor: '#484D56',
        innerColor: '#565B64',
        trouserColor: '#1E2024',
        shoeColor: '#D6D3CB',
        accentColor: '#84A3C4',
      },
    ],
    starterPreset: {
      groupId: 'sports',
      outfitId: 'sport-track',
      hairstyleId: 'short-textured',
      poseId: 'walking',
      expressionId: 'smile',
      eyewearId: 'none',
      headwearId: 'cap',
      earringId: 'none',
      neckwearId: 'none',
      bagId: 'duffel-sling',
    },
    reflectionQuote:
      '当相同的条纹夹克与舒展步伐并肩出现，个体的日常节奏立刻汇入了共同体的活力韵律。',
    companions: [
      {
        id: 'sport-c1',
        roleLabel: '夜跑社成员',
        skinTone: 'deep',
        hairColor: '#121215',
        scale: 0.96,
        offsetXPct: -32,
        offsetYPx: 7,
        zIndex: 10,
        config: {
          groupId: 'sports',
          outfitId: 'sport-jersey',
          hairstyleId: 'short-textured',
          poseId: 'crossed-arms',
          expressionId: 'smile',
          eyewearId: 'none',
          headwearId: 'none',
          earringId: 'none',
          neckwearId: 'none',
          bagId: 'none',
        },
      },
      {
        id: 'sport-c2',
        roleLabel: '街头篮球队友',
        skinTone: 'warm',
        hairColor: '#1D1A18',
        scale: 0.92,
        offsetXPct: -15,
        offsetYPx: -6,
        zIndex: 8,
        config: {
          groupId: 'sports',
          outfitId: 'sport-hoodie',
          hairstyleId: 'low-bun',
          poseId: 'standing',
          expressionId: 'natural',
          eyewearId: 'dark-shades',
          headwearId: 'cap',
          earringId: 'stud-piercing',
          neckwearId: 'none',
          bagId: 'duffel-sling',
        },
      },
      {
        id: 'sport-c3',
        roleLabel: '体能训练师',
        skinTone: 'fair',
        hairColor: '#2B231D',
        scale: 0.95,
        offsetXPct: 19,
        offsetYPx: 3,
        zIndex: 9,
        config: {
          groupId: 'sports',
          outfitId: 'sport-track',
          hairstyleId: 'spiky-fringe',
          poseId: 'hands-in-pockets',
          expressionId: 'serious',
          eyewearId: 'none',
          headwearId: 'beanie',
          earringId: 'none',
          neckwearId: 'lanyard-badge',
          bagId: 'crossbody-strap',
        },
      },
      {
        id: 'sport-c4',
        roleLabel: '滑动俱乐部成员',
        skinTone: 'olive',
        hairColor: '#18181B',
        scale: 0.9,
        offsetXPct: 34,
        offsetYPx: 9,
        zIndex: 11,
        config: {
          groupId: 'sports',
          outfitId: 'sport-jersey',
          hairstyleId: 'wavy-bob',
          poseId: 'walking',
          expressionId: 'smile',
          eyewearId: 'none',
          headwearId: 'none',
          earringId: 'none',
          neckwearId: 'none',
          bagId: 'duffel-sling',
        },
      },
    ],
  },
  {
    id: 'retro',
    code: 'GRP-05',
    name: '复古文化爱好者',
    englishName: 'RETRO CULTURE',
    environmentName: '七十年代木质黑胶沙龙',
    shortDesc: '借由复古廓形、温暖胶片色调与年代感发型，重演一段并非亲历却令人怀念的时代风貌。',
    visualElements: ['复古衬衫、宽腿裤、复古配饰', '具有年代感的发型', '复古室内背景'],
    scenePhotoSrc: '/src/assets/images/scene_retro_lounge_1797409177546.jpg',
    filmStamp: "'98 11 04",
    ambientOverlay:
      'radial-gradient(ellipse 75% 65% at 50% 45%, rgba(203, 176, 122, 0.16), rgba(14, 10, 8, 0.52))',
    figureColorFilter: 'contrast(1.04) sepia(0.18) saturate(0.92)',
    recommendedHairstyles: ['retro-part', 'wavy-bob', 'slicked-back'],
    recommendedPoses: ['hands-in-pockets', 'standing', 'walking'],
    recommendedExpressions: ['natural', 'detached', 'smile'],
    accessoryOptions: {
      eyewear: ['none', 'aviator-tint', 'metal-glasses'],
      headwear: ['none', 'beret', 'bucket-hat'],
      earring: ['none', 'silver-hoops', 'sculptural-drop'],
      neckwear: ['none', 'vintage-scarf'],
      bag: ['none', 'retro-camera-bag'],
    },
    outfits: [
      {
        id: 'retro-camp',
        name: '古巴领印花复古衬衫',
        detail: '宽松开领斜纹衬衫 · 高腰百褶阔腿长裤',
        silhouette: 'camp-shirt',
        primaryColor: '#7A5438',
        secondaryColor: '#CBB07A',
        innerColor: '#EAE1CE',
        trouserColor: '#2B241E',
        shoeColor: '#3B281E',
        accentColor: '#CBB07A',
      },
      {
        id: 'retro-corduroy',
        name: '灯芯绒夹克与高腰喇叭裤',
        detail: '赤陶棕灯芯绒外套 · 菱格针织背心与皮革德比鞋',
        silhouette: 'corduroy-blazer',
        primaryColor: '#6D3E32',
        secondaryColor: '#4A2B23',
        innerColor: '#D6C7A9',
        trouserColor: '#25262E',
        shoeColor: '#261913',
        accentColor: '#C87868',
      },
      {
        id: 'retro-polo',
        name: '70年代几何针织与格纹裤',
        detail: '复古纹理针织Polo · 高腰焦糖格纹长裤',
        silhouette: 'retro-polo',
        primaryColor: '#4B5240',
        secondaryColor: '#CBB07A',
        innerColor: '#E8DFCC',
        trouserColor: '#403329',
        shoeColor: '#291D16',
        accentColor: '#D8C194',
      },
    ],
    starterPreset: {
      groupId: 'retro',
      outfitId: 'retro-corduroy',
      hairstyleId: 'retro-part',
      poseId: 'hands-in-pockets',
      expressionId: 'natural',
      eyewearId: 'aviator-tint',
      headwearId: 'none',
      earringId: 'silver-hoops',
      neckwearId: 'vintage-scarf',
      bagId: 'retro-camera-bag',
    },
    reflectionQuote:
      '暖黄钨丝灯光与古巴领衬衫共同制造出一种可触碰的怀旧质感，使“过去”成为可以被穿戴的身份剧本。',
    companions: [
      {
        id: 'retro-c1',
        roleLabel: '黑胶唱片收藏者',
        skinTone: 'warm',
        hairColor: '#281E17',
        scale: 0.96,
        offsetXPct: -31,
        offsetYPx: 7,
        zIndex: 10,
        config: {
          groupId: 'retro',
          outfitId: 'retro-camp',
          hairstyleId: 'retro-part',
          poseId: 'standing',
          expressionId: 'smile',
          eyewearId: 'aviator-tint',
          headwearId: 'none',
          earringId: 'none',
          neckwearId: 'vintage-scarf',
          bagId: 'none',
        },
      },
      {
        id: 'retro-c2',
        roleLabel: '胶片摄影迷',
        skinTone: 'fair',
        hairColor: '#3B2C20',
        scale: 0.92,
        offsetXPct: -15,
        offsetYPx: -6,
        zIndex: 8,
        config: {
          groupId: 'retro',
          outfitId: 'retro-polo',
          hairstyleId: 'wavy-bob',
          poseId: 'crossed-arms',
          expressionId: 'detached',
          eyewearId: 'metal-glasses',
          headwearId: 'beret',
          earringId: 'silver-hoops',
          neckwearId: 'none',
          bagId: 'retro-camera-bag',
        },
      },
      {
        id: 'retro-c3',
        roleLabel: '摇摆舞爱好者',
        skinTone: 'olive',
        hairColor: '#191512',
        scale: 0.95,
        offsetXPct: 19,
        offsetYPx: 2,
        zIndex: 9,
        config: {
          groupId: 'retro',
          outfitId: 'retro-corduroy',
          hairstyleId: 'slicked-back',
          poseId: 'walking',
          expressionId: 'smile',
          eyewearId: 'none',
          headwearId: 'none',
          earringId: 'none',
          neckwearId: 'vintage-scarf',
          bagId: 'none',
        },
      },
      {
        id: 'retro-c4',
        roleLabel: '旧书店店主',
        skinTone: 'deep',
        hairColor: '#141210',
        scale: 0.9,
        offsetXPct: 33,
        offsetYPx: 10,
        zIndex: 11,
        config: {
          groupId: 'retro',
          outfitId: 'retro-camp',
          hairstyleId: 'low-bun',
          poseId: 'hands-in-pockets',
          expressionId: 'natural',
          eyewearId: 'aviator-tint',
          headwearId: 'bucket-hat',
          earringId: 'sculptural-drop',
          neckwearId: 'none',
          bagId: 'canvas-tote',
        },
      },
    ],
  },
  {
    id: 'casual',
    code: 'GRP-06',
    name: '都市休闲青年',
    englishName: 'URBAN CASUAL',
    environmentName: '午后城市街角咖啡店前',
    shortDesc: '看似最接近“毫无表演”的日常便装与街角松弛感，实则同样遵循当代都市青年的隐性审美秩序。',
    visualElements: ['日常休闲服装、帽子、背包', '自然轻松的姿态', '城市街道背景'],
    scenePhotoSrc: '/src/assets/images/scene_urban_casual_1797409178112.jpg',
    filmStamp: "'03 09 17",
    ambientOverlay:
      'radial-gradient(ellipse 75% 65% at 50% 45%, rgba(220, 195, 160, 0.12), rgba(14, 14, 16, 0.44))',
    figureColorFilter: 'contrast(1.01) saturate(0.97)',
    recommendedHairstyles: ['short-textured', 'wavy-bob', 'low-bun'],
    recommendedPoses: ['walking', 'hands-in-pockets', 'standing'],
    recommendedExpressions: ['natural', 'smile', 'detached'],
    accessoryOptions: {
      eyewear: ['none', 'metal-glasses', 'dark-shades'],
      headwear: ['none', 'cap', 'bucket-hat'],
      earring: ['none', 'silver-hoops'],
      neckwear: ['none', 'chain-necklace'],
      bag: ['none', 'crossbody-strap', 'canvas-tote'],
    },
    outfits: [
      {
        id: 'casual-denim',
        name: '水洗丹宁夹克与直筒裤',
        detail: '水洗牛仔夹克 · 干净白T恤与卡其直筒裤',
        silhouette: 'denim-jacket',
        primaryColor: '#3B4D63',
        secondaryColor: '#2B3A4B',
        innerColor: '#EFECE5',
        trouserColor: '#4D473D',
        shoeColor: '#E5E1D8',
        accentColor: '#84A3C4',
      },
      {
        id: 'casual-coach',
        name: '连帽卫衣与橄榄绿教练夹克',
        detail: '叠穿连帽卫衣 · 宽松城市通勤风衣外套',
        silhouette: 'coach-hoodie',
        primaryColor: '#484E43',
        secondaryColor: '#353A31',
        innerColor: '#8C8982',
        trouserColor: '#222428',
        shoeColor: '#DCD8CE',
        accentColor: '#CBB07A',
      },
      {
        id: 'casual-overshirt',
        name: '重磅条纹长袖与帆布工装裤',
        detail: '松弛衬衫外套 · 多袋直筒休闲长裤与板鞋',
        silhouette: 'striped-overshirt',
        primaryColor: '#5B5954',
        secondaryColor: '#3F3D39',
        innerColor: '#E6E2D8',
        trouserColor: '#2A2C30',
        shoeColor: '#212022',
        accentColor: '#B8B2A6',
      },
    ],
    starterPreset: {
      groupId: 'casual',
      outfitId: 'casual-denim',
      hairstyleId: 'short-textured',
      poseId: 'walking',
      expressionId: 'smile',
      eyewearId: 'none',
      headwearId: 'cap',
      earringId: 'none',
      neckwearId: 'none',
      bagId: 'crossbody-strap',
    },
    reflectionQuote:
      '最日常的装束往往最容易被误认为“本来的样子”；事实上，“自然”本身也是城市生活习得的一种尺度。',
    companions: [
      {
        id: 'casual-c1',
        roleLabel: '咖啡店常客',
        skinTone: 'fair',
        hairColor: '#2A231E',
        scale: 0.96,
        offsetXPct: -31,
        offsetYPx: 7,
        zIndex: 10,
        config: {
          groupId: 'casual',
          outfitId: 'casual-coach',
          hairstyleId: 'wavy-bob',
          poseId: 'hands-in-pockets',
          expressionId: 'smile',
          eyewearId: 'metal-glasses',
          headwearId: 'none',
          earringId: 'silver-hoops',
          neckwearId: 'none',
          bagId: 'canvas-tote',
        },
      },
      {
        id: 'casual-c2',
        roleLabel: '城市设计师',
        skinTone: 'warm',
        hairColor: '#19191D',
        scale: 0.91,
        offsetXPct: -15,
        offsetYPx: -6,
        zIndex: 8,
        config: {
          groupId: 'casual',
          outfitId: 'casual-overshirt',
          hairstyleId: 'low-bun',
          poseId: 'standing',
          expressionId: 'natural',
          eyewearId: 'dark-shades',
          headwearId: 'bucket-hat',
          earringId: 'none',
          neckwearId: 'none',
          bagId: 'crossbody-strap',
        },
      },
      {
        id: 'casual-c3',
        roleLabel: '自由撰稿人',
        skinTone: 'olive',
        hairColor: '#231D19',
        scale: 0.95,
        offsetXPct: 19,
        offsetYPx: 3,
        zIndex: 9,
        config: {
          groupId: 'casual',
          outfitId: 'casual-denim',
          hairstyleId: 'short-textured',
          poseId: 'crossed-arms',
          expressionId: 'natural',
          eyewearId: 'none',
          headwearId: 'cap',
          earringId: 'none',
          neckwearId: 'chain-necklace',
          bagId: 'none',
        },
      },
      {
        id: 'casual-c4',
        roleLabel: '书店店员',
        skinTone: 'deep',
        hairColor: '#121215',
        scale: 0.9,
        offsetXPct: 33,
        offsetYPx: 10,
        zIndex: 11,
        config: {
          groupId: 'casual',
          outfitId: 'casual-coach',
          hairstyleId: 'retro-part',
          poseId: 'walking',
          expressionId: 'smile',
          eyewearId: 'metal-glasses',
          headwearId: 'none',
          earringId: 'silver-hoops',
          neckwearId: 'none',
          bagId: 'canvas-tote',
        },
      },
    ],
  },
];

export function getGroupById(groupId: GroupId): SocialGroupDefinition {
  return SOCIAL_GROUPS.find((g) => g.id === groupId) || SOCIAL_GROUPS[0];
}

export function getOutfitById(outfitId: string): OutfitOption {
  if (outfitId === BASE_OUTFIT.id) return BASE_OUTFIT;
  for (const g of SOCIAL_GROUPS) {
    const found = g.outfits.find((o) => o.id === outfitId);
    if (found) return found;
  }
  return BASE_OUTFIT;
}

export function formatAccessoriesSummary(config: PersonaConfig): string {
  const parts: string[] = [];
  if (config.eyewearId !== 'none') parts.push(EYEWEAR_LABELS[config.eyewearId]);
  if (config.headwearId !== 'none') parts.push(HEADWEAR_LABELS[config.headwearId]);
  if (config.earringId !== 'none') parts.push(EARRING_LABELS[config.earringId]);
  if (config.neckwearId !== 'none') parts.push(NECKWEAR_LABELS[config.neckwearId]);
  if (config.bagId !== 'none') parts.push(BAG_LABELS[config.bagId]);
  return parts.length > 0 ? parts.join(' · ') : '无额外配饰';
}

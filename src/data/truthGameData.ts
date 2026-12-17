export type TruthChoice = 'real' | 'ai';

export interface TruthChallengePhoto {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  src: string;
  isReal: boolean;
  surfaceCue: string;
  forensicNote: string;
}

export const TRUTH_GAME_SESSION_KEY = 'truth_lies_section01_game_done';

export const TRUTH_CHALLENGE_PHOTOS: TruthChallengePhoto[] = [
  {
    id: 'photo-01-mcdonalds',
    index: '01',
    title: '2008 麦当劳聚会',
    subtitle: '日期水印 2008/03/30 · 闪光灯合照',
    src: '/assets/aistudio/3d823d7f069ff4ef36c92bc84f368d54_b9389540.jpg',
    isReal: false,
    surfaceCue: '2000 年代卡片机直打闪光灯、橙色日期戳与「抹茶新地」海报极易唤起真实童年记忆。',
    forensicNote:
      '放大观察可见：海报左侧小字与纸杯上的标志文字均呈现模糊扭曲的伪汉字；中排女孩身旁手势衔接与桌面包装纸细节存在典型的扩散模型融合瑕疵。',
  },
  {
    id: 'photo-02-family-dinner',
    index: '02',
    title: '年夜饭圆桌合照',
    subtitle: '家庭室内闪光灯 · 圆桌聚餐',
    src: '/assets/aistudio/67535cab2b2eb494a1fada3b5950f38b_82a42c1e.jpg',
    isReal: false,
    surfaceCue: '白墙「福」字挂轴、木质转盘圆桌与自然坐姿，几乎与千禧年家庭相册扫图无异。',
    forensicNote:
      '画面右下边缘伸出的手部与碗筷空间透视异常；桌面杯盏边缘、筷子走向及多盘菜肴的纹理呈糊状黏连，人物面部肤质与布光高度同质化。',
  },
  {
    id: 'photo-03-malatang',
    index: '03',
    title: '外卖麻辣烫特写',
    subtitle: '俯拍塑料圆碗 · 红油汤底',
    src: '/assets/aistudio/44da66c888730a4302edb705460f0e1b_85f7a55e.jpg',
    isReal: false,
    surfaceCue: '塑料包装袋反光、莲藕、蟹柳、金针菇与木耳质感高度写实，极似手机随手拍外卖。',
    forensicNote:
      '微距审视可见食材交界处存在局部“材质粘连”：蟹柳与豆皮边缘结构模糊过渡，金针菇根茎生长逻辑混乱，莲藕孔洞内的汤汁反射违背真实光学规律。',
  },
  {
    id: 'photo-04-gaokao-math',
    index: '04',
    title: '2024 高考数学全国 I 卷',
    subtitle: '纸质试卷实拍 · 绝密★启用前',
    src: '/assets/aistudio/ccfd85489224ea89010a303a984d4bce_62a59af3.jpg',
    isReal: false,
    surfaceCue: '纸张自然起伏、字体排版与“绝密★启用前”抬头极具考场真题的权威视觉感。',
    forensicNote:
      '细读题干立刻暴露逻辑与事实幻觉：第 3 题向量运算漏掉了运算符（“则 a   b=”）；第 4 题错把 2024 年 2 月 7 日建成的「秦岭站」写作「昆仑站」；第 5 题绝对值符号与不等号出现乱码。',
  },
  {
    id: 'photo-05-wet-market',
    index: '05',
    title: '菜市场摊主称菜',
    subtitle: '街头纪实色调 · 电子秤与青菜',
    src: '/assets/aistudio/17dee1e1ccd8b0449e1cb6700a118c8c_37e7fc58.jpg',
    isReal: false,
    surfaceCue: '潮湿地面反光、浅景深镜头感与红白格纹围裙，自带强烈的人文纪实摄影说服力。',
    forensicNote:
      '尽管电子秤数字“0480 / 200 / 960”看似合乎乘积逻辑，但摊主双手指节与塑料袋提手受力形态异常，左上角「蔬菜区」牌匾下方的细小文字亦已坍缩为无意义笔画。',
  },
  {
    id: 'photo-06-wechat-phone',
    index: '06',
    title: '手机微信对话屏拍',
    subtitle: '屏拍反光划痕 · 微信工作聊天',
    src: '/assets/aistudio/60d7cbc887a4a9e21beefdb960333140_27ba1d6f.jpg',
    isReal: false,
    surfaceCue: '手机钢化膜上的划痕、环境反光、灵动岛与规范中文气泡让人本能相信是真实屏拍。',
    forensicNote:
      '审视细节可见：右侧同一发送者的三个头像在构图与书架背景细节上互不一致，顶部 5G 信号格与电池图标边缘变形，且缺少真实相机翻拍 OLED 屏幕常见的像素摩尔纹。',
  },
];

export function getVerdictSummary(correctCount: number, total: number) {
  if (correctCount === total) {
    return {
      headline: '敏锐的审视者：你识破了全部 6 场视觉幻觉',
      body: '面对极具日常亲切感的中文生活场景，你没有被“熟悉感”轻易说服。但在信息高速流动的真实媒介环境里，我们往往只有一两秒钟做出判断。',
    };
  }
  if (correctCount >= 3) {
    return {
      headline: `半信半疑的直觉：你识破了 ${correctCount} 张，但仍被 ${total - correctCount} 张说服`,
      body: '当 AI 借用闪光灯旧照、外卖随手拍、考卷排版与微信屏拍等最熟悉的日常形式出现时，我们的经验直觉本身就成了最容易被利用的入口。',
    };
  }
  return {
    headline: `眼见未必为实：有 ${total - correctCount} 张 AI 生成影像成功骗过了你的眼睛`,
    body: '不必惊讶——这些影像刻意复刻了我们最信赖的“生活证据”样式（旧相册、试卷、聊天记录）。正是这种日常真实感，让当代虚假图像拥有了前所未有的说服力。',
  };
}

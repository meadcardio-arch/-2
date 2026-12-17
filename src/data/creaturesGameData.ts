export type CreatureChoice = 'real' | 'ai';

export interface CreatureSpecimen {
  id: string;
  index: string;
  name: string;
  latinName: string;
  photoSrc: string;
  description: string;
  isReal: boolean;
  sourceAttribution: string;
  habitatAndTaxonomy: string;
  realityNote: string;
  portrait?: boolean;
}

export const CREATURES_GAME_SESSION_KEY = 'truth_lies_section03_creatures_done';

export const CREATURE_SPECIMENS: CreatureSpecimen[] = [
  {
    id: 'creature-01-atretochoana',
    index: '01',
    name: '艾氏盲蛇螈',
    latinName: 'Atretochoana eiselti',
    photoSrc: '/assets/exhibition/creatures/creature_01.jpg',
    description:
      '身体细长，没有四肢，外形像蛇或蚯蚓。眼睛退化，大部分时间生活在潮湿的地下，以小型无脊椎动物为食。',
    isReal: true,
    sourceAttribution: 'tudosobreanimais.com',
    habitatAndTaxonomy: '两栖纲 · 蚓螈目 · 南美亚马逊河流域',
    realityNote:
      '现存体型最大的无肺四足动物，并非蚯蚓或蛇类，而是真正的两栖动物，完全依靠湿润皮肤与口腔黏膜呼吸。',
  },
  {
    id: 'creature-02-bocydium',
    index: '02',
    name: '巴西角蝉',
    latinName: 'Bocydium globulare',
    photoSrc: '/assets/exhibition/creatures/creature_02.jpg',
    description:
      '头部上方长着奇特的球状角突，像一组微型天线。它依靠刺吸式口器吸食植物汁液。',
    isReal: true,
    sourceAttribution: 'National Geographic',
    habitatAndTaxonomy: '昆虫纲 · 半翅目 · 角蝉科 · 南美热带雨林',
    realityNote:
      '前胸背板演化出带有细毛的四颗球状几丁质突起，既像真菌孢子又像微型天线，是自然界最著名的昆虫拟态结构之一。',
  },
  {
    id: 'creature-03-magnapinna',
    index: '03',
    name: '大鳍鱿',
    latinName: 'Magnapinna sp.',
    photoSrc: '/assets/exhibition/creatures/creature_03.jpg',
    description:
      '拥有巨大的鳍和极其细长的腕足，腕部常呈直角弯曲，像深海中悬挂的长线。',
    isReal: true,
    sourceAttribution: 'noticiabrasil.net',
    habitatAndTaxonomy: '头足纲 · 枪形目 · 深海 1000–4700 米',
    realityNote:
      '全球深海科考潜水器与海底钻井遥控器仅记录到十余次清晰影像，因腕足细长且呈 90 度折角悬垂，常被误传为深海科幻生物。',
  },
  {
    id: 'creature-04-glaucus',
    index: '04',
    name: '大西洋海神海蛞蝓',
    latinName: 'Glaucus atlanticus',
    photoSrc: '/assets/exhibition/creatures/creature_04.jpg',
    description:
      '身体呈蓝银色，长有羽毛般的附肢。它能储存猎物的刺细胞，将水母的毒刺变成自己的防御武器。',
    isReal: true,
    sourceAttribution: '海洋生态实拍档案',
    habitatAndTaxonomy: '腹足纲 · 裸鳃目 · 热带与温带远洋表层',
    realityNote:
      '俗称“蓝龙”，靠吞入气泡倒悬漂浮于海面，专门捕食剧毒僧帽水母，并将未激发的刺细胞完整搬运到自己羽状指突末端防御天敌。',
  },
  {
    id: 'creature-05-basket-star',
    index: '05',
    name: '篮蛇尾',
    latinName: 'Gorgonocephalus sp.',
    photoSrc: '/assets/exhibition/creatures/creature_05.jpg',
    description:
      '拥有不断分叉的树枝状腕足，展开时像一张复杂的网，利用这些腕足捕捉海水中的浮游生物。',
    isReal: true,
    sourceAttribution: 'Wired',
    habitatAndTaxonomy: '棘皮动物门 · 蛇尾纲 · 蔓蛇尾目',
    realityNote:
      '并非植物或珊瑚，而是会缓慢爬行的海星近亲；五条主腕足反复二分叉，可伸展成直径超过半米的活体捕食渔网。',
  },
  {
    id: 'creature-06-ghost-pipefish',
    index: '06',
    name: '丑角鬼管鱼',
    latinName: 'Solenostomus paradoxus',
    photoSrc: '/assets/exhibition/creatures/creature_06.jpg',
    description:
      '身体布满鲜艳斑纹和不规则突起，外形像漂浮的珊瑚碎片，能够巧妙地伪装在海洋环境中。',
    isReal: true,
    sourceAttribution: '海洋生物摄影档案',
    habitatAndTaxonomy: '辐鳍鱼纲 · 剃刀鱼科 · 印度-太平洋珊瑚礁',
    realityNote:
      '体表皮瓣与海百合、柳珊瑚几乎融为一体；与海马相反，由雌鱼用特化的腹鳍育儿袋抱卵孵化。',
  },
  {
    id: 'creature-07-fried-egg-jelly',
    index: '07',
    name: '荷包蛋水母',
    latinName: 'Cotylorhiza tuberculata',
    photoSrc: '/assets/exhibition/creatures/creature_07.jpg',
    description:
      '伞状身体中央呈黄色隆起，周围呈浅白色，远看就像一颗漂浮在海中的荷包蛋。',
    isReal: true,
    sourceAttribution: 'plingfactory',
    habitatAndTaxonomy: '钵水母纲 · 根口水母目 · 地中海与爱琴海',
    realityNote:
      '夏季地中海常见的真实大型水母，中央金黄隆起由体内共生虫黄藻着色而成，对人类几乎无毒，常有小鱼躲在伞盖下避险。',
  },
  {
    id: 'creature-08-panda-ant',
    index: '08',
    name: '熊猫蚁',
    latinName: 'Euspinolia militaris',
    photoSrc: '/assets/exhibition/creatures/creature_08.jpg',
    description:
      '身披黑白相间的绒毛，看起来像一只迷你熊猫。它其实不是蚂蚁，而是一种雌性无翅的蜂。',
    isReal: true,
    sourceAttribution: 'National Geographic',
    habitatAndTaxonomy: '昆虫纲 · 膜翅目 · 蚁蜂科 · 智利干燥林区',
    realityNote:
      '最早发现于智利科金博地区，虽然外观毛茸茸像迷你大熊猫，但属于雌性无翅的寄生蜂，黑白绒毛是提醒捕食者远离的警戒色。',
  },
  {
    id: 'creature-09-mantis-shrimp',
    index: '09',
    name: '七彩螳螂虾',
    latinName: 'Odontodactylus scyllarus',
    photoSrc: '/assets/exhibition/creatures/creature_09.jpg',
    description:
      '身体呈现蓝、绿、红等鲜艳色彩，拥有复杂的视觉系统，还能用强有力的附肢击碎猎物外壳。',
    isReal: true,
    sourceAttribution: 'bunny.blogg',
    habitatAndTaxonomy: '软甲纲 · 口足目 · 印度-太平洋浅海',
    realityNote:
      '学名纹华青龙虾蛄，复眼拥有多达十余种光感受器且能独立转动，重锤型掠足瞬间出拳可在水中引发空化气泡。',
  },
  {
    id: 'creature-10-purple-frog',
    index: '10',
    name: '印度紫蛙',
    latinName: 'Nasikabatrachus sahyadrensis',
    photoSrc: '/assets/exhibition/creatures/creature_10.jpg',
    description:
      '身体圆胖，呈深紫色，头部小巧，吻部尖细。它大部分时间生活在地下，以白蚁等小型生物为食。',
    isReal: true,
    sourceAttribution: 'BBC Science Focus',
    habitatAndTaxonomy: '两栖纲 · 无尾目 · 印度西高止山脉',
    realityNote:
      '2003 年才在印度被科学界正式命名，其独立演化支可追溯至恐龙时代的白垩纪，一年仅在季风雨季钻出地面繁殖约两周。',
  },
  {
    id: 'creature-11-star-nosed-mole',
    index: '11',
    name: '星鼻鼹',
    latinName: 'Condylura cristata',
    photoSrc: '/assets/exhibition/creatures/creature_11.jpg',
    description:
      '鼻端长有22条粉红色触手，形成独特的星形结构。它依靠这些高度敏感的触手探测和捕捉食物。',
    isReal: true,
    sourceAttribution: 'newsbeast',
    habitatAndTaxonomy: '哺乳纲 · 真盲缺目 · 北美洲东部湿地',
    realityNote:
      '22 条肉质触手密布逾两万五千个高灵敏触觉感受器（艾默氏器），使其能在不到四分之一秒内识别并吞下水底猎物。',
  },
  {
    id: 'creature-12-sarcastic-fringehead',
    index: '12',
    name: '嘲讽鳚',
    latinName: 'Neoclinus blanchardi',
    photoSrc: '/assets/exhibition/creatures/creature_12.jpg',
    description:
      '平时藏身于洞穴中，受到威胁时会突然张开巨大的嘴巴，以夸张的姿态威吓入侵者。',
    isReal: true,
    sourceAttribution: 'Field Museum',
    habitatAndTaxonomy: '辐鳍鱼纲 · 旗鳚科 · 北美太平洋沿岸浅海',
    realityNote:
      '两只雄鱼争夺贝壳或废旧瓶罐巢穴时，会面对面撑开带有荧光黄边的巨口进行“比嘴尺寸”的领地对峙。',
  },
  {
    id: 'creature-13-psychedelic-frogfish',
    index: '13',
    name: '迷幻躄鱼',
    latinName: 'Histiophryne psychedelica',
    photoSrc: '/assets/exhibition/creatures/creature_13.jpg',
    description:
      '身体圆润，布满白色环状条纹，像迷幻艺术中的波纹图案。它还能利用鳍在海底行走。',
    isReal: true,
    sourceAttribution: 'National Geographic',
    habitatAndTaxonomy: '辐鳍鱼纲 · 躄鱼科 · 印尼安汶岛海域',
    realityNote:
      '2009 年才正式确认为独立新种，体表纹路犹如指纹般每尾各异，极少靠尾鳍游泳，更常用粗壮胸鳍在珊瑚礁底爬行弹跳。',
  },
  {
    id: 'creature-14-gerenuk',
    index: '14',
    name: '长颈羚',
    latinName: 'Litocranius walleri',
    photoSrc: '/assets/aistudio/5779293323e03c3e8b19b24aebc5cd9e_3a0c46fd.jpg',
    portrait: true,
    description:
      '拥有细长的脖子和四肢，能够用后腿站立，伸长脖子采食高处的树叶。',
    isReal: true,
    sourceAttribution: '东非野外摄影档案',
    habitatAndTaxonomy: '哺乳纲 · 偶蹄目 · 牛科 · 东非干旱灌木带',
    realityNote:
      '被称为“长颈鹿瞪羚”，腰椎极其灵活，能稳稳仅用后肢直立采食两米以上金合欢树冠嫩叶，且水分多直接来自植物。',
  },
  {
    id: 'creature-15-pink-katydid',
    index: '15',
    name: '粉红色螽斯',
    latinName: 'Amblycorypha oblongifolia',
    photoSrc: '/assets/exhibition/creatures/creature_15.jpg',
    description:
      '不同于常见的绿色螽斯，它呈现罕见的粉红色，像一只粉色的小精灵。这种颜色属于少见的体色变异。',
    isReal: true,
    sourceAttribution: 'mySA / San Antonio Express-News',
    habitatAndTaxonomy: '昆虫纲 · 直翅目 · 螽斯科 · 红化遗传变异个体',
    realityNote:
      '这种樱花粉体色由显性基因突变导致的“红化现象（Erythrism）”引起——昆虫体内无法正常合成绿色素，转而大量显现红色素，自然界极罕见。',
  },
];

export const TOTAL_CREATURE_COUNT = CREATURE_SPECIMENS.length;

export function getCreaturesVerdictSummary(correctCount: number, total: number) {
  if (correctCount === total) {
    return {
      headline: '敏锐的博物学家：你没有被“荒诞感”骗过任何一次',
      body: '面对 15 种外形近乎科幻拼贴的奇异生物，你依然辨认出它们全都源自地球演化的真实谱系——越是超出日常经验的真相，往往越容易被误判为人工虚构。',
    };
  }
  if (correctCount >= 8) {
    return {
      headline: `经验的盲区：你认出了 ${correctCount} 种真实物种，但把其余 ${total - correctCount} 种当成了 AI 虚构`,
      body: '在第一展区，AI 用最平凡的生活照骗过了直觉；而在本展区，地球演化出的奇异真实反而因“太像造假”而遭到怀疑。判断真假时，我们往往先用“是否符合常识”替代了证据查验。',
    };
  }
  return {
    headline: `自然比幻想更超现实：共有 ${total - correctCount} 种真实生物被你误判为 AI 虚构`,
    body: '荷包蛋般的水母、天线般的角蝉、粉色螽斯与深海长臂鱿……这些看似只属于 AI 提示词的奇观全都在地球真实存在。当真实显得如此荒诞，虚构现实也便找到了伪装成科学的入口。',
  };
}

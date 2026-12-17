export interface ClueInferenceOption {
  id: string;
  label: string;
}

export interface DiaryClueDefinition {
  id: string;
  pageNumber: string;
  phrase: string;
  prompt: string;
  options: ClueInferenceOption[];
  surfaceTrap: string;
  forensicDebunk: string;
}

export interface DiaryPhraseToken {
  text: string;
  clueId?: string;
}

export interface DiaryPassageBlock {
  dateLabel: string;
  tokens: DiaryPhraseToken[];
  originalGerman?: string;
}

export interface DiarySpreadPage {
  id: string;
  pageNumber: string;
  tabLabel: string;
  photoSrc: string;
  photoAltBeforeReveal: string;
  photoCaptionBeforeReveal: string;
  photoCaptionAfterReveal: string;
  photoSourceInstitution: string;
  photoSourceUrl: string;
  passages: DiaryPassageBlock[];
}

export interface ArchivalPhotoEvidence {
  id: string;
  tag: string;
  title: string;
  date: string;
  src: string;
  caption: string;
  institution: string;
  sourceUrl: string;
}

export interface DiaryTimelineItem {
  date: string;
  title: string;
  detail: string;
}

export interface EvidenceAuditRow {
  artifact: string;
  canProve: string;
  cannotProve: string;
}

export interface ArchiveSourceLink {
  institution: string;
  title: string;
  url: string;
}

export const DIARY_GAME_SESSION_KEY = 'truth_lies_section02_diary_done';

export const DIARY_CLUES: Record<string, DiaryClueDefinition> = {
  'clue-60-volumes': {
    id: 'clue-60-volumes',
    pageNumber: '01',
    phrase: '成摞的黑色硬壳日记本',
    prompt: '成批出现的数十册统一装订日记本，最容易让你产生什么联想？',
    options: [
      { id: 'scale-credibility', label: '体量庞大且横跨十余年，似乎难以凭一人之力伪造' },
      { id: 'library-catalog', label: '可能是某家公立图书馆的年度账簿' },
      { id: 'modern-print', label: '可能是战后出版商印制的精装回忆录' },
    ],
    surfaceTrap:
      '“量多即真”的直觉陷阱：1983 年连资深历史学家休·特雷弗-罗珀最初也一度把“多达 60 余册”的庞大体量视为真实性的重要佐证。',
    forensicDebunk:
      '联邦档案馆在 1983 年 5 月 31 日的内部备忘录中指出：各册往往只写到前半本、且仅在右侧页工整落笔，实为伪造者康拉德·库尧用廉价市售空白本批量赶制。',
  },
  'clue-red-seal': {
    id: 'clue-red-seal',
    pageNumber: '01',
    phrase: '红色火漆封绳与做旧纸边',
    prompt: '这些笔记本外壳上的红色火漆与磨损泛黄书口，可能说明什么？',
    options: [
      { id: 'classified-relic', label: '曾被当作高度机密的私人档案封存，并历经数十年战火流传' },
      { id: 'mail-parcel', label: '只是当年普通邮政包裹留下的寄递火漆' },
      { id: 'museum-repair', label: '是现代博物馆修复书籍时新加上去的装饰' },
    ],
    surfaceTrap:
      '利用“物理沧桑感”替代来源核验：泛黄纸边、磨损布脊与火漆丝绳让人误把“看起来很旧”等同于“年代确属战时”。',
    forensicDebunk:
      '德国联邦材料检验局（BAM）与联邦刑事警察局（BKA）检验发现，装订线、粘合剂与部分纸张含有战后才投入生产的现代工业材料与光学增白剂，火漆与做旧均系人工仿制。',
  },
  'clue-reichspraesident': {
    id: 'clue-reichspraesident',
    pageNumber: '02',
    phrase: '说服了帝国总统',
    prompt: '日记作者称自己“说服了帝国总统”，这指向怎样的政治身份？',
    options: [
      { id: 'chancellor-1933', label: '1933 年新任德国总理，正与年迈的兴登堡总统博弈权力' },
      { id: 'foreign-envoy', label: '某位驻柏林的外国大使在递交国书' },
      { id: 'press-reporter', label: '一名随行采访柏林政局的新闻记者' },
    ],
    surfaceTrap:
      '用“第一人称高层决策口吻”模拟历史现场，让读者迅速将“我”代入 1933 年刚出任总理的阿道夫·希特勒。',
    forensicDebunk:
      '联邦档案馆文本批判审查发现，库尧频繁照搬战后公开出版的希特勒演讲集与史料年表（如多马鲁斯编纂的文献）来改写成“私人日记”，甚至把原书中的史实偏差一并抄了进去。',
  },
  'clue-voelkerbund': {
    id: 'clue-voelkerbund',
    pageNumber: '02',
    phrase: '退出国际联盟',
    prompt: '文中提及推动德国“退出国际联盟”，这对应哪一历史节点？',
    options: [
      { id: 'oct-1933', label: '1933 年 10 月纳粹德国宣布退出国际联盟的重大外交事件' },
      { id: 'postwar-un', label: '1945 年以后冷战时期的联合国安理会争端' },
      { id: 'ww1-1918', label: '1918 年第一次世界大战停战谈判' },
    ],
    surfaceTrap:
      '嵌入人人皆知的真实历史大事件坐标，利用“史实框架没错”来掩护私密日记文本本身是编造的。',
    forensicDebunk:
      '日记中对重大事件的“幕后心路”与公开档案记录严重脱节，且整页手迹毫无夜间仓促书写的修改涂抹痕迹，呈现明显的对照资料誊抄特征。',
  },
  'clue-reichstag': {
    id: 'clue-reichstag',
    pageNumber: '02',
    phrase: '解散帝国国会',
    prompt: '作者主张“解散帝国国会”并安抚帝国防卫军，反映了什么局势？',
    options: [
      { id: 'power-consolidation', label: '1933 年秋政权急于清除议会制约、稳住军队并确立独裁体制' },
      { id: 'parliament-reform', label: '魏玛共和国早期的常规多党议会选举' },
      { id: 'postwar-west', label: '1949 年联邦德国在波恩筹建联邦议院' },
    ],
    surfaceTrap:
      '同时点出“帝国国会”与“帝国防卫军（Reichswehr）”两个 1933–1934 年专属历史称谓，显得细节考据颇为逼真。',
    forensicDebunk:
      '档案检验指出，伪造者虽然查阅了基础历史名词，却在多处将战后才流行的术语、拼写习惯与错误日期混入文本，在专业史学比对下迅速露馅。',
  },
  'clue-eva': {
    id: 'clue-eva',
    pageNumber: '03',
    phrase: '爱娃',
    prompt: '日记中反复以亲密口吻提及“爱娃”与两只小狗，她可能是谁？',
    options: [
      { id: 'secret-partner', label: '日记主人在私生活中长期对外保密的亲密伴侣（爱娃·布劳恩）' },
      { id: 'cabinet-minister', label: '内阁中负责外交事务的女性部长' },
      { id: 'family-doctor', label: '负责照料健康的私人家庭医生' },
    ],
    surfaceTrap:
      '刻意加入养小狗、私下抱怨等极具人情味的琐碎日常，击中公众“如果是造假者编的，怎么会写这么私密琐碎的事”的心理防线。',
    forensicDebunk:
      '这类充满猎奇色彩的私人生活段子正是库尧为了提高商业卖点、迎合杂志连载胃口而杜撰的桥段，在可靠历史文献中并无原件支撑。',
  },
  'clue-goering': {
    id: 'clue-goering',
    pageNumber: '03',
    phrase: '戈林',
    prompt: '作者抱怨“戈林对她的态度实在不太妥当”，指向哪一圈层？',
    options: [
      { id: 'inner-circle', label: '纳粹德国核心权力高层（赫尔曼·戈林）与领袖私生活之间的摩擦' },
      { id: 'art-dealer', label: '慕尼黑当地的普通画廊商人' },
      { id: 'foreign-critic', label: '英国报界撰写社论的时政评论员' },
    ],
    surfaceTrap:
      '通过直呼二号人物姓氏并点评其举止，瞬间确立书写者居高临下的“最高领袖”视角。',
    forensicDebunk:
      '仅靠日记中出现真实历史人物姓名，完全不能证明文献本身出自当事人之手；人名恰恰是任何伪造者最容易从公开传记中获取的素材。',
  },
  'clue-hess': {
    id: 'clue-hess',
    pageNumber: '03',
    phrase: '赫斯给我送来一份关于英国问题的私人文稿',
    prompt: '1939 年条目特意铺垫“赫斯”与“英国问题”，暗示了什么？',
    options: [
      { id: 'hess-flight', label: '暗示 1941 年“元首副手”鲁道夫·赫斯飞往英国一事早有高层默契' },
      { id: 'trade-treaty', label: '只是战前英德民用商船关税协定的例行公文' },
      { id: 'academic-essay', label: '大学历史系提交的一篇外交史学术论文' },
    ],
    surfaceTrap:
      '制造足以“改写二战史”的独家轰动卖点——这正是 1983 年《明星》周刊甘愿掷出约 930 万西德马克买断版权的商业诱因之一。',
    forensicDebunk:
      '现有确凿历史档案表明，赫斯 1941 年单飞英国曾令希特勒极为震惊与震怒；伪造日记刻意改写历史张力，最终反成为史学界质疑其真实性的突破口。',
  },
  'clue-health': {
    id: 'clue-health',
    pageNumber: '04',
    phrase: '健康方面我稍微恢复了些',
    prompt: '标题手书「私事」并记录“休息几天、健康恢复”，传递出什么信号？',
    options: [
      { id: 'private-memo', label: '高度私人的起居与健康记录，不像对外公开发表的政治宣传稿' },
      { id: 'hospital-bill', label: '疗养院开具的官方出院医学证明' },
      { id: 'military-order', label: '前线部队上报的伤亡统计电报' },
    ],
    surfaceTrap:
      '以“只写给自己看的私人健康牢骚”制造去政治化的真实感，让人误以为这不可能是为了宣传而伪造的文件。',
    forensicDebunk:
      '这页德国联邦档案馆留存的影印件（BArch ZSG 143/6）在后续多机构联合鉴证中被证实系战后仿写手迹，笔迹模仿粗糙且与真实历史笔迹习惯存在显著差异。',
  },
  'clue-1938': {
    id: 'clue-1938',
    pageNumber: '04',
    phrase: '即将到来的 1938 年',
    prompt: '作者在岁末反问“即将到来的 1938 年会带来什么呢？”，暗藏什么历史感？',
    options: [
      { id: 'eve-of-1938', label: '精准卡在 1938 年吞并奥地利与慕尼黑危机爆发前夕的“历史前夜”感' },
      { id: 'end-of-war', label: '二战接近尾声时的战败倒计时' },
      { id: 'olympic-year', label: '柏林夏季奥运会举办的筹备年份' },
    ],
    surfaceTrap:
      '典型的“事后诸葛亮式悬念”：站在 1980 年代回望 1938 年，写出一句充满宿命感的发问，极易打动读者。',
    forensicDebunk:
      '历史学家在文本审查中敏锐察觉，整批日记充满了站在战后视角倒推的“戏剧化预告”与空洞感叹，缺乏真实执政者日记应有的具体日程与公文细节。',
  },
  'clue-schaub': {
    id: 'clue-schaub',
    pageNumber: '05',
    phrase: '绍布',
    prompt: '扉页嘱托这些册子“仅可交予绍布”，这个人最可能是谁？',
    options: [
      { id: 'chief-adjutant', label: '长期跟随阿道夫·希特勒的贴身首席副官（尤利乌斯·绍布）' },
      { id: 'stern-editor', label: '1983 年汉堡《明星》周刊的主编' },
      { id: 'swiss-banker', label: '瑞士苏黎世私人银行的金库管理员' },
    ],
    surfaceTrap:
      '搬出历史中确有其人的贴身副官姓氏，让“日记战末被亲信秘密转移并险些毁于坠机”的离奇来源故事显得有鼻子有眼。',
    forensicDebunk:
      '《华盛顿邮报》1983 年 4 月 26 日报道显示，历史学家休·特雷弗-罗珀在发布会后正是因为这套“坠机与转移来源链”始终无法得到独立核验，才迅速修正了自己的初步判断。',
  },
  'clue-paula': {
    id: 'clue-paula',
    pageNumber: '05',
    phrase: '我的妹妹保拉',
    prompt: '泛黄内页亲笔写下“我的妹妹保拉”，这几乎直接指向谁？',
    options: [
      { id: 'paula-hitler', label: '阿道夫·希特勒的亲妹妹保拉·希特勒（Paula Hitler）' },
      { id: 'eva-sister', label: '某位德军将领的远房表妹' },
      { id: 'archivist', label: '战后整理遗物的档案馆女职员' },
    ],
    surfaceTrap:
      '放出最具辨识度的亲属名字作为“终极实锤”，让观众在读到第 5 页时几乎笃定日记主人就是阿道夫·希特勒。',
    forensicDebunk:
      '德国历史之家（LeMO）馆藏记录明确标注：这件藏品（含此 1942 年 8 月泛黄手书页）系康拉德·库尧制作的战后伪造品；联邦档案馆手写核查笔记也专门圈出此类“所有权声明”的语法与装订矛盾。',
  },
  'clue-aug-1942': {
    id: 'clue-aug-1942',
    pageNumber: '05',
    phrase: '1942 年 8 月',
    prompt: '这则所有权嘱托落款在“1942 年 8 月”，让你联想到什么背景？',
    options: [
      { id: 'stalingrad-eve', label: '东线战事胶着、斯大林格勒战役打响之际，预先安排私密文献归属' },
      { id: 'prewar-peace', label: '战前和平时期的日常财产公证' },
      { id: 'postwar-trial', label: '战后纽伦堡审判期间的狱中遗书' },
    ],
    surfaceTrap:
      '结合泛黄粗糙纸面、德文旧体花体签名与战时关键年份，构成完整的视觉与情感说服力。',
    forensicDebunk:
      '1983 年 5 月 6 日，德国联邦档案馆联合联邦刑事警察局（BKA）与联邦材料检验局（BAM）经档案、文本与材料多重交叉检验，正式否定全部日记的真实性。',
  },
};

export const TOTAL_CLUE_COUNT = Object.keys(DIARY_CLUES).length;

/**
 * 5 页真实历史档案照片对页（严格采自 LeMO、德国联邦档案馆 Bundesarchiv 与德国公共广播 NDR 2023 公开档案）。
 * 每一页均按词组拆分（tokens），支持点击圈选关键词并弹出预设线索含义配对推测。
 */
export const DIARY_SPREADS: DiarySpreadPage[] = [
  {
    id: 'spread-01-stack',
    pageNumber: '01',
    tabLabel: '01 成摞旧册',
    photoSrc: '/assets/exhibition/hitler-diary/ndr_diary_stack.jpg',
    photoAltBeforeReveal: '一摞黑色硬壳装订、边缘磨损泛黄并系有红绳的旧笔记本实拍',
    photoCaptionBeforeReveal: '实物影像 · 成摞黑色布面硬壳笔记本、磨损书脊与封存红绳',
    photoCaptionAfterReveal:
      '2023 年移交与公开存档中的多册伪造“希特勒日记”实物原照（黑色市售硬壳本与仿制红漆封绳）',
    photoSourceInstitution: '德国北德广播公司 · NDR 2023 历史档案',
    photoSourceUrl:
      'https://www.ndr.de/geschichte/chronologie/Hitler-Tagebuecher-Alle-Baende-im-Ueberblick,hitlertagebuecher108.html',
    passages: [
      {
        dateLabel: '卷宗外观记录 · 1983 年 4 月首次现身',
        tokens: [
          { text: '1983 年春，' },
          { text: '一批数量惊人的私人手记' },
          { text: '突然浮出水面：' },
          { text: '成摞的黑色硬壳日记本', clueId: 'clue-60-volumes' },
          { text: '，' },
          { text: '据称跨越 1932 至 1945 年、多达六十余册。' },
          { text: '细看册页外观，' },
          { text: '书脊边角多有磨损，' },
          { text: '封面贴有白色编号签，' },
          { text: '并留有' },
          { text: '红色火漆封绳与做旧纸边', clueId: 'clue-red-seal' },
          { text: '。' },
        ],
      },
    ],
  },
  {
    id: 'spread-02-1933',
    pageNumber: '02',
    tabLabel: '02 1933 个人记事',
    photoSrc: '/assets/exhibition/hitler-diary/ndr_open_1933.jpg',
    photoAltBeforeReveal: '摊开的德文手写横格日记内页与 1935 年 1 月 17 日慕尼黑封签实物照',
    photoCaptionBeforeReveal: '展开内页 · 右页抬头手写「Persönliches（个人记事）」，左册贴有 1935 年慕尼黑红漆封签',
    photoCaptionAfterReveal:
      '摊开的伪造日记内页（抬头「Persönliches」，内容捏造 1933 年退出国联与解散国会）及仿造的 1935 年 1 月 17 日慕尼黑封签',
    photoSourceInstitution: '德国北德广播公司 · NDR 2023 历史档案',
    photoSourceUrl:
      'https://www.ndr.de/geschichte/tagebuecher/Die-gefaelschten-Hitler-Tagebuecher-und-die-reale-Geschichte-des-NS,hitlertagebuecher126.html',
    passages: [
      {
        dateLabel: '左页手稿原页逐句译文 · 抬头《个人记事 / Persönliches》',
        tokens: [
          { text: '「真没想到这么快就' },
          { text: '说服了帝国总统', clueId: 'clue-reichspraesident' },
          { text: '，认同' },
          { text: '退出国际联盟', clueId: 'clue-voelkerbund' },
          { text: '的必要性。' },
          { text: '但我的理由和论据如此站得住脚，' },
          { text: '使他不得不表示赞同。' },
          { text: '最令帝国总统震动的文件在于：' },
          { text: '自从我们加入国际联盟以来，' },
          { text: '从未被视作平等成员，而始终只被当作替罪羊对待。」' },
        ],
        originalGerman:
          'Persönliches: Hätte nie geglaubt so schnell den Reichspräsidenten von der Notwendigkeit eines Austritts aus dem Völkerbund zu überzeugen...',
      },
      {
        dateLabel: '同页下段译文',
        tokens: [
          { text: '「同样，我也让他相信：' },
          { text: '留着旧国会，整个帝国就无法安宁，' },
          { text: '为了人民与帝国，' },
          { text: '解散帝国国会', clueId: 'clue-reichstag' },
          { text: '才更妥当。' },
          { text: '我也向他保证，我本人绝不要求干涉帝国防卫军的指挥。」' },
        ],
        originalGerman:
          'Ebenso habe ich den Reichspräsidenten davon überzeugen können, ... dass es für Volk und Reich besser ist den Reichstag aufzulösen.',
      },
    ],
  },
  {
    id: 'spread-03-seal',
    pageNumber: '03',
    tabLabel: '03 红漆封缄与密语',
    photoSrc: '/assets/exhibition/hitler-diary/lemo_diary_1.jpg',
    photoAltBeforeReveal: '黑色荔枝纹硬壳笔记本封面，正中压红色火漆印与红绳',
    photoCaptionBeforeReveal: '封面特写 · 黑色荔枝纹硬壳封面与中央红色火漆封缄',
    photoCaptionAfterReveal:
      '德国历史之家（LeMO）馆藏伪造日记本实物正面原照（编号 L-2001-12-0002），明确标注为战后伪造品',
    photoSourceInstitution: '德国历史之家 · LeMO 馆藏',
    photoSourceUrl:
      'https://www.hdg.de/lemo/bestand/objekt/dokument-hitler-tagebuch-faelschung.html',
    passages: [
      {
        dateLabel: '1935 年 6 月 30 日 · 同系列刊载内页译文',
        tokens: [
          { text: '「' },
          { text: '爱娃', clueId: 'clue-eva' },
          { text: '现在有了两只小狗，' },
          { text: '这样她就不会觉得时间太过漫长了。' },
          { text: '另外，我也必须就' },
          { text: '戈林', clueId: 'clue-goering' },
          { text: '的事和她谈一谈——' },
          { text: '他对她的态度实在不太妥当。」' },
        ],
      },
      {
        dateLabel: '1939 年 6 月 26 日 · 同系列刊载内页译文',
        tokens: [
          { text: '「' },
          { text: '赫斯给我送来一份关于英国问题的私人文稿', clueId: 'clue-hess' },
          { text: '。' },
          { text: '真没想到，这个赫斯竟能思考得如此敏锐。' },
          { text: '这份文字非常、非常有趣。」' },
        ],
        originalGerman:
          'Hess schickt mir eine persönliche Schrift zum Englandproblem. Hätte nicht gedacht, dass dieser Hess so scharfsinnig denken kann.',
      },
    ],
  },
  {
    id: 'spread-04-privates',
    pageNumber: '04',
    tabLabel: '04 1937 私事手迹',
    photoSrc: '/assets/exhibition/hitler-diary/barch_diary_copy.jpg',
    photoAltBeforeReveal: '德文手写体「Privates（私事）」日记页影印件，末尾带花体签名',
    photoCaptionBeforeReveal: '手稿影印 · 抬头手书「Privates（私事）」，文末附花体签名',
    photoCaptionAfterReveal:
      '德国联邦档案馆留存的伪造日记手稿影印件（BArch ZSG 143/6），曾作为 1983 年核查与展示样本',
    photoSourceInstitution: '德国联邦档案馆 · Bundesarchiv',
    photoSourceUrl:
      'https://www.bundesarchiv.de/themen-entdecken/online-entdecken/geschichtsgalerien/pressekonferenz-des-bundesarchivs-zu-hitler-tagebuechern',
    passages: [
      {
        dateLabel: '左页影印手稿逐句译文 · 抬头《私事 / Privates》',
        tokens: [
          { text: '「私事：' },
          { text: '休息了几天。' },
          { text: '健康方面我稍微恢复了些', clueId: 'clue-health' },
          { text: '。' },
          { text: '即将到来的 1938 年', clueId: 'clue-1938' },
          { text: '会带来什么呢？」' },
          { text: '（文末落款附德文花体签名）' },
        ],
        originalGerman:
          'Privates: Einige Tage Ruhe. Gesundheitl. habe ich mich etwas erholt. Was wird das kommende Jahr 1938 bringen?',
      },
    ],
  },
  {
    id: 'spread-05-1942',
    pageNumber: '05',
    tabLabel: '05 1942 扉页嘱托',
    photoSrc: '/assets/exhibition/hitler-diary/lemo_diary_2.jpg',
    photoAltBeforeReveal: '泛黄纸面德文手写嘱托，落款 1942 年 8 月并附花体签名',
    photoCaptionBeforeReveal: '泛黄内页 · 粗糙旧纸上的手写嘱托与 1942 年 8 月落款签名',
    photoCaptionAfterReveal:
      '德国历史之家（LeMO）馆藏伪造日记泛黄内页高清原照，明确标注为战后伪造品',
    photoSourceInstitution: '德国历史之家 · LeMO 馆藏',
    photoSourceUrl:
      'https://www.hdg.de/lemo/bestand/objekt/dokument-hitler-tagebuch-faelschung.html',
    passages: [
      {
        dateLabel: '左页泛黄手稿逐句译文 · 扉页所有权嘱托',
        tokens: [
          { text: '「这些册子仍归我所有！' },
          { text: '仅可交予' },
          { text: '绍布', clueId: 'clue-schaub' },
          { text: '或' },
          { text: '我的妹妹保拉', clueId: 'clue-paula' },
          { text: '。——' },
          { text: '1942 年 8 月', clueId: 'clue-aug-1942' },
          { text: '」' },
          { text: '（右下角附德文花体签名）' },
        ],
        originalGerman:
          'Bücher bleiben mein Eigentum! Nur an Schaub oder meine Schwester Paula aushändigen. — August 1942',
      },
    ],
  },
];

/**
 * 揭晓阶段呈现的 1983 年真实历史档案影像（采自 GHDI、Bundesarchiv 与 NDR 历史档案）。
 */
export const REVEAL_ARCHIVAL_PHOTOS: ArchivalPhotoEvidence[] = [
  {
    id: 'evidence-stern-cover',
    tag: '媒体抢发 · 1983.04',
    title: '《明星》周刊「发现希特勒日记」与揭露伪造者特刊封面',
    date: '1983 年 4–5 月',
    src: '/assets/exhibition/hitler-diary/ghdi_stern_cover.jpg',
    caption:
      '左为 1983 年 4 月《明星》轰动全球的“发现希特勒日记”（Hitlers Tagebücher entdeckt）封面，右为骗局败露后揭露伪造者康拉德·库尧的后续特刊。',
    institution: '德国历史文献库 · GHDI',
    sourceUrl:
      'https://germanhistorydocs.org/en/two-germanies-1961-1989/stern-presents-hitler-s-diaries-april-22-1983',
  },
  {
    id: 'evidence-press-conference',
    tag: '发布会现场 · 1983.04.25',
    title: '《明星》记者格尔德·海德曼在汉堡发布会手举伪造日记本',
    date: '1983 年 4 月 25 日 · 汉堡',
    src: '/assets/exhibition/hitler-diary/ndr_press_conference.jpg',
    caption:
      '材料接洽者、记者海德曼在聚光灯下高举带火漆封绳的黑色硬壳日记本向全球媒体展示；十余天后这批“世纪发现”即被官方证伪。',
    institution: '德国北德广播公司 · NDR 历史档案',
    sourceUrl:
      'https://www.ndr.de/geschichte/chronologie/1983-der-skandal-um-die-hitler-tagebuecher,tagebuecher2.html',
  },
  {
    id: 'evidence-press-release',
    tag: '官方公报 · 1983.05.06',
    title: '德国联邦档案馆正式新闻公报原件',
    date: '1983 年 5 月 6 日 · 科布伦茨',
    src: '/assets/exhibition/hitler-diary/barch_press_release.jpg',
    caption:
      '公报记载德国联邦档案馆、联邦刑事警察局（BKA）与联邦材料检验局（BAM）受联邦政府委托联合检验，确认材料含战后成分且存在严重史实谬误，正式否定其真实性。',
    institution: '德国联邦档案馆 · Bundesarchiv',
    sourceUrl:
      'https://www.bundesarchiv.de/themen-entdecken/online-entdecken/geschichtsgalerien/pressekonferenz-des-bundesarchivs-zu-hitler-tagebuechern',
  },
  {
    id: 'evidence-exam-result',
    tag: '内部备忘 · 1983.05.31',
    title: '联邦档案馆关于「伪造希特勒日记」的检验备忘录',
    date: '1983 年 5 月 31 日',
    src: '/assets/exhibition/hitler-diary/barch_exam_result.jpg',
    caption:
      '记录专家对成批实物的外观与文本批判审查：各册仅写前半本右侧页、字迹呈现无涂改的誊抄特征，并在 1937 与 1939 年史实节点上露出明显破绽。',
    institution: '德国联邦档案馆 · Bundesarchiv',
    sourceUrl:
      'https://www.bundesarchiv.de/themen-entdecken/online-entdecken/geschichtsgalerien/pressekonferenz-des-bundesarchivs-zu-hitler-tagebuechern',
  },
  {
    id: 'evidence-paper-report',
    tag: '材料检验 · 1983.04',
    title: '科布伦茨联邦档案馆委托的纸张与光学增白剂检验报告',
    date: '1983 年 4 月',
    src: '/assets/exhibition/hitler-diary/barch_paper_report.jpg',
    caption:
      '专业纸张鉴定报告指出待检文稿纸张含有约 1949–1955 年战后才开始普及的光学增白剂，并同时指出了德文拼写错误，作为多重证伪证据链的一环。',
    institution: '德国联邦档案馆 · Bundesarchiv',
    sourceUrl:
      'https://www.bundesarchiv.de/themen-entdecken/online-entdecken/geschichtsgalerien/pressekonferenz-des-bundesarchivs-zu-hitler-tagebuechern',
  },
  {
    id: 'evidence-exam-notes',
    tag: '核查笔记 · 1983.05',
    title: '档案馆专家比对扉页措辞与装订逻辑的手写核查笔记',
    date: '1983 年 5 月',
    src: '/assets/exhibition/hitler-diary/barch_exam_notes.jpg',
    caption:
      '核查人员逐条摘录并质疑日记本中“这些册子仍归我所有”等扉页题字与装订年代的内在矛盾，展现了文献鉴证的严密交叉比对过程。',
    institution: '德国联邦档案馆 · Bundesarchiv',
    sourceUrl:
      'https://www.bundesarchiv.de/themen-entdecken/online-entdecken/geschichtsgalerien/pressekonferenz-des-bundesarchivs-zu-hitler-tagebuechern',
  },
];

export const DIARY_CURATORIAL_COPY = {
  intro:
    '1983 年 4 月，一家德国新闻杂志宣布发现了阿道夫·希特勒的私人日记。消息迅速传向国际媒体，日记本被公开展示，部分内容开始刊载，历史学家也受邀判断其真实性。面对一批据称来自历史现场的私人文献，我们究竟依据什么决定相信？',
  reveal:
    '这些日记并非希特勒留下的历史记录，而是战后伪造品。1983 年 5 月，德国联邦档案馆及相关联邦机构公布检验结论，否定了它们的真实性。曾经被当作重大历史发现的材料，最终成为一场媒体与文献鉴定丑闻的证物。',
  coreQuestion:
    '当一份材料拥有实体形态、传播渠道和权威背书时，我们是否就有理由相信它？一份证据看起来可信，与它真正能够证明的事情，究竟相差多远？',
};

export const DIARY_TIMELINE: DiaryTimelineItem[] = [
  {
    date: '1981 – 1983',
    title: '批量伪造与高额购入',
    detail:
      '伪造者康拉德·库尧（Konrad Kujau）制作并分批向《明星》周刊记者及材料接洽者格尔德·海德曼（Gerd Heidemann）提供约 60 册所谓“希特勒日记”，出版方为此支付约 930 万西德马克。',
  },
  {
    date: '1983 年 4 月 22 日',
    title: '杂志高调宣布，学界已现分歧',
    detail:
      '德国《明星》（Stern）周刊宣布发现希特勒日记；同期《华盛顿邮报》报道杂志声称已完成鉴定的同时，明确指出历史学家与专家意见并非一致，并非所有专家都相信。',
  },
  {
    date: '1983 年 4 月 25 – 26 日',
    title: '公开展示与权威背书动摇',
    detail:
      '《明星》召开新闻发布会展示日记本并提前发售特刊。曾给出早期肯定的历史学家休·特雷弗-罗珀（Hugh Trevor-Roper）在发布会后很快收回或修正先前判断，强调来源链条仍未得到证实。',
  },
  {
    date: '1983 年 5 月 6 日',
    title: '多机构联合鉴定，正式证伪',
    detail:
      '此前德国联邦档案馆仅接触过少量单页材料，无法据此判断整批 60 册日记；在取得成批原件后，联邦档案馆联合联邦刑事警察局（BKA）与联邦材料检验局（BAM），经档案来源、文本比对与材料检验多重验证，公开宣布日记系战后伪造。',
  },
  {
    date: '1985 年 7 月',
    title: '司法宣判，丑闻落幕',
    detail:
      '汉堡法院宣判：伪造者康拉德·库尧与《明星》记者格尔德·海德曼因该案分别被判处超过四年半监禁。',
  },
];

export const EVIDENCE_AUDIT_ROWS: EvidenceAuditRow[] = [
  {
    artifact: '伪造日记本实物与手写内页',
    canProve: '伪造日记作为实体材料真实存在，曾被公开展示、刊载，并体现造假者对私密细节与装订外观的刻意模仿。',
    cannotProve: '不能证明实体笔记本的年代、作者身份或文本真实性，绝不能称作希特勒日记原件。',
  },
  {
    artifact: '《明星》1983 年 4 月特刊封面与报道',
    canProve: '当时确有一家主流新闻周刊公开宣布发现日记，并将其包装为国际重大新闻传播。',
    cannotProve: '主流媒体高调报道不等于完成独立验证，无法证明日记出自希特勒之手。',
  },
  {
    artifact: '早期专家表态与同期新闻报道',
    canProve: '权威人士的判断并非一开始就稳定一致，专家背书可能受限于可接触样本范围与未公开的来源链。',
    cannotProve: '某位专家的短暂认可不等于学界共识，也不能作为“所有专家都相信了”的依据。',
  },
  {
    artifact: '联邦档案馆 / BKA / BAM 联合结论',
    canProve: '官方机构在取得足够成批样本后，综合档案来源、文本批判与材料检验等多重证据，确证日记为战后伪造。',
    cannotProve: '所有造假破绽并非仅凭某单一化学成分发现，而是纸张、装订、笔迹与史实比对组合证伪的结果。',
  },
];

export const ARCHIVE_SOURCE_LINKS: ArchiveSourceLink[] = [
  {
    institution: '德国联邦档案馆 · Bundesarchiv',
    title: '1983 年 5 月联邦档案馆关于「希特勒日记」鉴定新闻发布会专题',
    url: 'https://www.bundesarchiv.de/themen-entdecken/online-entdecken/geschichtsgalerien/pressekonferenz-des-bundesarchivs-zu-hitler-tagebuechern',
  },
  {
    institution: '德国联邦档案馆 · Bundesarchiv',
    title: '伪造希特勒日记案件审判专题档案',
    url: 'https://www.bundesarchiv.de/themen-entdecken/online-entdecken/dokumente-zur-zeitgeschichte/auftakt-des-prozesses-um-die-gefaelschten-hitler-tagebuecher/',
  },
  {
    institution: '德国历史文献库 · GHDI',
    title: '《明星》1983 年 4 月 22 日公布希特勒日记封面影像与摘要',
    url: 'https://germanhistorydocs.org/en/two-germanies-1961-1989/stern-presents-hitler-s-diaries-april-22-1983',
  },
  {
    institution: '德国历史之家 · LeMO',
    title: '希特勒日记伪造品博物馆藏品页（Objekt: Hitler-Tagebuch-Fälschung）',
    url: 'https://www.hdg.de/lemo/bestand/objekt/dokument-hitler-tagebuch-faelschung.html',
  },
];

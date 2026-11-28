// 5 大主题群岛 × 25 个高频词根 × 191 个核心英语单词
// 数据结构：每个词根 = 一个动作站点，每个单词 = 前缀(方向) + 词根(动作) -> 字面画面 -> 现代词义

export const REGIONS = [
  {
    id: "perception",
    name: "感官与表达群岛",
    en: "Perception & Voice",
    subtitle: "看、说、听、呼、写 —— 人类感知世界的起点",
    color: "#1E4E79",
    bg: "rgba(30, 78, 121, 0.05)",
    border: "rgba(30, 78, 121, 0.22)",
    x: 110,
    y: 120,
    w: 1850,
    h: 1180
  },
  {
    id: "grasp",
    name: "手部与抓取半岛",
    en: "Grasp & Hold",
    subtitle: "拿、握、带、搬、拉 —— 双手掌控物质的动作",
    color: "#2D6A4F",
    bg: "rgba(45, 106, 79, 0.05)",
    border: "rgba(45, 106, 79, 0.22)",
    x: 2040,
    y: 120,
    w: 1960,
    h: 1180
  },
  {
    id: "force",
    name: "力学与投掷高地",
    en: "Force & Motion",
    subtitle: "扔、压、推、送、破 —— 施力与冲击的物理世界",
    color: "#B5482E",
    bg: "rgba(181, 72, 46, 0.05)",
    border: "rgba(181, 72, 46, 0.22)",
    x: 110,
    y: 1380,
    w: 1290,
    h: 1580
  },
  {
    id: "path",
    name: "行进与引导海峡",
    en: "Path & Flow",
    subtitle: "走、引、跑、步、来 —— 空间位移与流动的轨迹",
    color: "#7B3E6B",
    bg: "rgba(123, 62, 107, 0.05)",
    border: "rgba(123, 62, 107, 0.22)",
    x: 1475,
    y: 1380,
    w: 1290,
    h: 1580
  },
  {
    id: "structure",
    name: "建造与秩序大陆",
    en: "Structure & Order",
    subtitle: "建、立、放、伸、塑 —— 构建系统与规则的终点",
    color: "#9A6716",
    bg: "rgba(154, 103, 22, 0.05)",
    border: "rgba(154, 103, 22, 0.22)",
    x: 2840,
    y: 1380,
    w: 1290,
    h: 1580
  }
];

export const ROOTS = [
  // ==================== 1. 感官与表达群岛 (38词) ====================
  {
    id: "spect",
    region: "perception",
    root: "spect / spic",
    action: "看",
    enAction: "to look",
    icon: "👁",
    x: 430,
    y: 440,
    words: [
      { word: "inspect", phonetic: "/ɪnˈspekt/", prefix: "in", pText: "in-", rText: "spect", literal: "往里面仔细看", meaning: "检查；视察", example: "Engineers inspect the bridge every year." },
      { word: "expect", phonetic: "/ɪkˈspekt/", prefix: "ex", pText: "ex-", rText: "spect", literal: "往外伸头张望", meaning: "期待；预料", example: "We expect the train to arrive on time." },
      { word: "respect", phonetic: "/rɪˈspekt/", prefix: "re", pText: "re-", rText: "spect", literal: "回头再看一眼", meaning: "尊重；敬佩", example: "She earned the respect of her colleagues." },
      { word: "suspect", phonetic: "/səˈspekt/", prefix: "sub", pText: "sus-", rText: "spect", literal: "从下面偷偷瞄", meaning: "怀疑；嫌疑人", example: "I suspect he already knows the truth." },
      { word: "prospect", phonetic: "/ˈprɒspekt/", prefix: "pro", pText: "pro-", rText: "spect", literal: "往前看到的景象", meaning: "前景；展望", example: "The career prospects in AI look bright." },
      { word: "retrospect", phonetic: "/ˈretrəspekt/", prefix: "re", pText: "retro-", rText: "spect", literal: "向后回望过去", meaning: "回顾；追溯", example: "In retrospect, that mistake taught me a lot." },
      { word: "aspect", phonetic: "/ˈæspekt/", prefix: "ad", pText: "a-", rText: "spect", literal: "朝某个方向看到的面", meaning: "方面；外貌", example: "We studied every aspect of the problem." },
      { word: "perspective", phonetic: "/pəˈspektɪv/", prefix: "trans", pText: "per-", rText: "spect", literal: "穿透过去看清全局", meaning: "视角；透视法", example: "Travel gives you a fresh perspective on life." }
    ]
  },
  {
    id: "dict",
    region: "perception",
    root: "dict",
    action: "说",
    enAction: "to say",
    icon: "🗣",
    x: 1030,
    y: 420,
    words: [
      { word: "predict", phonetic: "/prɪˈdɪkt/", prefix: "pro", pText: "pre-", rText: "dict", literal: "提前说出来", meaning: "预测；预言", example: "No one can predict the exact weather next month." },
      { word: "contradict", phonetic: "/ˌkɒntrəˈdɪkt/", prefix: "ob", pText: "contra-", rText: "dict", literal: "对着反着说", meaning: "反驳；与…矛盾", example: "His actions contradict his promises." },
      { word: "dictate", phonetic: "/dɪkˈteɪt/", prefix: "inter", pText: "—", rText: "dict", literal: "大声说出让别人照写", meaning: "听写；支配；发号施令", example: "Don't let fear dictate your choices." },
      { word: "verdict", phonetic: "/ˈvɜːdɪkt/", prefix: "inter", pText: "ver(真)-", rText: "dict", literal: "说出真相", meaning: "裁决；定论", example: "The jury finally reached a unanimous verdict." },
      { word: "addict", phonetic: "/ˈædɪkt/", prefix: "ad", pText: "ad-", rText: "dict", literal: "宣判归属于某物", meaning: "上瘾者；使沉迷", example: "He used to be a coffee addict." },
      { word: "indict", phonetic: "/ɪnˈdaɪt/", prefix: "in", pText: "in-", rText: "dict", literal: "向里宣读罪状", meaning: "起诉；控告", example: "The court decided to indict the former official." },
      { word: "dedicate", phonetic: "/ˈdedɪkeɪt/", prefix: "de", pText: "de-", rText: "dic", literal: "庄严宣布献出", meaning: "奉献；致力于", example: "She dedicated her life to marine biology." },
      { word: "benediction", phonetic: "/ˌbenɪˈdɪkʃn/", prefix: "pro", pText: "bene(好)-", rText: "dict", literal: "说好听的祝愿话", meaning: "祝福；祈福", example: "The ceremony closed with a warm benediction." }
    ]
  },
  {
    id: "vis",
    region: "perception",
    root: "vis / vid",
    action: "看见",
    enAction: "to see",
    icon: "🔭",
    x: 1620,
    y: 440,
    words: [
      { word: "visible", phonetic: "/ˈvɪzəbl/", prefix: "inter", pText: "—", rText: "vis", literal: "能够被看见的", meaning: "可见的；明显的", example: "The snow peaks are visible from the balcony." },
      { word: "revise", phonetic: "/rɪˈvaɪz/", prefix: "re", pText: "re-", rText: "vis", literal: "再看一遍并修改", meaning: "修订；复习", example: "Please revise the draft before Friday." },
      { word: "supervise", phonetic: "/ˈsuːpəvaɪz/", prefix: "inter", pText: "super-", rText: "vis", literal: "在上方往下看着", meaning: "监督；指导", example: "A senior designer will supervise the interns." },
      { word: "advise", phonetic: "/ədˈvaɪz/", prefix: "ad", pText: "ad-", rText: "vis", literal: "朝某人给出看法", meaning: "建议；劝告", example: "I strongly advise booking tickets early." },
      { word: "provide", phonetic: "/prəˈvaɪd/", prefix: "pro", pText: "pro-", rText: "vid", literal: "提前看见并备好", meaning: "提供；供给", example: "The map provides a clear view of 191 words." },
      { word: "evident", phonetic: "/ˈevɪdənt/", prefix: "ex", pText: "e-", rText: "vid", literal: "一眼就能看出来的", meaning: "明显的；显而易见的", example: "Her passion for design is evident in every pixel." },
      { word: "preview", phonetic: "/ˈpriːvjuː/", prefix: "pro", pText: "pre-", rText: "view", literal: "提前看一遍", meaning: "预览；预告片", example: "Click here to preview the final video." }
    ]
  },
  {
    id: "voc",
    region: "perception",
    root: "voc / vok",
    action: "呼喊",
    enAction: "to call",
    icon: "📣",
    x: 730,
    y: 960,
    words: [
      { word: "invoke", phonetic: "/ɪnˈvəʊk/", prefix: "in", pText: "in-", rText: "vok", literal: "往里召唤出来", meaning: "调用；援引；祈求", example: "The script invokes a smooth camera animation." },
      { word: "evoke", phonetic: "/ɪˈvəʊk/", prefix: "ex", pText: "e-", rText: "vok", literal: "把情绪从心底喊出来", meaning: "唤起；引起", example: "That melody evokes childhood memories." },
      { word: "provoke", phonetic: "/prəˈvəʊk/", prefix: "pro", pText: "pro-", rText: "vok", literal: "朝前面叫阵挑事", meaning: "激怒；引发", example: "His remark provoked a heated debate." },
      { word: "revoke", phonetic: "/rɪˈvəʊk/", prefix: "re", pText: "re-", rText: "vok", literal: "把发出的命令喊回来", meaning: "撤销；废除", example: "The system can revoke expired access keys." },
      { word: "advocate", phonetic: "/ˈædvəkeɪt/", prefix: "ad", pText: "ad-", rText: "voc", literal: "朝着某立场大声疾呼", meaning: "提倡；拥护者", example: "She advocates visual learning over rote memory." },
      { word: "vocal", phonetic: "/ˈvəʊkl/", prefix: "inter", pText: "—", rText: "voc", literal: "发声呼喊的", meaning: "声音的；直言不讳的", example: "Users were very vocal about the new UI." },
      { word: "convoke", phonetic: "/kənˈvəʊk/", prefix: "con", pText: "con-", rText: "vok", literal: "把大家一起喊过来", meaning: "召集（会议）", example: "The committee will convoke an emergency session." }
    ]
  },
  {
    id: "scrib",
    region: "perception",
    root: "scrib / script",
    action: "写",
    enAction: "to write",
    icon: "✒️",
    x: 1380,
    y: 960,
    words: [
      { word: "describe", phonetic: "/dɪˈskraɪb/", prefix: "de", pText: "de-", rText: "scrib", literal: "把画面落笔写下来", meaning: "描述；描绘", example: "Can you describe how the map works?" },
      { word: "prescribe", phonetic: "/prɪˈskraɪb/", prefix: "pro", pText: "pre-", rText: "scrib", literal: "提前写好规则或药方", meaning: "开处方；规定", example: "The doctor prescribed three days of rest." },
      { word: "subscribe", phonetic: "/səbˈskraɪb/", prefix: "sub", pText: "sub-", rText: "scrib", literal: "在文件下方签上名字", meaning: "订阅；赞同", example: "Thousands subscribed to the English channel." },
      { word: "inscribe", phonetic: "/ɪnˈskraɪb/", prefix: "in", pText: "in-", rText: "scrib", literal: "刻写进石头或书页里", meaning: "铭刻；题写", example: "The motto was inscribed on the stone gate." },
      { word: "transcribe", phonetic: "/trænˈskraɪb/", prefix: "trans", pText: "trans-", rText: "scrib", literal: "跨介质誊写出来", meaning: "转录；抄写", example: "AI can transcribe a podcast in seconds." },
      { word: "postscript", phonetic: "/ˈpəʊstskrɪpt/", prefix: "inter", pText: "post-", rText: "script", literal: "写在信件最后的话", meaning: "附言（P.S.）", example: "She added a warm postscript at the bottom." },
      { word: "manuscript", phonetic: "/ˈmænjuskrɪpt/", prefix: "inter", pText: "manu(手)-", rText: "script", literal: "亲手写出来的稿子", meaning: "手稿；原稿", example: "The author submitted the final manuscript." },
      { word: "proscribe", phonetic: "/prəʊˈskraɪb/", prefix: "pro", pText: "pro-", rText: "scrib", literal: "写在公告前示众禁止", meaning: "明令禁止；排斥", example: "The new policy proscribes data scraping." }
    ]
  },

  // ==================== 2. 手部与抓取半岛 (40词) ====================
  {
    id: "cept",
    region: "grasp",
    root: "cept / cap",
    action: "抓拿",
    enAction: "to take",
    icon: "✋",
    x: 2360,
    y: 430,
    words: [
      { word: "accept", phonetic: "/əkˈsept/", prefix: "ad", pText: "ac-", rText: "cept", literal: "朝自己怀里拿过来", meaning: "接受；认可", example: "They gladly accepted the invitation." },
      { word: "except", phonetic: "/ɪkˈsept/", prefix: "ex", pText: "ex-", rText: "cept", literal: "拿出去排除在外", meaning: "除…之外", example: "Everyone arrived on time except Tom." },
      { word: "concept", phonetic: "/ˈkɒnsept/", prefix: "con", pText: "con-", rText: "cept", literal: "大脑把想法抓拢到一起", meaning: "概念；观念", example: "The core concept is action plus direction." },
      { word: "intercept", phonetic: "/ˌɪntəˈsept/", prefix: "inter", pText: "inter-", rText: "cept", literal: "在半路中间一把抓住", meaning: "拦截；截获", example: "The goalkeeper managed to intercept the pass." },
      { word: "perceive", phonetic: "/pəˈsiːv/", prefix: "trans", pText: "per-", rText: "ceiv", literal: "彻底穿透并捕捉到", meaning: "感知；察觉", example: "Humans perceive spatial patterns very quickly." },
      { word: "receive", phonetic: "/rɪˈsiːv/", prefix: "re", pText: "re-", rText: "ceiv", literal: "拿回来收到手里", meaning: "收到；接待", example: "You will receive a confirmation email shortly." },
      { word: "deceive", phonetic: "/dɪˈsiːv/", prefix: "de", pText: "de-", rText: "ceiv", literal: "把人从正路上拐走拿住", meaning: "欺骗；蒙蔽", example: "Appearances can sometimes deceive you." },
      { word: "susceptible", phonetic: "/səˈseptəbl/", prefix: "sub", pText: "sus-", rText: "cept", literal: "在下面容易被拿捏住", meaning: "易受影响的；敏感的", example: "Tired minds are susceptible to distraction." }
    ]
  },
  {
    id: "tain",
    region: "grasp",
    root: "tain / ten",
    action: "握住",
    enAction: "to hold",
    icon: "✊",
    x: 3000,
    y: 410,
    words: [
      { word: "contain", phonetic: "/kənˈteɪn/", prefix: "con", pText: "con-", rText: "tain", literal: "全部握拢在里面", meaning: "包含；容纳；克制", example: "This atlas contains 191 high-frequency words." },
      { word: "retain", phonetic: "/rɪˈteɪn/", prefix: "re", pText: "re-", rText: "tain", literal: "握住不放留回来", meaning: "保留；记住", example: "Visual maps help you retain vocabulary longer." },
      { word: "obtain", phonetic: "/əbˈteɪn/", prefix: "ob", pText: "ob-", rText: "tain", literal: "迎上前去一把握住", meaning: "获得；得到", example: "Where did you obtain this dataset?" },
      { word: "sustain", phonetic: "/səˈsteɪn/", prefix: "sub", pText: "sus-", rText: "tain", literal: "从下面稳稳托住", meaning: "维持；支撑；承受", example: "Good habits sustain long-term growth." },
      { word: "maintain", phonetic: "/meɪnˈteɪn/", prefix: "inter", pText: "main(手)-", rText: "tain", literal: "用手一直稳稳握着", meaning: "维护；保持；坚持", example: "It's easy to maintain a JSON-driven word map." },
      { word: "detain", phonetic: "/dɪˈteɪn/", prefix: "de", pText: "de-", rText: "tain", literal: "按下来握住不让走", meaning: "拘留；耽搁", example: "I won't detain you any longer." },
      { word: "attain", phonetic: "/əˈteɪn/", prefix: "ad", pText: "at-", rText: "tain", literal: "朝目标伸手够到握住", meaning: "达到；获得", example: "She attained fluency in three languages." },
      { word: "abstain", phonetic: "/æbˈsteɪn/", prefix: "dis", pText: "abs-", rText: "tain", literal: "把手拿开远远握住自己", meaning: "戒绝；弃权", example: "He chose to abstain from sugar for a month." }
    ]
  },
  {
    id: "fer",
    region: "grasp",
    root: "fer",
    action: "携带",
    enAction: "to carry",
    icon: "🎒",
    x: 3650,
    y: 430,
    words: [
      { word: "transfer", phonetic: "/trænsˈfɜː/", prefix: "trans", pText: "trans-", rText: "fer", literal: "跨过去带到另一边", meaning: "转移；转账；换乘", example: "Transfer the files to the new workspace." },
      { word: "prefer", phonetic: "/prɪˈfɜː/", prefix: "pro", pText: "pre-", rText: "fer", literal: "带到最前面摆着", meaning: "更喜欢；宁愿", example: "I prefer interactive maps over static lists." },
      { word: "refer", phonetic: "/rɪˈfɜː/", prefix: "re", pText: "re-", rText: "fer", literal: "带回到原处对照", meaning: "参考；提及；指向", example: "Refer to the legend for prefix colors." },
      { word: "infer", phonetic: "/ɪnˈfɜː/", prefix: "in", pText: "in-", rText: "fer", literal: "把线索带进脑子推导", meaning: "推断；推论", example: "You can infer the meaning from its root." },
      { word: "confer", phonetic: "/kənˈfɜː/", prefix: "con", pText: "con-", rText: "fer", literal: "把观点带到一起商量", meaning: "商议；授予", example: "The judges conferred before announcing the winner." },
      { word: "defer", phonetic: "/dɪˈfɜː/", prefix: "de", pText: "de-", rText: "fer", literal: "带到后面去放着", meaning: "推迟；遵从", example: "Let's defer this decision until Monday." },
      { word: "differ", phonetic: "/ˈdɪfə/", prefix: "dis", pText: "dif-", rText: "fer", literal: "各自带向不同方向", meaning: "不同；有分歧", example: "The two versions differ in visual style." },
      { word: "offer", phonetic: "/ˈɒfə/", prefix: "ob", pText: "of-", rText: "fer", literal: "带到你面前递给你", meaning: "提供；出价", example: "They offered a free interactive demo." }
    ]
  },
  {
    id: "port",
    region: "grasp",
    root: "port",
    action: "搬运",
    enAction: "to port",
    icon: "📦",
    x: 2680,
    y: 960,
    words: [
      { word: "import", phonetic: "/ˈɪmpɔːt/", prefix: "in", pText: "im-", rText: "port", literal: "往港口里面搬运", meaning: "进口；导入", example: "You can import your own JSON word list." },
      { word: "export", phonetic: "/ˈekspɔːt/", prefix: "ex", pText: "ex-", rText: "port", literal: "往港口外面搬运", meaning: "出口；导出", example: "Export the animation as an HD video." },
      { word: "transport", phonetic: "/ˈtrænspɔːt/", prefix: "trans", pText: "trans-", rText: "port", literal: "跨地域搬运", meaning: "运输；交通工具", example: "High-speed rail transports millions daily." },
      { word: "support", phonetic: "/səˈpɔːt/", prefix: "sub", pText: "sup-", rText: "port", literal: "从底下扛着搬运", meaning: "支持；支撑", example: "Thank you for supporting independent creators." },
      { word: "report", phonetic: "/rɪˈpɔːt/", prefix: "re", pText: "re-", rText: "port", literal: "把前线消息搬回来", meaning: "报告；报道", example: "She wrote a detailed report on the launch." },
      { word: "deport", phonetic: "/dɪˈpɔːt/", prefix: "de", pText: "de-", rText: "port", literal: "从境内向下/往外搬离", meaning: "驱逐出境", example: "The authorities decided to deport the trespasser." },
      { word: "portable", phonetic: "/ˈpɔːtəbl/", prefix: "inter", pText: "—", rText: "port", literal: "可以随手搬着走的", meaning: "便携的；轻便的", example: "A single HTML file is completely portable." },
      { word: "comport", phonetic: "/kəmˈpɔːt/", prefix: "con", pText: "com-", rText: "port", literal: "把举止收敛到一起", meaning: "举止；相符", example: "Her calm response comported with her role." }
    ]
  },
  {
    id: "tract",
    region: "grasp",
    root: "tract",
    action: "拉拽",
    enAction: "to pull",
    icon: "🧲",
    x: 3360,
    y: 960,
    words: [
      { word: "attract", phonetic: "/əˈtrækt/", prefix: "ad", pText: "at-", rText: "tract", literal: "朝自己这边拉过来", meaning: "吸引；引起注意", example: "The 73-hour map attracted millions of views." },
      { word: "extract", phonetic: "/ɪkˈstrækt/", prefix: "ex", pText: "ex-", rText: "tract", literal: "从里面硬拉出来", meaning: "提取；摘录", example: "Extract the core roots before memorizing." },
      { word: "retract", phonetic: "/rɪˈtrækt/", prefix: "re", pText: "re-", rText: "tract", literal: "往回缩回来", meaning: "收回；撤回", example: "The airplane retracted its landing gear." },
      { word: "contract", phonetic: "/ˈkɒntrækt/", prefix: "con", pText: "con-", rText: "tract", literal: "把双方拉到一起绑定", meaning: "合同；收缩", example: "Metals contract as the temperature drops." },
      { word: "distract", phonetic: "/dɪˈstrækt/", prefix: "dis", pText: "dis-", rText: "tract", literal: "把注意力往四周拉开", meaning: "分散注意力；使分心", example: "Turn off notifications so nothing distracts you." },
      { word: "subtract", phonetic: "/səbˈtrækt/", prefix: "sub", pText: "sub-", rText: "tract", literal: "从下面悄悄抽拉走", meaning: "减去；扣除", example: "Subtract the costs from total revenue." },
      { word: "abstract", phonetic: "/ˈæbstrækt/", prefix: "dis", pText: "abs-", rText: "tract", literal: "把本质从具体事物抽离", meaning: "抽象的；摘要", example: "Maps turn abstract words into concrete images." },
      { word: "protract", phonetic: "/prəˈtrækt/", prefix: "pro", pText: "pro-", rText: "tract", literal: "往前一直拉长", meaning: "延长；拖延", example: "Endless debates protracted the meeting." }
    ]
  },

  // ==================== 3. 力学与投掷高地 (39词) ====================
  {
    id: "ject",
    region: "force",
    root: "ject",
    action: "扔投",
    enAction: "to throw",
    icon: "🎯",
    x: 440,
    y: 1730,
    words: [
      { word: "inject", phonetic: "/ɪnˈdʒekt/", prefix: "in", pText: "in-", rText: "ject", literal: "往里面打进去", meaning: "注射；注入", example: "Motion graphics inject energy into lessons." },
      { word: "eject", phonetic: "/ɪˈdʒekt/", prefix: "ex", pText: "e-", rText: "ject", literal: "往外面弹射出去", meaning: "弹出；驱逐", example: "Press the button to eject the drive safely." },
      { word: "reject", phonetic: "/rɪˈdʒekt/", prefix: "re", pText: "re-", rText: "ject", literal: "往回扔回去", meaning: "拒绝；驳回", example: "The brain rejects meaningless letter strings." },
      { word: "project", phonetic: "/ˈprɒdʒekt/", prefix: "pro", pText: "pro-", rText: "ject", literal: "朝前方投射出去", meaning: "项目；投影；规划", example: "We projected the root map onto a giant screen." },
      { word: "subject", phonetic: "/ˈsʌbdʒɪkt/", prefix: "sub", pText: "sub-", rText: "ject", literal: "扔在下面受支配", meaning: "主题；臣民；受制于", example: "English etymology is a fascinating subject." },
      { word: "object", phonetic: "/ˈɒbdʒɪkt/", prefix: "ob", pText: "ob-", rText: "ject", literal: "扔在对面挡着你", meaning: "物体；目标；反对", example: "Nobody objected to the new design." },
      { word: "interject", phonetic: "/ˌɪntəˈdʒekt/", prefix: "inter", pText: "inter-", rText: "ject", literal: "往别人话中间插扔一句", meaning: "插话；突然插入", example: "Allow me to interject one quick example." },
      { word: "deject", phonetic: "/dɪˈdʒekt/", prefix: "de", pText: "de-", rText: "ject", literal: "把心情往下狠狠一摔", meaning: "使沮丧；使气馁", example: "Don't feel dejected by a slow start." }
    ]
  },
  {
    id: "press",
    region: "force",
    root: "press",
    action: "按压",
    enAction: "to press",
    icon: "⬇️",
    x: 1060,
    y: 1730,
    words: [
      { word: "express", phonetic: "/ɪkˈspres/", prefix: "ex", pText: "ex-", rText: "press", literal: "把内心想法挤压出来", meaning: "表达；特快列车", example: "Visual metaphors express ideas faster." },
      { word: "impress", phonetic: "/ɪmˈpres/", prefix: "in", pText: "im-", rText: "press", literal: "往心里深深印压进去", meaning: "使印象深刻", example: "The smooth zoom really impressed the audience." },
      { word: "depress", phonetic: "/dɪˈpres/", prefix: "de", pText: "de-", rText: "press", literal: "把情绪一直往下压", meaning: "使沮丧；压低", example: "Gray rainy weeks can depress anyone's mood." },
      { word: "compress", phonetic: "/kəmˈpres/", prefix: "con", pText: "com-", rText: "press", literal: "往中间挤压到一起", meaning: "压缩；浓缩", example: "He compressed 191 words into one single map." },
      { word: "suppress", phonetic: "/səˈpres/", prefix: "sub", pText: "sup-", rText: "press", literal: "死死压在底下不让冒头", meaning: "压制；抑制", example: "She tried hard to suppress a smile." },
      { word: "oppress", phonetic: "/əˈpres/", prefix: "ob", pText: "op-", rText: "press", literal: "迎面重重压迫过去", meaning: "压迫；使沉重", example: "Heavy jargon often oppresses beginners." },
      { word: "repress", phonetic: "/rɪˈpres/", prefix: "re", pText: "re-", rText: "press", literal: "把冒出来的再按回去", meaning: "克制；镇压", example: "He couldn't repress his excitement." },
      { word: "pressure", phonetic: "/ˈpreʃə/", prefix: "inter", pText: "—", rText: "press", literal: "持续按压产生的力", meaning: "压力；压强", example: "Good systems remove the pressure of cramming." }
    ]
  },
  {
    id: "pel",
    region: "force",
    root: "pel / puls",
    action: "推动",
    enAction: "to push",
    icon: "💨",
    x: 750,
    y: 2170,
    words: [
      { word: "expel", phonetic: "/ɪkˈspel/", prefix: "ex", pText: "ex-", rText: "pel", literal: "往门外一把推出去", meaning: "驱逐；开除；排出", example: "The engine expels hot air from the rear." },
      { word: "impel", phonetic: "/ɪmˈpel/", prefix: "in", pText: "im-", rText: "pel", literal: "从内部推着往前走", meaning: "推动；驱使", example: "Curiosity impelled him to build the map." },
      { word: "repel", phonetic: "/rɪˈpel/", prefix: "re", pText: "re-", rText: "pel", literal: "往回推开弹走", meaning: "排斥；击退", example: "Like poles of a magnet repel each other." },
      { word: "propel", phonetic: "/prəˈpel/", prefix: "pro", pText: "pro-", rText: "pel", literal: "朝正前方猛烈推进", meaning: "推进；驱动", example: "Storytelling propelled the video to go viral." },
      { word: "compel", phonetic: "/kəmˈpel/", prefix: "con", pText: "com-", rText: "pel", literal: "合力推着不得不做", meaning: "强迫；迫使", example: "The opening hook compels viewers to keep watching." },
      { word: "dispel", phonetic: "/dɪˈspel/", prefix: "dis", pText: "dis-", rText: "pel", literal: "往四面八方推散开", meaning: "驱散；消除（疑虑）", example: "Clear examples dispel confusion instantly." },
      { word: "impulse", phonetic: "/ˈɪmpʌls/", prefix: "in", pText: "im-", rText: "puls", literal: "内心突然一推的冲动", meaning: "冲动；脉冲", example: "Resist the impulse to skip the fundamentals." },
      { word: "repulsive", phonetic: "/rɪˈpʌlsɪv/", prefix: "re", pText: "re-", rText: "puls", literal: "让人想往后推开的", meaning: "令人反感的；排斥的", example: "Cluttered slides can look visually repulsive." }
    ]
  },
  {
    id: "mit",
    region: "force",
    root: "mit / miss",
    action: "发送",
    enAction: "to send",
    icon: "✉️",
    x: 440,
    y: 2620,
    words: [
      { word: "submit", phonetic: "/səbˈmɪt/", prefix: "sub", pText: "sub-", rText: "mit", literal: "放在下面呈送上去", meaning: "提交；屈服", example: "Submit your final draft before noon." },
      { word: "transmit", phonetic: "/trænzˈmɪt/", prefix: "trans", pText: "trans-", rText: "mit", literal: "跨过距离传送过去", meaning: "传输；传播", example: "Fiber cables transmit data at light speed." },
      { word: "emit", phonetic: "/iˈmɪt/", prefix: "ex", pText: "e-", rText: "mit", literal: "往外面发射出去", meaning: "发出（光、热、声）", example: "The screen emits a warm paper-like glow." },
      { word: "admit", phonetic: "/ədˈmɪt/", prefix: "ad", pText: "ad-", rText: "mit", literal: "朝里面放行送进来", meaning: "承认；准许进入", example: "I must admit this method is brilliant." },
      { word: "permit", phonetic: "/pəˈmɪt/", prefix: "trans", pText: "per-", rText: "mit", literal: "一路畅通送过去", meaning: "允许；许可证", example: "Time permits us to explore five more roots." },
      { word: "dismiss", phonetic: "/dɪsˈmɪs/", prefix: "dis", pText: "dis-", rText: "miss", literal: "往各个方向打发走", meaning: "解散；解雇；不予考虑", example: "Don't dismiss visual learning too quickly." },
      { word: "commit", phonetic: "/kəˈmɪt/", prefix: "con", pText: "com-", rText: "mit", literal: "把自己全心托付送出", meaning: "承诺；投入；犯（错）", example: "He committed 73.2 hours to one map." },
      { word: "omit", phonetic: "/əˈmɪt/", prefix: "ob", pText: "o(b)-", rText: "mit", literal: "放手不管漏送了", meaning: "省略；遗漏", example: "Never omit the directional arrow in the legend." }
    ]
  },
  {
    id: "rupt",
    region: "force",
    root: "rupt",
    action: "破裂",
    enAction: "to break",
    icon: "⚡",
    x: 1060,
    y: 2620,
    words: [
      { word: "erupt", phonetic: "/ɪˈrʌpt/", prefix: "ex", pText: "e-", rText: "rupt", literal: "从内部向外冲破", meaning: "爆发；喷发", example: "Applause erupted at the end of the talk." },
      { word: "interrupt", phonetic: "/ˌɪntəˈrʌpt/", prefix: "inter", pText: "inter-", rText: "rupt", literal: "在中间硬生生打断", meaning: "打断；中断", example: "Sorry to interrupt your flow." },
      { word: "disrupt", phonetic: "/dɪsˈrʌpt/", prefix: "dis", pText: "dis-", rText: "rupt", literal: "往四周炸裂打乱秩序", meaning: "扰乱；颠覆", example: "AI tools are disrupting video production." },
      { word: "corrupt", phonetic: "/kəˈrʌpt/", prefix: "con", pText: "cor-", rText: "rupt", literal: "从里到外彻底烂破", meaning: "腐败的；损坏数据", example: "A corrupt file broke the build." },
      { word: "abrupt", phonetic: "/əˈbrʌpt/", prefix: "dis", pText: "ab-", rText: "rupt", literal: "突然齐刷刷断掉", meaning: "突然的；唐突的", example: "Avoid abrupt camera cuts in a map tour." },
      { word: "bankrupt", phonetic: "/ˈbæŋkrʌpt/", prefix: "inter", pText: "bank(钱柜)-", rText: "rupt", literal: "银行钱桌被砸破", meaning: "破产的", example: "Poor cash flow left the studio bankrupt." },
      { word: "rupture", phonetic: "/ˈrʌptʃə/", prefix: "inter", pText: "—", rText: "rupt", literal: "直接裂开的状态", meaning: "破裂；决裂", example: "High pressure caused a pipe rupture." }
    ]
  },

  // ==================== 4. 行进与引导海峡 (37词) ====================
  {
    id: "ced",
    region: "path",
    root: "ced / ceed / cess",
    action: "行走",
    enAction: "to go",
    icon: "🚶",
    x: 1805,
    y: 1730,
    words: [
      { word: "proceed", phonetic: "/prəˈsiːd/", prefix: "pro", pText: "pro-", rText: "ceed", literal: "稳步向前走", meaning: "继续进行；前进", example: "Click next to proceed to the second island." },
      { word: "precede", phonetic: "/prɪˈsiːd/", prefix: "pro", pText: "pre-", rText: "cede", literal: "走在最前面领路", meaning: "在…之前；先于", example: "A brief overview precedes the detailed tour." },
      { word: "recede", phonetic: "/rɪˈsiːd/", prefix: "re", pText: "re-", rText: "cede", literal: "一步步往后退走", meaning: "后退；消退", example: "The floodwaters slowly began to recede." },
      { word: "exceed", phonetic: "/ɪkˈsiːd/", prefix: "ex", pText: "ex-", rText: "ceed", literal: "走出边界以外", meaning: "超过；超越", example: "The retention rate exceeded all expectations." },
      { word: "succeed", phonetic: "/səkˈsiːd/", prefix: "sub", pText: "suc-", rText: "ceed", literal: "从后面紧跟着走上去", meaning: "成功；接替", example: "Consistent practice helps you succeed." },
      { word: "concede", phonetic: "/kənˈsiːd/", prefix: "con", pText: "con-", rText: "cede", literal: "完全让步走开", meaning: "承认；让步", example: "He conceded that the visual layout works better." },
      { word: "access", phonetic: "/ˈækses/", prefix: "ad", pText: "ac-", rText: "cess", literal: "朝着里面走进去的通道", meaning: "通道；访问权限", example: "Readers get instant access to the web atlas." },
      { word: "intercede", phonetic: "/ˌɪntəˈsiːd/", prefix: "inter", pText: "inter-", rText: "cede", literal: "走到冲突两人中间", meaning: "调解；说情", example: "A neutral friend interceded to calm them down." }
    ]
  },
  {
    id: "duc",
    region: "path",
    root: "duc / duct",
    action: "引导",
    enAction: "to lead",
    icon: "🧭",
    x: 2425,
    y: 1730,
    words: [
      { word: "introduce", phonetic: "/ˌɪntrəˈdjuːs/", prefix: "in", pText: "intro-", rText: "duc", literal: "往里面领进来认识", meaning: "介绍；引入", example: "Let me introduce the 25 core roots." },
      { word: "produce", phonetic: "/prəˈdjuːs/", prefix: "pro", pText: "pro-", rText: "duc", literal: "往前引导带出来", meaning: "生产；制作", example: "Code lets us produce HD videos in minutes." },
      { word: "reduce", phonetic: "/rɪˈdjuːs/", prefix: "re", pText: "re-", rText: "duc", literal: "往回拉低缩小", meaning: "减少；降低", example: "Root maps drastically reduce memory load." },
      { word: "deduce", phonetic: "/dɪˈdjuːs/", prefix: "de", pText: "de-", rText: "duc", literal: "从大前提向下推演", meaning: "演绎；推断", example: "From two prefixes, you can deduce ten words." },
      { word: "induce", phonetic: "/ɪnˈdjuːs/", prefix: "in", pText: "in-", rText: "duc", literal: "往里面引导诱发", meaning: "诱发；促使", example: "Smooth pacing induces a deep flow state." },
      { word: "conduct", phonetic: "/kənˈdʌkt/", prefix: "con", pText: "con-", rText: "duct", literal: "把大家引到一起指挥", meaning: "指挥；传导；实施", example: "We conducted a quick usability test." },
      { word: "seduce", phonetic: "/sɪˈdjuːs/", prefix: "dis", pText: "se-", rText: "duc", literal: "领偏离正路带走", meaning: "诱惑；吸引", example: "Don't let flashy effects seduce you from clarity." },
      { word: "abduct", phonetic: "/æbˈdʌkt/", prefix: "dis", pText: "ab-", rText: "duct", literal: "强行带离原地", meaning: "绑架；劫持", example: "The plot begins when the hero is abducted." }
    ]
  },
  {
    id: "cur",
    region: "path",
    root: "cur / curs",
    action: "奔跑",
    enAction: "to run",
    icon: "🏃",
    x: 2115,
    y: 2170,
    words: [
      { word: "occur", phonetic: "/əˈkɜː/", prefix: "ob", pText: "oc-", rText: "cur", literal: "迎面跑进你脑海里", meaning: "发生；浮现", example: "A great idea just occurred to me." },
      { word: "recur", phonetic: "/rɪˈkɜː/", prefix: "re", pText: "re-", rText: "cur", literal: "转一圈又跑回来", meaning: "复发；反复出现", example: "These ten prefixes recur across the whole map." },
      { word: "concur", phonetic: "/kənˈkɜː/", prefix: "con", pText: "con-", rText: "cur", literal: "大家跑到同一个点上", meaning: "同意；同时发生", example: "Both designers concurred on the warm palette." },
      { word: "incur", phonetic: "/ɪnˈkɜː/", prefix: "in", pText: "in-", rText: "cur", literal: "一头跑进麻烦里", meaning: "招致；遭受", example: "Skipping planning may incur extra rework." },
      { word: "excursion", phonetic: "/ɪkˈskɜːʃn/", prefix: "ex", pText: "ex-", rText: "curs", literal: "跑到城外去逛一圈", meaning: "短途旅行；远足", example: "Enjoy a guided excursion across 25 roots." },
      { word: "precursor", phonetic: "/priːˈkɜːsə/", prefix: "pro", pText: "pre-", rText: "curs", literal: "跑在最前面探路的人", meaning: "先驱；前身", example: "Mind maps were a precursor to spatial knowledge bases." },
      { word: "current", phonetic: "/ˈkʌrənt/", prefix: "inter", pText: "—", rText: "cur", literal: "正在奔跑流动的", meaning: "当前的；水流；电流", example: "Check the minimap to see your current view." }
    ]
  },
  {
    id: "grad",
    region: "path",
    root: "grad / gress",
    action: "迈步",
    enAction: "to step",
    icon: "👣",
    x: 1805,
    y: 2620,
    words: [
      { word: "progress", phonetic: "/ˈprəʊɡres/", prefix: "pro", pText: "pro-", rText: "gress", literal: "一步步往前迈进", meaning: "进步；进展", example: "Track your learning progress station by station." },
      { word: "regress", phonetic: "/rɪˈɡres/", prefix: "re", pText: "re-", rText: "gress", literal: "一步步往后退步", meaning: "倒退；退化", example: "Without review, memory starts to regress." },
      { word: "aggressive", phonetic: "/əˈɡresɪv/", prefix: "ad", pText: "ag-", rText: "gress", literal: "大步朝别人逼近过去", meaning: "有进取心的；好斗的", example: "They set an aggressive launch timeline." },
      { word: "congress", phonetic: "/ˈkɒŋɡres/", prefix: "con", pText: "con-", rText: "gress", literal: "众人迈步走到一起", meaning: "代表大会；国会", example: "Delegates gathered for the annual congress." },
      { word: "digress", phonetic: "/daɪˈɡres/", prefix: "dis", pText: "di-", rText: "gress", literal: "脚步岔开偏离主路", meaning: "离题；岔开话题", example: "Let's not digress from the main storyline." },
      { word: "transgress", phonetic: "/trænzˈɡres/", prefix: "trans", pText: "trans-", rText: "gress", literal: "一脚跨过红线边界", meaning: "越界；违背", example: "Good typography knows when to transgress grids." },
      { word: "degrade", phonetic: "/dɪˈɡreɪd/", prefix: "de", pText: "de-", rText: "grad", literal: "往下踩降一个台阶", meaning: "降级；恶化；降解", example: "Vector graphics never degrade when you zoom in." }
    ]
  },
  {
    id: "ven",
    region: "path",
    root: "ven / vent",
    action: "到来",
    enAction: "to come",
    icon: "🚪",
    x: 2425,
    y: 2620,
    words: [
      { word: "invent", phonetic: "/ɪnˈvent/", prefix: "in", pText: "in-", rText: "vent", literal: "走进去撞见新事物", meaning: "发明；创造", example: "They invented a fresh way to teach vocabulary." },
      { word: "prevent", phonetic: "/prɪˈvent/", prefix: "pro", pText: "pre-", rText: "vent", literal: "抢先来到前面挡住", meaning: "预防；阻止", example: "Clear structure prevents cognitive overload." },
      { word: "convene", phonetic: "/kənˈviːn/", prefix: "con", pText: "con-", rText: "ven", literal: "大家一起来到现场", meaning: "召集；集合", example: "The team convened to review the prototype." },
      { word: "intervene", phonetic: "/ˌɪntəˈviːn/", prefix: "inter", pText: "inter-", rText: "ven", literal: "来到两者中间介入", meaning: "干预；调停", example: "You can intervene anytime during the auto-tour." },
      { word: "revenue", phonetic: "/ˈrevənjuː/", prefix: "re", pText: "re-", rText: "ven", literal: "源源不断流回来的钱", meaning: "收入；营收", example: "Digital templates generate recurring revenue." },
      { word: "adventure", phonetic: "/ədˈventʃə/", prefix: "ad", pText: "ad-", rText: "vent", literal: "朝未知迎面而来的事", meaning: "冒险；奇遇", example: "Turn memorizing words into a map adventure." },
      { word: "circumvent", phonetic: "/ˌsɜːkəmˈvent/", prefix: "trans", pText: "circum-", rText: "vent", literal: "绕着圈子走过去", meaning: "规避；绕过", example: "Visual mnemonics circumvent rote repetition." }
    ]
  },

  // ==================== 5. 建造与秩序大陆 (37词) ====================
  {
    id: "struct",
    region: "structure",
    root: "struct",
    action: "建造",
    enAction: "to build",
    icon: "🏛",
    x: 3170,
    y: 1730,
    words: [
      { word: "construct", phonetic: "/kənˈstrʌkt/", prefix: "con", pText: "con-", rText: "struct", literal: "把砖块堆砌到一起建", meaning: "建造；构建", example: "Construct a personal English knowledge graph." },
      { word: "destruct", phonetic: "/dɪˈstrʌkt/", prefix: "de", pText: "de-", rText: "struct", literal: "把建好的向下拆毁", meaning: "破坏；自毁", example: "Old habits must destruct for new ones to grow." },
      { word: "instruct", phonetic: "/ɪnˈstrʌkt/", prefix: "in", pText: "in-", rText: "struct", literal: "在头脑内部搭建知识", meaning: "指导；教导", example: "The guide instructs beginners step by step." },
      { word: "obstruct", phonetic: "/əbˈstrʌkt/", prefix: "ob", pText: "ob-", rText: "struct", literal: "在对面砌堵墙挡路", meaning: "阻塞；妨碍", example: "Popups should never obstruct the map canvas." },
      { word: "reconstruct", phonetic: "/ˌriːkənˈstrʌkt/", prefix: "re", pText: "re-con-", rText: "struct", literal: "重新再建造起来", meaning: "重建；还原", example: "We reconstructed the viral video as a web app." },
      { word: "structure", phonetic: "/ˈstrʌktʃə/", prefix: "inter", pText: "—", rText: "struct", literal: "建造出来的骨架", meaning: "结构；建筑物", example: "Every word has a logical internal structure." },
      { word: "infrastructure", phonetic: "/ˈɪnfrəstrʌktʃə/", prefix: "sub", pText: "infra(下)-", rText: "struct", literal: "建在最底下的基础框架", meaning: "基础设施", example: "Roots are the infrastructure of English." }
    ]
  },
  {
    id: "stat",
    region: "structure",
    root: "stat / stit / sist",
    action: "站立",
    enAction: "to stand",
    icon: "🗽",
    x: 3790,
    y: 1730,
    words: [
      { word: "institute", phonetic: "/ˈɪnstɪtjuːt/", prefix: "in", pText: "in-", rText: "stit", literal: "在里面建立站稳", meaning: "机构；创立", example: "They founded a language research institute." },
      { word: "constitute", phonetic: "/ˈkɒnstɪtjuːt/", prefix: "con", pText: "con-", rText: "stit", literal: "大家共同站成一体", meaning: "构成；组成", example: "25 roots constitute the backbone of this map." },
      { word: "substitute", phonetic: "/ˈsʌbstɪtjuːt/", prefix: "sub", pText: "sub-", rText: "stit", literal: "站在下面随时顶替", meaning: "替代；代替品", example: "Nothing can substitute for active recall." },
      { word: "destitute", phonetic: "/ˈdestɪtjuːt/", prefix: "de", pText: "de-", rText: "stit", literal: "站到一边孤立无援", meaning: "贫困的；缺乏的", example: "The charity supports destitute families." },
      { word: "resist", phonetic: "/rɪˈzɪst/", prefix: "re", pText: "re-", rText: "sist", literal: "站在原地往回顶住", meaning: "抵抗；抗拒", example: "It's hard to resist clicking every node." },
      { word: "insist", phonetic: "/ɪnˈsɪst/", prefix: "in", pText: "in-", rText: "sist", literal: "牢牢站定在立场上", meaning: "坚持；坚决要求", example: "She insisted on checking every phonetic symbol." },
      { word: "persist", phonetic: "/pəˈsɪst/", prefix: "trans", pText: "per-", rText: "sist", literal: "从头到尾一直站着", meaning: "坚持不懈；持续", example: "If you persist for 10 minutes a day, you'll master it." },
      { word: "assist", phonetic: "/əˈsɪst/", prefix: "ad", pText: "as-", rText: "sist", literal: "站到你身旁搭把手", meaning: "协助；帮助", example: "Voice playback assists with pronunciation." }
    ]
  },
  {
    id: "pos",
    region: "structure",
    root: "pos / pon",
    action: "放置",
    enAction: "to place",
    icon: "🧩",
    x: 3480,
    y: 2170,
    words: [
      { word: "compose", phonetic: "/kəmˈpəʊz/", prefix: "con", pText: "com-", rText: "pos", literal: "把元素放到一起组合", meaning: "组成；创作；镇定", example: "Prefixes and roots compose hundreds of words." },
      { word: "expose", phonetic: "/ɪkˈspəʊz/", prefix: "ex", pText: "ex-", rText: "pos", literal: "放到外面亮出来", meaning: "暴露；揭露", example: "Zooming in exposes the hidden logic of words." },
      { word: "impose", phonetic: "/ɪmˈpəʊz/", prefix: "in", pText: "im-", rText: "pos", literal: "硬放到别人头上", meaning: "强加；征税", example: "Don't impose rigid schedules on creative work." },
      { word: "oppose", phonetic: "/əˈpəʊz/", prefix: "ob", pText: "op-", rText: "pos", literal: "放到正对面唱反调", meaning: "反对；对抗", example: "Few educators oppose visual mnemonics." },
      { word: "propose", phonetic: "/prəˈpəʊz/", prefix: "pro", pText: "pro-", rText: "pos", literal: "放到台前供大家讨论", meaning: "提议；求婚", example: "I propose adding a cinematic tour mode." },
      { word: "depose", phonetic: "/dɪˈpəʊz/", prefix: "de", pText: "de-", rText: "pos", literal: "从宝座上放下来", meaning: "罢免；废黜", example: "The council voted to depose the chairman." },
      { word: "dispose", phonetic: "/dɪˈspəʊz/", prefix: "dis", pText: "dis-", rText: "pos", literal: "分开放好或扔掉处理", meaning: "处理；安排；使倾向", example: "Dispose of outdated flashcards." },
      { word: "transpose", phonetic: "/trænˈspəʊz/", prefix: "trans", pText: "trans-", rText: "pos", literal: "跨位置互相调换放置", meaning: "调换顺序；移调", example: "He transposed the melody to a brighter key." }
    ]
  },
  {
    id: "tend",
    region: "structure",
    root: "tend / tens",
    action: "伸展",
    enAction: "to stretch",
    icon: "🏹",
    x: 3170,
    y: 2620,
    words: [
      { word: "extend", phonetic: "/ɪkˈstend/", prefix: "ex", pText: "ex-", rText: "tend", literal: "往外面继续拉长伸展", meaning: "延伸；扩展", example: "You can easily extend this map to 500 words." },
      { word: "intend", phonetic: "/ɪnˈtend/", prefix: "in", pText: "in-", rText: "tend", literal: "心思往某个目标伸展", meaning: "打算；意图", example: "We intend to make learning feel like play." },
      { word: "attend", phonetic: "/əˈtend/", prefix: "ad", pText: "at-", rText: "tend", literal: "把注意力朝那儿伸过去", meaning: "出席；照料；专心", example: "Over 500 learners attended the live workshop." },
      { word: "contend", phonetic: "/kənˈtend/", prefix: "con", pText: "con-", rText: "tend", literal: "双方使劲拉扯较量", meaning: "竞争；主张", example: "Two teams contend for the best design." },
      { word: "pretend", phonetic: "/prɪˈtend/", prefix: "pro", pText: "pre-", rText: "tend", literal: "在前面拉起一块遮羞布", meaning: "假装；佯装", example: "Don't pretend to know a word—click and check." },
      { word: "distend", phonetic: "/dɪˈstend/", prefix: "dis", pText: "dis-", rText: "tend", literal: "向四周撑开膨胀", meaning: "膨胀；扩张", example: "Air caused the balloon to distend rapidly." },
      { word: "tension", phonetic: "/ˈtenʃn/", prefix: "inter", pText: "—", rText: "tens", literal: "绷紧伸展到极致的状态", meaning: "紧张；张力", example: "Clean whitespace relieves visual tension." }
    ]
  },
  {
    id: "form",
    region: "structure",
    root: "form",
    action: "塑形",
    enAction: "to shape",
    icon: "🏺",
    x: 3790,
    y: 2620,
    words: [
      { word: "transform", phonetic: "/trænsˈfɔːm/", prefix: "trans", pText: "trans-", rText: "form", literal: "跨越形态彻底重塑", meaning: "转变；彻底改变", example: "This tool transforms raw text into a visual atlas." },
      { word: "reform", phonetic: "/rɪˈfɔːm/", prefix: "re", pText: "re-", rText: "form", literal: "推倒重新塑形", meaning: "改革；改良", example: "Interactive maps reform how we study English." },
      { word: "inform", phonetic: "/ɪnˈfɔːm/", prefix: "in", pText: "in-", rText: "form", literal: "在脑海里塑出清晰形状", meaning: "通知；告知", example: "Data informs every design decision." },
      { word: "conform", phonetic: "/kənˈfɔːm/", prefix: "con", pText: "con-", rText: "form", literal: "塑成跟大家一样的形状", meaning: "遵守；符合", example: "All badges conform to one direction palette." },
      { word: "deform", phonetic: "/dɪˈfɔːm/", prefix: "de", pText: "de-", rText: "form", literal: "把原本形状压坏变形", meaning: "使变形；毁坏外形", example: "Heat can deform thin plastic sheets." },
      { word: "perform", phonetic: "/pəˈfɔːm/", prefix: "trans", pText: "per-", rText: "form", literal: "从头到尾彻底塑造完成", meaning: "执行；表演；表现", example: "SVG vectors perform smoothly at 60fps." },
      { word: "uniform", phonetic: "/ˈjuːnɪfɔːm/", prefix: "inter", pText: "uni(一)-", rText: "form", literal: "统一成同一种形状", meaning: "统一的；制服", example: "A uniform grid keeps 191 nodes readable." }
    ]
  }
];

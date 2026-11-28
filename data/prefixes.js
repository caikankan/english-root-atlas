// 方向前缀字典：每个前缀绑定统一的方向语义、角度偏置（用于地图节点放射排布）与复古制图配色

export const PREFIXES = {
  in: {
    id: "in",
    forms: ["in-", "im-", "il-", "ir-", "en-"],
    label: "in- / im-",
    direction: "向内 / 进入",
    arrow: "↘",
    angle: 135,
    color: "#0D7377",
    bg: "#E6F4F4",
    desc: "向内部注入、进入或在其中"
  },
  ex: {
    id: "ex",
    forms: ["ex-", "e-", "ef-"],
    label: "ex- / e-",
    direction: "向外 / 出来",
    arrow: "↗",
    angle: -45,
    color: "#C84B31",
    bg: "#FCECE8",
    desc: "由内向外释放、超出或去除"
  },
  re: {
    id: "re",
    forms: ["re-"],
    label: "re-",
    direction: "向回 / 再次",
    arrow: "↩",
    angle: 180,
    color: "#C27D1A",
    bg: "#FDF4E3",
    desc: "往回退、反弹、重复或重新"
  },
  pro: {
    id: "pro",
    forms: ["pro-", "pre-", "pur-"],
    label: "pro- / pre-",
    direction: "向前 / 在前",
    arrow: "→",
    angle: 0,
    color: "#2D6A4F",
    bg: "#E8F4EE",
    desc: "朝前方推进、提前或预先"
  },
  de: {
    id: "de",
    forms: ["de-"],
    label: "de-",
    direction: "向下 / 去除",
    arrow: "↓",
    angle: 90,
    color: "#2B4C7E",
    bg: "#EAEFF7",
    desc: "向下压降、离开或向下剥离"
  },
  sub: {
    id: "sub",
    forms: ["sub-", "suc-", "sup-", "sus-"],
    label: "sub- / sup-",
    direction: "在下方 / 向上托",
    arrow: "⬇",
    angle: 65,
    color: "#3F5185",
    bg: "#ECEFF9",
    desc: "处于下方、从下方支撑或屈服"
  },
  con: {
    id: "con",
    forms: ["con-", "com-", "col-", "cor-", "co-"],
    label: "con- / com-",
    direction: "共同 / 汇聚",
    arrow: "⊕",
    angle: -90,
    color: "#7B2D5F",
    bg: "#F6EAF2",
    desc: "从四周向中心聚拢、一起或完全"
  },
  dis: {
    id: "dis",
    forms: ["dis-", "di-", "dif-", "se-", "ab-", "a-"],
    label: "dis- / ab- / se-",
    direction: "分开 / 离去",
    arrow: "⊘",
    angle: -135,
    color: "#B55233",
    bg: "#FBECE7",
    desc: "向四周散开、分离、偏离或否定"
  },
  trans: {
    id: "trans",
    forms: ["trans-", "per-", "circum-"],
    label: "trans- / per-",
    direction: "跨越 / 穿透",
    arrow: "⇄",
    angle: -20,
    color: "#1D5B9E",
    bg: "#E6F0FA",
    desc: "横跨边界、彻底穿过或环绕"
  },
  ad: {
    id: "ad",
    forms: ["ad-", "ac-", "af-", "ag-", "ap-", "as-", "at-"],
    label: "ad- / at- / ac-",
    direction: "朝向 / 趋近",
    arrow: "↦",
    angle: 25,
    color: "#556B2F",
    bg: "#EFF3E6",
    desc: "朝着目标靠近、附加或加强"
  },
  ob: {
    id: "ob",
    forms: ["ob-", "oc-", "of-", "op-", "contra-"],
    label: "ob- / contra-",
    direction: "对面 / 阻挡",
    arrow: "⊣",
    angle: 155,
    color: "#8C2D2D",
    bg: "#F8E8E8",
    desc: "迎面相对、阻挡、反抗或朝向"
  },
  inter: {
    id: "inter",
    forms: ["inter-", "super-", "post-", "uni-", "other"],
    label: "inter- / super- / 复合",
    direction: "之间 / 之上 / 特殊",
    arrow: "⇅",
    angle: -115,
    color: "#256D85",
    bg: "#E6F2F6",
    desc: "在两者之间、高居其上或特殊复合方向"
  }
};

export const PREFIX_LIST = Object.values(PREFIXES);

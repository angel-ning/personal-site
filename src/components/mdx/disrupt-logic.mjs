// ISOM 5100 Week 6: pure functions shared by the web labs and the README export.
// (1) Disruptive technologies: supply of technology vs market demand, Slides 19–23.
// (2) Putting a number on security risk: SLE / ALE / ROSI, IT Security Slide 24.

// ---------- (1) Disruption trajectories ----------

// Starting points are read off the Slide 19 chart by eye (assumptions); growth rates are the Slide 20 labels.
export const TRAJ_DEFAULT = {
  incStart: 25, incYear: 1978, incGrowth: 40, // 8-inch drives: capacity of an average drive (supply)
  mainStart: 20, mainYear: 1978, mainGrowth: 25, // minicomputer demand: capacity on a median-priced minicomputer
  entStart: 8, entYear: 1980, entGrowth: 50, // 5.25-inch drives (supply)
  newStart: 5, newYear: 1980, newGrowth: 25, // desktop PC demand
};

export const TRAJ_PRESETS = [
  {
    id: "slide20",
    label: "Slide 20 的数字",
    note: "8 英寸技术每年 +40%，小型机需求每年 +25%，5.25 英寸技术每年 +50%。起点是从 Slide 19 的图上目测的（假设）。5.25 英寸在 1987 年前后追上小型机需要的容量，这就是图上红圈的位置。",
    x: TRAJ_DEFAULT,
  },
  {
    id: "slowentrant",
    label: "新技术进步慢一点",
    note: "如果 5.25 英寸每年只进步 30%，它和小型机需求之间的差距要很多年才合上（每年只追 4%），到 1995 年也够不着：在小型机市场上它对 8 英寸构不成威胁，只能留在 PC 市场。",
    x: { ...TRAJ_DEFAULT, entGrowth: 30 },
  },
  {
    id: "hungry",
    label: "主流需求涨得一样快",
    note: "如果小型机厂商每年要的容量也涨 50%，5.25 英寸永远追不上：主流客户一直需要旧技术的性能，就不会被颠覆。颠覆的前提是「技术进步快于客户需求的增长」。",
    x: { ...TRAJ_DEFAULT, mainGrowth: 50 },
  },
];

export const TRAJ_YEARS = { from: 1975, to: 1995 };

// Value of an exponential trajectory in a given year; null before it starts.
export function trajValue(start, startYear, growthPct, year) {
  if (year < startYear) return null;
  return start * Math.pow(1 + growthPct / 100, year - startYear);
}

// First (fractional) year at which line A reaches line B, both exponential; null if never in range.
export function crossYear(aStart, aYear, aG, bStart, bYear, bG, from = TRAJ_YEARS.from, to = TRAJ_YEARS.to) {
  const t0 = Math.max(aYear, bYear, from);
  const a0 = trajValue(aStart, aYear, aG, t0);
  const b0 = trajValue(bStart, bYear, bG, t0);
  if (a0 >= b0) return t0;
  const ga = Math.log(1 + aG / 100);
  const gb = Math.log(1 + bG / 100);
  if (ga <= gb) return null;
  const t = t0 + Math.log(b0 / a0) / (ga - gb);
  return t <= to ? t : null;
}

export function trajectories(x) {
  const years = [];
  for (let y = TRAJ_YEARS.from; y <= TRAJ_YEARS.to; y++) years.push(y);
  const lines = [
    { id: "inc", label: "8 英寸硬盘（供给）", kind: "supply", start: x.incStart, year: x.incYear, g: x.incGrowth },
    { id: "main", label: "小型机需求", kind: "demand", start: x.mainStart, year: x.mainYear, g: x.mainGrowth },
    { id: "ent", label: "5.25 英寸硬盘（供给）", kind: "supply", start: x.entStart, year: x.entYear, g: x.entGrowth },
    { id: "new", label: "台式 PC 需求", kind: "demand", start: x.newStart, year: x.newYear, g: x.newGrowth },
  ].map((l) => ({ ...l, values: years.map((y) => trajValue(l.start, l.year, l.g, y)) }));
  // When the entrant becomes "good enough" for the mainstream market.
  const invade = crossYear(x.entStart, x.entYear, x.entGrowth, x.mainStart, x.mainYear, x.mainGrowth);
  // Gap (ratio) between incumbent supply and mainstream demand in the invasion year: performance oversupply.
  const at = invade ?? TRAJ_YEARS.to;
  const oversupply = trajValue(x.incStart, x.incYear, x.incGrowth, at) / trajValue(x.mainStart, x.mainYear, x.mainGrowth, at);
  // Does the entrant serve its own emerging market from the start?
  const servesNew = trajValue(x.entStart, x.entYear, x.entGrowth, Math.max(x.entYear, x.newYear)) >= trajValue(x.newStart, x.newYear, x.newGrowth, Math.max(x.entYear, x.newYear));
  return { years, lines, invade, oversupply, servesNew };
}

export function trajVerdict(r) {
  if (r.invade === null) return { tone: "safe", head: "到 1995 年都没有交叉：在主流市场不构成颠覆", body: "新技术留在新兴市场。只要它的进步速度不超过主流客户需求的增长，在位者听客户的话就是对的。" };
  const y = Math.floor(r.invade);
  return {
    tone: "flood",
    head: `约 ${y} 年，5.25 英寸硬盘对小型机厂商来说「够用了」`,
    body: `这一年 8 英寸硬盘提供的容量是小型机实际需要的 ${r.oversupply.toFixed(1)} 倍：在位者多给的性能客户不再付钱，于是体积、重量、单价这些新技术本来就占优的维度变成了购买理由（Slide 21）。等两条线相交时，新进入者已经在 PC 市场积累了好几年的规模和经验，在位者再反应已经晚了。`,
  };
}

// Nielsen share of US TV usage (appendix Slide 36) and Slide 35 relative change.
export const NIELSEN_SHARE = {
  months: ["May 2022", "May 2023", "May 2024", "May 2025"],
  rows: [
    { label: "Streaming", values: [31.9, 36.4, 38.8, 44.8] },
    { label: "Cable", values: [36.5, 31.1, 28.2, 24.1] },
    { label: "Broadcast", values: [24.4, 22.8, 22.3, 20.1] },
  ],
};

// ---------- (2) Security risk: SLE / ALE / ROSI ----------

export const ROSI_DEFAULT = { perDay: 400000, days: 5, response: 500000, aro: 0.2, aroLow: 0.1, aroHigh: 0.33, control: 180000, effect: 100 };

export const ROSI_PRESETS = [
  { id: "slide", label: "Slide 24 原例", note: "每天停机损失 $400,000 × 5 天 + $500,000 应对和法律费用；五年一次（ARO 0.2）；控制措施每年 $180,000。课件默认这套措施把损失全部避免（有效性 100%）。", x: ROSI_DEFAULT },
  { id: "half", label: "措施只挡住一半", note: "同样的数字，但备份和分段只能把损失减半（假设）：避免的损失从 $500,000 变成 $250,000，ROSI 从约 178% 掉到约 39%。课件的公式里「loss avoided」不等于 ALE，这一点最容易被忽略。", x: { ...ROSI_DEFAULT, effect: 50 } },
  { id: "rare", label: "二十年一次", note: "如果勒索软件二十年才中一次（ARO 0.05，假设），ALE 只有 $125,000，比措施的年成本还低：只算钱的话这笔投资不划算。这时要靠课件说的「声誉和监管」这类难以定价的损失来做判断。", x: { ...ROSI_DEFAULT, aro: 0.05, aroLow: 0.03, aroHigh: 0.1 } },
];

export function rosi(x) {
  const outage = x.perDay * x.days;
  const sle = outage + x.response;
  const ale = sle * x.aro;
  const avoided = ale * (x.effect / 100);
  const value = x.control > 0 ? (avoided - x.control) / x.control : null;
  const at = (aro) => (x.control > 0 ? (sle * aro * (x.effect / 100) - x.control) / x.control : null);
  // ARO at which the control exactly pays for itself.
  const breakEvenAro = sle > 0 && x.effect > 0 ? x.control / (sle * (x.effect / 100)) : null;
  return { outage, sle, ale, avoided, rosi: value, low: at(x.aroLow), high: at(x.aroHigh), breakEvenAro };
}

export const fmtUsd = (v) => `$${Math.round(v).toLocaleString("en-US")}`;
export const fmtPct = (v) => (v === null || !Number.isFinite(v) ? "—" : `${Math.round(v * 100)}%`);

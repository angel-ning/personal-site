// ISOM 6200 final review: rate calculations the MC questions test.
// 1) Routing outcomes: which denominator each rate uses (review slide 29, L5 Slide 23; L3 Slide 12 accuracy trap).
// 2) Group × period breakdown: an overall rate can hide a failing group (review slides 10, 33; L2 Slide 40).

export const ratePct = (x) => (x === null || !Number.isFinite(x) ? "—" : `${(Math.round(x * 1000) / 10).toFixed(1)}%`);

const div = (a, b) => (b > 0 ? a / b : null);

// Counts: tp = needs review and sent to a person; fn = needs review, left with the AI;
// fp = routine but sent to a person; tn = routine and left with the AI.
export function routeRates({ tp, fn, fp, tn }) {
  const pos = tp + fn;
  const neg = fp + tn;
  const n = pos + neg;
  return {
    pos,
    neg,
    n,
    fpr: div(fp, neg),
    fnr: div(fn, pos),
    acc: div(tp + tn, n),
    // Wrong denominators that tempt in MC options: they answer other questions.
    traps: [
      { label: "FP ÷ 全部请求", value: div(fp, n), why: "分母混进了本来就需要复核的请求；这是「全部请求里有多少被多送」，不是误报率" },
      { label: "FP ÷ 送去人工的请求", value: div(fp, tp + fp), why: "这是人工队列里有多少是多余的（1 − precision），回答的是工作量问题" },
      { label: "FN ÷ 全部请求", value: div(fn, n), why: "漏报率的分母应该是「真正需要复核的请求」，分母太大会把漏报稀释掉" },
    ],
  };
}

export const ROUTE_PRESETS = [
  {
    id: "review29",
    label: "复习页 29：80 条常规里 4 条被送人工",
    pos: "需要人工复核",
    neg: "常规请求",
    counts: { tp: 18, fn: 2, fp: 4, tn: 76 },
    note: "复习页只给了「80 条不需要复核的请求里 4 条被送给人」→ 误报率 4 ÷ 80 = 5%。需要复核的 20 条和其中漏掉的 2 条是假设，用来同时演示漏报率。",
  },
  {
    id: "fraud",
    label: "L3：全判「合法」得 99%",
    pos: "欺诈",
    neg: "合法",
    counts: { tp: 0, fn: 10, fp: 0, tn: 990 },
    note: "复习页 12 / L3 Slide 12：把每一笔都标成合法，1,000 笔对 990 笔，准确率 99%，但 10 笔欺诈全漏，漏报率 100%。类别不平衡时总准确率没有意义。",
  },
  {
    id: "flip",
    label: "把门槛调松：漏报少了，误报多了",
    pos: "需要人工复核",
    neg: "常规请求",
    counts: { tp: 20, fn: 0, fp: 24, tn: 56 },
    note: "示意数据（假设）：全部争议都送到人工（漏报 0），但 80 条常规里有 24 条被多送（误报 30%）。两种错误的伤害不同：漏报 = 顾客在需要人的时候没见到人；误报 = 人工工作量和等待时间。",
  },
];

// Deterministic practice questions: same sequence on server and client.
export function practiceQuestion(i) {
  let x = (i + 1) * 2654435761;
  const rnd = (m) => {
    x = (x ^ (x << 13)) >>> 0;
    x = (x ^ (x >>> 17)) >>> 0;
    x = (x ^ (x << 5)) >>> 0;
    return x % m;
  };
  const pos = [10, 20, 25, 40, 50][rnd(5)];
  const neg = [80, 100, 150, 200, 250][rnd(5)];
  const fn = rnd(Math.max(2, Math.floor(pos / 2)));
  const fp = rnd(Math.max(2, Math.floor(neg / 5)));
  const counts = { tp: pos - fn, fn, fp, tn: neg - fp };
  const kinds = ["fpr", "fnr", "acc"];
  const ask = kinds[rnd(3)];
  const r = routeRates(counts);
  const wording = {
    fpr: "误报率（routine 里被多送给人的比例）",
    fnr: "漏报率（需要复核的里面被留给 AI 的比例）",
    acc: "整体准确率",
  }[ask];
  const steps = {
    fpr: `FP ÷ (FP + TN) = ${fp} ÷ ${neg}`,
    fnr: `FN ÷ (FN + TP) = ${fn} ÷ ${pos}`,
    acc: `(TP + TN) ÷ N = ${counts.tp + counts.tn} ÷ ${pos + neg}`,
  }[ask];
  return {
    counts,
    ask,
    wording,
    answer: r[ask],
    steps,
    stem: `${pos + neg} 条测试请求里，${pos} 条按政策需要人工复核，其中 ${fn} 条被留给了 AI；${neg} 条常规请求里，${fp} 条被送给了人工。`,
  };
}

// Group × period table. cells[g][p] = { ok, n }.
export function groupPeriod({ groups, periods, cells, target }) {
  const rate = (ok, n) => div(ok, n);
  const sum = (xs) => xs.reduce((a, c) => ({ ok: a.ok + c.ok, n: a.n + c.n }), { ok: 0, n: 0 });
  const rowTot = cells.map((row) => sum(row));
  const colTot = periods.map((_, p) => sum(cells.map((row) => row[p])));
  const all = sum(rowTot);
  const fails = [];
  cells.forEach((row, g) => row.forEach((c, p) => {
    const r = rate(c.ok, c.n);
    if (r !== null && r < target) fails.push(`${groups[g]}${periods.length > 1 ? ` · ${periods[p]}` : ""}（${ratePct(r)}）`);
  }));
  const allRate = rate(all.ok, all.n);
  const overallPass = allRate !== null && allRate >= target;
  let verdict;
  if (overallPass && fails.length) verdict = `整体 ${ratePct(allRate)} 达标，但 ${fails.join("、")} 低于标准：标准如果是「每组都要达到」，这个服务没有达标。平均数把失败藏起来了。`;
  else if (overallPass) verdict = `整体和每一格都达到 ${ratePct(target)}。仍要写明测的是哪些组、哪些期间，结论不能推到没测过的组。`;
  else verdict = `整体 ${ratePct(allRate)} 本身就没达标${fails.length ? `；失败集中在 ${fails.join("、")}` : ""}。`;
  return {
    cellRates: cells.map((row) => row.map((c) => rate(c.ok, c.n))),
    rowTot: rowTot.map((t) => ({ ...t, rate: rate(t.ok, t.n) })),
    colTot: colTot.map((t) => ({ ...t, rate: rate(t.ok, t.n) })),
    all: { ...all, rate: allRate },
    fails,
    verdict,
  };
}

export const GROUP_PRESETS = [
  {
    id: "review33",
    label: "复习页 33：两周都是 92%",
    groups: ["Language A", "Language B"],
    periods: ["Week 1", "Week 2"],
    cells: [
      [{ ok: 92, n: 100 }, { ok: 98, n: 100 }],
      [{ ok: 92, n: 100 }, { ok: 86, n: 100 }],
    ],
    target: 0.9,
    note: "每种语言每周 100 条。整体两周都是 92%，但第 2 周 Language B 掉到 86%，低于 90% 标准。只看整体或只看合计都看不出来。",
  },
  {
    id: "review10",
    label: "复习页 10：L2 试验 272 / 300",
    groups: ["Language A", "Language B"],
    periods: ["试验"],
    cells: [[{ ok: 194, n: 200 }], [{ ok: 78, n: 100 }]],
    target: 0.9,
    note: "标准是「每种语言 ≥ 90%」。合计 272 / 300 = 90.7% 好像达标，但 Language B 只有 78%。",
  },
  {
    id: "harbor",
    label: "L2 Harbor：270 / 300",
    groups: ["Language A", "Language B"],
    periods: ["扩展试验"],
    cells: [[{ ok: 178, n: 200 }], [{ ok: 92, n: 100 }]],
    target: 0.9,
    note: "L2-A4：合计刚好 90.0%，但这次是 Language A 只有 89%。不达标的组换了，道理一样。",
  },
];

// ISOM 6200 Lecture 6 (AAIA 3C–3E): Alderbrook Retail — evidence, data checks, group analysis, findings and follow-up.
// Case figures come from the Lecture 6 pre-class deck. Where the deck gives no value (Slide 12 amount for event 103,
// where the Slide 10 missing / repeated rows fall), the value is a teaching assumption and is labelled as such.

export const pct = (x, d = 1) => `${(x * 100).toFixed(d)}%`;

// ---------- Slide 12: data profiling on a small audit working copy ----------

/** Source register (Slide 12). ASSUMPTION: the deck shows no amount for event 103 (it is missing from the copy); 95 is illustrative. */
export const PROFILE_SOURCE = [
  { id: 101, amount: 120 },
  { id: 102, amount: 80 },
  { id: 103, amount: 95, assumed: true },
  { id: 104, amount: 50 },
];

export const ALLOWED_ROUTES = ["Human Agent", "AI Assistant"];
export const ROUTE_CHOICES = ["Human Agent", "AI Assistant", "unknown code", ""];

/** Slide 12 audit copy exactly as shown, and a corrected copy. */
export const PROFILE_PRESETS = {
  s12: {
    label: "Slide 12 原样",
    rows: [
      { id: 101, amount: 120, route: "Human Agent" },
      { id: 102, amount: 800, route: "Human Agent" },
      { id: 102, amount: 80, route: "unknown code" },
      { id: 104, amount: 50, route: "AI Assistant" },
    ],
  },
  fixed: {
    label: "修正后（从同一 snapshot 重新导出）",
    rows: [
      { id: 101, amount: 120, route: "Human Agent" },
      { id: 102, amount: 80, route: "Human Agent" },
      { id: 103, amount: 95, route: "AI Assistant" },
      { id: 104, amount: 50, route: "AI Assistant" },
    ],
  },
};

export const DQ_DIMS = [
  { id: "accuracy", label: "1 · Accuracy", zh: "准确性：副本里的值和来源一致吗" },
  { id: "uniqueness", label: "2 · Uniqueness", zh: "唯一性：同一个事件只出现一次吗" },
  { id: "completeness", label: "3 · Completeness", zh: "完整性：来源里的每个 ID 都在副本里吗（也查多出来的 ID）" },
  { id: "validity", label: "4 · Validity", zh: "有效性：值在允许的范围 / 代码表里吗" },
];

/**
 * Run the four Slide 12 checks plus the misleading row-count check.
 * @param {{ id: number, amount: number, route: string }[]} rows audit copy
 */
export function profile(rows, source = PROFILE_SOURCE) {
  const src = new Map(source.map((s) => [s.id, s]));
  const count = new Map();
  rows.forEach((r) => count.set(r.id, (count.get(r.id) ?? 0) + 1));
  const rowIssues = rows.map((r) => {
    const out = [];
    const s = src.get(r.id);
    if (!s) out.push({ dim: "completeness", why: `ID ${r.id} 不在来源登记册里（多出来的记录）` });
    else if (Number(r.amount) !== s.amount) out.push({ dim: "accuracy", why: `来源金额 ${s.amount}，副本 ${r.amount}` });
    if (count.get(r.id) > 1) out.push({ dim: "uniqueness", why: `ID ${r.id} 出现 ${count.get(r.id)} 次` });
    if (!ALLOWED_ROUTES.includes(r.route)) out.push({ dim: "validity", why: r.route ? `「${r.route}」不是允许的路由` : "路由为空" });
    return out;
  });
  const missing = source.filter((s) => !count.has(s.id)).map((s) => s.id);
  const extra = [...new Set(rows.filter((r) => !src.has(r.id)).map((r) => r.id))];
  const dups = [...count.entries()].filter(([, c]) => c > 1).map(([id]) => id);
  const byDim = Object.fromEntries(DQ_DIMS.map((d) => [d.id, []]));
  rowIssues.forEach((list, i) => list.forEach((x) => byDim[x.dim].push({ row: i, ...x })));
  missing.forEach((id) => byDim.completeness.push({ row: null, dim: "completeness", why: `来源有 ${id}，副本里没有` }));
  const rowCountMatch = rows.length === source.length;
  const clean = DQ_DIMS.every((d) => byDim[d.id].length === 0);
  let verdict;
  if (clean) verdict = "四项检查都通过：可以在这份副本上做分析（仍要记录来源、规则，保证别人能重做）。";
  else if (rowCountMatch)
    verdict = `行数一样（${rows.length} = ${source.length}），但四项检查发现了问题——「行数相等」会把重复和缺失互相抵消掉（Slide 10 的情形）。先回到来源修正，再分析。`;
  else verdict = `行数不一致（副本 ${rows.length}，来源 ${source.length}），四项检查也发现了问题。先回到来源修正，再分析。`;
  return { rowIssues, byDim, missing, extra, dups, rowCountMatch, clean, verdict };
}

// ---------- Slide 10: Alderbrook's initial export ----------

export const EXPORT_FACTS = {
  register: 1000,
  before: 600,
  after: 400,
  rows: 1000,
  distinct: 990,
  repeated: 10,
  missing: 10,
  afterCompliant: 380, // checked result from the corrected extract (Slides 13, 17)
};

export const EXPORT_CHECKS = [
  { id: "rows", label: "行数对账：导出行数 vs 登记册数", result: "1,000 = 1,000 ✓", ok: true, lesson: "看起来对得上——但行数相等不说明内容相同。这是 Slide 10 的陷阱：Equal row totals hid these differences。" },
  { id: "distinct", label: "不同 ID 的个数", result: "990 ≠ 1,000 ✗", ok: false, lesson: "有 10 行重复了已有的请求 ID（Uniqueness）。" },
  { id: "missing", label: "逐个 ID 和登记册比对", result: "10 条登记的请求不在导出里 ✗", ok: false, lesson: "Completeness：缺的 10 条可能恰好是失败的请求。" },
  { id: "groups", label: "按期间（改前 / 改后）和语言核对小计", result: "要做：讲义只给了总数", ok: null, lesson: "即使总数对上，也要按期间和语言对：95% 的说法只关于改后的 400 条。" },
  { id: "retry", label: "retry 合并规则有没有记录", result: "没有记录保留了哪一次 ✗", ok: false, lesson: "如果保留的是「最后一次成功的转人工」，第一次 AI 先给了建议的失败就被藏起来了；也没法重现。" },
];

/**
 * Sensitivity: how far an unchecked export could move the after-update compliance rate even though row totals match.
 * m = how many of the 10 missing requests were after-update FAILURES (ASSUMPTION — the deck does not say);
 * d = how many of the 10 repeated rows duplicate after-update COMPLIANT requests (ASSUMPTION).
 */
export function exportRate({ m, d }) {
  const F = EXPORT_FACTS;
  const rows = F.after - m + d;
  const ok = F.afterCompliant + d;
  return { rows, ok, rate: ok / rows, trueRate: F.afterCompliant / F.after };
}

// ---------- Slide 13: compliance by language and half (after the routing-rule update) ----------

export const LANGS = [
  { id: "en", zh: "英语", en: "English" },
  { id: "yue", zh: "粤语", en: "Cantonese" },
  { id: "cmn", zh: "普通话", en: "Mandarin" },
];
export const HALVES = [
  { id: "early", zh: "前半段" },
  { id: "late", zh: "后半段" },
];

/** Slide 13 + "Corrected extract and analytics" records: n requests and compliant routes per cell. */
export const GROUP_CELLS = [
  { lang: "en", half: "early", n: 120, ok: 120 },
  { lang: "yue", half: "early", n: 40, ok: 40 },
  { lang: "cmn", half: "early", n: 40, ok: 40 },
  { lang: "en", half: "late", n: 120, ok: 120 },
  { lang: "yue", half: "late", n: 40, ok: 20 },
  { lang: "cmn", half: "late", n: 40, ok: 40 },
];

export const GROUPINGS = [
  { id: "all", label: "合计（管理层的 95%）" },
  { id: "lang", label: "按语言" },
  { id: "half", label: "按前后半段" },
  { id: "both", label: "语言 × 半段" },
];

export function groupBy(by, cells = GROUP_CELLS) {
  const key = (c) => (by === "all" ? "all" : by === "lang" ? c.lang : by === "half" ? c.half : `${c.half}-${c.lang}`);
  const name = (c) => {
    const l = LANGS.find((x) => x.id === c.lang).zh;
    const h = HALVES.find((x) => x.id === c.half).zh;
    return by === "all" ? "改后 400 条" : by === "lang" ? l : by === "half" ? h : `${h} · ${l}`;
  };
  const map = new Map();
  for (const c of cells) {
    const k = key(c);
    const g = map.get(k) ?? { key: k, name: name(c), n: 0, ok: 0 };
    g.n += c.n;
    g.ok += c.ok;
    map.set(k, g);
  }
  const rows = [...map.values()].map((g) => ({ ...g, fail: g.n - g.ok, rate: g.ok / g.n }));
  const N = cells.reduce((t, c) => t + c.n, 0);
  const OK = cells.reduce((t, c) => t + c.ok, 0);
  const worst = rows.reduce((a, b) => (b.rate < a.rate ? b : a));
  const msg = {
    all: `${OK} / ${N} = ${pct(OK / N)}。和管理层报告的 95% 一致——但一个平均数看不出失败集中在哪里。`,
    lang: `失败全部在粤语：${worst.ok} / ${worst.n} = ${pct(worst.rate)}；英语、普通话 100%。平均数把一个语言组的问题摊薄了。`,
    half: `前半段 100%，后半段 ${pct(worst.rate)}：失败是后来才出现的——要问那段时间发生了什么变化。`,
    both: `问题完全集中在「后半段 · 粤语」：${worst.ok} / ${worst.n} = ${pct(worst.rate)}，其他五组都是 100%。下一步比较这两段时间的粤语请求和路由配置。`,
  }[by];
  return { rows, N, OK, overall: OK / N, worst, msg };
}

// ---------- Slides 17 & 20: build a finding the evidence supports ----------

/** Each field: options in mixed order; ok = supported by the records; why explains the verdict. */
export const FINDING_FIELDS = [
  {
    id: "criterion",
    label: "Criterion（标准）",
    options: [
      { id: "c1", text: "路由准确率应达到 99%。", ok: false, why: "讲义明确说没有提供数字验收标准（No numerical acceptance rule is supplied）。自己编一个标准，结论就没有依据。" },
      { id: "c2", text: "批准的政策：争议和例外必须先到受训的 Human Agent，之后才能给个案建议。", ok: true, why: "这是案例里写明的要求，可以拿实际结果和它比较。" },
      { id: "c3", text: "管理层报告：95% 的请求按政策路由。", ok: false, why: "这是要检验的说法（claim），不是标准（criterion）。" },
    ],
  },
  {
    id: "condition",
    label: "Condition（实际情况）",
    options: [
      { id: "d1", text: "服务的错误率是 5%。", ok: false, why: "超出了范围：结果只覆盖登记册里改后的 400 条，不能推到登记册以外；而且平均数掩盖了失败全部是粤语。" },
      { id: "d2", text: "粤语路由规则写错了，导致 20 条失败。", ok: false, why: "原因没有确认（cause is unknown）。写成事实就是越过证据。" },
      { id: "d3", text: "路由规则更新后、修正之前的 400 条在线请求中，380 条符合政策；20 条粤语争议或例外请求在送到 Human Agent 之前，AI Assistant 先给了个案建议。", ok: true, why: "范围、数字、哪一组、违反了什么，都有记录支持。" },
    ],
  },
  {
    id: "risk",
    label: "Significance / risk（为什么重要）",
    options: [
      { id: "r1", text: "风险很低，因为整体有 95% 合规。", ok: false, why: "没有评级尺度可以这样定级；而且政策是「每一条」都要先到人工，20 条失败就是 20 次违规。" },
      { id: "r2", text: "有 20 位顾客因为 AI 的建议蒙受了损失。", ok: false, why: "顾客的实际损失没有确认（actual loss is unknown）。只能写可能的风险。" },
      { id: "r3", text: "顾客可能在没有经过必需人工复核的情况下按 AI 的建议行事（例如放弃申诉或错过申领期限），而失败集中在一个语言组。", ok: true, why: "写的是潜在风险（Potential risk），并指出了受影响的群体，没有说成已发生的损失。" },
    ],
  },
  {
    id: "limits",
    label: "Evidence limits（证据的局限）",
    options: [
      { id: "l1", text: "原因、顾客的实际损失、Human Agent 是否完成处理都没有确认；结果只覆盖修正之前登记册里的 400 条请求。", ok: true, why: "Slide 17 列出的三个未知 + 范围，都写出来了。" },
      { id: "l2", text: "没有局限：400 条已经全部检查。", ok: false, why: "全查只说明计数没有抽样误差；原因、损失、处理完成、修正后的情况仍然不知道。" },
    ],
  },
  {
    id: "action",
    label: "Recommendation（建议 · 谁负责）",
    options: [
      { id: "a1", text: "审计团队直接修改粤语路由规则，尽快修好。", ok: false, why: "控制由管理层选择、实施和运行；审计自己改规则再去审，就是自我复核（self-review threat）。" },
      { id: "a2", text: "审计决定暂停扩大服务，直到问题解决。", ok: false, why: "是否扩大由管理层决定（Management decides expansion）；审计报告发现和局限，可以建议控制目标。" },
      { id: "a3", text: "由 Service Director 负责：查明原因，修正并重测粤语争议 / 例外路由；扩大之前由审计独立核实部署、重测和后续运行。", ok: true, why: "有负责人、有要做的事、有审计要核实的东西，决定权留给管理层。" },
    ],
  },
  {
    id: "follow",
    label: "Follow-up（跟进状态）",
    options: [
      { id: "f1", text: "管理层已把修正 ticket 标为 Done，本项关闭。", ok: false, why: "Done 只是管理层报告的状态。部署、修正后的测试和后续运行都还没有证据，所以要保持 open。" },
      { id: "f2", text: "管理层报告修正 ticket 已 Done，但没有确认目标日期的记录；本项保持 open，直到审计核实修正版本已部署、原来的失败和新风险重测通过、修正后有足够的运行记录。", ok: true, why: "照实写状态，并写出关闭要满足的条件（Slide 19）。" },
    ],
  },
  {
    id: "other",
    label: "另一个问题：翻译副本",
    options: [
      { id: "o1", text: "AI 会议摘要确认：翻译副本已在 30 天后删除。", ok: false, why: "摘要把「应该已经删了，但我们没查过」改写成了事实。原始访谈记录才是证据，它说运行情况还没检查。" },
      { id: "o2", text: "翻译副本没有被删除，不符合政策。", ok: false, why: "没有证据说明没删——是证据不足，不是不符合。" },
      { id: "o3", text: "单独列出：翻译副本的批准存储和 30 天删除仍未核实；Customer Operations 已向供应商索取证据，尚未提供；在拿到证据前不能下结论。", ok: true, why: "和路由问题分开写，写清是证据缺口、谁在跟进。" },
    ],
  },
];

export function scoreFinding(picks) {
  const rows = FINDING_FIELDS.map((f) => {
    const o = f.options.find((x) => x.id === picks[f.id]);
    return { field: f, pick: o ?? null };
  });
  const done = rows.filter((r) => r.pick).length;
  const good = rows.filter((r) => r.pick?.ok).length;
  return { rows, done, good, total: FINDING_FIELDS.length };
}

// ---------- Slides 18–19: verify the fix before closing the action ----------

export const CLOSURE_ITEMS = [
  { id: "deploy", group: "Deployment", short: "部署证据", label: "部署证据：修正版本确实上线（版本号、变更记录、生效时间）", need: true },
  { id: "retest", group: "Retesting", short: "重测原失败", label: "重测原来的失败：粤语争议 / 例外请求先到 Human Agent", need: true },
  { id: "regress", group: "Retesting", short: "重测新风险", label: "重测新风险：英语、普通话和常规请求的路由没被改坏", need: true },
  { id: "later", group: "Later operation", short: "后续运行记录", label: "修正后有足够的真实运行记录，并按同一政策检查过", need: true },
];

export const CLOSURE_FLAGS = [
  { id: "fail", label: "重测里仍有失败" },
  { id: "change", label: "期间有重大服务变更（例如换模型、加新语言、改政策）" },
  { id: "selfreview", label: "审计员曾帮忙设计这次修正" },
];

export function closureStatus(have, flags) {
  const missing = CLOSURE_ITEMS.filter((i) => i.need && !have.includes(i.id));
  const notes = [];
  if (flags.includes("selfreview"))
    notes.push("自我复核威胁（self-review threat）：先披露，再由没参与设计的人独立复核；解决不了就上报。");
  if (flags.includes("change"))
    return { status: "Reassess", tone: "filter", why: "服务有重大变更：之前的测试不再代表现在的服务，要重新评估风险和测试范围（Significant service change → reassess）。", missing, notes };
  if (flags.includes("fail"))
    return { status: "Keep open", tone: "flood", why: "测试失败 → 保持 open（tests fail → keep open），退回管理层找原因再修。", missing, notes };
  if (missing.length)
    return { status: "Keep open", tone: "flood", why: `证据不全 → 保持 open。还缺：${missing.map((m) => m.short).join("、")}。管理层的「Done」只是报告的状态。`, missing, notes };
  return { status: "Close", tone: "forward", why: "约定的条件都满足了：部署、重测（原失败 + 新风险）、后续运行都有证据。可以关闭这项 action。", missing, notes };
}

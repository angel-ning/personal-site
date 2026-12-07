// ISOM 5100 Week 7 (course wrap-up): pure functions shared by the web labs and the README export.
// (1) BMW Group (A), Exhibit 8: process economics of the direct-sourcing chain under Status quo,
//     Operating Model 1.0 and 2.0 (case writers' illustrative numbers).
// (2) McKinsey / Lilli: what a 30% cut in research and synthesis time does to one engagement under
//     different pricing models (everything except the 30% is an assumption).
// (3) The final-exam planner: question type → framework → steps → cases to cite.

// ---------- (1) BMW Exhibit 8 ----------

export const FLOW_STEPS = ["1. 创建 RFQ（询价）", "2. 分析报价", "3. 评估风险", "4. 谈判合同"];

// pt = processing time (minutes), wt = waiting time (days), q = quality (%). Exhibit 8, unchanged.
export const FLOW_MODELS = [
  {
    id: "sq",
    label: "现状 Status quo",
    steps: [
      { pt: 3200, wt: 20, q: 96 },
      { pt: 1600, wt: 25, q: 97 },
      { pt: 2400, wt: 20, q: 94 },
      { pt: 3200, wt: 35, q: 98 },
    ],
  },
  {
    id: "om1",
    label: "Operating Model 1.0",
    steps: [
      { pt: 3200, wt: 20, q: 96 },
      { pt: 400, wt: 23, q: 99 },
      { pt: 2400, wt: 20, q: 94 },
      { pt: 3200, wt: 35, q: 98 },
    ],
  },
  {
    id: "om2",
    label: "Operating Model 2.0",
    steps: [
      { pt: 800, wt: 6, q: 98 },
      { pt: 200, wt: 8, q: 99 },
      { pt: 800, wt: 6, q: 96 },
      { pt: 1200, wt: 18, q: 98 },
    ],
  },
];

// runs: Exhibit 8 note 1 (about 2,000 sourcing processes a year). fteHours is my assumption.
export const FLOW_DEFAULT = { runs: 2000, fteHours: 1600 };

// Effective processing time = PT × 1/Q (Exhibit 8 note 4): lower quality means rework.
export function flowTotals(steps, opts = FLOW_DEFAULT) {
  const per = steps.map((s) => {
    const q = Math.min(Math.max(s.q, 1), 100) / 100;
    return { ...s, eff: s.pt / q };
  });
  const pt = per.reduce((a, s) => a + s.pt, 0);
  const eff = per.reduce((a, s) => a + s.eff, 0);
  const wt = per.reduce((a, s) => a + s.wt, 0);
  const yearHours = (eff * opts.runs) / 60;
  const bottleneck = per.reduce((best, s, i) => (s.wt > per[best].wt ? i : best), 0);
  return { per, pt, eff, effHours: eff / 60, wt, yearHours, fte: opts.fteHours > 0 ? yearHours / opts.fteHours : null, bottleneck };
}

export const pctChange = (now, base) => (base ? ((now - base) / base) * 100 : 0);
export const fmtInt = (v) => Math.round(v).toLocaleString("en-US");
export const fmtSigned = (v) => `${v > 0 ? "+" : v < 0 ? "−" : "±"}${Math.abs(v).toFixed(1)}%`;

export function flowCompare(models, opts = FLOW_DEFAULT) {
  const base = flowTotals(models[0].steps, opts);
  return models.map((m) => {
    const t = flowTotals(m.steps, opts);
    return { ...m, t, dEff: pctChange(t.eff, base.eff), dWt: pctChange(t.wt, base.wt) };
  });
}

// Plain-language reading of one design against the status quo.
export function flowVerdict(t, base) {
  const dEff = pctChange(t.eff, base.eff);
  const dWt = pctChange(t.wt, base.wt);
  const head = `处理工时 ${fmtSigned(dEff)}，等待（周期）${fmtSigned(dWt)}`;
  let body;
  if (dEff < -5 && dWt > -15) {
    body = "人省下了时间，但一个询价从开始到签合同还是要等差不多一样久：瓶颈在步骤之间的等待和交接，不在某一步做得慢。这就是案例说的「intelligent islands」。";
  } else if (dWt <= -40) {
    body = "等待时间大幅缩短：只有把步骤之间的交接、审批和排队一起重新设计，周期才会明显变短。这是 Operating Model 2.0 想要的「flow」。";
  } else if (dEff >= -5 && dWt >= -5) {
    body = "几乎没有变化。";
  } else {
    body = "有改善，但还不是系统层面的变化。看看最大的等待在哪一步。";
  }
  return { head, body };
}

// ---------- (2) Lilli: pricing × productivity ----------

// Only `save` (30% less research and synthesis time) comes from the case. Every other number is an
// assumption for one illustrative engagement, chosen so that the baseline margin is plausible.
export const LEV_DEFAULT = {
  jHours: 2000, // junior consultant hours on the engagement
  sHours: 500, // partner / engagement-manager hours
  touch: 60, // % of junior hours that are research, synthesis, drafting (the work Lilli touches)
  save: 30, // % of that time Lilli saves (case)
  reinvest: 0, // % of the saved hours put back into analysis and client time instead of cutting staff
  jCost: 150, // cost per junior hour (US$)
  sCost: 500,
  jRate: 400, // billing rate per junior hour (US$)
  sRate: 1200,
  tool: 20000, // Lilli's cost allocated to the engagement (US$)
  pricing: "hourly", // hourly | fixed
  discount: 0, // % price cut a client demands once it knows the work is AI-assisted (fixed fee only)
};

export function leverage(x) {
  const baseRev = x.jHours * x.jRate + x.sHours * x.sRate;
  const baseCost = x.jHours * x.jCost + x.sHours * x.sCost;
  const touched = (x.jHours * x.touch) / 100;
  const saved = (touched * x.save) / 100;
  const kept = (saved * x.reinvest) / 100;
  const jNow = x.jHours - saved + kept;
  const rev = x.pricing === "hourly" ? jNow * x.jRate + x.sHours * x.sRate : baseRev * (1 - x.discount / 100);
  const cost = jNow * x.jCost + x.sHours * x.sCost + x.tool;
  const grunt = touched - saved; // research, synthesis and drafting still done by hand
  const judgment = x.jHours - touched + kept; // analysis, client work, problem solving
  return {
    base: { rev: baseRev, cost: baseCost, profit: baseRev - baseCost, margin: baseRev ? (baseRev - baseCost) / baseRev : 0, jHours: x.jHours, grunt: touched, judgment: x.jHours - touched },
    now: { rev, cost, profit: rev - cost, margin: rev ? (rev - cost) / rev : 0, jHours: jNow, grunt, judgment },
    saved,
    kept,
  };
}

export const LEV_PRESETS = [
  {
    id: "hourlyCut",
    label: "按小时收费 · 省下的时间直接减人",
    note: "传统的人头 × 小时计费。Lilli 让初级顾问少用 360 小时，账单也少了 360 小时：效率越高，收入越少。这是「leverage 模式」和 AI 的根本冲突。",
    x: { ...LEV_DEFAULT },
  },
  {
    id: "fixedCut",
    label: "固定费用 · 减人",
    note: "按项目收固定费用：客户付的钱不变，省下的成本变成利润。前提是客户不知道或不在乎工作量变少了。",
    x: { ...LEV_DEFAULT, pricing: "fixed" },
  },
  {
    id: "fixedSqueeze",
    label: "固定费用 · 客户要求降价 15%",
    note: "客户自己也在用 GenAI，知道初稿和研究变便宜了（案例：clients began to question what exactly they needed consultants for）。降价 15% 后，利润比不用 Lilli 还低：省下的钱被客户拿走了。",
    x: { ...LEV_DEFAULT, pricing: "fixed", discount: 15 },
  },
  {
    id: "reinvest",
    label: "省下的时间全部投回分析和客户",
    note: "团队不变，省下的时间用来做更深的分析、多和客户交流。成本多了工具费，钱上没有好处；好处是质量和初级顾问做「判断型」工作的时间（学徒制）多了。要客户愿意为更好的结果付钱才划算。",
    x: { ...LEV_DEFAULT, pricing: "fixed", reinvest: 100 },
  },
];

export const fmtUsdK = (v) => `${v < 0 ? "−" : ""}$${fmtInt(Math.abs(v) / 1000)}k`;
export const fmtPct1 = (v) => `${(v * 100).toFixed(1)}%`;

export function leverageVerdict(r) {
  const d = r.now.profit - r.base.profit;
  const head = d >= 0 ? `这个项目的利润多了 ${fmtUsdK(d)}` : `这个项目的利润少了 ${fmtUsdK(-d)}`;
  const learn = r.now.judgment - r.base.judgment;
  const body =
    learn > 0
      ? `初级顾问做判断型工作的时间多了 ${fmtInt(learn)} 小时：学徒制得到加强。`
      : "初级顾问做判断型工作的时间没有增加；手工研究和起草的时间减少了，以前在这些工作里「边做边学」的机会也少了，要另外设计培养方式。";
  return { head, body };
}

// ---------- (3) Exam planner ----------

export const EXAM_TYPES = [
  {
    id: "invest",
    label: "要不要投资 / 升级",
    module: "To IT or not to IT",
    signals: "Should the company invest in / upgrade / adopt …? Is it worth it? 有人提议上一个新系统或新技术。",
    framework: "Business model → IT alignment → 每个提议的价值、成本（一次性 + 持续）、风险 → 建议 + 应急计划。动笔前先问四个 Right：Right problem? Right fix? Right return? Right time?",
    steps: [
      "公司靠什么赢（Business / Customer / Supply chain / IT 四个维度），用数字说明它跑得好不好",
      "现在的 IT 怎样支持关键流程：优势、够用还是瓶颈（不要用「旧」或「便宜」判断）",
      "提议解决的是不是真问题：先诊断症状背后的原因，IT 不一定是答案",
      "价值能量化就量化；成本算上持续支持（常常是决定性的）；有没有伤害商业模式的副作用",
      "明确建议（可以有条件），加应急计划或「什么情况下重新考虑」",
    ],
    cases: [
      ["Zara", "Features ≠ value；维持简单的 POS + 应急计划"],
      ["LearnSphere", "信息问题 ≠ 系统问题；CRM 解决不了所有问题"],
      ["BMW / McKinsey", "新技术的价值在哪一层：任务、流程还是商业模式"],
    ],
    pitfalls: "「技术旧了就该换」；只算一次性成本；套用「大公司都有」；不表态；把结局当因果。",
    template: "Before investing, the firm should be clear that it has the right problem, the right fix, the right return and the right timing. [Company] competes on [X]; its current IT supports this by [Y]. The proposal would deliver [value] but costs [one-off + ongoing] and risks [side effect]. I recommend [decision], with [contingency / trigger for review].",
  },
  {
    id: "implement",
    label: "实施挑战",
    module: "Implementing IT",
    signals: "What challenges will the company face in implementing …? Highlight the implementation challenges. 系统已经决定要上。",
    framework: "Structure / Complexity / People / Process 四个标题，每点扣住案例事实，讲清因果，最后简短说怎么应对。",
    steps: [
      "Structure：决策权、汇报线、信息流向怎么变，谁的权力变大或变小",
      "Complexity：技术、规模、集成、性能要求、推广范围",
      "People：谁会抵触、为什么（失去了什么）；技能和培训；外部利益相关方",
      "Process：哪些流程要端到端重做；数据定义和标准要统一",
      "应对：高层支持、让受影响的人参与设计、重新定义中层角色、培训、分阶段推广",
    ],
    cases: [
      ["OTISLINE", "派工权收归中央，中层失去信息中转角色"],
      ["Rexel", "country manager 的阻力来自失去自主权"],
      ["Zimmer Biomet", "培训出勤 ≠ 能力"],
    ],
    pitfalls: "只写技术；写成「员工会有阻力」这种空话；把 People 和 Structure 混在一起。",
    template: "Structure. The system centralises [function] … Complexity. [Scale / integration / performance] … People. [Group] will resist because [what they lose] … Process. [Processes] must be redesigned end to end … Management response (briefly): …",
  },
  {
    id: "governance",
    label: "统一还是本地",
    module: "IT Governance",
    signals: "HQ wants one global platform; subsidiaries / countries want their own tools. 集团和子公司谁说了算。",
    framework: "需要跨单位比较、共享或整合的东西统一；只影响本单位、要贴近市场的东西下放（federated：核心统一、细节配置）。谁得益、谁付转换成本，HQ 出钱换同意；先易后难。",
    steps: [
      "列出统一的好处（数据可比、内部流动、议价、安全）和本地的理由（法规、语言、市场差异）",
      "逐项分：哪些是核心（统一），哪些是配置（本地）",
      "谁付转换成本、谁得到好处；用条件换同意（资金、过渡期、本地需求进路线图）",
      "推广顺序：先从最容易、收益最明显的单位开始，fit-gap 分析",
      "治理机制：谁批准例外，怎样衡量",
    ],
    cases: [
      ["Rexel", "8 个 ATS + Excel → SmartRecruiters：有条件采用"],
      ["McKinsey", "强制使用 Lilli 还是靠激励和同伴压力"],
    ],
    pitfalls: "只站 HQ 一边；忽略本地的转换成本和激励；「一刀切」或「完全放任」。",
    template: "The decision is not global versus local but which elements must be common. Items that must be compared or shared across units — [X] — should be standardised; items that reflect local markets — [Y] — should be configurable. HQ should fund the switching cost and phase the roll-out starting with [unit].",
  },
  {
    id: "sourcing",
    label: "外包 / 云 / 供应商",
    module: "Outsource or Internally",
    signals: "Should we outsource / move to the cloud / leave the cloud / change vendor / rely on a neocloud?",
    framework: "六步：战略价值 → 依赖关系 → 全成本（TCO） → 供应商处境 → 留下什么 → 退路。按 workload 拆开，控制权换速度，防 lock-in。",
    steps: [
      "这项活动是差异化来源还是通用职能",
      "画出依赖：谁掌握客户、数据、接口和关键技能",
      "算全成本：转换、协调、运行、退出，不只是报价",
      "供应商的处境：财务、我们对它重不重要、能不能给到资源",
      "留下决策权、架构、供应商管理能力和数据；写好退出条款和可移植性",
    ],
    cases: [
      ["37signals", "需求稳定才值得出云；按 workload 出"],
      ["Method", "在交界处加中间层，拿回集成的控制权"],
      ["Cohere", "按 workload 组合两家算力，留退路"],
      ["Cathay", "先建治理和整合能力，再扩大供应商"],
    ],
    pitfalls: "只比标价；二选一而不拆开；忘了退出成本和数据归属。",
    template: "Outsourcing [activity] makes sense only if it is not a source of differentiation. The full cost, including switching, coordination and exit, is [X]. I recommend [option] for [workloads], while retaining [architecture / data / vendor management] and negotiating [exit clauses].",
  },
  {
    id: "select",
    label: "系统选型 / 财务规划",
    module: "Financial Planning",
    signals: "Which system / vendor should we choose? Compare these quotes. Write the business case.",
    framework: "TCO（一次性 + 年数 × 每年）对照预算；功能贴合度；组织有没有能力用好；ERP 的四个决策（供应商和模块 · 配置 · 增强和修改 · 项目执行）；尽量少定制（clean core）。",
    steps: [
      "把每个方案的一次性和持续成本列出来，算同样年数的 TCO",
      "功能和流程的贴合：哪些靠配置，哪些要加代码",
      "组织能力：有没有 IT 团队、谁来维护、顾问的利益",
      "风险和合规（数据保护、供应商稳定性）",
      "选一个，写出成功条件（分阶段、合同条款、内部负责人、何时复评）",
    ],
    cases: [
      ["CO7", "没有 IT 团队 → 选不需要技术的方案；报价都来自 Odoo 伙伴"],
      ["LearnSphere", "business case 里的四个陷阱"],
    ],
    pitfalls: "只比软件许可费；让顾问告诉你需要什么；大量定制去迁就旧流程。",
    template: "Over three years, option [A] costs [X] against a budget of [Y]. It fits [processes] through configuration, needs [Z] customisation, and can be run by [who]. I recommend [A], provided that [conditions].",
  },
  {
    id: "project",
    label: "项目失控",
    module: "Managing Projects",
    signals: "The project is late / over budget; users keep adding requests; how should the PM respond?",
    framework: "三阶段（Initiation → Planning → Monitoring & Control）；Scope 和 WBS；估算（Delphi、FPA、经验）；集成变更控制（ICCP + CAB）；用户参与 ≠ 有求必应。",
    steps: [
      "诊断：症状（延期、超支、抱怨）vs 原因（没有范围控制、估算偏低、没有变更流程）",
      "把变更收进 ICCP：RFC → 影响分析 → CAB 决定 → 更新基线",
      "重新估算剩余工作，至少用两种方法",
      "选项：砍范围 / 分期（MVP）/ 加时间和预算，说清代价",
      "沟通：发起人、用户代表、技术团队",
    ],
    cases: [
      ["HRBPS", "22 个增强、没有 ICCP，项目经理一个人扛"],
      ["NetDynamic × SodaStream", "全球标准 vs 本地特色，分阶段上线"],
    ],
    pitfalls: "只怪用户；直接加人（Brooks 定律）；没有书面的变更记录。",
    template: "The root cause is not the users' requests but the absence of change control. Every request should go through an RFC assessed for cost, schedule and risk by a change board chaired by the sponsor. I recommend freezing scope for release 1 and moving [N] enhancements to release 2.",
  },
  {
    id: "golive",
    label: "上线 / 回滚",
    module: "Implementing IT",
    signals: "Should we go live / delay? After go-live, problems appear: fix, work around or roll back?",
    framework: "上线前：事先约定 go / no-go 标准（端到端演练、能力测评，不是培训出勤）。上线后：先把症状按根因分类（软件、配置、数据、接口、流程、用户），再选修复 / 受控绕过 / 回滚；回滚是一次没演练过的新切换。",
    steps: [
      "推迟和上线各自的代价（两边都有成本）",
      "就绪的证据：技术、数据、用户、应急方案",
      "上线后：指挥中心、每日指标、独立诊断（各方说法都对自己有利）",
      "给最关键的业务开受控的手工通道：有记录、有负责人、有截止日期",
      "写清什么证据会让你改为回滚",
    ],
    cases: [
      ["Zimmer Biomet", "SAP S/4HANA 7 月 4 日上线，修复 + 保护优先订单"],
      ["SodaStream", "big bang vs phased"],
    ],
    pitfalls: "把回滚当成安全选项；用培训签到证明就绪；手工绕过没有边界。",
    template: "Rolling back is itself an unrehearsed cutover. I recommend stabilising on the new system, opening a controlled manual channel for priority orders, and classifying every incident by root cause. We would roll back only if [evidence].",
  },
  {
    id: "security",
    label: "安全",
    module: "Securing IT",
    signals: "A breach / ransomware attack; the board asks how much to spend on security; pay the ransom?",
    framework: "ALE = SLE × ARO，ROSI = (避免的损失 − 成本) ÷ 成本；成熟度阶梯（补丁、MFA、测试过的备份、资产清单先做）；Prevention / Detection / Remediation / Assessment；事件响应六阶段和头 24 小时；事先的准备决定能不能拒付。",
    steps: [
      "评估风险：资产、威胁、可能性和损失（用区间）",
      "按阶梯：第一级有缺口就先补第一级",
      "事件中：一个负责人、保留证据、带外沟通、记录每个决定",
      "法规时钟（GDPR 72 小时、香港 Cap. 653 的 12 / 48 小时）",
      "付不付赎金：备份、法律、再次被盯上、信任",
    ],
    cases: [
      ["Norsk Hydro", "拒付 + 公开，靠备份和手工运营"],
      ["Equifax", "补丁 3 月就有，5 月被入侵"],
    ],
    pitfalls: "把 ALE 当成避免的损失；先买高级工具；「我们太小不会被盯上」。",
    template: "Security spending should follow risk, not last year's budget. The expected annual loss is [SLE × ARO]. Because foundations — patching, MFA, tested backups, asset inventory — are missing, the first [X] should go there before advanced detection.",
  },
  {
    id: "disrupt",
    label: "颠覆性技术",
    module: "Disruptive Technologies",
    signals: "A start-up offers a cheaper, simpler product; our best customers are not interested. Is it a threat?",
    framework: "三个问题：主流客户眼里是不是更差？在另一个维度更好、有新兴市场？进步是不是快于需求？看轨迹不看快照。应对：内部变革 / 独立子公司 / 收购。",
    steps: [
      "用三个问题判断是不是 Christensen 意义上的颠覆",
      "「最好的客户不要」正是陷阱（8 英寸硬盘、有线电视）",
      "估计两条轨迹：技术进步速度 vs 主流需求增长",
      "选应对方式，给新业务不同的考核标准和成本结构",
      "监测指标：什么时候它「够用了」",
    ],
    cases: [
      ["硬盘 8\" vs 5.25\"", "听主流客户的话而失败"],
      ["流媒体 vs 有线电视", "Disney+：反应是可能的，代价很高"],
    ],
    pitfalls: "把「技术很新」当成颠覆；看某一年的快照；让新业务按老业务的毛利标准竞争资源。",
    template: "By Christensen's test the product is disruptive: it is worse on [mainstream dimension], better on [new dimension] valued by [new market], and improving faster than mainstream demand. The bank should not dismiss it because its best clients reject it; it should [independent unit / acquisition] with its own targets.",
  },
  {
    id: "emerging",
    label: "新兴机会 / AI 转型",
    module: "Emerging Opportunities",
    signals: "Should we scale GenAI / agents? Lead or wait? Redesign the operating model? Commercialise an internal AI tool?",
    framework: "① 价值在哪一层：任务（copilot）→ 流程（agent + 重新设计）→ 商业模式；② 先删除、再优化、最后自动化（BMW 借 TPS）；③ 时机：领先 vs 跟随，看组织承载力和竞争压力；④ 采用就是变革管理；⑤ 内部能力还是对外产品：会不会把自己的核心价值商品化。",
    steps: [
      "现在的成果停在哪一层（采用率 ≠ 业务影响）",
      "瓶颈是任务本身慢，还是步骤之间的等待、交接、审批",
      "要的组织变化：角色、治理、考核、学徒制",
      "时机和顺序：在哪个价值流先做灯塔，什么条件扩大",
      "商业模式：客户到底为什么付钱（洞见、执行还是工具）",
    ],
    cases: [
      ["BMW", "intelligent islands → Operating Model 2.0，和 Neue Klasse 抢资源"],
      ["McKinsey Lilli", "内部能力 vs 选择性商业化；金字塔和学徒制"],
    ],
    pitfalls: "用工具数量和使用人数证明成功；只自动化现有流程；把效率当作唯一目标；忽略人和定价。",
    template: "Adoption is not impact. The tools have accelerated individual tasks, but the bottleneck is [handoffs / approvals / pricing]. I recommend [redesign one value stream end to end / keep Lilli internal while piloting with selected clients], with [stage gates, governance, metrics].",
  },
];

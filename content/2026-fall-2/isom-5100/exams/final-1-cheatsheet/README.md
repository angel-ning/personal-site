---
title:
  en: "Final Review · Cheat Sheet: Question Types and Answer Paragraphs (ISOM 5100)"
  zh: "期末总复习 · Cheat Sheet：题型分类 + 标准答题段落（ISOM 5100）"
summary:
  en: "Open-book cheat sheet organised by question type, not by lecture. Part 1 sorts the likely exam questions into twelve types plus the essay; for each type it lists the signal words, the questions to think through, the evidence to look for in a new case, the answer structure and fill-in English model paragraphs. Part 2 is an English phrase bank for non-native writers. Concepts and case details by lecture are on the separate concept page."
  zh: "开卷考试用的 cheat sheet，按题型而不是按讲组织。第一部分把可能考的题分成 12 类加论述题：怎么认出题型、要想清楚的问题、去新案例里找哪些证据、答题结构、可以填空的英文标准段落。第二部分是给非英语母语者的英文表达库。每讲的概念和案例细节在单独的「概念全解析」页。"
date: 2026-12-12
tags: [FinalReview, CheatSheet, OpenBook, Cases, Frameworks, AnswerTemplates]
---
# ISOM 5100 期末 Cheat Sheet

**怎么用**：① 读题，先判断它问的是哪一类决定（题型总表）；② 翻到那个题型，按「找证据」清单在新案例里划线；③ 用「标准段落」填空，最后一句引用课上的案例；④ 需要概念、数字和案例细节时，翻[概念全解析](../final-3-concepts/)。

> **标记**：【课堂】= 老师课件（含新增的案例讨论课件）里的结论，考试最安全的说法；【我】= 我自己的分析或推断。两者不一致的地方已经按【课堂】改过。
>
> 配套：[指南解读和样题答案](../final-0-guide/) · [短案例逐个练 + 模拟考](../final-2-drills/) · [概念全解析（每个概念的要点和相关案例）](../final-3-concepts/)

## 本页大纲

- **一、题型 → 证据 → 标准段落**：[题型总表](#b0-题型总表先认出题目在问哪一类决定) · [Q1 实施挑战](#q1-新系统的实施挑战--冲击otisline-型) · [Q2 要不要投资](#q2-要不要投资这个-it-系统zara--learnsphere-型) · [Q3 选方案](#q3-选哪个系统--方案--自建还是买co7-型) · [Q4 治理](#q4-it-治理--总部-vs-本地rexel-型) · [Q5 云](#q5-上云--出云--选哪种云37signals-型) · [Q6 外包](#q6-外包--供应商策略海军martinairmethodcathay-型) · [Q7 项目](#q7-项目失控--重来会怎么做hrbps-型) · [Q8 ERP 实施](#q8-erp--大系统怎么实施hersheybcclevisnetdynamic-型) · [Q9 上线危机](#q9-上线后出问题修--绕--回滚zimmer-型) · [Q10 安全](#q10-安全投资--安全事件equifaxhydro-型) · [Q11 颠覆](#q11-颠覆性技术硬盘型) · [Q12 AI](#q12-新兴技术--ai-转型bmwmckinsey-型) · [论述题](#q13-type-ii-论述题300-词)
- **二、英文表达库**：[句型](#c1-按功能分的句型) · [词汇](#c2-常用词中英对照) · [写作规则](#c3-非母语写作的六条规则)

---

# 一、题型 → 证据 → 标准段落

每个题型都按同样的五块：**认题型**（题目里的信号词）→ **要想清楚的问题** → **去新案例里找的证据**（读案例时划线）→ **答题结构** → **标准段落**（方括号 \[ ] 处换成新案例的事实）。

**所有短案例题的通用骨架（约 250 词）**：① 一句诊断：核心问题是什么、用哪个框架（约 30 词）→ ② 两到三个要点，每点「案例事实 → 为什么是问题 → 后果」（约 160 词）→ ③ 明确的建议：谁、做什么、在什么条件下（约 40 词）→ ④ 一句引用课上案例（约 20 词）。**不要复述案例，要用案例的事实做证据。**

## B0 题型总表：先认出题目在问哪一类决定

| #       | 题目常见问法                                                                                                           | 主题（哪一讲）       | 主框架                                       | 引用案例                                 |
| ------- | ---------------------------------------------------------------------------------------------------------------- | ------------- | ----------------------------------------- | ------------------------------------ |
| **Q1**  | What challenges will X face in implementing…? / Evaluate the impact of the new system / Who will resist and why? | 实施挑战（L1）      | Structure / Complexity / People / Process | **OTISLINE**                         |
| **Q2**  | Should X invest in / upgrade / buy…? / Is this system the right solution?                                        | 要不要投资（L1、L2）  | Zara 三问；四道关                               | Zara · **LearnSphere**               |
| **Q3**  | Which option would you recommend? / Build or buy?                                                                | 选方案（L4）       | 问题四分类；TCO；Build vs Buy 六标准；加权打分           | **CO7**                              |
| **Q4**  | What are the IT governance problems? / How should decisions be made? / HQ vs local                               | 治理（L2）        | 集中 / 分权 / federated；用条件换同意                | **Rexel**                            |
| **Q5**  | Should X move to / leave the cloud? / Which cloud model?                                                         | 云（L2）         | Workload fit 二维图；TCO 公式；服务和部署模型           | **37signals** · Cohere               |
| **Q6**  | Should X outsource…? / One vendor or many? / How to manage the vendor?                                           | 外包（L3、L4）     | 六步；留决策权、放手做法；两阶段                          | 海军 · Martinair · Method · **Cathay** |
| **Q7**  | What went wrong? / What would you have done differently?                                                         | 项目管理（L5）      | 三阶段；scope + WBS；估算三法；ICCP                 | **HRBPS** · Revlon                   |
| **Q8**  | How should X implement the ERP? / Big bang or phased?                                                            | ERP 实施（L4、L5） | 四个 ERP 决策；改流程还是改软件；分阶段                    | Hershey · BCC · Levi's · NetDynamic  |
| **Q9**  | The go-live failed: fix, work around or roll back?                                                               | 上线危机（L6）      | 三选项利弊；四种陷阱；承诺升级                           | **Zimmer** · Rich-Con                |
| **Q10** | Where should X spend its security budget? / How to respond to the attack? / Pay the ransom?                      | 安全（L5、L6）     | 阶梯；ALE / ROSI；IR 六步                       | Equifax · **Hydro**                  |
| **Q11** | Is this technology disruptive? How should the incumbent respond?                                                 | 颠覆（L6）        | Christensen 三问；三种应对                       | 硬盘 · Lilli                           |
| **Q12** | Should X commit to AI now? / How to drive adoption? / How will the organisation change?                          | 新兴技术（L7）      | 价值三层；hype cycle；相关方；六步采用                  | **BMW** · **McKinsey**               |

**一句话原则**：看题目问的是**哪个决定**，不要看案例里出现了什么技术。例如案例里有 ERP，但题目问「总部和各国谁决定」→ 是 Q4，不是 Q8。

---

## Q1 新系统的实施挑战 / 冲击（OTISLINE 型）

**认题型**：*What are the challenges of implementing…? · Evaluate the impact of the new system on the company · Who will resist / support it and why?*

**要想清楚的问题**：信息和决策权从谁手里移到谁手里？谁的表现会被看见？公司有没有驾驭这种技术的经验？哪些岗位会变或消失？流程和数据定义要怎么改？

**去案例里找的证据**：

- 以前谁掌握信息、怎么往上报（手工、按要求才报）→ Structure
- 新系统让谁能直接看到什么（总部、自动上报、仪表盘）→ Structure / People
- 公司规模、地点数、用户数、数据源数量、响应时间要求；公司以前的技术水平 → Complexity
- 谁的工作被系统替代（汇总、派工、报告）；谁会被暴露；谁要重新培训 → People
- 哪些步骤被集中、自动化或取消；有没有不统一的定义 → Process

**答题结构**：一句诊断（挑战主要是组织的）→ 四个小标题各 40–50 词 → 一句对策 → 一句引用。

**标准段落**：

> Although \[the new system] is technically \[simple / proven], its main challenges are organisational rather than technical. I use the Structure, Complexity, People and Process framework.
>
> **Structure.** The system moves \[information / decisions such as dispatching] from \[local branches] to \[a central unit]. Information will now flow top-down instead of bottom-up, so \[middle managers] lose their role as gatekeepers and the hierarchy is likely to become flatter.
>
> **Complexity.** \[Company] has little experience with \[this kind of technology]. The system must \[connect N data sources / serve N sites / respond within N seconds], so a failure at the centre could stop the whole operation.
>
> **People.** \[Group A] will resist because the system exposes their performance: they can no longer \[filter or delay bad news]. \[Group B] may lose their jobs, because the system takes over \[their reporting task]. Staff in \[function] will need retraining.
>
> **Process.** \[The old process] must be redesigned: \[step] is now done centrally, and \[key terms such as "callback"] need one definition across all units.
>
> Managers, not the IT team, must own these issues: they should redefine \[middle managers'] roles, involve \[branches] in the design, train users and roll out the system in phases. As in OTISLINE, a system that makes performance transparent will be resisted by those who benefited from opacity.

**常见错误**：只写技术问题；把 Structure 和 People 混在一起；只说「需要沟通和培训」，没说**谁、为什么**抵触。

---

## Q2 要不要投资这个 IT 系统（Zara / LearnSphere 型）

**认题型**：*Should X upgrade / invest in / implement \[system]? · Is \[system] the right solution to the problem? · Evaluate the business case.*

**先分清是哪一种**：业务运转良好、有人提议升级 → **Zara 型**；业务出了问题、有人提议用系统解决 → **LearnSphere 型**。

**要想清楚的问题**：

- Zara 型：升级能带来**额外**价值吗？不升级的风险是什么？这个风险能不能用便宜的办法缓解？
- LearnSphere 型：知道问题的原因吗？系统针对的是不是那个原因？收益的假设从哪里来？上一个系统稳定了吗？

**去案例里找的证据**：

- 商业模式靠什么赚钱、靠什么竞争（速度、价格、复购）
- 量化的症状（从 X 降到 Y）；谁对原因有不同说法（高管各有诊断 = 原因未知）
- 系统的功能清单 vs 真正的问题：哪些问题它**碰不到**
- 成本：一次性 + 每年；收益的假设（来自供应商的其他客户？）；回本期
- 时机：最近上了几个系统、是否稳定、数据是否分散、员工有没有余力

**答题结构**：一句判断（先诊断再买）→ 按四道关各写一段（Zara 型改为「价值 / 风险 / 缓解」）→ 建议（现在不买 / 小范围试点 + 条件）→ 引用。

**标准段落（LearnSphere 型）**：

> \[Company] should not approve \[the system] yet. I test the proposal against four gates: right problem, right fix, right return and right time.
>
> **Right problem.** The problem is real and measured: \[metric] fell from \[X] to \[Y], and \[another metric] rose from \[A] to \[B]. However, these are symptoms. The managers give \[three] different explanations, which shows that the cause is still unknown.
>
> **Right fix.** The causes could lie in \[the market, marketing, course / product design, support or systems]. \[The system] addresses only \[one cause, such as fragmented follow-up]; it does little for \[the other causes]. Cheaper, non-IT fixes, such as \[surveying customers who left or redesigning onboarding], should come first.
>
> **Right return.** The system costs \[X] in the first year and \[Y] a year afterwards. The benefits depend on \[an assumption taken from the vendor's other clients]. In the middle scenario, payback takes \[N] years, which is too long.
>
> **Right time.** \[The last system, e.g. the new LMS] has not yet stabilised, and \[staff / data] cannot absorb another change.
>
> I therefore recommend diagnosing the real causes first, letting \[the last system] settle, and re-running the gates in \[six months]. If the diagnosis shows that \[follow-up] is the main cause, a limited pilot would be justified. As LearnSphere showed, a firm should fix serious problems before chasing new opportunities.

**标准段落（Zara 型，替换中间部分）**：

> \[Company]'s business model depends on \[speed / scarcity / low cost], and its current IT already supports it: \[daily sales data / simple ordering]. The question is whether \[the upgrade] adds extra value. \[Feature A] would \[benefit], but \[the business decision is made by people, not the system]. The main risk of not upgrading is \[the old platform losing support]. This risk can be managed with a contingency plan: \[stock spare parts, plan a migration path, use the new system only in new stores]. I recommend keeping the current system, because features are not value; as Zara showed, IT should be as much as you must and as little as you may.

---

## Q3 选哪个系统 / 方案 / 自建还是买（CO7 型）

**认题型**：*Which option would you recommend? · Should X build or buy? · Justify your choice in N words.*

**要想清楚的问题**：哪些问题是系统能解决的，哪些是流程、人和文化的问题？三年总成本是多少？公司有没有能力维护？员工主记录放在哪里？

**去案例里找的证据**：

- 问题清单 → 分成 IT 系统 / 流程 / 人 / 文化四类
- 每个方案的一次性费用、每年费用（用户数、按期收费）、维护工时 → 算三年 TCO
- 公司有没有 IT 人员；领导的 IT 经验；员工对变化的态度
- 哪个系统已经有员工数据；方案之间能不能集成；会不会重复录入
- 预算上限；谁报的价（报价方是不是利益相关的供应商）

**答题结构**：问题分类（系统只能解决一部分）→ 选择标准（说出权重）→ 比较两三个主要方案 → 建议 + 最大弱点 + 什么情况下改选 → 引用。

**标准段落**：

> \[Company]'s problems fall into four groups: system problems (such as \[scattered data and double entry]), process problems (\[no KPIs / no training plan]), people problems (\[one HR manager, limited IT skills]) and culture problems (\[resistance at the acquired site]). A new system can only solve the first group, so \[Company] must also define its \[HR] processes.
>
> I compare the options on \[integration, three-year TCO, maintenance burden and ease of adoption], weighting integration and maintenance most because \[Company] has no IT staff. Building is not justified: \[HR software is a commodity], the firm cannot maintain custom code, and its three-year cost is the highest (\[X]). \[Option A] costs \[Y] over three years and keeps one source of truth, because \[employee records and ERP data sit in the same system]. \[Option B] is \[cheaper / familiar] but \[does not integrate, so double entry continues].
>
> I recommend \[Option A]. Its main weakness is \[payroll still runs outside / staff must learn a new tool], which can be managed by \[phased rollout and training]. If \[Company] weighted \[cost] more heavily, \[Option B] would rank first. As in CO7, technology cannot replace clear processes, and the key question is where the master record will live.

---

## Q4 IT 治理 / 总部 vs 本地（Rexel 型）

**认题型**：*What are the IT governance problems? · How should decisions about \[system] be made? · Should HQ impose a single platform? · Discuss the problems with IT governance and decision making.*（指南样题三）

**要想清楚的问题**：现在谁在决定？太分散的后果？总部的新方案是不是走向另一个极端？好处在哪一级、成本在哪一级？用什么条件换同意？

**去案例里找的证据**：

- 系统数量（8 个 ATS、Excel）；定义不统一（time-to-hire）；总部看不到什么
- 公司的历史和文化（靠收购、本地自主、本地管 P\&L）
- 总部方案的形式：谁选的平台、SaaS（只能配置）、委员会里有谁
- 本地的真实需求（语言、法律、本地渠道）；本地已有的投资
- 谁出迁移和培训的钱；推广顺序和时机（招聘高峰）

**答题结构**：问题一：太分散的后果 → 问题二：新方案的风险（太集中、谁出钱）→ 建议的决策机制：集团定什么 / 本地定什么 / 委员会 / 谁出钱 / 顺序 → 引用。

**标准段落**：

> \[Company]'s IT governance problem is that decision rights have been too decentralised. Each \[country] chose its own \[system], so the group now runs \[eight systems and spreadsheets]. As a result, headquarters has no group-wide view, \[key metrics such as time-to-hire] are defined differently and cannot be compared, and money is spent on duplicate tools.
>
> HQ's new plan swings to the other extreme. \[The platform] was chosen centrally, and \[countries] are asked to adopt it although the benefits go to the group while the costs, \[migration, training and disruption], fall on them. As a SaaS product, it can only be configured, not changed, so local needs such as \[language, job boards and labour law] may not be met. This will create resistance, especially in \[countries with mature systems].
>
> I recommend a federated model. The group should decide \[the platform, core data definitions, security and group reporting]; countries should configure \[language, local channels and approval steps]. A steering committee with both HQ and country representatives should approve changes and exceptions. HQ should fund the migration, run a fit-gap analysis, and roll out first in \[countries using spreadsheets], with parallel running outside peak periods. As in Rexel, the group should standardise what it needs to compare and let countries configure what they need to compete locally.

---

## Q5 上云 / 出云 / 选哪种云（37signals 型）

**认题型**：*Should X move to / leave the public cloud? · Which cloud model suits X? · Evaluate the costs and risks.*

**要想清楚的问题**：每个 workload 的需求可预测吗？公司能自己运维吗？完整 TCO 是多少、多久回本？离开云后安全、备份和恢复谁来做？

**去案例里找的证据**：

- 每个 workload 的需求曲线（稳定增长 vs 突然爆发）；产品处在什么阶段
- 运维团队的规模和经验；能不能用托管机房
- 云账单（按 workload）、承诺合同的到期时间
- 自有硬件的一次性成本（服务器含备用容量、迁移、并行运行）和每年成本（机房、电力、支持、人员）
- 法规、数据驻留、客户对可用性的要求

**答题结构**：一句话（按 workload 决定）→ 用二维图给每个 workload 归类 → TCO 和回本 → 风险和缓解 → 分阶段建议 → 引用。

**标准段落**：

> The cloud decision should be made workload by workload, not for the whole company. Two questions decide where each workload belongs: how predictable its demand is, and whether the firm can operate servers itself.
>
> \[Workload A, e.g. the mature product] has steady demand, and \[Company] has a skilled operations team, so it is a candidate for owned hardware in a rented data centre. \[Workload B, e.g. a new launch] has volatile demand, so the cloud's elasticity is worth the premium. \[Workload C, e.g. file storage] is costly and risky to move, so it should stay in the cloud for now.
>
> The comparison must use full TCO. Annual net savings equal the cloud costs eliminated minus the running costs of owned hardware (colocation, power, support and operations staff) minus the cloud costs retained. With \[X] eliminated, \[Y] new running costs and \[Z] retained, the firm saves \[S] a year; with an upfront investment of \[U], payback is \[U ÷ S] years.
>
> The main risks are migration disruption and the fact that security, backups and recovery become the firm's own job. I recommend moving \[the least critical workload] first as a pilot, then \[the main product], and reviewing the decision as products mature. As 37signals showed, infrastructure fit changes as a product matures.

---

## Q6 外包 / 供应商策略（海军、Martinair、Method、Cathay 型）

**认题型**：*Should X outsource \[function]? · Why did the outsourcing fail? · Should X work with a few strategic vendors or expand its vendor base? · How should X manage the vendor?*

**要想清楚的问题**：这是不是差异化的来源？交出去的是工作还是决策权？合同管的是结果还是方法？全成本多少？怎么退出？现在最重要的是可靠还是价格？

**去案例里找的证据**：

- 活动的战略地位（客户入口、接口、数据是不是核心）
- 合同条款：谁决定什么、谁拥有代码和数据、能不能退出、有没有 benchmarking
- 客户对供应商管得太少（没人拍板）还是太多（指定工具和方法）的迹象
- 供应商的处境：财务、容量、员工流失、我们对它重不重要
- 价格信号：别家不投标、没有市场价、对内部成本看不清
- 现在的阶段：刚完成大迁移（重可靠）还是已经稳定（可以引入竞争）

**答题结构（外包失败 / 要不要外包）**：战略价值 → 留下什么（决策权）、放手什么（方法）→ 全成本和退路 → 建议 → 引用。

**标准段落（要不要外包 / 为什么失败）**：

> \[Function] is \[a commodity / a source of differentiation] for \[Company], because \[reason]. A firm can outsource work, but it cannot outsource decision authority. In this case, \[Company] \[handed over decisions such as which applications to retire / dictated the vendor's tools and methods], which \[left nobody able to decide / drove the vendor's staff away].
>
> I recommend that \[Company] \[outsource / keep] \[function] on three conditions. First, it keeps the decisions, the architecture and a small team able to manage the vendor. Second, the contract specifies outcomes, such as \[service levels], not methods. Third, it secures an exit: data ownership, portable interfaces and a termination clause. The full cost must include transition, coordination and exit costs, not only the vendor's price. As the US Navy and Martinair cases showed, the client should keep the decisions and let go of the methods.

**标准段落（少数战略伙伴 vs 扩大供应商）**：

> \[Company] should keep a small set of strategic partners for its core platforms for now, and bring in competition gradually. In the current phase, reliability matters more than the lowest price: \[the firm has just migrated N% of its applications], and strategic vendors already understand the business, so transition and learning costs stay low. Paying them a premium is an acceptable compromise.
>
> However, relying on a few vendors weakens benchmarking and creates the risk of vendor holdup, as Cathay experienced when other vendors stopped bidding. Once operations are stable, \[Company] should test the market for major purchases, open new non-core workloads to competitive bids and write benchmarking clauses into contracts. Even then, the number of vendors should stay small to avoid integration and governance costs. As in Cathay, reliability comes first, competition second.

---

## Q7 项目失控 / 重来会怎么做（HRBPS 型）

**认题型**：*What went wrong with the project? · What would you have done differently? · What should the project manager tell the CEO tomorrow?*（指南样题二）

**要想清楚的问题**：范围有没有写清、谁签字？估算用了什么方法？谁有权说不？技术警告有没有被听见？进度和花费是什么时候才被发现的？

**去案例里找的证据**：

- 完成度（40%）、增强请求数（22 个）、其中影响架构的（2 个改数据模型）
- 超时和超预算的百分比（+45%、+62%）；原预算是不是本来就不够
- 项目经理的背景和做法（「尽量满足所有请求」）
- 被忽视的警告（谁说的、怎么被看待）
- 有没有变更流程、委员会、sponsor 的角色

**答题结构**：一句诊断（不是用户参与本身错，是没有变更控制）→ 按 Initiation / Planning / Estimating / Change control / Monitoring 各写一两句 → 明天该做什么 → 引用。

**标准段落**：

> The root cause is not that I involved users, but that I had no process to control what they asked for. With \[22] enhancement requests accepted, the MVP is only \[40%] complete, and finishing the original scope needs \[7 more months (+45%)] and \[62%] more budget.
>
> If I could start again, I would change five things.
>
> **Initiation:** present the budget as a range with a contingency reserve, since \[the original budget was already underfunded].
>
> **Planning:** write a scope statement, including what is out of scope, break it into a WBS, and have the sponsor sign it. \[The lead analyst] and the architect would join the planning.
>
> **Estimating:** cross-check the estimate with function point analysis, the Delphi technique and past projects.
>
> **Change control:** every request would go through an RFC, be assessed by the architect (the \[two] data-model changes first) and be decided by a change advisory board chaired by the sponsor, with user representatives deciding "this release or next".
>
> **Monitoring:** deliver a small MVP first and track progress and spending every week.
>
> Tomorrow, I would admit the problem to \[the CEO], freeze the scope, set up the board, cut the MVP and re-estimate the rest. As in HRBPS, user involvement must be channelled through change control; otherwise listening to users becomes saying yes to everything.

**反过来的题**（项目经理冻结一切、不让用户参与）同样错：要的是**有边界的参与**——用户通过 CAB 参与决定，而不是被排除。

---

## Q8 ERP / 大系统怎么实施（Hershey、BCC、Levi's、NetDynamic 型）

**认题型**：*How should X implement the ERP? · Big bang or phased? · Why did the ERP fail? · What lessons can be drawn?*

**要想清楚的问题**：哪些流程是通用的（改流程适应软件）、哪些是差异化的？谁在主导，内部还是顾问？时间表有没有被压缩？上线时间是不是旺季？数据迁移和接口测过吗？

**去案例里找的证据**：

- 定制程度、clean core；顾问的角色和内部团队的能力
- 时间表（原计划 vs 压缩后）；上线日期和业务旺季的关系
- 上线方式（一次全部 vs 按模块、市场、工厂）
- 主数据和接口（第三方物流、旧系统）是否测过
- 坏消息能不能往上传（沉默文化、乐观汇报）
- 全球模板 vs 本地需求

**答题结构**：一句诊断（管理问题，不是软件问题）→ 四个 ERP 决策或失败原因各一句 → 上线方式建议（按风险分阶段）→ 引用对比（Hershey vs Levi's）。

**标准段落**：

> ERP failures are management failures, not software failures: the same software that failed elsewhere succeeded at Levi's. For \[Company], I see three risks. First, \[Company] plans to \[customise the core heavily], which raises cost and makes every upgrade expensive; it should change its standard processes, such as \[finance and purchasing], to fit the software, and customise only what differentiates it. Second, \[the consultants are defining the requirements]; managers must decide what the business needs and use consultants only for skills they lack. Third, the plan is \[a big-bang go-live before the peak season], with \[interfaces / master data] not fully tested.
>
> I recommend a phased rollout by risk. \[Company] should first launch \[finance and data], which match the global template, and then \[order management and the logistics interface], which are locally different and technically risky, after end-to-end testing. The go-live should avoid \[the peak season] and need clear go / no-go criteria. Bad news must be able to travel upward, so the steering committee should review honest status reports. Like Hershey, a compressed schedule and a big bang before peak season can turn a data gap into lost sales, whereas Levi's succeeded with a clean core and a market-by-market rollout.

---

## Q9 上线后出问题：修 / 绕 / 回滚（Zimmer 型）

**认题型**：*The new system went live and problems appeared. What should the CEO do now? · Should X keep the system, use manual workarounds or roll back? · What could have been done differently?*

**要想清楚的问题**：根因知道吗（软件、配置、数据、接口、流程、用户）？每个选项对客户、控制和信誉的影响？回滚是不是另一次有风险的切换？我们是不是在承诺升级？哪些订单最紧急？

**去案例里找的证据**：

- 客户受到的伤害（手术、订单、发货延误）；有没有监管和追溯要求
- 原因的线索：培训只记出勤（misuse）、配置不支持流程（mis-specification）、数据迁移（寄售库存）、供应商说法矛盾
- 上线前的过程：延期次数、big bang、假期上线、有没有 go / no-go 标准、有没有并行运行
- 已经投入多少时间和钱（承诺升级的压力）

**答题结构**：一句话（在原因不明时做决定）→ 三个选项各一两句利弊 → 建议（修复 + 受控的手工通道 + 停止条件）→ 本来可以怎么做 → 引用。

**标准段落**：

> \[The CEO] must decide while the cause of the problems is still unclear: it could be user training, misuse, configuration that does not fit the process, poor legacy data or software bugs.
>
> Rolling back would restore familiar processes, but it is another risky cutover: data entered since go-live must be reconciled, the old system's costs return, and credibility suffers. Keeping the system and fixing it preserves the investment and keeps one set of records, but every unstable day risks losing \[customers such as hospitals]. Manual workarounds protect urgent orders immediately, but they create parallel records and reconciliation debt.
>
> I recommend keeping the new system and fixing it, combined with a controlled manual channel only for \[urgent orders, such as scheduled surgeries], with a clear owner, a log and an end date. A war-room team should sort problems by root cause and track them daily. The CEO should also set an explicit threshold, such as \[order backlog above X after Y weeks], at which rollback would be reconsidered, to avoid escalation of commitment.
>
> Looking back, \[Company] should have phased the rollout by \[site / product line], run the systems in parallel, tested users on end-to-end scenarios rather than attendance, cleaned the \[inventory] data first and set go / no-go criteria. As at Zimmer Biomet, readiness must be judged on evidence of capability, not training attendance.

---

## Q10 安全投资 / 安全事件（Equifax、Hydro 型）

**认题型**：*Where should X invest its security budget? · Is the investment justified? · How should X respond to the attack? · Should X pay the ransom? · Should X disclose the breach?*

**要想清楚的问题**：基础（补丁、MFA、测试过的备份、资产清单）做了吗？漏洞在哪个位置？预期损失多大、方案能避免多少？出事后谁决定、按什么顺序？法律要求多快报告？

**去案例里找的证据**：

- 已知但没修的漏洞（有补丁不打）；发现得多慢（潜伏多久）
- 业务停一天损失多少、多久发生一次 → 算 ALE
- 有没有离线备份、手工后备流程、保险、外部支援
- 受影响的是什么数据（个人数据 → 必须按法规通知）；适用的法律时限
- 攻击还在不在进行；对方的要价和施压手法

**标准段落（投资先花在哪）**：

> \[Company] should fix the basics before buying advanced tools. The case shows \[unpatched systems / no MFA / untested backups], and the attacker stayed undetected for \[N weeks]. Following the maturity ladder, the budget should go first to patching, MFA, tested offline backups and an asset inventory; then to controlling access paths with zero-trust principles; then to faster detection and response.
>
> The investment can be justified with expected loss. A single incident would cost about \[daily loss × days + recovery] = \[SLE]; if it happens once every \[five] years, the annual loss expectancy is \[SLE × 0.2] = \[ALE]. If the \[X]-a-year programme prevents \[most] of this loss, the return on security investment is \[(ALE avoided − cost) ÷ cost]. These numbers are estimates, so the board should review them every year. As Equifax showed, the costliest breaches often exploit known, patchable flaws.

**标准段落（出事了怎么办 / 付不付）**：

> \[Company] should follow its incident response plan: contain the attack by isolating systems, preserve evidence, bring in \[external experts and the national cyber agency], then eradicate and recover in order of business priority. One named executive should lead, and every decision should be recorded.
>
> I recommend not paying the ransom. Paying does not restore trust in the systems, which must be rebuilt anyway; the key may not work; payers are attacked again; and payments fund crime and may break sanctions. \[Company] can afford to refuse because it has \[backups, manual processes and insurance]. The answer could change only if no backup exists or lives are at risk.
>
> On disclosure, \[Company] should be open about what happened, what was and was not affected and what customers should do, within the legal deadline of \[72 / 48 / 12 hours]. As Norsk Hydro showed, preparation before an attack decides whether a firm can refuse to pay, and transparency works best when the firm has a credible recovery story.

---

## Q11 颠覆性技术（硬盘型）

**认题型**：*Is \[technology] a disruptive technology? To whom? · Why did the market leader fail? · How should the incumbent respond?*

**要想清楚的问题**：Christensen 三个问题；对谁是颠覆（公司、岗位、行业、新市场）？在位者为什么不反应？

**去案例里找的证据**：新技术在主流维度上的表现（现在更差？）；在另一维度（便宜、小、方便）的优势；哪类客户先用；进步速度；在位者的利润结构和最好的客户怎么说。

**标准段落**：

> \[Technology] is disruptive to \[incumbent], because it passes Christensen's three tests. First, it performs worse today on the dimension mainstream customers value, \[e.g. capacity / quality]. Second, it is better on another dimension, \[cheaper / smaller / more convenient], which a new market, \[segment], values. Third, it is improving faster than mainstream needs grow, so it will soon be good enough for them.
>
> \[Incumbent] is unlikely to fail because it cannot master the technology; it will fail because its resources follow its best customers, who do not want the product yet, and because the new market looks too small and less profitable. I recommend setting up an independent unit with its own targets and cost structure, as IBM did with the PC, and accepting that it may cannibalise the core business. As in the disk-drive industry, incumbents fail because they listen to their best customers.

---

## Q12 新兴技术 / AI 转型（BMW、McKinsey 型）

**认题型**：*Should X commit to \[AI transformation] now or wait? · Why have AI tools not improved performance? · How should X drive adoption and overcome resistance? · How will AI change the organisation?*

**要想清楚的问题**：价值在任务、流程还是商业模式层？证据是采用（用户数）还是影响（周期、成本、收入）？技术在 hype cycle 的哪里？管理层有没有余力？每个相关方要做什么、会怎样抵触？

**去案例里找的证据**：

- 任务层面的收益（20 分钟 → 30 秒）vs 流程是否改变（还是五步顺序手工）
- 用户数、应用数（采用）；有没有端到端的业务指标（影响）
- 同时进行的大项目（Neue Klasse）；行业失败率；有没有先例
- 谁会抵触：资深员工、中层、法务合规、供应商
- 公司的独特资产（自有知识）；初级岗位的工作内容

**标准段落（现在投入还是等）**：

> \[Company]'s AI tools have created task gains, not business impact. \[Tool] cuts \[task] from \[20 minutes to 30 seconds], but the end-to-end process is unchanged: employees still act as human middleware between isolated tools. Real value requires redesigning the process first: remove unnecessary steps, optimise the rest, and only then automate.
>
> However, a company-wide transformation now would be a risky big bet. Agentic AI is still before the trough of the hype cycle, no firm has yet redesigned itself around it, and management attention is absorbed by \[the Neue Klasse launch]. I recommend a fast-follower approach with structure: pilot one redesigned process that needs cross-team coordination, such as \[indirect procurement], with a dedicated team and clear measures of cycle time and cost, and scale once the technology and the evidence mature. This is not a pure technology project: senior managers, middle managers, employees, compliance and suppliers must all change. As BMW showed, intelligent islands do not add up to an intelligent enterprise.

**标准段落（怎样推动采用、克服抵触）**：

> Adoption is a change-management task, not a technical one. \[Company] should follow the steps McKinsey used for Lilli: show a working demo rather than a memo to win leaders' support; build a coalition with a senior champion and \[legal, security and risk] in the team; earn trust with citations, validation and guardrails; pilot with volunteers; roll out in waves with leaders using the tool visibly; and track usage with dashboards and keep improving. Each step answers a source of resistance: uncertainty, fragmented accountability, fear of wrong answers and indifference. Adoption should then be judged by impact, not usage alone.

**标准段落（组织怎么变）**：

> AI automates much of the junior work, such as \[desk research and first drafts], so the traditional pyramid is likely to become \[a diamond, with fewer entry-level roles and a thicker experienced middle]. The risk is that fewer juniors thin the pipeline of future \[partners / managers], so \[Company] must redesign how people learn on the job. As McKinsey's Lilli showed, proprietary knowledge is the moat, and productivity gains force a rethink of the talent pyramid and of pricing.

---

## Q13 Type II 论述题（≤300 词）

**结构**：定义（1–2 句）→ 两到三个论点，每个带一个课上案例 → 取舍和条件 → 结论（一句立场）。论述题不需要新案例的证据，但**每一段都要有一个课上案例做例子**。

**标准段落：云部署模型的利弊**（指南样题四）

> Deployment models describe where cloud resources run and who shares them, which is different from service models (IaaS, PaaS, SaaS). There are four main models.
>
> A **public cloud** offers elasticity, turns capital spending into operating spending and provides vendor-grade security at scale. Its drawbacks are less control, data-residency concerns, outages and vendor lock-in; for stable workloads it can also be expensive, as 37signals found.
>
> A **private cloud** gives control, compliance and predictable performance, and can be cheaper for large, stable workloads. However, the firm must invest in and operate it, and elasticity is limited.
>
> A **community cloud** lets organisations with similar rules, such as \[hospitals or government agencies], share the cost while meeting sector compliance, but it requires shared governance.
>
> A **hybrid cloud** places each workload where it fits best and can burst into the public cloud at peaks, which is why about 73% of organisations use it. It is also the most complex: two environments, integration and broader skills.
>
> The choice is therefore not one model for the whole firm but a decision per workload, based on demand predictability, sensitivity of the data and in-house operating capability. The Hong Kong government, for example, keeps sensitive data in its own private cloud and general services in the public cloud.

**其他论述题提纲**（每条按「定义 → 利 → 弊 → 条件 → 立场」展开）：

| 题目         | 论点和案例                                                                                                                                                              |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SaaS vs 自建 | 定义（交出几层，用控制换速度）→ 利：快、少投入、供应商管升级安全、不需 IT 团队（CO7）→ 弊：只能配置（Rexel）、难差异化、lock-in、战略能力放别人平台（Method）、长期订阅贵（37signals）→ 通用功能买 SaaS，差异化且有能力就自建或 PaaS；守住数据、API、退出            |
| 外包的利弊      | 利：成本（Cathay 低 10–15%）、专业、专注核心、灵活 → 弊：失去控制和知识（海军）、lock-in、隐藏成本、供应商员工流失（Martinair）、无竞争后没有价格压力（Cathay）→ 模型 Mediated / Direct / Overlapping → 立场：留决策权、放手做法、写好退路        |
| ERP 为什么失败  | 管理失败（同软件 Levi's 成功）→ 让顾问定需求（BCC）、过度定制、压缩时间 + big bang + 旺季（Hershey、Revlon $64M）、主数据（Hershey）、沉默文化（BCC）、就绪只看技术（Zimmer）→ 四个决策 + clean core + 内部主导 + 分阶段 + go / no-go |
| 集中 vs 分权治理 | 定义（决策权 + 问责）→ 集中利弊 → 分权利弊（Rexel 8 个 ATS）→ federated + 有本地代表的委员会 + 中心出转换成本                                                                                          |
| 范围蔓延和变更控制  | 原因六条 → 范围说明书 + WBS → ICCP 流程 → 利弊 → 按影响分级授权（HRBPS）                                                                                                                 |
| 要不要投资 IT   | 四道关（LearnSphere）+ Zara 的「as many as you must, as few as you may」+ CO7「技术代替不了流程」                                                                                    |

---

# 二、英文表达库（非母语写作）

## C1 按功能分的句型

| 功能         | 句型                                                                                                                                                                                                                                             |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **开头诊断**   | The core problem is not \[symptom] but \[root cause]. · This is a \[governance / change-management] problem, not a technology problem. · The key decision is whether \[Company] should \[A] or \[B].                                           |
| **点名框架**   | I use the \[Structure, Complexity, People and Process] framework. · I test the proposal against four gates: … · Following the maturity ladder, …                                                                                               |
| **给证据**    | The case shows that \[fact]. · This is supported by \[number]: \[metric] fell from \[X] to \[Y]. · For example, \[fact].                                                                                                                       |
| **讲因果**    | Because \[cause], \[effect]. · As a result, … · This means that … · This leads to … · This is why …                                                                                                                                            |
| **讲人和抵触**  | \[Group] will resist because the system \[exposes their performance / removes their control over …]. · The benefits go to \[the group], while the costs fall on \[the countries]. · Those who benefited from opacity will resist transparency. |
| **比较取舍**   | Option A is faster, but Option B is safer. · The trade-off is between \[control] and \[speed]. · \[A] comes at the cost of \[B]. · On the one hand, …; on the other hand, …                                                                    |
| **建议**     | I recommend that \[Company] \[verb] … · \[Company] should \[verb] …, provided that … · The first step is …, followed by …                                                                                                                      |
| **条件和风险**  | The main risk is …; to reduce it, \[Company] should … · If \[condition], I would change my recommendation to … · This only works if …                                                                                                          |
| **反方**     | The strongest argument for \[Option B] is … However, …                                                                                                                                                                                         |
| **引用课上案例** | As in \[case], … · This is similar to \[case], where … · Unlike \[case], \[Company] … · \[Case] showed that …                                                                                                                                  |
| **结论**     | In short, … · Overall, \[Company] should … · The lesson is that …                                                                                                                                                                              |

## C2 常用词中英对照

| 中文            | 英文                                  | 中文    | 英文                  |
| ------------- | ----------------------------------- | ----- | ------------------- |
| 抵触            | resistance / resist                 | 决策权   | decision rights     |
| 透明 / 不透明      | transparency / opacity              | 问责    | accountability      |
| 相关方           | stakeholder                         | 取舍    | trade-off           |
| 根因 / 症状       | root cause / symptom                | 证据    | evidence            |
| 实施 / 上线       | implementation / go-live            | 分阶段上线 | phased rollout      |
| 一次性切换         | big-bang go-live                    | 并行运行  | parallel running    |
| 回滚 / 手工绕过     | rollback / manual workaround        | 就绪    | readiness           |
| 承诺升级          | escalation of commitment            | 沉没成本  | sunk cost           |
| 范围蔓延          | scope creep                         | 变更控制  | change control      |
| 估算            | estimate                            | 应急储备  | contingency reserve |
| 总拥有成本         | total cost of ownership (TCO)       | 回本期   | payback period      |
| 供应商锁定         | vendor lock-in                      | 退出条款  | exit clause         |
| 卡脖子（被供应商要挟）   | vendor holdup                       | 基准比较  | benchmarking        |
| 标准化 / 配置 / 定制 | standardise / configure / customise | 数据迁移  | data migration      |
| 唯一可信数据来源      | single source of truth              | 主数据   | master data         |
| 弹性            | elasticity                          | 工作负载  | workload            |
| 试点            | pilot                               | 快速跟随者 | fast follower       |
| 赎金            | ransom                              | 事件响应  | incident response   |
| 年度预期损失        | annual loss expectancy (ALE)        | 披露    | disclosure          |
| 颠覆性 / 持续性     | disruptive / sustaining             | 在位企业  | incumbent           |

## C3 非母语写作的六条规则

1. **一句一个意思**，每句 15–20 词；长句拆成两句。
2. **主语清楚**：写 *The branch managers will resist*，不要写 *There will be resistance*。
3. **动词用现在时**分析案例（*The case shows…*），过去发生的事实用过去时（*Hershey went live before Halloween.*）。
4. **用小标题或首句点题**：每段第一句就是这段的结论（*Structure. The system moves …*）。
5. **不要空话**：不写 *communication is important*，要写**谁和谁、沟通什么**；不写 *very important*，写 *critical* 或说明为什么重要。
6. **拼写统一**：全文用英式（organisation, standardise, centralise）或美式（organization, standardize, centralize）之一，不要混用。

**易错拼写**：implementation · recommendation · responsibility · accommodate · necessary · occurred · committee · separate · environment · government · independent · definitely。

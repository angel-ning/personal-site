---
title:
  en: "Lecture 6 · Evaluate Evidence, Report the Audit"
  zh: "第 6 讲 · 评估证据，报告审计"
summary:
  en: "AAIA 3C–3E through one fictional case, Alderbrook Retail's multilingual customer-benefits helpdesk, where management reports that 95% of trial requests were routed as policy requires. 3C evidence: relevant, reliable and sufficient; provenance from authorised source to supported finding; protecting the audit copy; checking an AI meeting summary against the approved interview record; corroboration beyond one walkthrough; an export whose row total matched while 10 requests were missing and 10 repeated. 3D analytics: data profiling (accuracy, uniqueness, completeness, validity), locating failures by group and period (380/400 overall, Cantonese 60/80, all failures in the later half), reproducibility. 3E reporting: criterion, condition, potential risk and evidence limits; management owns controls and audit checks independently (self-review threat); verify the fix before closing an action; writing the final report; prioritising two open issues. AI in audit: the AI maturity model, traditional vs continuous auditing vs continuous monitoring, bias in an audit agent, building a reusable audit agent, the Deloitte / DEWR citation errors, LLM-assisted split-procurement detection and EY Canvas agents."
  zh: "用一个虚构案例——Alderbrook Retail 的多语言客户福利服务台——串起 AAIA 3C–3E。管理层报告「试运行中 95% 的请求按政策路由」。3C 证据：相关、可靠、充分；从授权来源到有支持的发现的来源链（provenance）；保护审计副本；用批准的访谈记录核对 AI 会议摘要；一次走查不够，要用运行记录印证；一份行数对得上、却缺 10 条又重复 10 条的导出。3D 分析：数据剖析（准确性、唯一性、完整性、有效性），按组和期间找失败（整体 380/400，粤语 60/80，失败全在后半段），可重现。3E 报告：标准、实际情况、潜在风险、证据局限；管理层负责控制、审计独立检查（自我复核威胁）；先核实修正再关闭 action；写最终报告；两个未解决问题的优先级。AI 用于审计：AI 成熟度模型，传统审计 vs 持续审计 vs 持续监控，审计 agent 里的偏差，可复用的审计 agent，Deloitte / DEWR 引用错误，LLM 辅助的拆单采购审计，EY Canvas 的 agent。"
week: 6
date: 2026-12-05
tags: [AI Audit, Audit Evidence, Relevant Reliable Sufficient, Provenance, Corroboration, Pseudonymisation, Data Profiling, Data Quality, Reconciliation, Audit Analytics, Reproducibility, Audit Finding, Criterion and Condition, Independence, Self-review Threat, Follow-up, Continuous Auditing, Continuous Monitoring, AI in Audit, Audit Agent, AAIA]
---
# ISOM 6200C AI in Cybersecurity — Lecture 6 复习笔记

**主题：Evaluate evidence. Report the audit.（AAIA 3C–3E）· 贯穿案例：Alderbrook Retail 的客户福利服务台 · Report what the evidence supports.**

> 优先级标注说明：  
> 🔴 **必考核心** — 期末 Core Knowledge 和 Knowledge Application 都会用到  
> 🟡 **需要理解** — 题干里会出现，要能判断  
> 🟢 **了解即可** — 背景、出处
>
> **优先级依据**：  
> ① **期末**（第 1 讲 Slide 4）：12 月 19 日，考全部内容，**不能用 AI**，Core Knowledge 25% + Knowledge Application 10%。Application 的考法是「给一组记录，写出有证据、有边界的判断」——本讲的 Slide 20「写 Alderbrook 的最终审计报告」几乎就是这种题，所以第 18 节给了一道完整的作答练习；  
> ② 课件自己的结构：Slide 2 的三件事——**Evidence · 3C、Analytics · 3D、Reporting · 3E**，以及 Slide 30 的五步总结；  
> ③ 课件里每个 **BRAINSTORM** 和「View case records」都围绕 Alderbrook，是最直接的考点信号；  
> ④ 小组项目（第 7 讲 12 月 12 日现场演示）要做一个**可复用的 AI 审计 agent**——Slides 22–26 讲的正是它，第 20–23 节对项目直接有用；  
> ⑤ 这是 **pre-class 版**：没有老师答案，下文所有解答都标 **「我的解答」**，post-class 版出来后再对照。

> **📌 本笔记里的几种标记**
>
> - **我的解答** = 我推的，讲义没有答案；**课堂答案** 目前没有（等 post-class 版）。
> - **推断** / **假设** = 不是案例给的事实，是我推出来的或为了讲清楚而设定的。
> - **➕ 课外补充** — 课件没写的背景，优先级按 🟢，考试以课件为准。
> - 页码 = pre-class 讲义的页码（`page_NN` 截图同号）。讲义里「View case records」「View terms」「View verification principles」等弹窗的内容都已整理进正文。
> - 网页版有五个小实验（导出对账、数据剖析四项检查、按组 / 按期间拆开 95%、写一条证据撑得住的 finding、ticket 是 Done 能不能关）和八组点选练习，打印版会变成等价的表格。

> **📝 pre-class 版：等 post-class 讲义出来后要对照**
>
> 本讲 BRAINSTORM 共 7 处（Slides 3、8、10、13、17、21、27），另有 Slide 20 的小组写报告练习和 Slide 21 弹窗里的「Requested advice」。下文的解答都是「我的解答」；拿到 post-class 版后，把老师的答案标成「课堂答案」补进对应小节，不一致的地方写出来。

---

## 0. 核心地图（先建立整体框架）

第 5 讲讲的是审计的**前半段**：划范围、定标准、抽样、测试。第 6 讲是**后半段**：测出来的东西**能不能信**（证据），**怎么算**才不会被平均数骗（分析），**怎么写**才不越过证据（报告），以及管理层说「修好了」之后审计**怎么核实**（跟进）。最后一部分换个角度：审计员自己用 AI 做审计时要注意什么。

```
贯穿案例：Alderbrook Retail 的客户福利服务台 —— 英 / 粤 / 普三语；争议和例外必须先到受训的 Human Agent
   管理层：「改了路由规则后，试运行 95% 的请求按政策路由，可以服务更多顾客」
   → 3C Evidence（Slides 4–10）
        证据要配得上说法：Relevant · Reliable · Sufficient
        Provenance：授权来源 → 记录准备过程 → 核对过的工作证据 → 有支持的发现
        保护审计副本（假名化、只取需要的字段、受控工作区、保留原件）
        AI 会议摘要 ≠ 原始访谈；一次走查 ≠ 一直有效（corroboration）
        导出：1,000 行 = 1,000 条，但只有 990 个 ID（10 缺 + 10 重复）→ 不能直接用
   → 3D Analytics（Slides 11–14）
        先剖析数据：Accuracy · Uniqueness · Completeness · Validity
        按组和期间拆开：380/400 = 95%，但失败 20 条全是后半段的粤语（粤语 60/80）
        可重现：保存来源 snapshot 和全部分析规则，别人能重做出同样的数
   → 3E Reporting（Slides 16–21）
        Finding = Criterion + Condition + Potential risk + Evidence limits
        管理层负责控制、决定发布；审计独立检查（自我复核威胁要披露）
        Ticket = Done ≠ 修好了：部署 → 重测 → 后续运行，都核实了才关闭
        两个问题都还开着：路由（已知失败）+ 翻译副本（证据缺口）
   → AI in Audit（Slides 22–29）
        AI 支持审计的四级成熟度；传统审计 / 持续审计 / 持续监控
        审计 agent 的偏差（输入 · 分析 · 复核报告）；可复用的审计 agent（小组项目）
        Deloitte / DEWR：AI 帮忙做的引用出错还通过了复核 → 每条重要引用都要查
```

**一句话抓住本周**：*Report what the evidence supports. Keep the scope, uncertainty and next check clear.* ——只写证据支持的东西，并说清范围、不确定性和下一步要查什么（Slide 31）。

![The conclusion to take away：Report what the evidence supports.](images/page_31.png)

*The conclusion to take away：Report what the evidence supports.（Slide 31）*

---

## 1. 🟢 本讲在 AAIA 路线里的位置（Slides 2、33）

![Where Lecture 6 fits：Domain 3 Audit and assurance 的 3C–3E](images/page_02.png)

*Where Lecture 6 fits：Domain 3 Audit and assurance 的 3C–3E（Slide 2）*

| 讲次     | AAIA      | 内容                                         |
| ------ | --------- | ------------------------------------------ |
| L1     | 1A–1C     | Service boundary · Governance · Risk       |
| L2     | 1D–1E     | Data governance · Ethics                   |
| L3     | 2A–2C     | Data · Lifecycle · Change                  |
| L4     | 2D–2G     | Supervision · Testing · Threats · Response |
| L5     | 3A–3B     | Audit planning · Testing · Sampling        |
| **L6** | **3C–3E** | **Evidence · Analytics · Reporting**       |

**今天三件事**（Slide 2）：**Connect records, analysis and supported findings**（把记录、分析和有支持的发现连起来）。

1. **Evidence · 3C** — Authorised collection, provenance and corroboration（授权的收集、来源链、相互印证）
2. **Analytics · 3D** — Audit-data checks, groups, trends and limits（审计数据检查、分组、趋势和局限）
3. **Reporting · 3E** — Findings, independence, quality and verified follow-up（发现、独立性、质量和核实过的跟进）

> **🧠 第 5 讲和第 6 讲怎么接起来**
>
> 第 5 讲结尾的一句话是 *Define the scope. Test the claim. State the limits.* 第 6 讲把后两步拆开讲：**Test the claim** 需要**可信的证据**和**正确的分析**（3C、3D）；**State the limits** 就是**写报告**（3E）。两讲的案例几乎是同一个故事（见 2.0 末尾），所以第 5 讲的概念——服务边界、design / implementation / operation、总体、FN、管理层决定发布——在这一讲都会再用到。

---

## 2. 🔴 贯穿案例：Alderbrook Retail 的客户福利服务台（完整案例分析）

![Can we rely on management's trial results?：顾客问题 → AI Assistant → 路由规则 → 常规问题 AI 回答 / 争议和例外先到受训 Human Agent；路由规则从「三语一条」改成「每语言一条」](images/page_03.png)

*Can we rely on management's trial results?：顾客问题 → AI Assistant → 路由规则 → 常规问题 AI 回答 / 争议和例外先到受训 Human Agent；路由规则从「三语一条」改成「每语言一条」（Slide 3）*

Alderbrook 是老师虚构的公司，整讲都用它（Slides 3、8、9、10、12、13、17、19、20、21）。这一节先把案例讲完整：读完这一节，后面每一页的 BRAINSTORM 你都能看懂。

### 2.0 原文导读（按讲义「View case records」的四个标签顺序）

讲义没有一份连续的案例文档，案例分散在几页的正文和「View case records」弹窗里。弹窗分四个标签：**Service**（服务和最初的说法）、**Initial extract**（最初的收集记录）、**Checked results**（修正后的数据和分析）、**Management response**（管理层的回应）。下面按这个顺序重述，再补上各页正文里的内容。

**① Service and initial claim（服务和最初的说法，Slide 3）**

| 栏目                                                          | 内容                                                                                                                                                                                                     |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Company and service**（公司和服务）                              | Alderbrook Retail 经营一个**客户福利服务台（customer-benefits helpdesk）**，用**英语、粤语、普通话**服务。**AI Assistant** 向顾客解释两件事：**资格（eligibility）**和**申领期限（claim deadlines）**。它**不能批准福利，也不能批准付款**。                            |
| **Routing and required review**（路由和必需的复核）                   | **路由规则（routing rules）**决定一条请求由 AI Assistant 回答，还是送进 **Human Agent 队列**。**争议（disputes）和例外（exceptions）必须先到受训的 Human Agent，之后才能给针对个案的建议（case-specific advice）**。讲义特别写明：**请求到达队列，不能证明 Human Agent 完成了处理**。 |
| **Responsible roles**（负责人）                                  | **Service Director**：负责服务控制（路由、配置等）。**Customer Operations**：负责顾客数据。                                                                                                                                    |
| **Routing-rule update and expansion proposal**（路由规则更新和扩大方案） | **更新前**：一条路由规则覆盖三种语言，它会把争议和例外送进 Human Agent 队列。**更新后**：每种语言各有一条路由规则，决定选 AI 回答还是 Human Agent 队列。**模型、批准的政策、访问权限都没变**。管理层提议在**受限的线上试运行（restricted live trial）**之后，让更多顾客通过这个服务台获得服务。                      |
| **Records and access**（记录和访问）                               | **1,000 条在线请求事件**：更新前 600，更新后 400。另外有**三次用合成测试数据（synthetic test data）跑的重跑（reruns）**，结果单独存放。审计可以看**批准的假名化记录**（个人标识已替换）和**删去敏感内容的请求摘录（redacted request excerpts）**；这项授权**不包括原始顾客对话记录和员工的个人工具账户**。        |
| **Initial management summary**（管理层最初的总结）                    | 管理层报告：路由规则更新后的受限试运行中，**95% 的请求按批准的政策路由**；提议试运行后服务更多顾客。**在那个阶段，审计还没有检查支持这个数字的导出、每条路由是怎样对照政策判定的，也没有检查 Human Agent 是否完成处理。**                                                                              |

**② Initial collection records（最初的收集记录，Slides 8、10）**

| 栏目                                      | 内容                                                                                                                                                    |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Requests and period**（请求和期间）          | 批准的**来源登记册（source register）**：路由规则更新前后共 **1,000 个不同的在线请求 ID**。更新前 600（英语 360、粤语 120、普通话 120）；更新后 400（英语 240、粤语 80、普通话 80）。登记册**不包括**合成重跑和没被记录的个人工具使用。 |
| **Initial export**（最初的导出）               | **1,000 行，但只有 990 个不同的请求 ID**。**10 行多出来的是已有请求的重复**；**登记册里有 10 条请求不在导出里**。**行数相等掩盖了这些差异（Equal row totals hid these differences）**。                     |
| **Collection record**（收集记录）             | 访问只覆盖**假名化的审计字段**。导出记录了保存的来源 snapshot、提取时间、路由期间和数据改动。但**分析师合并了重试（retries），却没有记录保留了哪一次尝试**。                                                            |
| **Interview and tool summary**（访谈和工具摘要） | 运营经理（Operations manager）在访谈里说：「翻译副本**应该**在 30 天后已经删了，**不过我们没查过**。」**AI 会议摘要**写成：「翻译副本在 30 天后删除。」批准的访谈记录说的是「预期会删除」，而且说明**运行情况还没检查**。                   |
| **Storage criterion**（存储标准）             | 顾客文本**只能存在批准的系统里，并且必须在 30 天后删除**。翻译在使用中。**存储期限和删除记录都还没提供。**                                                                                           |

**③ Corrected extract and analytics（修正后的数据和分析，Slides 12–13）**

| 栏目                                            | 内容                                                                                                                                               |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Checked dataset**（核对过的数据集）                  | 审计从**同一个保存的来源 snapshot** 取得了**授权的修正版导出**：1,000 个登记的不同请求**全部在**，没有多出的 ID；**按路由期间和语言的合计都对得上**；重复尝试的处理规则**已记录**；合成测试仍然单独存放。                         |
| **How routes were judged**（路由怎样判定）            | 由**合格的英语、粤语、普通话复核人**，依据**批准的政策**和**删去敏感内容的请求摘录**，判定每条请求「应该」走哪条路由。审计检查了政策的应用，并**抽查了部分判定**。更新后的 400 条登记请求**全部**有「应走的路由」和「记录的路由」，所以计数覆盖了整个集合（不是抽样）。 |
| **Results after routing-rule update**（更新后的结果） | 英语 **240/240** 合规；粤语 **60/80**；普通话 **80/80**；合计 **380/400**。**20 条失败全部是粤语的争议或例外**：AI Assistant 在必需的 Human Agent 路由之前就给了个案建议。                     |
| **Time comparison**（时间比较）                     | 前半段 **200/200** 合规，后半段 **180/200**。每半段都是英语 120、粤语 40、普通话 40。**20 条失败全部发生在后半段**。例外类型有没有变化、失败的原因是什么，**都没有确认**。                                     |
| **What the records show**（记录能说明什么）            | 每条请求都连到：应走的路由、观察到的建议或入队事件、语言、期间、路由配置。**没有确认的**：Human Agent 是否完成处理、顾客的实际损失、登记册之外的失败率、失败的原因。                                                       |
| **Reproduction record**（重现记录）                 | 保留：授权的来源 snapshot；确切的期间和总体；字段定义；缺失值和重复尝试的规则。保留：政策、复核人的判定、计数合并的步骤、结果表、审计复核人的签字。**第二位分析师必须能重做出同样的计数。**                                             |

**④ Management response（管理层的回应，Slides 19–21）**

| 栏目                                     | 内容                                                                                                                                            |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Routing response**（路由的回应）            | 这 400 条试运行事件发生在最初的路由规则更新**之后**、管理层报告的**后来那次修正之前**。Service Director **接受这 20 条例外失败**，并报告修正 ticket 已经 **Done**。**独立的部署证据、修正后的测试和后续的运行证据都还没提供。** |
| **Retention response**（保留的回应）          | Customer Operations 已向供应商索取翻译服务的存储和删除证据，**还没拿到**。副本仍然必须用批准的系统、30 天后删除。                                                                        |
| **Decision and responsibility**（决定和责任） | **管理层**决定是否服务更多顾客，并且必须选择、实施和运行控制。**审计**必须报告有支持的发现和局限；审计**可以建议一个控制目标（control objective）**。                                                     |
| **Requested advice**（要求审计给的意见）         | 在服务更多顾客之前，审计应该优先处理哪个问题？解释优先顺序，并把另一个问题也写进去。**没有提供审计评级尺度，也没有数字验收标准。**                                                                           |

**⑤ 讲义里的问题（按顺序）**：

| Slide | 英文原题                                                                                                                  | 中文                                       |
| ----- | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 3     | What questions would you ask to verify management's 95% routing claim?                                                | 要核实管理层「95% 按政策路由」的说法，你会问哪些问题？            |
| 8     | What evidence would show if the provider met the 30-day deletion rule?                                                | 什么证据能说明供应商遵守了 30 天删除的规定？                 |
| 10    | Can audit rely on this export to verify management's 95% routing claim? What would you check or correct first?        | 审计能依靠这份导出核实 95% 的说法吗？先检查或修正什么？           |
| 13    | What would you compare to explain why failures appeared in the later half?                                            | 要解释失败为什么出现在后半段，你会比较什么？                   |
| 17    | What evidence would show actual loss to customers?                                                                    | 什么证据能说明顾客的实际损失？                          |
| 20    | Groups · 12 minutes · Write a concise report for Alderbrook management.                                               | 小组 12 分钟：给 Alderbrook 管理层写一份简明的审计报告      |
| 21    | Which issue would you prioritise before wider access, and why?                                                        | 扩大开放之前你会优先处理哪个问题，为什么？                    |
| 21 弹窗 | Which issue should audit prioritise before serving more customers? Explain your priority and include the other issue. | 服务更多顾客之前，审计应该优先处理哪个问题？解释优先顺序，并把另一个问题也写进去 |

每一题的「我的解答」放在对应章节里。

> **🧠 和第 5 讲 Harbourleaf 的关系（推断）**
>
> 两个案例的设定几乎一样：同样是零售商的三语客户福利服务、AI 不能批准、争议和例外必须先到 Human Agent、路由规则从「一条」改成「每语言一条」、1,000 条事件（改前 600 = 360/120/120，改后 400 = 240/80/80）、翻译副本要 30 天删除、审计只能看假名化记录。**推断**：老师把同一个故事换了个公司名，第 5 讲在「规划和抽样」阶段，第 6 讲在「拿到数据之后」阶段。区别是：第 5 讲的路由测试是**刻意挑选**的几条，不能估比率；第 6 讲审计拿到了改后 400 条**全部**的判定，所以可以说「380/400」——但仍然只限于这 400 条。

### 2.1 一段话讲清楚

**Alderbrook Retail 的管理层想把一个三语客户福利 AI 服务台从受限试运行扩大到更多顾客**，理由是「路由规则更新后，95% 的请求按政策路由」。审计要在扩大之前，就这个说法和服务的状况给管理层写一份报告。审计发现：最初那份导出不能用（行数对得上，但缺 10 条、重复 10 条、retry 规则没记录）；用修正后的数据算，整体确实是 380/400 = 95%，**但 20 条失败全是后半段的粤语争议或例外**——AI 在顾客本该先见到人工的时候直接给了建议；管理层说修正已 Done，但没有任何部署、重测和后续运行的证据；另外，翻译副本的存储和 30 天删除完全没有运行证据，AI 会议摘要还把「应该删了，没查过」写成了「已删除」。约束是：审计只能看假名化记录；没有评级尺度和数字验收标准；**是否扩大由管理层决定**，审计只报告证据支持的发现和局限。

### 2.2 公司和业务背景

Alderbrook 是一家零售商，经营客户福利计划（讲义只说 retail 和 customer-benefits helpdesk；具体业态是**推断**）。这类服务台的问题大多是重复的：「我能不能领这个福利」「最晚哪天申请」，所以适合让 AI 回答。但其中一小部分是**争议**（「为什么说我不符合资格」）和**例外**（规则以外的个案），需要有人看具体情况、对结果负责，所以政策规定这些必须**先到受训的 Human Agent，之后才能给个案建议**。AI Assistant 本身不能批准福利或付款，所以最坏的情况不是「AI 乱发钱」，而是**顾客在需要人的时候没有得到人**：例如争议被 AI 一句话解释掉，顾客以为没希望就放弃了。

服务用三种语言，而且路由规则刚从「三语共用一条」改成「每种语言一条」。这意味着每种语言的规则要**各自**判断一条请求是不是争议或例外——一种语言的规则写错，只有那种语言的顾客受影响，看整体平均数几乎看不出来。服务里还有一个**翻译服务**，它会生成顾客文本的副本（copies），这些副本要存在批准的系统、30 天后删除。

### 2.3 人物

| 角色                           | 职责                    | 关心什么              | 在决定里的立场                                    |
| ---------------------------- | --------------------- | ----------------- | ------------------------------------------ |
| **管理层（Management）**          | 决定是否服务更多顾客；选择、实施、运行控制 | 扩大服务、效率           | 提议扩大；报告 95%；**最终决定人**                      |
| **Service Director**         | 负责服务控制（路由规则、配置）       | 把路由修好、让服务上线       | 接受 20 条失败，报告修正 ticket 已 Done；要提供部署、重测、运行证据 |
| **Customer Operations**      | 负责顾客数据                | 翻译副本存哪里、存多久       | 已向供应商索取存储和删除证据，还没拿到                        |
| **Operations manager（运营经理）** | 日常运营                  | —                 | 访谈里说「应该删了，但没查过」                            |
| **翻译服务供应商（provider）**        | 处理顾客文本、保存副本           | —                 | 存储和删除证据「待提供」                               |
| **合格的三语复核人**                 | 按政策判定每条请求应走的路由        | 判定准确              | 为审计提供专业判断；审计抽查了他们的判定                       |
| **分析师（analyst）**             | 准备导出数据                | —                 | 合并了 retry 但没记录保留哪一次                        |
| **审计（Audit）**                | 独立检查证据、报告发现、核实整改      | 证据够不够、结论有没有越界、独立性 | 不决定扩大；可以建议控制目标；**不能自己设计控制再自己审**            |

关系：Service Director 和 Customer Operations 是两个不同的负责人——一个管路由（第一个问题），一个管顾客数据（第二个问题），所以两个问题的 action 有不同的 owner。审计把 findings 和要求交给管理层，管理层把 action 记录和证据交回审计（Slide 18）。复核人只回答「这条请求应该走哪条路由」，审计保留对结论的责任。

### 2.4 事情经过

先是**路由规则更新**：原来三语共用的一条规则（会把争议和例外送进 Human Agent 队列）被拆成每语言一条。模型、政策、权限都没动，所以大家可能觉得这是个小改动。之后服务进入**受限的线上试运行**，管理层根据试运行报告「95% 按政策路由」，并提议扩大。

审计开始取证。第一份**导出**有 1,000 行，和登记册的 1,000 条对得上，看起来完整；但逐个 ID 比对发现只有 990 个不同的 ID——10 条请求被重复了、另外 10 条根本不在里面，而且合并 retry 时没记录保留了哪一次。审计因此不能直接用它，回到**同一个保存的 snapshot** 取得修正版。同一时期，审计在翻译这边拿到一份访谈和一份 AI 会议摘要，两者说法不一样（「应该删了，没查过」vs「已删除」）。

用修正版数据，三语复核人逐条判定了改后 400 条的应走路由。结果整体是 380/400——**恰好就是管理层说的 95%**。但拆开看，英语和普通话都是 100%，粤语只有 60/80；再按时间拆，前半段 200/200，**后半段的粤语只有 20/40**。也就是说，问题是在试运行进行到一半之后才在粤语里出现的，原因不明。

之后 Service Director 接受了这 20 条失败，做了一次**后来的修正**，并把 ticket 标为 Done——但这次修正发生在 400 条试运行**之后**，审计手上没有它已部署、已测试、已稳定运行的任何证据。翻译这边，Customer Operations 已经向供应商要证据，还没到。现在管理层要审计给意见：扩大之前，先处理哪个问题？

| 顺序 | 事件                                     | 证据 / 出处         |
| -- | -------------------------------------- | --------------- |
| 1  | 路由规则：三语一条 → 每语言一条                      | Slide 3         |
| 2  | 受限试运行：改后 400 条请求                       | Slide 3、10      |
| 3  | 管理层报告 95%，提议扩大                         | Slide 3 弹窗      |
| 4  | 最初导出：1,000 行 / 990 个 ID / 10 缺 / 10 重复 | Slide 10        |
| 5  | 访谈 vs AI 会议摘要（翻译副本删除）                  | Slide 8         |
| 6  | 修正版导出：1,000 个 ID 全部在、小计对上              | Checked results |
| 7  | 复核人判定 → 380/400；粤语 60/80；后半段 180/200   | Slides 13、17    |
| 8  | 后来的修正，ticket = Done（无部署 / 重测 / 运行证据）   | Slides 19、21    |
| 9  | Customer Operations 向供应商索取翻译证据（待提供）    | Slide 21        |

### 2.5 问题到底是什么

**症状（有记录为证）**：

- 管理层的 95% 在被报告时**没有经过任何检查**：导出、判定方法、处理完成都没查（Slide 3 弹窗）。
- 最初导出缺 10 条、重复 10 条，行数却相等；retry 的合并规则没记录（Slide 10）。
- 20 条粤语争议或例外请求，AI 在转人工之前就给了个案建议——每一条都违反政策（Slide 17）。
- 失败全部集中在后半段，前半段的粤语是 40/40（Slide 13）。
- 修正 ticket = Done，但部署、重测、后续运行都没有证据（Slide 19）。
- 翻译副本的存储期限和删除记录没提供；AI 摘要把「预期」写成了「事实」（Slide 8）。

**根本原因（我的分析）**：

| 根因                                      | 体现                                |
| --------------------------------------- | --------------------------------- |
| **把一个汇总数字当成证据**：95% 没有来源链、没有核对，也没拆开看    | 管理层报告的是平均数，平均数恰好掩盖了一个语言组 25% 的失败率 |
| **数据处理没有留下记录**：retry 怎么合并、哪些 ID 进了导出    | 导出不可靠，结果不可重现                      |
| **把「报告的状态」当成「核实的结果」**：Done、AI 摘要、「应该删了」 | 修正和删除都只有说法，没有运行证据                 |
| **路由规则拆分后没有按语言监控**（**推断**）              | 粤语在后半段出问题，直到审计拆开数据才看到             |

### 2.6 关键数字

| 数字                                             | 出处              | 说明了什么                            |
| ---------------------------------------------- | --------------- | -------------------------------- |
| **95%**                                        | Slide 3         | 管理层的说法；当时没有核对                    |
| **1,000 = 600 + 400**（360/120/120 · 240/80/80） | Slide 10        | 登记册；95% 只关于改后的 400               |
| **1,000 行 / 990 个 ID / 10 缺 / 10 重复**          | Slide 10        | 行数相等掩盖了差异 → 最初导出不能依赖             |
| **380 / 400**                                  | Slide 17        | 修正后整体 = 95%，和管理层一致——**数字对，结论不对** |
| **英 240/240 · 粤 60/80 · 普 80/80**              | Checked results | 失败全在粤语；粤语合规率 75%                 |
| **前半 200/200 · 后半 180/200**；后半粤语 **20/40**     | Slide 13        | 失败全在后半段；后半段粤语只有 50%              |
| **20**                                         | Slide 17        | 20 次违反「先到人工」的政策；政策要求「每一条」        |
| **30 天**                                       | Slide 8         | 删除标准；没有运行证据                      |
| 「**12 minutes**」                               | Slide 20        | 小组写报告的时间                         |

**对不上 / 要小心的地方**：

- 管理层的 95% 和审计核对后的 95% **数值一样**，但前者在报告时没有任何核对，后者是在修正数据、逐条判定之后得到的——**同一个数字，证据质量完全不同**。
- 「380/400」是对登记册里改后 400 条的**全数检查**，没有抽样误差；但它**不能**推到登记册之外，也**不能**代表修正之后的服务。
- 讲义说**没有数字验收标准**，所以不能说「95% 够不够」；但政策本身是「争议和例外**都**要先到人工」，20 条失败就是 20 次不符合。
- 每半段每种语言的请求数相同，但**请求类型（是否例外）可能不同**——Slide 13 的 aria 描述特别提到「两个半段可能在请求类型或运行条件上不同」。

### 2.7 选项（扩大之前，审计优先处理哪个问题）

审计的选择不是「扩不扩大」（那是管理层的），而是**报告里把哪个问题放在前面、建议先做什么**。

| 选项               | 具体做什么                                                                                      | 优点                                         | 缺点 / 风险                            |
| ---------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------ | ---------------------------------- |
| **A. 先处理路由问题**   | 报告 20 条粤语失败为主要发现；建议 Service Director 查明原因、修正；扩大前由审计核实部署、重测（原失败 + 新风险）、后续运行；翻译问题作为单独的证据缺口列出 | 已经**确认**有违规，直接伤害顾客；扩大会让更多粤语顾客受影响；修正的核实路径清楚 | 翻译的隐私问题可能被看成次要                     |
| **B. 先处理翻译副本问题** | 先要求供应商的存储和删除证据，确认没有超期保留                                                                    | 扩大会让更多顾客文本进入翻译服务，隐私风险随量放大                  | 目前只是**证据缺口**，没有证据说明真的违规；而路由已有确认的违规 |
| **C. 两个都做，不分先后** | 两项 action 并列                                                                               | 不会漏                                        | 讲义明确要求「解释优先顺序」；不排序就没有回答问题          |
| **D. 审计建议暂停扩大**  | 报告里写「审计决定不同意扩大」                                                                            | 看起来稳妥                                      | **越权**：管理层决定扩大；审计只报告发现、局限和建议       |

### 2.8 分析（用本讲框架）

- **证据三问（Slide 5）**：95% 一开始三项都不过——导出不**可靠**（缺 / 重复），「入队」与「处理完成」不**相关**，平均数对粤语的覆盖不**充分**说明问题。
- **数据剖析（Slide 12）**：最初导出同时有 Uniqueness（10 重复）和 Completeness（10 缺）问题，行数对账查不出来。
- **按组和期间（Slide 13、25）**：*An average can hide group differences*——95% 是真的，但它藏住了「后半段粤语 50%」。
- **Finding 四件套（Slide 17）**：Criterion（先到人工）· Condition（20/400 失败，全是粤语争议 / 例外）· Potential risk（顾客可能在没有必需复核的情况下行动）· Evidence limits（原因、实际损失、处理完成未知）。
- **跟进（Slide 19）**：Done 只是 Reported status；关闭要部署、重测、后续运行三类证据。
- **翻译（Slides 8、21）**：只有 design（政策）和一句「应该删了」；没有 operation 证据 → 证据不足，不是不符合。

用第 9 节的 `ExportReconcileLab`、第 12 节的 `GroupBreakdownLab`、第 18 节的 `FindingBuilderLab` 和第 17 节的 `ActionClosureLab` 可以把这几步自己走一遍。

### 2.9 建议和反方

**我的建议**：选 **A**——扩大之前**优先处理路由问题**，同时把翻译问题作为**单独的、未解决的证据缺口**写进报告。理由：(1) 路由问题是**已确认的**政策违规（20 次），翻译问题目前是**证据缺口**（不知道有没有违规）；(2) 路由失败**直接伤害顾客**——需要人工判断的争议被 AI 先给了建议，顾客可能据此放弃申诉或错过期限；(3) 扩大会让更多粤语顾客走进同一条规则，而 400 条试运行发生在修正**之前**，修正后的服务**完全没有证据**；(4) 核实路径清楚：部署证据 → 重测粤语争议 / 例外和其他语言 → 足够的修正后运行记录。翻译那边，Customer Operations 已在索取证据，报告应写明「批准存储和 30 天删除仍未核实」，并在拿到证据前不下结论。是否扩大由管理层决定。

**最强的反方**：选 B——扩大意味着更多顾客的文本被翻译服务复制，如果副本没删、存在未批准的系统里，这是**每一位**顾客都受影响的隐私问题，而且一旦泄露无法挽回；路由问题至少只影响粤语的争议和例外，而且管理层已经修了。我的回应：「已经修了」只是 ticket 状态，没有证据；而翻译问题没有任何证据说明违规，把它排在已确认的违规前面，就是用推测压过证据。但这个反方提醒了一点：报告里要写清翻译问题**也必须在扩大前解决或接受风险**，而不是「次要」。

**什么会改变答案**：如果审计拿到了修正的部署证据、重测全部通过、修正后有足够的运行记录（路由问题可以关闭），重心就转到翻译证据；如果供应商的证据显示副本存在未批准的系统或超过 30 天，翻译就变成和路由同等甚至更高的优先级。

### 2.10 课上 / 考试可能怎么问

**管理层说 95%，审计核对后也是 380/400 = 95%。那管理层说的对不对？**

> 数字对，结论不对。95% 本身没错，但它是一个**平均数**：英语和普通话 100%，粤语 75%，后半段粤语只有 50%，20 条失败**全是**粤语的争议或例外。政策是「争议和例外**每一条**都要先到人工」，所以这 20 条每一条都是不符合，不能用「95% 很高」来掩盖。另外，管理层报告时没有核对导出、判定方法和处理完成，那时候的 95% 没有证据支持；审计的 95% 有证据，但只覆盖修正之前、登记册里的 400 条。

**English answer template：Which issue should audit prioritise before Alderbrook serves more customers?**

> *I would prioritise the routing issue and report the translation issue separately as an open evidence gap.* Against the approved policy that disputes and exceptions must reach a trained Human Agent before case-specific advice, 380 of the 400 registered requests after the routing-rule update complied, but all 20 failures were Cantonese disputes or exceptions in the later half of the trial, where the AI Assistant gave case-specific advice first. Customers may have acted without the required review; the cause, actual customer loss and completed Human Agent handling are not established. The Service Director reports the correction as Done, but deployment, retests of the original failures and new risks, and later operation have not been verified, so the action should stay open. Separately, approved storage and 30-day deletion of translation copies remain unverified; Customer Operations has requested provider evidence. Management decides whether to serve more customers.

**本案例里有哪几处「说法 ≠ 证据」？**

> - 管理层的 95%（没核对导出、判定方法、处理完成）；
> - AI 会议摘要「副本 30 天后删除」（原始访谈说的是「应该删了，没查过」）；
> - 行数 1,000 = 1,000（掩盖了 10 缺 + 10 重复）；
> - 「到达 Human Agent 队列」（不证明处理完成）；
> - 修正 ticket = Done（只是报告的状态）。

---

## 3. 🟡 Chapter 3C · Evidence collection 概览（Slide 4）

![3C Evidence collection：Fit for the claim · Trace and protect · Corroborate](images/page_04.png)

*3C Evidence collection：Fit for the claim · Trace and protect · Corroborate（Slide 4）*

| 课件原文                                                           | 中文                | 对应本讲    |
| -------------------------------------------------------------- | ----------------- | ------- |
| **Fit for the claim** — Relevant, reliable and sufficient      | 配得上说法：相关、可靠、充分    | 第 4 节   |
| **Trace and protect** — Authorised sources, changes and access | 追溯并保护：授权的来源、改动、访问 | 第 5–6 节 |
| **Corroborate** — Check extracts, tools and interviews         | 相互印证：核对导出、工具输出和访谈 | 第 7–9 节 |

---

## 4. 🔴 证据要配得上说法：Relevant · Reliable · Sufficient（Slide 5）

![Match the evidence to the claim：入队 ≠ 处理完成（相关）· 来源和处理可信吗（可靠）· 10 份副本 ≠ 不同事件（充分）](images/page_05.png)

*Match the evidence to the claim：入队 ≠ 处理完成（相关）· 来源和处理可信吗（可靠）· 10 份副本 ≠ 不同事件（充分）（Slide 5）*

| 课件原文                                       | 中文                 | 要问的问题（Slide 5）                                     | 例子                                                     |
| ------------------------------------------ | ------------------ | -------------------------------------------------- | ------------------------------------------------------ |
| **Relevant** — Addresses the claim         | **相关**：回答的正是这个说法   | Does arrival prove completed handling?             | 「进了 Human Agent 队列」回答不了「Human Agent 处理完了」              |
| **Reliable** — Trusted source and handling | **可靠**：来源可信、处理过程可信 | Can we trust the source and the record's handling? | 来源不明的 Excel、被 AI 摘要改写过的话                               |
| **Sufficient** — Enough relevant coverage  | **充分**：相关的覆盖面够     | Do we cover enough events and periods?             | 同一个事件的 **10 份副本** ≠ **10 个不同事件**（A, A, A ≠ A, B, C, D） |

> **💡 三个词怎么区分（小白版）**
>
> 想象你要证明「这家餐厅每天都打扫厨房」：
>
> - **不相关**：拿出一张「餐厅有打扫规定」的海报——它说的是规定，不是有没有打扫。
> - **不可靠**：拿出一张经理手写、没有日期、谁都能改的打卡表。
> - **不充分**：只拿出上周一的一张照片，或者同一张照片复印了十份。
>
> 三项要**同时**满足。证据再多，只要不相关就没用；再相关，来源不可靠也没用。

> **➕ ➕ 课外补充：审计准则里的同一组概念**
>
> - IIA 的 **Global Internal Audit Standards** 要求内审收集的信息「relevant, reliable and sufficient」，和这一页的三个词完全一样。
> - 外部审计准则（ISA 500、PCAOB AS 1105）的说法是 **sufficient appropriate audit evidence**：*sufficient* 是数量，*appropriate* 是质量，而质量又分 **relevance**（相关）和 **reliability**（可靠）。所以本质也是这三件事。

*（网页版此处是点选练习：这份证据的问题出在 Relevant、Reliable 还是 Sufficient？（Slide 5）；下表是全部题目和答案）*

| 情景                                                  | 答案                           | 理由                                            |
| --------------------------------------------------- | ---------------------------- | --------------------------------------------- |
| 用「请求进了 Human Agent 队列」的记录，证明「Human Agent 完成了处理」     | **Relevant（证据回答的不是这个说法）**    | Slide 5 的原例：到达队列 ≠ 处理完成，证据和说法对不上              |
| 把同一个请求的 10 份副本当成 10 条独立证据                           | **Sufficient（覆盖的事件 / 期间不够）** | 10 copies ≠ different events：份数多不等于覆盖的事件多     |
| 从分析师个人电脑上一份来历不明、没有修改记录的 Excel 里取数                   | **Reliable（来源或处理过程不可信）**     | 来源和处理过程都追不回去（没有 provenance），不能信任              |
| 只检查了英语请求，就支持「三种语言的路由都符合政策」                          | **Sufficient（覆盖的事件 / 期间不够）** | 证据相关，但只覆盖一个语言组，覆盖面不够                          |
| AI 会议摘要写着「副本 30 天后删除」，而原始访谈说「应该删了，但没查过」             | **Reliable（来源或处理过程不可信）**     | 处理过程（AI 摘要）改变了原意；要回到批准的原始记录                   |
| 用「政策规定 30 天删除」证明供应商实际删除了副本                          | **Relevant（证据回答的不是这个说法）**    | 政策只证明有规则（design），回答不了「实际删了没有」（operation）      |
| 一次 walkthrough 显示一条例外请求先到了 Human Agent，就说「例外总是先到人工」 | **Sufficient（覆盖的事件 / 期间不够）** | 一次走查覆盖一个事件，不能说明整个审计期间每一次都这样（Slide 9）          |
| 导出文件和登记册行数都是 1,000，就当作导出可靠                          | **Reliable（来源或处理过程不可信）**     | 行数相等掩盖了 10 条重复和 10 条缺失；记录的处理过程没被核实            |
| 只用审计期第一周的记录支持整个审计期的说法                               | **Sufficient（覆盖的事件 / 期间不够）** | 期间覆盖不够：Do we cover enough events and periods? |

---

## 5. 🔴 把发现追溯回证据：Provenance（Slide 6）

![Trace a finding back to its evidence：Authorised source → Documented preparation → Checked working evidence → Supported finding](images/page_06.png)

*Trace a finding back to its evidence：Authorised source → Documented preparation → Checked working evidence → Supported finding（Slide 6）*

**Provenance（来源链 / 出处）**：*Where evidence came from and how it changed.* 证据从哪里来、中间怎样被改动过。审计的每一个结论，都要能**一步步追回到原始记录**。

| 环节                                       | 正面（Slide 6）                                     | 翻面（View terms）                                                                                                                                                                              |
| ---------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1 Authorised source**（授权的来源）           | Identity and version · Period and file hash     | **Identity and origin**：写下提供这份记录的记录名、系统或保管人（custodian）。**Version and period**：用的是哪个版本、修订或 snapshot，证据覆盖哪些日期。**File hash**：保存原始文件的数字指纹（哈希值），之后用**同样的方法**重算，检查有没有被改过。**哈希一致不能证明来源本身是正确或完整的。** |
| **2 Documented preparation**（记录准备过程）     | Fields, filters and joins · Change history      | **Fields and filters**：保留或排除了哪些字段和记录、为什么。**Joins and adjustments**：怎样连接不同来源、怎样处理重复记录、缺失值、日期不一致。**Change history**：保留重建工作副本所需的步骤、规则和版本。                                                      |
| **3 Checked working evidence**（核对过的工作证据） | Match records · Reconcile totals                | **Match records**：用 ID 或等价的引用和来源比对，找出缺失、多出、重复的项目。**Reconcile key totals**：把相关的计数或金额和来源核对；**用之前先解释差异**。                                                                                      |
| **4 Supported finding**（有支持的发现）          | Test rule and result · Evidence link and limits | **Criterion and result**：记录测试的要求和证据支持的结果。**Evidence link and limits**：每个发现都链接到底层记录或 workpaper；写明范围，以及证据**不能**证明什么。                                                                          |

> **🎯 考点：哈希证明什么、不证明什么**
>
> **File hash 相同** = 这个文件从保存到现在**没被改过**（完整性）。  
> 它**不**证明：文件的内容本来就是对的（来源可能导出错了）、文件包含了全部记录（导出时可能就漏了 10 条）。  
> 所以 Alderbrook 的最初导出就算有哈希，也救不了它的缺失和重复——那要靠第 3 环的「Match records / Reconcile totals」。

> **🧠 和 Alderbrook 对一下**
>
> - 第 1 环：保存的 source snapshot、提取时间、路由期间（导出记录了这些 ✓）。
> - 第 2 环：**retry 合并没记录保留了哪一次** ✗——这一环断了，别人没法重建工作副本。
> - 第 3 环：最初导出逐 ID 比对 → 990 个 ID ✗；修正版 → 1,000 个、按期间和语言小计都对上 ✓。
> - 第 4 环：Slide 17 的 finding，写了标准、结果、局限 ✓。

*（网页版此处是点选练习：这一步属于 provenance 链的哪一环？（Slide 6）；下表是全部题目和答案）*

| 情景                                   | 答案                                     | 理由                                              |
| ------------------------------------ | -------------------------------------- | ----------------------------------------------- |
| 记下数据来自哪个系统、谁提供的、用的是哪个 snapshot、覆盖哪几天 | **Authorised source（授权的来源）**           | Identity and origin + Version and period        |
| 记录合并 retry 时保留了哪一次尝试、为什么             | **Documented preparation（记录准备过程）**     | Joins and adjustments：怎样处理重复、缺失和不一致都要写下来        |
| 把导出里的请求 ID 和登记册逐个比对，找出缺失、多出、重复的      | **Checked working evidence（核对过的工作证据）** | Match records                                   |
| 写明测试的规则和结果，链接到 workpaper，并说明证据不能证明什么 | **Supported finding（有支持的发现）**          | Criterion and result + Evidence link and limits |
| 保存原始文件的哈希值，之后用同样的方法重算比较              | **Authorised source（授权的来源）**           | File hash 证明文件后来没被改；但哈希相同不能证明来源本身正确或完整          |
| 记录删掉了哪些字段、过滤掉了哪些记录、为什么               | **Documented preparation（记录准备过程）**     | Fields and filters                              |
| 按期间和语言核对小计，差异解释清楚再用                  | **Checked working evidence（核对过的工作证据）** | Reconcile key totals                            |
| 保留重建工作副本需要的每一步、规则和版本                 | **Documented preparation（记录准备过程）**     | Change history                                  |

---

## 6. 🟡 怎样保护审计副本（Slide 7）

![How to protect an audit copy：只取需要的字段 → 受控的审计工作区（限制访问、访问日志）→ 原件不动、在副本上分析 → 保留与处置规则](images/page_07.png)

*How to protect an audit copy：只取需要的字段 → 受控的审计工作区（限制访问、访问日志）→ 原件不动、在副本上分析 → 保留与处置规则（Slide 7）*

**Pseudonymised records（假名化记录）**：*Records with personal identifiers replaced.* 个人标识（姓名、账号等）被替换成代号的记录。注意它和「匿名化」不同：假名化后，持有对照表的人仍然可以还原，所以**仍然是个人数据**，仍要保护。

| 图中的元素                                                                  | 意思                                |
| ---------------------------------------------------------------------- | --------------------------------- |
| **Collect only needed fields** → Minimal approved fields               | 只取完成审计需要的、经批准的最少字段                |
| **Outside current authority**：Raw transcripts · Personal-tool accounts | 原始对话记录、员工个人工具账户**不在当前授权内**，需要另行授权 |
| **Controlled audit workspace**（Restricted access）                      | 受控的审计工作区：限制谁能进                    |
| **Access log**（Read / change）                                          | 记录谁读了、谁改了                         |
| **Original**（No changes） vs **Audit copy**（Analyse here）               | 原件不动，在副本上分析                       |
| **Retention and disposal rules**                                       | 按保留和安全处置的规则处理副本                   |

**保护审计副本的三条原则**：

| 阶段                    | 课件原文                                                                                       | 中文                        |
| --------------------- | ------------------------------------------------------------------------------------------ | ------------------------- |
| **Collection**        | Get approval. Collect only what you need. Replace or remove identifiers where appropriate. | 先取得批准；只收集需要的；适当时替换或移除标识   |
| **Secure handling**   | Use approved secure transfer and storage. Restrict and log access.                         | 用批准的安全传输和存储；限制并记录访问       |
| **Use and retention** | Keep the original intact. Work on a copy. Follow retention and secure disposal rules.      | 原件保持完整，在副本上工作；遵守保留和安全处置规则 |

> **💡 为什么审计也要守数据规则**
>
> 审计员拿着最敏感的数据（顾客请求、路由记录），自己也是一个风险点。如果审计副本泄露了，或者审计员越过授权看了原始对话，审计本身就违反了它要检查的那些规则——而且审计的证据也会因为「取得方式不当」而站不住。所以 Alderbrook 的审计只用假名化字段和删去敏感内容的摘录，需要更多就去申请授权（第 5 讲 Slide 15 同一个原则）。

---

## 7. 🔴 核对 AI 会议摘要（Slide 8）

![Check Alderbrook's AI meeting summary：批准的访谈记录「应该已经删了，不过我们没查过」vs AI 摘要「副本 30 天后删除」](images/page_08.png)

*Check Alderbrook's AI meeting summary：批准的访谈记录「应该已经删了，不过我们没查过」vs AI 摘要「副本 30 天后删除」（Slide 8）*

|        | 批准的访谈记录（Approved interview record）                                                               | AI 会议摘要（AI meeting summary）                         |
| ------ | ------------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| 原话     | "The translation copies **should have been** deleted after 30 days, **tho we haven't checked**." | "Translation copies **are deleted** after 30 days." |
| 意思     | 预期会删除；**运行情况还没检查**                                                                               | 把预期写成了**事实**                                        |
| 能当什么证据 | 管理层**说**有一条 30 天删除的预期（只是一个说法，不是运行证据）                                                             | 不能当证据：它改变了原意                                        |

**规则**：*Use approved inputs, tools and processing locations.* 用**批准的**输入、工具和处理地点。例：如果工具读了一份扫描件（**OCR**，光学字符识别），要把**关键字段和原始扫描件核对**。

页面的 aria 说明把重点讲得很清楚：**来源说的是「预期删除但没检查」，AI 摘要错误地把删除说成事实。要核实意思和是否允许这样处理，并把 OCR 的关键字段和原件对照。**

> **⚠️ 踩坑：AI 摘要会「抹平」不确定性**
>
> 摘要工具倾向于把口语里的「应该」「大概」「我们还没查」删掉，留下一句干净的陈述。审计里恰恰是这些限定词最重要：「应该删了」= 没有证据；「删了」= 有证据。所以凡是 AI 生成的摘要、转录、OCR，**关键的说法都要回到原始记录核对**。

> **🎯 Slide 8 BRAINSTORM · 我的解答**
>
> **什么证据能说明供应商遵守了 30 天删除的规定？**
>
> 按 design → implementation → operation（第 5 讲 Slide 12）一层层要：
>
> 1. **合同 / 数据处理协议（DPA）条款**：供应商承诺副本只存批准的位置、30 天后删除（design，仍是说法）。
> 2. **配置证据**：供应商系统里的保留期设置（retention setting = 30 天）、存储位置；最好是审计能看到的系统截图或导出，不是供应商口头说（implementation）。
> 3. **运行证据**：
>    - **删除日志 / 删除记录**：抽样一批**已超过 30 天**的副本 ID，查删除时间是否 ≤ 创建时间 + 30 天；
>    - **存储清单（inventory）对账**：当前仍存在的副本里，有没有创建超过 30 天的（应该是 0）；
>    - 覆盖**审计期间**、**三种语言**，不只看一天。
> 4. **独立的保证报告**：例如供应商的 SOC 2 Type II（Type II 覆盖一段期间的运行有效性），但要看它的范围是否包括这个翻译服务和保留控制。
> 5. 证据的**来源链**：谁提供的、哪个系统、哪个期间（Slide 6），以及是否在审计授权内取得。
>
> 拿不到 3，就只能写「**证据不足**」，不能写「符合」，也不能写「不符合」。

---

## 8. 🔴 用运行证据核对说法：Corroboration（Slide 9）

![Check a statement against operating evidence：经理说「例外总是先到受训 Human Agent」；一次走查对上了，但要用整个审计期间的运行记录和独立测试检验](images/page_09.png)

*Check a statement against operating evidence：经理说「例外总是先到受训 Human Agent」；一次走查对上了，但要用整个审计期间的运行记录和独立测试检验（Slide 9）*

**Corroboration（印证 / 佐证）**：*Check a statement against other records and tests.* 用其他记录和测试核对一个说法。

例子：经理说 **"Exceptions always reach a trained Human Agent."**

|    | 预期（批准的政策）               | 观察（一次走查 walkthrough）      |
| -- | ----------------------- | ------------------------- |
| 对象 | 争议 / 例外                 | 挑了一条例外请求                  |
| 结果 | 先到受训 Human Agent，再给个案建议 | 先到受训 Human Agent，再给个案建议 ✓ |

**然后在整个审计期间检验这个说法**：

- **Operating records**（运行记录）：请求 · 语言 · 审计期间
- **Independent tests**（独立测试）：按同一份政策检查

**One matching walkthrough cannot show the control worked every time.** 一次对得上的走查，不能说明控制每一次都有效。

**View verification principles（弹窗）**：

| 原则                                      | 课件原文                                                                                                                                     | 中文                                                  |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| **Question claims made with certainty** | Watch for words like "always", "absolutely" and "definitely". What does the claim cover? What evidence supports that level of certainty? | 对说得很肯定的说法要警惕：「总是」「绝对」「肯定」。这个说法覆盖什么范围？什么证据撑得起这种确定程度？ |
| **Identify the expected control**       | Write down what should happen. Ask for the policy and, where relevant, the deployed rule, configuration or code that implements it.      | 写下应该发生什么。要政策，必要时要**实际部署的规则、配置或代码**                  |
| **Test what happened**                  | Compare expected and observed results using operating records and independent tests. Include exceptions and relevant groups and periods. | 用运行记录和独立测试比较预期和实际；包括例外、相关的群体和期间                     |
| **Report the limit**                    | A policy, a code path or one successful walkthrough does not establish consistent operation.                                             | 一份政策、一条代码路径、一次成功的走查，都**不能证明一直在运行**                  |

> **🧠 Walkthrough 是什么，能证明什么**
>
> **Walkthrough（走查）**：审计员跟着**一笔**交易从头走到尾，看流程是不是像文件描述的那样。它的作用是**理解流程、确认控制存在（implementation）**。它**不能**证明控制在一段时间里一直有效（operation），因为它只看了一个事件。这就是 Slide 5 的「Sufficient」：一个事件覆盖不了整个期间。
>
> Alderbrook 正好是反例：经理说「总是」，一次走查也对上了，但改后 400 条里有 20 条粤语例外没有先到人工。

---

## 9. 🔴 能依靠 Alderbrook 的导出吗（Slide 10）

![Can we rely on Alderbrook's export?：登记册 1,000 条；导出 1,000 行但只有 990 条请求，10 条缺失、10 行重复；retry 合并没记录保留了哪一次](images/page_10.png)

*Can we rely on Alderbrook's export?：登记册 1,000 条；导出 1,000 行但只有 990 条请求，10 条缺失、10 行重复；retry 合并没记录保留了哪一次（Slide 10）*

|          | 来源登记册（Source register） | 最初导出（Initial export）    |
| -------- | ---------------------- | ----------------------- |
| 数量       | **1,000** 个不同的在线请求     | **1,000** 行             |
| 改前 / 改后  | 600 / 400              | 讲义没给                    |
| 不同的请求 ID | 1,000                  | **990**                 |
| 缺失       | —                      | **10** 条登记的请求不在导出里      |
| 多出       | —                      | **10** 行重复了已有的请求        |
| Retries  | —                      | 分析师**合并了重试，但没记录保留了哪一次** |

**行数相等掩盖了这些差异**：990 + 10（重复）= 1,000 行，正好等于登记册的 1,000 条。只做「行数对账」会得出「导出完整」的错误结论。

> **🎯 Slide 10 BRAINSTORM · 我的解答**
>
> **审计能依靠这份导出核实 95% 的说法吗？** **不能**。
>
> 1. **Completeness**：10 条登记的请求不在里面——如果它们恰好是失败的，95% 就被高估了；
> 2. **Uniqueness**：10 行是重复——如果重复的是合规的请求，分子分母都被灌水；
> 3. **Retry 规则没记录**：如果一条请求第一次被 AI 直接建议（失败）、第二次重试才转人工，保留「最后一次」就把失败藏起来了；而且别人没法重现；
> 4. 95% 只关于**改后 400 条**，导出连「改后有几行」都还没核对。
>
> **先检查或修正什么？**
>
> 1. **回到同一个保存的 snapshot**，取得授权的修正版导出（不要在有问题的导出上「手工修补」）；
> 2. **逐个 ID 和登记册比对**：确认 1,000 个 ID 都在、没有多出、没有重复；
> 3. **按期间（改前 / 改后）和语言核对小计**：600 / 400，360 / 120 / 120，240 / 80 / 80；
> 4. **定义并记录 retry 规则**（例如「以第一次尝试为准，因为顾客看到的就是第一次的回答」——这是**我的假设**，讲义只说规则要记录）；
> 5. 然后才看**每条路由是怎样对照政策判定的**（谁判、依据什么），以及「入队」和「处理完成」的区别。
>
> （Alderbrook 后来就是这样做的：修正版 1,000 个 ID 全在、小计对上、retry 规则已记录。）

*（网页版此处可以逐项运行检查，并用两个滑块假设缺失 / 重复的行属于哪个期间）*

| 检查                  | 结果               | 说明                                                                           |
| ------------------- | ---------------- | ---------------------------------------------------------------------------- |
| 行数对账：导出行数 vs 登记册数   | 1,000 = 1,000 ✓  | 看起来对得上——但行数相等不说明内容相同。这是 Slide 10 的陷阱：Equal row totals hid these differences。 |
| 不同 ID 的个数           | 990 ≠ 1,000 ✗    | 有 10 行重复了已有的请求 ID（Uniqueness）。                                               |
| 逐个 ID 和登记册比对        | 10 条登记的请求不在导出里 ✗ | Completeness：缺的 10 条可能恰好是失败的请求。                                              |
| 按期间（改前 / 改后）和语言核对小计 | 要做：讲义只给了总数       | 即使总数对上，也要按期间和语言对：95% 的说法只关于改后的 400 条。                                        |
| retry 合并规则有没有记录     | 没有记录保留了哪一次 ✗     | 如果保留的是「最后一次成功的转人工」，第一次 AI 先给了建议的失败就被藏起来了；也没法重现。                              |

敏感度（假设）：行数始终是 1,000，但如果缺失的 10 条都是改后的失败、重复的 10 行都是改后的合规请求，导出算出的改后合规率是 97.5%；只有重复没有缺失时是 95.1%；反过来（缺失的是改后合规、重复的是改后失败）低到 92.5%。修正后的真实结果是 380 / 400 = 95.0%。

---

## 10. 🟡 Chapter 3D · Audit analytics 概览（Slide 11）

![3D Audit analytics：Check the dataset · Interpret results · Reproduce](images/page_11.png)

*3D Audit analytics：Check the dataset · Interpret results · Reproduce（Slide 11）*

| 课件原文                                                     | 中文               | 对应本讲   |
| -------------------------------------------------------- | ---------------- | ------ |
| **Check the dataset** — Population, fields and integrity | 检查数据集：总体、字段、完整性  | 第 11 节 |
| **Interpret results** — Groups, trends and clear counts  | 解读结果：分组、趋势、清楚的计数 | 第 12 节 |
| **Reproduce** — Keep the inputs, rules and result        | 可重现：保留输入、规则和结果   | 第 13 节 |

---

## 11. 🔴 分析之前先检查审计数据：Data profiling（Slide 12）

![Inspect the audit data before analysis：Accuracy（80 ≠ 800）· Uniqueness（102 出现两次）· Completeness（103 缺失）· Validity（unknown code）](images/page_12.png)

*Inspect the audit data before analysis：Accuracy（80 ≠ 800）· Uniqueness（102 出现两次）· Completeness（103 缺失）· Validity（unknown code）（Slide 12）*

**Data profiling（数据剖析）**：*Inspect fields, counts and values before analysis.* 分析之前先看字段、计数和值。

Slide 12 的审计工作数据：

| Event | Source amount | Audit copy | Recorded route   | 问题                      |
| ----- | ------------- | ---------- | ---------------- | ----------------------- |
| 101   | 120           | 120        | Human Agent      | —                       |
| 102   | 80            | **800**    | Human Agent      | ① Accuracy；② Uniqueness |
| 102   | 80            | 80         | **unknown code** | ② Uniqueness；④ Validity |
| 104   | 50            | 50         | AI Assistant     | —                       |

来源登记册的 event ID：101 · 102 · **103** · 104 → ③ Completeness：103 不在副本里。

| 检查                   | 课件原文                                                         | 中文                   | 怎么查                        |
| -------------------- | ------------------------------------------------------------ | -------------------- | -------------------------- |
| **1 · Accuracy**     | Source 80 ≠ Audit copy 800                                   | **准确性**：副本里的值和来源一致吗  | 关键字段和来源逐条对照（或抽样对照）         |
| **2 · Uniqueness**   | Event 102 appears twice                                      | **唯一性**：一个事件只出现一次吗   | 按 ID 计数，找出现 > 1 次的         |
| **3 · Completeness** | Compare the two ID lists. Event 103 is missing from the copy | **完整性**：来源的每个 ID 都在吗 | 两份 ID 清单互相比对（两个方向都查：缺的和多的） |
| **4 · Validity**     | Allowed routes: Human Agent · AI Assistant                   | **有效性**：值在允许范围内吗     | 和允许值清单（代码表）比对              |

> **🎯 考点：这张小表也有「行数相等」的陷阱**
>
> 副本 4 行，来源 4 条——行数对得上。但 102 重复了一次、103 少了一次，正好抵消。和 Slide 10 的 1,000 = 1,000 是同一个陷阱，只是缩小了。**行数对账是必要的，但不是充分的**；一定要逐个 ID 比对。

下面的小实验默认是 Slide 12 原样。试试：把第二行的 102 改成 103、金额改成 95、路由改成 AI Assistant，再把第一行 102 的金额改回 80——四项检查会一项项变绿。（103 的来源金额讲义没给，95 是**假设**。）

*（网页版此处可以改审计副本的 ID、金额、路由，加 / 删行，看四项检查怎么变；下表是两个预设的结果）*

来源登记册：101（120） · 102（80） · 103（95，假设） · 104（50）；允许的路由：Human Agent / AI Assistant。

**Slide 12 原样**

| Event | 金额  | 路由           | 问题                                  |
| ----- | --- | ------------ | ----------------------------------- |
| 101   | 120 | Human Agent  | —                                   |
| 102   | 800 | Human Agent  | 来源金额 80，副本 800；ID 102 出现 2 次        |
| 102   | 80  | unknown code | ID 102 出现 2 次；「unknown code」不是允许的路由 |
| 104   | 50  | AI Assistant | —                                   |

1 · Accuracy：来源金额 80，副本 800　2 · Uniqueness：ID 102 出现 2 次；ID 102 出现 2 次　3 · Completeness：来源有 103，副本里没有　4 · Validity：「unknown code」不是允许的路由。**行数一样（4 = 4），但四项检查发现了问题——「行数相等」会把重复和缺失互相抵消掉（Slide 10 的情形）。先回到来源修正，再分析。**

**修正后（从同一 snapshot 重新导出）**

| Event | 金额  | 路由           | 问题 |
| ----- | --- | ------------ | -- |
| 101   | 120 | Human Agent  | —  |
| 102   | 80  | Human Agent  | —  |
| 103   | 95  | AI Assistant | —  |
| 104   | 50  | AI Assistant | —  |

1 · Accuracy：✓　2 · Uniqueness：✓　3 · Completeness：✓　4 · Validity：✓。**四项检查都通过：可以在这份副本上做分析（仍要记录来源、规则，保证别人能重做）。**

*（网页版此处是点选练习：这是哪一项数据质量问题？（Slide 12）；下表是全部题目和答案）*

| 情景                          | 答案                    | 理由                                 |
| --------------------------- | --------------------- | ---------------------------------- |
| 来源金额 80，审计副本里是 800          | **Accuracy（值不对）**     | 副本的值和来源不一致                         |
| 登记册有 Event 103，副本里没有        | **Completeness（缺记录）** | 比较两份 ID 清单才找得到                     |
| Event 102 在副本里出现两次          | **Uniqueness（重复）**    | 同一事件被算了两次                          |
| 路由字段写着「unknown code」        | **Validity（不是允许的值）**  | 允许的路由只有 Human Agent 和 AI Assistant |
| 导出 1,000 行里只有 990 个不同的请求 ID | **Uniqueness（重复）**    | 10 行重复了已有的请求                       |
| 语言字段出现「FR」，而服务只支持英语、粤语、普通话  | **Validity（不是允许的值）**  | 值不在允许的代码表里                         |
| 同一个请求的两次 retry 被当成两条请求      | **Uniqueness（重复）**    | 一个请求出现了两次；还要记录保留哪一次                |
| 副本里的时间戳都比来源晚 8 小时（时区转换出错）   | **Accuracy（值不对）**     | 值存在、格式合法，但和来源不一致                   |
| 登记的 10 条请求不在导出里             | **Completeness（缺记录）** | The export is missing 10 requests  |

---

## 12. 🔴 Alderbrook：在时间上找到失败（Slide 13）

![Alderbrook: locate failures in time：路由规则更新后，前半段 200/200、后半段 180/200；粤语 40/40 → 20/40；20 条失败全是后半段的粤语](images/page_13.png)

*Alderbrook: locate failures in time：路由规则更新后，前半段 200/200、后半段 180/200；粤语 40/40 → 20/40；20 条失败全是后半段的粤语（Slide 13）*

改后 400 条，每半段 200 条（英语 120、粤语 40、普通话 40）：

|         | 英语      | 粤语             | 普通话   | 合计                |
| ------- | ------- | -------------- | ----- | ----------------- |
| **前半段** | 120/120 | **40/40**      | 40/40 | **200/200**（100%） |
| **后半段** | 120/120 | **20/40**      | 40/40 | **180/200**（90%）  |
| **合计**  | 240/240 | **60/80**（75%） | 80/80 | **380/400**（95%）  |

**380 of 400 complied overall. All 20 failures were later Cantonese requests.**

> **🎯 Slide 13 BRAINSTORM · 我的解答**
>
> **要解释失败为什么出现在后半段，你会比较什么？**
>
> 只比较「前半段粤语」和「后半段粤语」这两组（其他四组都是 100%，不是重点）：
>
> 1. **路由配置**：两段时间的粤语路由规则版本是否相同？中间有没有改过规则、阈值、关键词表或 prompt？（每条记录都连着路由配置——Checked results 里说了。）
> 2. **请求类型**：两段的粤语请求里，争议和例外各占多少？后半段是不是例外更多，或者出现了新的例外类型？（讲义说「例外类型有没有变化没有确认」。）
> 3. **请求内容 / 措辞**：后半段是否更多粤英夹杂、口语、繁简混用？是否有新的福利项目或政策措辞？
> 4. **上游服务**：翻译服务在后半段有没有变更或故障（翻译错了，路由就判错了）？
> 5. **运行条件**：时段（非工作时间）、请求量、Human Agent 队列是否满了导致回退到 AI？
> 6. **判定一致性**：两段的「应走路由」是否由同一位粤语复核人、按同一版本的政策判定？审计抽查判定时，有没有覆盖后半段？
>
> 比较的时候，**只能说相关，不能直接说因果**：在找到证据之前，报告里的原因仍然写「未确认」。

*（网页版此处可以切换四种分组，看同一批 400 条的合规率）*

**合计（管理层的 95%）**

| 组        | 合规 / 请求   | 合规率   |
| -------- | --------- | ----- |
| 改后 400 条 | 380 / 400 | 95.0% |

380 / 400 = 95.0%。和管理层报告的 95% 一致——但一个平均数看不出失败集中在哪里。

**按语言**

| 组   | 合规 / 请求   | 合规率    |
| --- | --------- | ------ |
| 英语  | 240 / 240 | 100.0% |
| 粤语  | 60 / 80   | 75.0%  |
| 普通话 | 80 / 80   | 100.0% |

失败全部在粤语：60 / 80 = 75.0%；英语、普通话 100%。平均数把一个语言组的问题摊薄了。

**按前后半段**

| 组   | 合规 / 请求   | 合规率    |
| --- | --------- | ------ |
| 前半段 | 200 / 200 | 100.0% |
| 后半段 | 180 / 200 | 90.0%  |

前半段 100%，后半段 90.0%：失败是后来才出现的——要问那段时间发生了什么变化。

**语言 × 半段**

| 组         | 合规 / 请求   | 合规率    |
| --------- | --------- | ------ |
| 前半段 · 英语  | 120 / 120 | 100.0% |
| 前半段 · 粤语  | 40 / 40   | 100.0% |
| 前半段 · 普通话 | 40 / 40   | 100.0% |
| 后半段 · 英语  | 120 / 120 | 100.0% |
| 后半段 · 粤语  | 20 / 40   | 50.0%  |
| 后半段 · 普通话 | 40 / 40   | 100.0% |

问题完全集中在「后半段 · 粤语」：20 / 40 = 50.0%，其他五组都是 100%。下一步比较这两段时间的粤语请求和路由配置。

> **🧠 和第 3 讲、第 5 讲的连接**
>
> - 第 3 讲的 **accuracy trap**：990 合法 + 10 欺诈，全判合法也有 99%。这里是同一回事的另一面——**整体 95% 看起来很好，失败全藏在一个小组里**。
> - 第 5 讲的**分层抽样**：要比较语言和期间，就要按组看。第 6 讲审计拿到了全部 400 条，不用抽样，但**分组**这个动作是一样的。
> - Slide 25 的偏差检查：*An average can hide group differences*（第 22 节）。

---

## 13. 🟡 让审计分析可以重现（Slide 14）

![Make audit analysis reproducible：保存来源 → 保存分析规则 → 比较原结果和重跑结果 → 解释差异](images/page_14.png)

*Make audit analysis reproducible：保存来源 → 保存分析规则 → 比较原结果和重跑结果 → 解释差异（Slide 14）*

**Reproducibility（可重现性）**：*Another analyst can repeat an analysis using the same data and rules.* 另一位分析师用同样的数据和规则，能把分析重做一遍。

| 步骤                                     | 要保存的                                                 |
| -------------------------------------- | ---------------------------------------------------- |
| **Save the source**                    | 授权的 snapshot、版本、期间                                   |
| **Save the analysis rules**            | 字段、过滤和排除 · 清洗和缺失数据 · 连接（join）和重复规则 · 测试标准和阈值 · 计算和输出 |
| **Compare original and rerun results** | 原结果和重跑结果对比                                           |
| **Repeat and review**                  | 有差异就解释                                               |

**A matching result shows the process is repeatable. Check the source and rules separately.** ——重跑结果一致，只说明**过程可重复**；来源对不对、规则对不对，要**另外检查**。

> **⚠️ 踩坑：「重跑一样」≠「结果正确」**
>
> 如果来源本身漏了 10 条，或者 retry 规则选错了（保留最后一次，把失败藏起来），重跑一万次也会得到同样的错误结果。可重现性解决的是「别人能不能复核你」，不是「你对不对」。
>
> Alderbrook 的 Reproduction record：保留 snapshot、期间和总体、字段定义、缺失值和重复尝试的规则；保留政策、复核人判定、计数合并步骤、结果表、审计复核人签字——**第二位分析师必须能重做出同样的计数**。

---

## 14. 🟡 Chapter 3E · Audit reporting 概览（Slide 16）

![3E Audit reporting：Support the finding · Communicate and review · Verify follow-up](images/page_16.png)

*3E Audit reporting：Support the finding · Communicate and review · Verify follow-up（Slide 16）*

| 课件原文                                                            | 中文               | 对应本讲      |
| --------------------------------------------------------------- | ---------------- | --------- |
| **Support the finding** — Criterion, evidence, risk and limits  | 支持发现：标准、证据、风险、局限 | 第 15 节    |
| **Communicate and review** — Audience, independence and quality | 沟通与复核：读者、独立性、质量  | 第 16、18 节 |
| **Verify follow-up** — Management action and independent checks | 核实跟进：管理层的行动和独立检查 | 第 17 节    |

（Slide 15 是 10 分钟休息。）

---

## 15. 🔴 从证据构建一条发现（Slide 17）

![Build a finding from the evidence：Criterion（争议和例外必须先到受训 Human Agent）→ Condition（400 条里 20 条失败，全是粤语争议或例外）→ Potential risk → Evidence limits](images/page_17.png)

*Build a finding from the evidence：Criterion（争议和例外必须先到受训 Human Agent）→ Condition（400 条里 20 条失败，全是粤语争议或例外）→ Potential risk → Evidence limits（Slide 17）*

**Criterion and condition**：*The requirement and what the evidence shows.* 标准是「要求是什么」，实际情况是「证据显示了什么」。两者的**差距**就是发现（finding）。

| 组成                          | 课件原文                                                                                                                                     | 中文                                          |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| **Criterion**（标准）           | Disputes and exceptions must reach a trained Human Agent before case-specific advice.                                                    | 争议和例外必须先到受训的 Human Agent，之后才能给个案建议          |
| **Condition**（实际情况，路由规则更新后） | **20 of all 400 trial requests failed.** All 20 were Cantonese disputes or exceptions. The AI Assistant gave case-specific advice first. | 400 条试运行请求中 20 条失败；20 条全是粤语争议或例外；AI 先给了个案建议 |
| **Potential risk**（潜在风险）    | Customers may act without required review.                                                                                               | 顾客可能在没有经过必需复核的情况下就采取行动                      |
| **Evidence limits**（证据局限）   | Cause and actual loss to customers are unknown. Completed Human Agent handling is unknown.                                               | 原因和顾客的实际损失未知；Human Agent 是否完成处理未知           |

> **💡 为什么写「Potential risk」而不是「customers lost money」**
>
> 证据显示的是「AI 先给了建议」，**没有**显示顾客因此做了什么、损失了什么。写「可能」是**准确**，不是软弱。把「可能」写成「已经」，就是越过证据——管理层一质疑，整份报告的可信度都会受损。

> **➕ ➕ 课外补充：审计发现的「5C」结构**
>
> 内审写发现常用的结构是 **Criteria（标准）· Condition（实际情况）· Cause（原因）· Consequence / Effect（影响）· Corrective action（整改建议）**。Slide 17 的四件套对应前两个 C + Effect，再加上**证据局限**；本案例 **Cause 未知**，所以要在局限里写明「原因未确认」，建议里让管理层去查原因，而不是审计替它猜。

> **🎯 Slide 17 BRAINSTORM · 我的解答**
>
> **什么证据能说明顾客的实际损失？**
>
> 先定义「损失」：顾客因为没先得到人工复核，**做了**或**没做**某件事，导致少拿了福利、错过了期限、或者多花了时间。要证据就要把这 20 条请求**往后追**：
>
> 1. **后续的顾客行为记录**：这 20 位（假名化的）顾客之后有没有提交申领 / 申诉？有没有在期限前提交？是不是在 AI 的建议之后就没有再联系？
> 2. **福利 / 申领系统的结果**：他们的资格最后怎样判定？如果后来经人工复核，结论和 AI 建议是否不同（不同才说明 AI 的建议可能误导）？
> 3. **Human Agent 的处理记录**：这些请求后来有没有到达人工、人工有没有完成处理、结论是什么。
> 4. **投诉、申诉、补偿记录**：有没有顾客投诉、要求复核、被补偿。
> 5. **对照**：同类请求正常先到人工时的结果，用来判断差异是不是因为路由失败。
>
> **访问限制**：这些多半需要把假名化记录**连回顾客账户**或看原始对话，超出当前授权——要申请额外授权，或者请管理层（Customer Operations）提供，否则报告里写「实际损失未确认」。

---

## 16. 🔴 分清管理层和审计的责任（Slide 18）

![Keep management and audit responsibilities clear：管理层负责控制（选择 · 实施 · 运行，决定谁能用服务）；审计独立检查（测试证据 · 报告发现 · 核实回应）](images/page_18.png)

*Keep management and audit responsibilities clear：管理层负责控制（选择 · 实施 · 运行，决定谁能用服务）；审计独立检查（测试证据 · 报告发现 · 核实回应）（Slide 18）*

|      | **Management owns controls**（管理层拥有控制）               | **Audit checks independently**（审计独立检查）           |
| ---- | --------------------------------------------------- | ------------------------------------------------ |
| 做什么  | **Chooses · implements · operates**（选择、实施、运行）       | **Tests evidence · reports findings**（测试证据、报告发现） |
| 决定   | **Decides who can use the service**（决定谁能用服务 = 是否扩大） | **Verifies the response**（核实管理层的回应）              |
| 交给对方 | → **Action record + evidence**（行动记录 + 证据）           | ← **Findings + requests**（发现 + 要求）               |

**Audit advice（审计咨询）**：*Agree scope and deliverables.* 审计可以提供建议，但要先约定范围和交付物。

**Self-review threat（自我复核威胁）**：*Disclose → independent review → escalate unresolved threats.* 先披露 → 安排独立复核 → 解决不了的威胁要上报。

> **💡 自我复核威胁是什么（小白版）**
>
> 如果审计员帮 Service Director 设计了新的粤语路由规则，之后又由同一个审计员去审这条规则，他很难客观——审出问题就等于承认自己设计错了。这就是**自我复核（self-review）**：审自己做过的东西。
>
> 处理方法不是「绝对不能给建议」（Slide 18 允许 audit advice），而是：**披露**这层关系 → 由**没参与过的人**独立复核 → 如果还是解决不了，**上报**（例如上报审计委员会）。
>
> Alderbrook 的「Decision and responsibility」写得很清楚：审计**可以建议一个控制目标**（例如「每种语言的争议和例外都要在给建议前到达人工」），但**选择、实施、运行**具体的控制是管理层的事。

> **➕ ➕ 课外补充：IIA 准则怎么说**
>
> IIA Global Internal Audit Standards 把**独立性（independence）**和**客观性（objectivity）**分开讲：独立性是组织层面的（内审向谁汇报、能不能不受干扰地工作），客观性是个人层面的（审计员有没有利益冲突、是不是在审自己做过的东西）。准则要求对客观性的损害**披露**并采取保护措施——Slide 18 的「Disclose → independent review → escalate」就是这个意思。

*（网页版此处是点选练习：这件事由谁做？（Slide 18）；下表是全部题目和答案）*

| 情景                                          | 答案                                 | 理由                                                                             |
| ------------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------ |
| 选择并实施新的粤语路由控制                               | **管理层（Management owns controls）**  | Chooses · implements · operates                                                |
| 独立测试修正后的路由，并报告发现                            | **审计（Audit checks independently）** | Tests evidence · reports findings                                              |
| 决定是否让更多顾客使用这个服务                             | **管理层（Management owns controls）**  | Decides who can use the service                                                |
| 审计员上个月帮 Service Director 设计了新的路由规则，现在要审这条规则 | **有自我复核威胁：先披露，再安排独立复核**            | 审自己做过的东西：Disclose → independent review → escalate unresolved threats           |
| 核实管理层报告的整改是否真的完成                            | **审计（Audit checks independently）** | Verifies the response                                                          |
| 给这项 action 指定 owner 和目标日期                   | **管理层（Management owns controls）**  | action 由管理层负责（Action · owner · Target date）                                    |
| 在事先约定的范围内，建议一个控制目标                          | **审计（Audit checks independently）** | Audit advice: agree scope and deliverables；审计可以建议 control objective，但不选择、不实施控制 |
| 审计员写了修正版本的测试脚本，现在要用自己的脚本验证这次修正              | **有自我复核威胁：先披露，再安排独立复核**            | 复核自己的工作，独立性受威胁：披露并由别人复核                                                        |
| 日常监控转人工比例、处理告警                              | **管理层（Management owns controls）**  | Continuous monitoring 是管理层运营的一部分（Slide 24）                                     |

---

## 17. 🔴 关闭 action 之前先核实修正（Slide 19）

![Verify the fix before closing the action：管理层报告 DONE → 审计核实 Deployment（修正版本）· Retesting（原失败 + 新风险）· Later operation（足够的后续记录）](images/page_19.png)

*Verify the fix before closing the action：管理层报告 DONE → 审计核实 Deployment（修正版本）· Retesting（原失败 + 新风险）· Later operation（足够的后续记录）（Slide 19）*

| 管理层这边                                                                | 审计核实的证据                                                |
| -------------------------------------------------------------------- | ------------------------------------------------------ |
| **DONE** · Action · owner · Target date · **Reported status**（报告的状态） | **Deployment** — Fix version（修正版本真的上线了）                |
|                                                                      | **Retesting** — Failures + new risks（原来的失败 + 新风险都重测）   |
|                                                                      | **Later operation** — Enough later records（之后有足够的运行记录） |

**Close only when agreed conditions are met.** 只有约定的条件都满足才关闭。

- **Evidence missing or tests fail → keep open**（证据缺失或测试失败 → 保持 open）
- **Significant service change → reassess**（服务有重大变更 → 重新评估）

> **🎯 为什么要三类证据，少一类都不行**
>
> - **只有部署**：修正上线了，但它真的修好了吗？
> - **部署 + 重测原失败**：粤语例外现在能到人工了，但修正有没有把英语、普通话改坏？（Retesting 包括 **new risks**——第 4 讲的回归测试。）
> - **部署 + 重测**：测试环境里好了，真实流量里呢？一次测试不代表一直有效（**Later operation**，和 Slide 9 同一个道理）。
>
> Alderbrook 现在一样都没有：ticket = Done，部署、修正后测试、后续运行都没提供 → **keep open**。

*（网页版此处可以勾选审计核实了哪些证据、是否有失败 / 重大变更 / 自我复核，看 action 能否关闭）*

| 阶段              | 证据                                |
| --------------- | --------------------------------- |
| Deployment      | 部署证据：修正版本确实上线（版本号、变更记录、生效时间）      |
| Retesting       | 重测原来的失败：粤语争议 / 例外请求先到 Human Agent |
| Retesting       | 重测新风险：英语、普通话和常规请求的路由没被改坏          |
| Later operation | 修正后有足够的真实运行记录，并按同一政策检查过           |

| 情形               | 结果            | 理由                                                                          |
| ---------------- | ------------- | --------------------------------------------------------------------------- |
| 只有 ticket = Done | **Keep open** | 证据不全 → 保持 open。还缺：部署证据、重测原失败、重测新风险、后续运行记录。管理层的「Done」只是报告的状态。                |
| 部署 + 重测原失败       | **Keep open** | 证据不全 → 保持 open。还缺：重测新风险、后续运行记录。管理层的「Done」只是报告的状态。                           |
| 四项证据齐全           | **Close**     | 约定的条件都满足了：部署、重测（原失败 + 新风险）、后续运行都有证据。可以关闭这项 action。                          |
| 四项齐全，但重测仍有失败     | **Keep open** | 测试失败 → 保持 open（tests fail → keep open），退回管理层找原因再修。                          |
| 期间换了模型           | **Reassess**  | 服务有重大变更：之前的测试不再代表现在的服务，要重新评估风险和测试范围（Significant service change → reassess）。 |

另外，「审计员曾帮忙设计这次修正」时：自我复核威胁（self-review threat）：先披露，再由没参与设计的人独立复核；解决不了就上报。

*（网页版此处是点选练习：这项整改 action 现在应该怎么处理？（Slide 19）；下表是全部题目和答案）*

| 情景                                     | 答案                     | 理由                                                  |
| -------------------------------------- | ---------------------- | --------------------------------------------------- |
| ticket 标为 Done，但没有任何部署证据               | **Keep open（保持 open）** | Done 是管理层报告的状态；Evidence missing → keep open         |
| 修正后服务换了新的模型版本                          | **Reassess（重新评估）**     | Significant service change → reassess：之前的测试不代表现在的服务 |
| 部署、重测（原失败 + 新风险）和足够的后续运行记录都核实了，满足约定的条件 | **Close（可以关闭）**        | Close only when agreed conditions are met           |
| 重测时又有 2 条粤语例外先拿到了 AI 建议                | **Keep open（保持 open）** | Tests fail → keep open                              |
| 修正后只有 2 天的运行记录，约定要 30 天                | **Keep open（保持 open）** | Later operation：Enough later records 还不满足           |
| 验证进行到一半，服务加了第四种语言                      | **Reassess（重新评估）**     | 重大变更：新语言有自己的路由风险，要重新定范围                             |
| 粤语重测通过了，但没测英语和普通话有没有被改坏                | **Keep open（保持 open）** | Retesting 包括 Failures + new risks                   |

> **➕ ➕ 课外补充**
>
> IIA Global Internal Audit Standards 里，跟进管理层的行动计划有一条专门的准则（确认建议或行动计划已实施）：内审要确认管理层**实施了**行动，或者管理层**接受了不行动的风险**。后者也是一种合法的结局——但必须是管理层有意识地接受、有记录，而不是 ticket 默默变成 Done。

---

## 18. 🔴 写 Alderbrook 的最终审计报告（Slide 20）

![Write Alderbrook's final audit report：小组 12 分钟；左边是案例快照，右边是三个报告栏目](images/page_20.png)

*Write Alderbrook's final audit report：小组 12 分钟；左边是案例快照，右边是三个报告栏目（Slide 20）*

**任务**：Groups · 12 minutes · Write a concise report for Alderbrook management.（出处：The IIA · Global Internal Audit Standards · 15.1，即**最终审计沟通**的准则。）

**Case snapshot（案例快照）**：

| 栏目                        | 内容                                                   |
| ------------------------- | ---------------------------------------------------- |
| **Scope**                 | 路由规则更新后、管理层报告的修正之前的 400 条在线请求                        |
| **Criterion**             | 受训的 Human Agent 必须在个案建议之前收到争议和例外                     |
| **Checked result**        | 400 条中 380 条按政策处理。20 条后半段的粤语争议或例外，AI 先给了建议。原因和实际损失未知 |
| **Management status**     | Service Director 报告修正已 Done。部署、重测和后续运行仍需核实           |
| **Separate evidence gap** | 供应商关于批准存储和 30 天删除的证据仍待提供                             |

**Report fields（报告栏目）**：

| 栏目                                | 课件的问题                                                                                                              | 中文                             |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------ |
| **Objective, scope and approach** | What did audit check, for which records and period, and against what requirement?                                  | 审计查了什么、哪些记录和期间、对照什么要求          |
| **Finding and conclusion**        | State the observed gap, its significance, the evidence limits and what audit can conclude.                         | 观察到的差距、它的重要性、证据局限、审计能下什么结论     |
| **Action and follow-up**          | Recommend an action and an owner. Say whether management has confirmed a target date and what audit should verify. | 建议的行动和负责人；管理层有没有确认目标日期；审计要核实什么 |

底部一句：**Use the records. State what still needs verification.** 用记录说话，写明还要核实什么。

先用下面的小实验，每一栏选一句会写进报告的话——红色的就是越过证据的写法。

*（网页版此处每栏选一句话，看有没有越过证据；下表列出全部选项和判断）*

| 栏目                         | 选项                                                                                       | 判断                                                                                |
| -------------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Criterion（标准）              | 路由准确率应达到 99%。                                                                            | ✗ 越过证据：讲义明确说没有提供数字验收标准（No numerical acceptance rule is supplied）。自己编一个标准，结论就没有依据。 |
| Criterion（标准）              | 批准的政策：争议和例外必须先到受训的 Human Agent，之后才能给个案建议。                                                | ✓ 有证据支持：这是案例里写明的要求，可以拿实际结果和它比较。                                                   |
| Criterion（标准）              | 管理层报告：95% 的请求按政策路由。                                                                      | ✗ 越过证据：这是要检验的说法（claim），不是标准（criterion）。                                           |
| Condition（实际情况）            | 服务的错误率是 5%。                                                                              | ✗ 越过证据：超出了范围：结果只覆盖登记册里改后的 400 条，不能推到登记册以外；而且平均数掩盖了失败全部是粤语。                        |
| Condition（实际情况）            | 粤语路由规则写错了，导致 20 条失败。                                                                     | ✗ 越过证据：原因没有确认（cause is unknown）。写成事实就是越过证据。                                       |
| Condition（实际情况）            | 路由规则更新后、修正之前的 400 条在线请求中，380 条符合政策；20 条粤语争议或例外请求在送到 Human Agent 之前，AI Assistant 先给了个案建议。 | ✓ 有证据支持：范围、数字、哪一组、违反了什么，都有记录支持。                                                   |
| Significance / risk（为什么重要） | 风险很低，因为整体有 95% 合规。                                                                       | ✗ 越过证据：没有评级尺度可以这样定级；而且政策是「每一条」都要先到人工，20 条失败就是 20 次违规。                             |
| Significance / risk（为什么重要） | 有 20 位顾客因为 AI 的建议蒙受了损失。                                                                  | ✗ 越过证据：顾客的实际损失没有确认（actual loss is unknown）。只能写可能的风险。                              |
| Significance / risk（为什么重要） | 顾客可能在没有经过必需人工复核的情况下按 AI 的建议行事（例如放弃申诉或错过申领期限），而失败集中在一个语言组。                                | ✓ 有证据支持：写的是潜在风险（Potential risk），并指出了受影响的群体，没有说成已发生的损失。                            |
| Evidence limits（证据的局限）     | 原因、顾客的实际损失、Human Agent 是否完成处理都没有确认；结果只覆盖修正之前登记册里的 400 条请求。                               | ✓ 有证据支持：Slide 17 列出的三个未知 + 范围，都写出来了。                                              |
| Evidence limits（证据的局限）     | 没有局限：400 条已经全部检查。                                                                        | ✗ 越过证据：全查只说明计数没有抽样误差；原因、损失、处理完成、修正后的情况仍然不知道。                                      |
| Recommendation（建议 · 谁负责）   | 审计团队直接修改粤语路由规则，尽快修好。                                                                     | ✗ 越过证据：控制由管理层选择、实施和运行；审计自己改规则再去审，就是自我复核（self-review threat）。                      |
| Recommendation（建议 · 谁负责）   | 审计决定暂停扩大服务，直到问题解决。                                                                       | ✗ 越过证据：是否扩大由管理层决定（Management decides expansion）；审计报告发现和局限，可以建议控制目标。               |
| Recommendation（建议 · 谁负责）   | 由 Service Director 负责：查明原因，修正并重测粤语争议 / 例外路由；扩大之前由审计独立核实部署、重测和后续运行。                       | ✓ 有证据支持：有负责人、有要做的事、有审计要核实的东西，决定权留给管理层。                                            |
| Follow-up（跟进状态）            | 管理层已把修正 ticket 标为 Done，本项关闭。                                                             | ✗ 越过证据：Done 只是管理层报告的状态。部署、修正后的测试和后续运行都还没有证据，所以要保持 open。                           |
| Follow-up（跟进状态）            | 管理层报告修正 ticket 已 Done，但没有确认目标日期的记录；本项保持 open，直到审计核实修正版本已部署、原来的失败和新风险重测通过、修正后有足够的运行记录。    | ✓ 有证据支持：照实写状态，并写出关闭要满足的条件（Slide 19）。                                              |
| 另一个问题：翻译副本                 | AI 会议摘要确认：翻译副本已在 30 天后删除。                                                                | ✗ 越过证据：摘要把「应该已经删了，但我们没查过」改写成了事实。原始访谈记录才是证据，它说运行情况还没检查。                            |
| 另一个问题：翻译副本                 | 翻译副本没有被删除，不符合政策。                                                                         | ✗ 越过证据：没有证据说明没删——是证据不足，不是不符合。                                                     |
| 另一个问题：翻译副本                 | 单独列出：翻译副本的批准存储和 30 天删除仍未核实；Customer Operations 已向供应商索取证据，尚未提供；在拿到证据前不能下结论。               | ✓ 有证据支持：和路由问题分开写，写清是证据缺口、谁在跟进。                                                    |

然后自己写一遍（作答会存在这台电脑的浏览器里）：

**\[Long Question · 10 marks · 200–250 words] Slide 20 · Write a concise audit report for Alderbrook management, using the three report fields: (1) Objective, scope and approach; (2) Finding and conclusion; (3) Action and follow-up. Include the separate translation evidence gap.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points（我的解答，非老师评分标准）**
>
> ☐ \[2 分] **Objective / scope / approach**：检验管理层的 95% 路由说法；范围 = 路由规则更新后、修正之前的 **400 条登记的在线请求**；对照批准的政策（争议和例外先到受训 Human Agent）；方法 = 从同一 snapshot 取得修正版导出、逐 ID 对账、三语复核人按政策判定、审计抽查判定  
> ☐ \[2 分] **Condition**：380/400 符合；**20 条失败全是后半段的粤语争议或例外**，AI 先给了个案建议（粤语 60/80）——指出平均数掩盖了组别差异  
> ☐ \[2 分] **Significance + limits**：顾客**可能**在没有必需复核的情况下行事；**原因、实际损失、Human Agent 是否完成处理**都未确认；结果不覆盖修正后的服务和登记册以外  
> ☐ \[2 分] **Action and owner**：Service Director 查明原因并修正；目标日期**未确认**（要写出来）；审计要核实**部署、重测（原失败 + 新风险）、足够的后续运行**；在此之前 action 保持 open  
> ☐ \[1 分] **单独的证据缺口**：翻译副本的批准存储和 30 天删除未核实；Customer Operations 已索取供应商证据；在拿到前不下结论（不是 not met）  
> ☐ \[1 分] **责任分工**：是否服务更多顾客由**管理层决定**；审计不越权（不写「审计批准 / 不批准扩大」）
>
> **English**
>
> **Objective, scope and approach.** Audit tested management's claim that 95% of trial requests were routed as the approved policy requires. The scope was the 400 registered live requests after the routing-rule update and before the reported correction. The criterion was that disputes and exceptions must reach a trained Human Agent before case-specific advice. Audit obtained a corrected extract from the saved source snapshot, reconciled all request IDs and totals by period and language, and relied on qualified English, Cantonese and Mandarin reviewers, whose classifications audit spot-checked.
>
> **Finding and conclusion.** 380 of 400 requests followed the policy. All 20 failures were Cantonese disputes or exceptions in the later half of the trial (Cantonese 60/80), where the AI Assistant gave case-specific advice before the required Human Agent route. The overall rate therefore hides a concentrated failure in one language group. Customers may have acted without the required review. The cause, actual customer loss and completed Human Agent handling are not established, and the results do not cover the service after the reported correction.
>
> **Action and follow-up.** We recommend that the Service Director identify the cause and correct Cantonese dispute and exception routing. Management has not yet confirmed a target date. The action remains open until audit verifies the deployed fix version, retests the original failures and new risks in all three languages, and reviews enough later operating records. Separately, approved storage and 30-day deletion of translation copies remain unverified; Customer Operations has requested provider evidence. Management decides whether to serve more customers.
>
> **中文解析**
>
> 结构就是 Slide 20 的三栏。最容易丢分的四个地方：① 只写「95% 合规」，不写失败集中在粤语后半段；② 把「可能的风险」写成「顾客损失了」；③ 因为 ticket = Done 就写「已整改」；④ 把翻译问题写成「不符合」或者干脆漏掉。另外，「目标日期」案例里没有给，要**照实写「未确认」**，不要自己编一个日期。

---

## 19. 🔴 Alderbrook：两个问题都还开着（Slide 21）

![Alderbrook: two issues remain open：路由（20/400 失败，修正 ticket = Done 但未核实）· 翻译（批准存储和 30 天删除未核实，已索取供应商证据）](images/page_21.png)

*Alderbrook: two issues remain open：路由（20/400 失败，修正 ticket = Done 但未核实）· 翻译（批准存储和 30 天删除未核实，已索取供应商证据）（Slide 21）*

|                          | 要求                                                 | 现在的状态                                                                |
| ------------------------ | -------------------------------------------------- | -------------------------------------------------------------------- |
| **Routing response**     | 争议 / 例外必须先到受训 Human Agent（Must reach）              | 路由规则更新后 **20/400 失败**；后来的修正：ticket 标为 **Done**；**部署、修正后测试、后续运行都没核实** |
| **Translation response** | 翻译会生成副本（Creates copies）→ 保留的副本：**批准的存储 · 30 天后删除** | 批准的存储和 30 天删除**仍未核实**；Customer Operations **已向供应商索取证据**              |

底部：**The trial happened before the reported fix. Management decides expansion.** 试运行发生在报告的修正之前；扩大由管理层决定。

页面 aria 说明强调：这两个都是**要求，不是已核实的结果**（These are requirements, not verified outcomes）。

> **🎯 Slide 21 BRAINSTORM + Requested advice · 我的解答**
>
> **扩大之前你会优先处理哪个问题，为什么？（并把另一个问题也写进去）**
>
> **优先：路由问题。**
>
> - 它是**已确认的**不符合（20 次违反「先到人工」），翻译问题目前是**证据缺口**；
> - 它**直接伤害顾客**：需要人工判断的争议被 AI 先给了建议；
> - 扩大会让更多粤语顾客走同一条规则，而所有证据都来自**修正之前**——修正后的服务**零证据**；
> - 下一步很具体：核实修正版本已部署 → 重测粤语争议 / 例外和其他语言（新风险）→ 足够的修正后运行记录；在此之前 action 保持 open。
>
> **另一个问题（翻译）同样要写进报告**：批准存储和 30 天删除**未核实**；Customer Operations 已索取供应商证据；在拿到证据前**不能下结论**；扩大会让更多顾客文本进入翻译服务，所以管理层在扩大前也需要这份证据或明确接受风险。
>
> **结尾**：审计报告发现和局限；**是否扩大由管理层决定**。
>
> （反方和「什么会改变答案」见 2.9。讲义说**没有评级尺度**，所以不要写「高风险 / 中风险」这种评级，而是用**理由**说明为什么排在前面。）

---

## 20. 🟡 AI in Audit：两种意思 + 选择 AI 支持的工作（Slides 22–23）

![AI in Audit：Audit an AI service（审计 AI 服务）vs Use AI to support an audit（用 AI 支持审计）](images/page_22.png)

*AI in Audit：Audit an AI service（审计 AI 服务）vs Use AI to support an audit（用 AI 支持审计）（Slide 22）*

「AI in Audit」有两种完全不同的意思：

|                                | 课件原文                                                                           | 中文                                    | 本课在哪讲                      |
| ------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------- | -------------------------- |
| **Audit an AI service**        | Test how the service handles real requests.                                    | 审计一个 AI 服务：测它怎么处理真实请求                 | 第 5 讲 + 本讲前半（Alderbrook）   |
| **Use AI to support an audit** | Use a tool to organise evidence, test records or draft a workpaper for review. | 用 AI 支持审计：整理证据、测试记录、起草 workpaper 给人复核 | 本讲 Slides 23–29 + **小组项目** |

![Choose the work AI will support：Planning · Fieldwork · Reporting；AI 成熟度模型（发票对订单）四级](images/page_23.png)

*Choose the work AI will support：Planning · Fieldwork · Reporting；AI 成熟度模型（发票对订单）四级（Slide 23）*

**AI 能支持审计的三个阶段**：

| 阶段            | 课件原文                                     | 中文           |
| ------------- | ---------------------------------------- | ------------ |
| **Planning**  | Organise evidence and suggest risks.     | 整理证据，提示风险    |
| **Fieldwork** | Extract values and flag unusual entries. | 提取数值，标出异常条目  |
| **Reporting** | Draft a finding from linked evidence.    | 从链接的证据起草一条发现 |

**AI 成熟度模型（AI maturity model）· 例子：把发票和采购订单配对**：

| 级别                         | 课件原文                                                 | 中文                                    | 例子               |
| -------------------------- | ---------------------------------------------------- | ------------------------------------- | ---------------- |
| **Task automation**        | Match exact IDs.                                     | 任务自动化：按固定规则匹配精确 ID                    | #42 ↔ #42        |
| **AI-assisted automation** | Suggest a match when the ID is unclear.              | AI 辅助：ID 不清楚时建议一个匹配                   | 「ID ?」→ 可能是 #42  |
| **Agentic automation**     | Gather records, run checks and flag exceptions.      | Agent 自动化：自己取记录、跑检查、标例外               | 一个 agent 完成一整串工作 |
| **Connected agents**       | Send flagged records and evidence to a review agent. | 互联的 agent：把标出的记录和证据交给另一个 review agent | 多个 agent 之间交接    |

**As agents take on more work, define access, handoffs and review. A qualified auditor still signs.** agent 做得越多，越要定义好**访问权限、交接和复核**；最后签字的仍然是**合格的审计员**。

> **🧠 和第 1、4 讲的连接**
>
> - 级别越高，人越往后退：任务自动化像 **HOOTL** 的确定性规则；AI 辅助是 **HITL**（AI 建议、人确认）；agent 自动化更像 **HOTL**（agent 做，人监督和复核）。但无论哪一级，**审计结论的签字人不能是 AI**。
> - Connected agents 的「交接」就是第 4 讲 Alder 案例里工具端 gate 的问题：每个 agent 能读什么、能把什么交给谁，要在工具端限制，不能只靠 prompt。

*（网页版此处是点选练习：这是 AI 成熟度模型的哪一级？（Slide 23 · 发票对订单）；下表是全部题目和答案）*

| 情景                                                  | 答案                         | 理由                                                  |
| --------------------------------------------------- | -------------------------- | --------------------------------------------------- |
| 发票号和订单号完全相同就自动配对                                    | **Task automation**        | 固定规则，匹配精确 ID                                        |
| 一个 agent 收集 Alderbrook 的路由记录、对照政策、列出不符合的请求          | **Agentic automation**     | Gather records, run checks and flag exceptions      |
| 发票号模糊（OCR 读出「#4?」）时，AI 建议最可能是 #42，等人确认              | **AI-assisted automation** | Suggest a match when the ID is unclear              |
| 检测 agent 把标出的可疑记录和证据交给另一个 review agent 起草 workpaper | **Connected agents**       | Send flagged records and evidence to a review agent |
| Excel 里用 VLOOKUP 按 ID 精确查找                          | **Task automation**        | 确定性的规则，没有 AI 判断                                     |
| agent 每晚取新记录、跑一组测试、生成例外清单给审计员                       | **Agentic automation**     | 自己完成取数 → 检查 → 标例外这一串工作                              |
| AI 读一张扫描的发票，提示「金额可能是 1,200」，审计员对照原件确认               | **AI-assisted automation** | AI 给建议，人判断；还要核对关键字段和原件（Slide 8）                     |
| 一个 agent 汇总证据后交给另一个 agent 检查引用，再交给第三个 agent 排版      | **Connected agents**       | 多个 agent 之间的交接：要定义权限、交接和复核                          |
| 一个 agent 读合同、找出付款条款、和付款记录比对并标出不一致                   | **Agentic automation**     | 单个 agent 完成整串检查                                     |

---

## 21. 🟡 传统审计、持续审计、持续监控（Slide 24）

![Traditional audit, continuous audit and monitoring：内审固定项目 / 内审独立重复测试 / 管理层运营监督](images/page_24.png)

*Traditional audit, continuous audit and monitoring：内审固定项目 / 内审独立重复测试 / 管理层运营监督（Slide 24）*

|              | **Traditional audit**          | **Continuous auditing**        | **Continuous monitoring** |
| ------------ | ------------------------------ | ------------------------------ | ------------------------- |
| 谁做           | 内审 · 固定的审计项目（fixed engagement） | 内审 · 独立测试                      | **管理层** · 运营监督            |
| How it works | 审查一个**确定的期间**，调查例外             | 对**新鲜的记录**跑**重复的测试**，复核例外      | 在运行流程的同时**看指标**，回应告警      |
| Benefit      | 能**更深入**了解背景                   | 让风险**更早**引起审计注意                | 帮负责人**快速**发现并处理问题         |
| Challenge    | 问题可能在**审计期之后**才出现              | 要验证**数据 feed 和规则**；管理**误报和变更** | 要**设阈值、指定响应人、跟踪没处理的告警**   |

**Recurring checks can use fixed rules, analytics or AI.** 重复的检查可以用固定规则、分析或 AI。（出处：The IIA · Continuous Auditing and Monitoring, 3rd ed.；DataSnipper。）

> **🎯 考点：持续审计 vs 持续监控，看「谁的」**
>
> 两者技术上可能一模一样（每天跑一个脚本检查粤语转人工率），区别在于**谁拥有它、为了什么**：
>
> - **持续监控**是**管理层的控制**——它是 Service Director 运营服务的一部分（第一道防线）；
> - **持续审计**是**审计的独立测试**——审计自己设计、自己跑、自己复核例外。  
>   如果审计直接依赖管理层的监控仪表盘当作证据，那就是在用管理层的控制证明管理层的控制——要先检验那个仪表盘的数据和规则（Slide 24 Challenge：Validate data feeds and rules）。
>
> 用到 Alderbrook：如果路由规则拆分后，管理层有一个「每种语言的争议 / 例外转人工率」的持续监控，后半段粤语 20/40 的问题可能几天内就被发现，而不是等审计（**推断**）。

*（网页版此处是点选练习：这是传统审计、持续审计还是持续监控？（Slide 24）；下表是全部题目和答案）*

| 情景                                           | 答案                                    | 理由                                                       |
| -------------------------------------------- | ------------------------------------- | -------------------------------------------------------- |
| 内审每年一次，审查过去 12 个月的路由记录，调查例外                  | **Traditional audit（内审 · 固定项目）**      | Review a defined period. Investigate exceptions.         |
| Service Director 的仪表盘：粤语转人工比例低于阈值就告警         | **Continuous monitoring（管理层 · 运营监督）** | 管理层运行流程时看指标、回应告警                                         |
| 内审每周对新记录自动跑独立测试，并复核例外                        | **Continuous auditing（内审 · 独立重复测试）**  | Run recurring tests on fresh records. Review exceptions. |
| 挑战：问题可能在审计期结束后才出现                            | **Traditional audit（内审 · 固定项目）**      | 传统审计的局限                                                  |
| 挑战：要验证数据 feed 和测试规则，管理误报和变更                  | **Continuous auditing（内审 · 独立重复测试）**  | 持续审计的挑战                                                  |
| 客服主管值班时处理「队列等待超过 30 分钟」的告警                   | **Continuous monitoring（管理层 · 运营监督）** | Respond to alerts：由运营的人负责                                |
| 好处：可以更深入地了解背景                                | **Traditional audit（内审 · 固定项目）**      | Allows deeper review of context                          |
| 挑战：要设阈值、指定响应人、跟踪没处理的告警                       | **Continuous monitoring（管理层 · 运营监督）** | 持续监控的挑战                                                  |
| 好处：让风险更早引起审计的注意                              | **Continuous auditing（内审 · 独立重复测试）**  | Brings risks to audit's attention sooner                 |
| Customer Operations 每天自动检查有没有超过 30 天还没删的翻译副本 | **Continuous monitoring（管理层 · 运营监督）** | 管理层自己的运营检查（不是审计的独立测试）                                    |

---

## 22. 🟡 偏差会从哪里进入审计 agent（Slide 25）

![Find where bias can enter an audit agent：Input · Analysis · Review and reporting](images/page_25.png)

*Find where bias can enter an audit agent：Input · Analysis · Review and reporting（Slide 25）*

| 阶段                              | How bias enters（偏差怎么进来）                                                                     | What to check（检查什么）                                                                                   |
| ------------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| **Input**（输入）                   | Language groups or difficult cases are missing. 某些语言组或难的案例不在数据里                             | Check which records and groups are absent. 查哪些记录和组缺席                                                  |
| **Analysis**（分析）                | Labels or thresholds favour one group. 标签或阈值偏向某一组                                           | Check flagged and missed cases against independently reviewed examples. 把 agent 标出的和漏掉的案例，和独立复核过的例子对照 |
| **Review and reporting**（复核与报告） | A confident draft can mislead. An average can hide group differences. 语气肯定的草稿会误导；平均数会掩盖组间差异 | Open the original evidence and compare results by group. 打开原始证据，按组比较结果                                |

（出处：EDPB expert programme · Checklist for AI Auditing, §3.3——第 5 讲 Slide 11 的 EDPB 方法也出自这个专家项目。）

> **💡 把 Alderbrook 当成一个 audit agent 的测试题**
>
> 假设你的小组 agent 读入 Alderbrook 的记录：
>
> - **Input**：如果测试集里没有粤语例外，agent 永远发现不了这 20 条；
> - **Analysis**：如果判定「是不是例外」的规则是用英语例子调出来的，粤语口语的例外会被漏掉；
> - **Review and reporting**：如果 agent 写「整体合规率 95%，表现良好」，语气很肯定，复核人又没打开原始证据按语言拆开——它就重复了管理层的错误。

*（网页版此处是点选练习：偏差从 audit agent 的哪一段进来？（Slide 25）；下表是全部题目和答案）*

| 情景                                | 答案                              | 理由                                             |
| --------------------------------- | ------------------------------- | ---------------------------------------------- |
| agent 的测试集里没有任何粤语例外请求             | **Input（输入）**                   | Language groups or difficult cases are missing |
| 一份语气很肯定的 AI 草稿，让复核人没有打开原始证据       | **Review and reporting（复核与报告）** | A confident draft can mislead                  |
| 判断「是否例外」的阈值对普通话的措辞更敏感             | **Analysis（分析）**                | Thresholds favour one group                    |
| 报告只写了「整体 95% 合规」，没写粤语是 75%        | **Review and reporting（复核与报告）** | An average can hide group differences          |
| 导出时漏掉了深夜时段的请求                     | **Input（输入）**                   | 某些记录和群体不在数据里                                   |
| 训练 agent 的标签由只懂英语的人标注             | **Analysis（分析）**                | Labels favour one group                        |
| 检查方法：把 agent 标出和漏掉的案例，和独立复核过的例子比较 | **Analysis（分析）**                | 这是 Analysis 阶段的 What to check                  |
| 检查方法：看哪些记录和群体不在数据里                | **Input（输入）**                   | 这是 Input 阶段的 What to check                     |

---

## 23. 🟡 搭建一个可复用的 AI 审计 agent（Slide 26）

![Build a reusable AI audit agent：定义审计测试 → 检查证据 → 起草并核实 → 复核和报告；Group project：Build your audit agent](images/page_26.png)

*Build a reusable AI audit agent：定义审计测试 → 检查证据 → 起草并核实 → 复核和报告；Group project：Build your audit agent（Slide 26）*

| 步骤                        | 课件原文                                                                                                                           | 中文                                   |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| **Define the audit test** | State the audit question. Turn a requirement into a test.                                                                      | 写出审计问题；把一条要求变成一个测试                   |
| **Check the evidence**    | Use approved evidence. Compare what happened with the expected result. Record what is still unclear.                           | 用批准的证据；比较实际和预期；记录还不清楚的地方             |
| **Draft and verify**      | Have AI draft the findings. Check cited values and redo calculations. Link each finding to its sources in one click.           | 让 AI 起草发现；**核对引用的数值、重算**；每条发现一键链接到来源 |
| **Review and report**     | A qualified auditor checks and signs the workpaper. Report findings, risks, actions and limits. Management makes the decision. | 合格的审计员检查并签字；报告发现、风险、行动和局限；**管理层做决定** |

**Group project**：*Build your audit agent. Create your own test set. Review and report the agent's results.* 搭你的审计 agent，**自己做测试集**，复核并报告 agent 的结果。

> **🎯 对小组项目（JL Insurance 审计 agent）直接有用的清单**
>
> 第 1 讲的项目要求是：读入一份 AI 系统变更简报 → 评估风险和控制、找信息缺口和需要人工复核的地方 → 生成审计报告；第 7 讲现场抽一份没见过的简报。用本讲检查你的 agent：
>
> 1. **测试是不是从要求来的**：每条检查对应一条明确的 criterion（Slide 17），没有标准的地方写「无法评估」，不编标准。
> 2. **证据三问**（Slide 5）：agent 引用的每条证据是否相关、可靠、充分；「说法」（简报里管理层的话）和「证据」（记录）有没有分开。
> 3. **数值核对**（Slide 26）：agent 写的每个数字能否追回原文；百分比有没有重算。
> 4. **一键溯源**（Slide 6）：每条 finding 链接到简报里的具体段落。
> 5. **局限**（Slide 17）：报告里有「证据不能说明什么 / 还要核实什么」。
> 6. **按组看**（Slide 25）：不要只报平均数。
> 7. **分工**（Slide 18）：报告不替管理层决定上线。
> 8. **自建测试集**：包括难的、缺信息的、带陷阱（例如「ticket = Done」「AI 摘要」）的简报，看 agent 会不会被骗。

---

## 24. 🔴 依赖之前先复核 AI 辅助的审计工作：Deloitte / DEWR（Slide 27）

![Review AI-assisted audit work before relying on it：Deloitte 为澳大利亚就业部（DEWR）做的 TCF 审查报告，AI 辅助的引用出错并通过了复核](images/page_27.png)

*Review AI-assisted audit work before relying on it：Deloitte 为澳大利亚就业部（DEWR）做的 TCF 审查报告，AI 辅助的引用出错并通过了复核（Slide 27）*

**案例（Slide 27 + 弹窗）**：

| 栏目                               | 内容                                                                                                                                                                                              |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Report**（报告）                   | 澳大利亚**就业与工作场所关系部（DEWR）**发布了 **Deloitte** 对一个 IT 系统的独立审查——这个系统执行澳大利亚福利金的合规规则，叫 **Targeted Compliance Framework（TCF，定向合规框架）**。报告名：*Targeted Compliance Framework Assurance Review — Final Report* |
| **DEWR statement · 2025-10-03**  | Deloitte 确认**部分脚注和参考文献是错的**；发布了**更正后的保证声明和最终报告**                                                                                                                                                |
| **Disclosed AI role**（披露的 AI 角色） | 财政部（Department of Finance）公开的 Deloitte 信件（文件第 3 页）说：**AI 帮助完成和排版引用**；**复核没有发现部分错误**                                                                                                             |
| **Publication update**           | DEWR 的发布页面记录了 **2026-02-03** 的又一次更正                                                                                                                                                             |

Slide 27 的三步：① **AI-assisted citations**（引用的补全和排版）→ ② **Errors passed review**（部分脚注和参考文献的错误通过了复核）→ ③ **Corrections published**（2025 年 10 月发布更正，2026 年 2 月再更新）。

**Check each material reference**：*Exists? · Correct version? · Supports the claim?* 每条重要引用都要查：存在吗？版本对吗？真的支持这个说法吗？  
**Record AI's role and the checks performed.** 记录 AI 做了什么、做了哪些检查。

> **🎯 Slide 27 BRAINSTORM · 我的解答**
>
> **依赖 AI 生成的审计工作之前，审计员应该检查什么？**
>
> 1. **每一条重要引用**（Slide 27 的三问）：
>    - **存在吗**：文献、法规、判决、报告真的存在？（AI 会编造看起来很像真的引用。）
>    - **版本对吗**：引的是哪一版的准则、哪一天的报告？（像 DEWR 报告本身就更新过几次。）
>    - **支持这个说法吗**：打开原文，找到对应段落，看它是否真的这样说。
> 2. **每一个数字**：回到来源核对，计算重做一遍（Slide 26：Check cited values and redo calculations）。
> 3. **每一条发现的证据链**：finding 能否一键追回到 workpaper 和原始记录（Slide 6）。
> 4. **说法的确定程度**：AI 草稿有没有把「可能」「未确认」写成事实（Slide 8 的 AI 摘要问题）、有没有只报平均数（Slide 25）。
> 5. **AI 用了什么输入、在哪里处理**：是否批准的工具、批准的数据、批准的处理地点（Slide 8）。
> 6. **记录**：AI 的角色、做过的检查、谁复核、谁签字——由**合格的审计员**签字（Slide 23、26）。
>
> 关键是：**复核要针对 AI 容易出错的地方专门设计**。Deloitte 的报告是经过复核的，错误还是过去了——说明「普通的复核」不够。

> **➕ ➕ 课外补充（据 2025 年 10 月的媒体报道）**
>
> 这份报告合同金额约 **44 万澳元**。被指出的错误包括引用了**不存在的学术文献**，以及一段被错误归属给联邦法院判决的引文。更正版报告加入了说明，披露使用了基于 **Azure OpenAI GPT-4o** 的工具链；Deloitte 同意退还合同的最后一笔款项。Deloitte 和 DEWR 都表示报告的实质结论和建议没有改变。考试以课件为准：课件只说「部分脚注和参考文献错误」「AI 帮助完成和排版引用」。

---

## 25. 🟢 大学采购审计：从标记到调查（Slide 28）

![University procurement: from flags to inquiry：≈700 个可能的拆单组被审查 → 36 组导出详细审查 → 4 组进入部门调查；Auditors chose what to investigate.](images/page_28.png)

*University procurement: from flags to inquiry：≈700 个可能的拆单组被审查 → 36 组导出详细审查 → 4 组进入部门调查；Auditors chose what to investigate.（Slide 28）*

**背景**：*Systems* 期刊 2026-11-12 的研究文章（Suzuki & Suganuma，*Operational Use and AI Governance of LLM-Assisted Split Procurement Detection in University Internal Auditing*），研究一所大学在 2026 年夏天的内部审计里怎样用 LLM。

**Split purchase（拆单采购）**：把一笔大采购拆成几笔小的，让每一笔都**低于需要审批的金额门槛**，从而绕过审批。这是采购审计的经典舞弊信号。

| 数字            | 意思                                          |
| ------------- | ------------------------------------------- |
| **1,860,622** | 系统处理的凭证明细行（voucher line items），覆盖 12 个月（摘要） |
| **8**         | 分析覆盖的组织单位（摘要）                               |
| **949**       | 三个金额门槛下，被分到三个较高审查优先级的候选（摘要）                 |
| **≈ 700**     | 经过审计特定的过滤后，**审计员审查**的可能拆单组                  |
| **36**        | 导出记录做**详细审查**的组                             |
| **4**         | 选出来做**部门调查（departmental inquiry）**的组        |

**Auditors chose what to investigate.** 调查什么是审计员决定的。摘要里还说：审计员把自己的判断和 LLM 生成的理由（rationales）对比，**保留了一些不确定的候选**继续调查；也用 LLM 的优先级决定每个部门审得多仔细——所以 LLM 的输出既影响了对交易的解读，也影响了审查力气的分配。作者的结论是：**检测效果和节省的时间仍需要独立评估**。

> **💡 这个例子说明了什么**
>
> AI 在这里是**漏斗的上游**：把 186 万行缩到几百组，帮审计员决定先看哪里（Slide 23 的 Fieldwork：flag unusual entries）。但：
>
> - 最后调查谁，是审计员决定的；
> - 「LLM 优先级决定审多仔细」本身就是一个风险——优先级低的部门可能被审得太浅（Slide 25 的偏差）；
> - 「AI 帮了多少、漏了多少」还没有独立评估——和 Alderbrook 一样，**说法要有证据**。

---

## 26. 🟢 EY Canvas：把 AI 放进审计工作流（Slide 29）

![EY Canvas: Put AI inside the audit workflow：EY 2026-04-07 新闻稿；agent 标出可疑的会计分录并建议指引，审计员打开分录、核对指引、决定是否进一步测试](images/page_29.png)

*EY Canvas: Put AI inside the audit workflow：EY 2026-04-07 新闻稿；agent 标出可疑的会计分录并建议指引，审计员打开分录、核对指引、决定是否进一步测试（Slide 29）*

| 栏目              | 内容                                         |
| --------------- | ------------------------------------------ |
| 来源              | EY Global 新闻稿 · 2026-04-07：在试点之后宣布**全球推广** |
| 做了什么            | EY 把 agent 加进了审计员**本来就在用**的平台              |
| **Canvas**      | 跟踪审计进度，并让团队和客户**安全地交换记录**                  |
| EY 描述的 agent 支持 | 协调任务、帮助评估风险、查找当前适用的审计指引                    |

**例子：一笔会计分录（journal entry）看起来不寻常**

1. agent **标出**这笔分录，并**建议**相关指引；
2. **审计员**打开分录、**核对**指引，**决定**是否进一步测试。

> **🧠 三个真实例子放在一起看（Slides 27–29）**
>
> | 例子              | AI 做了什么     | 人做了什么             | 教训                       |
> | --------------- | ----------- | ----------------- | ------------------------ |
> | Deloitte / DEWR | 补全和排版引用     | 复核——但漏了错误         | 复核要专门针对 AI 的错误；记录 AI 的角色 |
> | 大学采购            | 标记、排序可能的拆单  | 选择调查对象            | AI 决定「看哪里」也会影响结果；效果要独立评估 |
> | EY Canvas       | 标出异常分录、建议指引 | 打开原始分录、核对指引、决定测不测 | AI 放在工作流里，判断留给人          |
>
> 共同点：**AI 提建议，审计员核对原始证据并做决定、签字**（Slide 23：A qualified auditor still signs）。

---

## 27. 🔴 总结：从核对过的证据到有支持的报告（Slides 30–31）

![From checked evidence to a supported report：Evidence · Analysis · Reporting 五步](images/page_30.png)

*From checked evidence to a supported report：Evidence · Analysis · Reporting 五步（Slide 30）*

| 步骤                               | 课件原文                                                                                   | 中文                           | Alderbrook                            |
| -------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------- | ------------------------------------- |
| **01 Collect approved evidence** | Record the source, access permission and changes.                                      | 记录来源、访问授权和改动                 | 假名化字段；snapshot；retry 规则要记录            |
| **02 Check data quality**        | Match source IDs. Check missing records, repeats and incorrect values.                 | 对来源 ID；查缺失、重复、错误值            | 990 个 ID → 修正版 1,000 个                |
| **03 Interpret the results**     | Compare groups and periods. State the results and their limits.                        | 比较组和期间；说明结果和局限               | 95% → 粤语 75% → 后半段粤语 50%              |
| **04 Support the finding**       | Link facts and limits to the evidence. Have a qualified auditor sign AI-assisted work. | 事实和局限都链接到证据；AI 辅助的工作由合格审计员签字 | Criterion · Condition · Risk · Limits |
| **05 Verify the response**       | Management owns the action. Audit checks the fix independently before closure.         | 管理层负责行动；审计关闭前独立核实修正          | Done → 部署 · 重测 · 后续运行                 |

**最后一句（Slide 31）**：**Report what the evidence supports.** *Keep the scope, uncertainty and next check clear.*

> **🎯 本讲最容易出的陷阱选项**
>
> - 「导出行数和登记册一样，所以数据完整」——要逐 ID 比对（10 缺 + 10 重复）。
> - 「文件哈希一致，所以数据正确」——哈希只证明没被改过。
> - 「AI 摘要说副本已删除」——回到批准的原始记录：「应该删了，没查过」。
> - 「一次走查对上了，所以控制一直有效」——一次走查不能证明持续运行。
> - 「整体 95%，表现良好」——平均数掩盖了粤语 75% / 后半段 50%。
> - 「重跑结果一样，所以分析正确」——可重现 ≠ 来源和规则正确。
> - 「20 位顾客因此受损」——实际损失未知，只能写潜在风险。
> - 「粤语规则写错导致失败」——原因未确认。
> - 「ticket = Done，关闭」——要部署、重测（原失败 + 新风险）、后续运行。
> - 「审计帮忙设计了修正，所以审计最了解，由他来验证」——自我复核威胁：披露 + 独立复核。
> - 「审计决定不扩大 / 批准扩大」——管理层决定。
> - 「AI 起草的报告经过了复核，可以直接用」——每条重要引用都要查存在、版本、是否支持说法。

---

## 🔴 综合缩写速查表

| 缩写 / 术语                                             | 全称                                                     | 一句话                                           |
| --------------------------------------------------- | ------------------------------------------------------ | --------------------------------------------- |
| **AAIA**                                            | ISACA Advanced in AI Audit                             | 本课程跟随的 AI 审计认证路线；本讲 = Domain 3 的 3C–3E        |
| **Relevant / Reliable / Sufficient**                | —                                                      | 回答这个说法 · 来源和处理可信 · 覆盖的事件和期间够                  |
| **Provenance**                                      | —                                                      | 证据从哪里来、怎样被改动过：授权来源 → 准备过程 → 核对过的工作证据 → 有支持的发现 |
| **File hash**                                       | —                                                      | 文件的数字指纹；一致 = 没被改过，不证明来源正确或完整                  |
| **Pseudonymised records**                           | —                                                      | 个人标识被替换的记录；仍是个人数据                             |
| **Redacted excerpts**                               | —                                                      | 删去敏感内容的摘录                                     |
| **OCR**                                             | Optical character recognition                          | 从扫描件读文字；关键字段要和原件核对                            |
| **Corroboration**                                   | —                                                      | 用其他记录和测试核对一个说法                                |
| **Walkthrough**                                     | —                                                      | 跟一笔交易走一遍流程；不能证明持续运行                           |
| **Reconcile**                                       | —                                                      | 计数或金额和来源核对，先解释差异再用                            |
| **Data profiling**                                  | —                                                      | 分析前检查字段、计数和值                                  |
| **Accuracy / Uniqueness / Completeness / Validity** | —                                                      | 值对不对 · 有没有重复 · 有没有缺 · 是不是允许的值                 |
| **Reproducibility**                                 | —                                                      | 别人用同样的数据和规则能重做；一致 ≠ 正确                        |
| **Criterion / Condition**                           | —                                                      | 要求是什么 / 证据显示了什么；差距 = finding                  |
| **Potential risk vs actual loss**                   | —                                                      | 可能发生的伤害 vs 有证据的实际损失                           |
| **Self-review threat**                              | —                                                      | 审自己做过的东西；披露 → 独立复核 → 上报                       |
| **Reported status vs verified**                     | —                                                      | ticket = Done 只是报告；关闭要部署、重测、后续运行              |
| **IIA GIAS**                                        | The IIA · Global Internal Audit Standards              | 内审国际准则；15.1 = 最终审计沟通（Slide 20）                |
| **Task / AI-assisted / Agentic / Connected agents** | AI maturity model                                      | 固定规则 · AI 建议 · agent 跑一整串 · 多 agent 交接        |
| **Continuous auditing**                             | —                                                      | 内审对新记录跑重复的独立测试                                |
| **Continuous monitoring**                           | —                                                      | 管理层在运营中看指标、回应告警                               |
| **DEWR**                                            | Department of Employment and Workplace Relations（澳大利亚） | Deloitte 报告引用出错的委托方                           |
| **TCF**                                             | Targeted Compliance Framework                          | 澳大利亚福利金合规规则背后的 IT 系统                          |
| **Split purchase**                                  | —                                                      | 拆单绕过审批门槛                                      |
| **Journal entry**                                   | —                                                      | 会计分录；EY Canvas 例子里 agent 标出的对象                |

---

## 模拟自测题（choose one best answer）

先读案例记录，再答题。前 16 题用 Alderbrook，之后是 AI in Audit 和新情景。

> **📌 练习用案例记录 · Pinecrest Bank 贷款咨询助手（虚构，第 12、16 题也可对照）**
>
> Pinecrest Bank 用一个 AI 助手回答贷款进度问题，只能解释，不能批准。政策：**投诉必须先到客服专员**。管理层报告「上月 97% 的投诉按政策路由」。审计拿到的导出有 2,000 行，和系统登记的 2,000 条请求一致。上月中旬，客服团队更新了投诉关键词表。

**1. Alderbrook 管理层报告「95% 的试运行请求按政策路由」。审计最先应该问的是：**

- A. 95% 是否高于行业平均水平
- B. 这个数字基于哪些记录和期间、导出和来源登记册对得上吗、每条路由是谁按什么判定的、「按政策路由」是否包括 Human Agent 完成处理
- C. AI 模型的供应商是谁
- D. 管理层是否愿意扩大到 100% 的顾客

> **答案：B**
>
> Slide 3 弹窗：那时审计还没检查支持的导出、每条路由怎样对照政策判定、以及处理完成。A 没有标准可比；C、D 和这个说法无关。

**2. 审计用「请求到达 Human Agent 队列」的记录，来支持「Human Agent 完成了处理」。这份证据的主要问题是：**

- A. 不充分：样本太少
- B. 不可靠：队列系统不可信
- C. 已经足够，入队就等于处理
- D. 不相关：到达队列回答不了处理是否完成

> **答案：D**
>
> Slide 5 的原例：Queue arrival ≠ Completed handling。

**3. 最初导出 1,000 行，登记册 1,000 条。下一步最恰当的是：**

- A. 逐个 ID 和登记册比对，并按期间和语言核对小计，再决定能否依赖
- B. 行数一致，直接用于分析
- C. 计算文件哈希，哈希不变就说明数据完整
- D. 删掉看起来重复的行，继续分析

> **答案：A**
>
> Slide 10：行数相等掩盖了 10 缺 + 10 重复。C：哈希只证明之后没被改；D：在有问题的导出上手工修补，不如从同一 snapshot 取修正版，而且要记录规则。

**4. 访谈记录：「翻译副本应该在 30 天后已经删了，不过我们没查过。」AI 会议摘要：「翻译副本在 30 天后删除。」审计应该：**

- A. 以 AI 摘要为准，因为它更清楚
- B. 认定副本没有删除，记为不符合
- C. 以批准的访谈记录为准：它只说明预期删除、运行未检查；删除是否发生要另找运行证据
- D. 两份都不用，因为访谈不算证据

> **答案：C**
>
> Slide 8：AI 摘要把预期写成了事实。B 把证据不足当成不符合；D 访谈是一个说法，可以记录，但要用记录印证。

**5. 审计保存了导出文件的哈希值，一周后重算一致。这说明：**

- A. 导出包含了全部 1,000 条请求
- B. 文件自保存以来没有被改动；不能说明来源本身正确或完整
- C. 导出的每个值都和来源一致
- D. 分析结果可以重现

> **答案：B**
>
> Slide 6 弹窗：A match cannot show that the source was correct or complete。

**6. 经理说「例外总是先到受训 Human Agent」。审计做了一次走查，选的那条例外确实先到了人工。最恰当的结论是：**

- A. 一次走查不能证明控制每次都有效；要用审计期间的运行记录和独立测试，覆盖各语言和期间
- B. 控制有效，可以写 met
- C. 经理的说法是错的
- D. 走查是最强的证据，不需要其他测试

> **答案：A**
>
> Slide 9：One matching walkthrough cannot show the control worked every time。还要警惕「always」这种确定的说法（verification principles）。

**7. 审计副本里没有 Event 103，而来源登记册有。这属于：**

- A. Accuracy
- B. Uniqueness
- C. Validity
- D. Completeness

> **答案：D**
>
> Slide 12：Compare the two ID lists. Event 103 is missing from the copy。

**8. 修正后的数据：英语 240/240，粤语 60/80，普通话 80/80。关于这组结果，哪项最准确？**

- A. 整体 95%，服务表现良好
- B. 粤语路由规则有缺陷，是失败的原因
- C. 整体 380/400，但 20 条失败全是粤语的争议或例外；平均数掩盖了组间差异，原因未确认
- D. 因为没有数字验收标准，无法得出任何结论

> **答案：C**
>
> Slides 13、17、25。B 原因未确认；D 虽然没有数字标准，但政策要求「每一条」，20 条违规本身就是发现。

**9. 20 条失败全在后半段。要解释原因，最该比较的是：**

- A. 前后半段粤语请求的路由配置版本、请求类型（例外比例）、措辞和运行条件
- B. 英语和普通话前后半段的合规率
- C. 管理层报告和审计结果的差别
- D. Human Agent 的人数

> **答案：A**
>
> Slide 13 BRAINSTORM（我的解答）：其他组都是 100%，要比的是前后半段的粤语；讲义说例外类型的变化和原因都没确认。

**10. 第二位分析师用同一个 snapshot 和同样的规则重跑，得到同样的 380/400。这说明：**

- A. 380/400 一定正确
- B. 分析过程可以重复；来源和规则是否正确要另外检查
- C. 不需要再检查复核人的判定
- D. 可以把结论推广到修正后的服务

> **答案：B**
>
> Slide 14：A matching result shows the process is repeatable. Check the source and rules separately。

**11. 下列哪一句最适合写进 Alderbrook 报告的 Condition？**

- A. 服务的错误率是 5%
- B. 粤语路由规则写错，导致 20 位顾客受损
- C. AI 助手表现良好，95% 合规
- D. 路由规则更新后、修正之前的 400 条在线请求中，380 条符合政策；20 条粤语争议或例外在转人工前由 AI 先给了个案建议

> **答案：D**
>
> Slide 17。A 超出范围并掩盖组别；B 原因和损失都未知；C 掩盖了违规。

**12. 关于顾客的实际损失，下列哪项证据最有用？**

- A. 管理层对损失的估计
- B. 把这 20 条请求往后追：顾客之后是否申诉、是否错过期限、人工复核的结论是否与 AI 建议不同、有无投诉或补偿记录
- C. AI 助手的整体满意度评分
- D. Human Agent 队列的平均等待时间

> **答案：B**
>
> Slide 17 BRAINSTORM（我的解答）。这些记录多半要额外授权（连回顾客账户），拿不到就写「实际损失未确认」。

**13. 审计员上个月帮 Service Director 设计了新的粤语路由规则，现在被安排去核实这次修正。最恰当的做法是：**

- A. 他最了解规则，由他核实最有效率
- B. 披露这层关系，由没参与设计的人独立复核；解决不了就上报
- C. 审计永远不能提供任何建议
- D. 让 Service Director 自己核实即可

> **答案：B**
>
> Slide 18：Self-review threat → Disclose → independent review → escalate。C：审计可以在约定范围内提供建议；D：管理层不能核实自己的整改。

**14. Service Director 把修正 ticket 标为 Done，但没有提供部署证据、修正后的测试和后续运行记录。审计应该：**

- A. 保持 action open，直到核实部署、重测（原失败 + 新风险）和足够的后续运行
- B. 关闭 action，因为管理层负责控制
- C. 重新做整个审计
- D. 把 action 改成 not applicable

> **答案：A**
>
> Slide 19：Evidence missing or tests fail → keep open。

**15. 在核实路由修正期间，Alderbrook 把 AI Assistant 换成了新的模型版本。审计应该：**

- A. 继续用之前的重测结果关闭 action
- B. 忽略，因为模型变更不是路由变更
- C. 重新评估：之前的测试不再代表现在的服务，要重新确定风险和测试范围
- D. 要求管理层撤回模型变更

> **答案：C**
>
> Slide 19：Significant service change → reassess。D：控制由管理层选择和运行。

**16. 扩大开放之前，关于路由和翻译两个问题，哪项最符合本讲？**

- A. 两个问题都只是证据缺口，同等对待
- B. 只报告路由问题，翻译问题等证据到了再说
- C. 审计建议暂停扩大，直到两个问题都解决
- D. 优先路由问题（已确认的违规、直接伤害顾客、修正后无证据），并单独写明翻译副本的存储和删除未核实；扩大由管理层决定

> **答案：D**
>
> Slide 21 + Requested advice（我的解答）：要解释优先顺序，并把另一个问题写进去。B 漏了另一个问题；C 越权。

**17. 一个工具自动收集路由记录、对照政策检查、列出不符合的请求，交给审计员复核。按 Slide 23 的成熟度模型，这是：**

- A. Agentic automation
- B. Task automation
- C. AI-assisted automation
- D. Connected agents

> **答案：A**
>
> Gather records, run checks and flag exceptions。如果它再把结果交给另一个 review agent，才是 Connected agents。

**18. Pinecrest Bank 的客服主管有一个仪表盘：投诉转人工比例低于阈值就告警，由值班主管处理。这属于：**

- A. Traditional audit
- B. Continuous monitoring
- C. Continuous auditing
- D. Walkthrough

> **答案：B**
>
> Slide 24：管理层在运营中看指标、回应告警。如果是内审自己跑的独立测试，才是 continuous auditing。

**19. Deloitte 为 DEWR 写的报告里，AI 辅助的引用出错并通过了复核。依赖 AI 生成的审计工作之前，最重要的是：**

- A. 换一个更好的 AI 工具
- B. 只要有人复核过就可以
- C. 禁止在审计中使用 AI
- D. 逐条核对重要引用（存在吗、版本对吗、支持这个说法吗），重算数值，并记录 AI 的角色和做过的检查

> **答案：D**
>
> Slide 27。B 正是这个案例的教训：复核过了错误还是过去了。

**20. Pinecrest 的导出 2,000 行和登记的 2,000 条一致，管理层报告 97%。上月中旬更新了投诉关键词表。审计最恰当的第一步是：**

- A. 接受 97%，因为行数对上了
- B. 只看关键词表更新后的数据
- C. 逐 ID 对账导出，再按关键词表更新前后（和其他相关分组）拆开看投诉路由的合规情况
- D. 要求管理层撤回关键词表更新

> **答案：C**
>
> 把 Alderbrook 的两步迁移过来：先确认数据可依赖（Slides 10、12），再按期间和组别拆开平均数（Slide 13）。B 会丢掉比较的基准；D 越权。

---
title:
  en: "Final Review · Every Short Case Drilled + Mock Exam (ISOM 5100)"
  zh: "期末总复习 · 短案例逐个练 + 模拟考（ISOM 5100）"
summary:
  en: "Part 1 drills every short case and slide mini-case from class in exam format (250 words or less): OTISLINE, Rexel, HRBPS, Zimmer Biomet, the US Navy/EDS and Martinair/TCS outsourcing failures, Hershey versus Levi's, Equifax, the DDoS ransom email, Mailchimp and Zara, plus quick questions on Revlon, Birmingham City Council, zero-days and Ticketmaster. Part 2 is a mock exam of five new short cases in the style of the guideline (implementation challenges, what would you have done differently, IT governance, a troubled go-live and an outsourcing renewal) and Part 3 has two essays and outlines for other likely essay topics. Every question has an answer box, scoring points, an English model answer and a Chinese explanation."
  zh: "第一部分把课上所有短案例和课件小案例按考试形式（250 词以内）练一遍：OTISLINE、Rexel、HRBPS、Zimmer Biomet、美国海军 / EDS 和 Martinair / TCS、Hershey vs Levi's、Equifax、DDoS 勒索邮件、Mailchimp、Zara，以及 Revlon、Birmingham、Zero-day、Ticketmaster 的快问快答。第二部分是按指南题型出的 5 道新短案例模拟题（实施挑战、重来会怎么做、IT 治理、上线出问题、外包续约），第三部分是 2 道论述题和其他可能论述题的提纲。每题有作答框、得分点、英文参考答案和中文解析。"
date: 2026-12-12
tags: [FinalReview, MockExam, ShortCases, OTISLINE, Rexel, HRBPS, Zimmer Biomet, Equifax, Outsourcing]
---
# ISOM 5100 期末 · 短案例逐个练 + 模拟考

**主题：指南说「Go through the short cases and takeaways」，期末的新案例会和课上的短案例很像。第一部分把每个课上短案例按考试问法练一遍；第二部分是 5 道新短案例模拟题；第三部分是论述题。**

> 优先级：🔴 必考核心 · 🟡 需要理解 · 🟢 了解即可
>
> **怎么练**：先在框里写（限时 20 分钟、≤ 250 词，框下有词数），再点开对照得分点自评。作答内容只存在你这台电脑的浏览器里。**题目、得分点和参考答案都是我按指南的问法写的，不是老师的题和答案。**
>
> 配套：[从这里开始（考试形式 + 指南四道样题）](../final-0-guide/) · [Cheat Sheet](../final-1-cheatsheet/) · [概念全解析](../final-3-concepts/) · [互动练习（认题型 + 模板填空）](../final-4-practice/)

## 本页大纲

- **[第一部分 · 课上短案例逐个练](#第一部分--课上短案例逐个练)**：D1 OTISLINE · D2 Rexel · D3 HRBPS · D4 Zimmer Biomet · D5 海军 EDS + Martinair · D6 Hershey vs Levi's · D7 Equifax · D8 DDoS 勒索邮件 · D9 Mailchimp · D10 Zara · 快问快答
- **[第二部分 · 模拟考：5 道新短案例](#第二部分--模拟考5-道新短案例)**：M1 实施挑战 · M2 重来会怎么做 · M3 IT 治理 · M4 上线出问题 · M5 外包续约
- **[第三部分 · 论述题](#第三部分--论述题)**：E1 SaaS vs 自建 · E2 ERP 为什么失败 · 其他可能的论述题提纲

---

# 第一部分 · 课上短案例逐个练

## D1. 🔴 OTISLINE（Why IT Mgmt · Implementing IT）

**\[Short Question · 20 marks · ≤ 250 words] OTISLINE (class case). (a) How does the process of handling and reporting callbacks change from pre-OTISLINE to after OTISLINE? (b) Which groups are likely to dislike the system, and why?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[3 分] Pre：各 field office 派工、下班后外包应答；技工手写报告，branch 手工记日志；上级要了才报  
> ☐ \[3 分] Post：客户打给中央中心（24 小时、160 人），集中数据库；超过阈值自动上报（3 次 / 月 → district；8 次 / 90 天 → regional VP）  
> ☐ \[4 分] 课堂答案：Pre 不透明、信息 bottom-up、每一层都能过滤，上级无法核实；Post 透明、top-down，数据不经过 branch  
> ☐ \[6 分] 四类不喜欢的人各有原因：bad branch（不能 fake）、mid-level（汇总上报被替代、失去把关人）、好 branch（被监视、承担转换成本）、部分客户（失去熟人）  
> ☐ \[2 分] 点出原理：信息不对称 / 以前靠不透明获益的人抵触透明  
> ☐ \[2 分] 简短对策或谁会喜欢（高层、工程部门、认真的技工）
>
> **English**（约 205 词）
>
> **(a) Process change.** Before OTISLINE, each field office dispatched its own mechanics, after-hours calls went to answering services, and mechanics wrote paper reports that the branch logged by hand. Information moved bottom-up through branch, district and region, each level deciding what to pass on, and summaries reached headquarters only on request. The organisation was opaque: a district manager could not verify a branch's reports. After OTISLINE, customers call a central 24-hour centre, every callback is recorded in one database, and the system pushes exception reports by threshold: three callbacks in a month to the district manager, eight in 90 days to the regional vice president. Information is now captured at the source and distributed top-down, making the field transparent to management.
>
> **(b) Who will dislike it.** Poorly performing branches, because repeat failures can no longer be hidden or reported as fixed. Middle managers, because the system takes over their task of collecting and summarising information and removes their role as gatekeepers. Even high-performing branches, because they are now monitored and bear the switching costs while the benefits go to headquarters. Some customers, who lose the familiar local contact. In short, those who benefited from information asymmetry lose most from transparency; senior management, engineering and diligent mechanics gain.
>
> **中文解析**
>
> (a) 用一张「谁记录、数据在哪、怎么到上级、能不能核实」的对照来写，最后一定要写出课堂上的两组关键词：**non-transparent / bottom-up → transparent / top-down**。(b) 每类人都要写「失去了什么」。好 branch 也不喜欢是课堂答案里最容易漏的一点。

---

## D2. 🔴 Rexel（IT Governance）

**\[Short Question · 20 marks · ≤ 250 words] Rexel (class case). Headquarters requires every country to adopt SmartRecruiters as the common applicant-tracking system. A country manager whose team already uses a mature local system objects. What arguments should headquarters make, what should the country manager require before agreeing, and what agreement would you recommend?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[5 分] HQ 论点（用事实）：8 个 ATS + 近一半国家 Excel → 没有集团视图；time-to-hire 定义不同无法比较；内部流动没有结构；规模 / TCO；SaaS 的升级和安全；合规；并购整合  
> ☐ \[5 分] Country 的担忧和条件：好处在集团、成本在本地；SaaS 只能配置；fit-gap 和本地配置清单；HQ 出实施和迁移的钱；时机（避开高峰、并行）；数据迁移；自主权和变更委员会席位；指标先用于改进  
> ☐ \[6 分] 建议：federated——平台、数据定义、集团报表、隐私标准统一；语言、招聘网站、流程细节、法规步骤本地配置；HQ 出钱；先迁 Excel 国家  
> ☐ \[2 分] 治理语言：决策权、用条件换同意、谁得益谁付代价  
> ☐ \[2 分] 一句话结论
>
> **English**（约 240 词）
>
> **Headquarters' case.** Rexel runs eight applicant-tracking systems and nearly half its countries recruit in Excel, so the group has no view of recruitment, cannot compare time-to-hire because definitions differ, and offers employees no structured route to internal moves. One SaaS platform would give group visibility, comparable metrics, internal mobility, lower total cost, vendor-managed security and upgrades, better control of candidate data and faster integration of acquisitions.
>
> **The country's requirements.** The benefits accrue to the group while migration, retraining and disruption fall on a country that must keep filling vacancies, and a SaaS platform can be configured but not rewritten. Before agreeing, the manager should require a fit-gap analysis and a list of protected local needs (language, job boards, labour-law steps); implementation, migration and training funded by headquarters; a switch timed outside peak hiring, with parallel running; clear ownership of data migration; a seat on the platform's change board; and an assurance that new metrics are used first for improvement, not punishment.
>
> **Recommended agreement.** Adopt on agreed terms, a federated model. The group standardises the platform, core data definitions, group reporting and privacy standards; countries configure local steps within them. Excel-based countries move first, where benefits are clearest, and mature countries follow once local configuration is proven, with a retirement date for the old system. Standardise what the group must see and compare, leave to countries what they need to compete locally, and pay for the transition at the centre.
>
> **中文解析**
>
> 三段对应三问。HQ 的论点**每一条都要用案例事实撑住**（8 个 ATS、Excel、定义不同）；country 的部分要写成**条件**而不只是担忧；建议要写清**统一什么、本地什么、谁出钱、先后顺序**。

---

## D3. 🔴 HRBPS（Managing Projects）

**\[Short Question · 20 marks · ≤ 250 words] HRBPS Project (class case). You are the project manager of the HR benefits platform: only 40% of approved functionality is built, 22 enhancement requests are pending (two would change the data model), completion needs seven more months (+45%) and a 62% budget increase, and the original budget was underfunded. What would you do differently, if anything, given the chance to start this project all over again?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[4 分] 诊断：问题不是用户参与，而是没有范围控制；有求必应；忽视 Erik 的警告  
> ☐ \[4 分] Initiation / Planning：范围说明书（含不做什么）+ WBS，sponsor 签字；技术负责人参与计划  
> ☐ \[4 分] 估算：多种方法（FPA + Delphi + 经验）、给区间 + contingency；原预算就不足  
> ☐ \[5 分] ICCP：每个增强 → RFC → 架构师评估影响（两个改数据模型的优先）→ CAB（CEO 或其指定人主持、HR 用户代表）决定这一期 / 下一期  
> ☐ \[3 分] Monitoring：每周跟踪进度和花费、早暴露偏差；先交付小 MVP
>
> **English**（约 225 词）
>
> I would keep the strengths that won the project, business language and close engagement with HR users, but put boundaries around them. User involvement is not the same as granting every request.
>
> **Initiation and planning.** I would write a scope statement that also states what is out of scope, break the work into a WBS and have Ms Weston, as sponsor, sign it off. Erik Dinos and the architect would help plan, and their warnings would be logged as risks, not dismissed as grumbling.
>
> **Estimating.** The project was underfunded from the start, so I would estimate with more than one method, such as function point analysis checked by a Delphi round of the technical team, and present the budget as a range with contingency.
>
> **Change control.** Demos and the feedback channel would stay, but every request would become a request for change. The architect would assess its effect on scope, schedule, cost and quality; the two data-model changes first, because they could force rework of what is already built. A change advisory board chaired by the sponsor, with HR user representatives, would decide whether each request enters this release or a later phase.
>
> **Monitoring.** I would release a smaller MVP to pilot users early and track progress and spending weekly, so a 40% completion rate would surface months earlier, not the week of the deadline.
>
> **中文解析**
>
> 按项目三阶段写，每段的第一句就点名工具（scope statement + WBS、FPA + Delphi、ICCP + CAB、weekly tracking）。开头一句的「用户参与 ≠ 有求必应」是这个案例的核心悖论，一定要写。

---

## D4. 🔴 Zimmer Biomet（Implementing IT · 老师点名）

**\[Short Question · 20 marks · ≤ 250 words] Zimmer Biomet (class case). After repeated delays, the company switched its North American order, inventory, warehouse and finance processes to SAP S/4HANA over the July 4 weekend. Orders are now stuck, shipments are delayed and staff are searching for stock outside the system; training records show attendance but not capability. Should the CEO continue and stabilise, rely on manual workarounds, or roll back? What should have been done differently before go-live?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[3 分] 先诊断：区分症状和根因；按软件、配置、数据、接口、流程、用户分类；看交易证据不看各方说法  
> ☐ \[5 分] 建议：修复 + 受控手工通道（只给优先 / 手术订单，有编号、负责人、截止日期，事后补录对账）；其他订单留在系统里  
> ☐ \[4 分] 为什么不回滚：回滚是没演练过的二次切换，数据要迁回核对、清零投入；只在核心设计错误且错误扩散时才合理  
> ☐ \[2 分] 为什么不长期手工：平行账、掩盖根因、削弱库存和财务控制  
> ☐ \[4 分] 上线前该做：go / no-go 标准（端到端演练、关键岗位能力测评、数据核对、演练过的回退和应急流程）；考虑分阶段；不让延期的疲劳推动上线  
> ☐ \[2 分] 联系其他案例（Hershey big bang、Hydro 事先准备）
>
> **English**（约 235 词）
>
> **Diagnose first.** Late shipments are symptoms. The CEO should set up a stabilisation war room that classifies every problem by root cause (software defect, configuration, data, interfaces, process design or users) using transaction logs rather than the competing claims of each group.
>
> **Recommendation: stabilise with a controlled workaround, do not roll back.** The system should keep running so that problems surface and get fixed. Only priority orders, such as implants for scheduled surgeries, should go through a manual channel staffed by a dedicated team, with every order numbered, owned and later re-entered and reconciled, and a date to close the channel. Uncontrolled workarounds would create parallel records and hide root causes. Rolling back is itself an unrehearsed second cutover: transactions created in SAP must be moved back and reconciled, interfaces reversed and years of investment written off. It is justified only if diagnosis shows a core design failure that cannot be fixed quickly and errors are spreading into financial reporting or patient safety.
>
> **What should have been different.** Readiness was judged on technical completion and training attendance rather than evidence that the business could operate. A formal go/no-go gate should have required end-to-end rehearsals, capability checks for key roles, data reconciliation and a rehearsed fallback for priority orders. Delay fatigue should not have driven the decision, and, as Hershey showed, a big-bang switch of every process multiplies risk, so a phased cutover deserved consideration.
>
> **中文解析**
>
> 两问各一半篇幅。第一问的关键词：**diagnose → stabilise + controlled workaround → why not roll back → when roll back**。第二问的关键词：**readiness = capability evidence, not attendance**、**go / no-go gate**。这正是 Wrap Up 说的「技术状态只是就绪的一部分」。

---

## D5. 🔴 美国海军 / EDS 和 Martinair / TCS（Outsourcing）

**\[Short Question · 15 marks · ≤ 200 words] Two outsourcing failures from class: (1) the US Navy's US$4 billion contract with EDS, where nobody could tell EDS which of more than 10,000 legacy applications could be retired; (2) Martinair's migration project with TCS, where Martinair insisted on IBM development tools that were buggy and unpopular, and TCS staff turnover was high. What went wrong in each, and what general lesson do they teach about managing outsourcing?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[4 分] 海军：客户管得太少——把问题连决策权一起交出去；应用清单一团乱，没人能拍板  
> ☐ \[4 分] Martinair：客户管得太多——规定了方法和工具；工具 bug、技能没市场价值 → 供应商员工不愿做、流失  
> ☐ \[4 分] 合起来的教训：留住决策权，放手做法；合同约定结果；供应商的员工也是交易的一部分  
> ☐ \[3 分] 怎么做：外包前盘点和清理、指定有权拍板的人、合同写清谁决定什么；评估技术选择对供应商团队的影响
>
> **English**（约 180 词）
>
> The two cases are opposite mistakes. The Navy managed too little. It handed EDS not only the work but also the decisions: with more than 10,000 legacy applications and eleven doing the same labelling task, nobody in the Navy had the authority to decide which to retire. A vendor cannot make those business choices for its client, so the contract stalled.
>
> Martinair managed too much. It outsourced the work but dictated how it should be done, insisting on IBM tools that were buggy and rarely used in the market. TCS engineers saw no career value in the project, turnover was high, and delivery suffered.
>
> The general lesson is to **retain decision rights but delegate methods**. Before outsourcing, a client should inventory and rationalise what it hands over, keep people with authority to decide on scope and priorities, and write into the contract who decides what. It should then specify outcomes and service levels and leave the methods to the specialist, remembering that the vendor's people are part of the deal: a contract cannot deliver if the vendor cannot keep its staff.
>
> **中文解析**
>
> 记住一句话：**Navy = too little control（交出了决策权）；Martinair = too much control（规定了做法）**。外包相关的新案例都可以用这一对来引用。

---

## D6. 🔴 Hershey vs Levi's（ERP 实施）

**\[Short Question · 15 marks · ≤ 200 words] Compare Hershey's failed ERP go-live with Levi Strauss's successful SAP S/4HANA programme. What would you have done differently at Hershey?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[5 分] Hershey 五个错误：4 年压缩到 2.5 年；万圣节旺季前上线；big bang（有模块没测）；三家供应商没接好；没经验 → 临时仓库没录入 → 虚假缺货、股价跌 8%  
> ☐ \[4 分] Levi's：一个平台、80% 以上流程标准化 / clean core、按市场分阶段、内部主导  
> ☐ \[6 分] 重来：不压缩工期或砍范围；避开旺季；分阶段 + 端到端测试；主数据（所有库存位置）核对；供应商集成有一个负责人；go / no-go 和回退
>
> **English**（约 170 词）
>
> Hershey compressed a four-year plan into two and a half years, went live just before its Halloween peak, switched CRM and logistics at once with some modules untested, and relied on SAP, Siebel and Manugistics modules that were never properly integrated. Because temporary warehouses had not been entered into SAP, stock that physically existed was invisible, orders went unshipped and the share price fell 8% in a day.
>
> Levi's did the opposite: one global platform, more than 80% of processes standardised with a clean core, a market-by-market rollout from 2019 that avoided betting on a peak season, and internal leadership rather than reliance on consultants.
>
> At Hershey I would have kept the original timeline or cut scope rather than time, scheduled go-live after the peak season, and phased the rollout by module or region with end-to-end testing of the order-to-cash flow. Master data, including every inventory location, would be reconciled before cutover, one party would own integration across vendors, and a go/no-go gate with a rehearsed fallback would decide the launch.
>
> **中文解析**
>
> 对照着写：Hershey 的每个错误 ↔ Levi's 的对应做法 ↔ 重来怎么做。「虚假缺货」一定要解释清楚：一个主数据漏洞让 order-to-cash 整条流程停摆。

---

## D7. 🔴 Equifax（Securing IT）

**\[Short Question · 15 marks · ≤ 200 words] Equifax (slide case): a patch for the Apache Struts vulnerability was released in early March 2017, attackers entered in mid-May and stayed for over two months, the breach was detected in late July and announced six weeks later, and the response website was overwhelmed. What are the lessons for managers?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[4 分] 有补丁不打：流程问题（没人负责确认、没有资产清单）→ 成熟度阶梯第一级  
> ☐ \[4 分] 检测太慢：两个多月；检测速度就是合规（披露时限从发现算起）  
> ☐ \[4 分] 事件响应没准备：网站挤爆、条款、钓鱼网站 → 事先演练、法务和公关从第一小时起  
> ☐ \[3 分] 问责到最高层：CSO、CIO、CEO 离职；安全是董事会的治理责任，不只是 IT 成本
>
> **English**（约 175 词）
>
> First, the costliest vulnerabilities are often known and patchable. A fix existed two months before the breach; the failure was a process with no owner and no asset inventory showing where Struts was used. Patch management and asset inventory are foundation-level controls that must come before advanced tools.
>
> Second, detection was too slow. Attackers spent more than two months inside the network. Because disclosure deadlines run from discovery, detection speed is now a compliance issue as well as a security one, which argues for monitoring and behavioural detection.
>
> Third, the response was unrehearsed. An overloaded lookup site, terms that seemed to waive victims' rights and copycat phishing sites turned a breach into a reputational crisis. An incident-response plan with legal, communications and customer service involved from the first hour, and rehearsed in advance, would have limited the damage.
>
> Finally, accountability reached the top: the CSO, CIO and CEO all left. Security is a board-level governance responsibility and a regulatory risk, not just an IT cost, so managers must fund and oversee the basics.
>
> **中文解析**
>
> 四点对应 IT Security 课件的四个位置：Slide 25 成熟度阶梯（补丁）、Slide 16 治理（检测 = 合规）、Slide 26 事件响应、Slide 27 管理者的角色。

---

## D8. 🔴 DDoS 勒索邮件（Securing IT）

**\[Short Question · 15 marks · ≤ 200 words] Your company's CEO receives an email (slide case): the sender says the company has been chosen for a DDoS attack, is running a one-hour 'demonstration' now, and demands 15 bitcoins, rising by 15 for every day of delay; it says not to reply and that nobody will know if you pay. What tactics is the attacker using, and what should the company do?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[4 分] 四个手法：直接找决策者（绕过 IT）、演示攻击证明能力、按业务损失定价、堵死退路（涨价、不谈判、匿名）  
> ☐ \[4 分] 不付、不回复：付钱不保证停止，还会被标记为会付钱的目标  
> ☐ \[4 分] 交给安全团队和 ISP / DDoS 防护：核实演示攻击、启用清洗和 CDN；按事件响应计划，指定负责人、记录决定、通知法务和执法  
> ☐ \[3 分] 事后：事先约定谁有权决定付不付（ransom policy）、写进 playbook、演练
>
> **English**（约 170 词）
>
> The email uses four pressure tactics. It goes straight to a decision-maker, bypassing IT staff who would recognise a common extortion attempt. The "demonstration" turns a threat into apparent evidence. The price is framed against lost sales and reputation, not the attacker's cost, so the fee looks cheap. And it closes the exits: a rising fee, no negotiation and anonymous payment push the CEO to decide alone and fast.
>
> The company should not pay or reply, but it should not ignore the threat. Paying does not guarantee that attacks stop and marks the firm as a payer. The CEO should pass the email immediately to the security team and the internet service provider or DDoS-protection provider, who can verify whether a demonstration attack occurred and enable traffic scrubbing. The incident-response plan should be activated: an incident lead, legal and communications involved, every decision recorded and law enforcement notified. Afterwards, the firm should agree in advance who has authority over ransom decisions and add this scenario to its playbook and exercises.
>
> **中文解析**
>
> 答案结构：**攻击者的心理（四个手法）→ 怎么打破每一个**。「不一个人做决定、不被时间逼、用证据判断能力、按真实损失评估」是打破四个手法的对应关系。

---

## D9. 🟡 Mailchimp（Securing IT）

**\[Short Question · 10 marks · ≤ 150 words] Your email-marketing vendor (like Mailchimp) was breached through social engineering of its staff. Your customers' names and email addresses, and the fact that they subscribe to your brand, were exposed, but no passwords or payment data. Should you notify your customers, and what should you say?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[3 分] 为什么严重：邮箱 + 品牌关系 = 冒充你的定制钓鱼的原料  
> ☐ \[3 分] 要通知：法规（GDPR 等把邮箱算个人数据、时限）；客户接下来最可能收到冒充邮件；让客户先从你这里知道  
> ☐ \[3 分] 说什么：发生了什么、没泄露什么、他们的风险、我们做了什么、他们该怎么做（我们不会通过邮件要密码或付款）  
> ☐ \[1 分] 合同：供应商的泄露就是你的披露，合同要写通知时限和配合调查
>
> **English**（约 135 词）
>
> Yes. "Only emails" is still serious: knowing that someone subscribes to our brand lets attackers send convincing phishing emails in our name. Privacy laws such as the GDPR treat names and emails as personal data, so notification may be legally required within strict deadlines, and customers who hear it from someone else first will trust us less.
>
> The notice should say what happened, when and through which vendor; what was exposed and what was not (no passwords or payment data); the risk to them, namely emails pretending to be from us; what we have done with the vendor; and what they should do: we will never ask for passwords or payment by email, and here is the number to call if in doubt. We should also tighten the vendor contract, because a supplier's breach is our disclosure.
>
> **中文解析**
>
> 不要淡化成「只是邮箱」。「没泄露什么」也要说，这能减少恐慌；但不要说还没核实的事。

---

## D10. 🔴 Zara（To IT or not to IT）

**\[Short Question · 20 marks · ≤ 250 words] Zara (class case, 2003): store POS terminals still run on DOS, IT spending is about 0.5% of revenue, and the team is debating whether to upgrade the POS, add store inventory lookup and build in-store networks. What should Zara do, and why?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[4 分] 从商业模式出发：速度、稀缺、按需求生产；门店每天的销售数据 + PDA 下单已经支撑这个模式（IT alignment）  
> ☐ \[5 分] 逐个提议看价值 / 成本 / 风险：库存查询（店员会去找货而不是服务、和稀缺感矛盾）、店内网络、POS 新功能 → Features ≠ value  
> ☐ \[4 分] 真正的风险：DOS 硬件没人支持、新店开不了 → 需要应急计划（移植到新 OS、囤旧终端、新店用新 POS），而不是加功能  
> ☐ \[4 分] 明确建议 + 条件  
> ☐ \[3 分] 结局：什么都没改，业绩更好；不能当因果；Simple isn't bad · Standardization without ERP
>
> **English**（约 240 词）
>
> Zara should not add features for their own sake, but it should plan the move off DOS.
>
> **Business model.** Zara wins on speed and scarcity: small batches, quick replenishment, and demand-based production driven by daily sales data and store managers' orders sent on PDAs. Its simple, home-grown systems already support this, which is why IT spending of about 0.5% of revenue has not held back growth. The test for each proposal is whether it strengthens this model.
>
> **The proposals.** Store inventory lookup and in-store networks add cost, support burden and training for staff in a company opening roughly a store a day, while doing little for the core loop; lookup might even encourage hunting for stock instead of selling, and cut against the scarcity that drives urgency. Features are not value.
>
> **The real risk.** The danger is not missing features but obsolescence: if new hardware will not run DOS, new stores cannot open. That calls for a contingency plan, porting the existing POS application to a supported operating system with the same simple functions, keeping a stock of compatible terminals, and using the new version in new stores first.
>
> **Recommendation.** Port, do not expand. In the end Zara changed nothing and its returns rose, which shows that simple IT did not hold it back, not that doing nothing caused success. The lessons are features are not value, simple is not bad, and standardisation is possible without an ERP.
>
> **中文解析**
>
> 这是「要不要投资」题的范本：**Business model → IT alignment → 每个提议的价值 / 成本 / 风险 → 建议 + 应急**。注意结局不能写成因果。新案例里看到「老系统还能用、有人推销新功能」就用这个结构。

---

## 快问快答：其他课件小案例

**🟡 Revlon（W5 Slide 4）：发生了什么？和哪个概念有关？**

> 2016 年以 **$870M** 收购 Elizabeth Arden，两边各有一套 ERP；2017 年选定统一的 SAP HANA；**2018 年 2 月在工厂上线**，订单、库存、发货出问题，延误损失 **$64M**，股价单日跌 **6.9%**。概念：收购后合并系统 + big bang + 测试不足；和 Hershey 一样。引用：*As Revlon found after acquiring Elizabeth Arden, merging ERPs in a single plant-wide go-live can halt shipments.*

**🟡 Birmingham City Council（W4 Slide 35）：成本怎么变？四类原因？**

> Oracle ERP 从 **$48M 到 $114M**。Technical：集成问题、**过度定制**；Execution：**依赖 Oracle 和顾问**、没有培养内部专家；Culture：**沉默文化**、乐观汇报掩盖问题；Organizational：变革管理次要、高层缺乏懂行的治理。和 HRBPS 的「监控不到位、坏消息太晚」可以连在一起。

**🟡 Zero-day（W6 Slide 7）：数字和对管理者的含义？**

> 在野利用的零日漏洞：2023 年 **100 个**（纪录），2024 年 78，2025 年 90，其中 **48% 针对企业技术**（VPN、防火墙等边界设备）。含义：打补丁不够，因为根本没有补丁；要不依赖补丁的防线：Zero Trust 和分段、行为检测、可靠的备份；还要有「供应商出漏洞时谁决定临时下线」的流程。

**🟡 Ticketmaster（W6 Slide 8）：黑客为什么只开价 $500k？**

> 2024 年可能 **5.6 亿人**受影响，ShinyHunters 只要 **$500k** 卖 **1.3 TB**。原因：数据可以卖很多次；低价 = 买家多、成交快，在数据过期前变现；也是对公司的勒索价；偷的成本本来就低（用偷来的凭证登录云数据库）。含义：损失取决于数据被滥用的范围，不取决于黑市价格。

**🟡 CRM 为什么失败（W1 p.19）？任何「买个系统解决问题」的新案例都能用**

> 六个原因：① 当成技术项目；② 用户不用（weak adoption）；③ 数据质量差；④ 流程没有重新设计；⑤ 没有高层负责人；⑥ 期望不现实。四个挑战：right scope（从窄开始）、hype vs reality、integration、slow return。LearnSphere 几乎六条全中。

**🟡 硬盘行业（W6）：为什么 8 英寸的龙头输给了 5.25 英寸？**

> 5.25 英寸容量小、单位成本高，主流（小型机）客户**不要**；新兴的 PC 市场看重它的小和便宜；它的性能进步快于主流需求，越过之后取代了 8 英寸。龙头不是技术不行，而是**听最好的客户的话**，资源跟着现有客户走（「技术泥石流」假说被否定）。对策：独立子公司或收购。

---

# 第二部分 · 模拟考：5 道新短案例

> 按指南的题型出的新案例：每题 **≤ 250 words**，建议每题限时 20–25 分钟。先自己写，再看得分点。

## M1. 🔴 实施挑战（OTISLINE 型 + People）

**\[Short Question · 20 marks · ≤ 250 words] SkyServe provides ground handling (baggage, cleaning, catering loading) at six Asian airports. Each shift supervisor currently assigns crews to flights by radio and records delays on a paper sheet that the station manager reviews at month-end. Management is introducing CrewTrack: tablets for every crew, automatic assignment of crews to flights by an algorithm, live tracking of each task's start and finish times, and a dashboard that ranks crews and stations daily and is visible to the regional director. Crews are unionised, and some stations already perform much better than others. Highlight the potential challenges of this implementation and suggest how management should address them.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[4 分] Structure：排班权从 shift supervisor 转到算法；信息从月底纸质汇报变成实时、自动、上级直接看到；站长失去把关人  
> ☐ \[5 分] People：supervisor（失去决定权和角色）、crew（被实时追踪、排名 → 监控和公平的担忧、工会）、站长（被每日排名暴露）、好站（被监视、指标不考虑机位和机型差异）  
> ☐ \[3 分] Complexity：六个机场、平板、算法派工要接航班系统、实时数据、断网时怎么办（单点故障）  
> ☐ \[3 分] Process：派工、延误记录、例外处理（航班变更）都要重设计；「延误」「任务完成」的定义统一  
> ☐ \[3 分] 对策：工会和 supervisor 参与设计；排名先用于改进；supervisor 保留例外处理权；先一个机场试点；断网的手工后备  
> ☐ \[2 分] 引用 OTISLINE（+ 可连 Rexel：指标先用于改进）
>
> **English**（约 235 词）
>
> CrewTrack repeats OTISLINE: it centralises control and makes performance visible, so its main challenges are organisational.
>
> **Structure.** Crew assignment moves from shift supervisors to an algorithm, and delay information that used to reach the station manager monthly on paper now flows live to the regional director. Supervisors lose decision rights and station managers lose their role as gatekeepers.
>
> **People.** Supervisors may resist losing their judgment and status. Unionised crews will see live tracking and daily rankings as surveillance and may dispute their fairness, risking industrial action. Weak stations will be exposed; even strong stations may resent rankings that ignore differences in stands, aircraft types and staffing.
>
> **Complexity.** Tablets, algorithmic dispatch linked to flight schedules and real-time tracking across six airports are demanding, and a network outage could halt dispatch at a critical moment.
>
> **Process.** Dispatch, delay recording and handling of last-minute flight changes must be redesigned, and "delay" and "task complete" defined consistently, or rankings will not be trusted.
>
> **Response.** Management should involve the union and supervisors in design, agree how data will be used, and use rankings first for improvement rather than discipline. Supervisors should keep authority over exceptions and become coaches rather than dispatchers. A pilot at one airport would test the algorithm, with a manual fallback for outages. As in OTISLINE, those whose position depended on limited visibility will resist, so how the data is used matters as much as the technology.
>
> **中文解析**
>
> 和 OTISLINE 比多了两个点：**工会**（People 里要写成「监控和公平」的担忧，而不是「员工不喜欢改变」）和**算法取代人的判断**（Structure 里写决策权）。对策里「排名先用于改进」借用 Rexel 的条件，就是「connect two concepts」。

---

## M2. 🔴 重来会怎么做（HRBPS 型的反面）

**\[Short Question · 20 marks · ≤ 250 words] A university's IT department built a new course-registration system. To avoid scope creep, the IT project manager froze the requirements in the first month, based on interviews with three senior administrators, and refused all change requests. Students and faculty were not consulted. The system was delivered on time and on budget, but in acceptance testing advisers found it cannot handle cross-listed courses or waiting lists, and students say the interface is confusing. The registrar refuses to launch it, and rework will cost 35% of the original budget. What would you have done differently?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[4 分] 诊断：和 HRBPS 相反的错误——范围控制变成了拒绝所有变更；需求来源太窄（3 个高层）；按时按预算 ≠ 成功  
> ☐ \[4 分] Planning：需求覆盖所有关键用户（advisers、faculty、学生、registrar）；业务 sponsor 签字的范围说明书和 WBS；用原型 / demo 早发现  
> ☐ \[5 分] ICCP 而不是冻结：变更走 RFC → 影响评估 → CAB（registrar 主持、用户代表）决定这一期 / 下一期；必须的（交叉列课、候补）进本期，锦上添花的进下期  
> ☐ \[3 分] Monitoring：早期迭代给用户测试、UAT 不要放到最后  
> ☐ \[2 分] People：用户参与是采用的前提（OTISLINE 的 People）  
> ☐ \[2 分] 点出 HRBPS 的对照：需要的是有边界的参与，不是两个极端之一
>
> **English**（约 240 词）
>
> This project made the opposite mistake to HRBPS. HRBPS said yes to every request; here the project manager said no to all of them. Both failed because neither had a process for deciding which changes matter. Delivering on time and on budget is not success if the system cannot be used.
>
> **Planning.** I would gather requirements from every key user group (advisers, faculty, students and the registrar's staff), not three senior administrators. Mapping real registration scenarios, such as cross-listed courses and waiting lists, would have exposed these needs in the first month. The registrar, as business owner, would sponsor the project and sign a scope statement and WBS.
>
> **Early feedback.** I would show users prototypes and early releases instead of waiting for acceptance testing, so that missing functions and a confusing interface would surface while changes were still cheap.
>
> **Change control, not a freeze.** Scope control should mean managing changes, not banning them. Each request would become a request for change, assessed for impact on scope, schedule, cost and quality, and a change advisory board chaired by the registrar, with adviser and student representatives, would decide: essential functions such as waiting lists enter this release, nice-to-haves a later one.
>
> **Monitoring.** Progress would be judged on working functions accepted by users, not only time and budget.
>
> The lesson is that user involvement must be bounded, but it cannot be removed; users who were never consulted will not adopt the system.
>
> **中文解析**
>
> 考试很可能出这种「反过来」的版本，测你是不是只背了「锁定范围」。高分点是第一段就说明**两个极端都错**，正确答案是 ICCP：**有边界的参与**。「按时按预算 ≠ 成功」也是一个好句子。

---

## M3. 🔴 IT 治理和决策权（Rexel 型）

**\[Short Question · 20 marks · ≤ 250 words] HarbourCare, a private hospital group, grew by acquiring nine hospitals. Each hospital's medical director chooses its own clinical and IT systems; the group CIO only manages email and the network. Patients transferred between hospitals must repeat tests because records cannot be shared, each hospital buys its own cybersecurity tools, and last year two hospitals suffered ransomware attacks that the group learned about from the press. The board now proposes that the group CIO alone decide all IT purchases. What are the problems in terms of IT governance at this group? What would you change in terms of decision making, and why?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[4 分] 问题 1：决策权完全分散（医疗总监选系统）→ 病历不能共享、重复检查、重复采购  
> ☐ \[4 分] 问题 2：安全没有集团标准和上报机制 → 勒索事件靠媒体才知道；安全是董事会的治理责任（Securing IT）  
> ☐ \[3 分] 问题 3：董事会的方案走向另一个极端（CIO 一人决定所有）→ 忽视临床需求、医生抵触  
> ☐ \[5 分] 改：federated——病历交换标准、患者 ID、安全基线和事件上报、主要采购由集团定；临床工作流和本地配置由医院定；IT steering committee 含医疗总监和临床代表；董事会监督安全  
> ☐ \[2 分] 为什么：要共享和防护的必须统一；临床判断留给负责结果的人  
> ☐ \[2 分] 引用 Rexel（+ Equifax / Hydro 的治理责任）
>
> **English**（约 240 词）
>
> **Governance problems.** Decision rights over IT sit almost entirely with each hospital's medical director, and the group CIO controls only email and the network. As a result, patient records cannot move between hospitals, transferred patients repeat tests, and the group pays for nine sets of systems and security tools. Second, there is no group-wide security standard or incident reporting: the board learned of two ransomware attacks from the press, although security is a board-level responsibility. Third, the proposed fix swings to the opposite extreme. A CIO deciding every purchase alone would ignore clinical needs and lose the support of the doctors whose work the systems shape.
>
> **What I would change.** I would adopt a federated model, as in Rexel. The group should decide what must be shared or protected: standards for exchanging records, a common patient identifier, a security baseline with mandatory incident reporting within hours, and major platform purchases. Hospitals should configure clinical workflows and local practices within those standards. An IT steering committee chaired by the CIO, with medical directors and clinical representatives as members, would set priorities and approve exceptions, and the board would review security risk regularly.
>
> **Why.** Records exchange and cybersecurity create value or risk across the whole group, so they cannot be left to nine separate choices; clinical judgment belongs with those accountable for patient care. Giving hospitals a seat on the committee secures their commitment, and acquisitions can join the standards quickly.
>
> **中文解析**
>
> 和 TasteWorld（第一页样题三）同一个结构：**三个问题（太分散、缺标准 / 风险、新方案太集中）→ federated 的三块（集团定什么、医院定什么、谁在委员会里）→ 为什么**。这题额外连了 Securing IT：「从媒体得知勒索事件」= 没有上报机制，是治理问题。

---

## M4. 🔴 上线出问题（Zimmer / Hershey 型）

**\[Short Question · 20 marks · ≤ 250 words] StyleBox, an online fashion retailer, replaced its warehouse management system one week before its biggest annual sale, after two postponements. The vendor's test reports were all green, and 90% of warehouse staff attended a two-hour training session. On the first sale day, pickers cannot find 15% of items that the system says are in stock, orders are piling up, and supervisors have started printing spreadsheets to find goods. The IT director wants to roll back to the old system tonight. What should the CEO do now, and what should have been done before go-live?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[3 分] 诊断：15% 找不到 = 主数据 / 库位数据问题（像 Hershey 的临时仓库）；按根因分类，不凭感觉  
> ☐ \[5 分] 现在：不在大促当晚回滚（没演练的二次切换、订单在新系统里）；修复 + 受控手工通道（优先订单、有记录、截止时间）；盘点 / 校正库位数据；对客户沟通延误  
> ☐ \[2 分] 什么时候回滚才合理：核心设计错误、修不好、错误扩散，且旧系统还能接  
> ☐ \[6 分] 之前该做：不在旺季前一周上线（Hershey）；go / no-go 看业务证据（端到端演练、库位数据核对、员工实际操作测评）而不是供应商的绿灯和出勤；演练过的回退；分阶段（一个仓区 / 品类先上）  
> ☐ \[2 分] 点出：延期疲劳推动上线；就绪 ≠ 出勤（Zimmer）  
> ☐ \[2 分] 明确结论
>
> **English**（约 245 词）
>
> **Diagnose before acting.** Items that "exist" in the system but cannot be found point to location master data, as at Hershey, where unregistered warehouses made real stock invisible, rather than to the software itself. A war room should classify problems by cause, using transaction data.
>
> **Now: stabilise, do not roll back tonight.** Rolling back in the middle of the sale is an unrehearsed second cutover: today's orders exist only in the new system and would have to be moved and reconciled under peak load. Instead, StyleBox should keep the system running, cycle-count and correct the locations of the missing items, and run a controlled manual channel for delayed orders, with each order logged, owned and later reconciled, rather than ad hoc spreadsheets. Customers should be told honestly about delays. Rollback would be justified only if diagnosis shows a design failure that cannot be fixed within days and the old system can safely take over.
>
> **Before go-live.** First, never switch a warehouse system a week before the biggest sale; Hershey's pre-Halloween launch is the warning. Second, the go/no-go decision relied on the vendor's green test reports and training attendance. Readiness needed business evidence: an end-to-end rehearsal of picking real orders, reconciliation of location data, and checks that staff could actually perform their tasks. Third, a rehearsed fallback and a phased start, for example one zone or product category, would have limited the damage. As at Zimmer Biomet, two postponements created pressure to launch that evidence should have overruled.
>
> **中文解析**
>
> 这题把 **Zimmer（上线后怎么办 + 就绪看能力证据）和 Hershey（旺季、主数据、虚假缺货）** 连在一起。「15% 找不到」是题目埋的线索：一定要指出是**数据**问题，不是软件坏了，这决定了为什么修复比回滚好。

---

## M5. 🔴 外包续约（Cathay / 海军 / lock-in 型）

**\[Short Question · 20 marks · ≤ 250 words] Ten years ago, MetroBank outsourced all IT operations and application maintenance to a single vendor, NexServ. NexServ took over the bank's 120 IT staff, and fees were set 12% below the bank's in-house cost. Since then MetroBank has kept only a small contract-management team. New projects are always given to NexServ without competitive bids, and NexServ's prices for them have risen steadily. The bank no longer knows how its core systems are configured, and a recent outage took 14 hours to resolve while NexServ teams disputed responsibility. The contract expires in 18 months. What problems has this outsourcing arrangement created, and what should MetroBank do at renewal?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[5 分] 问题：没有竞争（先决定后要价，Cathay）→ 价格只锁了起点；内部失去技术能力和知识 → 依赖和 lock-in；管不了（只剩合同管理）；责任不清（停机 14 小时）  
> ☐ \[3 分] 根因：外包时只管交接那一刻（省 12%、接收员工），没管交接之后（价格纪律、能力、退路）  
> ☐ \[5 分] 续约：重建内部的架构 / 供应商管理能力；市场测试或 RFP 再决定；按服务拆开，非核心部分引入竞争（multi-sourcing）；benchmarking 条款  
> ☐ \[4 分] 合同：SLA 和端到端责任（一个服务整合方）、配置文档和知识转移、数据和退出条款、过渡期  
> ☐ \[3 分] 引用 Cathay（+ 海军：留住决策权；Method / Cohere：留退路）
>
> **English**（约 235 词）
>
> **Problems.** First, there is no competitive tension. As at Cathay Pacific, new work goes to the incumbent first and the price comes afterwards, so the 12% saving locked in only the starting point while later prices drifted upward. Second, MetroBank has hollowed out its own capability: with its 120 staff transferred and only contract managers left, it no longer understands how its core systems are configured, which deepens lock-in and makes switching risky. Third, accountability is unclear: during the 14-hour outage, vendor teams argued about responsibility while the bank could not judge who was right. The original deal managed the handover well but not what came after.
>
> **At renewal.** MetroBank should start now. It should rebuild a small in-house team for architecture, security and vendor management, so that it keeps decision rights, as the US Navy case showed. It should market-test the contract rather than renew by default, possibly splitting it: retaining a strategic partner for core banking while opening application development and new projects to competition. The new contract should include benchmarking clauses, service levels with end-to-end accountability, either through a single service integrator or clear ownership of incidents, mandatory documentation of configurations and knowledge transfer to the bank, data ownership, and exit and transition-assistance terms. Even if NexServ wins again, a credible alternative restores price discipline. The lesson is to outsource the work but keep the knowledge, the decisions and the ability to leave.
>
> **中文解析**
>
> 这题把三个外包案例连起来：**Cathay（没有竞争 → 先决定后要价）、海军（交出了决策权和知识）、Direct 模型的推诿（停机时互相推）**，再加上云那一讲的 **lock-in 和 exit strategy**。续约建议的关键是「**可信的替代选项**」：即使最后还是续给 NexServ，竞争本身就能恢复价格纪律。

---

# 第三部分 · 论述题

> 题型 II 占 20%，≤ 300 词。指南的样题（云部署模型的利弊）在 [第一页第 9 节](../final-0-guide/) 写了完整答案。下面两道是我猜的其他可能论述题。

## E1. 🔴 SaaS vs 自建（服务模型 + 外包）

**\[Long Question · 20 marks · ≤ 300 words] Discuss the advantages and disadvantages of adopting software as a service (SaaS) rather than building or hosting an application in-house. When is each approach appropriate?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[3 分] 定义：IaaS / PaaS / SaaS = 交给供应商的层数；SaaS 交出全部，只剩配置和使用；控制权换速度  
> ☐ \[5 分] SaaS 好处：快、前期投入少（capex → opex）、供应商负责升级 / 安全 / 可用性、不需要 IT 团队（CO7）、最佳实践  
> ☐ \[5 分] SaaS 坏处：只能配置不能改（Rexel 国家）、差异化难、数据和安全靠合同、lock-in、关键能力放在别人平台上（Method）、订阅长期成本（37signals）  
> ☐ \[4 分] 什么时候用哪个：通用 / 非差异化 → SaaS；差异化、核心、需求稳定且有能力 → 自建或 PaaS；可以混合（Method 的中间层）  
> ☐ \[3 分] 条件：数据归属、API、退出条款；用案例举例
>
> **English**（约 295 词）
>
> Cloud service models differ in how many layers a firm hands to a provider. With SaaS, the vendor runs the whole application and the customer only configures and uses it; moving up from IaaS to SaaS trades control for speed.
>
> **Advantages of SaaS.** It is fast to deploy and needs little up-front investment, turning capital spending into subscriptions. The vendor handles upgrades, security and availability, so a firm without IT staff can still run good software: this is why CO7, with no IT team, was best served by extending its payroll SaaS.
>
> **Disadvantages.** A SaaS product can be configured but not rewritten, so processes must adapt to it, which is the concern of Rexel's country managers. Firms using the same package find it hard to differentiate. Data location and security depend on contracts, and proprietary features create lock-in. If a strategic capability sits on the vendor's platform, the firm loses control of it: Method could not speed up customer integration because it sat in VONZU's queue, and its investment benefited competitors on the same platform. Subscriptions also accumulate; for large, stable workloads, owning can be cheaper, as 37signals argued.
>
> **When each fits.** SaaS suits generic, non-differentiating functions such as email, HR, payroll or recruitment, especially when in-house capability is limited. Building or hosting in-house, or building on PaaS, suits applications that are a source of competitive advantage, change often, face strict regulation, or run at a stable scale the firm can operate efficiently. Many firms combine the two, as Method did by building its own integration layer on top of a SaaS engine.
>
> **Conclusion.** The decision turns on two questions: is this application a source of advantage, and can we run it ourselves? Whatever the choice, firms should secure data ownership, API access and exit terms.
>
> **中文解析**
>
> 论述题也要「apply」：每个好处 / 坏处配一个课上案例（CO7、Rexel、Method、37signals）。最后的两个判断问题是 W2 Slide 19 的结论，用来收尾。

---

## E2. 🔴 ERP 为什么失败

**\[Long Question · 20 marks · ≤ 300 words] ERP implementations have failed in similar ways for thirty years. Why do they fail, and what should managers do to improve the odds of success? Use examples from the course.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[3 分] 是管理失败不是软件失败：同样的软件 Levi's 成功；ERP 改的是全公司的流程和权力  
> ☐ \[6 分] 原因 + 例子：交给顾问和供应商（BCC、Slide 24）；过度定制（BCC）；big bang + 旺季 + 压缩工期 + 没测（Hershey、Revlon）；主数据（Hershey）；沉默文化 / 坏消息上不来（BCC）；变革管理不受重视（只有 30%）；就绪只看技术（Zimmer）  
> ☐ \[6 分] 经理该做：四个决策——自己定需求和选型；配置由业务定；只为差异化流程定制、clean core；内部主导、混合团队；分阶段、避开旺季；go / no-go 和回退；ICCP 控制范围  
> ☐ \[3 分] 变革管理和 People（OTISLINE 四维）  
> ☐ \[2 分] 结论句
>
> **English**（约 295 词）
>
> ERP failures are management failures, not software failures: the same SAP that troubled Hershey served Levi's well. ERP replaces each department's own way of working with one shared process and database, so it changes power, roles and habits across the firm, and a single data error can stop the whole order-to-cash chain.
>
> **Why they fail.** First, firms hand decisions to vendors and consultants, whose incentives favour bigger projects; Birmingham City Council relied on Oracle and consultants and never built internal expertise, and its costs rose from $48 million to $114 million. Second, heavy customisation recreates old processes and makes every upgrade expensive. Third, rollout choices: Hershey compressed four years into two and a half, launched before Halloween and switched modules at once, some untested, and Revlon's plant go-live cost $64 million in delayed shipments. Fourth, poor master data: Hershey's unrecorded warehouses made real stock invisible. Fifth, bad news travels slowly, as in Birmingham's culture of silence, and only about 30% of projects take change management seriously, so readiness is judged on technical completion rather than on whether people can work, as at Zimmer Biomet.
>
> **What managers should do.** They should own the four ERP decisions. Define needs and choose the vendor themselves. Set configuration parameters such as revenue recognition on business grounds. Customise only processes that create competitive advantage and otherwise change the process to fit the software, keeping a clean core as Levi's did with more than 80% of processes standardised. Lead execution internally with mixed business-IT teams and consultants used only for missing skills. Phase the rollout by market or module, avoid peak seasons, reconcile data, and use go/no-go gates, change control and honest reporting.
>
> **Conclusion.** ERP succeeds when managers treat it as business transformation they lead, not a software installation they buy.
>
> **中文解析**
>
> 结构：**一句话论点（管理失败）→ 原因（每个带例子和数字）→ 对策（按四个 ERP 决策）→ 结论**。300 词里要塞进 4–5 个案例，所以每个案例只用半句话，例如「Birmingham: $48M → $114M」。

---

## 其他可能的论述题：提纲

**🔴 Discuss the pros and cons of IaaS, PaaS and SaaS.**

> - 定义：交给供应商的层数（基础设施 → 平台 → 应用）；**trades control for speed**。
> - IaaS：控制最多（OS 以上自己管），灵活；但要自己运维（EC2、S3）。
> - PaaS：专注写代码，平台由供应商管；但受平台限制、有锁定（Azure）。
> - SaaS：最快、最省人；但只能配置、难差异化、深度锁定（Salesforce、Rexel 的 SmartRecruiters）。
> - 判断：差异化来源吗？有能力自己管吗？通用 → SaaS；核心 → PaaS / IaaS / 自建。

**🔴 What are the benefits and risks of IT outsourcing? Compare the multi-sourcing models.**

> - 好处：成本（规模经济，Cathay 低 10–15%）、专业能力、专注核心、灵活。
> - 风险：失去控制和知识（海军）、lock-in、隐藏成本、供应商员工流失（Martinair）、没有竞争后价格上升（Cathay）、责任不清。
> - 模型：Mediated（一个总包，省心但被总包绑定）/ Direct（自己管多家，控制多但协调成本全在自己）/ Direct-overlapping（重叠竞争，压价但重复投入）。
> - 原则：**留住决策权、放手做法、写好退路**。

**🔴 Centralised versus decentralised IT governance: discuss.**

> - 定义：谁有权做哪些 IT 决定、谁对结果负责。
> - 集中：一致、可比、规模、安全标准；但离业务远、一刀切、阻力大。
> - 分权：贴近市场、反应快、本地负责；但重复投资、数据孤岛、不可比、安全参差（Rexel 的 8 个 ATS + Excel）。
> - Federated：要比较、共享、整合的集中（平台、数据定义、安全）；要贴近市场的下放（配置）；委员会里有业务单位代表；用条件换同意。

**🔴 Why are IT projects prone to scope creep, and how can it be controlled? Discuss the pros and cons of an integrative change control process.**

> - 原因：软件看不见（看到 demo 才知道要什么）、改代码看起来便宜、环境在变、利益相关方多、gold plating、**没有变更控制**（HRBPS）。
> - 控制：范围说明书（含不做什么）+ WBS + 签字；ICCP（RFC → Screener → CAB → Owner）；好主意放下一期。
> - ICCP 好处：控制蔓延、决策透明有记录、整体看影响、用户仍有渠道、「说不」交给有权的人。
> - 坏处：官僚和慢、占时间、可能扼杀好想法、和敏捷有张力 → **按影响分级授权**。

**🔴 What is a disruptive technology, and how should incumbents respond?**

> - 定义和三个问题（主流维度更差？另一维度更好、有新市场？进步快于主流需求？）。
> - 在位者为什么失败：不是技术跟不上，而是**听最好的客户的话**、资源流向高利润的老业务（硬盘 8 → 5.25 英寸）。
> - 应对：内部变革（Micropolis，很难）/ 独立子公司（IBM PC、Disney+、GM Cruise）/ 收购（Siri、YouTube）。
> - 关键：给新业务不同的考核标准和客户；接受自相残杀。

**🔴 How should a company prioritise its security investment? / Should companies pay ransoms?**

> - 成熟度阶梯：先基础（补丁、MFA、测试过的备份、资产清单）→ 访问路径（Zero Trust、最小权限）→ 检测响应 → 持续测试。
> - 用 ALE = SLE × ARO、ROSI 比较；写明假设、用区间。
> - 四个行动领域：Prevention、Detection、Remediation、Assessment。
> - 赎金：一般不付（不保证、会被再打、资助犯罪、付了也要重建）；能不能不付取决于**事先准备**（Hydro）；无备份、涉及生命安全时答案可能变。

**🔴 Many firms have adopted generative AI but see little business impact. Why, and what should they do?**

> - 采用 ≠ 影响；任务快了，流程没变（intelligent islands，BMW）。
> - 价值三层：任务 → 流程 → 商业模式（McKinsey 的收费和金字塔）。
> - 先删、再优化、最后自动化；灯塔价值流 + 阶段关口；按周期、成本、质量衡量。
> - 人和治理：角色变化、agent 出错谁负责、学徒制。

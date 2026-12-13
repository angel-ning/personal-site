# 课程笔记工作流（给 Claude 的说明书）

> 每次做课程笔记前先读这份文件。它总结了 ISOM 5180 第 1–2 周笔记的做法，目标是：**新的 session 不需要重新解释，就能做出同样质量的笔记。**
> 这份文件优先于 `slides-to-study-notes` skill 里「把 .md 写在 PDF 旁边」的默认做法：笔记的正本是网站里的 **MDX**，`README.md` 只是从它导出的阅读版，本地不再生成 PDF。

---

## 1. 产出物（一次做齐）

| 产出 | 位置 | 怎么来 |
|---|---|---|
| **笔记正本** | `content/<学期>/<课程>/lectures/week-NN/index.mdx` + `images/` | 手写 MDX |
| GitHub 阅读版 | 同目录 `README.md` | `npm run mdx-to-md -- <笔记目录>` |
| 网站下载包 | `public/content/…/*.zip` | 构建时自动生成，不用管 |

> 本地课件文件夹里不再生成 `.md`/`.pdf` 副本——这一步已省略，正本只有网站里的 MDX 和它旁边的 `README.md`。

**不要**再写 `index.md` 或独立 `index.html`：`.md` 不能用组件；HTML 笔记在 Vercel 上会 404（ISOM 5260 第 2 周就是这样被转成 MDX 的）。

frontmatter：

```yaml
---
title:
  en: "Week 2 · Network Layer & IPv4 Addressing"
  zh: "第 2 周 · 网络层与 IPv4 地址"
summary:
  en: "…"
  zh: "…"
week: 2
date: 2026-09-22
tags: [IPv4, NAT, DHCP]
---
```

## 2. 读材料

1. **课件**：`.pptx` 先转 PDF（Keynote：先 `open -a Keynote`，再用 osascript `export … as PDF`；复制到 scratchpad 再转，不要动原文件）。然后用 `slides-to-study-notes` skill 的 `slide_kit.py extract` 出图和文字。**所有被标记为「内容在图里」的页都要看图**，拼成 contact sheet 一次看 6 页最快。
2. **老师的手写补充 (Supplementary)**：通常是老师课上现场画的拓扑、表格、例题，**是最重要的考点信号**。
   - 文件可能是**空白版**（只有空表）。先问用户有没有「Completed」版或课堂笔记照片。
   - 在对应课件内容旁边插入板书（`<Figure board …>`），下面用 `<Callout type="board">` 写解答。
   - 标注来源：用户照片 / Completed 版里的答案标 **「课堂答案」**；自己推的标 **「我的解答」**。两者不能混。
3. **用户说的重点优先于一切**。用户没说时，按篇幅、板书、课件自带练习推断优先级，并在开头说明依据。

## 3. 笔记结构

沿用 ISOM 5180 第 1、2 周的结构（`content/2026-fall-1/isom-5180/lectures/week-01/index.mdx` 是范本，动笔前先读一遍）：

1. `# 标题` + **主题** 一行 + 优先级图例（🔴 必考核心 · 🟡 需要理解 · 🟢 了解即可）+ 优先级依据
2. `## 0. 核心地图`：一条箭头链把本周所有主题串起来 + 一句话抓住本周
3. `## N. 🔴 主题（English）`：优先级写在标题里，这样目录就是复习清单
   - 课件截图放在小节标题下面，用 `<Figure>`
   - **中英对照表**（课件原文 | 中文 / 小白解释 | 例子）
   - 考点、踩坑、口诀、小白类比用 Callout
   - 课件没讲的背景知识用 `<Callout type="extra">`，优先级按 🟢
4. `## 🔴 综合缩写速查表`
5. `## 模拟自测题`：每题一个 `<QA>`，点开看答案，按笔记顺序

写作要点：
- 中文讲解，专有名词保留英文；用户本科是 CS，商科/管理术语要从底层逻辑讲，技术术语可以简略
- **用户纠正或补充的理解要写进笔记**；用户理解有偏差时，温和指出并写出正确版本（例：「找不到 PC3 MAC 的是 PC1，不是路由器」）
- 课上**还没讲**的部分可以预习，但必须用 `<Callout type="todo">` 标明，讲完后再对照改
- 板书题优先做成「给拓扑 → 填表 / 写 IP(S, D)、MAC(S, D)」的完整解答，这是这门课的主要考法

## 4. MDX 组件（`src/components/mdx/`）

| 组件 | 用途 |
|---|---|
| `<Callout type="exam\|tip\|warn\|board\|extra\|memo\|note\|todo\|biz" title="…">` | 内容前后各空一行 |
| `<Figure src="images/x.png" caption="…" source="Slide 3" />` | 加 `board` = 老师手写板书 |
| `<QA q="问题">答案</QA>` | 自测题 |
| `<Mk t="e\|a\|v\|c">…</Mk>` | 读题标注：实体 / 属性 / 动词 / 基数 |
| `<LayerStack />` | OSI 七层对照 |
| `<SwitchLab />` | 交换机 MAC 表 learn / flood / forward / filter |
| `<FcsDemo />` | FCS 差错检测 |
| `<CollisionMap />` | Hub 冲突 vs 交换机防冲突示意图 |
| `<IpAnalyzer />` | IPv4 地址分析（class、network / broadcast、主机范围） |
| `<MCQ q="…" a="…" b="…" c="…" d="…" answer="B">解析</MCQ>` | 可点选的选择题（MC 考试的课一律用它做自测题）。选项最多到 `f`；`answer="CE"` 这样写多个字母就变成 Choose two / three：勾够数量再「提交」 |
| `<LayerQuiz />` | DBMS 分层「这属于哪一层」练习（数据在 `data/dbms-layers.json`） |
| `<RelAlgebraLab />` | σ / Π / ⋈ 在课件的 Artist / Album 表上组合 |
| `<BufferPoolLab />` | Buffer pool：hit / miss、dirty、LRU 替换、写回 |
| `<EerConstraintLab />` | EER 两个约束问题 → 自动画图 + discriminator 取值 |
| `<HierarchyExplorer />` | 超类 / 子类层级的属性继承 |
| `<TcpHandshakeLab />` | TCP 三次握手 + 数据段的 SEQ / ACK（自填 ISN、数据长度） |
| `<WindowLab />` | 滑动窗口 + 期望型 ACK + 超时重传（点选丢失的段） |
| `<SubnetLab />` | 子网划分：借位 → 掩码 / 子网表 / 某地址属于哪个子网（AND 逐位） |
| `<SubnetPlanner />` | 按「需要几个子网 + 每个多少主机」算借几位、列出可行方案 |
| `<PortLab />` | 端口号分类 + 多窗口访问服务器的 IP / MAC / Port (S, D) 与多路复用 |
| `<SqlPipelineLab />` | SELECT 逻辑执行顺序：FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY 逐步看中间表（含报错示例） |
| `<JoinLab />` | INNER / LEFT / RIGHT / FULL join 与 self-join，补 NULL 的行高亮 |
| `<GrantLab />` | GRANT / REVOKE 权限矩阵：角色、WITH GRANT OPTION、连锁撤销 |
| `<NormalizeWalkthrough />` | 规范化逐步演示（含 Lab 5-02 Project Equipment）：原始表 → 1NF → 2NF → 3NF，样本数据 + 高亮重复存储的格子 |
| `<FdFinderLab />` | 找 FD：选决定因素看样本数据里有没有反例 + 「第三层扫描」（每个非键列当决定因素，区分真 FD 和样本巧合） |
| `<IrPhaseQuiz set="nist\|picerl" />` | 「这一步属于 IR 哪个阶段」点选练习：`nist` = NIST 四阶段（ISOM 5280），`picerl` = 六阶段 + 勒索软件时间线（ISOM 5070 第 6 周） |
| `<BiaTimeLab variant="wrt\|mtpd" />` | BIA 时间线：`wrt` = MTD / RTO / WRT / RPO（ISOM 5280），`mtpd` = MTPD / RTO / RPO + 最低持续安排（ISOM 5070 第 6 周 p.33） |
| `<SqlExercise id="b03" />` · `<SqlTables set="pine\|lab6" />` · `<SqlScript set="…" />` · `<SqlProgress />` | ISOM 5260 SQL 练习册（`labs/sql-practice`）：题目 + 答案 SQL + Oracle 预期结果 / ORA 报错，在 SQL Developer 里对照。题目和预期结果在 `data/sql-practice.json`，由老师的 `oracle demo.sql` 和 `lab6_init.sql` 生成；不在浏览器里执行 SQL（SQLite / PostgreSQL 的规则和 Oracle 不同） |
| `<Result>` Markdown 表格 / 文字 `</Result>` | 折叠的「看结果」，紧跟在一段示例 SQL 后面：先自己在 SQL Developer 里跑，再点开对照（ISOM 5260 SQL 学习版） |
| `<CommandSortQuiz />` | 「这条语句属于 DDL / DML / DCL / TCL 哪一类」点选练习（题目在 `sql-commands.mjs`） |
| `<WriteQA id="…" kind="SA\|LA" marks="10" limit="…" q="…">` + `<Pt m="2">得分点</Pt>` | 考试形式的简答 / 长题：作答框（内容存在本机 localStorage，按 `id` 区分，id 要全站唯一）+ 实时词数，点开后显示得分点清单（勾选自动算自评分）和参考答案（English + 中文解析）。打印 / 导出 PDF 时作答框隐藏、答案展开（ISOM 5280 练习题页） |
| `<CalcDrill start="all\|ale\|cba\|bia\|risk" />` | 期末计算题随机练习（ISOM 5280）：SLE / ALE、CBA、MTD / RPO 达标判断、Lesson 5 定量风险四步，自己填答案检查 + 看步骤（逻辑在 `calc-drill-logic.mjs`，复用 `bia-logic` / `risk-logic`） |
| `<SeverityLadder />` | 事件分级 Level 1–4：按五个维度点选特征，取最严重一维定级，显示谁来领导、必须做什么 |
| `<PriorityScoreLab />` | 投资优先级打分（ISOM 5070 第 7 周 p.7 / p.20 两个公式）：给 p.21 的举措打分排序，再叠加「基础控制先投」和「前提不满足就先试点 / go slow」两道关（逻辑在 `invest-logic.mjs`） |
| `<BudgetMixLab />` | 安全预算配比 vs p.19 百分比区间：p.29 案例 US$1.2M、区间中点、工具堆砌反例三个预设，拖动占比、切换「恢复能力不可靠」，展开 p.30–35 的举措明细 |
| `<Ipv6Lab />` | IPv6 地址：完整 / 去前导 0 / `::` 压缩（含非法写法提示）、地址类型、GUA 三部分、solicited-node（逻辑在 `ipv6-logic.mjs`） |
| `<Eui64Lab />` | EUI-64 三步：MAC 拆开 → 插 FFFE → 翻转 U/L 位 → link-local / SLAAC 地址 |
| `<RaOptionLab />` | RA 三个选项（SLAAC only / SLAAC + stateless DHCPv6 / stateful DHCPv6）：消息顺序 + 每项信息从哪来（`ra-logic.mjs`） |
| `<Ipv6SubnetLab />` | IPv6 子网划分：/48 → /52…/80 列子网、nibble boundary、查地址属于哪个子网 |
| `<BaselineLab />` | 一周流量折线图：静态阈值 vs AI 基线（季节性、凌晨异常、业务变化后自动重建基线、trickle 外传），统计误报 / 抓到没有（`baseline-logic.mjs`） |
| `<TrendSortQuiz set="ml\|arch\|ztna\|iot" />` | ISOM 5180 第 6 周点选练习：ML 三种学习方式 / SDN 平面 + NFV 组件 / ZTNA 原则 / IoT 攻击面三层（题目在 `data/ai-trend-quiz.json`） |
| `<TxnSortQuiz set="acid\|redo-undo\|recovery" />` | ISOM 5260 第 6 周点选练习：ACID 哪一条 / REDO、UNDO 还是不用处理 / 四种 recovery（题目在 `data/txn-quiz.json`；和 TrendSortQuiz 共用 `sort-quiz.tsx` 的 `SortQuizView`，新的分类练习直接加 JSON + 一个三行的包装组件） |
| `<WalLab />` | WAL 正常运行：自己决定 flush 日志 / flush 数据页 / 回复用户 / 崩溃，违反 WAL 两条规则会被拦下，崩溃后自动跑恢复；含 p.16、p.17 演示（`recovery-logic.mjs`） |
| `<RecoveryLab presets="redo\|undo,recrash,abort\|ckpt" />` | 崩溃恢复逐步演示：分析 → REDO（比 pageLSN）→ UNDO（CLR、NextLSN、TXN-END），可改「崩溃时磁盘页面写到哪」，每步可先自己判断（`recovery-logic.mjs`） |
| `<AddressingLab start="a2\|q1\|q2\|chain\|mock" />` | ISOM 5180 期末：给一个网络 + 拓扑图 → 数网络（LAN + 路由器之间的线）、min / max 借位、子网表、编址表（路由器 LAN 接口 = 第一个可用地址 = 主机网关）、每台路由器的路由表、选两台主机看每一跳的 IP / MAC 和 ARP 谁。拓扑和画图坐标在 `addressing-logic.mjs` 的 `TOPOLOGIES`，加新图就加一项 |
| `<AddressingQuiz start="…" />` | 同一批拓扑的考试模式：空白表自己加行（Device · Interface · IP · Mask · Gateway），不提示哪些接口要地址；`checkFreeRows` 自己判断每个地址属于哪个网络，再列出错格和漏掉的接口。内容存在本机 localStorage（`addrquiz:<id>`） |
| `<SeqAckLab preset={0} hide />` | 给两边 ISN + window size 画 SEQ / ACK 时序图：三次握手 → 一窗一窗发段 → 期望型 ACK，可选按段 / 按字节编号、丢一段（超时重传）；`hide` 先隐藏数字。轮次逻辑复用 `tcp-logic.mjs` 的 `simulateWindow`（`seqack-logic.mjs`） |
| `<BinaryLab />` | 开卷用二进制助手：一个 octet 十进制 ↔ 二进制 ↔ 十六进制（位权高亮、是不是合法掩码值、当第一段时是哪个 Class），以及地址 AND 掩码逐段计算子网和广播（`binary-logic.mjs`） |
| `<MaskSizeLab mode="need\|split" />` | Determining Subnet Mask Size：① 需求（子网数、地址数）→ min / max 借位与可行掩码；② 地址 + 掩码 → Network \| Subnet \| Host 彩色 32 位（Slide 25）、子网号、子网 / 广播 / 范围；下面的前缀表按当前输入高亮（`mask-logic.mjs`） |
| `<StatefulLab />` | 同一批包分别交给 stateless 包过滤（固定规则）和 stateful 防火墙（规则 + state table）：任意顺序发包，看伪造「回包」和连接关闭后的迟到包两者判断的差别（`stateful-logic.mjs`，ISOM 5280 L3） |
| `<VpnModeLab />` | VPN transport / tunnel 模式 + proxy 对照：包的结构（哪层加密）、站在咖啡店 Wi-Fi / 内网 / 目的服务器看能读到什么、目的地看到的发送者是谁（`vpn-logic.mjs`） |
| `<L3SortQuiz set="fw\|where\|outcome\|method\|relay\|tool\|zt\|why" />` | ISOM 5280 L3 点选练习：防火墙类型 / network 还是 host / TP·FP·FN·TN·Noise / 检测方法 / proxy·tunnel·transport / EDR·SIEM·XDR·SOAR·SOC·蜜罐 / Zero Trust 原则 / 这个问题要靠哪个工具解决（题目在 `data/l3-quiz.json`，共用 `SortQuizView`） |
| `<L4SortQuiz set="why\|key\|goal\|biz" />` | ISOM 5280 L4 点选练习：问题 → 密码工具 / 用谁的哪把钥匙 / CIA + Nonrepudiation 哪个目标 / 业务场景靠哪种技术（`data/l4-quiz.json`） |
| `<CipherLab />` | Vigenère（逐字母右移）与 Caesar block 换位（竖填横读）：可自己输入明文和密钥，默认是课件 p.6、p.7 的例子（`cipher-logic.mjs`） |
| `<KeyCountLab />` | n 个人两两通信：对称 n(n−1)/2 vs 非对称 2n 把钥匙（`cipher-logic.mjs`） |
| `<KeyStrengthLab />` | 密钥长度 → 暴力破解最多猜 2^k 次、最长 / 平均时间（按课件 p.36 Table 10-5 的同一 CPU 假设，`cipher-logic.mjs`） |
| `<HashLab />` | SHA-256 雪崩效应：两条消息的哈希逐字符高亮差异、统计不同的位数（纯 JS SHA-256，`hash-logic.mjs`） |
| `<ChainLab />` | 三个 block 的哈希链：改任何一块的交易，看从哪块开始失效；可「重新计算整条链」（`hash-logic.mjs`） |
| `<TlsLab />` | HTTPS 握手六步：每步用了哪种密码工具、解决什么、窃听者看到什么（`tls-logic.mjs`） |
| `<L5SortQuiz set="treat\|step\|asset\|view\|limit\|nist" />` | ISOM 5280 L5 点选练习：四种 risk treatment / 风险管理六步 / 六类信息资产 / AI 风险三视角 / AI 局限 / NIST CSF 2.0 功能（`data/l5-quiz.json`） |
| `<AssetValueLab />` | 资产加权打分（课件 p.33）：改权重和 1–5 分，看总分、Importance 等级和排名（`risk-logic.mjs`） |
| `<HeatMapLab />` | 课件 p.37 的 5×5 热力图：点格子看 Impact × Likelihood，移动风险胃口这条线看哪些要 Treat（`risk-logic.mjs`） |
| `<L6SortQuiz set="plan\|metric\|test\|lead" />` | ISOM 5280 L6 点选练习：BIA / IR / DR / BC / 危机管理 / 哪个 BIA 指标 / 哪种测试方法 / 谁领导哪个团队（`data/l6-quiz.json`） |
| `<CostBalanceLab />` | 课件 p.14 Cost balance point：输入每小时损失、ARO、MTD，比较五种恢复方案的年度总成本（恢复成本 + 预期中断成本），选满足 MTD 的最低者（`cost-balance-logic.mjs`，方案数字是示意） |
| `<PyObjectLab />` | ISOM 5160 第 1 周：对一个 str 调用方法，显示 Python REPL 会输出什么、返回类型、s 本身不变；含「忘了括号」的坑（`py-object-logic.mjs`） |
| `<TriageLab />` | Text in → Label out：同一批网安文本交给固定规则 / pretrained / finetuned（示意权重），看 TP / FP / FN / TN，拖阈值看「人工复核」区，可自己输入文字（`triage-logic.mjs`） |
| `<OverfitLab />` | 过拟合：10 个带噪声的点拟合 0–9 次多项式，曲线 + 训练 / 测试误差柱状图（`overfit-logic.mjs`） |
| `<PyIntroSortQuiz set="ai\|task\|oop\|dev" />` | ISOM 5160 第 1 周点选练习：AI / ML / DL / Transformer 哪一圈 / 学习任务类型 / property·method·内置函数 / 开发部署八步（`data/py-intro-quiz.json`，共用 `SortQuizView`） |
| `<AiFlowLab />` | ISOM 6200 第 1 讲：AI flow 五站（User → Prompt → Process → Output → User）点一站看审计问题 + 开场案例 L1-A1–A4 在这一站说了什么、缺什么、该要什么记录（`ai-flow-logic.mjs`） |
| `<LoopLab />` | HITL / HOTL / HOOTL：按六个条件点选（输出性质、后果、可纠正、测试覆盖、授权、介入人手），最严格的一项决定模式，列出成立条件和上线前要解决的事；预设是 Slide 21 三个任务（`loop-logic.mjs`） |
| `<PilotEvidenceLab />` | 试点准确率能说明什么：L1-A3 的 38/40 按类别拆开、勾掉类别看合计、Wilson 95% 区间、没测过的用途，以及自己输入测试数 / 正确数（`pilot-logic.mjs`） |
| `<GovSortQuiz set="flow\|loop\|response\|role\|learn\|harm" />` | ISOM 6200 第 1 讲点选练习：AI flow 哪一站 / HITL·HOTL·HOOTL / 四种风险应对 / 谁负责 / 三种学习方式 / safeguard 在伤害路径哪一环（`data/gov-quiz.json`，共用 `SortQuizView`） |
| `<TrainingEvidenceLab />` · `<ServiceGateLab />` · `<MemoryGovernanceLab />` | ISOM 6200 嘉宾演讲（`talks/` 栏目）：勾选 AI 读了哪些供应商文件看结论是否超出证据（含只会照抄例题）/ prompt·Skill vs 确定性服务检查 / 跟踪一条被投毒的记忆经过来源、写入审批、复用前验证（`grc-talk-logic.mjs`）。`<GovSortQuiz>` 另有 `evidence`（Design / Implementation / Operation）和 `talk` 两组 |
| `<AlderGateLab />` · `<GroupScoreLab />` · `<RestartCheckLab />` | ISOM 6200 第 4 讲 Alder 案例：选调用者 / 动作 / 控制设计（工具端 gate · 只靠 prompt · 事故扩权）/ 有无 Finance 批准和注入的 note，看 gate 结果、要留的记录、应响的告警和致命三要素 · 分组分数 + Wilson 区间 + 已记录的检查 → full / limited pilot / hold · 事故时间线 + 重启检查清单（含 Quiz Q5 的四个陷阱）（`alder-logic.mjs`）。`<Lec4SortQuiz set="obs\|test\|fix\|release\|threat\|attack\|ir" />` 是本讲七组点选练习（`data/lec4-quiz.json`） |
| `<SampleDesignLab />` · `<SampleCheckLab />` · `<RouteOutcomeLab />` · `<ClaimEvidenceLab preset="ico\|translation" />` | ISOM 6200 第 5 讲 Harbourleaf 案例（`audit-logic.mjs`）：1,000 条事件按 random / stratified / judgmental 抽样，看各层覆盖、权重、直接合计 vs 加权 vs 真实错误率（各层错误率是假设）· Slide 18 的两个「先约定标准」例子（97/100 met、19/20 not met）· 路由的 TP / FP / TN / FN（先自己判断，全部答完才显示统计）· 勾选证据看支持到 Design / Implementation / Operation 哪一层、访问授权、ISO 42001 结果类别。`<Lec5SortQuiz set="claim\|sample\|outcome\|iso\|edpb\|inv" />` 是本讲六组点选练习（`data/lec5-quiz.json`） |
| `<ExportReconcileLab />` · `<DataProfileLab />` · `<GroupBreakdownLab />` · `<FindingBuilderLab />` · `<ActionClosureLab />` | ISOM 6200 第 6 讲 Alderbrook 案例（`evidence-logic.mjs`）：最初导出逐项对账（行数相等 vs 990 个 ID、10 缺 10 重复、retry 规则），滑块假设缺失 / 重复行属于哪个期间看合规率偏多少 · Slide 12 审计副本可编辑，四项检查（Accuracy / Uniqueness / Completeness / Validity）+ 行数陷阱 · 改后 400 条按合计 / 语言 / 半段 / 语言×半段拆开 95% · 报告七栏每栏选一句看是否越过证据 · ticket = Done 时勾选部署 / 重测 / 后续运行证据和失败、重大变更、自我复核，看 Close / Keep open / Reassess。`<Lec6SortQuiz set="rrs\|prov\|dq\|role\|close\|maturity\|cam\|bias" />` 是本讲八组点选练习（`data/lec6-quiz.json`） |
| `<RipNetworkLab />` | ISOM 5190 第 2 周：给每台路由器勾选 / 输入 RIP `network` 命令（非 classful 会被改写），看哪些接口发·听·通告、各路由器收敛后的 `show ip route`（含等价路径上限）和「谁缺哪个网段、为什么」；预设是 Slide 5、9 和板书 p.1–2（`rip-logic.mjs`） |
| `<AdLab />` | 同一目的地多个路由来源：最长前缀 → AD（Slide 14 默认值）→ metric，可改来源、metric、浮动静态路由 AD、断链路（`rip-logic.mjs`）。`<RoutingSortQuiz set="ripver\|ad" />` 是本周两组点选练习 |
| `<EigrpDualLab />` | ISOM 5190 第 3 周：每个邻居的链路 cost + RD → 总距离、FD、successor（最多 4 条）、feasible successor（RD < FD）；断开链路看 FS 直接升级还是 Active 发 Query；预设是板书 p.2、Slide 13、Slide 12（`eigrp-logic.mjs`）。`<RoutingSortQuiz set="eigrptable\|eigrp" />` 是本周两组点选练习 |
| `<PrefixMatchLab set="lab\|exercise" />` | ISOM 5190 Lab 2：最长前缀匹配逐位比较（前缀内的位上色、第一个不同的位标红），可改目的 IP 和路由；`exercise` 带 p.22 六个地址的点选练习（`prefix-logic.mjs`） |
| `<AclLab presets="board3a,board3b" />` | ISOM 5190 第 4 周：直接输入 `access-list` 命令（standard / extended，含 host、any、eq / gt / lt / range、端口关键字），选 ACL 挂在哪台路由器哪个接口的 in / out，点一个包看路由器的 4 步（拆帧 → 入站 ACL → 查路由表 → 出站 ACL）和逐行比对、first match、implicit deny；预设是板书 p.1、p.3、p.6 和 Slides 13、38–40、52–53（`acl-logic.mjs`） |
| `<WildcardLab start="match\|mask\|range" />` | 通配符掩码：地址 + 通配符 + 包的地址逐位比较（要比的位、第一个不同的位）/ 子网 → 通配符（255.255.255.255 − 掩码）/ 一段范围 → 通配符（是否对齐）（`acl-logic.mjs`）。`<RoutingSortQuiz set="aclnum\|acl" />` 是本周两组点选练习 |
| `<VlanLab preset="flat\|board\|v3" />` | ISOM 5190 第 5 周：一台交换机 E0–E3 分 VLAN + 路由器接 E4 / E5，发单播 / 广播，看每个 VLAN 一张 MAC 表、ARP 和广播只在本 VLAN 泛洪、跨 VLAN 两段 MAC (S, D) / IP (S, D)、没有网关的 VLAN 出不去（`vlan-logic.mjs`） |
| `<TrunkLab />` | 两台交换机、PC1–PC8 分 VLAN：每个 VLAN 一根线 / 802.1Q / ISL，看每一段线上的帧（标签在哪里加、在哪里去掉）和需要几根线（`vlan-logic.mjs`）。`<RoutingSortQuiz set="vlan" />` 是本周点选练习 |
| `<NatLab preset="board\|s18\|s20\|s15\|s22" />` | ISOM 5190 第 6 周：Static / Dynamic / PAT 三种模式，内部主机发包（翻译前后 IP / Port (S, D)，改掉的字段高亮）、对方回包、外面主动连某个公网地址:端口，看 NAT 表、地址池用完丢包、PAT 保留源端口 / 找第一个可用端口 / 换下一个 IP（可设「每个 IP 只给 2 个端口」示意）、动态条目超时（`nat-logic.mjs`）。`<RoutingSortQuiz set="natterm\|nattype" />` 是本周两组点选练习；`<PortLab board="板书 p.2" slide="Slide 8" />` 可改板书 / 课件页码标签 |
| `<StaticPingLab />` · `<EigrpMetricLab />` · `<InterVlanLab />` | ISOM 5190 实验页（`labs/lab-NN`，`lab-net-logic.mjs`）：Lab 1 给 R1 / R2 选静态或默认路由、开关接口、改网关和防火墙，看 show ip interface brief、show ip route 和 ping 的去程 / 回程（含 TTL）；Lab 3 三角形上改链路带宽、断链路，按 256 × (10⁷/最小带宽 + 延迟/10) 算 FD / RD、successor、feasible successor（Packet Tracer 默认延迟）；Lab 5 legacy vs router-on-a-stick，勾选常见配错，看每一段的 VLAN 标签、MAC、IP 和断在哪里。Lab 4 用 `<AclLab presets="lab4std,lab4ext101,lab4ext102" />`，Lab 6 用 `<NatLab presets="lab6s,lab6d,lab6p,lab6pp" />`（`NatLab` 不写 `presets` 时不显示 lab 预设）；`<RoutingSortQuiz set="climode\|ifstatus\|labverify" />` 是实验页的点选练习 |
| `<VlsmLab />` · `<SummaryLab />` | ISOM 5190 第 7 周（`vlsm-logic.mjs`）：VLSM 分配，可增删 LAN / 串行线，切换「最大优先逐个分」和课件的「先定长、再把一个没用的子网切成 /30」（点子网选哪个细分，已用的会被拦下），对比定长划分的浪费；路由汇总：输入几条网络，逐位标出公共高位和第一个不同的位，给出汇总路由并提示多包了哪些没列出的网络。预设是 Slides 4–6、8–9、10–13、15、16、20。`<RoutingSortQuiz set="vlsmmask\|classless" />` 是本周两组点选练习；第 8 周（AI 趋势，与 ISOM 5180 第 6 周同一份课件）复用 `<BaselineLab />` 和 `<TrendSortQuiz />`，新增 `set="trad\|vpn"` 两组 |
| `<WeightedOptionLab set="method\|cohere" />` | ISOM 5100 第 3 周：多方案加权打分，权重和 1–5 分都可改，显示谁胜出、改哪个权重会翻盘；预设是案例里不同角色的视角（`sourcing-logic.mjs`，分数是判断，不是案例数据） |
| `<IntegrationLayerLab />` | Method 案例 Exhibit 5–6：中间层结构图、三家报价的人周单价、回本年限、以后换 SaaS 的成本（除报价外都是示意假设） |
| `<CapacityMixLab />` | Cohere 案例：算力在 CoreWeave 和 Hyperscaler 之间怎么分，五种情景下的延误、成本和用不完的承诺（示意指数） |
| `<HcmTcoLab />` | ISOM 5100 第 4 周 CO7 案例：四个 HCM 方案的三年 TCO（一次性 + 3 × 每年），对照 $37,500 / $17,500 / $15,000 三条线；可改 Odoo 用户数、顾问时薪、Payworks 模块、定制开发假设，点方案看明细和钱之外的缺口（`hcm-tco-logic.mjs`）。同周 `<WeightedOptionLab set="co7\|cathay" />`，`<CaseSortQuiz set="erpmodule\|erpdecision\|erpfail\|co7fact\|cathayfact" />` |
| `<FunctionPointLab />` · `<DelphiLab />` · `<ChangeControlLab />` · `<HrbpsScopeLab />` · `<RansomLab />` | ISOM 5100 第 5 周（`project-logic.mjs`）：FPA 五类组件 × 复杂度权重 → 人月 → 工期和成本（Slide 12 预设）/ Delphi 三轮收敛，可切换匿名看锚定效应 / 一个 RFC 走 Slide 17 泳道图（三个判断点可改）/ HRBPS 由「7 个月 = 45%」倒推原计划、接受增强后的工期和预算（增强工作量是假设）/ Norsk Hydro 付赎金 vs 拒付的账面成本（除 $50M 外都是假设）。同周 `<WeightedOptionLab set="rollout\|hydro" />`，`<CaseSortQuiz set="pmphase\|estimate\|iccprole\|ndglobal\|hydroprep" />` |
| `<CodeTrace id="…" />` | ISOM 5160 Python 笔记本：逐行运行一段代码——高亮当前行 + 这一行的大白话讲解、if / while 条件真假、for 是否取到下一个、每步之后的变量表（变化的高亮）和输出。数据是**真的用 Python 跑出来的**：代码和逐行讲解写在 `scripts/py-traces/snippets_*.py`，改完运行 `python3 scripts/py-traces/build.py` 重新生成 `data/py-traces.json`；Pipeline 代码用 `mock_ml.py` 的假模型（输出结构真实、数字示意，页面上会标「模型输出为示意」） |
| `<FStringLab />` · `<BranchLab preset="shipping\|tier\|promo\|status\|alert\|stock" />` · `<SliceLab mode="slice\|range" />` · `<NestedPathLab presets="alerts,inventory,staff,sentiment,batch,generation,qa,zeroshot,ner,tts" />` · `<TemperatureLab />` | Python 小实验（`py-lab-logic.mjs`，格式化和切片已逐条对照真 Python 验证）：f-string 格式说明 / if-elif 链从上往下选一支 / 索引切片和 range / 点嵌套数据自动写出取值路径 / do_sample 与 temperature |
| `<TemplateCloze id="c1" n="1" />` | ISOM 5100 期末互动练习（`cloze-logic.mjs`，题目在 `data/isom5100-cloze.json`）：读新短案例 → 先选题型（选错显示理由）→ 选对后出现 Cheat Sheet 的标准段落，方括号变成输入框，从案例里填，再对照参考填空和完整段落（填的内容存在 localStorage `cloze:<id>`） |
| `<PyNotebookSortQuiz set="type\|struct\|error\|task\|output" />` | Python 笔记本点选练习：值的类型 / 选 list·tuple·dict / 会报什么错 / 选哪个 pipeline 任务 / pipeline 输出的形状（`data/py-notebook-quiz.json`） |

### 什么时候新做一个互动组件（重要，别忘了）

**只要一个知识点是「过程 / 算法 / 计算 / 状态变化」，就应该做成可以点的小实验**，而不是只放一张表。判断标准：学生需要「自己换个输入试一试」才能真正懂的东西。已有例子：

- 交换机逐帧学习 MAC 表 → `SwitchLab`（按板书一帧帧走 + 自己发帧 + 老化）
- FCS 校验 → `FcsDemo`（改比特、选干扰位）
- IP 分类与保留地址 → `IpAnalyzer`（输入任意地址）
- 关系代数 → `RelAlgebraLab`；buffer pool → `BufferPoolLab`；EER 约束 → `EerConstraintLab`
- 考选择题的课（如 ISOM 5260）→ 自测题用 `<MCQ>`，分类记忆题做成 `LayerQuiz` 这样的点选练习

以后可能用得上的：子网划分计算器、路由表逐跳查表、ARP 请求/应答动画、DHCP DORA 时序、NAT/PAT 表、加密算法演示、风险矩阵计算……

做法：
1. **逻辑写成纯函数**放在 `*.mjs`（例：`switch-logic.mjs`、`ip-logic.mjs`），数据放 `data/*.json`。
2. 界面写成 `"use client"` 组件，只调用这些纯函数；样式复用 `globals.css` 里的 `.lab`、`.lab-head`、`.lab-controls`、`.lab-table`、`.lab-decision`。
3. 在 `src/components/mdx/index.tsx` 的 `noteComponents` 里注册。
4. **在 `scripts/lib/mdx-core.mjs` 里加一个同名映射**，用同一套纯函数算出一张静态表格，这样 README / 下载包里也有内容。没有映射的组件在导出时会丢失并打印警告。
5. 需要示意图时优先画成 SVG（参考 `collision-map.mjs`）：颜色写成 `var(--token, #亮色值)`，网页能跟随暗色模式，导出时自动替换成亮色值。

### 编程课：「笔记本」单元而不是周笔记

Python 这类编程内容不按 week 写，而是放在课程下的 `notebook/` 栏目（网站显示为「Python 笔记本」），一个知识点一个单元：`content/<学期>/<课程>/notebook/unit-NN-<slug>/index.mdx`，frontmatter 用 `unit: N`（代替 `week`，列表里显示「第 N 单元」）。读者按「完全没学过 Python」写：

- 每个单元开头一句「这一单元学什么」+ 对应 notebook 的 cell 号，然后一张**生词表**（术语 · 大白话 · 例子），每个参数 / 变量都解释。
- notebook 里**每个代码格**都做成 `<CodeTrace>`，每一行配一句讲解；练习题的答案也做成 trace，标 `mine=True`（显示「我的解答」）。
- 结尾是 notebook 自带的 Practice questions 的解答（`<QA>`）和点选练习。

## 5. 容易踩的坑

- **MDX 转义**：正文里的 `<`、`{`、`}` 要写成 `\<`、`\{`、`\}`（例如 `{Attr}`、`|<`），否则编译报错。表格里的 `|` 写成 `\|`。
- **中文粗体**：已装 `remark-cjk-friendly`，`**目标：**为……` 能正常加粗；如果看到页面上出现 `**`，先检查这个插件还在不在。
- **图片**：截图只用课件页和板书，裁切后一定打开检查有没有切掉内容；手写板书要旋转的先旋转。SVG 必须保留 `viewBox` 的大小写（不要用会把属性转成小写的 HTML 解析器处理 SVG）。
- **代码字体连字**：JetBrains Mono 会把 `>=` 显示成 `≥`、`->` 显示成 `→`。`globals.css` 已经对 `.prose pre / code` 和 Python 组件关掉了连字，新组件里显示代码时记得也加上。
- **dev server 只能开一个**：同一个项目已经有 `next dev` 在跑时（例如 3456），第二个会直接退出；直接用已经在跑的那个，新建笔记目录后先 `npm run sync`。
- **Node 版本**：本机默认 Node 18，要用 `PATH=~/.nvm/versions/node/v21.7.3/bin:$PATH`。
- **新笔记路由 404**：dev server 只在启动时同步内容，新建笔记目录后要重启 `npm run dev`。

## 6. 验证与发布

1. 启动预览（`.claude/launch.json` 里的 `site`），打开笔记页：检查没有坏图、互动组件能用、手机宽度不溢出、暗色模式可读。
2. `npx tsc --noEmit`、`npm run lint`、`npm run build` 全部通过。
3. 生成 README（见第 1 节）。
4. **先本地测试，等用户说了再 commit / push。**

---

## 给用户：新 session 里怎么说

一般只要说一句就够了（这份文件会被自动读到）：

```
做 ISOM 5180 第 3 周的笔记，课件在 "2026 Fall 1st/ISOM 5180/lectures/lec3/"，按 personal-site/docs/NOTES_WORKFLOW.md 来，用 MDX，该做互动组件的地方做互动组件。

我记得的重点：……（越具体越好，比如老师反复强调的点、板书题）
课上讲到：……（讲到哪一页，之后的部分标成预习）
```

如果老师的手写补充是空白版，把课堂笔记拍照直接贴进对话。

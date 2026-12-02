---
title:
  en: "Week 8 · AI Trends in Network Management"
  zh: "第 8 周 · 网络管理中的 AI 趋势"
summary:
  en: "Lecture 8 AI Trends in Network Management, slide by slide: AI-driven network anomaly detection (behavioural baselining vs signature rules, deep learning, time-series agents, UEBA, NTA), its business impact, the three-step architecture and supervised / unsupervised / semi-supervised techniques, use cases and trade-offs; Zero Trust Network Access (three pillars, supporting architecture, VPN vs ZTNA); IoT topologies, attack surface and device hardening; and the fundamentals of SDN and NFV — each tied back to the routing, VLAN, ACL and NAT topics of this course."
  zh: "Lecture 8 AI Trends in Network Management 逐页解析：AI 驱动的网络异常检测（行为基线 vs 特征规则、深度学习、时间序列 agent、UEBA、NTA）、业务价值、三步架构与监督 / 无监督 / 半监督学习、用例和取舍；零信任网络访问（三大支柱、支撑技术、VPN vs ZTNA）；IoT 拓扑、攻击面和设备加固；SDN 与 NFV 基础。每一部分都和本课前几周的路由、VLAN、ACL、NAT 对应起来。"
week: 8
date: 2026-12-16
tags: [Anomaly Detection, UEBA, Zero Trust, ZTNA, IoT, SDN, NFV]
---
# ISOM 5190 Network Security Management — Week 8 复习笔记

**主题：Lecture 8 AI Trends in Network Management — AI 驱动的网络异常检测 · 自主基线 · UEBA / NTA · 业务价值 · 三步架构与三种机器学习 · 零信任 (ZTNA) · IoT 拓扑与设备安全 · SDN 与 NFV**

> 优先级标注说明（按考试重要性）：  
> 🔴 **必考核心** — 概念名称、定义、结构必须能背出来  
> 🟡 **需要理解** — 需要懂逻辑关系，能举例说明  
> 🟢 **了解即可** — 背景知识，考试大概率不会细抠
>
> **优先级依据**（推断，可以随时改）：① 这一章**没有计算**，也**没有板书**，全是概念，最可能的考法是选择题和「比较 / 解释 / 举例」；② 课件里有 **5 张对比表**（Traditional vs AI、三种学习方式、VPN vs ZTNA、IoT 拓扑、SDN vs NFV），这是老师已经整理好的答题框架，全部标 🔴；③ 带「三个要点」的列表（ZTNA 三大支柱、IoT 三层攻击面、SDN 三个平面、NFV 三个组件）也标 🔴；④ 业务价值（Slides 10–15）偏叙述，标 🟡。

> **📌 关于本周的材料**
>
> - `lec8` 里**只有课件（34 页），没有 Supplementary**。课件封面写的是「Module 6」，内容和 **ISOM 5180 第 6 周**是同一份（[ISOM 5180 第 6 周笔记](../../../../2026-fall-1/isom-5180/lectures/week-06/)）。本页按这门课的格式逐页重写，并且把每个主题和 ISOM 5190 前几周学的路由、VLAN、ACL、NAT 连起来。
> - 每一页课件都按 **📄 Slide N** 标出来；**➕ 课外补充**是课件没写、但答题会用到的背景，按 🟢 处理。
> - 网页版有一个可以点的小实验（**静态阈值 vs AI 基线**）和六组点选练习，打印版会变成等价的表格。

> **📝 这份笔记是课前做的**
>
> 按课表这节课排在 12 月 16 日。上完课以后，把老师强调的点告诉我，我再对照修改。

---

## 0. 核心地图（先建立整体框架）

前 7 周都在讲「网络怎么通、怎么分、怎么挡」：路由协议、ACL、VLAN、NAT、VLSM。这一章换成**管理和安全的新趋势**，四个主题是一条线：

```
AI 异常检测：不靠「已知特征」，而是学会这个网络的「正常样子」，偏离就报警（能抓 zero-day）
   │  所有访问日志都要喂给它
   ▼
零信任 ZTNA：不再相信「在内网 = 安全」，每次请求都验证，只给需要的那个应用
   │  设备最多、最弱、最难打补丁的是……
   ▼
IoT：用零信任的分段（segmentation）把它们隔离出去
   │  要能快速分段、自动响应，网络本身得变成软件
   ▼
SDN / NFV：控制集中到一个控制器（SDN）+ 防火墙这类设备变成虚拟机（NFV）
```

**一句话抓住本周**：从「静态规则 + 边界信任」转向「动态学习 + 永不信任」。每一张对比表都是「传统做法：静态、手动、信任位置」对「新做法：动态、自动、验证身份和行为」。

> **💼 和前几周的对应关系（我的整理）**
>
> | 本周的新做法                       | 前几周的「传统」版本                     | 差别                                          |
> | ---------------------------- | ------------------------------ | ------------------------------------------- |
> | AI 异常检测（行为基线）                | 第 4 周的 ACL（固定规则，first match）   | ACL 只按地址、端口这些固定条件放行或丢弃；AI 看行为是否「像平时」        |
> | ZTNA 的 microsegmentation     | 第 5 周的 VLAN、第 7 周的子网划分         | VLAN / 子网是粗粒度的分段；microsegmentation 细到每个工作负载 |
> | ZTNA 的 application darkening | 第 6 周的 NAT（address hiding）     | NAT 隐藏内部地址；ZTNA 让应用根本不在公网上监听                |
> | SDN 的集中控制平面                  | 第 2–3 周的 RIP、EIGRP（每台路由器自己算路由） | SDN 把「算路由」搬到一个控制器，路由器只负责转发                  |

---

## 1. 🔴 AI 驱动的网络异常检测（Slides 1–9）

**📄 Slide 1 · 封面**：*AI Trends in Network Management*。

**📄 Slide 2 · AI-Driven Network Anomaly Detection**（分节页）

**📄 Slide 3 · AI-Driven Network Anomaly Detection（定义）**

| 课件原文                                                                                                                                                                | 中文 / 小白解释                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| **proactive cybersecurity paradigm** that uses **machine learning and self-learning algorithms** to identify **abnormal behaviors or data points** within a network | 主动的安全思路：用机器学习找出网络里「不正常」的行为或数据点            |
| Traditional **Network Intrusion Detection Systems (NIDS)** rely on **signature-based methods** or rigid **"if-then" rules** to spot **known** cyber threats         | 传统的网络入侵检测系统：拿「已知攻击的特征」去比对，或写死的「如果……就报警」规则 |
| AI-driven systems focus on **behavioral analysis**, dynamically learning the unique **"personality" of a network**                                                  | AI 学这个网络平时的「性格」                           |
| catch out-of-character deviations — even if the specific threat has **never been seen before (zero-day attacks)**                                                   | 只要「不像平时」就能发现，哪怕是从没见过的攻击                   |

> **💡 通缉令 vs 老保安**
>
> **Signature-based** 像拿着通缉令照片的保安：照片上的人一定认得出，但新面孔（zero-day）没办法。**Behavioral analysis** 像在公司干了十年的老保安：不认识你，但知道「平时没人凌晨 2 点搬着一箱文件出门」，所以觉得不对劲。
>
> 第 4 周的 **ACL** 也属于前一种：规则写什么就查什么，一个用合法端口 443 往外传数据的木马，ACL 照样放行。

**📄 Slide 4 · Deep Learning and Neural Networks**

- 深度学习像一个**多层过滤器**，同时从成千上万个角度看数据。
- 神经网络把多维数据交叉关联（**intersectionally correlate**）：从**登录时间**到**数据流速度**，找出隐藏的、**非线性**的攻击模式。
- 例子：规则系统只会因为「**一个大文件传输**」报警；神经网络会因为「**谁**在传、**什么时候**传、数据走了**什么不寻常的路线**」判断可疑，哪怕只是**短时间内一串小下载**。

**📄 Slide 5 · Continuous Autonomous Baselining**

| 课件原文                                                                                                                            | 中文 / 小白解释                                                   |
| ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| **"model drift"**: your security rules become obsolete as your business grows                                                   | 业务在变，规则没变 → 规则过时                                            |
| dynamically ingests **time-series data** to establish an **evolving operational norm**                                          | 持续吃进按时间排列的数据，「正常」本身也在更新                                     |
| company deploys new software or shifts to a **24-hour work cycle** → AI automatically **self-corrects** and adapts in real-time | 上新软件、改成 24 小时轮班，AI 自己调整，**不需要人工重新校准（manual recalibration）** |
| AI acts as a **master storyteller** … connect the dots between seemingly unrelated signals                                      | 把零散的信号串成一个故事                                                |
| a minor **privilege change** followed by a small, **encrypted outbound connection**                                             | 例：权限被小改一下，紧接着一个小的加密外连。单看都不起眼，连起来就是攻击                        |
| providing analysts with a unified, **actionable threat narrative** rather than a pile of disjointed logs                        | 给分析师一个能直接行动的「攻击经过」，而不是一堆零散日志；省掉人工分拣（manual triage）          |

**📄 Slide 6 · Traditional vs. AI-Driven Anomaly Detection**

![六个维度对比：Detection Method · Baselining · Adaptability · Accuracy · Resource Needs · Threat Capability](images/page_06.png)

*六个维度对比：Detection Method · Baselining · Adaptability · Accuracy · Resource Needs · Threat Capability（Slide 6）*

| 维度                    | Traditional                                  | AI-Driven                                                        |
| --------------------- | -------------------------------------------- | ---------------------------------------------------------------- |
| **Detection Method**  | **Rule-Based**：if-then 逻辑 + 预设统计阈值           | **Algorithmic**：机器学习找复杂、非线性的模式                                   |
| **Baselining**        | **Manual**：分析师定义并不断更新「正常」                    | **Autonomous**：自学习引擎自动定义、细化基线                                    |
| **Adaptability**      | **Static**：受 drift 困扰，更新慢、要手动调               | **Dynamic**：自动适应业务变化、新软件、新班次                                     |
| **Accuracy**          | **High False Positives**：死规则经常把「合法但少见」的活动当攻击 | **Contextual Accuracy**：能区分 **"different"（不同）和 "dangerous"（危险）** |
| **Resource Needs**    | **Labor-Intensive**：维护规则很花时间                 | **Operational Efficiency**：自动关联上下文，省掉人工分拣                        |
| **Threat Capability** | **Known Threats**：主要对付可预测、见过的攻击              | **Predictive**：能对付未知的 **Zero-Day** 和 **Living off the Land**     |

> **➕ 课外补充：Living off the Land (LotL)**
>
> 攻击者不带自己的恶意软件，而是用系统**自带的合法工具**（PowerShell、WMI、远程桌面、备份软件）做坏事。没有「恶意文件」，signature-based 工具就找不到特征，只能靠行为看出「这个账号平时从不用 PowerShell 批量访问服务器」。

**📄 Slide 7 · AI-Driven Anomaly Detection（时间序列 agent）**

- 专门的 **"agents"** 处理 **time-series data**（按时间记录的数据）：不只发现**突增（spike）**或**突降（dip）**，还懂数据的 **seasonality（季节性 / 周期性）**。
- 例：传统系统会把**每周一早上的流量高峰**当成异常；AI agent 知道这是**每周的业务规律**。
- 让 agent 自主完成 **"detect and respond"** 循环，组织就能从「看数据」变成以 **machine speed** 处理异常。

*（网页版此处是一周流量的折线图：可以拖动规则阈值、打开 / 关闭三个场景，看规则和 AI 基线各报了什么警；下表是三个场景全开时的结果）*

| 设置              | 方法    | 报警数 | 误报 | 攻击抓到没有                                   |
| --------------- | ----- | --- | -- | ---------------------------------------- |
| 规则阈值 80         | 规则阈值  | 2   | 2  | ❌ 周二 02:00 有账号在凌晨大量拉数据；❌ 周五起每小时偷偷外传一点点数据 |
| 规则阈值 80         | AI 基线 | 8   | 6  | ✅ 周二 02:00 有账号在凌晨大量拉数据；❌ 周五起每小时偷偷外传一点点数据 |
| 为了抓凌晨那次把阈值调到 40 | 规则阈值  | 87  | 85 | ✅ 周二 02:00 有账号在凌晨大量拉数据；❌ 周五起每小时偷偷外传一点点数据 |
| 为了抓凌晨那次把阈值调到 40 | AI 基线 | 8   | 6  | ✅ 周二 02:00 有账号在凌晨大量拉数据；❌ 周五起每小时偷偷外传一点点数据 |

> **🎯 考点：用一个例子讲清「传统 vs AI」**
>
> 上面的实验就是答题模板：**① 误报**：静态阈值把周一高峰当攻击（Slide 7）；**② 漏报**：凌晨 2 点的数据拉取量不大，阈值抓不到，AI 知道「凌晨 2 点平时几乎没流量」所以报警（Slide 8 UEBA 的例子）；**③ 漂移**：改成轮班后 AI 自动更新基线（Slide 5）；**④ 局限**：只看流量大小的话，trickle 外传谁都抓不到，所以 NTA 要看时间、目的地和协议（Slide 9）。

*（网页版此处是点选练习：这句话描述的是传统异常检测，还是 AI 驱动的异常检测？（Slide 3–7）；下表是全部题目和答案）*

| 情景                                      | 答案              | 理由                                                                              |
| --------------------------------------- | --------------- | ------------------------------------------------------------------------------- |
| 用 if-then 逻辑和预先设好的统计阈值判断                | **Traditional** | Slide 6 Detection Method：Rule-Based                                             |
| 自学习引擎自动定义并不断细化「正常」的样子                   | **AI-driven**   | Slide 6 Baselining：Autonomous                                                   |
| 公司改成 24 小时轮班后，系统自己调整，不用人工重新校准           | **AI-driven**   | Slide 5：continuous autonomous baselining，self-corrects and adapts in real-time  |
| 每周一早上的流量高峰都被当成异常报警                      | **Traditional** | Slide 7：a traditional system might flag a spike in traffic every Monday morning |
| 能分清「不一样」(different) 和「危险」(dangerous)    | **AI-driven**   | Slide 6 Accuracy：Contextual Accuracy                                            |
| 主要对付以前见过、可以预测的攻击                        | **Traditional** | Slide 6 Threat Capability：Known Threats；signature-based（Slide 3）                |
| 能发现 zero-day 和 Living off the Land 攻击   | **AI-driven**   | Slide 6 Threat Capability：Predictive                                            |
| 维护规则要花大量人力，业务一变规则就过时（model drift）       | **Traditional** | Slide 5、6：Labor-Intensive，Static                                                |
| 把「权限被小改」和「随后一个小的加密外连」串成一个攻击故事           | **AI-driven**   | Slide 5：AI acts as a master storyteller，connect the dots                        |
| 把相关信号聚成一个 high-fidelity incident，降低告警噪音 | **AI-driven**   | Slide 11：clustering related signals into a single, high-fidelity incident       |

**📄 Slide 8 · Advanced User and Entity Behavior Analytics (UEBA)** · **📄 Slide 9 · Autonomous Network Traffic Analysis (NTA)**

|       | **UEBA**（User and Entity Behavior Analytics）                                       | **Autonomous NTA**（Network Traffic Analysis）                             |
| ----- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 看什么   | **人和设备**的行为：为每个用户 / 设备建立独特的 **"DNA"**                                              | **整个网络的流量**：时间（timing）、目的地（destination）、协议行为（protocol behavior），而不只是包的大小 |
| 超越了什么 | 超越简单的 **"impossible travel"** 报警（10 分钟内先后从香港和伦敦登录）                                 | 超越**按量报警**（volume-based alarms）                                          |
| 抓什么   | **账号被盗（account takeover）**、**内部威胁（insider threat）**：能绕过边界防护（perimeter controls）的那些 | **数据外泄（data exfiltration）**，包括伪装成正常网页流量的隐藏信号和 **trickle exfiltration**   |
| 课件例子  | 平时白天访问云存储的**市场部高管**，**凌晨 2 点**开始查询**敏感财务数据库**                                      | 敏感数据被切成**很小的片**，一点点漏出去，每次都不触发流量报警                                        |

> **💡 为什么说「能绕过边界防护」**
>
> 第 4 周的 ACL、第 6 周的 NAT 都站在**边界**上，只看包从哪来、到哪去。账号被盗以后，攻击者用的是**合法用户的身份**、从**内部**发起访问，ACL 和 NAT 都会放行。UEBA 看的是「这个人平时会不会这样做」，所以能补上这个缺口。

---

## 2. 🟡 业务价值（Slides 10–15）

**📄 Slide 10 · The Business Impact of AI Anomaly Detection**

> 转向 AI 异常检测 **is more than a technical upgrade; it is a strategic decision** that directly affects an organization's **bottom line** and **operational resilience**。把最费力的部分自动化，企业就能从 **constant firefighting**（不停救火）转向 **focused, high-value protection**。

| 📄 Slide | 价值                                        | 课件要点                                                                                          | 底层逻辑（为什么老板在乎）                                        |
| -------- | ----------------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| 11       | **减少 SOC 告警疲劳**（Alert Fatigue）            | 传统系统每天几千上万条告警，**近一半是 false positives**；AI 把相关信号**聚成一个 high-fidelity incident**，降低 noise floor | 分析师时间是最贵的资源；告警太多 → burnout，真正的攻击被淹没                  |
| 12       | **加快事件响应**（Accelerated Incident Response） | 人工分拣**每条告警近一小时**；AI **几秒内重建整个攻击链**，跨 network、cloud、user behavior 关联                           | 自动化勒索软件以 machine speed **横向移动（move laterally）**，人跟不上 |
| 13       | **降低 zero-day 的财务风险**                     | 重大泄露的和解金可达**数亿**；在**侦察阶段（reconnaissance）**、**数据外泄之前**就抓到入侵者                                   | 避免灾难性损失和长期品牌损害                                       |

**📄 Slide 14 · Benefits of AI Anomaly Detection in Cybersecurity**（适合「List the benefits」）

| Benefit                       | 中文      | 一句话                                               |
| ----------------------------- | ------- | ------------------------------------------------- |
| **Predictive Threat Hunting** | 预测性威胁狩猎 | 发现绕过 signature 工具的 zero-day 和 Living off the Land |
| **Operational Resilience**    | 运营韧性    | 过滤良性噪音，只留最关键的告警，减少 SOC burnout                    |
| **Contextual Accuracy**       | 上下文准确   | 区分「正常的业务灵活性」和「恶意意图」，安全不拖创新的后腿                     |
| **Rapid Containment**         | 快速遏制    | 在外泄或横向移动之前把威胁处理掉                                  |

**📄 Slide 15 · Beyond Detection: The Next Era of AI-driven Defense**：靠**手工清单（manual checklists）**管理安全的时代要结束了；AI 用一个会随网络进化的「大脑」取代**死板、静态的规则**，关闭攻击者利用的 **visibility gaps**（看不见的盲区）。

> **🧠 四大好处：「预 · 韧 · 准 · 快」**
>
> **预**测狩猎（Predictive Threat Hunting）· **韧**性（Operational Resilience）· **准**确（Contextual Accuracy）· **快**速遏制（Rapid Containment）。

> **💼 商科视角：怎么在答题里讲「价值」**
>
> 用「成本 + 风险」两条线：**成本**：同样的分析师团队能处理更多真实事件（每条告警 1 小时 → 秒级）；**风险**：更早发现，损失更小（侦察阶段 vs 数据已经外泄）。最后加一句**取舍**（第 4 节）：要付算力成本、初期会有误报、还要投资人员培训和数据治理。

---

## 3. 🔴 架构与机器学习技术（Slides 16–17）

**📄 Slide 16 · Core Architecture & How It Works**

| 步骤                                       | 课件原文                                                                                                                                                             | 中文 / 小白解释                                     |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| **① Data Ingestion & Feature Selection** | 收集 network traffic logs、user activity records、packet metadata、system alerts；提取 **IP addresses, port numbers, protocol behaviors, packet timing** 作为 **features** | 收数据 → 挑出有用的「特征」。第 1 周的 IP、第 6 周的端口号在这里变成模型的输入 |
| **② Baseline Profiling**                 | During **model training**, reviews **historical data** to establish an expected operational **baseline**：what **"benign"** everyday traffic looks like           | 用历史数据学「正常长什么样」                                |
| **③ Real-Time Inference & Evaluation**   | continuously evaluates **streaming** network events against the learned baseline；significantly outside the mathematical norm → flagged as **outliers**           | 实时比对，偏离太多就标成离群点，立刻响应                          |

> **🧠 记忆口诀**
>
> **收 → 学 → 比**：Ingest（收数据、挑特征）→ Baseline（学正常）→ Inference（实时比对）。

**📄 Slide 17 · Anomaly Detection Machine Learning Techniques**

![Supervised · Unsupervised · Semi-Supervised / Hybrid：Methodology、Network Use Case、Common Algorithms](images/page_17.png)

*Supervised · Unsupervised · Semi-Supervised / Hybrid：Methodology、Network Use Case、Common Algorithms（Slide 17）*

| Learning Type                | 方法（Methodology）                         | 网络用途                      | 常用算法                             |
| ---------------------------- | --------------------------------------- | ------------------------- | -------------------------------- |
| **Supervised**               | 用**全部有标签**的数据训练，历史异常已经标好                | **已知**的欺诈模式、特定类型的已知恶意软件   | **Decision Trees、SVM、KNN**       |
| **Unsupervised**             | 完全从**无标签**数据学习：把典型流量**分组**，把**离群点**隔离出来 | 发现**新型、不断变化、zero-day** 入侵 | **K-Means、DB-Scan、Autoencoders** |
| **Semi-Supervised / Hybrid** | **少量有标签** + **大量无标签**，提高基线准确度           | 描绘正常基础设施状态，同时预测 **APT**   | **GANs、One-Class SVM**           |

> **💡 有没有「答案」**
>
> Supervised = 老师给了每道题的答案（这条是攻击 / 这条正常），学会了只认得**见过的题型**；unsupervised = 没有答案，自己把题目分堆，「不属于任何一堆的」就可疑，所以能发现新题型；semi-supervised = 只有几道题有答案，加上大量没答案的题一起学。网络安全里**有标签的攻击数据很少**，所以 unsupervised 和 semi-supervised 特别重要。

*（网页版此处是点选练习：这属于哪种学习方式？（Slide 17）；下表是全部题目和答案）*

| 情景                                           | 答案                           | 理由                                                                   |
| -------------------------------------------- | ---------------------------- | -------------------------------------------------------------------- |
| 用过去三年已经标好「欺诈 / 正常」的交易记录训练模型，识别已知的欺诈模式        | **Supervised**               | 数据全部有标签（historical anomalies are pre-identified），针对已知模式              |
| 没有任何标签，把流量自动分成几堆「常见行为」，离所有堆都很远的点就是异常         | **Unsupervised**             | unlabeled data + 分组 (clustering) + 隔离离群点，适合发现 zero-day               |
| 只有少量已确认的攻击样本，加上海量没标注的日常流量，一起训练来预测 APT        | **Semi-supervised / Hybrid** | 少量 labeled + 大量 unlabeled = semi-supervised；课件的用例正是 APT              |
| K-Means、DB-Scan、Autoencoders                 | **Unsupervised**             | Slide 17 列出的 unsupervised 常用算法                                       |
| Decision Trees、SVM、K-Nearest Neighbors (KNN) | **Supervised**               | Slide 17 列出的 supervised 常用算法                                         |
| GANs（生成对抗网络）、One-Class SVM                   | **Semi-supervised / Hybrid** | Slide 17 列出的 semi-supervised / hybrid 常用算法                           |
| 要发现一种从来没见过的新型入侵（zero-day）                    | **Unsupervised**             | 没见过就没有标签，只能靠「和平时不一样」——ideal for novel, evolving, zero-day intrusions |

---

## 4. 🟡 实际用例与取舍（Slides 18–19）

**📄 Slide 18 · Practical Use Cases in Modern Networks**

| 用例                             | 攻击者在做什么                                                      | AI 怎么抓                                       |
| ------------------------------ | ------------------------------------------------------------ | -------------------------------------------- |
| **Trickle Data Exfiltration**  | 把敏感数据切成很小、断断续续的片段外传，躲开流量报警                                   | 不只看包的大小，看**协议行为**和**目的地的一致性**有没有异常           |
| **Lateral Movement Detection** | 攻破一个**低优先级的容器**，再往关键数据库或未授权的云资源跳                             | 监控 **"East-West" 流量**（内部设备之间的流量）             |
| **Encrypted Traffic Analysis** | **C2（command-and-control）beaconing**：被控设备定时「打电话回家」，伪装成普通网页流量 | 检查加密流的**元数据**（时间间隔、大小、目的地），**不需要解密** payload |

> **➕ 课外补充：North-South vs East-West**
>
> **North-South** = 进出公司边界的流量（员工 ↔ Internet），第 4 周挂在边界路由器上的 ACL、第 6 周的 NAT 都在这里。**East-West** = 内部服务器 / 设备之间的流量。攻击者一旦进来，主要在 East-West 方向横向移动；同一个 VLAN 里的两台机器之间的流量根本不经过路由器（第 5 周），边界上的 ACL 看不到。这正是第 5 节零信任要解决的问题。

**📄 Slide 19 · Strategic Trade-offs & Implementation Considerations**（适合「What are the limitations」）

| Trade-off                                  | 内容                                                                         |
| ------------------------------------------ | -------------------------------------------------------------------------- |
| **Dynamic Adaptation vs. False Positives** | 长期看会减少误报；但企业网络一直在变，**正常的配置变化在模型更新之前也会触发误报**（上面实验里轮班开始后的头几个小时）              |
| **Scale vs. Compute Cost**                 | 能处理人类分析师处理不了的海量遥测（telemetry）数据；代价是**实时处理引擎（TensorFlow、PyTorch）的算力和基础设施成本** |
| **Socio-Technical Elements**               | 成功不只靠算法：**分析师培训、信任、合乎伦理的数据治理**同样关键                                         |

---

## 5. 🔴 零信任网络访问 ZTNA（Slides 20–24）

**📄 Slide 20 · Zero Trust Network Architecture (ZTNA) Principles**（分节页）

**📄 Slide 21 · ZTNA Principles（核心理念）**

| 课件原文                                                                                                                                          | 中文 / 小白解释                                    |
| --------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| a singular foundational axiom: **"Never trust, always verify"**                                                                               | 永不信任，始终验证                                    |
| Traditional security relied on a **"castle-and-moat"** approach, assuming that anyone or anything **inside the corporate perimeter was safe** | 传统 = 城堡 + 护城河：进了城门就是自己人                      |
| assuming that **threats exist both inside and outside** the network, treating **every single request as potentially hostile**                 | 零信任：内外都有威胁，每个请求都可能是敌人                        |
| secures connections at the **application level** based on **identity, device posture, and real-time context**                                 | 不是保护一个「地点」，而是按**身份、设备状态、实时情境**保护每个到**应用**的连接 |

> **💡 城堡 vs 机场**
>
> 城堡模式下，过了吊桥就能在城里随便走。零信任像机场：进航站楼要查证件，过安检再查，登机口还要再查，而且你的登机牌**只能上这一架飞机**。
>
> 对照这门课：第 4 周的 ACL 写「permit 192.168.1.0 0.0.0.255」，意思就是「这个网段的人都可信」，这是 castle-and-moat 的思路。零信任说：**不能因为 IP 地址在某个网段就信任**（Slide 22）。

**📄 Slide 22 · The Three Core Pillars of ZTNA**

| 支柱                                   | 课件要点                                                                                                                                                                                                                     | 中文                           |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------- |
| **Verify Explicitly**                | Always authenticate and authorize based on **all available data points**；**cannot grant trust purely because of a user's IP address or corporate location**；每次验证 **user identity, device health, environmental signals** | 每次都明确验证，不能因为「IP 是内网的」就信任     |
| **Use Least Privilege Access (LPA)** | **Just-In-Time (JIT)** 和 **Just-Enough-Access (JEA)**；不给整个子网，**只给完成任务需要的那个应用**                                                                                                                                           | 最小权限：需要的时候才给（JIT），只给够用的（JEA） |
| **Assume Breach**                    | 假设攻击者**已经进来了**；用**端到端加密**和**严格网络隔离**缩小 **blast radius**（爆炸半径）                                                                                                                                                            | 假设已被攻破，把损失控制在最小范围            |

> **🧠 记忆口诀**
>
> **零信任三支柱：「验 · 少 · 坏」**：每次都**验**（Verify explicitly）、权限给最**少**（Least privilege）、假设已经**坏**了（Assume breach）。

**📄 Slide 23 · The Supporting Architecture & Technical Principles**

| 原则                                                      | 做什么                                                                                                | 对付什么                              |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------- |
| **Continuous Authentication & Dynamic Risk Evaluation** | **Access is never a one-time event**；短期 token，持续评估异常登录时间、地理位置突变、设备突然变化 → 自动撤销访问或要求 **step-up MFA** | 登录后账号被劫持                          |
| **Microsegmentation**                                   | 把网络切成很细的隔离区，给关键工作负载建 **micro-perimeters**                                                          | 扁平网络里的 **east-west 横向移动**         |
| **Application Darkening & Hidden Infrastructure**       | 用 **trust brokers** 和**反向代理网关（reverse-proxy gateways）**，内部应用**不监听公网 IP**，对 Internet「隐形」            | 外部扫描探测（discovery probing），缩小外部攻击面 |
| **Centralized Observability and Monitoring**            | 收集、关联、检查 **100%** 的访问日志和流量，喂给 **AI 异常检测引擎**                                                        | 看不见的盲区（和第 1 节连起来了）                |

> **📌 和第 5–7 周的联系**
>
> - **Microsegmentation vs VLAN / 子网**：第 5 周用 VLAN 把一台交换机分成几个广播域，第 7 周用 VLSM 给每个部门一个子网，那都是**粗粒度分段**（一个网段一块），同一个网段里的机器互相通信不受控。Microsegmentation 把这个思路推到极致：每个关键工作负载自己一圈边界，同一子网里的两台服务器之间也要检查。
> - **Application darkening vs NAT**：第 6 周 NAT 让外面看不到内部地址，但 Static NAT 映射出去的服务器仍然对整个 Internet 敞开。Application darkening 更进一步：应用根本不在公网上监听，只有先通过 trust broker 验证的用户才连得到。

**📄 Slide 24 · Traditional VPN vs. Zero Trust Architecture**

![Trust Model · Access Scope · Lateral Movement · Security Signals 四个维度对比](images/page_24.png)

*Trust Model · Access Scope · Lateral Movement · Security Signals 四个维度对比（Slide 24）*

| 维度                   | Traditional VPN                             | ZTNA                                             |
| -------------------- | ------------------------------------------- | ------------------------------------------------ |
| **Trust Model**      | **Implicit Trust**：按**网络位置**（在边界内）给信任       | **Explicit Trust**：从不默认信任，**每个请求持续重新验证**         |
| **Access Scope**     | **Network-Wide Access**：连上就能访问**整个网段 / 子网** | **Application-Level Access**：直接连到**某个应用**，其他全部隐藏 |
| **Lateral Movement** | **High Risk**：攻击者可以自由扫描、跳到其他设备              | **Mitigated**：严格 microsegmentation 阻止未授权的横向跳跃    |
| **Security Signals** | **Static**：只看基本凭证或简单的 IP / 证书匹配             | **Dynamic**：按情境评估用户身份、设备健康、位置、行为                 |

*（网页版此处是点选练习：这一条属于传统 VPN，还是 ZTNA？（Slide 21–24）；下表是全部题目和答案）*

| 情景                             | 答案                                    | 理由                                                                       |
| ------------------------------ | ------------------------------------- | ------------------------------------------------------------------------ |
| 连上以后可以访问整个网段 / 子网              | **Traditional VPN / castle-and-moat** | Slide 24 Access Scope：Network-Wide Access                                |
| 用户直接连到某一个应用，其他资源全部看不见          | **ZTNA**                              | Slide 24 Access Scope：Application-Level Access                           |
| 在公司网络里面的人和设备就是可信的              | **Traditional VPN / castle-and-moat** | Slide 21：castle-and-moat；Slide 24 Trust Model：Implicit Trust             |
| 每个请求都要重新验证身份、设备健康和位置           | **ZTNA**                              | Slide 24：Explicit Trust，Dynamic security signals                         |
| 只看用户名密码，或简单的 IP / 证书匹配         | **Traditional VPN / castle-and-moat** | Slide 24 Security Signals：Static                                         |
| 攻击者进来以后可以自由扫描、跳到其他设备           | **Traditional VPN / castle-and-moat** | Slide 24 Lateral Movement：High Risk                                      |
| 短期 token，登录地点突然换了国家就要求再做一次 MFA | **ZTNA**                              | Slide 23：Continuous Authentication & Dynamic Risk Evaluation，step-up MFA |
| 内部应用不监听公网 IP，外面扫描不到            | **ZTNA**                              | Slide 23：Application Darkening & Hidden Infrastructure                   |
| Never trust, always verify     | **ZTNA**                              | Slide 21：ZTNA 的基本原则                                                      |

*（网页版此处是点选练习：这条做法体现的是 ZTNA 的哪一条？（Slide 22–23）；下表是全部题目和答案）*

| 情景                                               | 答案                            | 理由                                                                       |
| ------------------------------------------------ | ----------------------------- | ------------------------------------------------------------------------ |
| 员工在公司内网也不能直接访问系统，每次都要验证身份、设备健康状况                 | **Verify explicitly**         | 不能因为 IP 地址 / 在公司里就信任，每个 transaction 都要验证                                 |
| 财务人员只能看到报销系统这一个应用，看不到整个财务子网，权限用完即收回 (JIT)        | **Least privilege**           | Just-In-Time + Just-Enough-Access，只给完成任务所需的那个应用                          |
| 默认攻击者已经在内网，所以内部流量也全部端到端加密、严格隔离，缩小爆炸半径            | **Assume breach**             | Assume breach：minimize the blast radius                                  |
| 把数据库服务器单独划成一个小区域，其他区域被攻破也跳不进来                    | **Microsegmentation**         | micro-perimeters around critical workloads，阻止 east-west lateral movement |
| 内部应用不监听任何公网 IP，外面扫描不到，只能通过 trust broker / 反向代理访问 | **Application darkening**     | Application darkening & hidden infrastructure：缩小外部 attack surface        |
| 登录后半小时，账号突然从另一个国家发请求，系统要求再做一次 MFA                | **Continuous authentication** | Access is never a one-time event：短期 token + 动态风险评估 → step-up MFA         |

---

## 6. 🟡 IoT 网络拓扑与设备安全（Slides 25–29）

**📄 Slide 25 · IoT Network Topology And Device Security Basics**（分节页）

**📄 Slide 26 · 概述**：IoT（Internet of Things，物联网）**bridges the physical and digital worlds**：规模巨大，带来独特的架构和安全挑战。要保护 IoT，要理解**拓扑**（设备在物理 / 逻辑上怎么组织）+ 做好**设备安全**（基础防护层）。

**📄 Slide 27 · Core IoT Network Topologies**

![Star · Mesh · Tree：Configuration Style、Primary Strengths、Notable Weaknesses、Common IoT Use Case](images/page_27.png)

*Star · Mesh · Tree：Configuration Style、Primary Strengths、Notable Weaknesses、Common IoT Use Case（Slide 27）*

| 拓扑       | 结构                           | 优点                                      | 缺点                                        | 常见用途                                 |
| -------- | ---------------------------- | --------------------------------------- | ----------------------------------------- | ------------------------------------ |
| **Star** | 所有设备连到**一个中心 hub / gateway** | 延迟低、管理简单、设备省电                           | **中心 hub 是单点故障（single point of failure）** | **智能家居**（智能灯泡连 Wi-Fi 路由器）            |
| **Mesh** | 每个设备连**多个邻居节点**              | 非常安全、robust，某个节点坏了能**自愈（self-healing）** | 布局复杂、延迟高、**耗电**                           | **智能电网**、工业传感器阵列                     |
| **Tree** | 从中心**根节点**分出层级分支             | **高度可扩展**，容易隔离某一段                       | **上层节点故障 → 下游分支全部断开**                     | 课件这一格空着（我的补充：大楼 / 园区里按楼层、区域分层的传感器网络） |

> **💡 用路由的知识理解 mesh 的「自愈」**
>
> Mesh 的 self-healing 和第 2–3 周学的动态路由是同一个道理：一条路断了，RIP / EIGRP 会算出另一条路；EIGRP 有 feasible successor 时甚至能立刻切换。代价也一样：路越多，要交换的信息越多、越耗资源（这里是耗电）。Tree 则像第 7 周 Slide 16 的 RTA → RTZ → ISP：上层的 RTZ 一坏，下面三台路由器的网络全部断掉。

**📄 Slide 28 · The Multi-Layer IoT Attack Surface**

| 层                                  | 包括什么                                     | 典型风险                                                                  |
| ---------------------------------- | ---------------------------------------- | --------------------------------------------------------------------- |
| **Perception / Device Layer**      | 物理硬件、传感器、固件、本地存储                         | **物理篡改**、暴露的调试端口（**JTAG / UART**）、**未保护的加密密钥**                        |
| **Transport / Network Layer**      | 通信协议：Wi-Fi、Zigbee、Cellular、**MQTT、CoAP** | **中间人攻击（MitM）**、**明文传输**、被拉进 **DDoS botnet**                          |
| **Processing & Application Layer** | 云服务器、API、手机 App                          | **broken object-level authentication**（API 不检查你能不能访问这个对象）、**不安全的云存储** |

*（网页版此处是点选练习：这个风险在 IoT 攻击面的哪一层？（Slide 28）；下表是全部题目和答案）*

| 情景                                        | 答案                           | 理由                                                                              |
| ----------------------------------------- | ---------------------------- | ------------------------------------------------------------------------------- |
| 攻击者拆开摄像头，通过没封住的 JTAG / UART 调试口读出固件       | **Perception / Device**      | 物理硬件、固件、debug 端口都在 Perception / Device 层                                        |
| 智能门锁用明文 MQTT 传开锁指令，被同一 Wi-Fi 下的人中间人截获     | **Transport / Network**      | 通信协议（Wi-Fi、Zigbee、MQTT、CoAP）和 MitM 属于 Transport / Network 层                     |
| 手机 App 的 API 没检查对象权限，改一下设备 ID 就能看到别人家的摄像头 | **Processing & Application** | broken object-level authentication，云端 / API / App 属于 Processing & Application 层 |
| 成千上万台默认密码的摄像头被感染，组成 botnet 发起 DDoS        | **Transport / Network**      | 课件把 DDoS botnet recruitment 列在 Transport / Network 层（对策是 credential hygiene）    |
| 传感器把加密密钥明文存在本地存储里                         | **Perception / Device**      | unprotected cryptographic keys / local storage = Device 层                       |
| 设备数据上传到的云存储桶被设成公开可读                       | **Processing & Application** | insecure cloud storage = Processing & Application 层                             |

**📄 Slide 29 · Device Security Basics: Hardening the Network**

| 措施                                     | 课件要点                                                                             | 对应哪一层风险         |
| -------------------------------------- | -------------------------------------------------------------------------------- | --------------- |
| **Zero-Trust Network Segmentation**    | **绝不**把 IoT 设备和敏感数据（笔记本、公司服务器）放在同一个网络或 **VLAN**；被攻破也跳不过去                         | 横向移动（第 5 节）     |
| **Credential Hygiene**                 | **绝不保留默认密码**；每台设备用唯一凭证、强 token 或证书认证（**mutual TLS**）                             | botnet 招募       |
| **Encryption Always**                  | 本地存储**静态加密（at rest）**，空中传输**传输加密（in transit）**，用 TLS/SSL                         | 明文传输、MitM、密钥泄露  |
| **Lifecycle Management & Secure Boot** | 启动时验证**加密签名**的代码（**Secure Boot**）；维护 **SBOM**（软件物料清单）追踪第三方组件；系统地推送**签名的 OTA 更新** | 固件被植入恶意代码、供应链漏洞 |
| **Physical Port Disabling**            | 生产环境**永久禁用或封住** JTAG、UART 调试口                                                    | 有物理接触的攻击者提取固件   |

> **🎯 考点：用这门课的工具做 IoT 隔离**
>
> 「不要把 IoT 放在同一个 VLAN」可以直接用前几周的东西回答：给摄像头、传感器单独一个 **VLAN**（第 5 周）和子网（第 7 周），在做 inter-VLAN 路由的路由器上挂 **extended ACL**（第 4 周），只允许 IoT 子网访问它的管理服务器的特定端口，拒绝访问员工和服务器的子网。

> **➕ 课外补充：Mirai botnet（2016）**
>
> Mirai 扫描 Internet 上用**出厂默认密码**的摄像头和路由器，感染了几十万台，发动的 DDoS 一度让 Twitter、Netflix 等大网站在美国东岸无法访问。它同时说明了 Transport 层的 **botnet recruitment** 风险，以及 **credential hygiene** 为什么排在设备安全的前面。

---

## 7. 🔴 SDN 与 NFV 基础（Slides 30–34）

**📄 Slide 30 · SDN and NFV Fundamentals**（分节页）

**📄 Slide 31 · 概述**

- **SDN**（Software-Defined Networking，软件定义网络）和 **NFV**（Network Function Virtualization，网络功能虚拟化）是现代敏捷网络的两大支柱：**互补（complementary）**，但是**独立（independent）**的两种技术，解决传统网络的不同问题。
- **传统网络的问题**：用专有的专用硬件（路由器、交换机、防火墙），**「智能」和「搬数据的硬件」绑在一起** → 架构僵化，**难扩展、升级慢、管理贵**。

**📄 Slide 32 · SDN Fundamentals — Core Architecture (The Three Planes)**

| 平面                          | 比喻                        | 课件要点                                                                                             |
| --------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------ |
| **Application Plane**       | —                         | 网络应用和服务：**安全监控、负载均衡、network slicing**                                                            |
| **Control Plane**           | **Centralized Brain（大脑）** | 从物理设备里**分离（decoupled）**，集中在一个叫 **SDN Controller** 的软件里（例：**ONOS、Floodlight**）；掌握**全网视图**，决定包往哪里走 |
| **Data / Forwarding Plane** | **Muscle（肌肉）**            | 简单、便宜的物理或虚拟交换机 / 路由器；**自己没有路由智能**，只按控制器下发的指令转发                                                   |

> **💡 和第 2–3 周的路由器对比**
>
> 前几周的路由器每台都自己「想」：运行 RIP / EIGRP，和邻居交换更新，自己算出路由表（control plane）；然后自己「做」：按路由表转发包（data plane）。SDN 把所有设备的「想」搬到一个中央控制器，设备只剩「做」。
>
> - **好处**：改一条策略（例如一条 ACL），在控制器里改一次，全网生效；控制器看得到全网，可以做全局最优，不用等 RIP 一跳一跳地收敛。
> - **风险（课外）**：控制器本身成了**单点故障和重点攻击目标**，拿下控制器就等于拿下整个网络。

**📄 Slide 33 · NFV Fundamentals**

| 组件                                         | 课件要点                                                                             | 小白解释                      |
| ------------------------------------------ | -------------------------------------------------------------------------------- | ------------------------- |
| **VNFs**（Virtualized Network Functions）    | 网络服务的**软件实现**：不买硬件防火墙，在 **VM 或容器**里跑一个防火墙 VNF                                    | 「网络设备」变成「一个程序」            |
| **NFVI**（NFV Infrastructure）               | 承载 VNF 的物理和虚拟积木：服务器、存储、交换硬件 + **虚拟化层**（hypervisor：**KVM / ESXi**，或容器引擎）          | 跑这些程序的「机房」                |
| **NFV MANO**（Management and Orchestration） | 负责 provisioning、生命周期管理、资源分配；按需求 **instantiate、scale up / down、decommission** VNF | 「管理员 + 调度员」：什么时候开几个、什么时候关 |

*（网页版此处是点选练习：这属于 SDN 的哪个平面，还是 NFV 的哪个部分？（Slide 32–33）；下表是全部题目和答案）*

| 情景                                           | 答案                        | 理由                                                                        |
| -------------------------------------------- | ------------------------- | ------------------------------------------------------------------------- |
| ONOS / Floodlight 控制器：掌握全网视图，决定包往哪里走         | **SDN Control plane**     | centralized brain，SDN Controller 就在 control plane                         |
| 一台便宜的交换机，自己不会算路由，只按控制器下发的规则转发                | **SDN Data plane**        | data / forwarding plane = muscle，没有 intrinsic routing intelligence        |
| 安全监控、负载均衡、network slicing 这些网络应用             | **SDN Application plane** | application plane 放 network applications and services                     |
| 不买硬件防火墙，改成在虚拟机 / 容器里跑一个防火墙软件                 | **NFV · VNF**             | Virtualized Network Function = 网络功能的软件实现                                  |
| 跑这些虚拟防火墙的服务器、存储、交换机，加上 KVM / ESXi hypervisor | **NFV · NFVI**            | NFV Infrastructure = 物理 + 虚拟化层，承载 VNF                                     |
| 流量高峰时自动多开两个虚拟防火墙，闲时自动关掉                      | **NFV · MANO**            | Management and Orchestration 负责 provisioning、scale up / down、decommission |

**📄 Slide 34 · SDN vs. NFV: Key Differences**

![Primary Focus · Target Location · Key Protocol/Standard · Hardware Implication · Key Value Proposition（NFV 一栏课件空着）](images/page_34.png)

*Primary Focus · Target Location · Key Protocol/Standard · Hardware Implication · Key Value Proposition（NFV 一栏课件空着）（Slide 34）*

| 维度                          | SDN                                              | NFV                                                 |
| --------------------------- | ------------------------------------------------ | --------------------------------------------------- |
| **Primary Focus**           | **分离 control plane 和 data plane**，集中管理网络         | 把**专用硬件网络功能虚拟化成软件**                                 |
| **Target Location**         | 园区网、数据中心 fabric、WAN 流量路径                         | 电信运营商核心网、边缘节点、数据中心、企业总部                             |
| **Key Protocol / Standard** | **ONF**（Open Networking Foundation）、**OpenFlow** | **ETSI NFV Framework**                              |
| **Hardware Implication**    | 用**可编程交换机 / 路由器**，专门优化转发                         | 用标准、大批量的 **COTS** 服务器 / 存储**取代专有硬件**                |
| **Key Value Proposition**   | 可编程的流量调度、动态优化、网络可见性                              | 课件空着（我的补充：**降低硬件成本（CapEx）、按需快速部署和伸缩网络服务、不被单一厂商锁定**） |

> **🧠 记忆口诀**
>
> **一句话区分**：**SDN 分离「大脑」和「肌肉」**（控制怎么集中）；**NFV 把「盒子」变成「软件」**（功能怎么虚拟化）。两者可以一起用：SDN 控制器把可疑流量引到 NFV 跑出来的虚拟防火墙。

> **💼 商科视角：为什么电信运营商最爱 NFV**
>
> 运营商以前每加一种网络服务（防火墙、负载均衡、计费网关）就要买一种专有硬件盒子，等厂商交货、上架、布线，几个月才能上线。用 NFV 以后，只要在通用服务器上开一个 VNF：**CapEx 变低**（通用服务器便宜）、**上线时间从几个月缩短到几分钟**、**流量高峰时自动扩容**（MANO）。代价是要有懂虚拟化和自动化的人。

---

## 🔴 综合缩写速查表

| 缩写                | 全称                                                                               | 含义                          |
| ----------------- | -------------------------------------------------------------------------------- | --------------------------- |
| NIDS              | Network Intrusion Detection System                                               | 传统网络入侵检测，主要靠 signature      |
| UEBA              | User and Entity Behavior Analytics                                               | 用户和实体（设备）行为分析               |
| NTA               | Network Traffic Analysis                                                         | 网络流量分析                      |
| SOC               | Security Operations Center                                                       | 安全运营中心，处理告警的团队              |
| LotL              | Living off the Land                                                              | 用系统自带的合法工具攻击                |
| APT               | Advanced Persistent Threat                                                       | 高级持续性威胁                     |
| C2                | Command-and-Control                                                              | 攻击者控制被感染设备的通道               |
| SVM / KNN         | Support Vector Machine / K-Nearest Neighbors                                     | supervised 算法               |
| GAN               | Generative Adversarial Network                                                   | semi-supervised / hybrid 算法 |
| ZTNA              | Zero Trust Network Access（课件标题写作 Architecture）                                   | 零信任网络访问                     |
| LPA / JIT / JEA   | Least Privilege Access / Just-In-Time / Just-Enough-Access                       | 最小权限 / 需要时才给 / 只给够用的        |
| MFA               | Multi-Factor Authentication                                                      | 多因素认证                       |
| VPN               | Virtual Private Network                                                          | 传统远程接入，按位置信任                |
| IoT               | Internet of Things                                                               | 物联网                         |
| MQTT / CoAP       | Message Queuing Telemetry Transport / Constrained Application Protocol           | IoT 常用的轻量通信协议               |
| JTAG / UART       | Joint Test Action Group / Universal Asynchronous Receiver-Transmitter            | 硬件调试端口                      |
| MitM              | Man-in-the-Middle                                                                | 中间人攻击                       |
| mTLS              | mutual TLS                                                                       | 双向证书认证                      |
| SBOM              | Software Bill of Materials                                                       | 软件物料清单                      |
| OTA               | Over-the-Air                                                                     | 无线远程更新                      |
| SDN               | Software-Defined Networking                                                      | 软件定义网络                      |
| NFV               | Network Function Virtualization                                                  | 网络功能虚拟化                     |
| VNF / NFVI / MANO | Virtualized Network Function / NFV Infrastructure / Management and Orchestration | NFV 三个组件                    |
| ONF / ETSI        | Open Networking Foundation / European Telecommunications Standards Institute     | SDN / NFV 的标准组织             |
| COTS              | Commercial Off-The-Shelf                                                         | 市面上现成的通用硬件                  |

---

## 模拟自测题

**传统 NIDS 和 AI 驱动的异常检测最根本的区别是？**

- A. 传统 NIDS 只能部署在路由器上
- B. AI 系统只能检测加密流量
- C. 传统 NIDS 比对已知特征和固定规则；AI 学习网络的正常行为，偏离就报警
- D. 传统 NIDS 不会产生误报

> **答案：C**
>
> Slide 3：traditional NIDS rely on signature-based methods or rigid "if-then" rules to spot known threats；AI-driven systems focus on behavioral analysis。

**公司改成 24 小时轮班后，安全规则开始大量误报。这种「规则跟不上业务变化」的现象叫？**

- A. Model drift
- B. Seasonality
- C. Lateral movement
- D. Alert clustering

> **答案：A**
>
> Slide 5：model drift, where your security rules become obsolete as your business grows；AI 用 continuous autonomous baselining 解决。

**AI agent 不把每周一早上的流量高峰当成异常，是因为它理解数据的？**

- A. Signature
- B. Blast radius
- C. Seasonality
- D. Feature selection

> **答案：C**
>
> Slide 7：agents can be trained to understand the seasonality of data，知道这是 weekly business trend。

**平时白天用云存储的市场部高管，凌晨 2 点开始查询敏感财务数据库。最适合发现它的是？**

- A. UEBA
- B. 静态流量阈值
- C. NAT
- D. Trickle exfiltration

> **答案：A**
>
> Slide 8：UEBA 为每个用户建立行为 DNA，这是课件原例，可能是 account takeover 或 data theft。

**Slide 6 里 AI-driven 一栏的 Threat Capability 是？**

- A. Known Threats
- B. Labor-Intensive
- C. Rule-Based
- D. Predictive：能对付 Zero-Day 和 Living off the Land

> **答案：D**
>
> Known Threats 是 Traditional；Labor-Intensive 是 Traditional 的 Resource Needs；Rule-Based 是 Traditional 的 Detection Method。

**AI 异常检测三步架构的正确顺序是？**

- A. Baseline Profiling → Data Ingestion → Real-Time Inference
- B. Data Ingestion & Feature Selection → Baseline Profiling → Real-Time Inference & Evaluation
- C. Real-Time Inference → Baseline Profiling → Data Ingestion
- D. Feature Selection → Real-Time Inference → Baseline Profiling

> **答案：B**
>
> Slide 16：收数据挑特征 → 用历史数据学基线 → 实时比对，偏离的标为 outlier。

**K-Means、DB-Scan、Autoencoders 属于哪种学习方式？最适合什么？**

- A. Supervised，已知恶意软件
- B. Semi-supervised，APT
- C. Unsupervised，新型和 zero-day 入侵
- D. Supervised，欺诈模式

> **答案：C**
>
> Slide 17：Unsupervised learns patterns from unlabeled data，ideal for discovering novel, evolving, or zero-day network intrusions。

**攻击者把数据切成很小的片段，断断续续地外传，以躲开按流量大小的报警。这叫？**

- A. Lateral movement
- B. C2 beaconing
- C. Living off the Land
- D. Trickle data exfiltration

> **答案：D**
>
> Slide 9、18：AI 看协议行为和目的地的一致性，而不只是包的大小。

**Encrypted Traffic Analysis 怎么发现伪装成网页流量的 C2 beaconing？**

- A. 检查加密流的元数据，不需要解密 payload
- B. 先解密所有 HTTPS 流量再检查内容
- C. 封锁所有 443 端口
- D. 比对恶意软件的 signature

> **答案：A**
>
> Slide 18：inspect the metadata of encrypted flows, without decrypting the payload。

**下列哪一项不是 Slide 19 列出的部署取舍？**

- A. Dynamic Adaptation vs. False Positives
- B. Scale vs. Compute Cost
- C. Signature Updates vs. Zero-Day
- D. Socio-Technical Elements

> **答案：C**
>
> Slide 19 的三个取舍是 A、B、D。

**ZTNA 的三大支柱是？（选三个）**

- A. Verify Explicitly
- B. Castle-and-Moat
- C. Use Least Privilege Access
- D. Implicit Trust
- E. Assume Breach

> **答案：A、C、E**
>
> Slide 22。Castle-and-moat 和 implicit trust 是零信任要取代的传统做法（Slides 21、24）。

**「只在需要的时候给权限，而且只给完成任务所需的那个应用」体现的是？**

- A. Assume Breach
- B. Use Least Privilege Access（JIT + JEA）
- C. Application Darkening
- D. Verify Explicitly

> **答案：B**
>
> Slide 22：Just-In-Time (JIT) and Just-Enough-Access (JEA)。

**ZTNA 里让内部应用不监听公网 IP、对 Internet 不可见的做法叫？**

- A. Microsegmentation
- B. Continuous Authentication
- C. Application Darkening & Hidden Infrastructure
- D. Centralized Observability

> **答案：C**
>
> Slide 23：deploying trust brokers and reverse-proxy gateways, internal applications do not listen on public IP addresses。

**传统 VPN 和 ZTNA 在 Access Scope 上的区别是？**

- A. VPN 只能访问一个应用；ZTNA 能访问整个子网
- B. 两者都只能访问一个应用
- C. VPN 只看设备健康；ZTNA 只看密码
- D. VPN 给整个网段 / 子网的访问；ZTNA 只连到特定应用，其他隐藏

> **答案：D**
>
> Slide 24：Network-Wide Access vs Application-Level Access。

**哪种 IoT 拓扑的主要缺点是「中心 hub 是单点故障」？**

- A. Mesh
- B. Star
- C. Tree
- D. Ring

> **答案：B**
>
> Slide 27：Star topology，常见于智能家居。Tree 的缺点是上层节点故障会断开下游分支。

**IoT 设备暴露了 JTAG / UART 调试端口，属于哪一层的风险？对应的加固措施是？**

- A. Perception / Device 层；Physical Port Disabling
- B. Transport 层；Encryption Always
- C. Application 层；Credential Hygiene
- D. Transport 层；Secure Boot

> **答案：A**
>
> Slide 28 把 exposed debugging ports 列在 Device 层；Slide 29：physical debug ports should be permanently disabled or sealed。

**SDN 里「集中的大脑」指的是？**

- A. Data plane 的交换机
- B. Application plane 的负载均衡
- C. Control plane，集中在 SDN Controller 里
- D. NFV MANO

> **答案：C**
>
> Slide 32：Control Plane (Centralized Brain) … centralized within a software program called an SDN Controller (e.g., ONOS, Floodlight)。

**不买硬件防火墙，而是在虚拟机里跑一个防火墙。这个虚拟防火墙在 NFV 里叫？**

- A. NFVI
- B. VNF
- C. MANO
- D. SDN Controller

> **答案：B**
>
> Slide 33：VNFs are the software implementations of network services。

**SDN 和 NFV 各自的标准是？**

- A. SDN：ETSI；NFV：OpenFlow
- B. 都是 IETF
- C. SDN：IEEE 802.1Q；NFV：RFC 1918
- D. SDN：ONF / OpenFlow；NFV：ETSI NFV Framework

> **答案：D**
>
> Slide 34 Key Protocol / Standard。

**比较传统异常检测和 AI 驱动的异常检测（至少四个维度），并用一个例子说明 AI 怎样同时减少误报和漏报。**

> Detection Method：rule-based vs algorithmic；Baselining：manual vs autonomous；Adaptability：static vs dynamic；Accuracy：high false positives vs contextual accuracy；Resource Needs：labor-intensive vs operational efficiency；Threat Capability：known threats vs predictive（Slide 6）。例子：静态阈值会把每周一早上的流量高峰当成攻击（误报），却抓不到凌晨 2 点一个高管账号的小量数据拉取（漏报）；AI 学到了周一高峰是业务规律（seasonality，Slide 7），也知道这个账号凌晨 2 点从不访问财务数据库（UEBA，Slide 8），所以前者不报、后者报警。

**AI 异常检测对企业有哪三方面的业务影响？部署时又要考虑哪三个取舍？**

> 影响（Slides 11–13）：① 减少 SOC 告警疲劳：传统告警近一半是误报，AI 把相关信号聚成一个高可信事件；② 加快事件响应：人工分拣每条告警近一小时，AI 几秒重建攻击链，能挡住 machine-speed 的勒索软件；③ 降低 zero-day 的财务风险：在侦察阶段、数据外泄之前就发现。取舍（Slide 19）：动态适应 vs 初期误报；规模 vs 算力成本；分析师培训、信任和数据治理等社会技术因素。

**比较 supervised、unsupervised、semi-supervised，各举一种算法。为什么 unsupervised 适合 zero-day？**

> Supervised：全部有标签，适合已知欺诈和已知恶意软件（Decision Tree、SVM、KNN）。Unsupervised：无标签，把典型流量分组、隔离离群点，适合新型 / zero-day 入侵（K-Means、DB-Scan、Autoencoder）。Semi-supervised：少量有标签 + 大量无标签，描绘正常状态并预测 APT（GAN、One-Class SVM）（Slide 17）。Zero-day 从来没出现过，不可能有标签，只能靠「和正常的样子不一样」来发现，这正是 unsupervised 的做法。

**列出并解释 ZTNA 的三大支柱，并说明传统的 ACL（例如 permit 192.168.1.0 0.0.0.255）违反了其中哪一条。**

> ① Verify Explicitly：根据所有可用数据点认证和授权，不能因为 IP 地址或在公司里就信任；② Least Privilege Access：用 JIT 和 JEA，只给完成任务所需的那个应用；③ Assume Breach：假设攻击者已经进来，用端到端加密和严格隔离缩小 blast radius（Slide 22）。按源网段放行整个 192.168.1.0/24 的 ACL 是「因为 IP 地址在这个网段就信任」，违反 Verify Explicitly；而且放行的是整个网段到目的地的所有访问，也不符合 Least Privilege。（后半是我的分析）

**Microsegmentation 和第 5 周的 VLAN 有什么关系？为什么说 VLAN 还不够？**

> 两者都是「分段」：把网络切成几块，块之间的流量要经过一个检查点。VLAN 是粗粒度的：同一个 VLAN 里的机器互相通信不经过路由器，也就不受 ACL 控制，攻击者攻下其中一台就能在整个 VLAN 里横向移动。Microsegmentation 给每个关键工作负载建自己的 micro-perimeter，同一网段里的两台服务器之间也要检查，所以能把一次入侵控制在一个很小的区域里（Slide 23）。（我的分析）

**为什么不能把 IoT 设备和公司电脑放在同一个 VLAN？用本课学过的工具说明怎么隔离。**

> IoT 设备通常安全性差（默认密码、难打补丁、调试口暴露），放在同一个网络里，攻击者攻破一台 IoT 设备就能横向移动到笔记本和服务器（Slide 29：Zero-Trust Network Segmentation）。做法：IoT 单独一个 VLAN 和子网，在负责 inter-VLAN 路由的路由器接口上挂 extended ACL，只允许 IoT 子网访问它需要的管理服务器和端口，拒绝访问其他内部子网。

**SDN 的三个平面是什么？和 RIP / EIGRP 这种每台路由器自己算路由的方式比，有什么好处和风险？**

> Application plane（安全监控、负载均衡等网络应用）、Control plane（集中在 SDN Controller 里的「大脑」，有全网视图，决定路由）、Data / Forwarding plane（便宜的交换机 / 路由器，「肌肉」，只按指令转发）（Slide 32）。好处：策略在控制器改一次全网生效，有全网视图，不用等逐跳收敛，数据平面设备更简单便宜。风险：控制器成为单点故障和重点攻击目标（课外）。

**SDN 和 NFV 的主要区别是什么？它们能一起用吗？**

> SDN 的重点是分离 control plane 和 data plane、集中管理网络（标准：ONF、OpenFlow；用可编程交换机）；NFV 的重点是把专用硬件网络功能虚拟化成软件（标准：ETSI NFV；用 COTS 服务器取代专有硬件）（Slide 34）。两者互补但独立（Slide 31），可以一起用：例如 SDN 控制器把可疑流量引到 NFV 运行的虚拟防火墙上。

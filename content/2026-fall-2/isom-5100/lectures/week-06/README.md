---
title:
  en: "Week 6 · IT Security, Zimmer Biomet's SAP Go-Live & Disruptive Technologies"
  zh: "第 6 周 · IT 安全、Zimmer Biomet 的 SAP 上线与颠覆性技术"
summary:
  en: "IT security for managers: why attacks keep getting cheaper, where systems are vulnerable, security as a governance duty, Zero Trust, putting a number on risk (SLE, ALE, ROSI), building security in the right order and incident response. The Zimmer Biomet case analysed in full: whether to go live with SAP S/4HANA after years of delay, and once live, whether to stabilise, work around manually or roll back. Disruptive technologies: the disk-drive story, sustaining versus disruptive technologies, and three ways incumbents can respond."
  zh: "管理者视角的 IT 安全：攻击为什么越来越便宜、系统哪里有漏洞、安全成为治理责任、Zero Trust、给风险算数（SLE、ALE、ROSI）、按顺序建设安全能力和事件响应。Zimmer Biomet 案例完整解析：拖了几年的 SAP S/4HANA 要不要上线，上线出问题后是修复、手工绕过还是回滚。颠覆性技术：硬盘行业的故事、持续性 vs 颠覆性技术、在位企业的三种应对。"
week: 6
date: 2026-11-30
tags: [IT Security, Zero Trust, ALE, ROSI, Incident Response, ERP Implementation, SAP S/4HANA, Go-Live, Rollback, Disruptive Technology, Innovator's Dilemma]
---
# ISOM 5100 Information Strategy & Management — Week 6 复习笔记

**主题：第一部分 · IT Security ｜ 第二部分 · Zimmer Biomet 案例（上线、绕过还是回滚） ｜ 第三部分 · Disruptive Technologies**

> 优先级标注说明（按考试重要性）：  
> 🔴 **必考核心** — 考试会直接用到的分析方法和结论  
> 🟡 **需要理解** — 能讲清逻辑、能举例  
> 🟢 **了解即可** — 背景知识
>
> **优先级依据**：  
> ① **期末题型**（第 1 周课件 p.24）：open notes，**new short cases / essay questions**。所以案例的分析方法、管理者该怎么决策排在定义前面；  
> ② **课件的讨论题**：IT Security 有 13 处 Discussion / 提问（Slides 2、6–11、13–17、26），Disruptive Technologies 有 8 处（Slides 6、10、11、15、16、18、22、26），下面逐一作答；  
> ③ **Zimmer Biomet 是本讲唯一的案例**，结尾直接给了要决策的问题，按课堂讨论和期末短案例的形式准备；  
> ④ 课程地图（两份课件的 Slide 2）：**Securing IT** 是公司边界之内 Managing IT 的最后一块，**Disruptive Technologies** 是边界之外 Managing Technology 的第一块。案例讲的是 ERP 上线，属于 Implementing IT / Managing Projects，把第 4、5 周的框架一起用上；  
> ⑤ 两份课件最后的 **Appendix**（Disruptive 的流媒体 vs 有线电视、Security 的参考文献）课上可能不讲，标 🟡 / 🟢。  
> 这一版没有你标注的重点，也没有课堂记录，优先级是按上面五点推断的。三部分的先后是我按课程地图排的，不一定是上课顺序。

> **📌 本笔记里的几种标记**
>
> - **课件 / 案例事实** 直接来自 *IT Security Presentation.pptx*、*Disruptive Technologies.pptx* 和案例 *Zimmer Biomet: Continue Go Live or Manual Workaround or Roll Back?*（3 页）。案例内容是**转述**，不是逐字翻译。
> - **我的解答**：课件讨论题和案例都没有标准答案，分析和建议是我整理的，不是老师的结论。
> - **推断 / 假设**：从事实推出来的结论标「推断」，为了计算补上的数字标「假设」。
> - **➕ 课外补充**：课件和案例没写、但答题用得上的背景，优先级按 🟢。
> - 网页版有两个小实验（硬盘的供给 / 需求轨迹、SLE → ALE → ROSI）、Zimmer 两个决策点的加权打分和七组点选练习，打印版会变成等价的表格。

> **📝 待补充：课堂讨论**
>
> - 老师的案例讨论课件 *Zimmer Biomet.pptx* 已经按「课堂答案」加进 5.13。
> - Disruptive Technologies 课件里 Slide 11（S 曲线）和附录 Slides 35、36 的图表在导出时是空的：Slide 13 的数据和附录的 Nielsen 数据我从 pptx 里读出来，改成了表格；Slide 11 如果老师画了别的图，告诉我再补。

---

## 0. 核心地图

| 部分                                 | 内容                                                                                 | 本笔记      |
| ---------------------------------- | ---------------------------------------------------------------------------------- | -------- |
| **第一部分 · IT Security**             | Why（攻击越来越便宜、真实事件）→ What（漏洞在哪、攻防经济学、监管）→ How（保护手段、Zero Trust、算风险、按顺序建设、事件响应、管理者的四步） | 第 1–4 节  |
| **第二部分 · Zimmer Biomet**           | 一家 77 亿美元的骨科器械公司，SAP 上线拖了一年半：7 月 4 日上不上？上线后出了问题，修复、绕过还是回滚？                         | 第 5 节    |
| **第三部分 · Disruptive Technologies** | 硬盘行业为什么大量失败 → 不是技术变得太快 → 是听了主流客户的话 → 持续性 vs 颠覆性 → 三种应对 → 流媒体 vs 有线电视               | 第 6–11 节 |
| 放在一起                               | 三个话题共用的一条线                                                                         | 第 12 节   |

```
IT Security：攻击成本 ↓（AI agent、RaaS、偷来的凭证）  防守成本 ↑（攻击面、漏洞、监管）
   → 不存在绝对安全 → 管理者的任务是「按风险分配钱」：算 ALE、按顺序建设、演练事件响应

Zimmer Biomet：ERP 上线是「运营风险」决策，不是「技术是否完成」的决策
   → 上线前：用户就绪的证据 ≠ 培训签到；推迟也有代价
   → 上线后：先分清症状的根因，再选修复 / 绕过 / 回滚；回滚的可行性随时间迅速下降

Disruptive Technologies：在位企业不是跟不上技术，而是太听主流客户的话
   → 新技术先在主流客户眼里「更差」，在新兴市场生根，进步速度快于需求 → 某天「够用了」就反攻主流
   → 应对：内部变革（难）/ 独立子公司 / 收购
```

**一句话抓住本周**：三个话题讲的都是**管理者在不确定中分配风险**：安全是「花多少钱、先挡什么」，ERP 上线是「什么时候冒险切换、出事后怎么止损」，颠覆是「要不要为一个今天还很差的技术牺牲今天的好客户」。

---

# 第一部分 · IT Security（课件）

## 1. 🔴 为什么管理者要关心：攻击变得便宜了（Slides 2–4）

![2026 年 9 月：三个开源 AI agent 几乎无人值守地完成整条攻击链](images/sec_02.png)

*2026 年 9 月：三个开源 AI agent 几乎无人值守地完成整条攻击链（Security Slide 2）*

| 课件原文                                                                                                  | 中文                                          | 解释                                     |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------- | -------------------------------------- |
| **Strix**: Scans and finds vulnerabilities                                                            | 扫描、找漏洞                                      | 攻击链第一步：侦察                              |
| **Cairn**: Exploits them autonomously                                                                 | 自动利用漏洞                                      | 不需要人写攻击代码                              |
| **Hermes**: Orchestrates and decides next moves                                                       | 编排、决定下一步                                    | 相当于「指挥官」agent                          |
| **Card theft**: 600,000+ cards stolen; skimmers planted                                               | 盗取 60 多万张卡；植入盗刷脚本                           | 最终变现                                   |
| 600,000+ card records stolen from two companies                                                       | 两家公司被偷 60 多万条卡记录                            |                                        |
| 27+ companies compromised; hundreds of sites targeted                                                 | 27 家以上公司被攻破，数百个网站被瞄准                        |                                        |
| 105 attacks launched in five days                                                                     | 5 天内发动 105 次攻击                              | 速度                                     |
| \~$25 of compute per company; access usually in hours                                                 | 每家公司约 25 美元算力，通常几小时内拿到访问权                   | 成本                                     |
| Financially motivated actor, active since July 2026                                                   | 以牟利为目的，2026 年 7 月起活跃                        |                                        |
| Skimmer scripts planted on five retail sites; footholds at a Fortune 500 hotel group and a US airline | 五个零售网站被植入盗刷脚本；在一家财富 500 强酒店集团和一家美国航空公司建立了据点 | **skimmer**：偷偷嵌在结账页面里、把用户输入的卡号发给攻击者的脚本 |

> **📌 我的解答：Slide 2「如果扫描一次只要 25 美元、攻破也只贵一点，公司要怎么应对？」**
>
> 1. **假设自己一定会被扫描、被尝试**：以前攻击者要挑值得花人力的大目标，现在每个暴露在互联网上的系统都值得试一次，中小公司不再「太小不值得攻击」。
> 2. **缩短从漏洞公布到修补的时间**：攻击者几小时就能拿到访问权，按月打补丁已经太慢，要自动化补丁管理（Slide 25 的第一级）。
> 3. **减少暴露面**：清点资产（不知道自己有哪些系统就没法保护），关掉不用的服务，结账页面这类高价值页面要监控脚本是否被改。
> 4. **用自动化对抗自动化**：AI 检测、SOAR 自动响应（Slide 17、19），否则人的速度跟不上 105 次 / 5 天。
> 5. **假设已经被入侵**：Zero Trust、分段，让一次入侵走不远（Slide 18）。
>
> 一句话：**攻击的边际成本趋近于零，防守就不能再靠「没人会盯上我们」**。

![2025 年 9 月欧洲机场遭网络攻击；2026 年 8 月英国三个机场客户数据泄露](images/sec_03.png)

*2025 年 9 月欧洲机场遭网络攻击；2026 年 8 月英国三个机场客户数据泄露（Security Slide 3）*

Slide 3 是两条新闻：2025 年 9 月，网络攻击让希思罗等欧洲机场的值机系统瘫痪；2026 年 8 月，运营曼彻斯特、斯坦斯特德和东米德兰兹机场的公司说 870 万客户的数据被访问，但旅客安全不受影响。用意是说明攻击的影响已经从「数据」延伸到「运营」：一个值机系统停了，整个机场排长队。

![Never-ending war：Technology、Business、Operation 三方面的挑战](images/sec_21.png)

*Never-ending war：Technology、Business、Operation 三方面的挑战（Security Slide 21）*

课件把整讲分成三个问题：**Why**（为什么要关心）→ **What**（威胁和责任是什么）→ **How**（怎么保护）。Slides 4、12、20 是同一张导航图。

---

## 2. 🔴 Why：真实事件（Slides 5–11）

### 2.1 🟢 最大的数据泄露（Slide 5）

![Information is Beautiful：世界最大的数据泄露（气泡大小 = 记录数）](images/sec_05.png)

*Information is Beautiful：世界最大的数据泄露（气泡大小 = 记录数）（Security Slide 5）*

气泡图按年份排列历年最大的数据泄露，气泡越大记录越多。能看清的有：National Public Data（27 亿条）、Indonesian SIM cards（13 亿）、Shanghai Police（约 10 亿）、Facebook（5.33 亿）、Ticketmaster（5.6 亿）等。要点只有一个：**以亿为单位的泄露已经很常见**。

### 2.2 🔴 Equifax 时间线（Slide 6）

![Equifax 2017：漏洞公布 → 补丁发布 → 没打补丁 → 被入侵两个多月 → 发现 → 公布 → 高管离职、集体诉讼](images/sec_06.png)

*Equifax 2017：漏洞公布 → 补丁发布 → 没打补丁 → 被入侵两个多月 → 发现 → 公布 → 高管离职、集体诉讼（Security Slide 6）*

**Equifax** 是美国三大信用报告机构之一，存有几乎所有美国成年人的信用记录。

| 时间（2017）  | 图上的事件                                                        | 解释                                                       |
| --------- | ------------------------------------------------------------ | -------------------------------------------------------- |
| 3 月初      | Vulnerability Found、CERT Advisory、Patch Released             | 网站用的开源框架 Apache Struts 被发现漏洞，政府的应急响应机构（CERT）发布警告，补丁同时就有了 |
| 5 月中      | **Breached**                                                 | Equifax 没打补丁，黑客从这个漏洞进入                                   |
| 5 月–7 月   | Hackers in Equifax Servers                                   | 黑客在服务器里待了两个多月（红色长条）                                      |
| 7 月底      | **Detected**、Patched                                         | 才发现入侵，才打补丁                                               |
| 9 月初      | Breach Announced                                             | 发现后约 6 周才公布                                              |
| 9 月       | Consumer Waive Rights?、Response Site Slammed!、Phishing Site! | 受害者查询网站的条款被质疑要求放弃起诉权；查询网站被挤爆；还出现了冒充查询网站的钓鱼网站             |
| 9 月–10 月  | Retirements、CSO & CIO Retire、CEO Steps Down                  | 首席安全官、首席信息官退休，CEO 下台                                     |
| 10 月–11 月 | 70 Class Actions、More Victims、UK Victims、Spyware Found       | 70 起集体诉讼；受害人数被上调，英国也有受害者；又发现网站上有间谍软件                     |

> **➕ ➕ 课外补充：Equifax 的规模**
>
> 约 1.47 亿美国人的姓名、社保号、生日、地址被泄露。2019 年 Equifax 和美国联邦贸易委员会（FTC）等达成和解，金额最高约 7 亿美元（课件参考文献 \[2] 的 FTC / GAO 资料）。

> **📌 我的解答：Slide 6「这个案例的教训是什么？」**
>
> 1. **最贵的漏洞往往是已知的、有补丁的**：补丁 3 月就有，入侵发生在 5 月。问题不在技术，在流程：没人负责确认补丁真的打上了，也没有资产清单知道哪些系统用了 Struts。
> 2. **检测太慢**：黑客在里面待了两个多月。检测速度决定损失大小，现在也决定是否合规（Slide 16）。
> 3. **事件响应没准备好**：查询网站被挤爆、条款引起反感、钓鱼网站趁机出现，说明公关、法务、客服没有事先演练（Slide 26）。
> 4. **问责到最高层**：CSO、CIO、CEO 先后离职，安全是董事会和高管的责任，不只是 IT 部门的事。

### 2.3 🔴 Zero-day 漏洞（Slide 7）

![被在野利用的 zero-day 数量（Google Threat Intelligence Group）](images/sec_07.png)

*被在野利用的 zero-day 数量（Google Threat Intelligence Group）（Security Slide 7）*

**Zero-day（零日漏洞）**：厂商还不知道或还没出补丁的漏洞。「零日」指厂商有零天时间准备。**Exploited in the wild（在野利用）**：真的被攻击者拿来攻击了，不只是研究人员发现。

| 年份   | 终端用户平台和产品 | 企业技术 | 合计 |
| ---- | --------- | ---- | -- |
| 2019 | 28        | 3    | 31 |
| 2020 | 22        | 9    | 31 |
| 2021 | 71        | 24   | 95 |
| 2022 | 40        | 23   | 63 |
| 2023 | 62        | 36   | 98 |
| 2024 | 42        | 36   | 78 |
| 2025 | 47        | 43   | 90 |

图上每根柱子顶端都标着「9」，那是图表里一个占位系列（数据全是 9），不是真实数字；合计是我把两部分相加的。课件文字：2025 年 90 个，2024 年 78 个，**2023 年 100 个是纪录**（来源后来把 2023 年修订为 100、2024 年修订为 78），2025 年 **48%（90 个里的 43 个）针对企业技术**，创新高。

> **📌 我的解答：Slide 7「zero-day 只占漏洞的一小部分，但越来越多的攻击发生在补丁出现之前。这意味着什么？」**
>
> - **「打补丁」不够了**：Equifax 那种「有补丁不打」仍是大多数，但对 zero-day 来说根本没有补丁可打。
> - 所以要有**不依赖补丁的防线**：Zero Trust 和网络分段让入侵者走不远；行为检测（UBA、AI）发现「已知签名之外」的异常；可靠的备份让最坏情况可以恢复。
> - 企业技术（VPN、防火墙、安全网关这类边界设备）越来越成为目标：这些设备本身就是用来保护公司的，被攻破时攻击者直接进到内网，这也是「城堡护城河」模型过时的原因（Slide 18）。
> - 管理上：要有供应商出漏洞时的应急流程（谁决定临时下线一个系统），而不是等补丁。

### 2.4 🔴 Ticketmaster（Slide 8）

![Ticketmaster 确认被黑，可能影响 5.6 亿人；ShinyHunters 只要 50 万美元](images/sec_08.png)

*Ticketmaster 确认被黑，可能影响 5.6 亿人；ShinyHunters 只要 50 万美元（Security Slide 8）*

**Ticketmaster** 是 Live Nation 旗下的票务平台。2024 年 6 月它确认被黑，可能影响 5.6 亿人。黑客组织 **ShinyHunters** 只要价 **50 万美元**就卖整个 **1.3 TB** 的数据集。课件称之为 **low-friction monetization（低摩擦变现）**。

> **📌 我的解答：Slide 8「黑客为什么开价这么低？」**
>
> 1. **数据可以卖很多次**：数据被复制不会减少，卖给一个买家之后还能再卖，也可以拆开卖。第一笔开低价是为了快速成交。
> 2. **价格低 = 买家多、成交快**：50 万美元对很多犯罪团伙负担得起；在被执法机构盯上或数据「过期」（用户改密码）之前尽快变现。
> 3. **也是对受害公司的勒索价**：低到让公司觉得「付了比公开便宜」。
> 4. **偷的成本本来就低**：用偷来的凭证登录云端数据库，几乎不花钱（课外：这次入侵和 Snowflake 云数据平台上的客户账户被盗用有关），所以任何价格都是利润。
>
> **对管理者的含义**：泄露的损失不取决于黑客卖了多少钱，而取决于数据被滥用的范围；「我们的数据在黑市上不值钱」不是安慰。

### 2.5 🔴 Mailchimp：「低敏感度」数据本身就是攻击目标（Slide 9）

![Mailchimp 被泄露的是名字、邮箱和客户名单；没有密码和支付信息](images/sec_09.png)

*Mailchimp 被泄露的是名字、邮箱和客户名单；没有密码和支付信息（Security Slide 9）*

**Mailchimp** 是做电子邮件营销的平台（属于 Intuit），企业把自己订阅者的名单放在上面群发营销邮件。

| 课件原文                                                                                                                                                                   | 中文                                               |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| **What was breached?** Names, email addresses and audience data of clients' subscribers; the list of which brands used the platform – i.e. who does business with whom | 泄露了：客户的订阅者的名字、邮箱和受众数据；**哪些品牌在用这个平台**，也就是「谁和谁做生意」 |
| **What was not breached?** No passwords, no payment or financial credentials; entry point was **social engineering** of employees, not a product flaw                  | 没泄露：密码、支付或金融凭证；入口是**对员工的社会工程**（骗员工交出账号），不是产品漏洞   |

> **📌 我的解答：Slide 9「为什么这仍然严重？营销供应商被黑、只泄露了邮箱，你要不要通知客户，说什么？」**
>
> **为什么严重**：攻击者知道「这个人订阅了某品牌」，就能冒充这个品牌发一封非常可信的钓鱼邮件（课外：2022 年就有加密货币钱包公司的客户因此收到冒充品牌的钓鱼邮件）。邮箱 + 品牌关系 = 定制钓鱼的原料。名单本身也是商业机密。
>
> **要不要通知**：要。理由：① 很多法规（例如 GDPR）把邮箱和名字都算个人数据，可能有法定通知义务和时限（Slide 16）；② 客户接下来最可能收到冒充你的钓鱼邮件，提醒他们能直接减少损失；③ 让客户从别人那里先听到，信任损失更大。
>
> **说什么**：发生了什么（供应商、时间、哪些数据）、**没有**泄露什么（密码、支付信息）、对他们的风险（冒充我们的邮件）、我们做了什么（和供应商的处理、加强验证）、他们该怎么做（我们绝不会通过邮件要密码或付款，有疑问打哪个电话）。不要淡化成「只是邮箱」。
>
> **合同上**：你的供应商被泄露 = 你要披露（Slide 16），所以合同里要写清供应商多久通知你、配合调查的义务。

### 2.6 🔴 IT 安全的现状（Slide 10）

![John Chambers：公司只有两种，被入侵过的和不知道自己被入侵的](images/sec_10.png)

*John Chambers：公司只有两种，被入侵过的和不知道自己被入侵的（Security Slide 10）*

> **📌 我的解答：Slide 10「这句话对管理者意味着什么？」**
>
> **John Chambers** 是 Cisco 的前 CEO。这句话的意思是：**被入侵是常态，问题是你能不能发现**。对管理者的含义：
>
> - 安全投资的重点要从「挡住所有人」转向「**尽快发现、限制损失、能恢复**」（Slide 23 的 Detection、Remediation）；
> - 衡量安全的指标要包括「发现入侵用了多久」，Equifax 用了两个多月；
> - 预算和计划要按「一定会发生」来做：事件响应计划、备份、保险、演练。

### 2.7 🔴 DDoS 勒索邮件（Slide 11）

![一封 DDoS 勒索邮件的结构：找决策者 → 证明能力 → 按业务损失定价 → 堵死退路](images/sec_11.png)

*一封 DDoS 勒索邮件的结构：找决策者 → 证明能力 → 按业务损失定价 → 堵死退路（Security Slide 11）*

**DDoS（Distributed Denial of Service，分布式拒绝服务）**：用大量被控制的设备同时向目标发请求，把网站或服务挤垮。

邮件内容（转述）：请转给公司里能做重要决定的人；我们选你作为下一次 DDoS 的目标，现在正在做 1 小时的「演示攻击」证明不是骗局；你的网站和相关服务会无法访问，伤害声誉和 Google 排名；交一小笔费用就能停止，现在是 **15 个比特币，每晚一天再加 15 个**；不付的话没有对策，找解决办法只会浪费更多钱；不要回复，我们不会看；比特币是匿名的，没人会知道你付了。

| 课件原文                                                                                                                   | 中文                   | 攻击者的心理                |
| ---------------------------------------------------------------------------------------------------------------------- | -------------------- | --------------------- |
| **1. Reach the decision maker**: Bypasses IT and lands on someone who can authorise payment                            | 直接找决策者，绕过 IT         | IT 会说「这是常见勒索」，老板可能不知道 |
| **2. Prove capability**: The "demo attack" converts a threat into evidence                                             | 证明能力：演示攻击把威胁变成证据     | 让你相信不是空话              |
| **3. Price the business loss, not the attack**: Lost sales, reputation, search ranking — framed so the fee looks cheap | 按业务损失定价，而不是按攻击成本     | 让赎金显得便宜               |
| **4. Close the exits**: Escalating fee, no negotiation, anonymous payment — pressure to decide alone and fast          | 堵死退路：价格逐日上涨、不谈判、匿名付款 | 逼你一个人、快速决定            |

> **📌 我的解答：Slide 11「你收到这封邮件，怎么办？」**
>
> 1. **不付、不回复，但也不忽视**：付钱不保证停止，还会把你标记为「会付钱的目标」。
> 2. **马上交给 IT / 安全团队和 ISP（网络服务商）或 DDoS 防护服务商**：确认「演示攻击」是否真的发生；启用 CDN / 流量清洗（把攻击流量在到达你之前过滤掉）。很多这类邮件其实没有能力发动大规模攻击。
> 3. **按事件响应计划走**（Slide 26）：指定事件负责人，记录每个决定；通知法务、公关，必要时报警。
> 4. **打破攻击者的四个手法**：不一个人决定（拉上 IT、法务）、不被时间压力逼（价格上涨是话术）、用证据判断能力、按真实的停机损失（而不是对方描述的损失）评估。
> 5. **事后**：把「收到勒索邮件」写进 playbook，事先约定谁有权决定付不付（Slide 26 的 ransom policy）。

---

## 3. 🔴 What：漏洞在哪里、为什么越来越难守（Slides 13–16）

### 3.1 🔴 安全挑战和漏洞的四个位置（Slide 13）

![从客户端到通信线路、服务器、系统和数据，每一段都有威胁](images/sec_13.png)

*从客户端到通信线路、服务器、系统和数据，每一段都有威胁（Security Slide 13）*

| 环节                                   | 课件列的威胁                                                                               | 中文                          |
| ------------------------------------ | ------------------------------------------------------------------------------------ | --------------------------- |
| **Client (User)** 客户端 / 用户           | Unauthorized access; User errors; Stolen or weak credentials                         | 未授权访问；用户错误；被盗或太弱的凭证         |
| **Communication lines** 通信线路         | Tapping and sniffing; Message alteration; Theft and fraud; Interception in transit   | 窃听和嗅探；篡改消息；盗窃和欺诈；传输中被截获     |
| **Corporate servers** 公司服务器          | Hacking and intrusion; Malware, viruses, worms; Denial-of-service attacks; Vandalism | 黑客入侵；恶意软件、病毒、蠕虫；拒绝服务攻击；蓄意破坏 |
| **Corporate systems & data** 公司系统和数据 | Theft or copying of data; Alteration of records; Hardware failure; Software failure  | 数据被盗或复制；记录被篡改；硬件故障；软件故障     |

注意最后两项不是攻击：**硬件和软件故障也是安全问题**，因为安全包括可用性（availability），这也是 Zimmer Biomet 案例和本讲相关的地方：系统出问题导致业务停摆。

*（网页版此处是点选练习：这个威胁落在哪个环节？（IT Security Slide 13）；下表是全部题目和答案）*

| 挑战                       | 答案                           | 理由                                           |
| ------------------------ | ---------------------------- | -------------------------------------------- |
| 员工用了「Password123」这样的弱密码  | **客户端 / 用户 Client**          | Stolen or weak credentials                   |
| 咖啡店公共 Wi-Fi 上，有人截获未加密的流量 | **通信线路 Communication lines** | Tapping and sniffing                         |
| 官网被 DDoS 打垮，客户打不开        | **公司服务器 Corporate servers**  | Denial-of-service attacks                    |
| 数据库里的客户余额被人改掉            | **公司系统和数据 Systems & data**   | Alteration of records                        |
| 员工误删了共享盘上的文件             | **客户端 / 用户 Client**          | User errors                                  |
| 付款指令在传输途中被改了收款账号         | **通信线路 Communication lines** | Message alteration / interception in transit |
| 服务器被植入蠕虫，在内网扩散           | **公司服务器 Corporate servers**  | Malware, viruses, worms                      |
| 存储阵列的硬盘坏了，数据丢失           | **公司系统和数据 Systems & data**   | Hardware failure                             |
| 1.3 TB 的客户数据被整批复制带走      | **公司系统和数据 Systems & data**   | Theft or copying of data（例如 Ticketmaster）    |
| 攻击者用从暗网买来的员工账号密码登录       | **客户端 / 用户 Client**          | Stolen credentials：用户这一端的漏洞                  |

> **📌 我的解答：Slide 13「将来会面对更多漏洞吗？」**
>
> 会。① 每一段都在变长：云、SaaS、远程办公、物联网设备、供应商接入，都是新的「客户端」和「通信线路」；② 软件越来越多、越来越依赖开源组件，一个组件的漏洞影响成千上万家公司（Equifax 的 Struts）；③ AI 让找漏洞更快（Slide 14 的曲线在 2026 年陡升）；④ 公司自己用的 AI 工具也成了新的攻击面（Slide 19）。

### 3.2 🔴 漏洞数量（Slide 14）

![21 家知名机构的高危 / 严重 CVE 数量：2026 年陡升](images/sec_14.png)

*21 家知名机构的高危 / 严重 CVE 数量：2026 年陡升（Security Slide 14）*

**CVE（Common Vulnerabilities and Exposures）**：公开漏洞的统一编号系统，每个已披露的漏洞有一个编号。图来自 Epoch AI，统计 Adobe、Apple、AWS、Cisco、Google、Microsoft 等 21 家机构的**高危（High）和严重（Critical）**CVE。2022–2025 年大致每月几百个；2026 年突然升到每月两千多个（图中虚线标注的时间点是 Anthropic 发布 Claude Mythos 预览）。

> **📌 我的解答：Slide 14「对管理者有什么含义？」**
>
> - 漏洞数量增长**快于**团队修补的速度（Slide 15 原话），所以「全部修完」不可能，必须**排优先级**：先修暴露在互联网上、正被利用、影响关键资产的（Slide 19：AI 帮着排序）。
> - AI 既让厂商发现更多漏洞（数量上升的一个原因可能是发现能力变强，推断），也让攻击者更快利用。补丁窗口从几周缩短到几小时。
> - 预算要从「买工具」转到「补丁管理、资产清单」这些基础（Slide 25 第一级），以及在补丁到来之前限制损失的架构（Zero Trust）。

### 3.3 🔴 攻防经济学（Slide 15）

![攻击成本在下降，防守成本在上升](images/sec_15.png)

*攻击成本在下降，防守成本在上升（Security Slide 15）*

| 攻击成本在下降 Cost of attacking is falling        | 防守成本在上升 Cost of defending is rising |
| ------------------------------------------- | ----------------------------------- |
| **Ransomware-as-a-service（RaaS）**：租工具，不需要技术 | 攻击面不断扩大：云、SaaS、远程、供应商               |
| 偷来的凭证和访问权在犯罪市场上出售                           | 漏洞增长快于团队修补速度                        |
| GenAI 能用任何语言写出流畅的钓鱼邮件                       | 熟练的安全人员稀缺而且昂贵                       |
| 自动扫描几小时内找到暴露的系统                             | 披露规则增加合规成本和董事会的风险                   |
| 加密货币让勒索收款风险很低                               | **防守必须处处守住，攻击者只要一个入口**              |

> **📌 我的解答：Slide 15「这对管理者意味着什么？」**
>
> 最后一行是核心：**不对称**。攻击者只要成功一次，防守者要每次都成功。所以：
>
> 1. 不要追求「全部挡住」，要追求**单次失败的损失有上限**：分段、最小权限、备份、事件响应。
> 2. 提高攻击者的成本：MFA 让偷来的密码不够用；补丁让自动扫描找不到东西。攻击者会去找更便宜的目标。
> 3. 安全人员稀缺 → 考虑托管安全服务（MSSP）或自动化（SOAR），这是一个 make-or-buy 决策（第 3 周外包的框架同样适用）。
> 4. 安全支出要和风险挂钩（Slide 24 算 ALE），而不是和去年预算挂钩。

### 3.4 🔴 安全成为治理责任（Slide 16）

![监管趋势：披露期限以天计；香港 Cap. 653 要求 12 / 48 小时内报告](images/sec_16.png)

*监管趋势：披露期限以天计；香港 Cap. 653 要求 12 / 48 小时内报告（Security Slide 16）*

| 课件原文                                                                                                                                                                   | 中文 / 解释                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Disclosure deadlines in days, not months (SEC; GDPR 72 hours)                                                                                                          | 披露期限以天计。**SEC**（美国证券交易委员会）2023 年的规则要求上市公司在认定事件「重大」后 4 个工作日内披露（课外）；**GDPR**（欧盟《通用数据保护条例》）第 33 条要求发现个人数据泄露后 **72 小时**内通知监管机构 |
| Hong Kong (**Cap. 653**, since 1 Jan 2026): designated critical-infrastructure operators must report serious cyber incidents within **12 hours**, others within **48** | 香港《保护关键基础设施（电脑系统）条例》（第 653 章），2026 年 1 月 1 日生效：指定的关键基础设施营运者，严重事件 12 小时内报告，其他事件 48 小时内                                      |
| Covers government-designated operators in 8 sectors (list not public); fines up to HK$5m plus daily penalties                                                          | 涵盖 8 个行业中政府指定的营运者（名单不公开）；罚款最高 500 万港元，另加按日罚款                                                                               |
| Fines tied to global revenue, not incident cost                                                                                                                        | 罚款按全球营收计算，不按事件损失（例如 GDPR 最高全球营收的 4%，课外）                                                                                    |
| Accountability sits with the board and named executives                                                                                                                | 责任在董事会和具名高管                                                                                                                |
| A breach is a disclosure event — legal, comms and IR from hour one                                                                                                     | 泄露是一个**披露事件**：从第一个小时起就要有法务、公关和事件响应（IR = Incident Response）                                                                 |
| The clock starts at discovery: detection speed is compliance                                                                                                           | 时钟从「发现」开始算：检测速度本身就是合规                                                                                                      |
| "We didn't know" is no defence; documented decisions are                                                                                                               | 「我们不知道」不能免责；**有记录的决策**才能                                                                                                   |
| Your supplier's breach is your disclosure — fix the contracts                                                                                                          | 供应商的泄露就是你要披露的事件：改合同                                                                                                        |
| Security spend is regulatory risk, not IT cost                                                                                                                         | 安全支出是监管风险，不是 IT 成本                                                                                                         |

> **📌 我的解答：Slide 16「周五晚上发现泄露，事实不清、时钟在走。你申报什么，暂时不说什么？」**
>
> **申报 / 先做的**：在法定时限内向监管机构做**初步通知**：已知的事实（何时发现、哪个系统、可能涉及哪类数据）、已采取的控制措施、下一次更新的时间。GDPR 允许分阶段提供信息，不必等全部查清。同时启动事件响应计划、通知保险公司和外部律师、保留证据。
>
> **暂时不说的**：还没核实的推测（例如「没有客户数据泄露」，后来被推翻会更糟）、攻击者是谁、技术细节（可能帮了攻击者或模仿者）、对赔偿的承诺。
>
> **原则**：说你知道的，不说你猜的；每个决定写下谁、什么时候、为什么（Slide 26），因为「有记录的决策」才是辩护。

---

## 4. 🔴 How：怎么保护（Slides 17–27）

### 4.1 🔴 技术保护手段（Slide 17）

![Prevent、Detect、Respond、Test 四类技术措施](images/sec_17.png)

*Prevent、Detect、Respond、Test 四类技术措施（Security Slide 17）*

| 类别      | 措施                                                        | 课件的说明                | 我的解答：风险 / 成本                                     |
| ------- | --------------------------------------------------------- | -------------------- | ------------------------------------------------ |
| PREVENT | **Automated patch management** 自动补丁管理                     | 在攻击者扫描之前堵上已知漏洞       | 补丁可能让业务系统出错，所以要测试；关键系统不能随便重启；需要完整的资产清单           |
| PREVENT | **Zero Trust architecture**                               | 每次都验证用户和设备，限制入侵者能走多远 | 改造成本高、周期长；员工每次都要验证，摩擦大；旧系统可能不支持                  |
| DETECT  | **AI / ML detection**                                     | 在分析师读不完的数据量里发现异常     | 误报（alert fatigue，告警疲劳）；漏报；需要大量数据和调校；模型本身可能被攻击者绕过 |
| DETECT  | **User behavioural analytics（UBA）** 用户行为分析                | 标记行为异常的内部人员和被盗凭证     | 隐私和员工关系问题（监控员工）；需要学习一段时间的「正常」；有误报                |
| RESPOND | **SOAR**（Security Orchestration, Automation and Response） | 把可重复的响应步骤做成自动化剧本     | 自动化出错会自己封掉正常业务（例如误封 CEO 的账号）；剧本要维护               |
| TEST    | **Breach & attack simulation** 入侵和攻击模拟                    | 持续攻击自己，证明控制有效        | 可能干扰生产系统；发现问题后要有资源去修，否则只是一份报告                    |

### 4.2 🔴 Zero Trust：永不信任，始终验证（Slide 18）

![城堡护城河 vs Zero Trust；四条工作原则；对管理者的意义](images/sec_18.png)

*城堡护城河 vs Zero Trust；四条工作原则；对管理者的意义（Security Slide 18）*

|         | 旧模式：城堡和护城河 Castle and moat | Zero Trust：没有「内部」     |
| ------- | -------------------------- | --------------------- |
| 做法      | 守住边界，网络内部的人都被信任            | 每个请求都要认证、授权、记录，不管来自哪里 |
| 弱点 / 好处 | 一个密码被偷，攻击者就能在内网自由移动        | 偷到一个凭证，攻击者能拿到的东西少得多   |

**四条工作原则**：① 每次请求都验证身份和设备；② 最小权限，而且只给最短的有用时间；③ 网络分段，入侵无法扩散；④ 假设已被入侵，持续监控和记录。

**对管理者的意义**：这是**运营模式的改变，不是买一个产品**；员工的摩擦会增加；供应商和合作伙伴的访问要重新谈；回报是偷来的凭证能换到的东西少了很多。课件引用 NIST SP 800-207（美国国家标准与技术研究院关于 Zero Trust 架构的标准）。

> **💡 🧠 小白类比**
>
> 城堡模式像公司大楼：刷卡进了大门，所有办公室都能进。Zero Trust 像酒店：每个房间、电梯、健身房都要刷卡，房卡只开你那一间，退房后就失效。

### 4.3 🟡 AI 是双刃剑（Slide 19）

![AI for the defender vs AI for the attacker](images/sec_19.png)

*AI for the defender vs AI for the attacker（Security Slide 19）*

| 防守方用 AI           | 攻击方用 AI                          |
| ----------------- | -------------------------------- |
| 发现分析师找不到的异常       | 任何语言的完美钓鱼邮件                      |
| 给告警分流，让分析师处理真正的告警 | **Deepfake**（AI 伪造的）声音和视频，用来批准付款 |
| 排出先修哪些漏洞          | 用泄露的数据大规模定制诈骗                    |
| 加快响应，监管现在也这样要求    | 你自己的 AI 工具也成为攻击目标                |

> **🎯 🎯 Deepfake 批准付款：管理上的对策**
>
> 技术上很难分辨，所以要靠**流程**：大额付款必须通过另一个事先约定的渠道回拨确认（out-of-band），两人批准，任何「紧急、保密、马上要」的付款请求都要放慢。这是 Slide 11「打破时间压力」的同一个原理。

### 4.4 🟡 永不结束的战争和安全支出（Slides 21–22）

Slide 21：**不存在完全安全的系统**。三方面的挑战：

| 方面         | 课件原文                                                                   | 中文                    |
| ---------- | ---------------------------------------------------------------------- | --------------------- |
| Technology | New technology brings new vulnerabilities and more capable hackers     | 新技术带来新漏洞和更强的黑客        |
| Business   | Reliance on IT, new ways of operating and remote access add challenges | 越来越依赖 IT、新的运营方式和远程访问  |
| Operation  | More security means more inconvenience and cost, so balance is key     | 更安全 = 更不方便、更贵，所以关键是平衡 |

Slide 22：全球信息安全终端用户支出（Gartner 2025，单位：十亿美元；数据从 pptx 图表里读出）：

| 类别                     | 2024    | 2025    | 2026    |
| ---------------------- | ------- | ------- | ------- |
| Network security 网络安全  | 21.3    | 23.3    | 25.8    |
| Security services 安全服务 | 77.1    | 83.8    | 92.8    |
| Security software 安全软件 | 95.0    | 105.9   | 121.2   |
| **合计**                 | **193** | **213** | **240** |

2026 年增长 12.5%，软件增长最快。课件的结论：**花钱本身不等于保护，钱要买到补丁、检测和响应**。

### 4.5 🔴 四个行动领域（Slide 23）

![Prevention → Detection → Remediation → Assessment](images/sec_23.png)

*Prevention → Detection → Remediation → Assessment（Security Slide 23）*

| 领域                   | 课件原文                                                    | 中文              |
| -------------------- | ------------------------------------------------------- | --------------- |
| **1 Prevention** 预防  | Reduce exposure and block attacks before they land      | 减少暴露、在攻击落地前挡住   |
| **2 Detection** 检测   | Spot suspicious activity quickly, while it is happening | 在发生时尽快发现可疑活动    |
| **3 Remediation** 补救 | Contain the incident, recover and fix the root cause    | 控制事件、恢复、修复根本原因  |
| **4 Assessment** 评估  | Review, test and measure what worked, then improve      | 复盘、测试、衡量有效性，再改进 |

*（网页版此处是点选练习：这是 Prevention、Detection、Remediation 还是 Assessment？（Slide 23）；下表是全部题目和答案）*

| 挑战                                         | 答案                     | 理由                                             |
| ------------------------------------------ | ---------------------- | ---------------------------------------------- |
| 自动打补丁，在攻击者扫描之前堵上已知漏洞                       | **1 · Prevention 预防**  | 减少暴露面（Slide 17 PREVENT）                        |
| 用户行为分析发现一个账号凌晨三点下载了几万份文件                   | **2 · Detection 检测**   | 正在发生时发现可疑活动                                    |
| 把被感染的服务器断网隔离，同时保留证据                        | **3 · Remediation 补救** | Contain：控制事件、为恢复做准备                            |
| 事故之后开复盘会，修改流程、找根本原因                        | **4 · Assessment 评估**  | Review what worked, then improve；也是事件响应的 Learn |
| 所有员工登录都要多因素认证（MFA）                         | **1 · Prevention 预防**  | 在攻击落地之前挡住                                      |
| Breach & attack simulation 持续模拟攻击，证明控制真的有效 | **4 · Assessment 评估**  | Slide 17 的 TEST，测量控制是否起作用                      |
| 从干净的离线备份恢复系统                               | **3 · Remediation 补救** | Recover                                        |
| AI / ML 在海量日志里发现异常流量                       | **2 · Detection 检测**   | Slide 17 DETECT                                |
| SOAR 按剧本自动封掉可疑 IP 和账号                      | **3 · Remediation 补救** | 自动化响应，控制事件                                     |
| 请外部红队攻击自己，看能走多远                            | **4 · Assessment 评估**  | 测试和测量                                          |
| Zero Trust：每次请求都验证身份和设备、网络分段               | **1 · Prevention 预防**  | 限制入侵者能走多远，主要是预防                                |
| 员工把一封可疑邮件报告给安全团队                           | **2 · Detection 检测**   | 人也是检测来源（Slide 26：staff reports）                |

### 4.6 🔴 给风险算个数（Slide 24）

![SLE × ARO = ALE；ROSI = (避免的损失 − 控制成本) ÷ 控制成本](images/sec_24.png)

*SLE × ARO = ALE；ROSI = (避免的损失 − 控制成本) ÷ 控制成本（Security Slide 24）*

| 术语       | 全称                                   | 公式 / 含义               |
| -------- | ------------------------------------ | --------------------- |
| **SLE**  | Single Loss Expectancy 单次损失期望        | 资产价值 × 暴露程度（这次会损失多少）  |
| **ARO**  | Annual Rate of Occurrence 年发生率       | 一年发生几次；五年一次 = 0.2     |
| **ALE**  | Annual Loss Expectancy 年损失期望         | SLE × ARO             |
| **ROSI** | Return on Security Investment 安全投资回报 | (避免的损失 − 控制成本) ÷ 控制成本 |

**课件的勒索软件例子**：

| 步骤            | 计算                                          |
| ------------- | ------------------------------------------- |
| 每天停机的营收损失     | $400,000                                    |
| 预计停机 5 天      | $2.0m，加上应对和法律费用 $0.5m                       |
| SLE           | $2.5m                                       |
| ARO           | 0.2（五年一次）                                   |
| ALE           | $2.5m × 0.2 = **$500,000 / 年**              |
| 备份、分段和检测方案的成本 | $180,000 / 年                                |
| ROSI          | ($500,000 − $180,000) ÷ $180,000 ≈ **178%** |

课件的提醒：**这些数字是估计，不是事实**。它们的价值在于逼你把假设说清楚、把不同风险放在同一个尺度上比较。要用区间、每年重新看，声誉和监管这类难以定价的损失要保留判断。

*（网页版此处可以改停机损失、ARO 区间、措施成本和有效性；下面是三个预设的结果）*

| 预设          | SLE        | ALE                | 避免的损失          | 控制成本     | ROSI     | ARO 区间对应的 ROSI         | 回本的 ARO |
| ----------- | ---------- | ------------------ | -------------- | -------- | -------- | ---------------------- | ------- |
| Slide 24 原例 | $2,500,000 | $500,000（ARO 0.2）  | $500,000（100%） | $180,000 | **178%** | 0.1 → 39%；0.33 → 358%  | 0.072   |
| 措施只挡住一半     | $2,500,000 | $500,000（ARO 0.2）  | $250,000（50%）  | $180,000 | **39%**  | 0.1 → -31%；0.33 → 129% | 0.144   |
| 二十年一次       | $2,500,000 | $125,000（ARO 0.05） | $125,000（100%） | $180,000 | **-31%** | 0.03 → -58%；0.1 → 39%  | 0.072   |

**Slide 24 原例**：每天停机损失 $400,000 × 5 天 + $500,000 应对和法律费用；五年一次（ARO 0.2）；控制措施每年 $180,000。课件默认这套措施把损失全部避免（有效性 100%）。

**措施只挡住一半**：同样的数字，但备份和分段只能把损失减半（假设）：避免的损失从 $500,000 变成 $250,000，ROSI 从约 178% 掉到约 39%。课件的公式里「loss avoided」不等于 ALE，这一点最容易被忽略。

**二十年一次**：如果勒索软件二十年才中一次（ARO 0.05，假设），ALE 只有 $125,000，比措施的年成本还低：只算钱的话这笔投资不划算。这时要靠课件说的「声誉和监管」这类难以定价的损失来做判断。

> **⚠️ ⚠️ 最常见的错误：把 ALE 当成「避免的损失」**
>
> 课件例子默认这套措施把 $500,000 的 ALE 全部避免。实际上备份能缩短停机、检测能更早发现，但不可能让损失归零。如果只挡住一半，ROSI 从 178% 掉到约 39%（上面实验的第二个预设）。答题时要写出「假设措施能避免 X% 的损失」。

> **➕ ➕ 课外补充：和 ISOM 5280 / 5070 的关系**
>
> 教科书里 SLE = AV（资产价值）× EF（暴露因子，一次事件损失资产价值的百分比），课件写成「Asset value × exposure」就是这个意思。勒索软件例子里资产是「每天的营收」，暴露是「停机 5 天」，所以 SLE = 400k × 5 + 0.5m。

### 4.7 🔴 按顺序建设（Slide 25）

![安全成熟度是阶梯，不是购物清单](images/sec_25.png)

*安全成熟度是阶梯，不是购物清单（Security Slide 25）*

| 阶梯                                       | 内容                             | 为什么在这一级                                    |
| ---------------------------------------- | ------------------------------ | ------------------------------------------ |
| **1 Foundations — do these first** 基础，先做 | 自动补丁管理；多因素认证（MFA）；经过测试的备份；资产清单 | 最便宜、挡住最多的攻击（Equifax 缺的就是补丁；Hydro 能拒付靠的是备份） |
| **2 Control the access path** 控制访问路径     | Zero Trust；最小权限；供应商和第三方的访问控制   | 偷来的凭证能做的事变少                                |
| **3 Detect and respond faster** 更快检测和响应  | UBA；AI/ML 检测；SOAR              | 有了基础，告警才有意义                                |
| **4 Test yourself continuously** 持续测试自己  | 入侵和攻击模拟；红队；演练过的事件响应            | 证明前三级真的有效                                  |

课件原话的意思：**基础不在，高级工具几乎没用**。例如没有资产清单，AI 检测也不知道要盯哪些系统；没有测试过的备份，SOAR 再快也恢复不了。

> **🎯 🎯 考法：给一个公司的安全现状，问预算先花在哪**
>
> 先检查第一级：补丁多久打一次？有没有 MFA？备份有没有做过恢复测试？知不知道自己有哪些系统？只要第一级有缺口，就先补第一级，即使董事会想买「AI 安全平台」。用 Slide 24 的 ALE 说明为什么。

### 4.8 🔴 事件响应（Slide 26）

![Prepare → Detect → Contain → Eradicate → Recover → Learn；头 24 小时；谁在房间里](images/sec_26.png)

*Prepare → Detect → Contain → Eradicate → Recover → Learn；头 24 小时；谁在房间里（Security Slide 26）*

| 阶段           | 课件原文                              | 中文            |
| ------------ | --------------------------------- | ------------- |
| 1. Prepare   | Plan, roles, contacts, rehearsals | 计划、角色、联系人、演练  |
| 2. Detect    | Logs, alerts, staff reports       | 日志、告警、员工报告    |
| 3. Contain   | Isolate, preserve evidence        | 隔离、保留证据       |
| 4. Eradicate | Remove access and malware         | 清除攻击者的访问和恶意软件 |
| 5. Recover   | Restore from clean backups        | 从干净的备份恢复      |
| 6. Learn     | Post-mortem, fix root cause       | 事后复盘、修复根本原因   |

**头 24 小时**：启动计划，指定**一个**事件负责人；保留证据，不要清空系统；用带外渠道（out-of-band，例如电话、另一个通讯工具），假设邮件已被攻破；记录每个决定：谁、何时、为什么。

**谁在房间里**：IT 和取证；法务和公关（监管时钟在走）；保险公司和外部律师，尽早参与；**事先约定**：谁有权关停系统、谁是发言人、赎金政策。

> **📌 我的解答：Slide 26「没演练过的计划在当晚就会失败。你上次桌面演练是什么时候，谁没来？」**
>
> **Tabletop exercise（桌面演练）**：关键人员围坐一桌，按一个假想的事件剧本逐步讨论「这一步谁做什么」，不动真实系统。最常缺席的是**业务负责人、法务、公关和高管**，因为大家觉得这是 IT 的事；而真实事件里最难的决定（关不关停系统、付不付赎金、什么时候公布）恰恰要他们来做。所以演练要请决策者参加，每年至少一次，并在演练后更新联系人和授权。

这六个阶段和 ISOM 5070 / 5280 的 PICERL 一样（Detect = Identification，Learn = Lessons learned / Post mortem），下面的练习用的是 ISOM 5070 第 6 周的勒索软件时间线：

*（网页版此处是「这一步属于 IR 哪个阶段」的点选练习；下表是全部题目和答案）*

| 动作                                                                          | 阶段                 | 理由                                                                                                                                                    |
| --------------------------------------------------------------------------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 事发前：公司每季度针对「勒索软件加密共享盘」跑一次桌面演练（tabletop exercise），并把离线、不可篡改的备份做了恢复测试。        | **Preparation**    | 演练、备份、日志、playbook 都是在事故发生之前备好的「工具和肌肉记忆」——属于 Preparation（p.5 第 1 条：run exercises、backups）。                                                             |
| 事发前：董事会书面授权 incident commander 可以直接隔离服务器、禁用账号、封锁供应商访问，不需要层层审批。              | **Preparation**    | p.15「Speed comes from decisions made before the incident」——决策权要在事前授予，这是 Preparation 里的 decision rights，不是事中才去争取。                                      |
| 09:15 SOC 收到「财务共享盘被快速加密」的告警，先确认这是真实事件而不是误报，开一张高严重度工单并指定 incident commander。 | **Identification** | Triage alerts、validate telemetry、定 severity——这是 Identification。「Not every alert qualifies as an incident」，先确认是不是事件，才谈得上后面的动作。                         |
| 09:20 分析员列出受影响的终端、账号、共享盘、IP 和可疑进程，同时保全日志、EDR 数据和内存 / 磁盘镜像。                  | **Identification** | Establish scope（影响范围）是 Identification 的核心；同步保全证据是 p.8 checklist 的「Preserve evidence」，要在改动系统之前做。                                                       |
| 09:25 IT 把中毒的终端从网络隔离，禁用被盗账号和会话，封锁攻击者的域名 / IP，必要时把受影响网段断开。                   | **Containment**    | 目的是「止血」：阻止继续加密和横向移动（lateral movement）。隔离、禁用、封锁都是临时性的、可逆的动作——Containment。                                                                              |
| 一名员工账号出现异常登录，SOC 立刻吊销该用户的 OAuth token、强制下线所有会话，并限制该网段的出站流量。                 | **Containment**    | p.8「Contain proportionately」的例子原话：revoking OAuth tokens、restricting egress。先切断攻击者的控制通道，还没到清除根源那一步。                                                    |
| 11:30 团队清除恶意软件和持久化机制，修补被利用的漏洞，重置受影响的凭证和密钥，用可信的 gold image 重装被攻陷的设备。         | **Eradication**    | Eradication = 把原因彻底去掉（remove persistence、patch、rotate credentials、rebuild）。p.11 的解释：「Eradicates the cause rather than merely deleting visible files」。 |
| Day 1–2 从经过验证的离线备份，把文件服务器恢复到一个干净、隔离的恢复环境，校验数据完整性和应用依赖之后再接回生产网络。             | **Recovery**       | Restore from known-good backups、validate、progressively return to production——Recovery。重点是「干净地」恢复，避免把中毒的系统或数据重新带回来。                                    |
| Day 2–7 恢复上线后，对相关系统做加强监控（heightened monitoring），确认运营恢复正常。                   | **Recovery**       | p.5 把 heightened monitoring 写在 Recovery 阶段：系统刚回到生产，要盯紧有没有复发，这仍是恢复的一部分，还不是复盘。                                                                          |
| 事件结束后，团队重建完整时间线，做根因分析（root-cause analysis），并把整改项分配给具体负责人，定截止日期和预算。          | **Post Mortem**    | Forensics、timeline、root-cause analysis、control improvements——Post Mortem。p.7 强调整改要有 owner、due date、funding，否则复盘只是走过场。                                 |
| 根据这次事件评估监管通知义务、写高管报告，并更新下一次桌面演练的剧本。                                         | **Post Mortem**    | Regulatory reporting、metrics、tabletop updates 都列在 p.5 的 Post Mortem 里。更新演练剧本会反过来喂给下一轮 Preparation，IR 是一个循环。                                           |
| 告警显示管理员账号在凌晨从两个国家同时登录，分析员需要先判断：是否涉及特权访问？攻击者是否仍在控制？                          | **Identification** | p.8「Validate the alert」：判断是否为真实事件、涉及哪些资产和身份、特权访问是否被牵连、攻击者是否仍在活动——还在搞清楚状况，属于 Identification。                                                           |

### 4.9 🔴 管理者的角色（Slide 27）

![定义业务怎么用 IT → 评估安全风险 → 制定安全政策 → 沟通和实施，再回到第 2 步](images/sec_27.png)

*定义业务怎么用 IT → 评估安全风险 → 制定安全政策 → 沟通和实施，再回到第 2 步（Security Slide 27）*

| 步骤                                                   | 内容                                     |
| ---------------------------------------------------- | -------------------------------------- |
| **1 Define how the business will use IT** 定义业务怎么用 IT | 线上扩张和新渠道；业务需要的信息和系统                    |
| **2 Assess the security risk** 评估安全风险                | 哪些资产重要、值多少；漏洞和可能的威胁；可能性和潜在损失（Slide 24） |
| **3 Set security policy** 制定安全政策                     | 高层次的目标；技术；标准、程序和指引                     |
| **4 Communicate and implement** 沟通和实施                | 推行、培训、指定负责人；审计和衡量；业务变化时重新审视            |

**反馈环**：从事件、审计和新法规中学到的东西把你送回第 2 步。注意顺序：**先有业务，再谈安全**。安全政策是为业务服务的，不是 IT 自己定的。

---

# 第二部分 · Zimmer Biomet 案例

## 5. 🔴 Zimmer Biomet: Continue Go Live or Manual Workaround or Roll Back?

### 5.0 🔴 要回答的题目

案例最后只有一个问题：

| 英文原文                                                                                                                                                 | 中文                                                      |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| *Should Zimmer Biomet keep the new ERP system running and fix the problems, use temporary manual workaround processes, or return to the old system?* | Zimmer Biomet 应该让新的 ERP 系统继续运行并修复问题，用临时的手工绕过流程，还是退回旧系统？ |

案例里其实有**两个决策点**：2024 年 7 月「上线还是再推迟」（The July Decision 一节），以及上线出问题后「修复、绕过还是回滚」（最后的问题）。课堂可能两个都讨论，下面都准备了。

### 5.1 🟡 原文导读

案例只有 3 页、没有 Exhibit，按原文的小标题顺序转述。

**The Company（公司）**

Zimmer Biomet Holdings 是一家全球医疗技术公司，总部在美国印第安纳州的 **Warsaw**，这座小城长期聚集了很多骨科器械厂商。Zimmer 的历史可以追溯到 **1927 年**。**2015 年 6 月**，它完成了对同样位于 Warsaw 的骨科公司 **Biomet** 的收购，组成一个更大的肌肉骨骼医疗（musculoskeletal healthcare）业务；两家的产品线、销售组织、制造和信息系统都有重叠。合并后的公司设计、制造和销售用于关节重建等手术的产品：膝关节和髋关节植入物（implants）、运动医学产品、创伤和四肢（trauma and extremities）器械、手术技术和相关器械。

2024 年净销售额约 **77 亿美元**，约 **58% 来自美国、42% 来自国际市场**。最大的品类是**膝关节**，其次是髋关节，再其次是公司归为「运动医学、四肢和创伤」（Sports Medicine, Extremities and Trauma）的一组产品。产品通过直销、代理商、医疗采购组织（healthcare purchasing organizations）和分销商卖给医院、手术中心、医生和其他医疗机构。

准确的信息对公司运营特别重要。医院和销售代表需要在手术的时间和地点拿到**正确尺寸的植入物、器械和零件**。库存可能放在公司的仓库、分销商那里，或者以**寄售（consignment）**的方式放在客户附近。所以系统任何一处出错，都会连带影响补货、产品可得性、开票和财务报告。风险比普通消费品供应链更大：缺一个零件可能让手术推迟；库存太多或追踪不准，会浪费钱，也让监管和财务控制更难。

**A New Enterprise System（新的企业系统）**

合并多年后，公司仍在用**多套遗留（legacy）企业系统**，流程分散。继承下来的系统环境让各业务单元很难一致地处理交易，也很难对订单、库存、履约和财务结果有一个统一的视图。对于管理大量寄售植入物和手术器械的公司，数据分散还意味着看不清产品在哪里、能不能用于某台手术、什么时候该补货或开票。一个集成的 ERP 系统可以标准化这些核心流程、替换老化的应用、减少重复数据和手工对账，让北美业务的管理者更及时地拿到信息。

**2021 年**，公司请 **Deloitte**（德勤）帮忙，把这套环境换成北美业务用的**云端 SAP S/4HANA** 平台。SAP 提供一个覆盖订单管理、库存、仓储、履约、财务和报表的单一平台，而不是一堆靠本地接口连起来的独立应用。项目的 business case 预期的价值来自：更标准化的运营模式、更好的可见性和自动化、更低的库存和运营成本，以及最终淘汰遗留系统。案例特别指出：这些收益是**实施之前做的预测**，不是之后验证过的收益。

项目没有按原计划进行。原定 **2023 年 2 月**上线，之后**一再推迟**。到 **2024 年年中**，实施已经占用了组织好几年的精力；每多推迟一次，就要多依赖分散的遗留系统更久，也加重项目团队的负担。对当时的高管来说，眼前的问题是运营上的：做了几年、推迟了几次之后，**再推迟一次是不是比上线更安全**？

**The July Decision（七月的决定）**

**Ivan Tornos** 在 **2023 年 8 月**成为总裁兼 CEO，接手时 ERP 项目已经延期。到 **2024 年 7 月**，他和高管团队要在几个都不完美的选项之间权衡。再推迟可以保护运营，但也会延长对分散遗留系统的依赖、增加成本、耗尽项目人员，并且释放「项目还没准备好」的信号。上线可以让公司迈向统一的平台，但只要订单到收款（order-to-cash）、库存、仓储或财务流程中有一个失败，影响很快就会传到医院和手术团队。

**User Training and Readiness（用户培训和就绪）**

技术状态只是「是否就绪」的一部分。成千上万笔交易要靠客服、配送、财务、运营和一线销售的员工**正确、一致地**完成他们不熟悉的操作。案例提出一串问题：员工练习过真实的端到端（end-to-end）场景吗？接口失败时，仓库人员能恢复吗？客服能分清「丢失的订单」和「延迟的更新」吗？财务人员准备好核对切换期间产生的交易了吗？经理们**核实过员工的能力，还是只记录了培训出勤**？这种不确定本身就有后果：没有用户就绪的证据，高管就很难区分问题到底是软件缺陷、配置错误、流程设计不好、数据不完整，还是用户操作错误。

**Go Live（上线）**

公司在 **2024 年 7 月 4 日**（美国独立日假期周末）在北美上线。选在假期周末减少了切换期间的正常业务量，但没有消除执行风险。新系统开始处理交易后，运营问题影响了公司履行部分客户订单的能力：产品在订单和配送流程里没有按预期的速度流动，造成**暂时的发货延误和销售损失或延后**，主要在美国。在医院和销售代表依赖特定植入物、器械和配套零件及时到位的行业里，即使短暂的履约中断也会影响客户关系，并迫使员工通过正常流程之外的渠道去找库存或加急发货。

管理层把这些困难描述为「ERP 实施挑战」，而不是整个北美业务的崩溃。公司调动团队处理问题、保护优先订单、稳定履约。到 **2024 年第三季度末**，高管说暂时的发货和销售中断已基本解决，预计年底前恢复正常。不过，这次实施导致公司**下调并收窄了全年业绩指引（guidance）**，管理层估计对 2024 年净销售额的影响**不到 1%**。后来的年报也确认，ERP 相关的运营问题部分抵消了当年其他积极的销售因素。

**Stabilize, Workaround or Roll Back?（稳定、绕过还是回滚？）**

系统上线后，选择变了。**完全回滚**也许能恢复大家熟悉的流程，但切换后产生的数据要核对，接口要拆回去，交易要检查是否重复或丢失。**临时手工绕过**可以让紧急订单继续流动，但可能产生平行记录，削弱库存和财务控制。**继续用 SAP 并修复缺陷**可以保住转型，但每一天的不稳定都可能导致手术延误、客户不满、报表不准和员工疲惫。

Tornos 需要搞清楚**真正的原因**。实施伙伴可能说这是系统上线后的正常困难；业务经理可能怪系统缺陷或缺少功能；技术团队可能指向数据差、系统之间的连接有问题或设置错误；一线员工可能说新流程不符合他们服务客户的方式。培训记录可能说明不了问题，也证明不了员工能有效使用系统。与此同时，公司还得继续给客户供应医疗器械。

**The Decision（决定）**：见 5.0 的问题。

### 5.2 🔴 一段话讲清楚

2024 年 7 月，美国骨科器械公司 Zimmer Biomet（年销售约 77 亿美元，膝关节和髋关节植入物为主）的 CEO **Ivan Tornos**（2023 年 8 月上任，接手了一个已经延期的项目）要决定：由 Deloitte 实施、2021 年开始、原定 2023 年 2 月上线却一再推迟的北美 **SAP S/4HANA** 系统，是在 7 月 4 日假期周末上线，还是再推迟一次。推迟能保护给医院的供货，但项目团队已经疲惫，成本在涨，遗留系统还要继续用；上线则有风险把订单、库存、仓储、财务的问题直接传到手术室。更麻烦的是，没有可靠的证据说明员工真的会用新系统。公司选择了上线，随即出现发货延误和销售损失。现在他要决定第二个问题：**继续用 SAP 边跑边修、用临时手工流程撑着，还是退回旧系统**；而且要先搞清楚问题到底出在软件、配置、数据、接口、流程设计还是人。约束是：医院每天都在等植入物做手术，财务报表和季度指引受到市场关注，每拖一天都有代价。

### 5.3 🟡 公司和行业背景

**做什么、怎么赚钱**：Zimmer Biomet 设计和制造骨科植入物（人工膝关节、髋关节等）和手术器械，卖给医院和手术中心。和普通商品不同，一台关节置换手术需要一整套不同尺寸的植入物和专用器械，因为医生要在手术中根据病人的骨骼决定用哪个尺寸。所以行业的惯例是**寄售（consignment）**：公司把成套的植入物和器械放在医院或销售代表那里，用了哪件才算卖出、才开票，用掉的要马上补。这意味着公司要随时知道每一件产品在哪里、是否可用、什么时候用掉、该向谁开票，**库存追踪和开票是业务的核心，而不是后台**（推断：所以 order-to-cash 和库存模块出问题，会直接变成收入问题）。

**规模**：2024 年净销售额约 77 亿美元，58% 来自美国（约 45 亿美元，推断）、42% 来自国际（约 32 亿美元）。产品通过直销、代理商、医疗采购组织和分销商销售。

**历史**：Zimmer 1927 年成立；2015 年 6 月收购同城竞争对手 Biomet。合并带来了**两套产品线、两个销售组织、两套制造和信息系统**。案例的时间点（2024 年）距合并已近十年，系统仍然没整合完。这和第 5 周 Revlon 收购 Elizabeth Arden 后合并 ERP 的情形一样。

**行业的特殊之处**：① 缺货的后果是**手术推迟**，不只是少卖一单；② 医疗器械受监管，要能追踪每一批产品（例如召回时找到它在哪里，推断）；③ 销售代表和医院的关系很重要，一次履约失败可能让医生转用竞争对手的产品（推断）。

> **➕ ➕ 课外补充：几个名词**
>
> - **ERP（Enterprise Resource Planning）**：用一个数据库整合订单、库存、生产、财务等核心流程的系统（第 4 周）。
> - **SAP S/4HANA**：德国 SAP 公司的新一代 ERP，运行在它的内存数据库 HANA 上；旧一代叫 SAP ECC，SAP 计划 2027 年停止对 ECC 的主流支持，很多公司因此被迫迁移（课外）。「Cloud-based」指由 SAP 或云服务商托管。
> - **Deloitte**：四大会计师事务所之一，咨询部门是最大的 SAP 实施伙伴之一。
> - **Order-to-cash（O2C）**：从接到订单、发货、开票到收款的整个流程。
> - **Cutover（切换）**：从旧系统切到新系统的那段时间，包括最后一次数据迁移、冻结旧系统、开启新系统。
> - **Go-live**：新系统正式投入使用的时刻。
> - **Guidance（业绩指引）**：上市公司对未来一年销售额、利润的预测。下调指引通常会让股价下跌。
> - **Rollback（回滚）**：退回旧系统。**Workaround（绕过）**：用手工或其他工具临时代替系统的某个功能。

### 5.4 🔴 人物

| 人物 / 群体            | 角色                   | 想要什么 / 担心什么                  | 对决策的立场               |
| ------------------ | -------------------- | ---------------------------- | -------------------- |
| **Ivan Tornos**    | 总裁兼 CEO（2023 年 8 月起） | 接手了一个延期的项目；要让转型落地，又不能伤害客户和业绩 | 最终拍板；7 月选择上线（案例事实）   |
| 高管团队               | 和 CEO 一起权衡           | 运营、财务、商业各有关注                 | 案例没写具体立场             |
| **Deloitte**（实施伙伴） | 2021 年起负责实施          | 可能把问题说成「上线后的正常困难」（案例原话的意思）   | 倾向继续、修复（推断：回滚等于承认失败） |
| 业务经理               | 各业务部门负责人             | 可能怪系统缺陷或缺功能                  | 可能支持绕过或要求加功能（推断）     |
| 技术团队               | IT / 系统              | 可能指向数据差、接口错误或设置错误            | 支持修复（推断）             |
| 一线员工               | 客服、配送、财务、运营、外勤销售     | 新流程不符合他们服务客户的方式；要学不熟悉的操作     | 支持手工绕过，甚至回滚（推断）      |
| 医院和手术团队            | 客户                   | 手术需要的植入物按时到位                 | 不关心哪个系统，只关心供货        |
| 投资者                | 股东、分析师               | 业绩指引、季度销售                    | 不希望再有意外（推断）          |

**关系**：Tornos 有最终决定权，但他需要的信息来自几方，而每一方都有理由把问题归咎于别人：Deloitte 说是「正常」，业务说是系统，技术说是数据，一线说是流程。**这就是案例最后一节的重点：每个人的诊断都对自己有利，CEO 要找到独立的证据**。

### 5.5 🔴 事情经过

Zimmer 在 2015 年收购 Biomet 后，两家的系统没有真正合并：多年下来，公司仍然用多套遗留系统，同一件产品的订单、库存、财务数据分散在不同地方，各业务单元处理交易的方式也不一致。对一家靠寄售运作的公司，这意味着看不清产品在哪里。所以 2021 年公司请 Deloitte 实施统一的 SAP S/4HANA，期望标准化流程、提高可见性和自动化、降低库存和运营成本、淘汰遗留系统。

项目原定 2023 年 2 月上线，但一再推迟。2023 年 8 月 Tornos 成为 CEO 时，项目已经延期。拖延的代价在累积：遗留系统要继续维护，项目团队越来越疲惫，组织的注意力被占用了好几年，外界也在看项目到底能不能成。

2024 年 7 月，高管团队必须决定是否上线。技术状态只是一部分，更大的未知是员工能不能在新系统上正确完成成千上万笔交易，而公司手上的证据可能只是培训出勤记录。他们选择在 7 月 4 日假期周末上线，用业务量低的时间做切换。

上线后，订单和配送流程没有按预期速度运转，部分订单无法履行，美国市场出现发货延误和销售损失或延后。公司组建团队保护优先订单、稳定履约，员工不得不在正常流程之外找库存、加急发货。到第三季度末，管理层说问题已基本解决；但公司下调了全年指引，估计对全年销售的影响不到 1%，年报也确认 ERP 问题抵消了部分增长。

| 时间             | 事件                                     |
| -------------- | -------------------------------------- |
| 1927           | Zimmer 成立                              |
| 2015 年 6 月     | 收购 Biomet，两套系统并存                       |
| 2021           | 请 Deloitte 实施云端 SAP S/4HANA（北美）        |
| 2023 年 2 月     | 原定上线日期，之后一再推迟                          |
| 2023 年 8 月     | Ivan Tornos 成为 CEO                     |
| 2024 年 7 月     | 决定上线还是再推迟                              |
| 2024 年 7 月 4 日 | 北美上线（独立日假期周末）                          |
| 2024 年第三季度     | 发货延误、销售损失；组建团队稳定履约；下调并收窄全年指引           |
| 2024 年第三季度末    | 管理层称中断已基本解决，预计年底恢复正常                   |
| 2024 年年报       | 确认 ERP 问题部分抵消了销售增长；估计影响不到 2024 年销售的 1% |

> **➕ ➕ 课外补充：案例之后（据媒体报道，考试答题以案例为准）**
>
> 据 2025 年 9 月的媒体报道，Zimmer Biomet 在美国法院起诉 Deloitte，指其在 SAP 项目中夸大了能力、交付的系统有缺陷，索赔约 1.72 亿美元；Deloitte 否认指控。这说明第 5.4 节里「实施伙伴说是正常困难」和「业务说是系统缺陷」的分歧，最后走到了法庭。我没有核对诉讼的最新进展。

### 5.6 🔴 问题到底是什么

**症状（案例中的证据）**

- 项目延期：原定 2023 年 2 月，拖了约 17 个月（推断：2023 年 2 月到 2024 年 7 月）。
- 上线后部分客户订单无法履行，产品在订单和配送流程里流动变慢。
- 发货延误、销售损失或延后，主要在美国。
- 员工在正常流程之外找库存、加急发货（平行流程已经自发出现）。
- 全年指引下调并收窄；对 2024 年销售的影响估计不到 1%。
- 各方对原因的说法互相矛盾；培训记录说明不了员工会不会用。

**根本原因（我的分析）**

1. **就绪的标准是「技术完成」而不是「业务能运转」**：案例问「经理核实过能力，还是只记录了出勤」，说明用户就绪没有被真正验证。上线决策缺少端到端演练的证据。
2. **延期本身制造了上线的压力**：拖得越久，再推迟的成本（团队疲惫、成本、信号）越高，决策越可能偏向「上了再说」。这是**沉没成本**和**项目疲劳**在起作用（推断）。
3. **一次性全北美切换（big bang）**：订单、库存、仓储、财务同时切换，任何一环出错都会连锁；寄售模式让库存数据的准确性特别关键。
4. **缺少独立的诊断机制**：没有一个可信的数据来源告诉 CEO 问题出在哪，每个群体都按自己的利益解释。这也是第 5 周 ICCP 和项目治理要解决的问题：谁有权说「没准备好」。
5. **业务的特殊性可能没被充分设计进系统**（推断）：一线说「新流程不符合他们服务客户的方式」，例如寄售补货、手术器械包的周转，这些不是标准 ERP 的典型流程。

*（网页版此处是点选练习：Zimmer Biomet：这个症状的根本原因属于哪一类？（假设的情景，用来练习区分）；下表是全部题目和答案）*

| 挑战                                         | 答案                         | 理由                            |
| ------------------------------------------ | -------------------------- | ----------------------------- |
| 仓库扫码出库后，SAP 里的库存没有扣减：仓库管理系统发给 SAP 的消息队列中断了 | **系统之间的接口 Interface**      | 两套系统都正常，断在它们之间的连接             |
| 某些植入物的物料主数据缺少批次号，订单无法过账                    | **数据不完整 / 不准确 Data**       | 迁移过来的数据不完整                    |
| 寄售库存的定价条件被设成了普通价目表，发票金额错误                  | **配置错误 Configuration**     | 软件能做到，设置错了                    |
| 客服分不清订单是「待信用审核」还是真的丢了，于是重复下单               | **用户还不会用 User readiness**  | 案例原文就问过：客服能否区分「丢失的订单」和「延迟的更新」 |
| 新流程要求手术器械包先回中心仓确认才能再发，而以前销售代表可以从车里的寄售库存直接补 | **流程设计不合适 Process design** | 系统按设计运行，但设计不符合他们服务医院的方式       |
| 同样的操作在测试环境正常，在生产环境报错崩溃，软件厂商随后发布了补丁         | **软件缺陷 Software defect**   | 厂商的程序有错                       |
| 迁移过来的客户地址有重复，一张订单被发往两个地址                   | **数据不完整 / 不准确 Data**       | 数据清理没做完                       |
| 切换期间财务人员手工补录交易，同一笔录了两次                     | **用户还不会用 User readiness**  | 案例原文：财务人员是否准备好核对切换期间产生的交易     |
| 第三方物流公司的系统收不到 SAP 发出的发货指令                  | **系统之间的接口 Interface**      | 外部接口失败；案例原文问过仓库人员在接口失败时能否恢复   |
| 可用量检查（ATP）规则按普通商品设，没考虑手术套装必须整套齐全才能发        | **配置错误 Configuration**     | 规则设置不符合业务，改配置即可（也可以争论属于流程设计）  |

### 5.7 🔴 数字

案例没有 Exhibit，关键数字如下：

| 数字                                 | 内容                         | 含义                                             |
| ---------------------------------- | -------------------------- | ---------------------------------------------- |
| \~$7.7B                            | 2024 年净销售额                 | 规模大，北美切换影响面广                                   |
| 58% / 42%                          | 美国 / 国际销售占比                | 北美上线覆盖了一半以上的业务；问题主要在美国                         |
| 2021 → 2023 年 2 月 → 2024 年 7 月 4 日 | 开始 → 原定上线 → 实际上线           | 实际比计划晚约 17 个月（推断）                              |
| 2023 年 8 月                         | Tornos 上任                  | 接手时项目已延期                                       |
| 不到 1%                              | ERP 对 2024 年净销售额的影响（管理层估计） | 按 $7.7B 算，**不到约 7,700 万美元**（推断）。比例小，但足以让公司下调指引 |
| 第三季度末                              | 中断「基本解决」                   | 从上线到稳定约一个季度                                    |

> **⚠️ ⚠️ 数字要小心读**
>
> - 「不到 1%」是**管理层的估计**，而且只算了销售额，没算加急运费、员工加班、Deloitte 的额外费用、客户流失到竞争对手的长期影响。
> - business case 的收益（降低库存和运营成本等）是**上线前的预测**，案例明确说没有被验证。
> - 案例没有给项目总成本、延期多花的钱、受影响的订单数，所以无法算 ROI。

### 5.8 🔴 选项

**决策点 1：2024 年 7 月，上线还是推迟**

| 选项                     | 实际意味着什么                         | 好处                                 | 坏处 / 风险                                                | 谁可能支持        |
| ---------------------- | ------------------------------- | ---------------------------------- | ------------------------------------------------------ | ------------ |
| **A. 7 月 4 日全北美上线**    | 在假期周末把订单、库存、仓储、财务一次切到 SAP       | 结束拖延；开始淘汰遗留系统；团队不再被耗下去；释放「项目成了」的信号 | 用户就绪没被证实；任何一个流程失败都会传到医院；一次切换，出事范围大                     | CEO、实施伙伴（推断） |
| **B. 再推迟一次**           | 再做几个月测试和培训，遗留系统继续跑              | 保护运营；可以补端到端演练和能力验证                 | 成本继续涨；团队疲惫、人才流失；遗留系统风险继续；信号是「还没准备好」；而且**推迟本身不保证能补上差距** | 运营、销售负责人（推断） |
| **C. 分阶段上线**（案例没提，我加的） | 先切一部分：例如先财务、或先一个业务线 / 地区，稳定后再扩大 | 出事范围小，可以在小范围学到问题；第 4 周的 phased 方式  | 新旧系统并行，接口更多、更复杂；总时间更长；寄售库存跨业务线时很难切开（推断）                | 风险导向的人       |

**决策点 2：上线后出问题，怎么办**

| 选项                           | 实际意味着什么                                         | 好处                             | 坏处 / 风险                                                        | 谁可能支持         |
| ---------------------------- | ----------------------------------------------- | ------------------------------ | -------------------------------------------------------------- | ------------- |
| **1. 留在 SAP 上修复（Stabilize）** | 系统继续跑，组建团队找根因、修缺陷、修数据、修接口                       | 保住多年的投入；问题暴露出来才能修；长期是唯一能拿到收益的路 | 每一天不稳定都可能延误手术、让客户不满、报表不准、员工疲惫                                  | Deloitte、技术团队 |
| **2. 临时手工绕过（Workaround）**    | 用电话、表格、人工找库存来处理订单，绕开出问题的系统功能                    | 最快让紧急订单动起来                     | 平行记录；库存和财务控制变弱；问题被掩盖，根因更难找；之后要补录                               | 一线销售、业务经理     |
| **3. 回滚（Roll back）**         | 退回旧系统                                           | 恢复熟悉的流程                        | 切换后的数据要核对、接口要拆、交易要检查重复和丢失；**回滚本身就是一次新的切换**，风险不比上线小；转型清零；时间越久越难 | 一线员工、可能部分业务经理 |
| **4. 修复 + 受控的手工通道**（我的组合）    | 系统继续跑并修复；只对优先订单（例如已排期的手术）开一个有记录、有负责人、有截止日期的手工通道 | 同时保护供货和数据控制；手工通道产生的记录事后能对上     | 要有人严格管理手工通道，防止它变成第二套系统                                         | —             |

### 5.9 🔴 选项比较

|           | 修复       | 手工绕过    | 回滚                           | 修复 + 受控通道  |
| --------- | -------- | ------- | ---------------------------- | ---------- |
| 马上保护手术供货  | 慢        | **最快**  | 慢（回滚需要时间）                    | 快（只针对优先订单） |
| 库存和财务记录可信 | 较好       | 差（平行账）  | 差（要核对两边）                     | 中（通道有记录）   |
| 保住转型投入    | **完全**   | 部分      | 清零                           | **完全**     |
| 动作本身的执行风险 | 中        | 中       | **高**                        | 中          |
| 能找到根因     | 能        | 掩盖问题    | 不能                           | 能          |
| 什么时候选它    | 问题可定位、可修 | 只作为短期补充 | 根本设计错误、短期修不好、错误在扩散，且切换后时间还很短 | 大多数情况      |

*（网页版此处可以改权重和 1–5 分，看哪个方案胜出、什么会改变结论；分数是我的判断，下面是几组权重的结果）*

| 标准                | 留在 SAP 上边跑边修 | 主要靠临时手工流程 | 回滚到旧系统 | 修复 + 只给优先订单开受控的手工通道 |
| ----------------- | ------------ | --------- | ------ | ------------------- |
| 手术要用的植入物和器械马上送到   | 2            | 5         | 2      | 4                   |
| 库存和财务记录可信（不产生平行账） | 4            | 1         | 1      | 3                   |
| 保住多年的转型投入         | 5            | 3         | 1      | 5                   |
| 这个动作本身不会制造新问题     | 3            | 3         | 1      | 3                   |
| 能找出并解决根本原因        | 4            | 1         | 1      | 4                   |

| 权重视角         | 留在 SAP 上边跑边修 | 主要靠临时手工流程 | 回滚到旧系统 | 修复 + 只给优先订单开受控的手工通道 | 得分最高                    |
| ------------ | ------------ | --------- | ------ | ------------------- | ----------------------- |
| 同等重要         | 36           | 26        | 12     | 38                  | **修复 + 只给优先订单开受控的手工通道** |
| 一线销售         | 18           | 31        | 12     | 28                  | **主要靠临时手工流程**           |
| CFO / 审计     | 55           | 28        | 15     | 52                  | **留在 SAP 上边跑边修**        |
| Tornos（我的推断） | 57           | 42        | 20     | 62                  | **修复 + 只给优先订单开受控的手工通道** |

*（网页版此处可以改权重和 1–5 分，看哪个方案胜出、什么会改变结论；分数是我的判断，下面是几组权重的结果）*

| 标准                  | 7 月 4 日全北美上线 | 再推迟一次 | 分阶段上线（我加的） |
| ------------------- | ------------ | ----- | ---------- |
| 短期内医院和手术供货不受影响      | 2            | 5     | 4          |
| 早日摆脱遗留系统、拿到 SAP 的收益 | 5            | 1     | 3          |
| 项目团队和成本：不再拖下去       | 5            | 1     | 2          |
| 出问题时影响范围可控、容易退回     | 1            | 4     | 4          |
| 对内对外的信号：项目终于成了      | 4            | 1     | 3          |

| 权重视角       | 7 月 4 日全北美上线 | 再推迟一次 | 分阶段上线（我加的） | 得分最高             |
| ---------- | ------------ | ----- | ---------- | ---------------- |
| 同等重要       | 34           | 24    | 32         | **7 月 4 日全北美上线** |
| 新 CEO 的压力  | 68           | 32    | 50         | **7 月 4 日全北美上线** |
| 销售和运营负责人   | 23           | 39    | 37         | **再推迟一次**        |
| 看重「出事能收得住」 | 31           | 40    | 43         | **分阶段上线（我加的）**   |

### 5.10 🔴 分析

**框架 1：实施挑战的四个维度（第 1 周 Structure / Complexity / People / Process）**

| 维度                 | Zimmer 的情况                                      |
| ------------------ | ----------------------------------------------- |
| **Structure** 结构   | 合并后两套组织和系统；ERP 要统一各业务单元的处理方式，等于改变谁决定什么、谁看到什么    |
| **Complexity** 复杂度 | 订单、库存、仓储、履约、财务一次切换；寄售库存分散在公司、分销商、客户三处；医疗器械要追踪批次 |
| **People** 人       | 成千上万名员工要用不熟悉的系统；培训只记录出勤；一线说新流程不适合他们服务客户的方式      |
| **Process** 流程     | 新流程按 SAP 的标准设计，可能不符合寄售补货和手术器械周转的实际做法            |

结论：问题主要在 **People** 和 **Process**，而上线决策主要看了技术状态。这正是案例「技术状态只是就绪的一部分」那句话的意思。

**框架 2：项目管理（第 5 周 Managing IT Projects）**

- **Monitoring & Control**：项目一再延期，说明估算和范围控制有问题；但案例没给细节，只能推断。
- **谁有权说「没准备好」**：第 5 周 ICCP 讲变更要有正式的批准；上线也应该有正式的 **go / no-go 标准**（例如：端到端测试通过率、关键用户的能力测评、数据核对误差、回退计划已演练），由 CEO 授权的委员会对照证据决定，而不是靠「再推迟会不会显得很糟」的感觉。

**框架 3：ERP 实施方式（第 4 周 big bang vs phased）**

Zimmer 选择了北美全部流程一次切换，这是 big bang。第 4 周 Hershey、第 5 周 Revlon 都是 big bang 在旺季或在工厂出事的例子。Zimmer 选择假期周末是降低切换期业务量的好做法，但没有改变「所有流程同时切换」的风险结构。

**框架 4：事件响应（本周 IT Security Slide 26）**

上线后出问题，本质上是一个**运营事件**，可以用安全事件响应的六步来管理：

- **Contain**：先保护最关键的订单（手术）不受影响，就是案例说的「保护优先订单」；
- **Eradicate / Recover**：找到根因并修复，而不是只处理症状；
- **Learn**：复盘为什么就绪评估没发现这些问题。  
  「指定一个事件负责人」「记录每个决定」「用带外渠道」同样适用。

**框架 5：为什么回滚通常不是好选项（我的分析）**

回滚听起来是「回到安全状态」，其实是**又一次切换**，而且是没有演练过的切换：上线后产生的订单、发货、库存移动、发票都只在 SAP 里，要迁回旧系统并核对；旧系统和外部（分销商、物流、银行）的接口已经改过，要改回去；员工要再切换一次。时间越长，SAP 里的新数据越多，回滚越难。所以回滚只在两个条件**同时**成立时才合理：① 问题出在新系统的核心设计，短期修不好；② 错误正在扩散到财务报表或患者安全，损害无法控制。案例的事实（管理层说是「实施挑战」、一个季度基本解决）不支持这两个条件。

> **💡 🧠 和 Norsk Hydro（第 5 周）的对照**
>
> Hydro 能拒付赎金、转手工生产，是因为**事先准备**了备份和手工流程。Zimmer 上线后的手工绕过是**临时**出现的（员工在正常流程之外找库存）。如果上线前就设计好「系统出问题时优先订单怎么走」的应急流程并演练过，绕过就不会削弱控制。教训一样：**应急方案要在出事前设计和演练**。

### 5.11 🔴 我的建议

**决策点 2（案例的问题）：修复 + 受控的手工通道，不回滚。**

1. **不回滚**：问题被描述为可以处理的实施挑战，不是核心设计失败；回滚本身是高风险的二次切换，会清零多年的投入，而且随时间越来越难。
2. **系统继续跑，成立一个由 CEO 直接授权的稳定化指挥中心（war room）**：每天按订单类型和地区追踪积压订单、发货时间、数据错误；把每个问题按根因分类（软件缺陷、配置、数据、接口、流程设计、用户），每类指定负责人和修复期限。分类要基于**日志和交易证据**，不是各方的说法。
3. **只给优先订单开受控的手工通道**：已排期手术需要的植入物，由专门小组手工处理；每一笔都有编号、有记录，指定截止日期，系统修好后统一补录并对账。其他订单留在系统里，这样问题才会暴露出来、才能被修。
4. **补用户就绪**：对关键岗位（客服、仓库、财务）做实际操作的能力检查，而不是再上一轮课；安排「超级用户」在现场支援；先修一线说「流程不适合」的地方，能改配置就改配置。
5. **对外沟通**：对医院和销售代表说清楚哪些产品可能延误、优先订单怎么联系；对投资者如实调整指引（实际也是这样做的）。
6. **退出条件**：设定明确的稳定标准（例如订单履约时间、错误率回到上线前水平），达到后关闭手工通道。

**最强的反方（支持回滚或长期手工）**：医疗器械不是普通商品，一台被推迟的手术伤害的是病人，「保住投入」不应该和患者安全放在一起比较；如果诊断发现问题在核心设计（例如 SAP 的库存模型处理不了寄售），修复可能要几个月，每天都在伤害客户。

**我的回应**：患者安全确实优先，所以组合方案里**优先订单先走手工通道**，直接回应了这一点；但回滚并不能更快保护病人：回滚本身要时间，而且切换期间的数据混乱可能让库存更不准。只有当诊断证实是核心设计问题，并且错误在扩散，才改为回滚，而且要越早越好。

**什么会改变答案**：① 根因分析发现是 SAP 无法支持核心业务模式（寄售、批次追踪）；② 错误进入财务报表，可能导致重述或监管问题；③ 稳定化指挥中心运作几周后积压仍在增加；④ 旧系统已经关闭、回滚技术上不可能（那就只剩修复）。

**决策点 1（7 月是否上线）：我会有条件地上线，但不是在缺证据的情况下。**

如果能在上线前补上**最小限度的就绪证据**（关键岗位的端到端演练、数据核对、优先订单的应急流程和回退计划都演练过），就在假期周末上线；如果这些证据拿不到，应该推迟，但推迟要有明确的目标和期限（补哪些证据、几周内），而不是「再等等」。分阶段上线是合理的第三条路，但寄售库存跨业务线、跨地区，切开的成本可能很高（推断）。**事后看**，问题正好出在案例说的用户就绪和流程上，说明当时的 go / no-go 标准偏重技术。

### 5.12 🔴 课上可能怎么问

**1. 为什么 Zimmer Biomet 要上 SAP S/4HANA？**

> 2015 年收购 Biomet 后仍有多套遗留系统，流程分散，看不到统一的订单、库存、履约和财务数据。对靠寄售植入物运作的公司，这意味着看不清产品在哪里、能否用于手术、何时补货或开票。SAP 提供覆盖订单、库存、仓储、履约、财务和报表的单一平台，预期带来标准化、可见性、自动化、更低的库存和运营成本、淘汰遗留系统。但这些收益是上线前的预测。

**2. 2024 年 7 月，再推迟一次的代价是什么？**

> 继续依赖分散的遗留系统；成本增加；项目人员被耗尽；释放「项目还没准备好」的信号，对新 CEO 尤其不利。而且推迟本身不保证能补上就绪的差距。

**3. 为什么说「培训记录」不足以证明用户就绪？**

> 出勤只说明人来过，不说明会做。要看的证据是：员工有没有练过真实的端到端场景，接口失败时仓库能不能恢复，客服能不能分清丢失和延迟的订单，财务能不能核对切换期的交易。没有这些证据，上线出问题时也分不清是软件、配置、流程、数据还是人的问题。

**4. 为什么回滚不是「安全的选项」？**

> 回滚是一次新的、没演练过的切换：上线后产生的数据要迁回旧系统并核对，接口要拆回去，交易要检查重复和丢失；转型清零；时间越久越难。只有在新系统核心设计有问题、短期修不好、错误在扩散时才值得。

**5. 手工绕过的主要风险是什么？怎样降低？**

> 产生平行记录，库存和财务控制变弱；问题被掩盖，根因更难找；之后要补录。降低：只对优先订单开通道，每笔有编号和负责人，设截止日期，系统修好后统一补录和对账。

**6. 各方对原因的说法不同，CEO 怎么找到真相？**

> 不靠任何一方的说法，靠交易和日志证据：把每个问题记录下来，按根因分类（软件缺陷、配置、数据、接口、流程设计、用户），看每一类的数量和影响；用独立于实施伙伴的人（内部审计或第二家顾问）复核；直接去一线看订单是怎么卡住的。

**7. 如果重来，上线前应该做什么不同的事？**

> 定一套 go / no-go 标准，包括业务就绪（关键岗位的能力测评、端到端演练）、数据核对、接口测试和**演练过的回退和应急计划**；考虑分阶段或先试点；事先设计好优先订单（手术）在系统出问题时怎么走；成立有权说「没准备好」的独立委员会。

**English answer template**

> *Zimmer Biomet should keep SAP running and stabilise it, supported by a tightly controlled manual channel for priority orders only, rather than roll back. Rolling back is not a return to safety: it is a second, unrehearsed cutover that would require migrating and reconciling every transaction created since go-live, unwinding interfaces and retraining staff, and it would write off years of investment. Broad manual workarounds would keep urgent orders moving but create parallel records and hide the root causes. I would set up a stabilisation command centre that classifies every issue by root cause — software defect, configuration, data, interface, process design or user readiness — using transaction evidence rather than each group's account, and assigns an owner and deadline to each. Orders for scheduled surgeries would go through a logged manual channel with a clear end date and full reconciliation. This would change only if diagnosis showed a core design flaw that cannot be fixed quickly while errors spread into the financial statements.*

### 5.13 🔴 老师的案例讨论课件：*Zimmer Biomet.pptx*

和 5.11「我的建议」方向一致（继续修 + 受控手工通道，不回滚）；课件补充了**三个选项的完整利弊**、**Rich-Con Steel 反例**、**承诺升级**的提醒和**四种实施陷阱**。

> **✍️ 情境和三个选项（Slides 2–5）（课堂答案）**
>
> **情境**：你是 Ivan Tornos，7 月 4 日上线后的那个周三。一家医院的 CEO 打你私人电话：今天早上排了膝关节手术，需要的**寄售库存**因为履约故障没到；愤怒的客户电话持续了一整周；7 月 4 日上线的 ERP 很不顺。
>
> | 选项                              | 好处                                                           | 坏处                                                                             |
> | ------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------ |
> | **① 继续运行并修复**（SAP S/4HANA 继续跑）  | 保住多年投入和标准化的运营模式；不用核对切换后的数据或拆接口；一套记录，库存和财务控制完整；向员工和客户显示对平台的信心 | 每一天不稳定都可能让客户不满、丢销售；根因不清（缺陷、数据、配置还是用户准备）；让已经被多年延期拖累的团队更疲惫；**可能对一个还没准备好的系统承诺升级** |
> | **② 手工绕过**（紧急订单在系统外处理，等 SAP 稳定） | 马上保护优先订单和医院关系；争取时间诊断真正原因，不必全面倒退；转型继续                         | 形成平行记录，削弱库存和财务控制；手工处理带来追溯和监管风险；对账债越拖越大；临时办法容易变成永久习惯                            |
> | **③ 回滚旧系统**（回到分散的旧环境）           | 恢复员工熟悉的流程；最快恢复可预期的履约；在重建就绪的同时止住对客户的伤害                        | 切换后的数据要核对，检查丢失和重复；旧系统的分散和成本回来，收益推迟；内部和投资者面前信誉严重受损；**回去本身又是一次有风险的系统切换**         |

> **✍️ Rich-Con Steel 和 Zimmer 的决定（Slides 6–8）（课堂答案）**
>
> **Rich-Con Steel**：另一家处境相同的公司，**继续使用**有问题的新系统，最后倒闭：出售了各部门资产，结束五代、140 多年的家族经营；总裁说廉价进口的竞争和新电脑系统的问题导致了出售的决定。→ 继续修也可能失败。
>
> **Zimmer 选择继续修 ERP 的缺陷**，理由：
>
> - 回到旧系统不是永久的解决办法；
> - 几乎每个新系统都有磨合问题；
> - 回到旧系统，哪怕是暂时的，也会造成非常负面的印象。
>
> **反问**：问题到什么程度算太多？这个门槛是不是一直在移动？**Escalated commitment**（承诺升级）：「我们已经花了这么多时间和精力，一定要让它成功」。
>
> **可能的原因**：用户培训不足；系统使用不当；IT 系统不满足业务需求；供应商支持不够；软件 bug；旧数据集成。**限制**：我们不确定真正的原因；Tornos 可能也没时间查清；**决定必须在原因还不明确时做出**。

> **✍️ 本来可以怎么做（Slide 9）（课堂答案）**
>
> **上线前**：
>
> - 先和旧系统**并行运行**，再全面切换；
> - 按**工厂或产品线分阶段**推广，而不是北美一次 big bang；
> - 用**端到端场景**检验用户能力，不只看培训出勤；
> - 先清理和验证迁移的**库存和寄售数据**；
> - 给上线日定明确、可衡量的 **go / no-go 标准**。
>
> **切换和应急**：
>
> - 演练系统停止工作时员工该做什么；
> - 设一个专门修问题的团队，有清楚的问题上报步骤；
> - 请**外部**检查公司是否就绪，不只听实施伙伴的话。

> **✍️ 四种实施陷阱（Slides 10–12）（课堂答案）**
>
> | 类别                 | 陷阱                    | 定义                                      |
> | ------------------ | --------------------- | --------------------------------------- |
> | Progress pitfalls  | **Inertia**           | 所有相关方都**同意**推进之后，实施的决定和活动长期仍没有进展        |
> |                    | **Resistance**        | 因为各方**不同意**这个方案是好主意，所以长期没有进展            |
> | Execution pitfalls | **Mis-specification** | 配置决定做错：应用技术上能运行，但**支持不了**流程执行的需要        |
> |                    | **Misuse**            | 新 IT 上线后用户**使用不当**，包括数据录入不正确或不完整，影响其他任务 |
>
> 最后一张图的两个轴是「**IT 系统的能力**」和「**用户对系统的熟悉程度**」（课件只有轴，没有象限名）。我的解读：系统能力不够偏 mis-specification，用户不熟偏 misuse。

---

# 第三部分 · Disruptive Technologies（课件）

## 6. 🟡 为什么要关心 + 硬盘行业（Slides 2–8）

![课程地图：Disruptive Technologies 在公司边界之外（Managing Technology）](images/dt_02.png)

*课程地图：Disruptive Technologies 在公司边界之外（Managing Technology）（Disruptive Slide 2）*

Slide 2：这个模块讲管理者**主动思考**新兴技术，哪些可以利用、哪些可能颠覆自己的业务。

![Christensen：最好的科技公司失败，恰恰因为它们认真听客户的话](images/dt_03.png)

*Christensen：最好的科技公司失败，恰恰因为它们认真听客户的话（Disruptive Slide 3）*

Slide 3 和 Slide 25 引用 **Clayton M. Christensen**（哈佛商学院教授）的《**The Innovator's Dilemma**》（创新者的窘境，1997）：一些最好的科技公司失败，是因为它们**认真回应了客户**。这句话听起来反直觉，整讲就是在解释它。

> **➕ ➕ 课外补充：Slide 4「Identify this」**
>
> 图上是 IBM 1956 年推出的第一台商用硬盘 **IBM 350 RAMAC** 的磁盘组，50 张 24 英寸的盘片，总共约 5 MB，重约一吨。Slide 6 写的 1953 年是 IBM 开始研发的年份。

Slide 5：**硬盘（HDD，Hard Disk Drive）是科技行业的「果蝇」**。生物学家用果蝇研究遗传，因为它繁殖快、一代代很快就能观察到；硬盘行业技术换代快、数据多，适合研究技术变革。课件先在硬盘行业讲颠覆性技术，再推广到其他行业。

![1976–1995 年 129 家公司进入，109 家失败；1976 年 17 家龙头只剩 1 家](images/dt_06.png)

*1976–1995 年 129 家公司进入，109 家失败；1976 年 17 家龙头只剩 1 家（Disruptive Slide 6）*

| 时间        | 事件                                                                  |
| --------- | ------------------------------------------------------------------- |
| 1953      | 第一台硬盘（研发开始）                                                         |
| 1970      | **OEM**（Original Equipment Manufacturer，原始设备制造商）出现：独立的硬盘厂把硬盘卖给计算机厂商 |
| 1976–1995 | **129 家**公司进入，**109 家**失败                                           |
| 1995      | 1976 年的 **17 家**主导企业只剩 **1 家**                                      |

Slide 7 说明：**硬盘行业只是例子，不是主题**。主题是成熟企业如何受新技术冲击，例如 Generative AI 对多个行业、区块链对金融业、流媒体对有线和网络电视。

---

## 7. 🔴 「技术泥石流」假说被否定（Slides 8–14）

### 7.1 🔴 假说（Slides 8–10）

Slide 6、8 的问题：**为什么硬盘行业失败率这么高？** 第一个假说：

![Technology mudslide hypothesis：技术进步比公司爬得快，地面在往下滑](images/dt_09.png)

*Technology mudslide hypothesis：技术进步比公司爬得快，地面在往下滑（Disruptive Slide 9）*

**Technology Mudslide Hypothesis（技术泥石流假说）**：技术变得太快，公司跟不上。像在泥石流上往上爬：公司在努力改进，但地面（技术）滑得更快。

![容量每年 +35%，体积每年 −35%](images/dt_10.png)

*容量每年 +35%，体积每年 −35%（Disruptive Slide 10）*

证据：硬盘的存储容量每年增长 **35%**，体积每年缩小 **35%**。

> **📌 我的解答：Slide 10「你怎么评价这个行业的变化速度？」**
>
> 非常快。每年 35% 意味着大约每 2.3 年翻一倍（1.35² ≈ 1.82，1.35³ ≈ 2.46）。十年下来容量约是原来的 20 倍（1.35¹⁰ ≈ 20）。所以「跟不上」看起来很合理，这正是假说的吸引力。

### 7.2 🔴 S 曲线、渐进 vs 突破（Slides 11–12）

Slide 11 问：**为什么是「S」曲线？**（这一页的图在导出时是空的。）

**S 曲线**：一种技术的性能随时间（或投入）的变化：开始时进步慢（还在摸索），然后加速（找到方法，大量投入），最后变慢（接近这种技术的物理极限）。画出来像拉长的 S。

> **📌 我的解答：Slide 11「为什么是 S 曲线？」**
>
> - **起步慢**：新技术刚出现时，原理还没完全搞懂，工艺不成熟，投入的人少。
> - **中段快**：方法被验证，投资和人才涌入，每一份投入带来很大的改进。
> - **后段慢**：接近这种技术的**物理极限**（例如某种磁头能读到的最小磁区），每一份投入的回报越来越小。
> - 这时就需要**跳到另一条 S 曲线**（换一种技术），例如铁氧体磁头 → 薄膜磁头 → 磁阻磁头。

![Sustaining technologies：渐进（沿着 S 曲线）和突破（跳到另一条 S 曲线）](images/dt_12.png)

*Sustaining technologies：渐进（沿着 S 曲线）和突破（跳到另一条 S 曲线）（Disruptive Slide 12）*

| 类型                                | 课件原文                                                                             | 中文                     |
| --------------------------------- | -------------------------------------------------------------------------------- | ---------------------- |
| **Sustaining technologies** 持续性技术 | Technologies that improve the product along dimensions mainstream customers want | 沿着**主流客户想要的维度**改进产品的技术 |
| **Incremental** 渐进                | Movement along the existing S-curve; same underlying technology                  | 沿着现有 S 曲线移动；底层技术不变     |
| **Radical** 突破                    | Jump from one S-curve to another; switch to a different technology               | 从一条 S 曲线跳到另一条；换成不同的技术  |

> **⚠️ ⚠️ 最容易混淆：Radical ≠ Disruptive**
>
> 「突破性」（radical）说的是**技术**变化大；「颠覆性」（disruptive）说的是**对谁有用**变了。换一种磁头是很大的技术变化，但只要它让主流客户要的容量变得更大，就仍然是**持续性**技术。

### 7.3 🔴 证据否定了假说（Slides 13–14）

![记录密度：铁氧体 → 薄膜 → 磁阻磁头，在位企业一直跟上了](images/dt_13.png)

*记录密度：铁氧体 → 薄膜 → 磁阻磁头，在位企业一直跟上了（Disruptive Slide 13）*

Slide 13 的数据（面记录密度，单位按课件标注；从 pptx 图表读出）：

| 年份                     | 1975 | 1980 | 1985 | 1990 | 1991 | 1993 | 1995 |
| ---------------------- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| 铁氧体磁头 Ferrite-oxide    | 1    | 2.8  | 9.5  | 30   | 33   | —    | —    |
| 薄膜磁头 Thin-film         | —    | —    | 20   | 55   | 130  | 165  | 390  |
| 磁阻磁头 Magneto-resistive | —    | —    | —    | —    | 130  | 300  | 650  |

研究者很惊讶地发现：**即使技术变化很快，公司也很善于跟上**。每次换磁头（突破性的持续性技术），领先的在位企业都跟上了。

![公司不是因为变化太快而失败：技术泥石流假说被否定](images/dt_14.png)

*公司不是因为变化太快而失败：技术泥石流假说被否定（Disruptive Slide 14）*

Slide 14：**公司失败不是因为变化速度**，假说要被否定。**那它们为什么失败？**

---

## 8. 🔴 8 英寸 vs 5.25 英寸（Slides 15–23）

### 8.1 🔴 哪个技术更好？（Slide 15）

![8 英寸 vs 5.25 英寸硬盘的五项指标](images/dt_15.png)

*8 英寸 vs 5.25 英寸硬盘的五项指标（Disruptive Slide 15）*

| 指标                    | 8 英寸（成熟技术）        | 5.25 英寸（新技术）       | 谁好         |
| --------------------- | ----------------- | ------------------ | ---------- |
| 容量 Capacity (MB)      | 60                | 10                 | 8 英寸       |
| 体积 Size (cu inch)     | 566               | 150                | 5.25 英寸    |
| 重量 Weight (lb)        | 21                | 6                  | 5.25 英寸    |
| 访问时间 Access time (ms) | 30                | 160                | 8 英寸（越小越快） |
| 每 MB 成本 Cost/MB       | $50               | $200               | 8 英寸       |
| 每台价格（推断）              | 60 × $50 = $3,000 | 10 × $200 = $2,000 | 5.25 英寸    |

> **📌 我的解答：Slide 15「哪个技术更好？」**
>
> **取决于谁在用**。对小型机厂商最在乎的容量、速度和每 MB 成本，8 英寸全面领先。对一个要放在桌上的小电脑，体积、重量和**整台的价格**更重要，5.25 英寸更好。「更好」不是技术的属性，而是**技术和客户需求的匹配**。这是整讲的关键。

### 8.2 🔴 主流客户拒绝了它（Slides 16–17）

![8 英寸厂商都能做 5.25 英寸，它们试着卖给自己的客户：小型机厂商](images/dt_16.png)

*8 英寸厂商都能做 5.25 英寸，它们试着卖给自己的客户：小型机厂商（Disruptive Slide 16）*

Slide 16：所有 8 英寸厂商都掌握 5.25 英寸技术，因为它相对简单。8 英寸硬盘主要用在**小型机（minicomputer）**上，于是 8 英寸厂商把 5.25 英寸拿去给自己的客户（小型机厂商）看。

**小型机**：1970–80 年代介于大型机（mainframe）和个人电脑之间的计算机，例如 DEC 的 VAX，冰箱大小，供企业部门和大学使用。

![小型机厂商嫌 5.25 英寸容量小、慢、每 MB 贵；8 英寸厂商取消了 5.25 英寸的研发](images/dt_17.png)

*小型机厂商嫌 5.25 英寸容量小、慢、每 MB 贵；8 英寸厂商取消了 5.25 英寸的研发（Disruptive Slide 17）*

> **📌 我的解答：Slide 16「小型机厂商会怎么决定？」**
>
> **拒绝**。他们的客户要更大的容量、更快的速度、更低的每 MB 成本，5.25 英寸在这三项上全都更差；小型机不缺空间，体积小没有用。所以 8 英寸厂商**听了客户的话**，取消了 5.25 英寸的后续研发（Slide 17）。这个决定在当时完全理性：把研发投给客户要的东西，利润更高。

### 8.3 🔴 新兴市场接受了它（Slide 18）

![新进入者 Seagate 把 5.25 英寸卖给新兴的微型计算机（PC）市场](images/dt_18.png)

*新进入者 Seagate 把 5.25 英寸卖给新兴的微型计算机（PC）市场（Disruptive Slide 18）*

**Seagate**（新进入者）把 5.25 英寸硬盘卖给刚出现的**微型计算机（microcomputer，也就是 PC）**市场。

> **📌 我的解答：Slide 18「为什么 PC 厂商喜欢 5.25 英寸？」**
>
> PC 要放在桌上，要便宜，卖给个人和小企业：**体积小**才放得进机箱，**重量轻**，**整台价格低**才能让 PC 卖得便宜。10 MB 对当时的 PC 来说已经够用。对 PC 厂商来说，8 英寸的大容量是用不上还要付钱的东西。**同一个技术，在一个市场是缺点，在另一个市场是优点**。

### 8.4 🔴 供给 vs 需求的轨迹（Slides 19–21）

![实线 = 技术供给（硬盘的平均容量），虚线 = 市场需求（中等价位电脑的硬盘容量）](images/dt_19.png)

*实线 = 技术供给（硬盘的平均容量），虚线 = 市场需求（中等价位电脑的硬盘容量）（Disruptive Slide 19）*

Slide 19 的四条线：

- **8-inch drives（实线）**：8 英寸硬盘平均容量的变化 = **技术供给**；
- **Minicomputer demand（虚线）**：中等价位小型机上装的硬盘容量 = **需求**；
- **5.25-inch drives** 和 **Desktop PC demand** 同理。

![8 英寸技术每年 +40%，小型机需求每年 +25%，5.25 英寸技术每年 +50%](images/dt_20.png)

*8 英寸技术每年 +40%，小型机需求每年 +25%，5.25 英寸技术每年 +50%（Disruptive Slide 20）*

Slide 20 的关键数字：**8 英寸技术每年 +40%**、**小型机需求每年 +25%**、**5.25 英寸技术每年 +50%**。红圈是 5.25 英寸的容量追上小型机需求的位置。

两件事同时在发生：

1. **在位者「过度供给」**：8 英寸技术进步（40%）快于客户需求（25%），客户得到的容量越来越多于他们需要的；多出来的部分，客户不再愿意多付钱。
2. **新进入者从下面追上来**：5.25 英寸进步（50%）快于小型机需求（25%），总有一天会「够用」。

*（网页版此处可以拖动四条线的年增长率和起点，看 5.25 英寸硬盘什么时候「够」小型机用；起点是从 Slide 19 的图上目测的假设，下面是三个预设）*

**Slide 20 的数字**：8 英寸技术每年 +40%，小型机需求每年 +25%，5.25 英寸技术每年 +50%。起点是从 Slide 19 的图上目测的（假设）。5.25 英寸在 1987 年前后追上小型机需要的容量，这就是图上红圈的位置。

| 容量 MB                  | 1978 | 1980 | 1982 | 1984 | 1986 | 1988 | 1990  |
| ---------------------- | ---- | ---- | ---- | ---- | ---- | ---- | ----- |
| 8 英寸硬盘（供给）（40% / 年）    | 25.0 | 49.0 | 96.0 | 188  | 369  | 723  | 1,417 |
| 小型机需求（25% / 年）         | 20.0 | 31.3 | 48.8 | 76.3 | 119  | 186  | 291   |
| 5.25 英寸硬盘（供给）（50% / 年） | —    | 8.0  | 18.0 | 40.5 | 91.1 | 205  | 461   |
| 台式 PC 需求（25% / 年）      | —    | 5.0  | 7.8  | 12.2 | 19.1 | 29.8 | 46.6  |

**约 1987 年，5.25 英寸硬盘对小型机厂商来说「够用了」**。这一年 8 英寸硬盘提供的容量是小型机实际需要的 3.7 倍：在位者多给的性能客户不再付钱，于是体积、重量、单价这些新技术本来就占优的维度变成了购买理由（Slide 21）。等两条线相交时，新进入者已经在 PC 市场积累了好几年的规模和经验，在位者再反应已经晚了。

**新技术进步慢一点**：如果 5.25 英寸每年只进步 30%，它和小型机需求之间的差距要很多年才合上（每年只追 4%），到 1995 年也够不着：在小型机市场上它对 8 英寸构不成威胁，只能留在 PC 市场。

| 容量 MB                  | 1978 | 1980 | 1982 | 1984 | 1986 | 1988 | 1990  |
| ---------------------- | ---- | ---- | ---- | ---- | ---- | ---- | ----- |
| 8 英寸硬盘（供给）（40% / 年）    | 25.0 | 49.0 | 96.0 | 188  | 369  | 723  | 1,417 |
| 小型机需求（25% / 年）         | 20.0 | 31.3 | 48.8 | 76.3 | 119  | 186  | 291   |
| 5.25 英寸硬盘（供给）（30% / 年） | —    | 8.0  | 13.5 | 22.8 | 38.6 | 65.3 | 110   |
| 台式 PC 需求（25% / 年）      | —    | 5.0  | 7.8  | 12.2 | 19.1 | 29.8 | 46.6  |

**到 1995 年都没有交叉：在主流市场不构成颠覆**。新技术留在新兴市场。只要它的进步速度不超过主流客户需求的增长，在位者听客户的话就是对的。

**主流需求涨得一样快**：如果小型机厂商每年要的容量也涨 50%，5.25 英寸永远追不上：主流客户一直需要旧技术的性能，就不会被颠覆。颠覆的前提是「技术进步快于客户需求的增长」。

| 容量 MB                  | 1978 | 1980 | 1982 | 1984 | 1986 | 1988  | 1990  |
| ---------------------- | ---- | ---- | ---- | ---- | ---- | ----- | ----- |
| 8 英寸硬盘（供给）（40% / 年）    | 25.0 | 49.0 | 96.0 | 188  | 369  | 723   | 1,417 |
| 小型机需求（50% / 年）         | 20.0 | 45.0 | 101  | 228  | 513  | 1,153 | 2,595 |
| 5.25 英寸硬盘（供给）（50% / 年） | —    | 8.0  | 18.0 | 40.5 | 91.1 | 205   | 461   |
| 台式 PC 需求（25% / 年）      | —    | 5.0  | 7.8  | 12.2 | 19.1 | 29.8  | 46.6  |

**到 1995 年都没有交叉：在主流市场不构成颠覆**。新技术留在新兴市场。只要它的进步速度不超过主流客户需求的增长，在位者听客户的话就是对的。

![够用之后：体积小、单价低、重量轻成为购买理由，小型机厂商开始换用 5.25 英寸](images/dt_21.png)

*够用之后：体积小、单价低、重量轻成为购买理由，小型机厂商开始换用 5.25 英寸（Disruptive Slide 21）*

Slide 21：5.25 英寸的容量「**good enough（够用）**」之后，和 8 英寸**直接竞争**。它的体积小、单价低、重量轻变成了优势，小型机厂商开始用 5.25 英寸取代 8 英寸，**Shugart、Priam 等 8 英寸厂商开始失败**。

### 8.5 🔴 在位者为什么不反应（Slide 22）

> **📌 我的解答：Slide 22「为什么 8 英寸厂商没有回应 5.25 英寸的威胁？」**
>
> 1. **客户不要**：最好的客户明确拒绝了 5.25 英寸。资源分配跟着客户走，听客户的话是好管理。
> 2. **市场太小、利润太低**：早期 PC 市场规模小、不确定，单价和毛利都低。对一家大公司，它不能满足增长目标；所有内部 business case 都会把钱投给现有客户的下一代产品。
> 3. **看不出威胁**：在当时的数据里，5.25 英寸在客户在乎的每一项上都更差，「忽视它」是对当时数据的正确解读（附录 Slide 34 对 Netflix 也这么说）。
> 4. **成本结构和组织不匹配**：8 英寸厂商的销售队伍、渠道、成本结构是为高价、大客户设计的，做不了低价、量大的 PC 生意。
> 5. **等到能看清时已经太晚**：两条线相交时，新进入者已经在 PC 市场积累了几年的规模和经验，成本更低。
>
> 关键：**这些都是理性的决定，所以这叫「窘境」（dilemma）**，不是愚蠢。

### 8.6 🔴 一再重复的模式（Slide 23）

![14 英寸 → 8 英寸 → 5.25 英寸 → 3.5 英寸 → 2.5 英寸，每一代都颠覆上一代](images/dt_23.png)

*14 英寸 → 8 英寸 → 5.25 英寸 → 3.5 英寸 → 2.5 英寸，每一代都颠覆上一代（Disruptive Slide 23）*

| 尺寸      | 主要市场            |
| ------- | --------------- |
| 14 英寸   | 大型机（mainframe）  |
| 8 英寸    | 小型机             |
| 5.25 英寸 | 台式 PC           |
| 3.5 英寸  | 便携电脑（portables） |
| 2.5 英寸  | 笔记本（notebooks）  |

颠覆在硬盘行业是**常态**。而且**「颠覆性」是相对的**：8 英寸对 14 英寸是颠覆性的，5.25 英寸对 8 英寸是颠覆性的。

---

## 9. 🔴 颠覆性 vs 持续性技术（Slides 24–26）

![Disruptive vs sustaining：两条截然不同的技术进步路径](images/dt_24.png)

*Disruptive vs sustaining：两条截然不同的技术进步路径（Disruptive Slide 24）*

|       | **Disruptive technologies** 颠覆性技术 | **Sustaining technologies** 持续性技术 |
| ----- | --------------------------------- | --------------------------------- |
| 主流客户  | **忽视**它们：初期性能更差                   | 沿着主流客户要的维度改进产品                    |
| 谁看重   | **新兴市场**可能看重                      | 现有市场                              |
| 谁主导开发 | 常常是**新进入者**                       | **在位企业**                          |
| 利润    | 常常利润低                             | —                                 |
| 类型    | —                                 | 渐进或突破                             |

*（网页版此处是点选练习：这是持续性技术（渐进 / 突破）还是颠覆性技术？；下表是全部题目和答案）*

| 挑战                                                                | 答案                       | 理由                                                       |
| ----------------------------------------------------------------- | ------------------------ | -------------------------------------------------------- |
| 薄膜磁头（thin-film heads）取代铁氧体磁头，8 英寸硬盘的记录密度更高                        | **持续性 · 突破 Radical**     | 换了一种底层技术，跳到新的 S 曲线；但改进的是主流客户本来就要的容量，所以仍是持续性（Slide 12、13） |
| 5.25 英寸硬盘：容量只有 10 MB、慢、每 MB 更贵，但小、轻、单价低，先卖给刚出现的 PC 厂商             | **颠覆性 Disruptive**       | 主流客户（小型机厂商）眼里更差，只有新兴市场看重它的体积和价格（Slide 15–18、24）          |
| 同一种磁头工艺下，每年把记录密度提高一点                                              | **持续性 · 渐进 Incremental** | 沿着现有 S 曲线往上爬，底层技术没变（Slide 12）                            |
| 2007 年 Netflix「Watch Now」：约 1,000 部片子、低于 DVD 画质、只能在 Windows PC 上看 | **颠覆性 Disruptive**       | 在有线电视客户在乎的每一项上都更差，在位者理性地忽视它（附录 Slide 34）                 |
| 有线电视把模拟信号换成数字信号，频道更多、画质更好                                         | **持续性 · 突破 Radical**     | 换了技术，但改进的是现有客户要的维度：频道和画质                                 |
| 有线电视在套餐里加更多 HD 频道                                                 | **持续性 · 渐进 Incremental** | 现有客户要求的「更多频道、更好画质」，沿原来的轨迹改进（附录 Slide 33）                 |
| 早期数码相机：像素低、画质不如胶片，但不用买胶卷、拍完马上能看                                   | **颠覆性 Disruptive**       | 主流摄影用户嫌画质差；先被看重方便和成本的新用户接受，再一路追上（课外例子）                   |
| 磁阻磁头（magneto-resistive heads）在 1990 年代取代薄膜磁头                      | **持续性 · 突破 Radical**     | 又一次换技术跳到新曲线，在位厂商照样跟上了（Slide 13）                          |
| 8 英寸硬盘厂把产品容量从 60 MB 做到 100 MB                                     | **持续性 · 渐进 Incremental** | 在原有技术上继续满足小型机客户要的更大容量                                    |
| 最初写得不如专业文案、但几乎免费的 AI 写作工具，先被小商家和个人用来写商品描述                         | **颠覆性 Disruptive**       | 低端市场先用起来、性能比主流方案差但便宜，是颠覆的典型起点（推断：能不能颠覆取决于它进步得够不够快）       |

> **🎯 🎯 判断是否「颠覆性」的三个问题**
>
> 1. 在**主流客户最在乎的维度**上，它现在是不是更差？
> 2. 它是不是在**另一个维度**（便宜、方便、小、简单）上更好，并且有一个**新兴或低端市场**看重这个维度？
> 3. 它的进步速度是不是**快于主流客户需求的增长**，有一天会「够用」？
>
> 三个都是「是」，才是 Christensen 意义上的颠覆。只是「新」或「技术很厉害」不算。

> **📌 我的解答：Slide 26「你能想到哪些可能颠覆一个业务的技术？」**
>
> | 技术            | 被颠覆的业务                   | 为什么符合（三个问题）                                             |
> | ------------- | ------------------------ | ------------------------------------------------------- |
> | 流媒体           | 有线电视、DVD 租赁（Blockbuster） | 最初片少、画质差、只能在 PC 上看；但方便、便宜；进步很快（附录）                      |
> | 数码相机 → 手机相机   | 胶卷（Kodak）→ 卡片相机          | 最初画质差；不用胶卷、马上能看；越来越好                                    |
> | 云计算 / SaaS    | 本地部署的企业软件                | 最初功能少、不能定制；但便宜、不用 IT 团队，先被中小企业采用（第 3 周）                 |
> | Generative AI | 翻译、文案、客服外包、初级编程          | 最初质量不稳定；几乎免费、即时；进步速度很快（课件 Slide 7 提到）                   |
> | 区块链 / 稳定币     | 跨境汇款、清算                  | 最初慢、波动大、监管不清；但跨境转账便宜、无需银行账户（课件 Slide 7 提到，是否会颠覆仍有争议）    |
> | 电动车（早期）       | 燃油车                      | 续航短、贵；但对短途通勤够用，进步快（有争议：特斯拉从高端切入，不完全是 Christensen 的低端颠覆） |

---

## 10. 🔴 怎么应对颠覆性创新（Slides 27–30）

![三种策略：内部变革、独立子公司、收购](images/dt_27.png)

*三种策略：内部变革、独立子公司、收购（Disruptive Slide 27）*

| 策略                                             | 课件原文                                                          | 例子                                                                              | 难点（我的解答）                                                                     |
| ---------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **1. Making internal change** 内部变革             | Changing internal processes and values                        | **Micropolis**：8 英寸厂商离开核心市场去做 5.25 英寸（Slide 28）                                 | 课件：改变公司的流程和价值观很难。新业务的利润低，会被高利润的老业务挤掉资源；销售团队不愿卖低价产品                           |
| **2. Setting up independent subsidiary** 独立子公司 | The independent subsidiary develops the disruptive innovation | **IBM** 为 PC 设立独立部门；**Disney** 为流媒体做 Disney+；**GM** 为自动驾驶设 **Cruise**（Slide 29） | 子公司有自己的成本结构、客户和决策，不受母公司毛利标准约束；但要防止母公司「保护老业务」时把它收回来，而且可能自相残杀（cannibalisation） |
| **3. Acquiring the company** 收购                | Acquiring the company developing disruptive innovation        | **Apple** 收购 **Siri**；**Google** 收购 **YouTube、Waze、DeepMind、Android**（Slide 30） | 买得贵；整合后被母公司的流程「同化」，失去原来的优势；要能早早看出哪个公司值得买                                     |

![Micropolis：内部变革](images/dt_28.png)

*Micropolis：内部变革（Disruptive Slide 28）*

![独立子公司的尝试：Disney → Disney+、IBM → PC、GM → Cruise](images/dt_29.png)

*独立子公司的尝试：Disney → Disney+、IBM → PC、GM → Cruise（Disruptive Slide 29）*

![收购：Apple → Siri；Google → YouTube、Waze、DeepMind、Android](images/dt_30.png)

*收购：Apple → Siri；Google → YouTube、Waze、DeepMind、Android（Disruptive Slide 30）*

> **➕ ➕ 课外补充：这几个例子后来怎样**
>
> - **Micropolis** 转型成功地做了 5.25 英寸，但 CEO 说转型耗尽了管理层的精力；公司后来在 3.5 英寸的转换中落后，1990 年代被收购（Christensen 书中的例子）。
> - **IBM PC**（1981）在佛罗里达的独立团队开发，用外购的 Intel 芯片和 Microsoft 操作系统，很快成功；但也正因为用的是外部标准部件，兼容机厂商很快抢走了市场。
> - **Cruise**：GM 2016 年收购这家创业公司后作为子公司运营（所以也可以说是「收购 + 子公司」）；2023 年发生事故后暂停运营，2024 年 GM 宣布不再资助其 robotaxi 业务。课件标题写的是「Attempts」，说明独立子公司不保证成功。
> - **Disney+** 的代价见附录（第 11 节）。

*（网页版此处是点选练习：这属于应对颠覆性技术的哪一种策略？；下表是全部题目和答案）*

| 挑战                                        | 答案                                   | 理由                                                    |
| ----------------------------------------- | ------------------------------------ | ----------------------------------------------------- |
| Micropolis 离开 8 英寸的核心市场，整个公司转去做 5.25 英寸硬盘 | **1 · 内部变革 Internal change**         | 用原来的组织改流程和价值观，课件说这很难（Slide 28）                        |
| Apple 收购 Siri                             | **3 · 收购 Acquisition**               | 买下正在做新技术的公司（Slide 30）                                 |
| IBM 在远离总部的地方设独立部门做个人电脑                    | **2 · 独立子公司 Independent subsidiary** | 让新业务有自己的成本结构和决策（Slide 29）                             |
| Google 收购 YouTube                         | **3 · 收购 Acquisition**               | Slide 30                                              |
| Disney 另设一个独立的流媒体业务做 Disney+              | **2 · 独立子公司 Independent subsidiary** | Slide 29；附录 Slide 40 显示它亏了几年才赚钱                       |
| 一家银行要求现有分行团队、按现有 KPI 去推一个低利润的手机银行业务       | **1 · 内部变革 Internal change**         | 在原组织内部做，新业务要和高利润的老业务争资源，这正是内部变革难的原因（推断）               |
| Google 收购 Waze 和 DeepMind                 | **3 · 收购 Acquisition**               | Slide 30                                              |
| GM 让 Cruise 作为独立子公司开发自动驾驶                 | **2 · 独立子公司 Independent subsidiary** | Slide 29 的例子（课外：Cruise 原是 GM 2016 年收购的创业公司，之后作为子公司运营） |
| Google 收购 Android                         | **3 · 收购 Acquisition**               | Slide 30                                              |

---

## 11. 🟡 附录：流媒体 vs 付费电视（Slides 32–40）

课件附录用一个当代例子重复硬盘的故事：**理论才是重点，案例只是载体**；流媒体 vs 有线电视在过去二十年里完整走了一遍 Christensen 的弧线，而且还在继续。

**2007 年：在位者看起来无法被击败（Slide 33）**

![2007 年付费电视接近顶峰，在客户提到的每一项上都在进步](images/dt_33.png)

*2007 年付费电视接近顶峰，在客户提到的每一项上都在进步（Disruptive Slide 33）*

| 付费电视的顶峰                  | 主流客户要什么                 |
| ------------------------ | ----------------------- |
| 2010 年前后约 1.05 亿美国付费电视家庭 | 套餐里更多频道                 |
| 几百个打包频道，HD 频道越来越多        | 客厅电视上更好的画质              |
| 独家直播体育和首播节目              | 准时可靠的直播体育               |
| 每个用户的收入高而稳定              | 有线电视在这些方面都在变好：**持续性**轨迹 |

**新进入者确实更差（Slide 34）**

![Netflix Watch Now（2007 年 1 月 16 日）：确实更差，在位者忽视它是理性的](images/dt_34.png)

*Netflix Watch Now（2007 年 1 月 16 日）：确实更差，在位者忽视它是理性的（Disruptive Slide 34）*

| 实际推出的东西                                      | 在位者为什么不在乎                   |
| -------------------------------------------- | --------------------------- |
| 约 1,000 部流媒体片，而 Netflix 自己的 DVD 片库约 70,000 部 | 在有线电视用户在乎的每一项上都更差           |
| 最低 1 Mbps，低于 DVD 画质；没有 HD 计划                 | 没有直播体育、没有套餐、没有机顶盒           |
| 只能在 Windows PC 上看，不能在电视上播                    | 只有被电脑拴住的少数尝鲜者               |
| 限量：$5.99 套餐每月只能看 6 小时                        | 根据 2007 年的数据，**理性地忽视它是正确的** |

**看轨迹，不看快照（Slides 35–37）**

Slide 35（图在导出时为空，数据从 pptx 读出）：2021 年 5 月到 2025 年 5 月，占美国电视收看时间份额的**相对变化**：流媒体 **+71%**、广播电视 **−21%**、有线电视 **−39%**。机制：新进入者进步的速度快于市场需求的增长；有线电视没有变差，是被超越了；等两条线相交时，反应的窗口已经关闭。

Slide 36（Nielsen The Gauge，占美国电视总收看时间的份额，%）：

|                | 2022 年 5 月 | 2023 年 5 月 | 2024 年 5 月 | 2025 年 5 月 |
| -------------- | ---------- | ---------- | ---------- | ---------- |
| 流媒体 Streaming  | 31.9       | 36.4       | 38.8       | **44.8**   |
| 有线电视 Cable     | 36.5       | 31.1       | 28.2       | 24.1       |
| 广播电视 Broadcast | 24.4       | 22.8       | 22.3       | 20.1       |

流媒体在 2022 年 5 月到 2023 年 5 月之间超过有线电视，更早之前已超过广播电视。注意：Nielsen 2023 年改了流媒体的统计方法，前后不完全可比。

![2025 年 5 月：流媒体 44.8% 首次超过广播 + 有线的总和 44.2%](images/dt_37.png)

*2025 年 5 月：流媒体 44.8% 首次超过广播 + 有线的总和 44.2%（Disruptive Slide 37）*

Slide 37：2025 年 5 月，流媒体 **44.8%**，首次超过广播（20.1%）+ 有线（24.1%）之和 **44.2%**；YouTube 一家就占 **12.5%**。2025 年 12 月流媒体达到纪录 **47.5%**，同月有线电视跌到 **20.2%**，首次低于广播（21.4%）。

**衰退是可以测量的（Slide 38）**

![付费电视用户流失；Blockbuster 从顶峰到破产](images/dt_38.png)

*付费电视用户流失；Blockbuster 从顶峰到破产（Disruptive Slide 38）*

| 付费电视用户                        | Blockbuster                                     |
| ----------------------------- | ----------------------------------------------- |
| 2023 年底美国最大几家运营商共 7,130 万用户   | 2004 年顶峰：9,094 家店、84,300 名员工                    |
| 2023 年净流失约 500 万，2022 年 460 万 | 2010 年营收 32.4 亿美元，净亏损 2.68 亿美元                  |
| 五年流失超过 2,000 万                | 2010 年 9 月申请破产保护（Chapter 11）；2014 年 1 月最后的直营店关闭 |

**为什么在位者没有反应（Slide 39）**：和 8 英寸硬盘厂一样的三个机制。

![他们听了客户的话 · 利润率的算术 · 资产基础](images/dt_39.png)

*他们听了客户的话 · 利润率的算术 · 资产基础（Disruptive Slide 39）*

| 机制                        | 内容                                                           | 对应硬盘的故事         |
| ------------------------- | ------------------------------------------------------------ | --------------- |
| **They listened** 听了客户    | 最好的客户要更多频道和更好的体育，不要 1,000 部只能在 PC 上看的片子                      | 小型机厂商拒绝 5.25 英寸 |
| **The margin math** 利润率算术 | 频道分成费和套餐的经济账远大于早期流媒体收入；用低利润服务蚕食高利润套餐，任何内部 business case 都通不过 | PC 市场小、利润低      |
| **The asset base** 资产基础   | 机顶盒、地区特许经营、频道转播协议和体育转播权；让它们称霸的资产恰恰是它们放不下的                    | 为小型机客户建的销售和成本结构 |

**他们确实反应了，但晚而且贵（Slide 40）**

![Disney+：反应是可能的，代价是六年和数十亿美元的亏损](images/dt_40.png)

*Disney+：反应是可能的，代价是六年和数十亿美元的亏损（Disruptive Slide 40）*

| 反应                                               | 代价                                             |
| ------------------------------------------------ | ---------------------------------------------- |
| Disney+ 2019 年 11 月推出，**比 Netflix 开始做流媒体晚 12 年** | Disney 的直接面向消费者（DTC）部门 FY2022 经营亏损约 **40 亿美元** |
| 首 24 小时 1,000 万注册；2020 年 4 月 5,000 万             | FY2025 实现 **+13.3 亿美元**经营利润，营收 246 亿美元         |
| FY2022 第三季度顶峰 1.642 亿用户；FY2025 第四季度 1.316 亿      | **六年**和数十亿亏损才在新模式里盈利                           |

> **💡 🧠 附录的一句话**
>
> 在位者**没有变差**，是被一条**更陡的曲线**超越了。等到数据能说服内部 business case 的时候，窗口已经关闭；能反应，但代价是数十亿美元和好几年。

---

## 12. 🔴 放在一起：本周的三个话题

|        | IT Security        | Zimmer Biomet              | Disruptive Technologies |
| ------ | ------------------ | -------------------------- | ----------------------- |
| 核心问题   | 有限的钱先挡哪些风险         | 什么时候冒险切换，出事后怎么止损           | 要不要为今天还很差的技术牺牲今天的好客户    |
| 不确定性   | 攻击何时、多频繁（ARO）      | 用户是否就绪、问题根因                | 新技术会不会、何时「够用」           |
| 理性的陷阱  | 「我们太小不会被盯上」「有补丁就行」 | 「再推迟成本太高」「培训都上过了」          | 「客户不要」「利润太低」            |
| 证据     | ALE 区间、检测时间、演练结果   | 端到端演练、能力测评、交易日志            | 两条轨迹的斜率，而不是某一年的快照       |
| 管理者该做的 | 按顺序建设、事先约定授权、演练    | go / no-go 标准、受控的应急通道、独立诊断 | 独立子公司或收购，给新业务不同的考核标准    |

> **🎯 🎯 期末短案例的通用结构**
>
> 1. **诊断**：区分症状和根本原因（Zimmer：延误是症状，就绪标准只看技术是原因；硬盘：失败是症状，资源分配跟着现有客户走是原因）。
> 2. **框架**：说出用的是哪一个（Slide 23 四个行动领域、Slide 24 ALE、Slide 25 成熟度阶梯、Slide 26 事件响应；Christensen 的三个问题和三种应对；第 1 周 Structure / Complexity / People / Process；第 4 周 big bang vs phased）。
> 3. **选项**：至少两个，说清代价和风险，给比较表。
> 4. **建议**：明确、有条件（「如果……就……」）。
> 5. **反方**：最强的反对理由和你的回应。

---

## 🔴 综合速查表

| 缩写 / 术语                               | 全称                                                                          | 一句话                                    |
| ------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------- |
| **Zero-day**                          | —                                                                           | 厂商还没有补丁的漏洞                             |
| **CVE**                               | Common Vulnerabilities and Exposures                                        | 公开漏洞的统一编号                              |
| **Skimmer**                           | —                                                                           | 嵌在结账页面里偷卡号的脚本                          |
| **Social engineering**                | 社会工程                                                                        | 骗人交出凭证或执行操作，而不是攻击技术漏洞                  |
| **DDoS**                              | Distributed Denial of Service                                               | 用大量设备同时请求，把服务挤垮                        |
| **RaaS**                              | Ransomware-as-a-Service                                                     | 租用勒索软件工具，不需要技术                         |
| **MFA**                               | Multi-Factor Authentication                                                 | 密码之外再加一个验证因素                           |
| **Zero Trust**                        | —                                                                           | 没有「内部」，每个请求都验证、授权、记录                   |
| **Least privilege**                   | 最小权限                                                                        | 只给完成工作所需的最少权限，时间也尽量短                   |
| **UBA**                               | User Behavioural Analytics                                                  | 发现行为异常的账号                              |
| **SOAR**                              | Security Orchestration, Automation and Response                             | 把响应步骤做成自动化剧本                           |
| **Breach & attack simulation**        | —                                                                           | 持续模拟攻击自己，验证控制有效                        |
| **Red team**                          | 红队                                                                          | 扮演攻击者测试防御                              |
| **Tabletop exercise**                 | 桌面演练                                                                        | 按假想剧本讨论每一步谁做什么                         |
| **Out-of-band**                       | 带外                                                                          | 用和被攻击系统无关的渠道沟通或确认                      |
| **SLE / ARO / ALE**                   | Single Loss Expectancy / Annual Rate of Occurrence / Annual Loss Expectancy | SLE × ARO = ALE                        |
| **ROSI**                              | Return on Security Investment                                               | (避免的损失 − 控制成本) ÷ 控制成本                  |
| **GDPR**                              | General Data Protection Regulation                                          | 欧盟数据保护条例，泄露 72 小时内通知                   |
| **Cap. 653**                          | 香港《保护关键基础设施（电脑系统）条例》                                                        | 2026 年 1 月 1 日起，严重事件 12 小时、其他 48 小时内报告 |
| **NIST SP 800-61 / 800-207**          | —                                                                           | 美国的事件响应指南 / Zero Trust 架构标准            |
| **ERP**                               | Enterprise Resource Planning                                                | 一个数据库整合核心流程                            |
| **SAP S/4HANA**                       | —                                                                           | SAP 的新一代 ERP                           |
| **Go-live / Cutover**                 | —                                                                           | 新系统正式启用 / 从旧系统切换的过程                    |
| **Rollback / Workaround**             | —                                                                           | 退回旧系统 / 用手工临时代替系统功能                    |
| **Order-to-cash**                     | —                                                                           | 接单 → 发货 → 开票 → 收款                      |
| **Consignment**                       | 寄售                                                                          | 产品放在客户处，用了才算卖出                         |
| **Guidance**                          | 业绩指引                                                                        | 上市公司对全年业绩的预测                           |
| **Go / no-go criteria**               | —                                                                           | 事先约定的上线标准                              |
| **S-curve**                           | —                                                                           | 一种技术的性能：起步慢、中段快、接近极限后变慢                |
| **Sustaining（incremental / radical）** | 持续性（渐进 / 突破）                                                                | 沿主流客户要的维度改进；同一技术 / 换技术                 |
| **Disruptive technology**             | 颠覆性技术                                                                       | 主流客户眼里更差、新兴市场看重、进步快于需求                 |
| **Technology mudslide hypothesis**    | 技术泥石流假说                                                                     | 「技术变得太快跟不上」，被硬盘数据否定                    |
| **OEM**                               | Original Equipment Manufacturer                                             | 把部件卖给整机厂商的制造商                          |
| **Incumbent / Entrant**               | 在位企业 / 新进入者                                                                 | —                                      |
| **Cannibalisation**                   | 自相残杀                                                                        | 新产品抢走自己老产品的收入                          |

---

## 模拟自测题

**1. 课件说攻击的经济学「崩塌」了，指的是什么？**

> 2026 年 9 月的例子里，三个开源 AI agent 几乎无人值守地完成扫描、利用、编排，5 天发动 105 次攻击，每家公司约 25 美元算力，几小时内拿到访问权。攻击的边际成本接近零，所以每个暴露的系统都值得尝试。

**2. Equifax 的补丁 3 月就有，为什么 5 月还会被入侵？教训是什么？**

> 没有把补丁真的打上：缺少确认补丁执行的流程和资产清单。教训：基础（补丁、资产清单）最重要；检测太慢（两个多月）；事件响应没准备（查询网站被挤爆、钓鱼网站）；问责到 CEO。

**3. Mailchimp 只泄露了名字和邮箱，为什么仍然严重？**

> 攻击者知道「谁订阅了哪个品牌」，就能冒充品牌发可信的钓鱼邮件；名单本身是商业信息；很多法规把邮箱算个人数据，有通知义务。供应商的泄露就是你的披露事件。

**4. DDoS 勒索邮件的四个手法是什么？收到后该怎么做？**

> 找决策者、证明能力（演示攻击）、按业务损失定价、堵死退路（价格上涨、不谈判、匿名付款）。不付不回，交给 IT 和 ISP / 防护服务商确认，启动事件响应，拉上法务和公关，不一个人、不被时间逼着决定。

**5. 为什么说攻防是不对称的？**

> 攻击成本在下降（RaaS、凭证买卖、GenAI 钓鱼、自动扫描、加密货币），防守成本在上升（攻击面扩大、漏洞增长快于修补、人才稀缺、合规成本）；而且防守要处处守住，攻击者只要一个入口。

**6. 香港 Cap. 653 对报告时限有什么要求？**

> 2026 年 1 月 1 日起，指定的关键基础设施营运者：严重网络事件 12 小时内报告，其他 48 小时内；涵盖 8 个行业（名单不公开）；罚款最高 500 万港元加按日罚款。

**7. Zero Trust 的四条原则是什么？对管理者意味着什么？**

> 每次请求验证身份和设备；最小权限、最短时间；网络分段；假设已被入侵、持续监控和记录。它是运营模式的改变不是产品；员工摩擦增加；供应商访问要重新谈；回报是偷来的凭证价值大降。

**8. 一次勒索软件事件：每天损失 $300,000，停机 4 天，应对费用 $400,000，十年一次；防护每年 $120,000，能避免 80% 的损失。算 ALE 和 ROSI。**

> SLE = 300,000 × 4 + 400,000 = **$1,600,000**；ARO = 0.1；ALE = **$160,000**。避免的损失 = 160,000 × 80% = $128,000；ROSI = (128,000 − 120,000) ÷ 120,000 ≈ **6.7%**。勉强划算；如果 ARO 只有 0.05，ROSI 变成负数，要靠声誉和监管损失来判断。

**9. 为什么安全建设要按顺序？第一级是什么？**

> 高级工具依赖基础：没有资产清单不知道盯哪里，没有测试过的备份就无法恢复。第一级是自动补丁管理、MFA、测试过的备份、资产清单。

**10. 事件响应的六个阶段和「头 24 小时」要做什么？**

> Prepare、Detect、Contain、Eradicate、Recover、Learn。头 24 小时：启动计划、指定一个负责人、保留证据不清空系统、用带外渠道、记录每个决定。事先约定关停权、发言人、赎金政策。

**11. Zimmer Biomet 上线前，用户就绪应该用什么证据判断？**

> 端到端真实场景的演练结果；关键岗位的能力测评（不是出勤）；接口失败时的恢复演练；客服区分丢失和延迟订单的能力；财务核对切换期交易的准备。

**12. Zimmer Biomet 的 ERP 问题对 2024 年销售影响多大？这个数字说明了什么、没说明什么？**

> 管理层估计不到 2024 年净销售额的 1%（按 77 亿美元约不到 7,700 万美元，推断），并下调、收窄了全年指引。没说明的：加急运费、加班、顾问额外费用、客户流失的长期影响；这是管理层的估计。

**13. 技术泥石流假说是什么？为什么被否定？**

> 认为技术变化太快、公司跟不上所以失败。但数据显示，在磁头技术多次换代（铁氧体 → 薄膜 → 磁阻）时，在位企业都跟上了：它们很善于跟上持续性技术，即使变化很快。

**14. 8 英寸和 5.25 英寸，哪个更好？为什么 8 英寸厂商放弃了 5.25 英寸？**

> 取决于客户：8 英寸容量大（60 vs 10 MB）、快（30 vs 160 ms）、每 MB 便宜（$50 vs $200）；5.25 英寸小（150 vs 566 立方英寸）、轻（6 vs 21 磅）、整台便宜。小型机厂商（8 英寸的客户）只在乎前者，拒绝了 5.25 英寸，8 英寸厂商就取消了研发。

**15. 用 Slide 20 的数字解释 5.25 英寸为什么最终打败了 8 英寸。**

> 8 英寸技术每年 +40%，小型机需求每年 +25%：在位者越来越过度供给，多出的容量客户不付钱。5.25 英寸每年 +50%，快于需求：一旦够用，体积、重量、单价的优势就成为购买理由，小型机厂商转用 5.25 英寸。

**16. Radical（突破性）技术和 disruptive（颠覆性）技术有什么区别？**

> 突破性是持续性技术的一种：换了底层技术、跳到新 S 曲线，但改进的是主流客户要的维度，在位者通常能跟上。颠覆性是在主流维度上更差、在新维度上更好、先被新兴市场采用，在位者常常不反应。

**17. 应对颠覆的三种策略和各自的例子？**

> 内部变革（Micropolis，难，因为流程和价值观难改）；独立子公司（IBM PC、Disney+、GM Cruise）；收购（Apple–Siri，Google–YouTube / Waze / DeepMind / Android）。

**18. 有线电视公司为什么没有及早回应流媒体？**

> 听了最好客户的话（要频道和体育）；利润率算术（低利润服务蚕食高利润套餐，business case 通不过）；资产基础（机顶盒、特许经营、转播协议、体育转播权放不下）。Disney+ 晚了 12 年，FY2022 亏约 40 亿美元，到 FY2025 才盈利。

---

## 考试形式练习

**\[Long Question · 15 marks · 300–400 words] A hospital group switched its patient-billing and pharmacy-ordering processes to a new ERP over a long weekend after two postponements. Three days later, pharmacy orders are stuck, some wards are running short of medicines, and billing errors are appearing. The vendor says these are normal teething problems; nurses say the new screens do not match how they work; IT blames incomplete data from the old system. The board asks you whether to roll back. Advise the board.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[3 分] 诊断：区分症状和根因；各方说法互相矛盾，要用交易和日志证据按根因分类（软件、配置、数据、接口、流程、用户）  
> ☐ \[3 分] 评估回滚：回滚是新一次未演练的切换（数据迁回、接口、再培训），时间越久越难；只在核心设计错误 + 错误扩散时才合理  
> ☐ \[3 分] 保护最关键的业务：给药品订单开受控的手工通道（有记录、有负责人、有截止日期），患者安全优先  
> ☐ \[3 分] 稳定化：指挥中心、每日指标、修数据和接口、现场超级用户，补能力测评而不是再上课  
> ☐ \[3 分] 条件和反方：什么证据会改为回滚；引用 Zimmer Biomet
>
> **English**
>
> **Diagnosis first.** Stuck orders, shortages and billing errors are symptoms. The vendor, the nurses and IT each offer a cause that suits their position, so the board should not choose on anyone's account. Within forty-eight hours a stabilisation team should log every failed transaction and classify it by root cause: software defect, configuration, data, interface, process design or user readiness.
>
> **Why not roll back now.** Rolling back is itself a cutover, and an unrehearsed one. Three days of orders, dispensing records and invoices exist only in the new system and would have to be migrated back and reconciled, interfaces reversed and staff switched again, all while wards are short of medicines. The investment would be written off. Rollback is justified only if diagnosis shows a core design flaw that cannot be fixed quickly while errors keep spreading, and it becomes harder every day.
>
> **Protect patients immediately.** Pharmacy orders for wards should move through a controlled manual channel with a named owner, a log of every order and a clear end date, to be reconciled once the system is stable. Billing can wait; medicines cannot.
>
> **Stabilise.** A command centre should publish daily figures on stuck orders and errors, fix the data and interface problems IT has found, adjust screens or configuration where nurses' workflows genuinely differ, and place super-users on wards. Readiness should be checked by observed tasks, not training attendance.
>
> **What would change my advice.** If the root cause is a design flaw that will take months to fix, or errors start to threaten patient safety despite the manual channel, the board should roll back promptly while it is still feasible. Zimmer Biomet faced the same choice in 2024, stabilised SAP with a dedicated team protecting priority orders, and largely resolved disruption within a quarter.
>
> **中文解析**
>
> 这道题就是 Zimmer Biomet 换成医院：**护士 = 一线员工，vendor = Deloitte，药品 = 手术用的植入物**。得分关键：① 不按任何一方的说法下结论，按证据分类根因；② 说清回滚为什么不是「回到安全」；③ 给患者安全一个**受控**的手工通道，而不是放任绕过；④ 说出什么情况下改为回滚。

**\[Short Question · 8 marks · 120–160 words] A mid-sized online retailer has US$300,000 for security next year. The board wants to buy an AI-driven threat-detection platform. You find that patches are applied manually every quarter, multi-factor authentication covers only administrators, and backups have never been restored in a test. Advise the board.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[3 分] 按成熟度阶梯：第一级（补丁、MFA、测试过的备份、资产清单）有缺口，先补第一级  
> ☐ \[3 分] 理由：攻击成本下降，自动扫描几小时内找到未打补丁的系统；没有可恢复的备份，检测得再快也恢复不了；用 ALE 比较  
> ☐ \[2 分] 剩下的钱再考虑检测，或者分阶段；事件响应演练
>
> **English**
>
> I would advise against buying the detection platform first. Security maturity is a ladder, and this retailer has gaps on the first rung. Quarterly manual patching leaves known vulnerabilities open for months, while automated scanning now finds exposed systems within hours. MFA only for administrators means a single stolen staff password can open the network. Untested backups may fail exactly when ransomware strikes, so faster detection would not help us recover. The budget should first fund automated patch management, MFA for all users and a tested restore, with an asset inventory, and these can be justified by comparing their cost with the annual loss expectancy of a ransomware outage. Remaining funds could support detection next year, once the foundations exist for it to protect.
>
> **中文解析**
>
> 考点是 Slide 25「阶梯而不是购物清单」。加分点：用 Slide 15 攻击成本下降和 Slide 24 ALE 来论证，而不是只说「基础更重要」。

**\[Short Question · 8 marks · 120–160 words] A leading bank's best corporate clients say they have no interest in a new low-cost, app-only payments service run by a start-up: it lacks credit lines, reporting and relationship managers. The bank's strategy team concludes there is no threat. Using the theory of disruptive technologies, evaluate this conclusion and recommend a response.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[3 分] 识别颠覆的特征：主流客户眼里更差；在另一维度（便宜、简单）更好，有小企业等新兴市场；看进步速度而不是快照  
> ☐ \[3 分] 「最好的客户不要」正是 Christensen 说的陷阱：8 英寸硬盘、有线电视  
> ☐ \[2 分] 建议：监测轨迹；独立子公司或收购，给不同的考核标准
>
> **English**
>
> The team's conclusion is the classic trap Christensen described. Disruptive technologies look worse to mainstream customers at first, so the best clients' indifference is expected, not reassuring. The service is cheaper and simpler and likely appeals to small firms the bank serves poorly, just as 5.25-inch drives found the PC market while minicomputer makers rejected them. The real question is the trajectory: if the start-up adds features faster than corporate clients' needs grow, it will become good enough and compete directly. I would recommend tracking that trajectory, and responding through an independent unit, or by acquiring or partnering with such a start-up, judged on growth rather than the bank's current margins, because inside the main business it would lose every budget contest to the profitable corporate franchise.
>
> **中文解析**
>
> 关键句：**主流客户不感兴趣不是安全的证据，而是颠覆的典型起点**。用 Slide 20 的「技术进步快于需求」说明要看轨迹，再用 Slides 27–30 的三种策略给建议，说明为什么内部变革难。

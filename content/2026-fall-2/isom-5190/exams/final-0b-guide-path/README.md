---
title:
  en: "Final Review · Study Path, Bullet by Bullet Through the Final Guide (ISOM 5190)"
  zh: "期末复习 · 按 Final Guide 逐条学（ISOM 5190）"
summary:
  en: "A study path that follows Prof. Dias's final exam guide exactly: the six Modules in the guide's order and every bullet under them, nothing else. For each bullet: what to understand in one sentence, why it works that way, which slides it comes from, how the 29 review questions test it, and a simulator or drill to check yourself. Lec 1 is examined only on static and default route configuration; labs are not examined."
  zh: "完全按老师 Final Exam Guide 的顺序走：6 个 Module、每个 bullet 一节，不多不少。每一条写清：一句话要懂什么、为什么是这样、出自哪几页课件、29 道 review 题怎么考它、用哪个模拟器或点选题自测。Lec 1 只考 Static and Default Route Configuration；Lab 不考。"
week: 0
date: 2026-12-09
tags: [FinalReview, StudyPath, Static Route, RIP, EIGRP, ACL, VLAN, NAT]
---
# 按 Final Guide 逐条学

**主题：Final guide 一共 6 个 Module、34 个 bullet。这一页就按这个清单从上往下走，每个 bullet 一节；全部过完，范围就覆盖完了。**

> 优先级：🔴 必考核心 · 🟡 需要理解 · 🟢 了解即可
>
> **范围**：只有 guide 列的 bullet + 29 道 review 题。**Lec 1 只考 Static and Default Route Configuration**（DV / LS 分类等不考）；**Lab 1–6 不考**；OSPF、Lec 7–8 不考。老师 review 课强调：**EIGRP（Module 3）和 ACL（Module 4）是重点**。
>
> **Open book 的用法**：每一节先读「为什么」，能自己推出来的就不用背；真正要查的数字和命令在本地打印的 cheat sheet（`ISOM5190_cheatsheet.pdf`）。

**每一节的固定格式**：**懂什么**（一句话）→ **为什么**（能推出来就不用背）→ **课件**（页码）→ **考法**（哪道 review 题）→ **练**（模拟器 / 点选题 / 深讲页）。

## 本页大纲

- **[Module 1 · Static and Default Route Configuration](#module-1--static-and-default-route-configuration)**
- **[Module 2 · RIP Configuration · Administrative Distance](#module-2--rip-configuration--administrative-distance)**
- **[Module 3 · EIGRP 🔴 重点](#module-3--eigrp--重点)**
- **[Module 4 · ACL 🔴 重点](#module-4--acl--重点)**
- **[Module 5 · VLANs](#module-5--vlans)**
- **[Module 6 · Private Addressing · NAT · PAT](#module-6--private-addressing--nat--pat)**
- **[过完以后：自测清单](#过完以后自测清单)**

---

## Module 1 · Static and Default Route Configuration

**这一讲只考这一条。** Lec 1 的其他内容（DV / LS / hybrid 分类、AS、IGP / EGP）不在 guide 里，只在 Q7、Q10 的选项里出现，到 Module 2、3 顺带说。

### 1.1 🔴 Static and Default Route Configuration

**懂什么**：路由器天生只知道自己**直连**的网段（`C`）；不直连的网络，要么管理员用 `ip route` 手工告诉它（static），要么用 `0.0.0.0 0.0.0.0` 告诉它「其他都往这儿送」（default），要么靠路由协议学（dynamic）。

**为什么**：

- 路由器转发只看路由表。两台路由器刚配好接口时，各自不知道对方后面的 LAN，所以互相 ping 不通对方的 LAN。
- `ip route <网络> <掩码> <下一跳 | 出接口>`：前两项说「去哪」，最后一项说「交给谁」。所以它在**全局配置模式**打（改的是整台路由器）。
- **两个方向都要配**：A 知道怎么去 B 的 LAN 只解决了去程；回包要 B 也知道怎么回 A 的 LAN。
- 默认路由 `0.0.0.0/0` 匹配所有地址，但前缀长度是 0、最不具体，所以只有其他行都不匹配时才轮到它。没有默认路由 → 找不到路就**丢弃**。
- 出接口写法只适合点对点串口：串口对面只有一台路由器，「从 S1 出去」一定到它。

| 写法  | 命令                                             | 路由表里                                                       |
| --- | ---------------------------------------------- | ---------------------------------------------------------- |
| 下一跳 | `ip route 172.16.1.0 255.255.255.0 172.16.2.1` | `S 172.16.1.0/24 [1/0] via 172.16.2.1`                     |
| 出接口 | `ip route 172.16.1.0 255.255.255.0 s1`         | `S 172.16.1.0/24 is directly connected, Serial1`           |
| 默认  | `ip route 0.0.0.0 0.0.0.0 <下一跳>`               | `S* 0.0.0.0/0 [1/0] via …` + `Gateway of last resort is …` |

**课件**：Lec 1 Slides 5–8（直连、路由表、三种学路方式）、9–12（static，两种写法）、13–14（default）、15–16（读 `show ip route`）、36（为什么用 static：stub 网络）。

**考法**：Q8（这条 `ip route` 是静态还是默认、在哪个模式、包往哪送 → I、III、IV）；Q11（路由器怎么知道路 → manual configuration + updates from other routers）。简答：给两三台路由器的拓扑，写每台的 `ip route`，两个方向。

**练**：

*（网页版此处是点选练习：这条路由是怎么来的？Connected / Static / Default / Dynamic；下表是全部题目和答案）*

| 情景                                           | 答案            | 理由                                                               |
| -------------------------------------------- | ------------- | ---------------------------------------------------------------- |
| 管理员给接口配了 IP 并 no shutdown，路由器自己就加上了这个网段      | **Connected** | 接口有 IP 且 up → 自动生成 directly connected route，Source 列是 C（Slide 5） |
| ip route 172.16.1.0 255.255.255.0 172.16.2.1 | **Static**    | 管理员手工写的、目的是一个具体网段 → 静态路由（Slide 12）                               |
| ip route 0.0.0.0 0.0.0.0 s1                  | **Default**   | 0.0.0.0/0 匹配所有地址 → 默认路由，是一种特殊的静态路由（Slide 15）                     |
| R2 每 30 秒收到 R1 发来的整张路由表，从里面学到了 10.1.1.0      | **Dynamic**   | 从其他路由器的更新里自动学到 → 动态路由（RIP）                                       |
| 公司内网所有路由器把找不到的目的地都交给连 ISP 的那台                | **Default**   | gateway of last resort：查不到具体路由时才用                                |
| 链路断了以后，路由器自动换了一条备用路径                         | **Dynamic**   | 只有动态路由会自己根据拓扑变化更新（Slide 2、17）                                    |
| 链路断了以后，管理员必须登录路由器手工改路由                       | **Static**    | 静态路由的缺点：拓扑变化要人工更新（Slide 2、8）                                     |
| show ip route 里 Source 一列是 C 的条目             | **Connected** | C = connected（Slide 7、16）                                        |
| stub network 只有一条出口，路由器上只写一条「其他所有地址都走这里」     | **Default**   | 只有一条路进出，用默认路由最省事（Slide 36）                                       |

深讲：[路由从零讲 §1–§4](../final-2-routing/#3--静态路由ip-routeq8) · 简答练习 [SA2](../final-6-sa/)

---

## Module 2 · RIP Configuration · Administrative Distance

### 2.1 🔴 RIP Configuration

**懂什么**：两条命令。`Router(config)# router rip` 开启 RIP；`Router(config-router)# network <classful 网络号>` 把接口拉进 RIP。

**为什么**：

- `network` 不是「通告这个网络」那么简单：路由器拿这个 classful 网络号去比**自己每个接口**，属于它的接口做三件事——**发**更新、**收**更新、**通告**这个接口的网段。
- 所以写 classful 网络号就够了（172.16.4.1/24 和 172.16.5.1/24 都在 B 类 172.16.0.0 里，一条就圈进来）；**漏写一条，那个接口三件事都不做**。
- 漏写的如果正好是连向邻居的链路，这台路由器的 LAN 传不出去，邻居的路也传不进来。

【RIP 的四个特点，Q10 要用】distance vector · metric = hop count · 超过 15 跳丢弃 · 每 30 秒广播整张表。路由表代码 `R`，`[120/3]` = \[AD / 跳数]。

**课件**：Lec 2 Slides 4（特点）、5–6（两条命令）、7–8（network 只认 classful、三件事）、9–10（漏写 network 的例子）、11（收到更新以后）。

**考法**：Q5（C 漏了连 B 的 network，谁到不了谁 → D）；Q6（`R … [120/3]` → RIP）；Q9（`Router(config)# router rip`）；Q10（DV、30 秒、hop count）。简答：给拓扑和每台的 network 命令，推谁缺哪些网络、怎么补。

**练**：先按题目原样看 A、B、C 的路由表，再换「修好以后」的预设对比。

*（网页版此处可交互：给每台路由器勾选 / 输入 network 命令、改等价路径上限，看哪些接口跑 RIP、路由表收敛成什么样；下面是预设的结果）*

**Final Review Q5：C 漏了 192.168.12.0**（网段来自题目的图；接口地址 .1 / .2 / .254 是我设的。A、B 的 network 命令写全（题目说它们 correctly configured），C 只写了题目给的两条。）

| 路由器 | network 命令                                                   | 跑 RIP 的接口                                                 | 没跑 RIP 的接口        |
| --- | ------------------------------------------------------------ | --------------------------------------------------------- | ----------------- |
| A   | network 192.168.25.0；network 172.20.0.0；network 192.168.13.0 | Fa0/0 192.168.25.254、Fa0/1 172.20.0.254、S0/0 192.168.13.1 | —                 |
| B   | network 192.168.13.0；network 172.18.0.0；network 192.168.12.0 | S0/0 192.168.13.2、Fa0/0 172.18.0.254、S0/1 192.168.12.1    | —                 |
| C   | network 192.168.4.0；network 172.16.0.0                       | Fa0/0 192.168.4.254、Fa0/1 172.16.0.254                    | S0/0 192.168.12.2 |

```text
A#show ip route
C    172.20.0.0/16 is directly connected, Fa0/1
C    192.168.13.0/24 is directly connected, S0/0
C    192.168.25.0/24 is directly connected, Fa0/0
R    172.18.0.0/16 [120/1] via 192.168.13.2, S0/0
R    192.168.12.0/24 [120/1] via 192.168.13.2, S0/0

B#show ip route
C    172.18.0.0/16 is directly connected, Fa0/0
C    192.168.12.0/24 is directly connected, S0/1
C    192.168.13.0/24 is directly connected, S0/0
R    172.20.0.0/16 [120/1] via 192.168.13.1, S0/0
R    192.168.25.0/24 [120/1] via 192.168.13.1, S0/0

C#show ip route
C    172.16.0.0/16 is directly connected, Fa0/1
C    192.168.4.0/24 is directly connected, Fa0/0
C    192.168.12.0/24 is directly connected, S0/0
```

**C 没有 192.168.25.0**：A 的 Fa0/0 跑着 RIP，但更新传不过来（路上有一段链路两端没同时启用 RIP）

**C 没有 172.20.0.0**：A 的 Fa0/1 跑着 RIP，但更新传不过来（路上有一段链路两端没同时启用 RIP）

**C 没有 192.168.13.0**：A 的 S0/0 跑着 RIP，但更新传不过来（路上有一段链路两端没同时启用 RIP）；B 的 S0/0 跑着 RIP，但更新传不过来（路上有一段链路两端没同时启用 RIP）

**C 没有 172.18.0.0**：B 的 Fa0/0 跑着 RIP，但更新传不过来（路上有一段链路两端没同时启用 RIP）

**A、B 没有 192.168.4.0**：C 的 Fa0/0 跑着 RIP，但更新传不过来（路上有一段链路两端没同时启用 RIP）

**A、B 没有 172.16.0.0**：C 的 Fa0/1 跑着 RIP，但更新传不过来（路上有一段链路两端没同时启用 RIP）

**Q5 修好：C 补上 network 192.168.12.0**（网段来自题目的图；接口地址 .1 / .2 / .254 是我设的。A、B 的 network 命令写全（题目说它们 correctly configured），C 只写了题目给的两条。）

| 路由器 | network 命令                                                   | 跑 RIP 的接口                                                 | 没跑 RIP 的接口 |
| --- | ------------------------------------------------------------ | --------------------------------------------------------- | ---------- |
| A   | network 192.168.25.0；network 172.20.0.0；network 192.168.13.0 | Fa0/0 192.168.25.254、Fa0/1 172.20.0.254、S0/0 192.168.13.1 | —          |
| B   | network 192.168.13.0；network 172.18.0.0；network 192.168.12.0 | S0/0 192.168.13.2、Fa0/0 172.18.0.254、S0/1 192.168.12.1    | —          |
| C   | network 192.168.4.0；network 172.16.0.0；network 192.168.12.0  | S0/0 192.168.12.2、Fa0/0 192.168.4.254、Fa0/1 172.16.0.254  | —          |

```text
A#show ip route
C    172.20.0.0/16 is directly connected, Fa0/1
C    192.168.13.0/24 is directly connected, S0/0
C    192.168.25.0/24 is directly connected, Fa0/0
R    172.16.0.0/16 [120/2] via 192.168.13.2, S0/0
R    172.18.0.0/16 [120/1] via 192.168.13.2, S0/0
R    192.168.4.0/24 [120/2] via 192.168.13.2, S0/0
R    192.168.12.0/24 [120/1] via 192.168.13.2, S0/0

B#show ip route
C    172.18.0.0/16 is directly connected, Fa0/0
C    192.168.12.0/24 is directly connected, S0/1
C    192.168.13.0/24 is directly connected, S0/0
R    172.16.0.0/16 [120/1] via 192.168.12.2, S0/1
R    172.20.0.0/16 [120/1] via 192.168.13.1, S0/0
R    192.168.4.0/24 [120/1] via 192.168.12.2, S0/1
R    192.168.25.0/24 [120/1] via 192.168.13.1, S0/0

C#show ip route
C    172.16.0.0/16 is directly connected, Fa0/1
C    192.168.4.0/24 is directly connected, Fa0/0
C    192.168.12.0/24 is directly connected, S0/0
R    172.18.0.0/16 [120/1] via 192.168.12.1, S0/0
R    172.20.0.0/16 [120/2] via 192.168.12.1, S0/0
R    192.168.13.0/24 [120/1] via 192.168.12.1, S0/0
R    192.168.25.0/24 [120/2] via 192.168.12.1, S0/0
```

深讲：[路由 §6](../final-2-routing/#6--ripq5q6q9q10) · [SA1](../final-6-sa/)

### 2.2 🔴 Administrative Distance

**懂什么**：同一个目的地有几个来源时，先比**最长前缀**，再比 **AD（越小越可信）**，再比 metric。老师强调：**default AD table** 和 **AD can be changed**。

**为什么**：

- 不同协议的 metric 单位不一样（RIP 数跳数，EIGRP 算带宽延迟），没法直接比，所以给每种来源一个「可信度」。
- 数字的逻辑：直连 **0**（接口就在我身上）< 静态 **1**（管理员亲手写的）< EIGRP **90**（metric 考虑带宽和延迟）< RIP **120**（只数跳数）< 255（不信，不用）。表在 cheat sheet 里查，不用背。
- **AD 可以改**：静态路由末尾加一个数就是这条路的 AD。写成 130（比 RIP 120 大）→ 平时输给动态路由，动态路由断了才顶上 = **浮动静态路由**（floating static route）。

**课件**：Lec 2 Slides 12–14（Slide 14 的标题是 **Default** Administrative Distance）。

**考法**：选择题里给 `[90/…]`、`[120/…]` 认协议；简答：几个来源报同一目的地，哪条进路由表、断了以后换谁（[SA4](../final-6-sa/)）。

**练**：改来源、改 metric、断链路，看哪条进表。

*（网页版此处可交互：换来源协议、改 metric、把静态路由的 AD 调成浮动、断开链路，看哪条进路由表；下面是六个预设的结果）*

**Slide 12：IGRP 经 B vs RIP 经 C**：去 10.5.0.9

| 来源   | 网段          | AD  | Metric | 经过       | 链路 | 结果         |
| ---- | ----------- | --- | ------ | -------- | -- | ---------- |
| IGRP | 10.5.0.0/16 | 100 | 8576   | Router B | up | **✅ 进路由表** |
| RIP  | 10.5.0.0/16 | 120 | 2      | Router C | up | —          |

1\. ② Administrative distance：IGRP = 100，RIP = 120 → 选最小的 100（越小越可信）；不同协议的 metric 不能直接比  2. 进路由表：IGRP 经 Router B，\[100/8576]

**OSPF cost 30 vs RIP 1 跳**：去 10.5.0.9

| 来源   | 网段          | AD  | Metric | 经过       | 链路 | 结果         |
| ---- | ----------- | --- | ------ | -------- | -- | ---------- |
| OSPF | 10.5.0.0/16 | 110 | 30     | Router B | up | **✅ 进路由表** |
| RIP  | 10.5.0.0/16 | 120 | 1      | Router C | up | —          |

1\. ② Administrative distance：OSPF = 110，RIP = 120 → 选最小的 110（越小越可信）；不同协议的 metric 不能直接比  2. 进路由表：OSPF 经 Router B，\[110/30]

**静态路由 vs OSPF**：去 10.5.0.9

| 来源           | 网段          | AD  | Metric | 经过       | 链路 | 结果         |
| ------------ | ----------- | --- | ------ | -------- | -- | ---------- |
| Static route | 10.5.0.0/16 | 1   | 0      | Router C | up | **✅ 进路由表** |
| OSPF         | 10.5.0.0/16 | 110 | 20     | Router B | up | —          |

1\. ② Administrative distance：Static route = 1，OSPF = 110 → 选最小的 1（越小越可信）；不同协议的 metric 不能直接比  2. 进路由表：Static route 经 Router C，\[1/0]

**浮动静态路由当备份（AD 130）**：去 10.5.0.9

| 来源           | 网段          | AD  | Metric | 经过       | 链路 | 结果         |
| ------------ | ----------- | --- | ------ | -------- | -- | ---------- |
| RIP          | 10.5.0.0/16 | 120 | 2      | Router C | up | **✅ 进路由表** |
| Static route | 10.5.0.0/16 | 130 | 0      | Router B | up | —          |

1\. ② Administrative distance：RIP = 120，Static route = 130 → 选最小的 120（越小越可信）；不同协议的 metric 不能直接比  2. 进路由表：RIP 经 Router C，\[120/2]

**备份接管：RIP 那条断了**：去 10.5.0.9

| 来源           | 网段          | AD  | Metric | 经过       | 链路   | 结果         |
| ------------ | ----------- | --- | ------ | -------- | ---- | ---------- |
| RIP          | 10.5.0.0/16 | 120 | 2      | Router C | down | —          |
| Static route | 10.5.0.0/16 | 130 | 0      | Router B | up   | **✅ 进路由表** |

1\. 先排除 RIP（Router C）：链路断了，路由不在表里  2. 进路由表：Static route 经 Router B，\[130/0]

**最长前缀先于 AD**：去 10.5.1.9

| 来源           | 网段          | AD  | Metric | 经过       | 链路 | 结果         |
| ------------ | ----------- | --- | ------ | -------- | -- | ---------- |
| Static route | 10.0.0.0/8  | 1   | 0      | Router B | up | —          |
| RIP          | 10.5.1.0/24 | 120 | 3      | Router C | up | **✅ 进路由表** |

1\. ① 最长前缀：/24 比 /8 更具体，先胜出（AD 只在同一个网段的几条路由之间比）  2. 进路由表：RIP 经 Router C，\[120/3]

*（网页版此处是点选练习：两条路由去同一个网段，哪条进路由表？（看 AD）；下表是全部题目和答案）*

| 情景                          | 答案      | 理由                                     |
| --------------------------- | ------- | -------------------------------------- |
| RIP 2 跳 vs OSPF cost 50     | **后一条** | OSPF AD 110 < RIP 120；metric 不同协议之间不比 |
| 静态路由 vs EIGRP（内部）           | **前一条** | Static 1 < Internal EIGRP 90          |
| IGRP vs RIP（Slide 12）       | **前一条** | IGRP 100 < RIP 120                    |
| Internal BGP vs RIP         | **后一条** | RIP 120 < Internal BGP 200            |
| External BGP vs OSPF        | **前一条** | External BGP 20 < OSPF 110            |
| IS-IS vs OSPF               | **后一条** | OSPF 110 < IS-IS 115                  |
| EIGRP external route vs RIP | **后一条** | RIP 120 < EIGRP external 170          |
| 直连 (connected) vs 静态路由      | **前一条** | Connected 0 < Static 1，直连永远最可信        |
| RIP vs AD 调成 130 的浮动静态路由    | **前一条** | 120 < 130：浮动静态路由平时不用，RIP 那条断了才顶上      |

---

## Module 3 · EIGRP 🔴 重点

### 3.1 🔴 EIGRP Overview

**懂什么**：Cisco 私有的 **advanced distance vector** 协议，借了 link-state 的两个特点（**Hello 主动发现邻居**、**拓扑变了只发变化部分**）→ 所以叫 **hybrid**。metric = bandwidth + delay；AD 90；路由表代码 `D`。

**为什么收敛快**（老师强调）：它在 topology table 里**事先挑好一条保证不成环的备份路**（feasible successor）。主路断了直接换上去，不用重新算。RIP 没有备份路，只能等邻居的下一次更新。

**课件**：Lec 3 Slides 3–4。

**考法**：Q7（结合 DV 和 LS 特点的高级协议 → EIGRP）；Q4（可靠传输用 RTP——课件没讲，选项里只有它名字里带「可靠传输」）。

深讲：[EIGRP §1](../final-2b-eigrp/#1--eigrp-overviewslides-34q7)

### 3.2 🔴 Neighbor Table

**懂什么**：EIGRP 维护**三张表**：neighbor、topology、routing（Q2）。Neighbor table 记谁是我的邻居：邻居地址、从哪个接口认识的、**Hold time**。

**为什么**：邻居定期发 Hello。Hold time 倒数到 0 还没收到下一个 Hello → 认为邻居死了，经它的路全部作废。RIP 不建邻居关系，所以要等更新超时才发现。

**课件**：Lec 3 Slides 5–7（Slide 7 是 `show ip eigrp neighbors` 的输出）。

**考法**：Q2（三张表 → topology、neighbor、routing）。

*（网页版此处是点选练习：这条信息存在 EIGRP 的哪张表里？；下表是全部题目和答案）*

| 情景                                                 | 答案                 | 理由                                                                                                     |
| -------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------ |
| 邻居的地址和连着它的接口（从 Hello 包学到）                          | **Neighbor table** | Slide 6：Newly discovered neighbors are learned, the address and interface of the neighbor are recorded |
| Hold time、Uptime、SRTT、RTO（show ip eigrp neighbors） | **Neighbor table** | Slide 7 的 show ip eigrp neighbors 输出                                                                   |
| 去同一个目的地的所有路径，包括备用的                                 | **Topology table** | Slide 8：All learned routes to a destination are maintained in the topology table                       |
| Feasible successor（备用路由）                           | **Topology table** | Slide 15：FS routes … are kept in the topology table only                                               |
| 每条路径的 FD 和 RD，例如 (2195456/2169856)                 | **Topology table** | Slide 9、12：show ip eigrp topology 括号里是 (总距离 / RD)                                                      |
| 路由是 Passive 还是 Active                              | **Topology table** | Slide 10：Route Status 是 topology table 的字段                                                             |
| Successor（主路由），真正用来转发                              | **Routing table**  | Slide 14：Successor places in the routing table and a copy is placed in the topology table              |
| 类似 OSPF 的 adjacency database                       | **Neighbor table** | Slide 6：Comparable to the adjacency database that OSPF uses                                            |

### 3.3 🔴 Topology Table

**懂什么**：装**所有邻居报来的所有路**。每条路两个数：**(经这个邻居的总距离 / 邻居报的 RD)**。所有总距离里最小的叫 **FD**。

| 词                     | 意思                                |
| --------------------- | --------------------------------- |
| RD（reported distance） | 邻居说「我到目的地多远」                      |
| 总距离                   | 我到这个邻居的 link cost + 它的 RD         |
| FD（feasible distance） | 最小的总距离                            |
| P / A                 | Passive = 稳定可用；Active = DUAL 正在重算 |

**为什么**：读 `show ip eigrp topology` 时，successor 那一行括号里的**第一个数就是 FD**（老师强调「first number」），和首行的「FD is …」、路由表里 `[90/FD]` 是同一个数；第二个数是 RD。

```
P 170.32.0.0/16, 1 successors, FD is 2195456
     via 199.55.32.10 (2195456/2169856), Ethernet0   ← successor
     via 200.10.10.5  (2681856/2169856), Serial0     ← RD 2169856 < FD → FS
```

**课件**：Lec 3 Slides 8–12。

**考法**：简答题给 `show ip eigrp topology` 输出，问 P / A、谁是 S / FS、路由表显示什么（[SA6b](../final-6-sa/)）。

*（网页版此处是点选练习：show 输出里这个数 / 这个字段是什么？；下表是全部题目和答案）*

| 情景                                                                             | 答案                | 理由                                      |
| ------------------------------------------------------------------------------ | ----------------- | --------------------------------------- |
| show ip route：D 10.1.1.0/24 \[90/2172416] 里的 90                                | **AD 管理距离**       | 方括号第一个数永远是 AD；EIGRP 内部路由 = 90           |
| show ip eigrp topology：via 10.0.0.2 (2172416/28160) 里的 2172416                 | **FD / 经这条路的总距离** | 括号第一个数 = 经过这个邻居的总距离；successor 那一行它就是 FD |
| show ip eigrp topology 每个目的地前面的 P                                              | **路由状态**          | Passive：稳定可用（Slide 10）                  |
| show ip eigrp topology：via 10.0.0.2 (2172416/28160) 里的 28160                   | **RD 邻居报的距离**     | 括号第二个数 = 邻居报的 RD，用它和 FD 比               |
| show ip route：D 10.1.1.0/24 \[90/2172416] 里的 2172416                           | **FD / 经这条路的总距离** | 方括号第二个数是 metric，对 successor 来说就是 FD     |
| show ip route：R 172.16.3.0/24 \[120/3] 里的 120                                  | **AD 管理距离**       | RIP 的 AD = 120（Final Review Q6）         |
| show ip eigrp topology 某个目的地前面的 A                                              | **路由状态**          | Active：DUAL 正在重新计算，已经发了 Query           |
| show ip eigrp topology：P 170.32.0.0/16, 1 successors, FD is 2195456 里的 2195456 | **FD / 经这条路的总距离** | 直接写着 FD is …（Slide 12）                  |
| 邻居 B 说「我到 X.0 是 2」，这个 2                                                        | **RD 邻居报的距离**     | Reported Distance：邻居自己到目的地的距离           |

### 3.4 🔴 DUAL Finite-state Machine (FSM)

**懂什么**：

1. 总距离 = FD 的那条 → **successor**，放 **routing table + topology table**。
2. 其余每条：**RD < FD**（严格小于）→ **feasible successor**，只放 **topology table**（Q3：备份路 = FS）。比的是 RD，不是总距离。
3. successor 断了：有 FS → **直接升级**；**No S, no FS, then run the DUAL** → 路由变 Active，向邻居发 Query 重算。

**为什么 RD < FD 就不会成环**：邻居到目的地比我现在的最短距离还近，它的路就不可能绕回来经过我。

**课件**：Lec 3 Slides 13–15。

**考法**：Q3；简答必考型：给每个邻居的 link cost 和 RD，算总距离、FD、successor、FS，再问断一条以后怎样（[SA5](../final-6-sa/)）。

**练**：先自己算，再在模拟器里断开 successor 的链路，看 FS 直接升级还是变 Active。

*（网页版此处可交互：改链路 cost 和邻居报的 RD、断开链路，看 FD / successor / feasible successor 怎么变；下面是各个预设的结果，以及 successor 断掉时 DUAL 怎么处理）*

**板书 p.2：A 去 X.0**：A 去 X.0（C 后面的网段）。链路 cost 是板书上写的；C 到 X.0 这一段三条路都一样，省略不算。

| 经过邻居 | 链路 cost | RD | 总距离       | 角色                     |
| ---- | ------- | -- | --------- | ---------------------- |
| B    | 1       | 2  | 1 + 2 = 3 | **Successor（进路由表）**    |
| D    | 2       | 2  | 2 + 2 = 4 | Feasible successor（备胎） |
| E    | 2       | 4  | 2 + 4 = 6 | 不是 FS（可能有环）            |

FD = 3。successor 全部断掉时：1. successor B 断了。  2. topology table 里已经有 feasible successor D（RD < 原来的 FD 3），保证无环。  3. 把 D 直接升为 successor（总距离 4），放进路由表；路由保持 Passive，不用问邻居 → 几乎瞬间收敛。

**Slide 13：RTA 去 Network Z**：RTA 去 Network Z。RD 5 / 5 / 6 是课件气泡里的数；RTA 到三个邻居的链路 cost 是我设的（都设 2）。

| 经过邻居 | 链路 cost | RD | 总距离       | 角色                     |
| ---- | ------- | -- | --------- | ---------------------- |
| RTB  | 2       | 5  | 2 + 5 = 7 | **Successor（进路由表）**    |
| RTC  | 2       | 5  | 2 + 5 = 7 | **Successor（进路由表）**    |
| RTX  | 2       | 6  | 2 + 6 = 8 | Feasible successor（备胎） |

FD = 7。successor 全部断掉时：1. successor RTB、RTC 断了。  2. topology table 里已经有 feasible successor RTX（RD < 原来的 FD 7），保证无环。  3. 把 RTX 直接升为 successor（总距离 8），放进路由表；路由保持 Passive，不用问邻居 → 几乎瞬间收敛。

**Slide 12：170.32.0.0/16**：Router 去 170.32.0.0/16。括号里是 (总距离 / RD)：2195456 / 2169856 和 2681856 / 2169856；链路 cost = 两数相减。

| 经过邻居                    | 链路 cost | RD      | 总距离                        | 角色                     |
| ----------------------- | ------- | ------- | -------------------------- | ---------------------- |
| 199.55.32.10（Ethernet0） | 25600   | 2169856 | 25600 + 2169856 = 2195456  | **Successor（进路由表）**    |
| 200.10.10.5（Serial0）    | 512000  | 2169856 | 512000 + 2169856 = 2681856 | Feasible successor（备胎） |

FD = 2195456。successor 全部断掉时：1. successor 199.55.32.10（Ethernet0） 断了。  2. topology table 里已经有 feasible successor 200.10.10.5（Serial0）（RD < 原来的 FD 2195456），保证无环。  3. 把 200.10.10.5（Serial0） 直接升为 successor（总距离 2681856），放进路由表；路由保持 Passive，不用问邻居 → 几乎瞬间收敛。

**练习 1：FS 的总距离反而更大**：R1 去 10.1.0.0/16。数字是我设的。C 的总距离 55 比 D 的 45 还大，但 C 的 RD 5 < FD 30，所以 C 是 FS，D 不是。

| 经过邻居 | 链路 cost | RD | 总距离          | 角色                     |
| ---- | ------- | -- | ------------ | ---------------------- |
| B    | 10      | 20 | 10 + 20 = 30 | **Successor（进路由表）**    |
| C    | 50      | 5  | 50 + 5 = 55  | Feasible successor（备胎） |
| D    | 5       | 40 | 5 + 40 = 45  | 不是 FS（可能有环）            |

FD = 30。successor 全部断掉时：1. successor B 断了。  2. topology table 里已经有 feasible successor C（RD < 原来的 FD 30），保证无环。  3. 把 C 直接升为 successor（总距离 55），放进路由表；路由保持 Passive，不用问邻居 → 几乎瞬间收敛。

**练习 2：没有 FS（RD = FD 也不算）**：R1 去 172.16.0.0/16。数字是我设的。D 的 RD 5 正好等于 FD 5，条件是严格小于，所以 D 不是 FS。把 B 断掉，看路由变成 Active。

| 经过邻居 | 链路 cost | RD | 总距离       | 角色                  |
| ---- | ------- | -- | --------- | ------------------- |
| B    | 2       | 3  | 2 + 3 = 5 | **Successor（进路由表）** |
| C    | 1       | 6  | 1 + 6 = 7 | 不是 FS（可能有环）         |
| D    | 3       | 5  | 3 + 5 = 8 | 不是 FS（可能有环）         |

FD = 5。successor 全部断掉时：1. successor B 断了，topology table 里没有 feasible successor。  2. 剩下的 C（RD 6 ≥ 原 FD 5）、D（RD 5 ≥ 原 FD 5） 不满足 RD < FD，DUAL 不能保证它们不会绕回自己。  3. 路由变成 Active：向所有邻居发 Query，等 Reply，重新计算。  4. 邻居回复后选出新的 successor C（新 FD 7），路由回到 Passive。比直接升 FS 慢。

**练习 3：两条等价 successor + 一个 FS**：R1 去 192.168.9.0/24。数字是我设的。B、C 总距离都是 7 → 两个 successor 都进路由表；D 的 RD 6 < 7 → FS。断一个 successor，另一个直接接着用。

| 经过邻居 | 链路 cost | RD | 总距离        | 角色                     |
| ---- | ------- | -- | ---------- | ---------------------- |
| B    | 3       | 4  | 3 + 4 = 7  | **Successor（进路由表）**    |
| C    | 2       | 5  | 2 + 5 = 7  | **Successor（进路由表）**    |
| D    | 6       | 6  | 6 + 6 = 12 | Feasible successor（备胎） |

FD = 7。successor 全部断掉时：1. successor B、C 断了。  2. topology table 里已经有 feasible successor D（RD < 原来的 FD 7），保证无环。  3. 把 D 直接升为 successor（总距离 12），放进路由表；路由保持 Passive，不用问邻居 → 几乎瞬间收敛。

*（网页版此处是点选练习：已知 FD 和这条路的（总距离 / RD），它是什么角色？；下表是全部题目和答案）*

| 情景                                              | 答案                     | 理由                                      |
| ----------------------------------------------- | ---------------------- | --------------------------------------- |
| FD = 3；via D (4/2)                              | **Feasible successor** | RD 2 < FD 3；总距离 4 不是最小，所以不是 successor  |
| FD = 3；via B (3/2)                              | **Successor**          | 总距离 3 = FD，是最小的那条                       |
| FD = 3；via E (6/4)                              | **都不是**                | RD 4 ≥ FD 3，不满足可行条件                     |
| FD = 30；via C (55/5)                            | **Feasible successor** | 总距离大没关系，只看 RD：5 < 30                   |
| FD = 5；via D (8/5)                              | **都不是**                | RD 5 = FD 5，条件是严格小于，相等不算                |
| FD = 2195456；via 200.10.10.5 (2681856/2169856)  | **Feasible successor** | Slide 12：RD 2169856 < FD 2195456       |
| FD = 30；via D (45/40)                           | **都不是**                | 总距离 45 比 C 的 55 小也没用，RD 40 ≥ 30         |
| FD = 7；via C (7/5)，另一条 via B 也是 (7/4)           | **Successor**          | 总距离等于 FD 的都是 successor，最多 4 条（Slide 14） |
| FD = 2195456；via 199.55.32.10 (2195456/2169856) | **Successor**          | Slide 12 的第一行，总距离 = FD                  |
| FD = 10；via X (25/12)                           | **都不是**                | RD 12 ≥ 10                              |
| FD = 10；via Y (12/9)                            | **Feasible successor** | RD 9 < 10                              |

深讲：[EIGRP §5–§6](../final-2b-eigrp/#5--successor-和-feasible-successorslides-1315q3)

---

## Module 4 · ACL 🔴 重点

29 道 review 题里 13 道是 ACL（Q12–Q24）。Guide 列了 15 个 bullet，几乎是 Lec 4 每一页，按顺序走。

### 4.1 🔴 ACL concepts

**懂什么**：ACL = 一组**按顺序**的 permit / deny 语句，挂在路由器某个接口的某个方向上，决定包能不能过。

**为什么**：路由器处理一个包是四步——拆帧 → **入站 ACL** → 查路由表 → **出站 ACL**。所以同一个 ACL 挂在 in 和 out，检查的包不一样：in 是「从这个口进来的」，out 是「要从这个口出去的」。站在路由器里看方向。

**课件**：Lec 4 Slides 3–12。

### 4.2 🔴 Basic ACL Creation Steps

**懂什么**：两步。① `Router(config)# access-list …` 建清单（**全局模式**，老师强调）；② `interface …` → `ip access-group N in|out` 挂到接口。

**为什么**：清单是整台路由器的，可以被多个接口用，所以在全局模式建；「这个接口用哪张」是接口的事，所以挂在接口模式。只建不挂 = 不起作用（Slide 59 常见错误）。

**课件**：Slides 13–14。**考法**：Q16（提示符）、Q19（只有 `ip access-group` 是挂接口的命令）。

*（网页版此处是点选练习：这条命令要在哪个提示符下打？（只用课件里出现的命令）；下表是全部题目和答案）*

| 情景                                           | 答案                                 | 理由                                                             |
| -------------------------------------------- | ---------------------------------- | -------------------------------------------------------------- |
| configure terminal（config t）                 | **Privileged EXEC  Router#**       | 从 Router# 进入 Router(config)#（Lec 4 Slide 13：Router#config t）   |
| show ip route                                | **Privileged EXEC  Router#**       | show 只看不改，在 Router# 下（Lec 1 Slide 16）                          |
| ip route 172.16.1.0 255.255.255.0 172.16.2.1 | **Global config  Router(config)#** | 静态路由是整台路由器的配置（Q8 选项 III）                                       |
| ip route 0.0.0.0 0.0.0.0 s0/0                | **Global config  Router(config)#** | 默认路由也是 ip route，同一个模式                                          |
| router rip                                   | **Global config  Router(config)#** | Lec 2 Slide 6：Router(config)#router rip，打完进入 config-router（Q9） |
| network 192.168.4.0                          | **Router  Router(config-router)#** | Lec 2 Slide 6：Router(config-router)#network network-number     |
| access-list 50 deny 192.168.1.0 0.0.0.255    | **Global config  Router(config)#** | Lec 4 Slide 13：access-list 是 global configuration command（Q16） |
| interface Ethernet0                          | **Global config  Router(config)#** | 从全局模式进入某个接口                                                    |
| ip access-group 50 out                       | **Interface  Router(config-if)#**  | Lec 4 Slide 13：挂 ACL 要先进接口（Q19）                                |
| no ip access-group 101 out                   | **Interface  Router(config-if)#**  | Lec 4 Slide 56：改 ACL 之前先从接口上拿下来，和挂上去同一个模式                      |
| no access-list 101                           | **Global config  Router(config)#** | Lec 4 Slide 57：编号 ACL 不能改某一行，只能整个删掉重建                          |

### 4.3 🔴 Flowchart of ACL Test Matching Process

**懂什么**：从第一行往下比；**第一条匹配的就执行**（permit 或 deny），后面不再看；都不匹配 → 末尾的 implicit deny。

**为什么**：所以**顺序决定结果**：老师说 specific to general（先具体主机、后整个网段），常匹配的放前面（每个包都要比，省 CPU）。

**课件**：Slides 15–17。**考法**：Q20（匹配后 → 执行 permit / deny、后面不检查）。

*（网页版此处可交互：可以直接改 access-list 语句、选 ACL 挂在哪个接口的 in / out、自己设包，逐行看比对过程；下面是预设的结果）*

**板书 p.3 ⓐ：先 permit 主机**：板书只写了地址；按 Slide 13 的写法，192.168.1.0 这一行配 0.0.0.255（整个网段）。只看列表，不管接口。

```
access-list 50 permit 192.168.1.10
access-list 50 deny 192.168.1.0 0.0.0.255
```

| 包              | 结果       | 在哪里被判         |
| -------------- | -------- | ------------- |
| ① 192.168.1.10 | **✅ 通过** | 第 1 行         |
| ② 192.168.1.15 | **⛔ 丢弃** | 第 2 行         |
| ③ 192.168.2.3  | **⛔ 丢弃** | implicit deny |

**板书 p.3 ⓑ：先 deny 网段**：同样两行，顺序反过来。对比 ⓐ：192.168.1.10 的结果变了。

```
access-list 50 deny 192.168.1.0 0.0.0.255
access-list 50 permit 192.168.1.10
```

| 包              | 结果       | 在哪里被判         |
| -------------- | -------- | ------------- |
| ① 192.168.1.10 | **⛔ 丢弃** | 第 1 行         |
| ② 192.168.1.15 | **⛔ 丢弃** | 第 1 行         |
| ③ 192.168.2.3  | **⛔ 丢弃** | implicit deny |

**Slide 13**：Slide 13 的三行（加了 permit any）。

```
access-list 50 permit 192.168.1.10
access-list 50 deny 192.168.1.0 0.0.0.255
access-list 50 permit any
```

| 包              | 结果       | 在哪里被判 |
| -------------- | -------- | ----- |
| ① 192.168.1.10 | **✅ 通过** | 第 1 行 |
| ② 192.168.1.15 | **⛔ 丢弃** | 第 2 行 |
| ③ 192.168.2.3  | **✅ 通过** | 第 3 行 |

### 4.4 🔴 Wildcard Mask

**懂什么**：通配符告诉路由器**哪些位要比**：0 = 要比，1 = 不管。

**为什么**：它和子网掩码正好相反（掩码 1 = 网络位）。要匹配一个子网，就是「网络位要比，主机位不管」→ 通配符 = 255.255.255.255 − 子网掩码。

**课件**：Slides 18–24。

### 4.5 🔴 Finding the Right Wildcard Mask to Match a Subnet

**懂什么**：`/24` → `0.0.0.255`；`/16` → `0.0.255.255`；`172.16.32.0/20` → `0.0.15.255`（匹配 172.16.32.0–172.16.47.255）。

**为什么**：255.255.255.255 − 255.255.240.0 = 0.0.15.255。第三段的 15 = 低 4 位不管，所以第三段可以是 32 到 32+15。

**课件**：Slides 25–26。**考法**：Q24（挡整个 /24 要 `0.0.0.255`，`0.0.0.0` 只挡一台）。

*（网页版此处可交互：输入地址、通配符和包的地址逐位比较；子网 → 通配符；一段范围 → 通配符。下面是预设的结果）*

**① 地址 + 通配符 → 匹配谁**

| 预设       | ACL 地址 / 通配符             | 包的地址          | 结果                | 匹配范围                                 |
| -------- | ------------------------ | ------------- | ----------------- | ------------------------------------ |
| Slide 22 | `172.16.2.0 0.0.0.255`   | 172.16.1.1    | **不匹配（第 23 位不同）** | 172.16.2.0 – 172.16.2.255（256 个）     |
| Slide 23 | `172.16.0.0 0.0.255.255` | 172.16.1.1    | **匹配**            | 172.16.0.0 – 172.16.255.255（65536 个） |
| Slide 24 | `172.30.16.0 0.0.15.255` | 172.30.27.9   | **匹配**            | 172.30.16.0 – 172.30.31.255（4096 个）  |
| 板书 p.4 ① | `192.168.12.6 0.0.0.0`   | 192.168.12.6  | **匹配**            | 192.168.12.6 – 192.168.12.6（1 个）     |
| 板书 p.4 ② | `192.168.12.0 0.0.0.255` | 192.168.12.77 | **匹配**            | 192.168.12.0 – 192.168.12.255（256 个） |
| 板书 p.4 ③ | `172.30.0.0 0.0.255.255` | 172.30.200.1  | **匹配**            | 172.30.0.0 – 172.30.255.255（65536 个） |

**② 子网 → 通配符（255.255.255.255 − 掩码）**

| 预设           | 掩码                    | 通配符                        | 二进制                                   |
| ------------ | --------------------- | -------------------------- | ------------------------------------- |
| Slide 25：/24 | /24 = 255.255.255.0   | **172.16.2.0 0.0.0.255**   | `00000000 00000000 00000000 11111111` |
| Slide 26：/20 | /20 = 255.255.240.0   | **172.16.32.0 0.0.15.255** | `00000000 00000000 00001111 11111111` |
| 板书 p.4 ③：/16 | /16 = 255.255.0.0     | **172.30.0.0 0.0.255.255** | `00000000 00000000 11111111 11111111` |
| /30 串口       | /30 = 255.255.255.252 | **10.1.0.0 0.0.0.3**       | `00000000 00000000 00000000 00000011` |

**③ 一段范围 → 通配符**

| 预设                | 范围                          | 地址 + 通配符                   | 是否正好                               |
| ----------------- | --------------------------- | -------------------------- | ---------------------------------- |
| Slide 24 + 板书 p.5 | 172.30.16.0 – 172.30.31.255 | **172.30.16.0 0.0.15.255** | 正好                                 |
| Slide 26          | 172.16.32.0 – 172.16.47.255 | **172.16.32.0 0.0.15.255** | 正好                                 |
| 不对齐的范围            | 172.30.10.0 – 172.30.20.255 | **172.30.0.0 0.0.31.255**  | 不对齐，会盖到 172.30.0.0 – 172.30.31.255 |

### 4.6 🔴 Keywords Any and Host

**懂什么**：`host X` = `X 0.0.0.0`（一台）；`any` = `0.0.0.0 255.255.255.255`（全部）。

**为什么**：老师强调——**standard ACL 可以省略 host**：不写通配符时默认就是 0.0.0.0；**extended 不能省**，因为 extended 的位置是固定的（源、源通配符、目的、目的通配符），省了就分不清哪个是哪个。

**课件**：Slides 27–28。**考法**：Q12（`host X 0.0.0.0` 重复了 ✗）、Q14（省略通配符 = 0.0.0.0）、Q23（`deny 10.213.177.76` 隐含 host）。

### 4.7 🔴 Implicit Deny Any Statement

**懂什么**：每个 ACL 末尾都有一条看不见的 `deny any`。没挂 ACL 时接口全放行；一挂上，这个方向就变成「没被 permit 的都丢」。

**为什么**：所以只有 deny 的 ACL 会把这个方向的流量全挡掉——要放行其他人，最后写 `permit any`（standard）或 `permit ip any any`（extended）。

**课件**：Slide 29。**考法**：Q15（都不匹配 → implicit deny → 丢弃）、Q12 选项 A（只有 deny，没 permit）。

### 4.8 🔴 Permit and Deny Statements

**懂什么**：除特殊情况外，**每个 ACL 至少要有一条 permit**。

**为什么**：就是 4.7 的直接推论：只有 deny + implicit deny = 全部拒绝。

**课件**：Slide 30。

### 4.9 🔴 Syntax Details for Configuring Standard IP ACLs

**懂什么**：`access-list <1–99 | 1300–1999> {permit|deny} <源> [<通配符>]`。Standard **只看源 IP**，只写一个地址。

**为什么**：编号决定类型，类型决定格式。所以判断选项时先看编号，再看写法对不对得上：编号是 standard 但写了协议、目的、端口 → 错。

**课件**：Slides 31–37。**考法**：Q12、Q16、Q17（编号和写法对不上）、Q23（读 running-config 里的 ACL 99）。

*（网页版此处是点选练习：这个 ACL 编号是哪一种？；下表是全部题目和答案）*

| 情景               | 答案                     | 理由                                                 |
| ---------------- | ---------------------- | -------------------------------------------------- |
| access-list 50   | **Standard IP**        | Slide 15、18：Standard IP 用 1–99                     |
| access-list 101  | **Extended IP**        | Extended IP 用 100–199                              |
| access-list 1350 | **Standard IP**        | Standard IP 的扩展范围 1300–1999                        |
| access-list 2001 | **Extended IP**        | Extended IP 的扩展范围 2000–2699                        |
| access-list 650  | **AppleTalk**          | Slide 18：AppleTalk 600–699                         |
| access-list 850  | **IPX / Extended IPX** | Slide 18：IPX 800–899（Extended IPX 900–999）         |
| access-list 99   | **Standard IP**        | 1–99 的最后一个，仍然是 Standard                            |
| access-list 200  | **不是这几种**              | 100–199 之后到 2000 之前不是 IP ACL；200–299 是别的协议（课件表里没列） |
| access-list 1999 | **Standard IP**        | 1300–1999 的最后一个                                    |
| access-list 2700 | **不是这几种**              | Extended IP 到 2699 为止                              |

### 4.10 🔴 Standard ACLs Example 1, 2 and 3

**懂什么**：课件三个例子：Example #1（一行 permit：每个 LAN 只放另一个 LAN 进来，cloud 来的靠 implicit deny 挡掉）、Example #2（挡一台主机 A 进 Network X；第二行课件说「could and should have been `access-list 1 permit any`」）、Example #3（挡整个 172.16.4.0 网段，第二行 permit any 放其余）。

**为什么**：三个例子分别练 implicit deny 当「其余全挡」用、`any` 的写法、deny + permit any 的标准组合。后两个里 permit any 把 implicit deny 抵消了。

**课件**：Slides 38–40。

*（网页版此处可交互：可以直接改 access-list 语句、选 ACL 挂在哪个接口的 in / out、自己设包，逐行看比对过程；下面是预设的结果）*

**Slide 38：只放 172.16 互通**：同一个 ACL 1 同时挂在 E0 out 和 E1 out。

```
access-list 1 permit 172.16.0.0 0.0.255.255
! 挂在 R E0 out
! 挂在 R E1 out
```

| 包                             | 结果       | 在哪里被判                   |
| ----------------------------- | -------- | ----------------------- |
| 172.16.4.13（服务器）→ 172.16.3.0  | **✅ 通过** | 第 1 行                   |
| 172.16.3.20 → 服务器 172.16.4.13 | **✅ 通过** | 第 1 行                   |
| 外部 8.8.8.8 → 172.16.3.0       | **⛔ 丢弃** | implicit deny（R E0 out） |
| 外部 8.8.8.8 → 服务器              | **⛔ 丢弃** | implicit deny（R E1 out） |

**Slide 39：挡主机 A**：A = 172.16.4.13，Network X = 172.16.3.0（E0）。

```
access-list 1 deny 172.16.4.13 0.0.0.0
access-list 1 permit 0.0.0.0 255.255.255.255
! 挂在 R E0 out
```

| 包                             | 结果       | 在哪里被判           |
| ----------------------------- | -------- | --------------- |
| 172.16.4.13（服务器）→ 172.16.3.0  | **⛔ 丢弃** | 第 1 行（R E0 out） |
| 172.16.3.20 → 服务器 172.16.4.13 | **✅ 通过** | 路径上没有 ACL       |
| 外部 8.8.8.8 → 172.16.3.0       | **✅ 通过** | 第 2 行           |
| 外部 8.8.8.8 → 服务器              | **✅ 通过** | 路径上没有 ACL       |

**Slide 40：挡整个 172.16.4.0**

```
access-list 1 deny 172.16.4.0 0.0.0.255
access-list 1 permit any
! 挂在 R E0 out
```

| 包                             | 结果       | 在哪里被判           |
| ----------------------------- | -------- | --------------- |
| 172.16.4.13（服务器）→ 172.16.3.0  | **⛔ 丢弃** | 第 1 行（R E0 out） |
| 172.16.3.20 → 服务器 172.16.4.13 | **✅ 通过** | 路径上没有 ACL       |
| 外部 8.8.8.8 → 172.16.3.0       | **✅ 通过** | 第 2 行           |
| 外部 8.8.8.8 → 服务器              | **✅ 通过** | 路径上没有 ACL       |

### 4.11 🔴 Configuring Extended ACLs

**懂什么**：Extended 能同时看**协议、源、目的、端口**；一行里的条件是 AND，全部满足才算匹配。

**为什么**：所以它能做 standard 做不到的「只挡某人访问某台服务器的网页」。

**课件**：Slides 41、43（端口号表，开卷查）。

### 4.12 🔴 Extended ACLs – Creating an extended ACL

**懂什么**：`access-list <100–199> {permit|deny} <协议> <源> <源通配符> [端口] <目的> <目的通配符> [端口]`；**协议、源、目的三样必写**（老师强调）。

**为什么**：缺了目的，路由器就把后面的 `eq 23` 当成别的东西——Q21 选项 E 就是缺目的地址。

**课件**：Slides 42、44–45。**考法**：Q21（哪两个 extended 写对了 → B、C）。

*（网页版此处是点选练习：这条 ACL 命令合法吗？是哪一种？（Final Review Q12、16、17、21、24 的同类题）；下表是全部题目和答案）*

| 情景                                                                                         | 答案                      | 理由                                                                   |
| ------------------------------------------------------------------------------------------ | ----------------------- | -------------------------------------------------------------------- |
| Router(config)# access-list 10 permit any                                                  | **合法 · Standard**       | 10 在 1–99 → standard；standard 只写一个源地址，any = 所有源（Final Review Q16 答案） |
| Router(config)# access-list 148 permit 201.100.11.2 0.0.0.0                                | **不合法（编号和写法对不上 / 缺东西）** | 148 在 100–199 → extended，但后面是 standard 的写法：没写协议，也没写目的地址（Q17）         |
| Router(config)# access-list 102 permit tcp 10.43.0.0 0.0.255.255 any eq 80                 | **合法 · Extended**       | extended 的完整顺序：协议 → 源 + 通配符 → 目的 → 端口。any 当目的地址合法（Q21）               |
| Router# access-list 10 permit any                                                          | **写法对，但提示符（模式）错了**      | access-list 要在全局配置模式 Router(config)# 下输入，Router# 是特权模式（Q16 选项 A）     |
| Router(config)# access-list 22 permit any any                                              | **不合法（编号和写法对不上 / 缺东西）** | standard 只认一个地址（源），第二个 any 会被当成目的地址 → 语法错误（Q12 选项 B）                 |
| Router(config)# access-list 97 permit host 192.5.5.1                                       | **合法 · Standard**       | host 192.5.5.1 = 192.5.5.1 0.0.0.0（Q17 选项 A）                         |
| Router(config)# access-list 128 permit tcp host 192.168.100.31 eq 23                       | **不合法（编号和写法对不上 / 缺东西）** | 写了源和端口，但缺目的地址；extended 至少要 协议 + 源 + 目的（Q21 选项 E）                     |
| Router(config)# access-list 2 deny 172.16.5.24                                             | **合法 · Standard**       | standard 可以省略通配符，默认 0.0.0.0 = 只匹配这一台（Q14）                            |
| Router(config)# access-list 187 permit tcp host 192.168.42.34 172.29.0.0 0.0.255.255 eq 23 | **合法 · Extended**       | 协议 tcp、源 host、目的 172.29.0.0/16、目的端口 23（Telnet）（Q21 选项 C）             |
| Router(config)# access-list 10 permit tcp 192.5.5.1 0.0.0.255 201.100.11.0 0.0.0.255 eq 80 | **不合法（编号和写法对不上 / 缺东西）** | 10 是 standard 编号，不能写协议、目的地址和端口（Q17 选项 E）                             |
| Router(config)# access-list 5 deny host 192.5.5.25 0.0.0.0                                 | **不合法（编号和写法对不上 / 缺东西）** | host 已经代表 0.0.0.0，再写一次通配符就多了一个参数（Q12 选项 B 的前半句）                      |
| Router(config)# access-list 110 deny tcp host 192.168.1.10 host 10.0.0.5 eq 22             | **合法 · Extended**       | 只挡 192.168.1.10 → 10.0.0.5 的 SSH（TCP 22）                             |
| Router(config)# access-list 18 permit tcp host 192.168.73.3 eq 25                          | **不合法（编号和写法对不上 / 缺东西）** | 18 是 standard 编号却写了协议；就算换成 1xx 也缺目的地址（Q21 选项 A）                      |
| Router(config)# access-list 99 permit 10.0.0.0 0.255.255.255                               | **合法 · Standard**       | 整个 10.0.0.0/8：通配符 = 255.255.255.255 − 255.0.0.0                      |
| Router(config)# access-list 1 deny udp any any                                             | **不合法（编号和写法对不上 / 缺东西）** | standard 不能写协议，也不能写目的地址                                              |
| Router(config)# access-list 101 permit icmp any any                                        | **合法 · Extended**       | ICMP（ping）没有端口号，写协议 + 源 + 目的就够了                                      |
| Router1(config)# access-list 10 in E0                                                      | **不合法（编号和写法对不上 / 缺东西）** | 把 ACL 挂到接口要先 interface e0 进接口模式，再 ip access-group 10 in（Q19 选项 A）    |
| Router(config-if)# access-list 10 in                                                       | **不合法（编号和写法对不上 / 缺东西）** | 接口模式下挂 ACL 的命令是 ip access-group，不是 access-list（Q19 选项 B）             |

### 4.13 🔴 Extended ACLs Commands and logic

**懂什么**：运算符 `eq / neq / gt / lt / range`；**只有 tcp / udp 能写端口**；`eq` 跟在**目的**地址后 = 目的端口，跟在**源**地址后 = 源端口。

**为什么**：端口在 TCP / UDP 头里，写 `ip` 或 `icmp` 就没有端口可比。客户端访问服务器时，**目的端口 = 服务的端口**（Telnet 23、www 80），所以常用的是「`eq` 放目的后面」。`deny tcp any eq telnet any` 挡的是**源**端口 23 的包（Telnet 服务器发出的回复）。

**课件**：Slides 46–51。

### 4.14 🔴 Extended ACLs Example 1 and 2

**懂什么**：Example 1：172.16.4.0 不能 FTP（20、21）到 172.16.3.0，其他流量都放行；Example 2：172.16.4.0 不能 Telnet（23），其他全部放行。

**课件**：Slides 52–53。

*（网页版此处可交互：可以直接改 access-list 语句、选 ACL 挂在哪个接口的 in / out、自己设包，逐行看比对过程；下面是预设的结果）*

**Slide 52 + 板书 p.6 e.g.1**：挡 172.16.4.0 到 172.16.3.0 的 FTP（eq 21），4.0 的其他流量放行，其余全部隐式拒绝。

```
access-list 101 deny tcp 172.16.4.0 0.0.0.255 172.16.3.0 0.0.0.255 eq 21
access-list 101 permit ip 172.16.4.0 0.0.0.255 0.0.0.0 255.255.255.255
! 挂在 R E0 out
```

| 包                               | 结果       | 在哪里被判                   |
| ------------------------------- | -------- | ----------------------- |
| ① 200.3.4.6 → 172.16.4.6 eq 21  | **✅ 通过** | 路径上没有 ACL               |
| ② 172.16.4.1 → 172.16.3.6 eq 22 | **✅ 通过** | 第 2 行                   |
| ③ 172.16.4.1 → 172.16.3.6 eq 21 | **⛔ 丢弃** | 第 1 行（R E0 out）         |
| ④ 200.3.4.6 → 172.16.3.6 eq 21  | **⛔ 丢弃** | implicit deny（R E0 out） |
| ⑤ 172.16.4.1 → 172.16.3.6 eq 23 | **✅ 通过** | 第 2 行                   |

**Slide 53 + 板书 p.6 e.g.2**：只挡 172.16.4.0 出去的 Telnet（eq 23），其他全部放行。

```
access-list 101 deny tcp 172.16.4.0 0.0.0.255 any eq 23
access-list 101 permit ip any any
! 挂在 R E0 out
```

| 包                               | 结果       | 在哪里被判           |
| ------------------------------- | -------- | --------------- |
| ① 200.3.4.6 → 172.16.4.6 eq 21  | **✅ 通过** | 路径上没有 ACL       |
| ② 172.16.4.1 → 172.16.3.6 eq 22 | **✅ 通过** | 第 2 行           |
| ③ 172.16.4.1 → 172.16.3.6 eq 21 | **✅ 通过** | 第 2 行           |
| ④ 200.3.4.6 → 172.16.3.6 eq 21  | **✅ 通过** | 第 2 行           |
| ⑤ 172.16.4.1 → 172.16.3.6 eq 23 | **⛔ 丢弃** | 第 1 行（R E0 out） |

### 4.15 🔴 Locating ACLs

**懂什么**：**Standard 放离目的地近，extended 放离源近**（Q13）。做题四步：哪台路由器 → 哪个接口 → 哪个方向 → 命令。

**为什么**：Standard 只看源——放在源附近，这个源去**任何地方**都被挡了，误伤；所以只能放到目的地门口。Extended 看得够细，不会误伤，就尽早在源附近丢，不浪费带宽。

**课件**：Slides 54–55。**考法**：Q13、Q19（Router2 E0 out）、Q22（Sales Fa0/0 out）、Q24（Shannon Fa0/0，ACL 56）。简答必考型：给拓扑 + 需求，写 ACL + 放哪 + 为什么（[SA7、SA8](../final-6-sa/)）。

**练**：同一个需求，standard 放对、standard 放错（误伤）、extended 三个预设对比。

*（网页版此处可交互：可以直接改 access-list 语句、选 ACL 挂在哪个接口的 in / out、自己设包，逐行看比对过程；下面是预设的结果）*

**板书 p.1：Standard，放 B E0 out**：目标：Student 不能访问 Exam Server，其他都可以。Standard 只能看源地址 → 放在离目的地最近的地方（Slide 55）。

```
access-list 10 deny host 10.1.2.20
access-list 10 permit any
! 挂在 B E0 out
```

| 包                      | 结果       | 在哪里被判           |
| ---------------------- | -------- | --------------- |
| Student → Exam Server  | **⛔ 丢弃** | 第 1 行（B E0 out） |
| Student → Email Server | **✅ 通过** | 路径上没有 ACL       |
| Percy → Exam Server    | **✅ 通过** | 第 2 行           |
| Percy → Email Server   | **✅ 通过** | 路径上没有 ACL       |

**板书 p.1：Standard 放错 A E1 in**：同一个 standard ACL 放在离源最近的地方：Student 连 Email 也去不了（和 Slide 9 的问题一样）。

```
access-list 10 deny host 10.1.2.20
access-list 10 permit any
! 挂在 A E1 in
```

| 包                      | 结果       | 在哪里被判          |
| ---------------------- | -------- | -------------- |
| Student → Exam Server  | **⛔ 丢弃** | 第 1 行（A E1 in） |
| Student → Email Server | **⛔ 丢弃** | 第 1 行（A E1 in） |
| Percy → Exam Server    | **✅ 通过** | 路径上没有 ACL      |
| Percy → Email Server   | **✅ 通过** | 路径上没有 ACL      |

**板书 p.1：Extended，放 A E1 in**：Extended 能同时看源和目的 → 放在离源最近的地方，被拒的包一进 A 就丢，不占 serial 链路。

```
access-list 110 deny ip host 10.1.2.20 host 10.1.3.30
access-list 110 permit ip any any
! 挂在 A E1 in
```

| 包                      | 结果       | 在哪里被判          |
| ---------------------- | -------- | -------------- |
| Student → Exam Server  | **⛔ 丢弃** | 第 1 行（A E1 in） |
| Student → Email Server | **✅ 通过** | 第 2 行          |
| Percy → Exam Server    | **✅ 通过** | 路径上没有 ACL      |
| Percy → Email Server   | **✅ 通过** | 路径上没有 ACL      |

*（网页版此处是点选练习：Standard 还是 Extended？；下表是全部题目和答案）*

| 情景                        | 答案               | 理由                                                                                                        |
| ------------------------- | ---------------- | --------------------------------------------------------------------------------------------------------- |
| 只看包的源 IP 地址               | **Standard ACL** | Slide 31–32：standard ACL can examine only the source IP address；板书 p.1：Standard – use only source address |
| 要同时看源地址和目的地址              | **Extended ACL** | 板书 p.1：extend – both source and destination and more                                                      |
| 要挡 Telnet（TCP 23），其他服务照常  | **Extended ACL** | 端口号在 TCP / UDP 头里，只有 extended 能看（Slide 41、47）                                                             |
| Cisco 建议放在离目的地最近的地方       | **Standard ACL** | Slide 55：Standard ACLs – as close as possible to the packet's destination（因为它只认源，放早了会误伤）                  |
| Cisco 建议放在离源最近的地方         | **Extended ACL** | Slide 55：Extended ACLs – as close as possible to the packet's source（条件够细，早点丢省带宽）                         |
| 一条语句里写了好几个条件，全部满足才算匹配     | **Extended ACL** | Slide 41：When a command lists multiple criteria, all the criteria must be true                            |
| 编号 100–199、2000–2699      | **Extended ACL** | Slide 15、41                                                                                               |
| 可以用 host 和 any 关键字        | **两种都可以**        | Slide 27–28、35、42：两种都能用；standard 里 host 还可以省略                                                             |
| 可以用名字而不是编号来配置             | **两种都可以**        | Slide 32：named standard 和 named extended 都有                                                               |
| 最后都有一句看不见的 deny any       | **两种都可以**        | Slide 29、57：implicit deny any at the end of all access lists                                              |
| 语句里必须先写协议（ip / tcp / udp） | **Extended ACL** | Slide 42：extended 至少要写 protocol type、source、destination                                                   |

深讲：[ACL 页](../final-3-acl/) 的 §9 把 review 的四张拓扑都放进了模拟器。

---

## Module 5 · VLANs

### 5.1 🔴 VLAN's

**懂什么**：VLAN = 在交换机上用软件把端口分成几个**逻辑**的 LAN，按功能 / 部门 / 应用分，不管物理位置。

**为什么**：传统 LAN 是按物理位置（同一台 hub / 交换机）分的；VLAN 让一台交换机变成几个互相隔离的二层网络。人搬了座位，只要还在同一个 VLAN，地址不用改。

**课件**：Lec 5 Slides 2–4。

*（网页版此处是点选练习：VLAN 这一章：说的是哪一个？；下表是全部题目和答案）*

| 情景                             | 答案                | 理由                                                                             |
| ------------------------------ | ----------------- | ------------------------------------------------------------------------------ |
| 按部门、功能、应用把设备分组，不管它们在哪一层楼       | **VLAN**          | Slide 3：logical grouping … regardless of their physical segment location       |
| 一个 VLAN = 一个广播域                | **VLAN**          | Slide 3：One logical broadcast domain                                           |
| 让不同 VLAN 之间能通信                 | **路由器 / 三层交换机**   | Slide 5、7：unless a router is configured to enable inter-VLAN routing；三层交换机也常做  |
| 每个 VLAN 要有一个不同的网段，它在每个网段上有一个接口 | **路由器 / 三层交换机**   | Slide 7：Each VLAN must have a unique Layer 3 network or subnet address         |
| 两台交换机之间的一条线，同时带好几个 VLAN 的流量    | **Trunk**         | Slide 5、12：Trunk link carry traffic for multiple VLAN；不属于某一个 VLAN              |
| 概念来自电话公司：一条线同时传很多通电话           | **Trunk**         | Slide 11：History of Trunking                                                   |
| 在帧头里放一个标识，让下一台交换机知道这帧属于哪个 VLAN | **Frame tagging** | Slide 14–15：Places a unique identifier in the header of each frame             |
| 帧离开 backbone 时，最后一台交换机把标识去掉    | **Frame tagging** | Slide 16：When frame exits the backbone, the last switch removes the identifier |
| Cisco 私有的打标签方式                 | **ISL**           | Slide 16：ISL – Cisco proprietary Inter-Switch Link Protocol                    |
| IEEE 标准的打标签方式                  | **802.1Q**        | Slide 16：802.1Q – IEEE standard                                                |
| 把整个原始帧包起来，前面加一个头、后面加一个 CRC     | **ISL**           | Slide 17 图：ISL \| Frame（课外：26 字节头 + 4 字节 CRC，封装式）                              |
| 在原始帧里面插入 4 字节标签（不是外面再包一层）      | **802.1Q**        | 课外补充：802.1Q 是 insert 式，插在源 MAC 后面                                              |
| 把没用的端口放进一个低权限的默认 VLAN          | **VLAN**          | Slide 10：VLANs Improve Network Security                                        |

### 5.2 🔴 VLAN Characteristics

**懂什么**：**1 个 VLAN = 1 个广播域 = 1 张 switching（bridging）table**（老师：# of VLAN = # of switching table）。

**为什么**：交换机只在同一个 VLAN 里转发帧，所以每个 VLAN 要单独记「哪个 MAC 在哪个端口」。广播（例如 ARP 找网关）也只在本 VLAN 里传。

**课件**：Slides 5–6。**考法**：Q25（3 个 VLAN → 3 张表，和 hub、端口数无关）、Q26（VLAN1 的广播 → 两台交换机上 VLAN1 的主机都收到）。

*（网页版此处可交互：给 E0–E3 选 VLAN、选谁发给谁，看每个 VLAN 的 MAC 表、广播传到哪、跨 VLAN 怎么走路由器；下面按板书 p.1 的分法依次发送）*

**板书 p.1：PC1、PC2 = VLAN 1；PC3、PC4 = VLAN 2｜PC1 → PC2**：192.168.1.12 和自己 192.168.1.11 在同一个网段（同一个 VLAN 1）→ 直接发给对方，不经过路由器。

| # | 帧                               | VLAN | 进口 | MAC (S → D)            | IP (S → D)                  | 交换机           | 听不到      |
| - | ------------------------------- | ---- | -- | ---------------------- | --------------------------- | ------------- | -------- |
| 1 | PC1 ARP 请求：谁是 192.168.1.12？     | 1    | E0 | MAC-1 → FFFF.FFFF.FFFF | 192.168.1.11 → 192.168.1.12 | flood → E1、E4 | E2、E3、E5 |
| 2 | PC2 ARP 回复：192.168.1.12 是 MAC-2 | 1    | E1 | MAC-2 → MAC-1          | 192.168.1.12 → 192.168.1.11 | forward → E0  | E2、E3、E5 |
| 3 | PC1 → PC2 数据                    | 1    | E0 | MAC-1 → MAC-2          | 192.168.1.11 → 192.168.1.12 | forward → E1  | E2、E3、E5 |

**板书 p.1：PC1、PC2 = VLAN 1；PC3、PC4 = VLAN 2｜PC1 → PC3**：192.168.2.13 不在自己的网段 192.168.1.0/24 → 要先交给默认网关（路由器）。 路由器拆掉帧头，查路由表：192.168.2.0/24 → Fa0/1（交换机 E5，VLAN 2）。重新封装：MAC 换成 MAC-6 → MAC-3，IP 不变。

| # | 帧                                  | VLAN | 进口 | MAC (S → D)            | IP (S → D)                  | 交换机           | 听不到      |
| - | ---------------------------------- | ---- | -- | ---------------------- | --------------------------- | ------------- | -------- |
| 1 | PC1 ARP 请求：谁是 192.168.1.1？         | 1    | E0 | MAC-1 → FFFF.FFFF.FFFF | 192.168.1.11 → 192.168.1.1  | flood → E1、E4 | E2、E3、E5 |
| 2 | R Fa0/0 ARP 回复：192.168.1.1 是 MAC-5 | 1    | E4 | MAC-5 → MAC-1          | 192.168.1.1 → 192.168.1.11  | forward → E0  | E2、E3、E5 |
| 3 | PC1 → 网关 R Fa0/0（第 1 段）            | 1    | E0 | MAC-1 → MAC-5          | 192.168.1.11 → 192.168.2.13 | forward → E4  | E2、E3、E5 |
| 4 | R Fa0/1 ARP 请求：谁是 192.168.2.13？    | 2    | E5 | MAC-6 → FFFF.FFFF.FFFF | 192.168.2.1 → 192.168.2.13  | flood → E2、E3 | E0、E1、E4 |
| 5 | PC3 ARP 回复：192.168.2.13 是 MAC-3    | 2    | E2 | MAC-3 → MAC-6          | 192.168.2.13 → 192.168.2.1  | forward → E5  | E0、E1、E4 |
| 6 | R Fa0/1 → PC3（第 2 段）               | 2    | E5 | MAC-6 → MAC-3          | 192.168.1.11 → 192.168.2.13 | forward → E2  | E0、E1、E4 |

**板书 p.1：PC1、PC2 = VLAN 1；PC3、PC4 = VLAN 2｜PC2 → 广播**：

| # | 帧       | VLAN | 进口 | MAC (S → D)            | IP (S → D)                   | 交换机           | 听不到      |
| - | ------- | ---- | -- | ---------------------- | ---------------------------- | ------------- | -------- |
| 1 | PC2 发广播 | 1    | E1 | MAC-2 → FFFF.FFFF.FFFF | 192.168.1.12 → 192.168.1.255 | flood → E0、E4 | E2、E3、E5 |

**PC4 放进 VLAN 3（没有路由器接口）｜PC4 → PC1**：192.168.1.11 不在自己的网段 192.168.3.0/24 → 要先交给默认网关（路由器）。 VLAN 3 在路由器上没有接口，没有网关 → 这个包出不了 VLAN 3。VLAN 之间只能靠路由器（Slide 5、7）。

**路由器 R 的路由表**

| 网段             | 接口            |
| -------------- | ------------- |
| 192.168.1.0/24 | Fa0/0（VLAN 1） |
| 192.168.2.0/24 | Fa0/1（VLAN 2） |

### 5.3 🔴 The Role of Routers in VLANs

**懂什么**：不同 VLAN 之间通信必须经过**路由器**；每个 VLAN 一个**唯一的网段**，路由器在这个网段上的接口就是它的网关。

**为什么**：VLAN 之间是两个隔离的二层网络 = 两个网段；跨网段只能靠三层设备查路由表。上面的模拟器选「跨 VLAN」的包：IP (S, D) 不变，MAC (S, D) 每一段换。

**课件**：Slide 7。

### 5.4 🔴 Benefits of VLANs

**懂什么**：搬位置不改地址 · **控制广播**（广播域变小）· 安全。

**课件**：Slides 8–9。

### 5.5 🔴 VLANs Improve Network Security

**懂什么**：限制每个 VLAN 的人数 · 没经 VLAN 管理程序批准不能加入 · **没用的端口放进低服务的默认 VLAN**。

**为什么**：不同 VLAN 的广播互相看不到，敏感部门单独一个 VLAN；跨 VLAN 必须经过路由器，就能在路由器上用 ACL 管。

**课件**：Slide 10。

### 5.6 🔴 Trunking Concepts

**懂什么**：**Access 口只属于一个 VLAN；trunk 口属于所有 VLAN**（老师原话）。Trunk = 两台交换机之间一根带多个 VLAN 的线。

**为什么**：不用 trunk，每个 VLAN 都要一根自己的线（access 口只能带一个）→ **线数 = VLAN 个数**；用 trunk 只要一根。

**课件**：Slides 11–13。**考法**：Q27（不用 trunk → 3 根）、Q28（同 VLAN 跨交换机 → 端口设成 trunk）。

### 5.7 🔴 Frame Tagging

**懂什么**：帧上 trunk 时在帧头加一个 VLAN 标识，对面交换机看标识就知道它属于哪个 VLAN；**离开 backbone 时最后一台交换机把标识去掉**，PC 收到普通帧。两种：**ISL**（Cisco 私有）、**802.1Q**（IEEE 标准）。

**为什么**：一根 trunk 上混着几个 VLAN 的帧，不标就分不清。

**课件**：Slides 14–17。

*（网页版此处可交互：给 PC1–PC8 选 VLAN，切换「每个 VLAN 一根线 / 802.1Q / ISL」，看每一段线上的帧；下面是 PC1 发广播的结果）*

**每个 VLAN 一根线（板书 p.2 左）**：交换机之间 2 根线；收到的 PC：PC2、PC5、PC6

| 一段           | 线上的帧                                                                | 发生了什么                                |
| ------------ | ------------------------------------------------------------------- | ------------------------------------ |
| PC1 → SW2 F1 | `DA(FFFF.FFFF.FFFF) \| SA(MAC-1) \| Type(0x0800) \| Data(…) \| FCS` | SW2 看进来的端口 F1 → 这是 VLAN 1 的帧         |
| SW2 F2 → PC2 | `DA(FFFF.FFFF.FFFF) \| SA(MAC-1) \| Type(0x0800) \| Data(…) \| FCS` | 同一台交换机上 VLAN 1 的端口也收到广播              |
| SW2 → SW1    | `DA(FFFF.FFFF.FFFF) \| SA(MAC-1) \| Type(0x0800) \| Data(…) \| FCS` | 走 VLAN 1 专用的那根线；帧不用改，因为这根线只属于 VLAN 1 |
| SW1 F1 → PC5 | `DA(FFFF.FFFF.FFFF) \| SA(MAC-1) \| Type(0x0800) \| Data(…) \| FCS` | SW1 从 VLAN 1 的端口收进来，送到 VLAN 1 的端口    |
| SW1 F2 → PC6 | `DA(FFFF.FFFF.FFFF) \| SA(MAC-1) \| Type(0x0800) \| Data(…) \| FCS` | SW1 从 VLAN 1 的端口收进来，送到 VLAN 1 的端口    |

**Trunk：802.1Q（板书 p.2 右）**：交换机之间 1 根线；收到的 PC：PC2、PC5、PC6

| 一段           | 线上的帧                                                                                      | 发生了什么                                               |
| ------------ | ----------------------------------------------------------------------------------------- | --------------------------------------------------- |
| PC1 → SW2 F1 | `DA(FFFF.FFFF.FFFF) \| SA(MAC-1) \| Type(0x0800) \| Data(…) \| FCS`                       | SW2 看进来的端口 F1 → 这是 VLAN 1 的帧                        |
| SW2 F2 → PC2 | `DA(FFFF.FFFF.FFFF) \| SA(MAC-1) \| Type(0x0800) \| Data(…) \| FCS`                       | 同一台交换机上 VLAN 1 的端口也收到广播                             |
| SW2 → SW1    | `DA(FFFF.FFFF.FFFF) \| SA(MAC-1) \| 802.1Q(VID 1) \| Type(0x0800) \| Data(…) \| FCS*(重算)` | SW2 在源 MAC 后面插入 4 字节的 802.1Q 标签（VLAN ID = 1），重算 FCS |
| SW1 F1 → PC5 | `DA(FFFF.FFFF.FFFF) \| SA(MAC-1) \| Type(0x0800) \| Data(…) \| FCS`                       | SW1 读标签 → VLAN 1，去掉标签，只送到 VLAN 1 的端口                |
| SW1 F2 → PC6 | `DA(FFFF.FFFF.FFFF) \| SA(MAC-1) \| Type(0x0800) \| Data(…) \| FCS`                       | SW1 读标签 → VLAN 1，去掉标签，只送到 VLAN 1 的端口                |

**Trunk：ISL**：交换机之间 1 根线；收到的 PC：PC2、PC5、PC6

| 一段           | 线上的帧                                                                                                        | 发生了什么                                                  |
| ------------ | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| PC1 → SW2 F1 | `DA(FFFF.FFFF.FFFF) \| SA(MAC-1) \| Type(0x0800) \| Data(…) \| FCS`                                         | SW2 看进来的端口 F1 → 这是 VLAN 1 的帧                           |
| SW2 F2 → PC2 | `DA(FFFF.FFFF.FFFF) \| SA(MAC-1) \| Type(0x0800) \| Data(…) \| FCS`                                         | 同一台交换机上 VLAN 1 的端口也收到广播                                |
| SW2 → SW1    | `ISL 头(26 B · VLAN 1) \| DA(FFFF.FFFF.FFFF) \| SA(MAC-1) \| Type(0x0800) \| Data(…) \| FCS \| ISL CRC(4 B)` | SW2 把整个帧包进 ISL：前面加 26 字节的 ISL 头（含 VLAN 1），后面加 4 字节 CRC |
| SW1 F1 → PC5 | `DA(FFFF.FFFF.FFFF) \| SA(MAC-1) \| Type(0x0800) \| Data(…) \| FCS`                                         | SW1 读标签 → VLAN 1，去掉标签，只送到 VLAN 1 的端口                   |
| SW1 F2 → PC6 | `DA(FFFF.FFFF.FFFF) \| SA(MAC-1) \| Type(0x0800) \| Data(…) \| FCS`                                         | SW1 读标签 → VLAN 1，去掉标签，只送到 VLAN 1 的端口                   |

深讲：[VLAN 页 §1–§6](../final-4-vlan-nat/) · [SA11、SA12](../final-6-sa/)

---

## Module 6 · Private Addressing · NAT · PAT

### 6.1 🔴 Private Addressing

**懂什么**：公网地址整个 Internet **唯一**；私网地址（RFC 1918：10.0.0.0/8、172.16.0.0–172.31.255.255、192.168.0.0/16）只在内部用，**Internet 路由器直接丢掉**。

**为什么**：公网地址不够分，所以留出三段谁都可以在内部重复用的地址；代价是它们出不了门，要靠 NAT 换成公网地址。

**课件**：Lec 6 Slides 2–4。**考法**：Q1（公网地址必须在整个 Internet 唯一 → B）。

### 6.2 🔴 Network Address Translation (NAT)

**懂什么**：边界路由器把包的地址换掉：**出去改源，回来改目的**。四个术语：inside local（内部主机自己的地址）、inside global（外面看到的代表它的公网地址）、outside local、outside global。

**为什么**：inside / outside = **谁的**地址；local / global = **在哪边**看到。内部主机出去时，路由器记一条「inside local ↔ inside global」，回包靠这条找回是谁。

**课件**：Slides 5、13–16。

*（网页版此处是点选练习：NAT 四个地址术语：这是哪一个？；下表是全部题目和答案）*

| 情景                                        | 答案                 | 理由                                                                                             |
| ----------------------------------------- | ------------------ | ---------------------------------------------------------------------------------------------- |
| Slide 15 里内部 web server 自己网卡上配的 10.0.0.10 | **Inside Local**   | Slide 16：assigned to a host inside a network，通常是 RFC 1918 私有地址                                 |
| Slide 15 里外部用户在浏览器里输入的 179.9.8.10         | **Inside Global**  | 代表内部主机出现在外面世界的合法地址                                                                             |
| PC100 自己配的 200.3.4.6（板书 p.1），由它的主人分配      | **Outside Global** | Slide 16：assigned to a host on the outside network. The owner of the host assigns this address |
| Slide 22 里三台主机共用的 200.1.1.2               | **Inside Global**  | 一个 Inside Global 代表多个 Inside Local（one or more inside local IP address）                        |
| 内部主机眼里外部服务器的地址（没做 outside NAT 时和对方真实地址相同） | **Outside Local**  | Slide 16：The IP address of an outside host as it known to the hosts in the inside network      |
| Slide 18 里发包的 10.1.1.1                    | **Inside Local**   | 内部主机的私有地址，NAT 表左边那一列                                                                           |
| Slide 18 地址池里被拿走的 200.1.1.1               | **Inside Global**  | NAT 表右边那一列：翻译后的公网地址                                                                            |
| Slide 5 的 www\.cisco.com 自己的地址 170.1.1.1  | **Outside Global** | 外部主机由它的主人分配的真实地址                                                                               |
| Slide 20 NAT 表左边的 10.20.20.3              | **Inside Local**   | Inside Local 列                                                                                 |

### 6.3 🔴 Static NAT

**懂什么**：**一对一、固定**的映射。

**为什么**：外面的人要**主动**连进来（例如公司 web server），就必须事先知道一个不变的公网地址；所以 static NAT 给服务器用。它不省地址。

**课件**：Slides 19–20（Dynamic NAT 在 Slides 17–18，guide 没列，只作对比：地址池、临时一对一、池用完就丢包）。

### 6.4 🔴 Port Address Translation (PAT)

**懂什么**：**多对一**（overload）：很多内部主机共用一个公网 IP，靠**源端口**区分。挑端口：① 尽量保留原端口 → ② 被占了找第一个可用的 → ③ 这个 IP 用完换下一个 IP → ④ 全满才丢。

**为什么**：回包只能靠 (公网 IP, 端口) 找回内部主机，所以每个组合同一时间只能给一个会话。一个公网 IP 有几万个端口，几百人共用绰绰有余。

**课件**：Slides 6–12（端口号基础）、21–24。**考法**：Q29（/29 只有 6 个可用公网地址，300 人同时上网 → RFC 1918 + PAT）。简答：填 NAT 表和每一段的 IP:port (S, D)（[SA13](../final-6-sa/)）。

**练**：内部两台主机用同一个源端口出去，看 PAT 怎么改第二台的端口；回包怎么找回去。

*（网页版此处可交互：选 Static / Dynamic / PAT，让内部主机往外发包、对方回包、外面主动连进来，看 NAT 表和被改掉的字段；下面是几个预设的结果）*

**板书 p.1 用 Static NAT：PC1 → PC100，再 PC100 → PC1**

| 包               | 翻译前 IP (S, D)            | 翻译前 Port (S, D) | 翻译后 IP (S, D)                | 翻译后 Port (S, D) | 说明                                                                                                                       |
| --------------- | ------------------------ | --------------- | ---------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------ |
| PC1 → PC100     | (192.168.1.2, 200.3.4.6) | (49152, 80)     | **(200.1.1.1, 200.3.4.6)**   | (49152, 80)     | 静态表里早就有 192.168.1.2 ↔ 200.1.1.1，直接换源地址（Slide 19：static map created）。 出去时只改源 IP（Slide 14：NAT changes the source IP）；端口不动。 |
| PC100 → PC1（回包） | (200.3.4.6, 200.1.1.1)   | (80, 49152)     | **(200.3.4.6, 192.168.1.2)** | (80, 49152)     | 查表：200.1.1.1 ↔ 192.168.1.2 → 把目的 IP 换回内部地址，源地址不动。 静态映射永远在表里，所以外面可以主动访问这台内部主机（Slide 19：适合要从 Internet 访问的服务器）。             |

| Inside Local | Inside Global | 类型 |
| ------------ | ------------- | -- |
| 192.168.1.2  | 200.1.1.1     | 静态 |
| 192.168.1.3  | 200.1.1.2     | 静态 |
| 192.168.2.2  | 200.1.1.3     | 静态 |

**板书 p.1 用 Dynamic NAT（池子 3 个地址）：四台 PC 同时上网**

| 包           | 翻译前 IP (S, D)            | 翻译前 Port (S, D) | 翻译后 IP (S, D)              | 翻译后 Port (S, D) | 说明                                                                                                                          |
| ----------- | ------------------------ | --------------- | -------------------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------- |
| PC1 → PC100 | (192.168.1.2, 200.3.4.6) | (49152, 80)     | **(200.1.1.1, 200.3.4.6)** | (49152, 80)     | 192.168.1.2 符合翻译条件、表里没有它 → 从地址池拿第一个空闲的 200.1.1.1，写进 NAT 表（Slide 18 ②③）。 出去时只改源 IP（Slide 14：NAT changes the source IP）；端口不动。 |
| PC3 → PC100 | (192.168.2.2, 200.3.4.6) | (49152, 80)     | **(200.1.1.2, 200.3.4.6)** | (49152, 80)     | 192.168.2.2 符合翻译条件、表里没有它 → 从地址池拿第一个空闲的 200.1.1.2，写进 NAT 表（Slide 18 ②③）。 出去时只改源 IP（Slide 14：NAT changes the source IP）；端口不动。 |
| PC5 → PC100 | (192.168.3.2, 200.3.4.6) | (49152, 80)     | **(200.1.1.3, 200.3.4.6)** | (49152, 80)     | 192.168.3.2 符合翻译条件、表里没有它 → 从地址池拿第一个空闲的 200.1.1.3，写进 NAT 表（Slide 18 ②③）。 出去时只改源 IP（Slide 14：NAT changes the source IP）；端口不动。 |
| PC7 → PC100 | (192.168.4.2, 200.3.4.6) | (49152, 80)     | **丢弃**                     | —               | 地址池 3 个公网地址都被占了 → 路由器直接丢包，用户只能等某个条目超时再试（Slide 17）。                                                                          |

| Inside Local | Inside Global | 类型 |
| ------------ | ------------- | -- |
| 192.168.1.2  | 200.1.1.1     | 动态 |
| 192.168.2.2  | 200.1.1.2     | 动态 |
| 192.168.3.2  | 200.1.1.3     | 动态 |

**板书 p.1 用 PAT（一个公网 IP 200.1.1.1）：同样四台 PC 都能上网**

| 包                        | 翻译前 IP (S, D)            | 翻译前 Port (S, D) | 翻译后 IP (S, D)                | 翻译后 Port (S, D) | 说明                                                                                                               |
| ------------------------ | ------------------------ | --------------- | ---------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------- |
| PC1 → PC100              | (192.168.1.2, 200.3.4.6) | (49152, 80)     | **(200.1.1.1, 200.3.4.6)**   | (49152, 80)     | 200.1.1.1 上端口 49152 没人用 → 保留原来的源端口（Slide 24：PAT tries to preserve the source port）。 出去时改的是源 IP 和源端口；目的地址、目的端口不动。 |
| PC3 → PC100              | (192.168.2.2, 200.3.4.6) | (49152, 80)     | **(200.1.1.1, 200.3.4.6)**   | (1024, 80)      | 200.1.1.1 上端口 49152 已被别的内部主机占用 → 找第一个空闲端口 1024（Slide 24）。 出去时改的是源 IP 和源端口；目的地址、目的端口不动。                           |
| PC5 → PC100              | (192.168.3.2, 200.3.4.6) | (49152, 80)     | **(200.1.1.1, 200.3.4.6)**   | (1025, 80)      | 200.1.1.1 上端口 49152 已被别的内部主机占用 → 找第一个空闲端口 1025（Slide 24）。 出去时改的是源 IP 和源端口；目的地址、目的端口不动。                           |
| PC7 → PC100              | (192.168.4.2, 200.3.4.6) | (49152, 80)     | **(200.1.1.1, 200.3.4.6)**   | (1026, 80)      | 200.1.1.1 上端口 49152 已被别的内部主机占用 → 找第一个空闲端口 1026（Slide 24）。 出去时改的是源 IP 和源端口；目的地址、目的端口不动。                           |
| PC100 → PC7（回包）          | (200.3.4.6, 200.1.1.1)   | (80, 1026)      | **(200.3.4.6, 192.168.4.2)** | (80, 49152)     | 查表：200.1.1.1:1026 ↔ 192.168.4.2:49152 → 把目的 IP 和目的端口换回去。                                                         |
| PC100 主动连 200.1.1.1:3389 | (200.3.4.6, 200.1.1.1)   | (80, 3389)      | **丢弃**                       | —               | NAT 表里没有 200.1.1.1:3389 这一项 → 路由器不知道该交给内部哪台主机，丢弃。外面的人不能主动连进来——这就是「地址隐藏」。                                         |

| Inside Local      | Inside Global   | 类型  |
| ----------------- | --------------- | --- |
| 192.168.1.2:49152 | 200.1.1.1:49152 | PAT |
| 192.168.2.2:49152 | 200.1.1.1:1024  | PAT |
| 192.168.3.2:49152 | 200.1.1.1:1025  | PAT |
| 192.168.4.2:49152 | 200.1.1.1:1026  | PAT |

**Slide 22：三台主机共用 200.1.1.2**

| 包                 | 翻译前 IP (S, D)         | 翻译前 Port (S, D) | 翻译后 IP (S, D)              | 翻译后 Port (S, D) | 说明                                                                                                              |
| ----------------- | --------------------- | --------------- | -------------------------- | --------------- | --------------------------------------------------------------------------------------------------------------- |
| 10.1.1.1 → Server | (10.1.1.1, 170.1.1.1) | (1024, 80)      | **(200.1.1.2, 170.1.1.1)** | (1024, 80)      | 200.1.1.2 上端口 1024 没人用 → 保留原来的源端口（Slide 24：PAT tries to preserve the source port）。 出去时改的是源 IP 和源端口；目的地址、目的端口不动。 |
| 10.1.1.2 → Server | (10.1.1.2, 170.1.1.1) | (1024, 80)      | **(200.1.1.2, 170.1.1.1)** | (1025, 80)      | 200.1.1.2 上端口 1024 已被别的内部主机占用 → 找第一个空闲端口 1025（Slide 24）。 出去时改的是源 IP 和源端口；目的地址、目的端口不动。                           |
| 10.1.1.3 → Server | (10.1.1.3, 170.1.1.1) | (1033, 80)      | **(200.1.1.2, 170.1.1.1)** | (1033, 80)      | 200.1.1.2 上端口 1033 没人用 → 保留原来的源端口（Slide 24：PAT tries to preserve the source port）。 出去时改的是源 IP 和源端口；目的地址、目的端口不动。 |

| Inside Local  | Inside Global  | 类型  |
| ------------- | -------------- | --- |
| 10.1.1.1:1024 | 200.1.1.2:1024 | PAT |
| 10.1.1.2:1024 | 200.1.1.2:1025 | PAT |
| 10.1.1.3:1033 | 200.1.1.2:1033 | PAT |

**Slide 15：外部用户访问 http\://179.9.8.10**

| 包                      | 翻译前 IP (S, D)           | 翻译前 Port (S, D) | 翻译后 IP (S, D)              | 翻译后 Port (S, D) | 说明                                                                                                          |
| ---------------------- | ----------------------- | --------------- | -------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------- |
| 外部用户 主动连 179.9.8.10:80 | (150.1.1.1, 179.9.8.10) | (49152, 80)     | **(150.1.1.1, 10.0.0.10)** | (49152, 80)     | 查表：179.9.8.10 ↔ 10.0.0.10 → 把目的 IP 换回内部地址，源地址不动。 静态映射永远在表里，所以外面可以主动访问这台内部主机（Slide 19：适合要从 Internet 访问的服务器）。 |

| Inside Local | Inside Global | 类型 |
| ------------ | ------------- | -- |
| 10.0.0.2     | 179.9.8.80    | 静态 |
| 10.0.0.10    | 179.9.8.10    | 静态 |

*（网页版此处是点选练习：NAT 这一章：说的是哪一种？；下表是全部题目和答案）*

| 情景                                                           | 答案                 | 理由                                                                                                               |
| ------------------------------------------------------------ | ------------------ | ---------------------------------------------------------------------------------------------------------------- |
| 公司的 web server 必须让 Internet 上的人随时用同一个公网地址访问                  | **Static NAT**     | Slide 19：particularly useful for hosts which must have a consistent address that is accessible from the Internet |
| 池子里 5 个公网地址都被占了，第 6 台主机的包被直接丢掉                               | **Dynamic NAT**    | Slide 17：all the pooled IP addresses are in use, the router simply discards the packet                           |
| 用不同的源端口号区分翻译，多个私有地址共用一个公网地址                                  | **PAT / Overload** | Slide 23：PAT uses unique source port numbers on the inside global IP address                                     |
| 转换会增加延迟，CPU 要看每一个包决定要不要翻译                                    | **都不是 / NAT 的通病**  | Slide 26：Issues with NAT，所有 NAT 都有                                                                               |
| 条目一段时间不用就超时（默认 24 小时）                                        | **Dynamic NAT**    | Slide 17：Dynamic translations are temporary and they eventually time out                                         |
| 完全不省 IP 地址，但也不会因为地址不够而丢包                                     | **Static NAT**     | Slide 19：No conservation of IP addresses · No packets dropped due to lack of addresses                           |
| 源端口被占了就找第一个可用端口；这个 IP 端口用完了就换池子里的下一个 IP                      | **PAT / Overload** | Slide 24                                                                                                         |
| 板书：one public → 4,000 private                                | **PAT / Overload** | 一个公网 IP 靠端口号带几千台内部主机                                                                                             |
| 定义一个地址池 + 一个「哪些内部地址要翻译」的条件（如 10.1.1.0 – 10.1.1.255）          | **Dynamic NAT**    | Slide 17–18：sets up a pool … and defines criteria for the set of inside local IP addresses                       |
| Internet 上的人很难追踪到包的原始源地址（loss of end-to-end IP traceability） | **都不是 / NAT 的通病**  | Slide 25 列为 NAT Benefits：所有 NAT 都隐藏内部地址                                                                          |
| 不用 PAT 的话，同时上网的主机数最多 = 池子里的地址数                               | **Dynamic NAT**    | Slide 23 最后一条：Without PAT, NAT can concurrently support only the number of hosts defined in the NAT pool         |

### 6.5 🔴 NAT Benefits

**懂什么**：Slide 25 一共**四条**：① 换 ISP 不用给每台主机重新编址 ② 端口复用**节省公网地址** ③ 保护网络：私网不对外通告地址和内部拓扑 ④ **失去端到端可追踪性**——黑客很难找到原始地址（课件把它列在**好处**里）。

**为什么**：①③ 都来自「内部用私网地址、对外只露公网地址」；② 来自 PAT；④ 是③ 的另一面。

**课件**：Slide 25（Slide 26 的代价——延迟、CPU 看每个包——guide 没列）。

深讲：[NAT 页 §7–§11](../final-4-vlan-nat/#7--公网地址-vs-私网地址q1) · [SA14、SA15](../final-6-sa/)

---

## 过完以后：自测清单

每一行都能**不看笔记**说出「为什么」，这个 bullet 就过了；说不出来的回到对应小节。

| Module | 能做到                                                                                      |
| ------ | ---------------------------------------------------------------------------------------- |
| 1      | 给两台路由器写两个方向的 `ip route`；说出静态和默认路由在路由表里怎么显示；找不到路时会怎样                                      |
| 2      | 给拓扑和 network 命令，推谁到不了谁；读 `[120/3]`；几个来源选哪条；浮动静态路由为什么能当备份                                 |
| 3      | 三张表各装什么；给 cost 和 RD 算 FD / S / FS；读 topology 输出的第一个数；successor 断了两种情况                    |
| 4      | 写 standard 和 extended ACL；通配符；host / any 什么时候能省；first match、implicit deny；放哪台哪个口哪个方向、为什么 |
| 5      | 几个 VLAN 几张表；广播谁收到；不用 trunk 几根线；access vs trunk；为什么跨 VLAN 要路由器                            |
| 6      | 公网 vs 私网；四个 NAT 术语；static vs PAT 各给谁用；PAT 挑端口的顺序；四条好处                                    |

全部过完 → 做 [29 题解析](../final-1-mcq/)，再手写 [简答题](../final-6-sa/) 的 SA5、SA6b、SA7、SA11、SA13。

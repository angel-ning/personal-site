---
title:
  en: "Final Review · EIGRP in Depth (Lec 3): Three Tables, FD / RD, Successor, Feasible Successor, DUAL"
  zh: "期末复习 · EIGRP 专题（Lec 3）：三张表、FD / RD、Successor、Feasible Successor、DUAL"
summary:
  en: "EIGRP is one of the two topics the final guide stresses, so it gets its own page, following the guide's four headings: overview, neighbor table, topology table and the DUAL finite-state machine. Covers what EIGRP is and why it converges fast, the three tables and what lives in each, Hello and hold time, FD and RD, successor and feasible successor, the feasibility condition RD < FD and why it prevents loops, what DUAL does when a successor fails (promote the FS, or go Active and query), reading show ip eigrp topology and show ip route numbers, configuration, a RIP vs EIGRP comparison, the review questions, practice presets and English answer templates."
  zh: "Final guide 里老师强调的两个重点之一，单独一页，顺序跟 guide 的四个标题走：EIGRP Overview → Neighbor Table → Topology Table → DUAL FSM。讲 EIGRP 是什么、为什么收敛快；三张表各放什么；Hello 和 hold time；FD 和 RD；successor 和 feasible successor；可行条件 RD < FD 为什么保证无环；successor 断了 DUAL 怎么处理（FS 直接升级，或者变 Active 发 Query）；读 show ip eigrp topology 和 show ip route 里的数字；配置命令；RIP vs EIGRP；review 原题；练习预设和英文答题模板。"
week: 0
date: 2026-12-09
tags: [FinalReview, EIGRP, DUAL, Feasible Successor, Topology Table, Neighbor Table]
---
# 期末复习 · EIGRP 专题（Lec 3）

**主题：EIGRP 维护三张表。邻居表记谁是邻居，拓扑表记所有邻居报来的所有路，路由表只放最好的那条 (successor)。拓扑表里事先挑好一条保证不成环的备胎 (feasible successor)，主路一断就直接换上去，不用重新算，所以 EIGRP 收敛快。**

> 优先级：🔴 必考核心 · 🟡 需要理解 · 🟢 了解即可
>
> **依据**：Final guide Module 3 列了 **EIGRP Overview、Neighbor Table、Topology Table、DUAL Finite-state Machine (FSM)**，就是 Lec 3 Slides 3–15 全部；老师在 review 课上说 EIGRP 和 ACL 是**最重点**。Final Review Q2、Q3、Q4、Q7 考 EIGRP。原始笔记：[第 3 周](../../lectures/week-03/) · [Lab 3](../../labs/lab-03/)。

> **🧠 老师 review 课上的原话（我的课堂笔记）**
>
> - EIGRP: **faster convergence**, using topology table to **convert FS to S**.
> - **S** keep in the **topology table and routing table**.
> - **No S, no FS, then run the DUAL**.
> - `show ip eigrp …`：**first number** is the FD（括号里第一个数）。
>
> 这四句分别对应下面的 [§1.2](#12--为什么收敛快老师强调)、[§5.1](#51--successor-和-feasible-successor-放在哪张表)、[§6](#6--dual-有限状态机successor-断了以后) 和 [§7.1](#71--读-show-ip-eigrp-topology老师强调第一个数)。

## 本页大纲

- **[0. 核心地图](#0-核心地图)**
- **[1. 🔴 EIGRP Overview（Slides 3–4，Q7）](#1--eigrp-overviewslides-34q7)**
- **[2. 🔴 三张表（Slide 5，Q2）](#2--三张表slide-5q2)**
- **[3. 🔴 Neighbor Table（Slides 6–7）](#3--neighbor-tableslides-67)**
- **[4. 🔴 Topology Table：FD、RD、接口、状态（Slides 8–12）](#4--topology-tablefdrd接口状态slides-812)**
- **[5. 🔴 Successor 和 Feasible Successor（Slides 13–15，Q3）](#5--successor-和-feasible-successorslides-1315q3)**
- **[6. 🔴 DUAL 有限状态机：successor 断了以后](#6--dual-有限状态机successor-断了以后)**
- **[7. 🔴 读 show 输出里的数字](#7--读-show-输出里的数字)**
- **[8. 🟡 配置命令（Lab 3）](#8--配置命令lab-3)**
- **[9. 🔴 RIP vs EIGRP](#9--rip-vs-eigrp)**
- **[10. 🟢 课外：RTP 和 PDM（Q4）](#10--课外rtp-和-pdmq4)**
- **[11. 自测题和英文答题模板](#11-自测题和英文答题模板)**

---

## 0. 核心地图

```
              Hello 包                     邻居的更新                    DUAL 挑最好的
 邻居 ──────────────────▶ Neighbor table ─────────────────▶ Topology table ───────────────▶ Routing table
                          谁是邻居、哪个接口、               每个目的地的「所有」路：          只放 Successor
                          Hold time 倒数                     (经这个邻居的总距离 / RD)          D 10.1.0.0 [90/FD]
                                                             Successor   ← 总距离最小 = FD
                                                             Feasible S. ← RD < FD（备胎，只在这张表）
                                                             其他        ← RD ≥ FD（可能有环）

Successor 断了：
  ├─ 还有等价的 successor → 直接用剩下的
  ├─ 有 FS → FS 立刻升为 successor，路由保持 Passive（快，老师说的 faster convergence）
  └─ 没有 FS → 路由变 Active，DUAL 向邻居发 Query，等 Reply 重新算（慢）
```

---

## 1. 🔴 EIGRP Overview（Slides 3–4，Q7）

### 1.1 它是什么

**EIGRP = Enhanced Interior Gateway Routing Protocol**（增强型内部网关路由协议）。逐词拆开：

- **Interior Gateway**：在**一个组织内部**（一个自治系统 AS 里）用的路由协议，所以是 IGP。
- **Enhanced**：它是 Cisco 早年的 **IGRP** 的增强版。

| Slide 原文                                                                                                                                                                    | 中文 / 小白解释                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| **Cisco-proprietary** routing protocol based on IGRP                                                                                                                        | **Cisco 私有**：只有 Cisco 路由器能跑（对比 RIP 是开放标准）                   |
| EIGRP routers actively establish relationships with their neighbors like OSPF (**use Hello packets**)                                                                       | 主动用 Hello 包认识邻居，不像 RIP 那样只是闷头广播                             |
| Supports **CIDR and VLSM**                                                                                                                                                  | 路由更新里带子网掩码，可以用任意长度的掩码（RIP V1 不行）                            |
| Compared to IGRP, EIGRP boasts **faster convergence** and superior handling of **routing loops**                                                                            | 比 IGRP 收敛快、防环好                                              |
| EIGRP can replace Novell RIP and AppleTalk RTMP                                                                                                                             | 一个 EIGRP 能同时给 IP、IPX、AppleTalk 算路                           |
| Technically, EIGRP is an **advanced distance-vector** routing protocol commonly associated with link-state protocols such as **partial updates** and **neighbor discovery** | 骨子里是距离矢量，但借了链路状态的两个特点 → Lec 1 叫它 **balanced hybrid**（Q7 答案） |
| **Easier to configure than OSPF**                                                                                                                                           | 比 OSPF 好配                                                   |
| **Metric**: **bandwidth and delay** by default, option to use load and reliability                                                                                          | 默认只看带宽和延迟（RIP 只看跳数）                                         |
| When a topology change occurs, **only routing table changes are propagated**, not the entire routing table (**triggered update**)                                           | 网络变了才发，而且只发变化的部分                                            |
| Use **less bandwidth, memory and processor** overhead                                                                                                                       | 省带宽、内存、CPU                                                  |

**再加两个必背数字**：**AD = 90**（内部 EIGRP 路由；外部路由 170）；路由表里 EIGRP 学来的路以 **D** 开头（D 来自 DUAL）。

> **📌 「距离矢量」和「链路状态」各借了什么（Q7）**
>
> | 特点                     | 来自         | 在 EIGRP 里                         |
> | ---------------------- | ---------- | --------------------------------- |
> | 只知道「邻居说它到目的地多远」，不画全网地图 | 距离矢量       | topology table 里存的就是每个邻居报的距离 (RD) |
> | 用 Hello 发现邻居、维持邻居关系    | 链路状态（OSPF） | neighbor table                    |
> | 网络变化时才发、只发变的部分         | 链路状态       | partial / triggered update        |
>
> 所以题目说「combination of both distance vector and link state features」→ **EIGRP**。RIP 是纯距离矢量，OSPF 是纯链路状态（OSPF 不在期末范围，只用来排除选项）。

### 1.2 🔴 为什么收敛快（老师强调）

**收敛 (convergence)**：网络变了以后，所有路由器的路由表重新一致、恢复正常转发所花的时间。

- **RIP**：主路断了，要等邻居的周期性更新（每 30 秒）慢慢传过来，几轮之后才知道新路，可能要几分钟。
- **EIGRP**：拓扑表里**早就算好了备胎**（feasible successor）。主路一断，直接把 FS **升为 successor (convert FS to S)**，放进路由表，**不用问任何邻居**，几乎瞬间完成。

老师那句「faster convergence, using topology table to convert FS to S」就是这个意思：快的原因是**拓扑表里提前存了保证无环的备用路**。

### 1.3 Routed protocol vs Routing protocol（板书 p.1）

![Routed vs Routing：IP → EIGRP；Novell IPX → Novell RIP；AppleTalk → RTMP](images/BOARD_ROUTED.png)

*✍️ Routed vs Routing：IP → EIGRP；Novell IPX → Novell RIP；AppleTalk → RTMP（5190M03 supp p.1）*

|     | **Routed protocol**（被路由的协议） | **Routing protocol**（路由协议） |
| --- | --------------------------- | -------------------------- |
| 是什么 | 包本身用的地址格式，**被路由器转发的货物**     | 路由器之间**交换路由信息**、填路由表用的协议   |
| 例子  | **IP**、Novell IPX、AppleTalk | RIP、EIGRP、Novell RIP、RTMP  |
| 类比  | 快递包裹上的地址格式                  | 快递站之间互相通报「哪条路能到哪里」         |

Q2 说「tables … for **each routed protocol** it supports」：EIGRP 给 IP 一套三张表、IPX 一套、AppleTalk 一套。

---

## 2. 🔴 三张表（Slide 5，Q2）

**EIGRP maintains three tables：Neighbor table、Topology table、Routing table**。

| 表                      | 里面有什么                                                 | 从哪来             | 看的命令                      |
| ---------------------- | ----------------------------------------------------- | --------------- | ------------------------- |
| **Neighbor table** 邻居表 | 每个邻居的 IP、连着它的接口、Hold time、Uptime                      | 收到的 **Hello** 包 | `show ip eigrp neighbors` |
| **Topology table** 拓扑表 | 每个目的地、**所有**邻居报来的**所有**路径；每条带 (总距离 / RD)、出接口、P / A 状态 | 邻居发来的更新         | `show ip eigrp topology`  |
| **Routing table** 路由表  | 每个目的地**最好的**路 = **successor**（最多 4 条等价）               | DUAL 从拓扑表里挑     | `show ip route`           |

**干扰项**（Q2）：adjacency table（OSPF 的叫法，只是「类似」neighbor table）、link state table（OSPF）、ARP table（IP → MAC，所有设备都有，和 EIGRP 无关）。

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

---

## 3. 🔴 Neighbor Table（Slides 6–7）

| Slide 原文                                                                                                                               | 中文 / 小白解释                                       |
| -------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| Each EIGRP router maintains a neighbor table (from **hello packets** received from adjacent EIGRP routers) that lists adjacent routers | 收到谁的 Hello，谁就进邻居表                               |
| **Comparable to** the adjacency database that OSPF uses                                                                                | 和 OSPF 的邻接数据库是一个意思（但名字不同，Q2 别选 adjacency table） |
| There is a table **for each protocol** that EIGRP supports                                                                             | IP、IPX、AppleTalk 各一张                            |
| Newly discovered neighbors are learned, the **address and interface** of the neighbor are recorded                                     | 记下邻居的 IP 和连着它的接口                                |

### 3.1 Hello 和 Hold time

- **Hello**：每隔一段时间（Hello interval）发一个小包告诉邻居「我还活着」。
- **Hold time**：**多久没收到这个邻居的 Hello，就认为它挂了**。一般是 Hello 间隔的 **3 倍**。
- 邻居挂了 → 经过它的路全部失效 → 如果它是某个目的地的 successor，DUAL 开始处理（[§6](#6--dual-有限状态机successor-断了以后)）。

> **✍️ 板书 p.2 下：A：Hello 10 / Hold 30，B：Hello 11 / Hold 33**
>
> - 3 倍关系：10 → 30，11 → 33。
> - 两台路由器的数字**不一样**照样能成为邻居：每台在自己的 Hello 里告诉对方「你等我多久」，A 最多等 B 33 秒，B 最多等 A 30 秒。

### 3.2 读 Slide 7 的 `show ip eigrp neighbors`

![show ip eigrp neighbors：三个邻居，Hold 一栏 11–13 秒在倒数](images/page_07.png)

*show ip eigrp neighbors：三个邻居，Hold 一栏 11–13 秒在倒数（Lec 3 Slide 7）*

| 列               | 意思                                            |
| --------------- | --------------------------------------------- |
| **Address**     | 邻居的 IP（200.10.10.10、200.10.10.5、199.55.32.10） |
| **Interface**   | 从哪个接口连着它（Se1、Se0、Et0）                         |
| **Hold (sec)**  | 还剩几秒。每收到一个 Hello 就重置；倒数到 0 → 判定邻居挂了           |
| Uptime          | 邻居关系维持了多久                                     |
| SRTT / RTO      | 平均往返时间、重传超时（🟢 和 RTP 的可靠传输有关）                 |
| Q Cnt / Seq Num | 排队待发的包数、最后一个包的序号（🟢）                          |

Hold 都在 11–13：默认 hold 15 秒、Hello 每 5 秒一个，所以总是从 15 倒数到 10 左右就被重置（🟢 课外：Cisco 以太网默认值）。

---

## 4. 🔴 Topology Table：FD、RD、接口、状态（Slides 8–12）

### 4.1 它装什么

| Slide 原文                                                                               | 中文 / 小白解释                          |
| -------------------------------------------------------------------------------------- | ---------------------------------- |
| Every EIGRP router maintains a topology table **for each configured network protocol** | 每种 routed protocol 一张              |
| Topology table is made up of **all the EIGRP routing tables in the autonomous system** | 邻居们报来的路由汇总在这里                      |
| **All learned routes** to a destination are maintained in the topology table           | 不只最好的，**所有**学到的路都留着，这是能「提前备好备胎」的前提 |

每条路有四项信息（Slides 9–10）：

| 字段                       | 英文定义                                                                                     | 中文                                                              |
| ------------------------ | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| **FD** Feasible Distance | the **lowest calculated metric** to each destination                                     | 我**自己**到目的地的**最短**总距离                                           |
| **RD** Reported Distance | distance **reported by an adjacent neighbor** to a specific destination                  | **邻居**告诉我的、它自己到目的地的距离（也叫 Advertised Distance，AD 这个缩写和管理距离撞了，别混） |
| Interface information    | interface through which the destination can be reached                                   | 从哪个接口出去                                                         |
| **Route status**         | **Passive (P)** = stable and ready for use；**Active (A)** = being recomputed by **DUAL** | P 稳定可用；A 正在重新算                                                  |

### 4.2 🔴 FD 和 RD 怎么算

```
经过邻居 N 到目的地的总距离 = 我到 N 的链路 cost + N 报的 RD
FD = 所有邻居里，总距离最小的那个数
```

> **🧠 类比：问路去机场**
>
> 朋友 B 说「我家到机场 2 公里」→ **RD = 2**（B 报的）。你家到 B 家 1 公里，经过 B 总共 **1 + 2 = 3** 公里。问遍所有朋友，最近的是 3 公里 → **FD = 3**。

### 4.3 拓扑表怎么排（Slide 11）

- **DUAL** 用 neighbor table 和 topology table 里的信息，算出到每个目的地 cost 最低的路。
- 排序：**successor 在最上面** → 然后 **feasible successor** → 最下面是 DUAL 认为**可能成环**的路。

---

## 5. 🔴 Successor 和 Feasible Successor（Slides 13–15，Q3）

| Slide 原文                                                                                                                                                                  | 中文                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| **Successor** is a route selected as the **primary route** to reach a destination                                                                                         | 主路由                                      |
| Successor places in the **routing table** and a copy is placed in the **topology table**                                                                                  | **两张表都有**                                |
| There can be **up to four successor routes** for any particular destination                                                                                               | 总距离一样小的最多 4 条，一起用（负载分担）                  |
| **Feasible Successor (FS)** is a **backup route (loop-free)**                                                                                                             | 备用路由，**保证不成环**（Q3 答案）                    |
| FS routes are identified **at the same time** the successors are identified but are kept in the **topology table only**. **Multiple** feasible successors can be retained | 和 successor 同时算出来；**只在拓扑表**，不进路由表；可以有好几条 |
| Feasible successor must have a **lower advertised cost than the current successor cost**                                                                                  | **可行条件：RD < FD**                        |
| If a successor route goes down, a FS route is **promoted to successor** status (from topology table)                                                                      | 主路断了，备胎直接升正                              |

### 5.1 🔴 Successor 和 Feasible Successor 放在哪张表

|                             | Topology table | Routing table |
| --------------------------- | -------------- | ------------- |
| **Successor (S)**           | ✅（一份 copy）     | ✅             |
| **Feasible successor (FS)** | ✅              | ❌             |
| 其他路（RD ≥ FD）                | ✅（排在最下面）       | ❌             |

老师原话：「**S keep in the topology table and routing table**」。FS 只在 topology table，这是 Slide 15 的原句，很适合出判断题。

### 5.2 🔴 可行条件 RD < FD，为什么就保证不成环

判断一条路能不能当 FS，**只比它的 RD 和我当前的 FD**，不看它的总距离。

**为什么**：假设邻居 D 去目的地的路要**绕回经过我**，那 D 的距离至少是「我的距离 + 我到 D 这一段」，一定 **≥ 我的 FD**。反过来，D 报的 RD **比我的 FD 还小**，说明 D 有一条**不经过我**、更近的路。把包交给 D 就不会绕回来。

- **RD < FD** → 一定无环 → 可以当 FS。
- **RD ≥ FD**（**等于也不行**）→ DUAL 不能确定它不经过我 → 不能当 FS，只能排在最下面。

### 5.3 🔴 板书例题（Lec 3 板书 p.2）一步步做

![A 经 B / D / E 到 C 后面的 X.0；链路 cost：A–B 1、B–C 2、A–D 2、D–C 2、A–E 2、E–C 4；FD = ?、RD = ?；FD > RD to be FS；A 的路由表](images/BOARD_DUAL.png)

*✍️ A 经 B / D / E 到 C 后面的 X.0；链路 cost：A–B 1、B–C 2、A–D 2、D–C 2、A–E 2、E–C 4；FD = ?、RD = ?；FD > RD to be FS；A 的路由表（5190M03 supp p.2）*

**第 1 步：每个邻居报的 RD**（邻居自己到 C 的 cost；C 到 X.0 这一段三条路一样，省略）

| 邻居 | RD          |
| -- | ----------- |
| B  | B–C = **2** |
| D  | D–C = **2** |
| E  | E–C = **4** |

**第 2 步：A 经过每个邻居的总距离** = A 到邻居 + RD

| 经过 | 总距离           |
| -- | ------------- |
| B  | 1 + 2 = **3** |
| D  | 2 + 2 = 4     |
| E  | 2 + 4 = 6     |

**第 3 步：FD = 最小总距离 = 3**（经过 B）。

**第 4 步：拓扑表**（successor → FS → 其他）：

| 经过 | (总距离 / RD) | 角色                     | 理由             |
| -- | ---------- | ---------------------- | -------------- |
| B  | (3 / 2)    | **Successor**          | 总距离最小          |
| D  | (4 / 2)    | **Feasible successor** | RD 2 < FD 3 ✓ |
| E  | (6 / 4)    | 不是 FS                  | RD 4 ≥ FD 3 ✗  |

**第 5 步：A 的路由表**只放 successor：`X.0 → next hop B`。

**第 6 步：断线**

- A–B 断了 → D 已经是 FS → **立刻升为 successor**，新 FD = 4，路由表改成 X.0 → D，路由保持 **Passive**，不用问邻居。
- B、D 都断了 → E 不是 FS → 路由变 **Active**，A 发 **Query** 问邻居，等回复后才确定走 E（FD = 6）。

> **⚠️ 踩坑：比的是 RD，不是总距离**
>
> 板书写 **FD > RD to be FS**，和课件的「RD < FD」是一句话。D 的总距离 4 比 3 大没关系，只要 RD 2 < 3。反过来一条路总距离不大，但 RD ≥ FD，照样不是 FS（下面练习 1）。

### 5.4 Slide 13

![RTB、RTC 报 metric 5，RTX 报 6：RTB、RTC 是 successor，RTX 是 feasible successor](images/page_13.png)

*RTB、RTC 报 metric 5，RTX 报 6：RTB、RTC 是 successor，RTX 是 feasible successor（Lec 3 Slide 13）*

- RTB、RTC 都说「我到 Z 是 5」，RTA 经过它们的总距离一样、都最小 → **两个 successor**，一起进路由表。
- RTX 说「我到 Z 是 6」，课件说它是 FS → 说明 RTA 的 FD > 6（RTA 到 RTB 的链路 cost 至少 2）。课件没给链路 cost，这是从结论倒推的。
- 底下那句：*By identifying feasible successors, EIGRP routers can immediately install alternate routes if a successor fails.*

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

---

## 6. 🔴 DUAL 有限状态机：successor 断了以后

### 6.1 DUAL 和 FSM 是什么（Slide 14）

- **DUAL = Diffusing Update Algorithm**，EIGRP 选路的算法。它用 neighbor table 和 topology table 算出每个目的地最好的路，并 **guarantees each path is loop free**。
- **FSM = Finite-State Machine（有限状态机）**：*defines a set of possible states that something can go through, what events cause those states, and what events result from those states.* 意思是：一条路由在几种**状态**之间切换，什么**事件**让它切换，切换后会**触发**什么。
- 对 EIGRP 来说，一条路由只有两种状态：**Passive（稳定）** 和 **Active（正在重算）**。

### 6.2 🔴 三种情况（老师：No S, no FS, then run the DUAL）

| 事件              | 拓扑表里还有什么             | DUAL 做什么                                                     | 路由状态                     | 快慢       |
| --------------- | -------------------- | ------------------------------------------------------------ | ------------------------ | -------- |
| 一个 successor 断了 | **还有别的等价 successor** | 直接用剩下的                                                       | 保持 **Passive**           | 最快       |
| successor 断了    | **有 FS**             | FS **升为 successor**（convert FS to S），放进路由表                   | 保持 **Passive**           | 快（不用问邻居） |
| successor 断了    | **没有 FS**            | 路由变 **Active**，向所有邻居发 **Query**，等 **Reply**，重新算出新的 successor | **Active** → 算完回 Passive | 慢        |
| successor 断了    | 什么都没有了               | Query 也问不到路                                                  | Active → 从路由表删掉          | 目的地不可达   |

老师说的「**No S no FS, then run the DUAL**」就是第三行：既没有 successor 也没有 FS 时，DUAL 才需要真正「跑」一遍（diffusing computation：把 Query 扩散给邻居）。

```
            successor 断了
                  │
     ┌────────────┴────────────┐
 拓扑表里有 FS？              没有 FS
     │ 有                       │
FS 升为 S                   路由变 Active
路由表马上更新              DUAL 发 Query 给所有邻居
路由一直 Passive            等所有 Reply → 选新 successor
（快）                      回到 Passive（慢）
```

### 6.3 模拟器：自己断链路试试

前三个是课件和板书的例子，后三个是我设的练习：

- **练习 1**：FS 的总距离反而比另一条路大，但 RD 小，所以它才是 FS。
- **练习 2**：有一条路的 RD **正好等于** FD，不算 FS；断掉 successor 看路由变 Active。
- **练习 3**：两条等价 successor，断一个，另一个直接接着用。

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

---

## 7. 🔴 读 show 输出里的数字

### 7.1 🔴 读 `show ip eigrp topology`（老师强调第一个数）

![show ip eigrp topology：每条 via 后面括号里是 (经过这个邻居的总距离 / 邻居报的 RD)](images/page_12.png)

*show ip eigrp topology：每条 via 后面括号里是 (经过这个邻居的总距离 / 邻居报的 RD)（Lec 3 Slide 12）*

拿 Slide 12 里 170.32.0.0/16 这一项：

```
P 170.32.0.0/16, 1 successors, FD is 2195456
         via 199.55.32.10 (2195456/2169856), Ethernet0
         via 200.10.10.5 (2681856/2169856), Serial0
```

| 位置                  | 读法                                         |
| ------------------- | ------------------------------------------ |
| `P`                 | Passive，稳定可用（`A` = 正在被 DUAL 重算）            |
| `1 successors`      | 这个目的地有 1 个 successor                       |
| `FD is 2195456`     | FD                                         |
| `via 199.55.32.10`  | 经过哪个邻居（下一跳）                                |
| 括号 **第一个数** 2195456 | **经过这个邻居的总距离**；successor 那一行的第一个数**就是 FD** |
| 括号 **第二个数** 2169856 | 这个邻居报的 **RD**                              |
| `Ethernet0`         | 出接口                                        |

**判断**：

- 第一行总距离 2195456 = FD → **successor**。
- 第二行 RD 2169856 **<** FD 2195456 → **feasible successor**（它的总距离 2681856 大没关系）。

> **🧠 我对课堂笔记「first number is FS, FD」的理解**
>
> 括号是 **(第一个数 / 第二个数) = (经过这个邻居的总距离 / RD)**。successor 那一行的第一个数就是 FD；FS 那一行的第一个数是「如果走这个 FS，总距离是多少」（升级以后它就是新的 FD）。判断 FS 时，拿每行的**第二个数 (RD)** 去和 **FD** 比。

### 7.2 读 `show ip route` 里的 EIGRP 行

```
D    10.1.1.0/24 [90/2172416] via 192.168.1.2, 00:01:12, Serial0/0/0
```

| 位置                 | 意思                              |
| ------------------ | ------------------------------- |
| `D`                | EIGRP 学来的（D = DUAL）             |
| `[90/…]` 第一个数      | **AD = 90**（RIP 的行是 `[120/跳数]`） |
| `[…/2172416]` 第二个数 | metric = FD                     |
| `via 192.168.1.2`  | successor 的下一跳                  |
| `Serial0/0/0`      | 出接口                             |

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

---

## 8. 🟡 配置命令（Lab 3）

```
R1(config)# router eigrp 101               ← 101 是 AS 号；邻居之间必须一样，否则建不了邻居
R1(config-router)# network 172.16.0.0      ← 和 RIP 一样，宣告直连网段（classful 网络号）
R1(config-router)# network 192.168.1.0
R1(config-router)# no auto-summary         ← 不自动汇总，子网才能正确传出去
R1(config-router)# exit
R1(config)# interface s0/0/0
R1(config-if)# bandwidth 64                ← 接口带宽（kbps），会改变 EIGRP 的 metric
```

| 查看命令                      | 看哪张表 / 什么                     |
| ------------------------- | ----------------------------- |
| `show ip eigrp neighbors` | Neighbor table                |
| `show ip eigrp topology`  | Topology table（括号 = 总距离 / RD） |
| `show ip route`           | Routing table（D 开头的行）         |
| `show ip protocols`       | 跑了哪些路由协议、AS 号、宣告了哪些网段         |

**和 RIP 对比**：RIP 是 `router rip` 后面**没有数字**；EIGRP 是 `router eigrp <AS 号>`，**必须带数字**。

---

## 9. 🔴 RIP vs EIGRP

|        | RIP                             | EIGRP                                          |
| ------ | ------------------------------- | ---------------------------------------------- |
| 类别     | distance vector                 | advanced distance vector / **balanced hybrid** |
| 标准     | 开放标准                            | **Cisco 私有**                                   |
| Metric | **hop count**（最多 15 跳，16 = 不可达） | **bandwidth + delay**（可选 load、reliability）     |
| 更新     | **每 30 秒**发整张表                  | **拓扑变了才发，只发变化部分**                              |
| 邻居     | 不建立邻居关系                         | **Hello** 建立邻居，neighbor table                  |
| 表      | 路由表                             | **neighbor / topology / routing** 三张           |
| 备用路    | 不存（只存最好的，等价的可以多条）               | **topology table 里存 FS**                       |
| 收敛     | 慢                               | **快**（FS 直接升级）                                 |
| 算法     | Bellman-Ford                    | **DUAL**                                       |
| VLSM   | V1 不支持、V2 支持                    | 支持                                             |
| **AD** | **120**                         | **90**                                         |
| 路由表代码  | **R**                           | **D**                                          |
| 配置     | `router rip` + `network`        | `router eigrp <AS>` + `network`                |

*（网页版此处是点选练习：RIP 还是 EIGRP？（Final Review Q2–4、6、7、10）；下表是全部题目和答案）*

| 情景                                                         | 答案        | 理由                                                             |
| ---------------------------------------------------------- | --------- | -------------------------------------------------------------- |
| metric 是 hop count（经过几台路由器）                                | **RIP**   | Lec 2 Slide 4；Q10                                              |
| 默认 metric 用 bandwidth 和 delay，可选 load、reliability          | **EIGRP** | Lec 3 Slide 4                                                  |
| show ip route 里的一行：R 172.16.3.0/24 \[120/3] via 172.16.2.2 | **RIP**   | R = RIP，120 = RIP 的 AD，3 = 3 跳（Q6）                             |
| 维护 neighbor、topology、routing 三张表                           | **EIGRP** | Lec 3 Slide 5；Q2                                               |
| 是 IGP：在一个自治系统 (AS) 内部用                                     | **两个都对**  | Lec 1 Slide 34：RIP、EIGRP、OSPF 都是 interior；BGP 是 exterior       |
| 默认每 30 秒广播一次整张路由表                                          | **RIP**   | Lec 2 Slide 4；Q10                                              |
| 拓扑变化时只发变了的那部分（partial / triggered update）                  | **EIGRP** | Lec 3 Slide 4                                                  |
| AD = 90                                                    | **EIGRP** | Lec 2 Slide 14：Internal EIGRP 90                               |
| Cisco 私有协议，结合了距离矢量和链路状态的特点（balanced hybrid）                | **EIGRP** | Lec 1 Slide 30；Q7                                              |
| 超过 15 跳就算不可达                                               | **RIP**   | Lec 2 Slide 4                                                  |
| 每台路由器都有完整拓扑，以自己为根跑 SPF（Dijkstra）                           | **两个都不对** | 这是 link-state，例如 OSPF（Lec 1 Slides 25–27）                      |
| 用 Hello 包发现邻居、维持邻居关系                                       | **EIGRP** | Lec 3 Slide 3、6                                                |
| AD = 120                                                   | **RIP**   | Lec 2 Slide 14                                                 |
| 有 successor（主路由）和 feasible successor（备用路由）                 | **EIGRP** | Lec 3 Slides 13–15；Q3                                          |
| 用 RTP (Reliable Transport Protocol) 可靠地传路由更新               | **EIGRP** | 课外补充，Final Review Q4 考了：EIGRP 不用 TCP / UDP，用自己的 RTP（IP 协议号 88） |
| 进入配置要写 router 名字 + AS 号，例如 router eigrp 100                | **EIGRP** | Lab 3：AS 号要一致才能成为邻居；router rip 后面不带数字                          |
| 属于距离矢量家族（课件说 EIGRP 是 advanced distance vector）             | **两个都对**  | Lec 1 Slide 34                                                 |
| 在不同 AS 之间交换路由（例如 ISP 之间）                                   | **两个都不对** | 这是 EGP，即 BGP（Lec 1 Slide 33–34）                                |
| 用 network 命令告诉路由器哪些接口参加这个协议                                | **两个都对**  | router rip / router eigrp 下面都用 network                         |

---

## 10. 🟢 课外：RTP 和 PDM（Q4）

课件没讲，但 Final Review Q4 问了，记住答案就行：

- **RTP (Reliable Transport Protocol)**：EIGRP 自己的传输层协议，负责**可靠地**传路由更新（要对方确认，丢了重发）。EIGRP 直接跑在 IP 上，**不用 TCP 也不用 UDP**。Q4 答案 **D. RTP**。
- **PDM (Protocol-Dependent Modules)**：给每种 routed protocol 一个模块，所以 EIGRP 能为 IP、IPX、AppleTalk 各维护一套表。
- 四个缩写别混：**DUAL 算路 · RTP 传输 · PDM 多协议 · FD / RD 距离**。

---

## 11. 自测题和英文答题模板

### 11.1 Review 原题（详细解释见 [选择题页](../final-1-mcq/#2-eigrpq2q4q7)）

| 题                 | 答案                            | 一句话                             |
| ----------------- | ----------------------------- | ------------------------------- |
| Q2 EIGRP 的三张表     | **topology、neighbor、routing** | 不是 adjacency / link state / ARP |
| Q3 备份路由叫什么        | **feasible successor**        | successor 是主路由                  |
| Q4 可靠传输用什么        | **RTP**                       | DUAL 是算法，不是传输协议                 |
| Q7 结合距离矢量和链路状态的协议 | **EIGRP**                     | balanced hybrid                 |

### 11.2 自测题

**1. R1 去 10.9.0.0 的拓扑表有三行：via B (20/10)、via C (25/15)、via D (30/22)。FD 是多少？successor、FS 各是谁？**

> FD = 最小总距离 = **20**，successor = **B**。C 的 RD 15 < 20 → **FS**；D 的 RD 22 ≥ 20 → **不是 FS**。路由表里只有 via B。

**2. 接上题，B 断了会怎样？如果 B、C 都断了呢？**

> B 断了：C 是 FS，**直接升为 successor**，新 FD = 25，路由保持 Passive，不用问邻居。  
> B、C 都断了：D 不是 FS，路由变 **Active**，R1 向邻居发 Query，收到 Reply 后选 D（FD = 30），再回到 Passive。

**3. 判断对错：Feasible successor 和 successor 一样，都放在路由表里。**

> **错**。Slide 15：FS routes are kept in the **topology table only**。只有 successor 放进路由表（同时拓扑表里也有一份）。

**4. 一条路的 RD 等于当前 FD，它是 feasible successor 吗？**

> **不是**。条件是 RD **严格小于** FD。等于时 DUAL 不能保证这条路不经过自己。

**5. 为什么 EIGRP 比 RIP 收敛快？用两三句英文回答。**

> EIGRP keeps all learned routes in its topology table and pre-computes a loop-free backup route, the feasible successor. When the successor fails, the feasible successor is promoted immediately without querying neighbours, so the route stays passive and convergence is almost instant. RIP has no backup route and must wait for periodic updates every 30 seconds.

**6. EIGRP 的 neighbor table 是怎么建立和维护的？邻居多久算挂了？**

> 靠 **Hello** 包：收到谁的 Hello 就把它的地址和接口记进 neighbor table。每收到一个 Hello，hold timer 重置；**hold time** 内一直没收到 Hello（一般是 Hello 间隔的 3 倍），就认为邻居挂了，经过它的路全部失效。

### 11.3 英文答题模板

> **🧠 简答题可以直接套**
>
> - **Three tables**: EIGRP maintains a neighbor table (adjacent routers learned from Hello packets), a topology table (all routes learned from every neighbour, with FD and RD) and a routing table (only the successor routes).
> - **FD / RD**: The reported distance (RD) is the distance a neighbour advertises to the destination. The total distance through that neighbour is the link cost plus the RD, and the feasible distance (FD) is the lowest total distance.
> - **Successor / FS**: The successor is the primary route with the lowest total distance; it is stored in both the routing table and the topology table. A feasible successor is a loop-free backup route kept only in the topology table, and it must satisfy RD < FD.
> - **Why RD < FD is loop-free**: If a neighbour's reported distance is lower than my own feasible distance, the neighbour's path cannot pass back through me, so it is guaranteed to be loop-free.
> - **DUAL**: When the successor fails, DUAL promotes a feasible successor immediately and the route stays passive. If there is no feasible successor, the route goes active and the router sends queries to its neighbours to recompute the best path.

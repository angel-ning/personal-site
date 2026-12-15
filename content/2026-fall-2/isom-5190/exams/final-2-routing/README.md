---
title:
  en: "Final Review · Routing from Zero (Lec 1–2): Static, Default, RIP, Administrative Distance"
  zh: "期末复习 · 路由从零讲（Lec 1–2）：静态、默认、RIP、管理距离"
summary:
  en: "Lec 1–2 rebuilt for someone who has never seen them, following the final guide's Module 1 (static and default route configuration) and Module 2 (RIP configuration, administrative distance): what a routing table holds and how a router looks up a packet, the three ways to learn paths, static and default routes (ip route), RIP (features, router rip + classful network, what a missing network command breaks, reading [120/3]), the default AD table and changing AD with a floating static route, plus a short RIP vs EIGRP summary. EIGRP itself has its own page. With simulators, drills and self-test questions."
  zh: "把 Lec 1–2 按「完全没学过」重新讲一遍，跟着 final guide 的 Module 1（静态和默认路由配置）和 Module 2（RIP 配置、管理距离）：路由表里有什么、路由器怎么查表；三种学路方式；静态路由和默认路由（ip route）；RIP（特点、router rip + classful network、漏写 network 的后果、读 [120/3]）；默认 AD 表和用浮动静态路由改 AD；最后一张 RIP vs EIGRP 摘要。EIGRP 单独一页。配模拟器、点选练习和自测题。"
week: 0
date: 2026-12-09
tags: [FinalReview, Routing, Static Route, Default Route, RIP, EIGRP, Administrative Distance]
---
# 期末复习 · 路由从零讲（Lec 1–2）

**主题：路由器怎么知道一个包该往哪里送。学路的方式有三种：人手工告诉它（静态 / 默认路由）、和别的路由器互相说（RIP、EIGRP 等动态路由协议）、接口直连自动知道；几种来源都有时，按 AD 选。**

> 优先级：🔴 必考核心 · 🟡 需要理解 · 🟢 了解即可
>
> **依据**：Final guide 的 Module 1（Static and Default Route Configuration）、Module 2（RIP Configuration、Administrative Distance）；Final Review Q5、Q6、Q8–Q11。Module 3 EIGRP 是重点，单独放在 [EIGRP 专题页](../final-2b-eigrp/)。Q5 是看图推结果的题，最可能出成简答 / 画图。**Lab 不考**，所以只用课件里的命令。原始笔记：[第 1 周](../../lectures/week-01/) · [第 2 周](../../lectures/week-02/)。

## 本页大纲

- **[0. 核心地图](#0-核心地图)**
- **[1. 🔴 路由器在干什么：路由表和查表](#1--路由器在干什么路由表和查表)**
- **[2. 🔴 三种学路方式（Q11）](#2--三种学路方式q11)**
- **[3. 🔴 静态路由：ip route（Q8）](#3--静态路由ip-routeq8)**
- **[4. 🔴 默认路由](#4--默认路由)**
- **[5. 🟢 只为 Q7、Q10 需要的分类知识](#5--只为-q7q10-需要的分类知识)**
- **[6. 🔴 RIP（Q5、Q6、Q9、Q10）](#6--ripq5q6q9q10)**
- **[7. 🔴 管理距离 AD：几个来源选哪个](#7--管理距离-ad几个来源选哪个)**
- **[8. 🔴 EIGRP（Q2–Q4、Q7）→ 单独一页](#8--eigrpq2q4q7-单独一页)**
- **[9. 模拟自测题](#9-模拟自测题)**

---

## 0. 核心地图

```
包到达路由器
  └─ 查路由表（routing table）：目的 IP 属于哪一行？
        ├─ 匹配到 → 从这一行的出接口 / 下一跳送出去
        └─ 都不匹配 → 有默认路由就走默认路由，没有就丢弃

路由表里的路是怎么来的？
  ├─ C  直连 (connected)：接口配了 IP 且 up → 自动有        AD 0
  ├─ S  静态 (static)：管理员 ip route 手工写                AD 1
  ├─ S* 默认 (default)：ip route 0.0.0.0 0.0.0.0 …          AD 1
  └─ 动态 (dynamic)：路由协议自动学
        ├─ R  RIP     距离矢量，hop count，30 秒整表广播     AD 120
        ├─ D  EIGRP   Cisco 高级距离矢量 / 混合，带宽+延迟   AD 90
        └─ O  OSPF    链路状态，SPF                         AD 110
  同一个目的地有好几个来源 → 先比最长前缀，再比 AD（小的赢），再比 metric
```

**一句话**：路由表 = 「去哪个网络 → 从哪个口、交给谁」。这三讲讲的全是这张表怎么填。

---

## 1. 🔴 路由器在干什么：路由表和查表

**路由器 (router)** 是连接**不同网络**的三层设备。它收到一个包，只看 IP 头里的**目的 IP 地址**，然后在**路由表 (routing table)** 里找该往哪送（Lec 1 Slide 4）。

### 1.1 路由表的四列（Lec 1 Slide 7）

| 列             | 英文                               | 意思                         | 例子             |
| ------------- | -------------------------------- | -------------------------- | -------------- |
| Source        | how the router learned the route | 这条路是怎么来的                   | C、S、R、D、O      |
| Subnet / Mask | destination subnet               | 目的网络 + 掩码，表示一批地址           | 172.16.3.0 /24 |
| Out Int.      | outgoing interface               | 匹配的包从哪个接口发出去               | Serial0/0      |
| Next-Hop      | next-hop router                  | 交给哪台路由器（它的 IP）；直连网络这一栏没有意义 | 172.16.2.2     |

### 1.2 直连路由 (Directly Connected Routes, Lec 1 Slides 5–6)

接口**配了 IP 地址**并且 **up** 了，路由器就**自动**把这个接口所在的网段加进路由表，标 `C`。不需要任何路由协议。

所以：两台路由器刚配好接口时，各自只知道自己直连的网段，**不知道对方后面的网段**，互相 ping 不通对方的 LAN。这就是为什么需要静态路由或路由协议。

### 1.3 查表的规则

1. 拿目的 IP 和每一行的「网络 + 掩码」比：**网络部分 (N part) 一样就算匹配**。
2. 匹配上 → 从那一行的出接口送出去。有好几行都匹配时，选**掩码最长**（最具体）的那行（最长前缀匹配：越具体的信息越可信）。
3. **一行都不匹配**：
   - 没配默认路由 → **丢弃 (discard)**；
   - 配了默认路由 → 送给默认路由指的那个地方（gateway of last resort）。

> **🧠 课堂笔记原话**
>
> compare N part, if match go to that serial; if not match: ① default not config → discard ② default gateway config → go to gateway.

*（网页版此处可交互：选路由器、开关静态 / 默认路由、断开接口、输入任意目的 IP 看匹配哪一行；下面是六个预设的结果）*

**Hoboken 只有直连路由，去 5.0：Hoboken 收到去 172.16.5.10 的包**

| Source | Subnet     | Mask          | Out Int. | Next-Hop | 匹配 |
| ------ | ---------- | ------------- | -------- | -------- | -- |
| C      | 172.16.2.0 | 255.255.255.0 | S1       | N/A      | —  |
| C      | 172.16.3.0 | 255.255.255.0 | E0       | N/A      | —  |
| C      | 172.16.4.0 | 255.255.255.0 | S0       | N/A      | —  |

**丢弃**：路由表里没有任何一条能匹配 172.16.5.10，也没有默认路由 → 丢弃 (discard)

**加上 Slide 11 的两条静态路由：Hoboken 收到去 172.16.5.10 的包**（配置 ip route 172.16.1.0 255.255.255.0 s1；ip route 172.16.5.0 255.255.255.0 s0）

| Source | Subnet     | Mask          | Out Int. | Next-Hop | 匹配        |
| ------ | ---------- | ------------- | -------- | -------- | --------- |
| C      | 172.16.2.0 | 255.255.255.0 | S1       | N/A      | —         |
| C      | 172.16.3.0 | 255.255.255.0 | E0       | N/A      | —         |
| C      | 172.16.4.0 | 255.255.255.0 | S0       | N/A      | —         |
| S      | 172.16.1.0 | 255.255.255.0 | S1       | N/A      | —         |
| S      | 172.16.5.0 | 255.255.255.0 | S0       | N/A      | **✅ 选这条** |

**转发**：匹配静态路由 172.16.5.0/24 → 从 S0 发出（只写了出接口，对端是谁由链路决定）

**改用下一跳 IP（Slide 12）：Hoboken 收到去 172.16.1.20 的包**（配置 ip route 172.16.1.0 255.255.255.0 172.16.2.1；ip route 172.16.5.0 255.255.255.0 172.16.4.2）

| Source | Subnet     | Mask          | Out Int. | Next-Hop   | 匹配        |
| ------ | ---------- | ------------- | -------- | ---------- | --------- |
| C      | 172.16.2.0 | 255.255.255.0 | S1       | N/A        | —         |
| C      | 172.16.3.0 | 255.255.255.0 | E0       | N/A        | —         |
| C      | 172.16.4.0 | 255.255.255.0 | S0       | N/A        | —         |
| S      | 172.16.1.0 | 255.255.255.0 | S1       | 172.16.2.1 | **✅ 选这条** |
| S      | 172.16.5.0 | 255.255.255.0 | S0       | 172.16.4.2 | —         |

**转发**：匹配静态路由 172.16.1.0/24 → 从 S1 发出，交给下一跳 172.16.2.1

**S0 断了：静态路由也被撤掉：Hoboken 收到去 172.16.5.10 的包**（配置 ip route 172.16.1.0 255.255.255.0 s1；ip route 172.16.5.0 255.255.255.0 s0；S0 down）

| Source | Subnet     | Mask          | Out Int. | Next-Hop | 匹配 |
| ------ | ---------- | ------------- | -------- | -------- | -- |
| C      | 172.16.2.0 | 255.255.255.0 | S1       | N/A      | —  |
| C      | 172.16.3.0 | 255.255.255.0 | E0       | N/A      | —  |
| S      | 172.16.1.0 | 255.255.255.0 | S1       | N/A      | —  |

**丢弃**：路由表里没有任何一条能匹配 172.16.5.10，也没有默认路由 → 丢弃 (discard)（ip route 172.16.5.0 255.255.255.0 s0 没装进路由表：出接口 down）

**Waycross 没有默认路由：Waycross 收到去 172.16.1.20 的包**

| Source | Subnet     | Mask          | Out Int. | Next-Hop | 匹配 |
| ------ | ---------- | ------------- | -------- | -------- | -- |
| C      | 172.16.4.0 | 255.255.255.0 | S1       | N/A      | —  |
| C      | 172.16.5.0 | 255.255.255.0 | E0       | N/A      | —  |

**丢弃**：路由表里没有任何一条能匹配 172.16.1.20，也没有默认路由 → 丢弃 (discard)

**Waycross 加默认路由（Slide 15）：Waycross 收到去 172.16.1.20 的包**（配置 ip route 0.0.0.0 0.0.0.0 s1）

| Source | Subnet     | Mask          | Out Int. | Next-Hop | 匹配        |
| ------ | ---------- | ------------- | -------- | -------- | --------- |
| C      | 172.16.4.0 | 255.255.255.0 | S1       | N/A      | —         |
| C      | 172.16.5.0 | 255.255.255.0 | E0       | N/A      | —         |
| S\*    | 0.0.0.0    | 0.0.0.0       | S1       | N/A      | **✅ 选这条** |

**转发**：没有更具体的匹配，用默认路由 (gateway of last resort) → 从 S1 发出

---

## 2. 🔴 三种学路方式（Q11）

Lec 1 Slide 8「3 Ways to Learn Paths」：

| 方式                     | 英文原文                                                                         | 谁来做                 | 优点                 | 缺点             |
| ---------------------- | ---------------------------------------------------------------------------- | ------------------- | ------------------ | -------------- |
| **Static route** 静态路由  | manually defined by the administrator as the next hop to a destination       | 管理员手工写              | 安全（不会被别人的更新骗）、不占带宽 | 拓扑变了（比如断线）要人手改 |
| **Default route** 默认路由 | gateway of last resort … path to take when there is no known route           | 管理员手工写，是**特殊的静态路由** | 路由表短               | 只能指一个方向        |
| **Dynamic route** 动态路由 | router learns of paths automatically by receiving updates from other routers | 路由协议自动学             | 拓扑变了自动更新           | 占 CPU、内存、带宽    |

Q11 的答案就是「manual configuration of routes」和「updates from other routers」。

> **⚠️ Q11 的干扰项**
>
> - **ARP**：在同一个网段里「已知 IP 问 MAC」，学不到别的网络。
> - **DHCP**：给主机分 IP、掩码、网关，不给路由器路由。
> - **看包的目的地址**：那是查表，不是学路。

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

---

## 3. 🔴 静态路由：ip route（Q8）

### 3.1 语法

```
Router(config)# ip route <目的网络> <掩码> <下一跳 IP | 出接口> [AD]
```

在**全局配置模式** `Router(config)#` 下输入（Q8 的 III）。

| 部分               | 意思                             |
| ---------------- | ------------------------------ |
| `ip route`       | 建静态路由的命令                       |
| 目的网络 + 掩码        | 要告诉路由器的**远端网络**                |
| 下一跳 IP **或** 出接口 | 二选一：交给哪台路由器（它的 IP），或从哪个口发出去    |
| AD（可选）           | 不写默认 **1**；写大一点就是「浮动静态路由」，当备份用 |

### 3.2 两种写法（Lec 1 Slides 11–12）

![Specifying Outgoing Interface：Hoboken(config)# ip route 172.16.1.0 255.255.255.0 s1 —— 命令 / 目的网络 / 掩码 / 出接口](images/l1_p11.png)

*Specifying Outgoing Interface：Hoboken(config)# ip route 172.16.1.0 255.255.255.0 s1 —— 命令 / 目的网络 / 掩码 / 出接口（Lec 1 Slide 11）*

![Specifying the Next-hop IP Address：Hoboken(config)# ip route 172.16.1.0 255.255.255.0 172.16.2.1 —— 最后一个参数换成下一跳路由器 Sterling 的 IP](images/l1_p12.png)

*Specifying the Next-hop IP Address：Hoboken(config)# ip route 172.16.1.0 255.255.255.0 172.16.2.1 —— 最后一个参数换成下一跳路由器 Sterling 的 IP（Lec 1 Slide 12）*

```
Hoboken(config)# ip route 172.16.1.0 255.255.255.0 s1            ← 出接口写法
Hoboken(config)# ip route 172.16.1.0 255.255.255.0 172.16.2.1    ← 下一跳写法
```

两种写法效果一样：去 172.16.1.0/24 的包都往 Sterling 那边送。在路由表里长这样：

```
S    172.16.1.0/24 is directly connected, Serial1     ← 出接口写法
S    172.16.1.0/24 [1/0] via 172.16.2.1              ← 下一跳写法：[AD 1 / metric 0]
```

> **⚠️ 出接口写法只适合点对点链路（串口）**
>
> 串口另一头只有一台路由器，「从 S1 发出去」一定到对方。以太网口后面可能有很多台设备，只说出接口，路由器不知道交给谁，所以以太网上要写下一跳。
>
> 另外 Slide 10：**出接口不通时，这条静态路由不会进路由表。**

### 3.3 读 Q8 那条命令

`ip route 172.16.1.0 255.255.255.0 172.16.2.1`：**静态路由**（不是默认路由，因为目的网络不是 0.0.0.0），在**全局配置模式**下输入，去 172.16.1.0 的包**送到 172.16.2.1**。答案 I、III、IV。

### 3.4 什么时候用静态路由（Lec 1 Slide 36）

- **Stub network**（末梢网络）：只有一条路进出，用不着路由协议。
- 不跑路由协议时，两个方向**都要**配（A 要知道怎么去 B 的网段，B 也要知道怎么回 A 的网段），不然包去得了、回不来。

---

## 4. 🔴 默认路由

**Default route**（也叫 **gateway of last resort**）：路由表里**找不到**目的网络时才用的路（Lec 1 Slides 13–14）。作用和 PC 上的「默认网关」一样。

```
Router(config)# ip route 0.0.0.0 0.0.0.0 <下一跳 IP | 出接口>
```

- `0.0.0.0 0.0.0.0` = 网络和掩码全是 0，**匹配所有地址**，但前缀长度是 0，最不具体，所以只有别的行都不匹配时才轮到它。
- 路由表里显示成 `S* 0.0.0.0/0 [1/0] via …`，上面多一行 `Gateway of last resort is … to network 0.0.0.0`。
- 好处（Slide 14）：路由表更短；典型用法是公司边界路由器指向 ISP。

> **🎯 静态路由 vs 默认路由，一眼分辨**
>
> |      | 目的网络 / 掩码                        | 路由表代码 |
> | ---- | -------------------------------- | ----- |
> | 静态路由 | 具体网络，例如 172.16.1.0 255.255.255.0 | `S`   |
> | 默认路由 | **0.0.0.0 0.0.0.0**              | `S*`  |

---

## 5. 🟢 只为 Q7、Q10 需要的分类知识

> **📌 Final guide 没列这一节**
>
> Guide 的 Module 1 只写了 **Static and Default Route Configuration**，DV / LS 分类、AS、IGP / EGP 都不在清单里。但 Q7、Q10 的选项会用到这些词，所以只留**判断选项需要的最少知识**。

**为什么要动态路由**（Lec 1 Slides 17–18）：网络大了靠人写静态路由写不过来，断一条线还要一台台改；路由协议让路由器自己互相交换信息、自动适应变化。

|       | Distance Vector（RIP） | Link-State（OSPF，不考） | Balanced Hybrid（EIGRP）                 |
| ----- | -------------------- | ------------------- | -------------------------------------- |
| 知道多少  | 只听邻居说「往哪边、多远」，没有全网地图 | 每台都有整张拓扑            | 本质是距离矢量                                |
| 什么时候发 | **定期**发整张表（RIP 30 秒） | 拓扑变化时               | 借了 LS 的两点：**Hello 发现邻居**、**变化时只发部分更新** |

推理 Q7：「结合距离矢量和链路状态特点的高级协议」→ 只有 EIGRP 符合（Lec 1 Slide 30、Lec 3 Slide 4）。Q10：`router rip` → 距离矢量、hop count、30 秒广播。

---

## 6. 🔴 RIP（Q5、Q6、Q9、Q10）

### 6.1 RIP 的四个关键特点（Lec 2 Slide 4，Q10 原题）

**RIP = Routing Information Protocol**，最早的 IP 路由协议，RFC 1058。

1. **distance-vector** 路由协议；
2. metric 是 **hop count**（经过几台路由器）；
3. hop count **超过 15** 就丢弃（16 = 不可达），所以 RIP 只适合小网络；
4. 默认**每 30 秒广播 (broadcast)** 一次路由更新（发整张表）。

再加上：**AD = 120**；Cisco 的实现在拓扑变化时会**额外**立刻发 **triggered update**（Slide 11）。

### 6.2 🟢 RIP V1 vs V2（Lec 2 Slide 3）

一句话就够：**V2 = V1 + 更新里带掩码（支持 VLSM）+ 用组播 224.0.0.9 代替广播 + 认证**。29 道 review 题没考，Q10 的「broadcast every 30 seconds」说的是课件 Slide 4 的通用描述。

### 6.3 配置 RIP：两条命令（Lec 2 Slides 5–6，Q9）

```
Router(config)# router rip                    ← 开启 RIP 进程，提示符变成 (config-router)#
Router(config-router)# network 192.5.5.0      ← 把一个 classful 网络加进 RIP
```

Q9：`router rip` 必须在 **`Router(config)#`** 下打。`Router#` 是特权模式，不能改配置。

### 6.4 network 命令只认 classful 网络号（Lec 2 Slides 7–8）

- 参数是 **Class A / B / C 的网络号**，不是子网号、也不是接口 IP。A 类留第 1 段（10.0.0.0），B 类留前 2 段（172.16.0.0），C 类留前 3 段（192.168.1.0）。写成子网，IOS 会自动改成 classful 网络号。
- 路由器拿这个网络号去比**自己所有接口**的 IP，属于它的接口就启用 RIP。启用以后 RIP 在这个接口上做**三件事**：

| # | 原文                                                                           | 意思             |
| - | ---------------------------------------------------------------------------- | -------------- |
| 1 | starts **sending** RIP updates out the interface                             | 从这个口**发**更新    |
| 2 | starts **listening** for RIP updates coming in that interface                | 在这个口**收**更新    |
| 3 | starts **advertising** a route to reach the subnet attached to the interface | **通告**这个口所在的网段 |

所以**每台路由器要给自己的每个直连 classful 网络都写一条 network**。

### 6.5 🔴 漏写 network 会怎样（Lec 2 Slides 9–10、Final Review Q5）

![Q5：A、B 配置正确；C 只写了 network 192.168.4.0 和 network 172.16.0.0，漏了 B–C 链路 192.168.12.0](images/q05.jpg)

*Q5：A、B 配置正确；C 只写了 network 192.168.4.0 和 network 172.16.0.0，漏了 B–C 链路 192.168.12.0（Final Review Q5）*

**分析步骤**（简答题按这个顺序写）：

1. 列出 C 的接口：192.168.4.0（LAN）、172.16.0.0（LAN）、**192.168.12.0（连 B）**。
2. 哪些接口被 network 命令选中：两个 LAN 口选中了；**连 B 的口没选中**。
3. 没选中的口 → 不发、不收、不通告 RIP。
4. 结论：
   - C 知道两个 LAN，但**发不出去**（唯一通向外面的口不发更新）→ A、B **学不到** 192.168.4.0 和 172.16.0.0。
   - C 也**收不到** B 的更新 → C 的路由表只有 3 条直连。
   - B 直连 192.168.12.0 且配置正确，会通告给 A → A 有 192.168.12.0。
5. 修复：`RouterC(config-router)# network 192.168.12.0`。

下面的模拟器有两个预设：题目原样、修好以后。点不同路由器看 `show ip route`。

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

### 6.6 RIP 收到更新以后（Lec 2 Slide 11）

- 收到的 metric **+1**，发更新的那台路由器（更新从哪个接口进来）就是**下一跳**。
- 每个目的地只留**最好**的那条，但可以留多条**等价路径** (equal-cost paths)，默认 4 条。
- 定期（30 秒）发，Cisco 还会在变化时发 triggered update。

### 6.7 读 `show ip route` 里的 RIP 行（Q6）

```
R    172.16.3.0/24 [120/3] via 172.16.2.2, 00:00:27, Serial0/0
│    │             │   │       │            │         └ 出接口
│    │             │   │       │            └ 距离上次收到更新 27 秒
│    │             │   │       └ 下一跳
│    │             │   └ metric = 3 跳
│    │             └ AD = 120（RIP）
│    └ 目的网络
└ 来源：R = RIP
```

---

## 7. 🔴 管理距离 AD：几个来源选哪个

一台路由器可能同时跑几种路由协议，它们对同一个目的地各报一条路。不同协议的 metric 单位不一样（RIP 数跳数，EIGRP 算带宽延迟），**没法直接比**。所以给每种来源一个可信度分数：**Administrative Distance (AD)，越小越可信**（Lec 2 Slides 12–14）。

![Default Administrative Distance：Connected 0、Static 1、EIGRP summary 5、External BGP 20、Internal EIGRP 90、IGRP 100、OSPF 110、IS-IS 115、RIP 120、EIGRP external 170、Internal BGP 200、Unknown 255](images/l2_p14.png)

*Default Administrative Distance：Connected 0、Static 1、EIGRP summary 5、External BGP 20、Internal EIGRP 90、IGRP 100、OSPF 110、IS-IS 115、RIP 120、EIGRP external 170、Internal BGP 200、Unknown 255（Lec 2 Slide 14）*

**这张表不用背，考场上查**（老师说的 default AD table，在 cheat sheet 里）。要**理解**的是数字的逻辑：越是「亲眼看到」的越可信——直连 **0**（接口就在我身上）< 静态 **1**（管理员亲手写的）< EIGRP **90**（metric 考虑带宽和延迟，比较准）< RIP **120**（只数跳数，最粗糙）< Unknown **255**（不信，不用）。OSPF 110 在表里，OSPF 不考，认得就行。

**选路的顺序**：

1. 先看**最长前缀**：目的地址匹配得更具体的那条赢（/24 比 /16 优先），不管 AD。
2. 前缀一样 → 比 **AD**，小的赢。
3. AD 一样（同一个协议）→ 比 **metric**，小的赢；一样就是等价路径。

例：去 10.5.0.0/16，EIGRP 报 metric 2,000,000，RIP 报 1 跳 → 选 **EIGRP**（90 < 120），不管 1 跳看起来多近。

### 7.1 🔴 AD 可以改（老师 review 课强调）

Slide 14 的标题是 **Default** Administrative Distance：表里是**默认值**，管理员可以改。最常见的用法是 **floating static route（浮动静态路由）**：给静态路由配一个比动态协议大的 AD，让它平时「浮」在后面当备份。

```
R1(config)# ip route 10.5.0.0 255.255.0.0 192.168.9.2 130
                                                       ↑ 最后这个数就是这条静态路由的 AD（不写就是默认 1）
```

- R1 同时跑 EIGRP（AD 90）。平时 EIGRP 的路 90 < 130 → 用 EIGRP 的。
- EIGRP 那条路断了 → 路由表里只剩这条静态路由 → 自动顶上。
- 不写 130 的话，静态路由 AD = 1，永远压过 EIGRP，就不是备份了。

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

## 8. 🔴 EIGRP（Q2–Q4、Q7）→ 单独一页

EIGRP 是 final guide 的两个重点之一，已经单独做成 **[EIGRP 专题页](../final-2b-eigrp/)**，按 guide 的四个标题（Overview、Neighbor Table、Topology Table、DUAL FSM）从零讲，带模拟器和练习。这里只留一张最小摘要，方便和 RIP 对照：

|         | RIP                  | EIGRP                                              |
| ------- | -------------------- | -------------------------------------------------- |
| 类别      | distance vector      | advanced DV / **balanced hybrid**                  |
| Metric  | **hop count**（最多 15） | **bandwidth + delay**                              |
| 更新      | **每 30 秒**整张表        | 拓扑变化时**部分**更新                                      |
| 表       | 路由表                  | **neighbor / topology / routing**                  |
| 备用路     | 无                    | **feasible successor**（RD < FD，只在 topology table） |
| AD / 代码 | **120** / **R**      | **90** / **D**                                     |

---

## 9. 模拟自测题

**1. 路由表找不到目的网络，路由器怎么办？**

> 没配默认路由 → 丢弃；配了默认路由（`ip route 0.0.0.0 0.0.0.0 …`）→ 交给默认路由指的下一跳。

**2. 写一条静态路由：去 192.168.3.0/24，下一跳 192.168.2.2。再写一条默认路由指向 192.168.2.2。**

> ```
> R1(config)# ip route 192.168.3.0 255.255.255.0 192.168.2.2
> R1(config)# ip route 0.0.0.0 0.0.0.0 192.168.2.2
> ```
>
> 两条都在全局配置模式下输入，AD 都是 1；第二条在路由表里显示为 `S*`。

**3. RIP 的四个关键特点？**

> distance vector；metric = hop count；超过 15 跳丢弃（16 不可达）；默认每 30 秒广播一次更新。AD = 120。

**4. 一台路由器有三个接口：10.1.1.1/24、172.16.4.1/24、172.16.5.1/24。配 RIP 要写几条 network？写什么？**

> 两条：`network 10.0.0.0`（A 类）和 `network 172.16.0.0`（B 类，一条就包括 172.16.4.0 和 172.16.5.0 两个子网）。network 只写 classful 网络号。

**5. 同时有 EIGRP 和 RIP 报来去 10.5.0.0/16 的路，RIP 说 1 跳，EIGRP 的 metric 是 2,000,000。选哪条？为什么？**

> 选 EIGRP。前缀一样，先比 AD：EIGRP 90 < RIP 120。不同协议的 metric 单位不一样，不能直接比。

**6. EIGRP：经 X 链路 cost 10、X 报 RD 20；经 Y 链路 cost 5、Y 报 RD 30；经 Z 链路 cost 30、Z 报 RD 15。求 FD、successor、feasible successor。**

> 总距离：X = 30，Y = 35，Z = 45。FD = 30，successor = X。FS 条件 RD < 30：Y 的 RD 30 不小于 30 ✗；Z 的 RD 15 < 30 ✓ → **Z 是 FS**（虽然它的总距离最大）。

**7. EIGRP 的 successor 断了，有 FS 和没有 FS 各会怎样？**

> 有 FS：FS 立刻升级成 successor，进路由表，路由一直是 Passive，几乎不中断。没有 FS：这条路由变成 Active，DUAL 向邻居发 Query 重新计算，收敛慢一些。

**8. 为什么说 EIGRP 是 hybrid？**

> 它本质上是距离矢量（靠邻居报的距离选路，Cisco 称 advanced distance vector），但借了链路状态的两个特点：用 Hello 主动发现邻居、拓扑变化时只发部分更新（不定期发整张表）。

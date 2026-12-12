---
title:
  en: "Final Review · VLANs, Bridges, Trunks, NAT and PAT from Zero (Lec 5–6)"
  zh: "期末复习 · VLAN、Bridge、Trunk、NAT 与 PAT 从零讲（Lec 5–6）"
summary:
  en: "Lec 5–6 rebuilt for someone who has never seen them: what a bridge and a bridging (MAC) table are and why a switch keeps one per VLAN, VLAN vs traditional LAN, broadcast domains, inter-VLAN routing, access vs trunk ports, frame tagging (ISL vs 802.1Q) and how many links you need without a trunk; then public vs private (RFC 1918) addresses, how NAT rewrites addresses, the four NAT address terms, static NAT, dynamic NAT, PAT / overload and its port rules, port number ranges, NAT's benefits and costs, and the /29-for-300-employees question. With simulators, drills and self-test questions."
  zh: "把 Lec 5–6 按「完全没学过」重讲：bridge 和 bridging table（MAC 表）是什么、为什么交换机每个 VLAN 一张；VLAN vs 传统 LAN、广播域、VLAN 间路由、access 口 vs trunk 口、打标签（ISL vs 802.1Q）、不用 trunk 要几根线；然后是公网 vs 私网地址（RFC 1918）、NAT 怎么改地址、四个地址术语、Static NAT、Dynamic NAT、PAT / overload 和它选端口的规则、端口号范围、NAT 的好处和代价，以及「/29 给 300 人上网」那道题。配模拟器、点选练习和自测题。"
week: 0
date: 2026-12-09
tags: [FinalReview, VLAN, Bridge, Trunk, 802.1Q, NAT, PAT, RFC 1918]
---
# 期末复习 · VLAN、Bridge、Trunk、NAT 与 PAT 从零讲（Lec 5–6）

**主题：VLAN 在一台交换机里切出几个互相听不见的广播域，每个 VLAN 一张 MAC 表；交换机之间一根 trunk 靠标签带多个 VLAN。NAT 在边界路由器上把私网地址换成公网地址；PAT 再加上端口号，让很多台主机共用一个公网地址。**

> 优先级：🔴 必考核心 · 🟡 需要理解 · 🟢 了解即可
>
> **依据**：Final guide 的 **Module 5**（VLAN's、VLAN Characteristics、The Role of Routers in VLANs、Benefits of VLANs、VLANs Improve Network Security、Trunking Concepts、Frame Tagging）和 **Module 6**（Private Addressing、NAT、Static NAT、PAT、NAT Benefits）；Final Review Q25–Q28 是 VLAN（含 bridging table），Q1、Q29 是公网地址和 PAT。原始笔记：[第 5 周](../../lectures/week-05/) · [第 6 周](../../lectures/week-06/) · [Lab 5](../../labs/lab-05/) · [Lab 6](../../labs/lab-06/)。

> **🧠 老师 review 课上强调的（我的课堂笔记）**
>
> - **# of VLAN = # of switching table**：交换机上有几个 VLAN，就有几张 switching table（[§3](#3--vlan-的特性一个-vlan-一个广播域一张表q25q26)，Q25）。
> - **Access port belongs to one VLAN, trunk port belongs to all the VLANs**（[§6.1](#61-access-口-vs-trunk-口)）。

> **📌 Module 6 和 guide 的对应**
>
> Guide 列了 **Private Addressing、NAT、Static NAT、PAT、NAT Benefits**，这些都是 🔴。
>
> - **端口号（Slides 6–12）**：guide 没有单独列这几页的标题，但 **PAT = Port Address Translation**，就是靠改写源端口区分内网主机的；extended ACL 的 `eq 21 / 23 / 80` 也要用。所以按 🔴 学：知道源端口和目的端口的区别、三个端口范围、常用端口号。
> - **Dynamic NAT（Slides 17–18）**：guide 没列，降为 🟡，主要用来和 Static、PAT 对比。
> - **NAT 的问题（Slide 26）**：guide 只列了 NAT Benefits，降为 🟢。
> - **Bridge 和 bridging table** 不在 guide 标题里，但 Q25 直接考了，保留 🔴。

## 本页大纲

- **[0. 核心地图](#0-核心地图)**
- **[1. 🔴 先补底子：Bridge、Switch 和 bridging table（Q25）](#1--先补底子bridgeswitch-和-bridging-tableq25)**
- **[2. 🔴 VLAN 是什么，和传统 LAN 有什么不同](#2--vlan-是什么和传统-lan-有什么不同)**
- **[3. 🔴 VLAN 的特性：一个 VLAN 一个广播域、一张表（Q25、Q26）](#3--vlan-的特性一个-vlan-一个广播域一张表q25q26)**
- **[4. 🔴 VLAN 之间怎么通信：路由器](#4--vlan-之间怎么通信路由器)**
- **[5. 🔴 VLAN 的好处](#5--vlan-的好处)**
- **[6. 🔴 Trunk 和打标签（Q27、Q28）](#6--trunk-和打标签q27q28)**
- **[7. 🔴 公网地址 vs 私网地址（Q1）](#7--公网地址-vs-私网地址q1)**
- **[8. 🔴 NAT 怎么改地址 + 四个术语](#8--nat-怎么改地址--四个术语)**
- **[9. 🔴 Static NAT 和 PAT（Dynamic 🟡）（Q29）](#9--static-nat-和-patdynamic-q29)**
- **[10. 🔴 端口号（PAT 的基础）](#10--端口号pat-的基础)**
- **[11. 🔴 NAT 的好处（问题 🟢）](#11--nat-的好处问题-)**
- **[12. 自测题](#12-自测题)**

---

## 0. 核心地图

```
二层（Lec 5）                                      三层边界（Lec 6）
PC ── access 口 ── 交换机 ══ trunk ══ 交换机 ── 路由器 ──[NAT / PAT]── Internet
       │ 每个端口属于一个 VLAN      │ 一根线带多个 VLAN     │ inside local  → inside global
       │ 每个 VLAN 一张 MAC 表      │ 帧里加 VLAN 标签       │ 私网 10.x / 172.16–31.x / 192.168.x
       │ 广播只在本 VLAN 里传       │ ISL（Cisco）/ 802.1Q   │ Static 1:1 · Dynamic 池 · PAT 用端口
       └ 跨 VLAN 必须经过路由器（每个 VLAN 一个网段、一个网关）
```

---

## 1. 🔴 先补底子：Bridge、Switch 和 bridging table（Q25）

Q25 问「交换机会维护几张 **bridging table**」。这个词课件没直接用，先讲清楚。

| 设备              | 层     | 怎么转发                                             | 有没有表                                              |
| --------------- | ----- | ------------------------------------------------ | ------------------------------------------------- |
| **Hub**（集线器）    | 第 1 层 | 收到的信号从**所有其他端口**发出去，不看地址                         | **没有**                                            |
| **Bridge**（网桥）  | 第 2 层 | 看帧的 **MAC 地址**，决定发到哪个端口                          | 有：**bridging table**（MAC → 端口）                    |
| **Switch**（交换机） | 第 2 层 | 和 bridge 一样，只是端口多、用硬件做，可以看成 **multiport bridge** | 有：switching table / MAC address table / CAM table |
| **Router**（路由器） | 第 3 层 | 看 **IP 地址**，查路由表                                 | 路由表                                               |

**Bridging table = switching table = MAC address table = CAM table**，都是同一张「MAC 地址 → 端口」的表。

### 交换机怎么学这张表（ISOM 5180 讲过，这里复习）

1. **Learn**：帧进来，记下**源 MAC** 和进来的端口。
2. **Flood**：目的 MAC 是广播（FF-FF-FF-FF-FF-FF）或者表里没有 → 从**除了进来的端口以外**的所有端口发出去。
3. **Forward**：目的 MAC 在表里、端口不同 → 只从那个端口发。
4. **Filter**：目的 MAC 所在端口就是进来的端口 → 不转发。
5. **Aging**：一段时间没再见到的条目删掉。

> **🎯 Q25：两个 12 口 hub 接在一台有 3 个 VLAN 的交换机上，几张 bridging table？**
>
> **3 张**。Lec 5 Slide 6：*The switch maintains a separate switching table for each VLAN.* 一个 VLAN 一张。
>
> - Hub 是一层设备，没有表、不懂 VLAN，**不影响**答案。
> - 12 口、24 个端口都是干扰数字，表的数量只看 VLAN 数。

---

## 2. 🔴 VLAN 是什么，和传统 LAN 有什么不同

**VLAN (Virtual LAN，虚拟局域网)**（Lec 5 Slide 3）：

| 课件原文                                                                                                                                   | 中文解释                                   |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| a **logical grouping** of devices or users … by function, department or application, **regardless of their physical segment location** | 按部门 / 功能 / 应用**逻辑**分组，不管人坐在哪层楼、接在哪台交换机 |
| Configuration is done **at the switch via software**                                                                                   | 在交换机上用软件配，不用重新拉线                       |
| **One logical broadcast domain**                                                                                                       | 一个 VLAN = 一个广播域                        |
| Broadcast frames are switched **only between ports within the same VLAN**                                                              | 广播只在同 VLAN 的端口之间传                      |
| Can communicate **as if they were on the same LAN segment**                                                                            | 同一个 VLAN 的人就像接在同一个 LAN 上               |

**传统 LAN**：一台交换机上所有端口是**一个**广播域，要分开只能按物理位置用不同的交换机、拉不同的线。**VLAN**：同一台交换机上切出几个广播域；不同楼层、不同交换机上的人也可以在同一个 VLAN（Slide 4：removes physical boundaries）。

**小白类比**：一栋楼（交换机）里有几个微信群（VLAN）。在群里喊话（广播）只有本群的人听得见；两个群的人要说话，得找一个两边都在的人转达（路由器）。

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

---

## 3. 🔴 VLAN 的特性：一个 VLAN 一个广播域、一张表（Q25、Q26）

Lec 5 Slides 5–6：

- VLAN 工作在 **第 2 层和第 3 层**：分 VLAN 是二层的事，VLAN 之间互通要三层（路由）。
- 同一个 VLAN 里的设备**只能和本 VLAN 通信**，除非配置了路由器做 **inter-VLAN routing**；三层交换机（multilayer switch）也常做这件事。
- VLAN 能**控制广播**。
- 一组端口可以放进同一个 VLAN；**每个端口只能属于一个 VLAN**（trunk 例外，带多个 VLAN）。
- **交换机给每个 VLAN 一张独立的 switching table**：帧从 VLAN 1 的端口进来，就只在 VLAN 1 的表里学、只在 VLAN 1 的表里查。老师的说法：**number of VLANs = number of switching tables**。3 个 VLAN → 3 张表（Q25 问的就是这个）。

![板书 p.1：上面是传统 LAN（PC1–PC4 一张 S.T.）；下面交换机 E0–E3 接 PC1–PC4，E4、E5 接路由器 R（MAC-5、MAC-6）；右边 S.T. V1、S.T. V2 两张表；问题 ① PC1 → PC2 ② PC1 → PC3](images/l5_board_vlan.png)

*板书 p.1：上面是传统 LAN（PC1–PC4 一张 S.T.）；下面交换机 E0–E3 接 PC1–PC4，E4、E5 接路由器 R（MAC-5、MAC-6）；右边 S.T. V1、S.T. V2 两张表；问题 ① PC1 → PC2 ② PC1 → PC3（Lec 5 板书 p.1）*

> **✍️ 板书 p.1 的解答（我的解答，按 PC1、PC2 = VLAN 1，PC3、PC4 = VLAN 2）**
>
> | S.T. V1：MAC | Port |   | S.T. V2：MAC | Port |
> | ----------- | ---- | - | ----------- | ---- |
> | MAC-1       | E0   |   | MAC-3       | E2   |
> | MAC-2       | E1   |   | MAC-4       | E3   |
> | MAC-5（路由器）  | E4   |   | MAC-6（路由器）  | E5   |
>
> - **① PC1 → PC2**（同一个 VLAN）：交换机查 S.T. V1，直接从 E1 转发，**不经过路由器**。
> - **② PC1 → PC3**（不同 VLAN）：PC1 发现对方不在自己网段 → 发给**默认网关**（路由器 E4 那个接口）→ 路由器查路由表从 E5 那个接口发出 → 交换机查 S.T. V2 送到 E2。
>
> | 段       | MAC (S, D)    | IP (S, D) |
> | ------- | ------------- | --------- |
> | PC1 → R | MAC-1 → MAC-5 | PC1 → PC3 |
> | R → PC3 | MAC-6 → MAC-3 | PC1 → PC3 |
>
> IP 地址全程不变，MAC 每一段换一次。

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

### Q26：跨两台交换机的广播

![Switch1、Switch2 相连，各有 VLAN1、VLAN2 主机；host A 在 Switch1 的 VLAN1；Switch2 接路由器 e0](images/q26.jpg)

*Switch1、Switch2 相连，各有 VLAN1、VLAN2 主机；host A 在 Switch1 的 VLAN1；Switch2 接路由器 e0（Final Review Q26）*

host A 问默认网关的 MAC = **ARP request = 广播**。广播只在 **VLAN1** 里传，而两台交换机之间的线带着 VLAN1 → **Switch1 和 Switch2 上 VLAN1 的主机都收到**（还有路由器 e0），VLAN2 的主机收不到。答案 D。

---

## 4. 🔴 VLAN 之间怎么通信：路由器

Lec 5 Slide 7 · The Role of Routers in VLANs：

1. 在**不同 VLAN 之间**提供连接；
2. 连接网络的其他部分（例如 Internet）；
3. **每个 VLAN 必须有一个唯一的三层网段**（例如 VLAN 10 = 192.168.10.0/24，VLAN 20 = 192.168.20.0/24），路由器在每个网段上有一个接口，当这个 VLAN 的**默认网关**。

Lab 5 讲了三种做法：

| 做法                          | 怎么接                                               | 特点                                                                     |
| --------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------- |
| **Legacy**（每个 VLAN 一个路由器接口） | 交换机每个 VLAN 拉一根线到路由器的一个物理接口                        | 简单，但 VLAN 多了接口不够                                                       |
| **Router-on-a-stick**       | 交换机和路由器之间**一根 trunk**；路由器上建**子接口**，每个子接口负责一个 VLAN | 省接口；命令 `interface g0/0.10` + `encapsulation dot1q 10` + `ip address …` |
| **三层交换机**                   | 交换机自己做路由                                          | 最快，企业常用                                                                |

*（网页版此处可以切换 legacy / router-on-a-stick、勾选常见的配错，看每一段的 VLAN 标签、MAC 和 IP；下面是预设的结果）*

**Step 3：Legacy（G0/0 + G0/1 两根线）**：ping 成功。Reply from 10.0.20.2：两个 VLAN 之间靠 R1 路由

```text
S1(config)# vlan 10
S1(config-vlan)# name VLAN10
S1(config)# vlan 20
S1(config-vlan)# name VLAN20
S1(config)# interface fa0/1
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 10
S1(config)# interface fa0/2
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 20
S1(config)# interface fa0/3
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 10
S1(config)# interface fa0/4
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 20

R1(config)# interface g0/0
R1(config-if)# ip address 10.0.10.1 255.255.255.0
R1(config-if)# no shutdown
R1(config)# interface g0/1
R1(config-if)# ip address 10.0.20.1 255.255.255.0
R1(config-if)# no shutdown
```

| 方向 | 这一段                | VLAN 标签           | MAC (S → D)        | IP (S → D)            |
| -- | ------------------ | ----------------- | ------------------ | --------------------- |
| 去  | PC1 → S1 Fa0/1     | 无（access 口）       | MAC-PC1 → MAC-G0/0 | 10.0.10.2 → 10.0.20.2 |
| 去  | S1 Fa0/3 → R1 G0/0 | 无（access VLAN 10） | MAC-PC1 → MAC-G0/0 | 10.0.10.2 → 10.0.20.2 |
| 路由 | R1                 | —                 | —                  | 10.0.10.2 → 10.0.20.2 |
| 去  | R1 G0/1 → S1 Fa0/4 | 无（access VLAN 20） | MAC-G0/1 → MAC-PC2 | 10.0.10.2 → 10.0.20.2 |
| 去  | S1 Fa0/2 → PC2     | 无（交换机去掉标签）        | MAC-G0/1 → MAC-PC2 | 10.0.10.2 → 10.0.20.2 |
| 回  | PC2 → R1 G0/1      | 无                 | MAC-PC2 → MAC-G0/1 | 10.0.20.2 → 10.0.10.2 |
| 回  | R1 G0/0 → PC1      | 无                 | MAC-G0/0 → MAC-PC1 | 10.0.20.2 → 10.0.10.2 |

**Step 5–6：Router-on-a-stick**：ping 成功。Reply from 10.0.20.2：两个 VLAN 之间靠 R1 路由

```text
S1(config)# vlan 10
S1(config-vlan)# name VLAN10
S1(config)# vlan 20
S1(config-vlan)# name VLAN20
S1(config)# interface fa0/1
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 10
S1(config)# interface fa0/2
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 20
S1(config)# interface fa0/3
S1(config-if)# switchport mode trunk

R1(config)# interface g0/0
R1(config-if)# no ip address
R1(config-if)# no shutdown
R1(config)# interface g0/0.10
R1(config-subif)# encapsulation dot1q 10
R1(config-subif)# ip address 10.0.10.1 255.255.255.0
R1(config)# interface g0/0.20
R1(config-subif)# encapsulation dot1q 20
R1(config-subif)# ip address 10.0.20.1 255.255.255.0
```

| 方向 | 这一段                          | VLAN 标签                   | MAC (S → D)        | IP (S → D)            |
| -- | ---------------------------- | ------------------------- | ------------------ | --------------------- |
| 去  | PC1 → S1 Fa0/1               | 无（access 口）               | MAC-PC1 → MAC-G0/0 | 10.0.10.2 → 10.0.20.2 |
| 去  | S1 Fa0/3（trunk） → R1 G0/0.10 | 802.1Q VLAN 10            | MAC-PC1 → MAC-G0/0 | 10.0.10.2 → 10.0.20.2 |
| 路由 | R1                           | —                         | —                  | 10.0.10.2 → 10.0.20.2 |
| 去  | R1 G0/0.20 → S1 Fa0/3（trunk） | 802.1Q VLAN 20            | MAC-G0/0 → MAC-PC2 | 10.0.10.2 → 10.0.20.2 |
| 去  | S1 Fa0/2 → PC2               | 无（交换机去掉标签）                | MAC-G0/0 → MAC-PC2 | 10.0.10.2 → 10.0.20.2 |
| 回  | PC2 → R1 G0/0.20             | 802.1Q VLAN 20（在 trunk 上） | MAC-PC2 → MAC-G0/0 | 10.0.20.2 → 10.0.10.2 |
| 回  | R1 G0/0.10 → PC1             | 802.1Q VLAN 10（在 trunk 上） | MAC-G0/0 → MAC-PC1 | 10.0.20.2 → 10.0.10.2 |

**忘了配 trunk**：在 S1 → R1 断了。Fa0/3 是 access 口，帧不带标签进 R1；子接口只收 dot1Q 10 / 20 的帧，没标签的帧没人要 → 丢弃

| 方向 | 这一段            | VLAN 标签     | MAC (S → D)        | IP (S → D)            |
| -- | -------------- | ----------- | ------------------ | --------------------- |
| 去  | PC1 → S1 Fa0/1 | 无（access 口） | MAC-PC1 → MAC-G0/0 | 10.0.10.2 → 10.0.20.2 |

**dot1q 编号写错**：在 S1 断了。子接口把帧打上了 VLAN 30，交换机没有 VLAN 30（PC2 在 VLAN 20）→ 丢弃。ARP 请求也一样，R1 根本学不到 PC2 的 MAC

| 方向 | 这一段                          | VLAN 标签          | MAC (S → D)        | IP (S → D)            |
| -- | ---------------------------- | ---------------- | ------------------ | --------------------- |
| 去  | PC1 → S1 Fa0/1               | 无（access 口）      | MAC-PC1 → MAC-G0/0 | 10.0.10.2 → 10.0.20.2 |
| 去  | S1 Fa0/3（trunk） → R1 G0/0.10 | 802.1Q VLAN 10   | MAC-PC1 → MAC-G0/0 | 10.0.10.2 → 10.0.20.2 |
| 路由 | R1                           | —                | —                  | 10.0.10.2 → 10.0.20.2 |
| 去  | R1 G0/0.20 → S1 Fa0/3（trunk） | 802.1Q VLAN 30 ✗ | MAC-G0/0 → MAC-PC2 | 10.0.10.2 → 10.0.20.2 |

---

## 5. 🔴 VLAN 的好处

Lec 5 Slides 8–10：

| 好处        | 课件原文要点                                                                                                                                                     | 解释                                                |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| **搬位置方便** | users moved … remain within the same VLAN … network address do not change                                                                                  | 人换座位，只要把新端口设到原来的 VLAN，IP 不用改                      |
| **控制广播**  | broadcast traffic within one VLAN is not transmitted outside the VLAN                                                                                      | 广播域变小，网络不被广播淹没                                    |
| **安全**    | restrict the number of users in a VLAN；prevent another user from joining without approval；configure all **unused ports** to a default **low-service VLAN** | 财务 VLAN 的流量别的部门听不到；没用的端口放进一个没权限的 VLAN，插上线也进不了重要网络 |

---

## 6. 🔴 Trunk 和打标签（Q27、Q28）

### 6.1 Access 口 vs Trunk 口

|           | Access port                                            | Trunk port                                                      |
| --------- | ------------------------------------------------------ | --------------------------------------------------------------- |
| 属于几个 VLAN | **一个**（老师：access belongs to one VLAN）                  | **所有 VLAN**（老师：trunk belongs to all the VLANs；课件：不属于某一个特定 VLAN） |
| 接什么       | PC、打印机                                                 | 另一台交换机、路由器（router-on-a-stick）                                   |
| 帧有没有标签    | 没有                                                     | 有（native VLAN 除外）                                               |
| 命令        | `switchport mode access` + `switchport access vlan 10` | `switchport mode trunk`                                         |

**Trunk**（Lec 5 Slides 11–13）：名字来自电话公司——一条主干线同时传很多通电话。在网络里是**两台交换机之间的一条物理 + 逻辑连接**，一根线带多个 VLAN 的流量；它用特殊的封装来区分不同 VLAN 的帧。

### 6.2 不用 trunk 要几根线（Q27）

![板书 p.2：上图两台交换机之间每个 VLAN 一根线；下图中间留空，答案是一根 trunk](images/l5_board_trunk.png)

*板书 p.2：上图两台交换机之间每个 VLAN 一根线；下图中间留空，答案是一根 trunk（Lec 5 板书 p.2）*

没有 trunk 时，交换机之间的每根线都是 access 口，**只能属于一个 VLAN** → **有几个 VLAN（两边都有的）就要几根线**。Q27 两边都有 VLAN1、2、3 → **3 根**；用 trunk → **1 根**。

![Q27：两台交换机各有 VLAN1、VLAN2、VLAN3，中间一根 Trunk](images/q27.jpg)

*Q27：两台交换机各有 VLAN1、VLAN2、VLAN3，中间一根 Trunk（Final Review Q27）*

### 6.3 Q28：两边的 VLAN 不完全一样

![Q28：ACC-1（VLAN1、2、3）Fa0/23 — Fa0/23 ACC-2（VLAN1、3、4）](images/q28.jpg)

*Q28：ACC-1（VLAN1、2、3）Fa0/23 — Fa0/23 ACC-2（VLAN1、3、4）（Final Review Q28）*

共同的 VLAN 有 VLAN1、VLAN3 两个，一根线要带两个 VLAN → 两端 Fa0/23 都设成 **trunk**：

```
ACC-1(config)# interface fa0/23
ACC-1(config-if)# switchport mode trunk
```

### 6.4 打标签 Frame tagging（Lec 5 Slides 14–17）

一根 trunk 上混着好几个 VLAN 的帧，对面交换机怎么知道这一帧属于哪个 VLAN？→ **在帧里加一个标识（tag）**：

1. 帧从某个 VLAN 的 access 口进来，交换机知道它属于哪个 VLAN；
2. 往 trunk 上发时**加上 VLAN 标签**；
3. 下一台交换机读标签，送到这个 VLAN 的端口；
4. **帧离开 backbone 时，最后一台交换机把标签去掉**，PC 收到的是普通帧。

标签工作在第 2 层，开销很小。两种方式：

|         | **ISL** (Inter-Switch Link)               | **IEEE 802.1Q**                          |
| ------- | ----------------------------------------- | ---------------------------------------- |
| 谁的      | **Cisco 私有**                              | **IEEE 标准**，各厂商都支持                       |
| 怎么加（课外） | 把整个原帧**包起来**：前面 26 字节 ISL 头 + 后面 4 字节 CRC | 在原帧里**插入 4 字节**标签（含 12 位 VLAN ID），重算 FCS |
| 现在      | 基本淘汰                                      | 主流；有 **native VLAN**（不打标签）               |

![ISL：① VLAN 200 的帧从 Port A 进 Y；② Y 往 trunk 上发时变成 ISL | Frame；③ 到 Z 后去掉 ISL，从 VLAN 200 的 Port C 发出](images/l5_p17.png)

*ISL：① VLAN 200 的帧从 Port A 进 Y；② Y 往 trunk 上发时变成 ISL | Frame；③ 到 Z 后去掉 ISL，从 VLAN 200 的 Port C 发出（Lec 5 Slide 17）*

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

---

## 7. 🔴 公网地址 vs 私网地址（Q1）

Lec 6 Slides 2–3：

|               | 公网地址 Public                                                | 私网地址 Private                         |
| ------------- | ---------------------------------------------------------- | ------------------------------------ |
| 唯一性           | **整个 Internet 唯一**（no two machines … can have the same IP） | 只要在**本私网内**唯一                        |
| 谁分配           | ISP / 地址分配机构，要花钱                                           | 自己随便用（但要在 RFC 1918 的范围里，不能乱拿公网地址）    |
| 能不能上 Internet | 能                                                          | **Internet 路由器直接丢弃**私网地址的包 → 要经过 NAT |

![Private IP Addresses：A 类 10.0.0.0（1 个网络）；B 类 172.16.0.0–172.31.0.0（16 个）；C 类 192.168.0.0–192.168.255.0（256 个）](images/l6_p03.png)

*Private IP Addresses：A 类 10.0.0.0（1 个网络）；B 类 172.16.0.0–172.31.0.0（16 个）；C 类 192.168.0.0–192.168.255.0（256 个）（Lec 6 Slide 3）*

**RFC 1918 私网地址，必背**：

| Class | 范围                            | CIDR           |
| ----- | ----------------------------- | -------------- |
| A     | 10.0.0.0 – 10.255.255.255     | 10.0.0.0/8     |
| B     | 172.16.0.0 – 172.31.255.255   | 172.16.0.0/12  |
| C     | 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 |

注意：172.15.x.x 和 172.32.x.x **不是**私网地址。

---

## 8. 🔴 NAT 怎么改地址 + 四个术语

**NAT (Network Address Translation)**（Lec 6 Slides 4、14）：放在内网和公网交界处的设备（边界路由器 / 防火墙），包**从内往外**经过时，把私网**源 IP** 改成公网 IP；回包时再改回来。对照关系记在 **NAT 表**（translation table，存在 IOS 的 **RAM** 里）。好处：一个公司只要几个公网地址，而不是一整个网络。

![NAT：内部 10.0.0.10、10.0.0.2；外面用户访问 http://179.9.8.10，目的地址 179.9.8.10 → 路由器改成 10.0.0.10；NAT 表：10.0.0.2 ↔ 179.9.8.80，10.0.0.10 ↔ 179.9.8.10](images/l6_p15.png)

*NAT：内部 10.0.0.10、10.0.0.2；外面用户访问 http\://179.9.8.10，目的地址 179.9.8.10 → 路由器改成 10.0.0.10；NAT 表：10.0.0.2 ↔ 179.9.8.80，10.0.0.10 ↔ 179.9.8.10（Lec 6 Slide 15）*

### 四个地址术语（Slide 16）

先分 **inside / outside**（哪边的主机），再分 **local / global**（站在哪边看）：

| 术语                 | 是谁的地址 | 站在哪边看                                 | 例子（Slide 15） |
| ------------------ | ----- | ------------------------------------- | ------------ |
| **Inside Local**   | 内部主机  | 内部看（配在它自己网卡上的），通常是 RFC 1918 私网地址      | 10.0.0.10    |
| **Inside Global**  | 内部主机  | 外部看（代表它的公网地址）                         | 179.9.8.10   |
| **Outside Local**  | 外部主机  | 内部主机眼里它的地址（没做 outside NAT 时 = 它的真实地址） | —            |
| **Outside Global** | 外部主机  | 它主人给它配的真实地址                           | 外部用户的地址      |

**记法**：Inside / Outside = 谁的地址；Local / Global = 在内网用的 / 在外网用的。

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

### 板书：PC1 访问 PC100

![板书：Starting with 192.168.1.0；A、B、C 三台路由器，C 是 NAT router 连云；PC100 = 200.3.4.6；NAT Table（Private IP / Public IP）；PC1 → PC100 和 PC100 → PC1 的 IP (S, D)；NAT → PAT：one public → 4,000 private](images/l6_board_nat.png)

*板书：Starting with 192.168.1.0；A、B、C 三台路由器，C 是 NAT router 连云；PC100 = 200.3.4.6；NAT Table（Private IP / Public IP）；PC1 → PC100 和 PC100 → PC1 的 IP (S, D)；NAT → PAT：one public → 4,000 private（Lec 6 板书 p.1）*

> **✍️ 我的解答（假设 PC1 = 192.168.1.2，C 的公网地址 = 200.1.1.1）**
>
> | 方向          | 段       | IP (S, D)                                        |
> | ----------- | ------- | ------------------------------------------------ |
> | PC1 → PC100 | 内部      | (192.168.1.2, 200.3.4.6)                         |
> | PC1 → PC100 | 过了 C 以后 | (**200.1.1.1**, 200.3.4.6) ← C 改了**源**           |
> | PC100 → PC1 | 外部      | (200.3.4.6, **200.1.1.1**)                       |
> | PC100 → PC1 | 过了 C 以后 | (200.3.4.6, **192.168.1.2**) ← C 查 NAT 表改回**目的** |
>
> NAT 表：192.168.1.2 ↔ 200.1.1.1。出去改源，回来改目的；外部的 PC100 从头到尾只看到 200.1.1.1。

---

## 9. 🔴 Static NAT 和 PAT（Dynamic 🟡）（Q29）

Guide 列的是 **Static NAT** 和 **PAT**；Dynamic NAT 没列，放在中间一栏作对比（🟡）。

|       | **Static NAT** 🔴                   | Dynamic NAT 🟡              | **PAT / Overloading** 🔴              |
| ----- | ----------------------------------- | --------------------------- | ------------------------------------- |
| 对应关系  | **一对一、固定**                          | 一对一，从**地址池**里临时分            | **多对一**：很多私网地址共用一个公网地址                |
| 靠什么区分 | IP                                  | IP                          | **IP + 源端口号**                         |
| 条目    | 永久在表里                               | 用完一段时间不用就**超时**（默认 24 小时）   | 按会话，超时删除                              |
| 地址不够时 | 不会（一人一个）                            | 池子用完 → **新来的包直接丢**，等有条目超时再试 | 换端口；端口用完换下一个 IP；全用完才丢                 |
| 省地址   | **不省**                              | 省一点                         | **最省**（板书：one public → 4,000 private） |
| 用在哪   | **外面要主动访问的内部服务器**（web server 要固定地址） | 一般上网                        | 一般上网，最常用                              |
| Lec 6 | Slides 19–20                        | Slides 17–18                | Slides 21–24                          |

### 9.1 PAT 怎么挑端口（Slide 24）

1. 先**尽量保留原来的源端口**；
2. 这个端口已经被别人占了 → 找**第一个可用的端口**；
3. 这个公网 IP 的端口都用完了 → 换池子里的**下一个 IP** 再找；
4. 所有 IP、所有端口都用完 → 丢包。

例（Lab 6 p.21）：两台主机都用源端口 1444，翻译后共用 209.165.200.225，第一台保留 1444，第二台被改成 1445。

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

### 9.2 Q29：/29 给 300 人同时上网

1. /29 → 2^(32−29) = **8 个地址**，去掉网络地址和广播地址，**6 个可用**。
2. 300 人一人一个公网地址不可能；子网划分（VLSM）只能把 8 个切小，**地址不会变多**。
3. 方案：内部用 **RFC 1918 私网地址**，出口做 **PAT**，大家共用这几个公网地址，靠源端口区分。一个公网 IP 就有 6 万多个端口可用。
4. 答案：**RFC 1918 and port address translation**。

### 9.3 🟡 配置（Lab 6，简答可能要写）

```
! Static NAT
R2(config)# ip nat inside source static 192.168.10.254 209.165.201.5

! Dynamic NAT：地址池 + ACL（只用来挑要翻译的地址）+ 绑定
R2(config)# ip nat pool NAT-POOL1 209.165.200.226 209.165.200.240 netmask 255.255.255.224
R2(config)# access-list 1 permit 192.168.0.0 0.0.255.255
R2(config)# ip nat inside source list 1 pool NAT-POOL1

! PAT：最后加 overload（用出接口地址，或用地址池）
R2(config)# ip nat inside source list 1 interface serial 0/1/1 overload
R2(config)# ip nat inside source list 1 pool NAT-POOL1 overload

! 三种都要标出 inside / outside 接口
R2(config)# interface serial 0/1/0
R2(config-if)# ip nat inside
R2(config)# interface serial 0/1/1
R2(config-if)# ip nat outside

! 查看
R2# show ip nat translations
R2# clear ip nat translation *
```

---

## 10. 🔴 端口号（PAT 的基础）

Lec 6 Slides 6–12：IP 把包送到**电脑**，端口号把数据交给电脑上的**哪个程序**（哪个会话）。

| 范围              | 名字                      | 谁用                                       |
| --------------- | ----------------------- | ---------------------------------------- |
| **0–1023**      | Well-known ports        | 服务器（HTTP 80、Telnet 23、SMTP 25…），由 IANA 管 |
| **1024–49151**  | Registered ports        | 用户装的应用；不当服务器用时客户端也能拿来当源端口                |
| **49152–65535** | Dynamic / private ports | 客户端临时分配的源端口                              |

- 服务器不能用动态端口：客户端必须**事先知道**服务器的端口。
- 同一台主机上每个客户端程序用**不同的源端口**；服务器所有连接用**同一个**端口。所以一台 PC 能同时开好几个会话（**multiplexing**）。
- PAT 就是利用这一点：把**源端口**也改写进 NAT 表，用 (公网 IP, 端口) 区分内部不同的主机。

*（网页版此处可以输入任意端口号分类，并打开多个浏览器窗口观察源端口怎样区分对话）*

| 端口        | 范围                                    | 常见用途            |
| --------- | ------------------------------------- | --------------- |
| **21**    | Well-known port（0 – 1023）             | TCP FTP control |
| **53**    | Well-known port（0 – 1023）             | TCP, UDP DNS    |
| **80**    | Well-known port（0 – 1023）             | TCP HTTP (WWW)  |
| **161**   | Well-known port（0 – 1023）             | UDP SNMP（网管）    |
| **3389**  | Registered port（1024 – 49151）         | —               |
| **49152** | Dynamic / private port（49152 – 65535） | —               |
| **65535** | Dynamic / private port（49152 – 65535） | —               |

| 方向       | IP (S, D)    | MAC (S, D)     | Port (S, D) |
| -------- | ------------ | -------------- | ----------- |
| PC → UST | (IP-1, IP-2) | (MAC-1, MAC-2) | (49152, 80) |
| UST → PC | (IP-2, IP-1) | (MAC-2, MAC-1) | (80, 49152) |
| PC → FB  | (IP-1, IP-3) | (MAC-1, MAC-3) | (49153, 80) |
| FB → PC  | (IP-3, IP-1) | (MAC-3, MAC-1) | (80, 49153) |

---

## 11. 🔴 NAT 的好处（问题 🟢）

| 🔴 好处（Slide 25，guide 列了 NAT Benefits） | 🟢 问题（Slide 26，guide 没列）                  |
| ------------------------------------- | ----------------------------------------- |
| 换 ISP 时内部主机**不用重新编址**                 | 翻译会**增加延迟**                               |
| 通过端口复用**节省公网地址**                      | CPU 要看**每个包**决定要不要翻译                      |
| **保护网络**：私网地址和内部拓扑不对外公开               | **失去端到端的 IP 可追踪性**：很难追到包的原始地址（对黑客难，对排错也难） |

> **➕ 课外：NAT 不是防火墙**
>
> NAT 隐藏了内部地址，外面的人没法主动连进来（没有 NAT 条目），所以有一点安全作用（Slide 19：limited level of security）。但它不检查内容、不按规则过滤，真正的过滤要靠 ACL / 防火墙。Static NAT 更是让内部服务器直接暴露在外。

---

## 12. 自测题

**1. 一台 24 口交换机配了 4 个 VLAN，上面接了 2 个 hub。交换机有几张 MAC 表？几个广播域？**

> 4 张 MAC 表（一个 VLAN 一张），4 个广播域（一个 VLAN 一个）。Hub 没有表，也不划分广播域，不影响答案。

**2. 同一台交换机上 VLAN 10 的 PC 发 ARP 广播，VLAN 20 的 PC 能收到吗？要怎样两个 VLAN 才能通信？**

> 收不到，广播只在本 VLAN 里传。要通信必须经过三层设备：路由器（每个 VLAN 一个接口或子接口，router-on-a-stick）或三层交换机；每个 VLAN 要有自己的网段，路由器接口当网关。

**3. 两台交换机都有 VLAN 10、20、30、40，不用 trunk 要几根线？用 trunk 呢？trunk 上怎么区分 VLAN？**

> 不用 trunk：4 根（每根 access 线只属于一个 VLAN）。用 trunk：1 根。靠帧标签（802.1Q 在帧里插 4 字节标签，含 VLAN ID；Cisco 的 ISL 把整帧包起来）；最后一台交换机把标签去掉再交给 PC。

**4. 172.20.5.9、172.32.1.1、192.168.300.1、10.250.0.1 哪些是私网地址？**

> 172.20.5.9 ✅（172.16–172.31 之间）；172.32.1.1 ❌（超出 172.31）；192.168.300.1 不是合法地址（300 > 255）；10.250.0.1 ✅。

**5. 公司的 web server（内部 10.1.1.80）要让 Internet 上的人随时用 203.0.113.80 访问。用哪种 NAT？写出命令。**

> Static NAT（固定一对一，外面能主动连进来）：
>
> ```
> Router(config)# ip nat inside source static 10.1.1.80 203.0.113.80
> Router(config)# interface g0/0
> Router(config-if)# ip nat inside
> Router(config)# interface s0/0
> Router(config-if)# ip nat outside
> ```

**6. PAT 下，内部 10.0.0.5:3000 和 10.0.0.6:3000 同时访问外部服务器，公网地址只有 200.1.1.1。NAT 表可能长什么样？**

> | Inside Local  | Inside Global                    |
> | ------------- | -------------------------------- |
> | 10.0.0.5:3000 | 200.1.1.1:3000（保留原端口）            |
> | 10.0.0.6:3000 | 200.1.1.1:3001（3000 被占，找第一个可用端口） |
>
> 回包时路由器看目的端口（3000 或 3001）就知道交给哪台。

**7. Dynamic NAT 的地址池有 5 个地址，第 6 台主机要上网会怎样？**

> 池子用完，第 6 台的包被直接丢弃，要等某个条目超时（默认 24 小时不用）释放地址后才能上网。改用 PAT（加 overload）就能解决。

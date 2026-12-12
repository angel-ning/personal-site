---
title:
  en: "Final Review · Short-Answer and Diagram Practice (Lec 1–6)"
  zh: "期末复习 · 简答题与画图题练习（Lec 1–6）"
summary:
  en: "Sixteen exam-style short-answer and diagram questions built from the review exhibits, the board work and the final guide: predict what a missing RIP network command breaks, write static / default routes for both directions, compare RIP and EIGRP, pick a route by AD (including a floating static route), find FD / successor / feasible successor, explain the three EIGRP tables, read a show ip eigrp topology output, write an ACL and say which router, interface and direction (standard and extended), fix a broken ACL, compute wildcard masks, trace an inter-VLAN packet, count bridging tables and trunk links, fill a NAT / PAT table with every IP (S, D), and recommend NAT for a /29. Each has an answer box, scoring points, an English model answer and a Chinese explanation."
  zh: "按 review 的图、板书和 final guide 出的 16 道考试形式简答 / 画图题：推断 RIP 漏写 network 的后果、双向写静态 / 默认路由、比较 RIP 和 EIGRP、按 AD 选路（含浮动静态路由）、求 FD / successor / feasible successor、解释 EIGRP 三张表、读 show ip eigrp topology、写 ACL 并说清哪台路由器哪个接口哪个方向（standard 和 extended 各一次）、改错 ACL、算通配符、跨 VLAN 包的每一段、bridging table 和 trunk 线数、填 NAT / PAT 表和每段 IP (S, D)、/29 的 NAT 方案。每题有作答框、得分点、英文参考答案和中文解析。"
week: 0
date: 2026-12-09
tags: [FinalReview, Short Answer, Diagram, RIP, EIGRP, ACL, VLAN, NAT]
---
# 期末复习 · 简答题与画图题练习（Lec 1–6）

**主题：期末是选择题 + 简答题（画图）。简答题的套路是「给一张拓扑 → 推断结果 / 写命令 / 填表 → 解释为什么」。每题先在框里写，再点开看得分点。**

> 优先级：🔴 必考核心 · 🟡 需要理解 · 🟢 了解即可
>
> 题目是我按 Final Review 的图和老师板书出的，**不是老师给的题**；得分点是按课件内容拟的。作答内容只存在你这台电脑的浏览器里。
>
> 不会做的先回去看：[路由](../final-2-routing/) · [EIGRP](../final-2b-eigrp/) · [ACL](../final-3-acl/) · [VLAN + NAT](../final-4-vlan-nat/) · [命令](../final-5-commands/)。

## 本页大纲

- **[1. 路由（Lec 1–3）](#1-路由lec-13)**
- **[2. ACL（Lec 4）](#2-acllec-4)**
- **[3. VLAN（Lec 5）](#3-vlanlec-5)**
- **[4. NAT 和 PAT（Lec 6）](#4-nat-和-patlec-6)**
- **[5. 简答题答题模板](#5-简答题答题模板)**

---

## 1. 路由（Lec 1–3）

![SA1 用图：A（192.168.25.0/24、172.20.0.0/16）— 192.168.13.0/24 — B（172.18.0.0/16）— 192.168.12.0/24 — C（192.168.4.0/24、172.16.0.0/16）](images/q05.jpg)

*SA1 用图：A（192.168.25.0/24、172.20.0.0/16）— 192.168.13.0/24 — B（172.18.0.0/16）— 192.168.12.0/24 — C（192.168.4.0/24、172.16.0.0/16）（Final Review Q5）*

**\[Short Question · 8 marks · 100–150 words] SA1 🔴. Routers A and B are correctly configured with RIP. Router C is configured with: router rip / network 192.168.4.0 / network 172.16.0.0. (a) Which networks will be missing from the routing tables of A, B and C? (b) Explain why, using what the network command does on an interface. (c) Give the command that fixes it.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] network 命令匹配接口后做三件事：从这个接口**发**更新、**收**更新、**通告**这个接口的网段  
> ☐ \[2 分] C 没有 network 192.168.12.0 → 连 B 的接口不发、不收 RIP  
> ☐ \[2 分] A、B 没有 192.168.4.0/24 和 172.16.0.0/16；C 只有三条直连，没有 A、B 那边的网络  
> ☐ \[1 分] A 仍然有 192.168.12.0（B 直连并通告）  
> ☐ \[1 分] 修复：RouterC(config-router)# network 192.168.12.0
>
> **English**
>
> (a) Routers A and B will have no routes to 192.168.4.0/24 and 172.16.0.0/16, and Router C will have only its three connected networks (no 192.168.25.0, 172.20.0.0, 192.168.13.0 or 172.18.0.0). A still learns 192.168.12.0/24 from B.  
> (b) When a RIP network command matches an interface, RIP sends updates out that interface, listens for updates on it and advertises its subnet. C has no `network 192.168.12.0`, so its serial interface toward B neither sends nor receives RIP updates. C's two LANs are therefore never advertised to B (and so not to A), and C never hears B's updates.  
> (c) `RouterC(config)# router rip` then `RouterC(config-router)# network 192.168.12.0`.
>
> **中文解析**
>
> 关键句是 Lec 2 Slide 8 的「三件事」。漏掉的正好是 C 唯一通往外面的接口，所以 C 变成一座孤岛：它的网络出不去，别人的网络进不来。B 直连 192.168.12.0，所以这条 A 还是知道的——这是选择题 Q5 选项 A 的陷阱。

**\[Short Question · 6 marks · 命令 + 30 words] SA2 🔴. R1 (LAN 192.168.1.0/24) and R2 (LAN 192.168.3.0/24) are joined by a serial link 192.168.2.0/24 (R1 = .1, R2 = .2). No routing protocol is used. (a) Write the static routes needed on both routers using next-hop addresses. (b) Replace R1's static route with a default route. (c) Why must both directions be configured?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] R1(config)# ip route 192.168.3.0 255.255.255.0 192.168.2.2  
> ☐ \[2 分] R2(config)# ip route 192.168.1.0 255.255.255.0 192.168.2.1  
> ☐ \[1 分] R1(config)# ip route 0.0.0.0 0.0.0.0 192.168.2.2  
> ☐ \[1 分] 只配一边：包去得了，回包找不到路被丢弃
>
> **English**
>
> (a) `R1(config)# ip route 192.168.3.0 255.255.255.0 192.168.2.2` and `R2(config)# ip route 192.168.1.0 255.255.255.0 192.168.2.1`.  
> (b) `R1(config)# no ip route 192.168.3.0 255.255.255.0 192.168.2.2` then `R1(config)# ip route 0.0.0.0 0.0.0.0 192.168.2.2`.  
> (c) Each router knows only its connected networks. If only R1 has a route, a packet from PC1 reaches PC3, but R2 has no route back to 192.168.1.0, so the reply is discarded.
>
> **中文解析**
>
> Lec 1 Slide 36：不用路由协议时，静态路由或默认路由要在**两个方向**都配。默认路由在路由表里是 `S* 0.0.0.0/0 [1/0]`。

**\[Short Question · 6 marks · 表格或 80–120 words] SA3 🔴. Compare RIP and EIGRP on five points (type, metric, updates, tables, convergence) and give the default AD of each. Why is EIGRP called a balanced hybrid?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[1 分] 类型：RIP 距离矢量；EIGRP advanced distance vector / balanced hybrid，Cisco 私有  
> ☐ \[1 分] Metric：RIP hop count（最多 15）；EIGRP bandwidth + delay  
> ☐ \[1 分] 更新：RIP 每 30 秒整张表；EIGRP 拓扑变化时只发变化部分  
> ☐ \[1 分] 表：RIP 只有路由表；EIGRP neighbor / topology / routing 三张  
> ☐ \[1 分] 收敛：RIP 慢；EIGRP 快（topology table 里有 FS，直接升级）。AD：RIP 120、EIGRP 90  
> ☐ \[1 分] Hybrid：距离矢量 + 链路状态的 Hello 邻居发现和部分更新
>
> **English**
>
> |             | RIP                                  | EIGRP                                                         |
> | ----------- | ------------------------------------ | ------------------------------------------------------------- |
> | Type        | Distance vector, open standard       | Advanced distance vector (balanced hybrid), Cisco proprietary |
> | Metric      | Hop count, maximum 15                | Bandwidth and delay by default                                |
> | Updates     | Whole routing table every 30 seconds | Partial, triggered updates only when the topology changes     |
> | Tables      | Routing table only                   | Neighbor, topology and routing tables                         |
> | Convergence | Slow; no backup route                | Fast; a feasible successor is promoted immediately            |
> | Default AD  | 120                                  | 90                                                            |
>
> EIGRP is basically a distance-vector protocol, but it borrows link-state features: it discovers neighbours with Hello packets and sends only partial updates when something changes. That combination is why it is called a balanced hybrid.
>
> **中文解析**
>
> Lec 2 Slide 4 + Lec 3 Slides 3–4。期末不考 OSPF，所以比较题最可能是 RIP vs EIGRP。表格最省字也最清楚。

**\[Short Question · 5 marks · 60–90 words] SA4 🟡. A router learns 10.5.0.0/16 from RIP (2 hops), from EIGRP (metric 2172416) and from a static route configured as ip route 10.5.0.0 255.255.0.0 192.168.9.2 130. Which route goes into the routing table and why? What happens if the EIGRP neighbour goes down?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[1 分] 不同协议的 metric 不能直接比，用 AD 比，小的赢  
> ☐ \[1 分] AD：EIGRP 90、RIP 120、这条静态 130（命令最后的 130 就是 AD）  
> ☐ \[1 分] 进表的是 EIGRP（D … \[90/2172416]）  
> ☐ \[1 分] EIGRP 断了 → RIP（120）接上  
> ☐ \[1 分] 静态 AD 130 是浮动静态路由（AD 可以改），RIP 也没了才用
>
> **English**
>
> Because each protocol uses a different metric, the router compares administrative distance instead, and the lowest wins. EIGRP has AD 90, RIP 120, and this static route was given AD 130, so the EIGRP route is installed. If the EIGRP neighbour fails, the RIP route (AD 120) is installed next. The static route with AD 130 is a floating static route: it is used only if both dynamic routes disappear.
>
> **中文解析**
>
> AD 默认值：直连 0、静态 1、EIGRP 90、RIP 120。老师说「AD can be changed」：静态路由命令最后加一个数，就把它的 AD 调大，变成「备份路」。前提是三条的前缀一样（都是 /16）；前缀更长的永远优先。

![SA5 可参考的板书：A 经 B / D / E 到 X.0](images/l3_board_dual.png)

*SA5 可参考的板书：A 经 B / D / E 到 X.0（Lec 3 板书 p.2）*

**\[Short Question · 8 marks · 表格 + 60 words] SA5 🔴. Router A has three EIGRP paths to network X: via B (link cost 1, B reports 2), via D (link cost 2, D reports 2), via E (link cost 2, E reports 4). (a) Find the FD and the successor. (b) Which neighbours are feasible successors? Show the condition. (c) What happens if the link to B fails? (d) Where is each route stored?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] 总距离：B 3、D 4、E 6 → FD = 3，successor = B  
> ☐ \[2 分] FS 条件 RD < FD：D 的 RD 2 < 3 ✓；E 的 RD 4 ≥ 3 ✗  
> ☐ \[2 分] B 断了 → D 立刻升级为 successor，不需要重新计算（路由保持 passive）  
> ☐ \[1 分] successor 在路由表（拓扑表里也有一份）；FS 只在 topology table  
> ☐ \[1 分] FS 条件保证无环：邻居的距离比我的最佳距离还小，它的路不可能经过我
>
> **English**
>
> | Via | Link | RD | Total |
> | --- | ---- | -- | ----- |
> | B   | 1    | 2  | **3** |
> | D   | 2    | 2  | 4     |
> | E   | 2    | 4  | 6     |
>
> (a) FD = 3, so B is the successor. (b) A feasible successor must have a reported distance lower than the current FD. D's RD is 2 < 3, so D is a feasible successor; E's RD is 4, not lower than 3, so E is not. (c) If the link to B fails, DUAL immediately promotes D to successor without recomputation, so the route stays passive. (d) The successor is placed in the routing table (and kept in the topology table); feasible successors are kept only in the topology table.
>
> **中文解析**
>
> 这是第 3 周板书 p.2 原题。最常错的是拿**总距离**和 FD 比；规则比的是邻居报的 **RD**。

**\[Short Question · 6 marks · 80–120 words] SA6 🟡. Name the three tables EIGRP maintains, say what each contains and how it is built, and give the show command for each. Which transport protocol carries EIGRP updates reliably?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] Neighbor table：邻居地址、接口、hold time，靠 Hello 建立（show ip eigrp neighbors）  
> ☐ \[2 分] Topology table：所有邻居报来的所有路径，FD / RD，successor 和 FS（show ip eigrp topology）  
> ☐ \[1 分] Routing table：最好的路（successor），D 开头（show ip route）  
> ☐ \[1 分] RTP (Reliable Transport Protocol)，不用 TCP / UDP
>
> **English**
>
> EIGRP keeps three tables for each routed protocol. The **neighbor table** lists adjacent routers discovered through Hello packets, with each neighbour's address, interface and hold time (`show ip eigrp neighbors`). The **topology table** holds every route learned from every neighbour to each destination, with the feasible and reported distances, and marks the successors and feasible successors (`show ip eigrp topology`). The **routing table** holds only the best routes, the successors, which are used to forward packets; EIGRP routes appear with code D (`show ip route`). EIGRP sends its updates with its own Reliable Transport Protocol (RTP), not TCP or UDP.
>
> **中文解析**
>
> Lec 3 Slides 5–11 + Review Q2、Q4。Hold time 一般是 Hello 的 3 倍。

**\[Short Question · 8 marks · 每小题 1–2 行] SA6b 🔴. R1 shows: P 10.9.0.0/16, 1 successors, FD is 2172416 / via 10.0.0.2 (2172416/28160), Serial0/0 / via 10.0.1.2 (2684416/2172160), Serial0/1 / via 10.0.2.2 (2300416/2174976), Ethernet0. (a) What do P and the two numbers in brackets mean? (b) Which neighbour is the successor and which, if any, are feasible successors? Show the condition. (c) Which entries appear in show ip route, and with what AD? (d) The link to 10.0.0.2 fails: what does DUAL do?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[1 分] P = Passive，稳定可用（A = Active，DUAL 正在重算）  
> ☐ \[1 分] 括号 (经过这个邻居的总距离 / 邻居报的 RD)；successor 那行第一个数 = FD  
> ☐ \[1 分] Successor = 10.0.0.2（总距离 2172416 = FD）  
> ☐ \[2 分] 10.0.1.2：RD 2172160 < FD 2172416 → FS；10.0.2.2：RD 2174976 ≥ FD → 不是 FS（虽然它的总距离比 10.0.1.2 小）  
> ☐ \[1 分] 路由表只有 successor：D 10.9.0.0/16 \[90/2172416] via 10.0.0.2  
> ☐ \[2 分] 10.0.0.2 断了 → FS 10.0.1.2 立刻升为 successor，新 FD 2684416，路由保持 Passive，不发 Query
>
> **English**
>
> (a) P means the route is passive, stable and usable. In each bracket the first number is the total distance through that neighbour and the second is the distance that neighbour reports (RD); on the successor's line the first number is the FD.  
> (b) The successor is 10.0.0.2, whose total distance 2172416 equals the FD. 10.0.1.2 is a feasible successor because its RD 2172160 is lower than the FD 2172416. 10.0.2.2 is not, because its RD 2174976 is higher than the FD, even though its total distance is smaller than 10.0.1.2's.  
> (c) Only the successor is installed: D 10.9.0.0/16 \[90/2172416] via 10.0.0.2, Serial0/0, with AD 90.  
> (d) DUAL promotes the feasible successor 10.0.1.2 immediately; the new FD is 2684416, the route stays passive and no queries are sent.
>
> **中文解析**
>
> 数字是我设的，格式照 Lec 3 Slide 12。这道题把老师强调的三句话都考了：括号第一个数、S 在两张表、有 FS 就直接升级。最容易错的是 10.0.2.2：它的总距离更小，但 FS 只看 RD。

---

## 2. ACL（Lec 4）

![SA7 用图：Limerick（Fa0/1 172.20.123.0/24，Fa0/0 172.19.123.0/24，S0/0）— Shannon（S0/0，S0/1 → Internet，Fa0/0 192.0.2.0/24）](images/q24.jpg)

*SA7 用图：Limerick（Fa0/1 172.20.123.0/24，Fa0/0 172.19.123.0/24，S0/0）— Shannon（S0/0，S0/1 → Internet，Fa0/0 192.0.2.0/24）（Final Review Q24）*

**\[Short Question · 10 marks · 命令 + 80 words] SA7 🔴. Hosts on 172.19.123.0/24 must not reach the Shannon LAN 192.0.2.0/24 but must still reach the Internet and everything else. (a) Write a standard ACL and give the router, interface and direction to apply it, with the commands. (b) Write an extended ACL for the same goal and say where to apply it. (c) Explain why the two are placed differently.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] Standard：access-list 56 deny 172.19.123.0 0.0.0.255 + access-list 56 permit any  
> ☐ \[2 分] 挂 Shannon Fa0/0 out：interface fa0/0 → ip access-group 56 out  
> ☐ \[2 分] Extended：access-list 156 deny ip 172.19.123.0 0.0.0.255 192.0.2.0 0.0.0.255 + permit ip any any  
> ☐ \[2 分] 挂 Limerick Fa0/0 in  
> ☐ \[2 分] 原因：standard 只看源，放源附近会挡住它去所有地方（包括 Internet）；extended 看源和目的，放源附近不误伤、早丢省带宽
>
> **English**
>
> (a) Standard ACL:
>
> ```
> Shannon(config)# access-list 56 deny 172.19.123.0 0.0.0.255
> Shannon(config)# access-list 56 permit any
> Shannon(config)# interface fa0/0
> Shannon(config-if)# ip access-group 56 out
> ```
>
> Applied outbound on Shannon Fa0/0, the interface closest to the destination LAN. Traffic from 172.19.123.0 to the Internet leaves through S0/1, so it is not affected.
>
> (b) Extended ACL:
>
> ```
> Limerick(config)# access-list 156 deny ip 172.19.123.0 0.0.0.255 192.0.2.0 0.0.0.255
> Limerick(config)# access-list 156 permit ip any any
> Limerick(config)# interface fa0/0
> Limerick(config-if)# ip access-group 156 in
> ```
>
> Applied inbound on Limerick Fa0/0, the interface closest to the source.
>
> (c) A standard ACL can check only the source address. Placed near the source it would block 172.19.123.0 from every destination, including the Internet, so it is placed as close as possible to the destination. An extended ACL checks both source and destination, so it can be placed as close as possible to the source; denied packets are dropped immediately and do not waste bandwidth on the serial link.
>
> **中文解析**
>
> 用 [ACL 复习 §7.2](../final-3-acl/#72--哪台路由器哪个接口哪个方向四步做题法) 的四步：类型 → 路由器 → 接口 → 方向。最后一个 `permit` 千万别忘，否则 implicit deny 把所有流量都挡了。

![SA8 用图：Sales（S0/0 → ISP，Fa0/1 192.0.2.0/24，Fa0/0）— Payroll（Fa0/0，Fa0/1 172.29.7.0/24）](images/q22.jpg)

*SA8 用图：Sales（S0/0 → ISP，Fa0/1 192.0.2.0/24，Fa0/0）— Payroll（Fa0/0，Fa0/1 172.29.7.0/24）（Final Review Q22）*

**\[Short Question · 6 marks · 60–100 words] SA8 🔴. access-list 26 deny host 192.0.2.63 / access-list 26 permit any must stop host 192.0.2.63 reaching the Payroll LAN only. (a) What is the best interface and direction, and why? (b) An administrator applies it on Sales Fa0/1 in instead. What goes wrong? (c) Another applies it on Sales Fa0/0 in. What goes wrong?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] 最佳：Payroll Fa0/1 out（standard 放离目的地最近）  
> ☐ \[2 分] Sales Fa0/1 in：离源最近 → .63 连 Internet 也去不了（误伤）  
> ☐ \[2 分] Sales Fa0/0 in：方向反了，只检查从 Payroll 进 Sales 的包，.63 发出去的包照样通过
>
> **English**
>
> (a) Payroll Fa0/1 outbound, the interface closest to the destination LAN, because a standard ACL matches only the source address. (b) On Sales Fa0/1 inbound, every packet from 192.0.2.63 is checked as soon as it enters Sales, so the host is blocked from all destinations, including the Internet. (c) Sales Fa0/0 inbound checks only packets arriving from Payroll; packets from 192.0.2.63 leave Sales through Fa0/0 outbound, so they are never checked and still reach Payroll.
>
> **中文解析**
>
> Review Q22 的选项里没有 Payroll Fa0/1，所以那道题选 Sales Fa0/0 **out**；简答题要能说出课本的最佳位置，再解释其他位置的问题。

**\[Short Question · 6 marks · 改写的 ACL + 50 words] SA9 🟡. The goal is: deny host 172.16.1.5, permit the rest of 172.16.1.0/24, deny everything else. An administrator writes: access-list 20 permit 172.16.1.0 0.0.0.255 / access-list 20 deny 172.16.1.5. Explain the two rules that make this wrong, and rewrite it.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] First match：172.16.1.5 先匹配第一行 permit，第二行永远不执行  
> ☐ \[1 分] 规则：具体的（主机）放前面，一般的（网段）放后面  
> ☐ \[1 分] Implicit deny：其他所有源本来就会被丢，不用写 deny any  
> ☐ \[2 分] 改写：access-list 20 deny host 172.16.1.5 / access-list 20 permit 172.16.1.0 0.0.0.255
>
> **English**
>
> ACL statements are processed from the top and the first match decides. Packets from 172.16.1.5 match the first line (the whole subnet) and are permitted, so the deny line is never reached. Specific entries must come before general ones. Everything outside 172.16.1.0/24 is already dropped by the implicit deny any at the end. Correct version:
>
> ```
> access-list 20 deny host 172.16.1.5
> access-list 20 permit 172.16.1.0 0.0.0.255
> ```
>
> Because this is a numbered ACL, it must first be removed with `no access-list 20` and re-entered.
>
> **中文解析**
>
> 板书 p.3 的同一个知识点。编号 ACL 不能改某一行，只能整个删掉重建（Slide 57）。

**\[Short Question · 6 marks · 每小题一行] SA10 🟡. Write the address and wildcard mask that match: (a) host 10.1.1.1; (b) network 172.16.32.0/20; (c) the serial link 10.1.0.0/30; (d) every address; (e) addresses 192.168.1.64 to 192.168.1.127. (f) What does 172.19.123.0 0.0.0.0 match?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[1 分] (a) 10.1.1.1 0.0.0.0 = host 10.1.1.1  
> ☐ \[1 分] (b) 172.16.32.0 0.0.15.255  
> ☐ \[1 分] (c) 10.1.0.0 0.0.0.3  
> ☐ \[1 分] (d) 0.0.0.0 255.255.255.255 = any  
> ☐ \[1 分] (e) 192.168.1.64 0.0.0.63（/26）  
> ☐ \[1 分] (f) 只有 172.19.123.0 这一个地址
>
> **English**
>
> Wildcard = 255.255.255.255 − subnet mask; 0 bits must match, 1 bits are ignored.  
> (a) `10.1.1.1 0.0.0.0` or `host 10.1.1.1`. (b) /20 = 255.255.240.0 → `172.16.32.0 0.0.15.255`. (c) /30 = 255.255.255.252 → `10.1.0.0 0.0.0.3`. (d) `0.0.0.0 255.255.255.255` or `any`. (e) 64 addresses starting at .64 = a /26 → `192.168.1.64 0.0.0.63`. (f) Only the single address 172.19.123.0, so it blocks no real host.
>
> **中文解析**
>
> (e) 先数个数：127 − 64 + 1 = 64 = 2^6，通配符最后一段 = 63；起点 64 是 64 的倍数，所以正好对齐。不对齐的范围要拆成几条。

---

## 3. VLAN（Lec 5）

**\[Short Question · 8 marks · 表格 + 60 words] SA11 🔴. One switch: PC1 (E0) and PC2 (E1) are in VLAN 1 (192.168.1.0/24); PC3 (E2) and PC4 (E3) are in VLAN 2 (192.168.2.0/24). Router R connects to E4 (VLAN 1, MAC-5) and E5 (VLAN 2, MAC-6). (a) Draw the switching tables after learning. (b) Who receives PC1's ARP broadcast? (c) Give the MAC (S, D) and IP (S, D) on each segment when PC1 sends to PC3.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] 两张表：VLAN 1 = MAC-1 E0、MAC-2 E1、MAC-5 E4；VLAN 2 = MAC-3 E2、MAC-4 E3、MAC-6 E5  
> ☐ \[2 分] 广播只在 VLAN 1：PC2 和 R（E4）收到，PC3、PC4 收不到  
> ☐ \[2 分] PC1 → R：MAC (MAC-1, MAC-5)，IP (PC1, PC3)  
> ☐ \[2 分] R → PC3：MAC (MAC-6, MAC-3)，IP (PC1, PC3)；IP 不变、MAC 每段换
>
> **English**
>
> (a)
>
> | VLAN 1 MAC | Port |   | VLAN 2 MAC | Port |
> | ---------- | ---- | - | ---------- | ---- |
> | MAC-1      | E0   |   | MAC-3      | E2   |
> | MAC-2      | E1   |   | MAC-4      | E3   |
> | MAC-5      | E4   |   | MAC-6      | E5   |
>
> (b) A VLAN is one broadcast domain, so the broadcast is flooded only to VLAN 1 ports: PC2 and the router interface on E4. PC3 and PC4 do not receive it.  
> (c) PC3 is on a different network, so PC1 sends the frame to its default gateway (R on E4).
>
> | Segment | MAC (S, D)    | IP (S, D) |
> | ------- | ------------- | --------- |
> | PC1 → R | MAC-1 → MAC-5 | PC1 → PC3 |
> | R → PC3 | MAC-6 → MAC-3 | PC1 → PC3 |
>
> **中文解析**
>
> 第 5 周板书 p.1。交换机每个 VLAN 一张表（Slide 6）；不同 VLAN 一定要经过路由器（Slide 5、7）。

![SA12 用图：两台交换机，各有 VLAN1–3，中间一根 Trunk](images/q27.jpg)

*SA12 用图：两台交换机，各有 VLAN1–3，中间一根 Trunk（Final Review Q27）*

**\[Short Question · 6 marks · 80–120 words] SA12 🔴. (a) Without trunking, how many links are needed between the two switches, and why? (b) Explain how a trunk carries all three VLANs on one link, including where the tag is added and removed. (c) Compare ISL and 802.1Q. (d) If each switch also has two 12-port hubs attached, how many bridging tables does each switch keep?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[1 分] 3 根：access 口只属于一个 VLAN  
> ☐ \[2 分] 发往 trunk 时加 VLAN 标签；接收交换机读标签送到对应 VLAN；离开 backbone 时最后一台交换机去掉标签  
> ☐ \[2 分] ISL：Cisco 私有（封装整帧）；802.1Q：IEEE 标准（插入 4 字节标签）  
> ☐ \[1 分] 每台 3 张（一个 VLAN 一张），hub 不影响
>
> **English**
>
> (a) Three links. Without trunking each inter-switch link is an access link that belongs to only one VLAN, so each VLAN needs its own link. (b) A trunk is a single link that does not belong to one VLAN. When a switch forwards a frame onto the trunk, it adds a tag identifying the frame's VLAN; the receiving switch reads the tag and forwards the frame only to ports in that VLAN; the last switch removes the tag before the frame leaves the backbone, so hosts receive normal frames. (c) ISL is Cisco proprietary and encapsulates the whole frame; IEEE 802.1Q is the open standard and inserts a 4-byte tag into the frame. (d) Three per switch, one switching (bridging) table per VLAN; hubs have no tables and do not change this.
>
> **中文解析**
>
> Review Q25、Q27 合在一起。bridging table = MAC 表。

---

## 4. NAT 和 PAT（Lec 6）

**\[Short Question · 8 marks · 表格 + 40 words] SA13 🔴. Inside hosts PC1 192.168.1.2 and PC2 192.168.1.3 both use source port 49152 to reach web server 200.3.4.6 port 80. The NAT router has one public address 200.1.1.1 and uses PAT. (a) Fill the NAT table. (b) Give IP:port (S, D) for PC2's request inside, outside, and for the reply outside and inside. (c) Label each address with its NAT term.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] NAT 表：192.168.1.2:49152 ↔ 200.1.1.1:49152；192.168.1.3:49152 ↔ 200.1.1.1:49153（端口被占，换第一个可用的）  
> ☐ \[2 分] PC2 请求：内部 (192.168.1.3:49152 → 200.3.4.6:80)；外部 (200.1.1.1:49153 → 200.3.4.6:80)  
> ☐ \[2 分] 回包：外部 (200.3.4.6:80 → 200.1.1.1:49153)；内部 (200.3.4.6:80 → 192.168.1.3:49152)  
> ☐ \[2 分] 192.168.1.x = inside local；200.1.1.1 = inside global；200.3.4.6 = outside global（= outside local）
>
> **English**
>
> (a)
>
> | Inside local      | Inside global   |
> | ----------------- | --------------- |
> | 192.168.1.2:49152 | 200.1.1.1:49152 |
> | 192.168.1.3:49152 | 200.1.1.1:49153 |
>
> PAT keeps the original source port when it can; 49152 is already used by PC1, so PC2 gets the first free port.  
> (b)
>
> | Leg                       | Source              | Destination           |
> | ------------------------- | ------------------- | --------------------- |
> | PC2 → router (inside)     | 192.168.1.3:49152   | 200.3.4.6:80          |
> | router → server (outside) | **200.1.1.1:49153** | 200.3.4.6:80          |
> | server → router (outside) | 200.3.4.6:80        | **200.1.1.1:49153**   |
> | router → PC2 (inside)     | 200.3.4.6:80        | **192.168.1.3:49152** |
>
> (c) 192.168.1.2 / .3 are inside local addresses, 200.1.1.1 is the inside global address, and 200.3.4.6 is the outside global address (also its outside local address, since the outside is not translated).
>
> **中文解析**
>
> 出去改**源**，回来改**目的**；外面的服务器只看见 200.1.1.1。回包到了路由器，靠目的端口 49152 / 49153 分辨交给 PC1 还是 PC2，这就是 PAT 能「一个公网地址顶几千台」的原因。

**\[Short Question · 8 marks · 表格 + 80 words] SA14 🔴. (a) Compare static NAT and PAT (dynamic NAT is optional: the final guide does not list it). (b) A company was given 207.48.12.8/29 and has 300 employees plus one web server that customers must reach at a fixed address. Recommend a design and justify it with numbers.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] Static 一对一固定、不省地址、适合要被外部访问的服务器  
> ☐ \[1 分] （🟡）Dynamic：地址池，临时一对一，池子用完就丢包，超时释放  
> ☐ \[1 分] PAT：多对一，用源端口区分，最省  
> ☐ \[1 分] /29 = 8 个地址，6 个可用  
> ☐ \[2 分] 内部用 RFC 1918；web server 用 static NAT 占一个公网地址；员工 PAT 共用另一个（或剩下的）  
> ☐ \[1 分] VLSM / 子网划分不能增加地址数
>
> **English**
>
> (a)
>
> |                        | Static NAT                                  | Dynamic NAT                                      | PAT (overload)                                |
> | ---------------------- | ------------------------------------------- | ------------------------------------------------ | --------------------------------------------- |
> | Mapping                | Fixed one-to-one                            | One-to-one from a pool, temporary                | Many-to-one, distinguished by source port     |
> | Saves addresses        | No                                          | Somewhat                                         | Most                                          |
> | When addresses run out | Never (one each)                            | New packets are dropped until an entry times out | Uses another port, then the next pool address |
> | Use                    | Servers that must be reachable from outside | General outbound access                          | General outbound access, most common          |
>
> (b) A /29 contains 8 addresses, 6 of them usable, far too few for 300 users, and subnetting or VLSM cannot create more. Address the inside network with RFC 1918 private addresses (for example 10.0.0.0/8). Map the web server to one public address with static NAT so customers can always reach it, and let the 300 employees share another public address (or the remaining ones as a pool) with PAT; one address has tens of thousands of ports, enough for 300 simultaneous users.
>
> **中文解析**
>
> Review Q29 的延伸版。Static NAT 给服务器是 Slide 19 原话：hosts which must have a consistent address that is accessible from the Internet。

**\[Short Question · 5 marks · 60–100 words] SA15 🟡. Give three benefits of NAT (the final guide lists NAT Benefits). Optional: two disadvantages, and why a NAT router alone is not a complete security control.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[1 分] 好处：换 ISP 不用重新编址  
> ☐ \[1 分] 好处：节省公网地址（端口复用）  
> ☐ \[1 分] 好处：隐藏内部地址和拓扑  
> ☐ \[1 分] 问题：增加延迟、CPU 要看每个包；失去端到端可追踪性  
> ☐ \[1 分] 不是完整安全控制：不按内容 / 规则过滤，static NAT 还把服务器直接暴露；要配合 ACL / 防火墙
>
> **English**
>
> NAT means hosts need not be readdressed when changing ISP, conserves public addresses through port multiplexing, and protects the network because private addresses and the internal topology are not advertised. Its disadvantages are added delay from translation, CPU load because every packet must be examined, and the loss of end-to-end IP traceability. NAT only hides addresses; it does not inspect or filter traffic by rules, and a static mapping exposes the inside server directly, so it must be combined with ACLs or a firewall.
>
> **中文解析**
>
> Lec 6 Slide 25 是重点（guide 列了 NAT Benefits）；Slide 26 的问题和最后一问 guide 没列，是延伸。

---

## 5. 简答题答题模板

> **💡 「这个 ACL 放哪里」**
>
> > This is a **standard / extended** ACL (number **N** is in 1–99 / 100–199). A standard ACL checks only the source address, so it should be placed **as close as possible to the destination**: on **Router X, interface Y, outbound**. (An extended ACL checks source, destination and port, so it should be placed **as close as possible to the source**: **Router X, interface Y, inbound**.) The last statement `permit any` / `permit ip any any` is needed because of the **implicit deny any**.

> **💡 「漏写 / 改了某条命令会怎样」**
>
> > 1. State what the command normally does (e.g. the RIP network command makes the router **send, receive and advertise** on matching interfaces).
> > 2. Identify which interface / network is affected.
> > 3. State the result for **each** router (which routes are missing).
> > 4. Give the fix command with its prompt.

> **💡 「填表 / 写每一段的地址」**
>
> > Draw the table first (MAC table per VLAN / NAT table / topology table), then one row per segment with **MAC (S, D)**, **IP (S, D)** and, for PAT, **port (S, D)**. Say what changes on each hop: **IP stays the same, MAC changes each hop; NAT changes the source going out and the destination coming back.**

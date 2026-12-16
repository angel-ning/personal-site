---
title:
  en: "Final Mock Paper B (ISOM 5190)"
  zh: "期末模拟卷 B（ISOM 5190）"
summary:
  en: "A second full mock final, with no overlap with Paper A: 24 multiple-choice questions (five choose-two / choose-three) and seven diagram questions. ACLs and wildcard masks still carry the most weight, followed by VLANs, NAT / PAT, EIGRP, RIP and static routes. Diagram questions: predict what a missing RIP network command breaks on a three-router chain, write static and default routes for every router and explain a failed reply, write an extended ACL for a school network and trace packets through it, find and fix four errors in a broken standard ACL, fill the switching tables and per-hop MAC / IP on a one-switch VLAN network, design NAT for a /29 with servers and 250 staff, and read a show ip eigrp topology output with an RD-equals-FD trap. Every answer starts hidden."
  zh: "第二套完整模拟卷，和 A 卷不重复：24 道选择题（5 道多选）+ 7 道看图题。分量最重的仍是 ACL 和通配符，其次是 VLAN、NAT / PAT、EIGRP、RIP 和静态路由。看图题：三台路由器 RIP 漏写 network 的后果、给每台路由器写静态 / 默认路由并解释回包为什么丢、给学校网络写 extended ACL 并逐包判断、找出并改正一个坏 ACL 的四处错误、单交换机两个 VLAN 的交换表和每段 MAC / IP、/29 公网块 + 服务器 + 250 员工的 NAT 设计、读 show ip eigrp topology（RD 等于 FD 的陷阱）。所有答案一开始都是隐藏的。"
week: 0
date: 2026-12-16
tags: [FinalReview, MockExam, ACL, Wildcard, VLAN, NAT, PAT, EIGRP, RIP, StaticRoute]
---
# 期末模拟卷 B · ISOM 5190

**配套**：[模拟卷 A](../final-7-mock-a/) · [期末完全讲解](../final-0b-guide-path/) · [29 道 Review 选择题](../final-1-mcq/) · [简答与画图练习](../final-6-sa/)

> **怎么用**：建议先做 [A 卷](../final-7-mock-a/)。同样**先做完一整部分再看答案**：选择题点选后显示答案，多选题勾够数量再提交；看图题写完再点开得分点和参考答案。

> **📌 B 卷和 A 卷的分工**
>
> - 分量和 A 卷一样：ACL + 通配符约 40%，VLAN、NAT / PAT、EIGRP 各约 15%，再加 RIP 和静态路由。
> - **A 卷没出、B 卷出的题型**：RIP 漏写 network 的拓扑题（Review Q5 的变形）、三台路由器写双向静态 / 默认路由、ACL 改错、单交换机填交换表、/29 公网块的 NAT 设计（Q29 的变形）、读 `show ip eigrp topology` 输出。
> - 选择题考的知识点也和 A 卷错开。时间建议：Part A 约 35 分钟，Part B 约 85 分钟。

## Part A · Multiple Choice（24 题）

### 静态路由、RIP、AD

**B-A1. show ip route contains the line S\* 0.0.0.0/0 \[1/0] via 10.0.0.1. What is it?**

- A. A static default route, the gateway of last resort
- B. A default route learned through RIP
- C. A route to the single network 0.0.0.0
- D. An EIGRP summary route

> **答案：A**
>
> **A**。`S` = static，`*` = candidate default；0.0.0.0/0 匹配所有目的；`[1/0]` 是 \[AD / metric]，静态 AD = 1。表头会显示 `Gateway of last resort is 10.0.0.1`。
>
> - B：RIP 学来的是 `R`，AD 120。
> - D：EIGRP 的路由是 `D`。

**B-A2. The static route ip route 192.168.5.0 255.255.255.0 s0/1 uses an exit interface instead of a next-hop address. Where is this form most suitable?**

- A. On a point-to-point serial link
- B. On an Ethernet LAN with several routers
- C. Only for default routes
- D. Only when RIP is also running

> **答案：A**
>
> **A**。点对点串口对面只有一台路由器，「从 S0/1 出去」一定送到它（Lec 1 Slide 11）。以太网口后面可能有好几台设备，只写接口不知道交给谁，要写下一跳。

**B-A3. No routing protocol is used. R1 has a static route to R2's LAN, but R2 has no route back to R1's LAN. A PC on R1's LAN pings a PC on R2's LAN. What happens?**

- A. The ping succeeds
- B. The request reaches the PC on R2's LAN, but R2 drops the reply
- C. R1 drops the request
- D. R2 automatically learns a return route

> **答案：B**
>
> **B**。去程 R1 有路，请求送到了；回包要回 R1 的 LAN，R2 查不到（也没有默认路由）→ 丢弃。所以静态路由**两个方向都要配**（Lec 1 Slide 36，SA2）。

**B-A4. At which prompt is the RIP network command entered?**

- A. Router#
- B. Router(config)#
- C. Router(config-router)#
- D. Router(config-if)#

> **答案：C**
>
> **C**。`Router(config)# router rip` 进入 RIP 配置模式，提示符变成 `(config-router)#`，再写 `network`（复习课 11:27）。

**B-A5. Which TWO statements about R 10.4.0.0/16 \[120/2] via 192.168.1.2, 00:00:12, Serial0/1 are true? (Choose two.)**

- A. 120 is the administrative distance.
- B. 2 is the hop count to 10.4.0.0.
- C. 192.168.1.2 is an address on this router.
- D. The route was learned through EIGRP.
- E. 00:00:12 means the route will be removed in 12 seconds.

> **答案：A、B**
>
> **A、B**。读法：`R` = RIP · `[120/2]` = \[AD / 跳数] · `via 192.168.1.2` = **下一跳（邻居的地址）** · `00:00:12` = 距上次收到更新 12 秒（RIP 30 秒一次）· `Serial0/1` = 出接口。
>
> - C：via 后面是邻居，不是自己的接口。
> - D：EIGRP 是 `D`、AD 90。
> - E：是「已经过了多久」，不是倒计时。

**B-A6. A router learns the same /24 from RIP, internal EIGRP, OSPF and IGRP. Which source does it trust most by default?**

- A. RIP
- B. Internal EIGRP
- C. OSPF
- D. IGRP

> **答案：B**
>
> **B**。默认 AD：internal EIGRP **90** < IGRP 100 < OSPF 110 < RIP 120，越小越可信（Lec 2 Slide 14）。

### EIGRP

**B-A7. An EIGRP router stops receiving Hello packets from a neighbor. When does it declare the neighbor down?**

- A. Immediately after one missed Hello
- B. When the neighbor's hold time expires
- C. After 30 seconds, as RIP does
- D. Never; it waits for the neighbor to send a goodbye

> **答案：B**
>
> **B**。Neighbor table 记着每个邻居的 **hold time**，倒数到 0 还没收到下一个 Hello → 认为邻居死了，经它的路全部作废（M03 补充讲义的 Hello 10 / Hold 30）。

**B-A8. For a destination the FD is 3000. Neighbor X reports an RD of 3000, and the total distance through X is 3500. What is X?**

- A. The successor
- B. A feasible successor
- C. Not a feasible successor, because its RD is not lower than the FD
- D. A feasible successor, because 3500 is close to 3000

> **答案：C**
>
> **C**。FS 条件是 **RD < FD**，必须严格小于；RD 3000 = FD 3000 → 不合格。为什么：邻居到目的地的距离不比我现在的最短距离近，就不能保证它的路不绕回经过我。

**B-A9. An EIGRP successor fails and there is no feasible successor in the topology table. What does the router do?**

- A. Keeps forwarding through the failed neighbor
- B. Puts the route in the Active state and sends Query packets to its neighbors
- C. Waits for the next periodic update in 30 seconds
- D. Installs a default route automatically

> **答案：B**
>
> **B**。**No S, no FS, then run the DUAL**：路由变 **Active**，向邻居发 Query，收齐回复重新选路，算完回到 Passive（复习课 23:13）。有 FS 的话就直接升级，不用重算。

**B-A10. In show ip eigrp topology, most routes start with the letter P. What does P mean?**

- A. Problem: the route is unreachable
- B. Passive: the route is stable and usable
- C. Primary: the route is the successor
- D. Pending: DUAL is recomputing the route

> **答案：B**
>
> **B**。P = **Passive**，稳定可用；A = Active，DUAL 正在重算。拓扑表里全是 P 是好事（复习课 24:27）。

### ACL 与通配符（最重）

**B-A11. Which TWO commands correctly create a standard ACL that matches only host 10.1.1.9? (Choose two.)**

- A. Router(config)# access-list 9 permit 10.1.1.9
- B. Router(config)# access-list 9 permit host 10.1.1.9
- C. Router(config)# access-list 109 permit 10.1.1.9
- D. Router# access-list 9 permit 10.1.1.9
- E. Router(config)# access-list 9 permit 10.1.1.9 255.255.255.255

> **答案：A、B**
>
> **A、B**。standard 可以省略 `host`，不写通配符时默认 **0.0.0.0** = 只这一台（Slide 28、37，Review Q14）。
>
> - C：109 是 extended 编号，后面必须有协议、源、目的。
> - D：`Router#` 不能建 ACL，要在 `(config)#`。
> - E：通配符 255.255.255.255 = 每一位都不管 = **任何地址**。

**B-A12. An administrator needs to change one line in the middle of numbered ACL 20, which is applied to an interface. What is the correct approach?**

- A. Re-enter just that line; it replaces the old one
- B. Remove the ACL from the interface, delete it with no access-list 20, and re-enter the whole list
- C. Add the new line at the end; the router sorts the lines
- D. Use the remark keyword to disable the old line

> **答案：B**
>
> **B**。编号 ACL **不能只改一行**，只能整张删掉重建（Slide 57）；改之前先用 `no ip access-group 20 …` 从接口拿下来（Slide 56）。
>
> - A、C：新写的行只会加在**最后**，不会替换，也不会排序。
> - D：remark 只是注释，不影响匹配。

**B-A13. Which range of addresses does 172.16.4.0 0.0.3.255 match?**

- A. 172.16.4.0 to 172.16.4.255
- B. 172.16.4.0 to 172.16.7.255
- C. 172.16.0.0 to 172.16.3.255
- D. 172.16.4.0 to 172.16.8.255

> **答案：B**
>
> **B**。第三段通配符 3 = 低 2 位不管 → 4 + 0 … 4 + 3 = **4–7**；第四段 255 = 全不管。

**B-A14. Which TWO source addresses match 172.16.32.0 0.0.15.255? (Choose two.)**

- A. 172.16.33.5
- B. 172.16.47.250
- C. 172.16.48.1
- D. 172.16.31.255
- E. 172.17.32.1

> **答案：A、B**
>
> **A、B**。这就是课件 Slide 26 的 172.16.32.0/20：第三段 **32–47**。
>
> - C：48 是下一块。
> - D：31 是上一块。
> - E：第二段 17 ≠ 16，而第二段通配符是 0，必须一样。

**B-A15. Why do many extended ACLs end with access-list 120 permit ip any any?**

- A. To log every packet
- B. To let all traffic not matched by an earlier line through, instead of being dropped by the implicit deny
- C. To make the ACL apply in both directions
- D. It is required syntax for every extended ACL

> **答案：B**
>
> **B**。末尾隐含 **deny any**；只想挡几种流量、其他照常时，最后要写 permit。extended 是 `permit ip any any`（源、目的各一个 any）；standard 是 `permit any`。

**B-A16. What does access-list 130 permit tcp any host 10.1.1.1 range 20 21 match?**

- A. FTP data and FTP control traffic to host 10.1.1.1
- B. Only FTP control traffic to host 10.1.1.1
- C. Traffic from 10.1.1.1 with source ports 20 and 21
- D. All TCP traffic to 10.1.1.1

> **答案：A**
>
> **A**。`range 20 21` 跟在**目的** host 10.1.1.1 后面 → 目的端口 20 或 21 = FTP data（20）和 FTP control（21）（Slide 43、46）。课件 Slide 52 的例子只写了 `eq 21`。

**B-A17. An ACL reads access-list 15 deny 192.168.1.0 0.0.0.255 / access-list 15 permit host 192.168.1.10 / access-list 15 permit any. What happens to packets from 192.168.1.10?**

- A. They are permitted by the second line
- B. They are denied by the first line
- C. They are permitted by the third line
- D. It depends on the destination

> **答案：B**
>
> **B**。**first match**：192.168.1.10 先命中第一行的 /24 → deny，第二行永远轮不到。要放行这台，permit host 那一行必须写在 deny 前面（复习课 31:05：具体在前、一般在后；M04 补充讲义的 ACL A / B）。

**B-A18. Hosts on LAN A must not reach server S; they keep access to everything else. An extended ACL will be used. Where is the best place for it?**

- A. Close to the source: on the router attached to LAN A, inbound on the LAN A interface
- B. Close to the destination: outbound on the interface facing server S
- C. On every router, in both directions
- D. It does not matter, because extended ACLs are always placed outbound

> **答案：A**
>
> **A**。extended 能看目的地址，不会误伤去别处的流量，所以**放离源近**，早点丢省带宽（Slide 55）。放在目的地附近功能也对，但被挡的包白白走了整条路径。

**B-A19. Which commands apply ACL 101 to packets arriving on Fa0/1?**

- A. Router(config)# access-group 101 in fa0/1
- B. Router(config)# interface fa0/1 / Router(config-if)# ip access-group 101 in
- C. Router(config-if)# ip access-list 101 in
- D. Router(config)# access-list 101 in fa0/1

> **答案：B**
>
> **B**。挂 ACL 只有一条命令 **`ip access-group N in|out`**，而且要先 `interface` 进入接口模式（Slide 13–14，Review Q19）。A、C、D 的命令都不存在。

### VLAN 与 NAT / PAT

**B-A20. Which THREE are benefits of VLANs? (Choose three.)**

- A. A user can move to another desk and keep the same IP address if the port stays in the same VLAN.
- B. Each VLAN is a smaller broadcast domain, so broadcasts are contained.
- C. The number of users in a VLAN can be limited and unused ports can be placed in a separate VLAN.
- D. Hosts in different VLANs can exchange frames without a router.
- E. All switch ports join one large broadcast domain.

> **答案：A、B、C**
>
> **A、B、C**：Lec 5 Slides 8–10 的三条好处：搬家不改地址、控制广播、安全。
>
> - D：不同 VLAN 之间一定要经过路由器。
> - E：正好相反，VLAN 把广播域切小了。

**B-A21. A frame from VLAN 200 crosses a backbone of three switches connected by trunks. Where is its VLAN tag removed?**

- A. By the first switch, before the frame enters the first trunk
- B. By the last switch, before it sends the frame out of the destination access port
- C. By the router
- D. Never; the PC removes it

> **答案：B**
>
> **B**。上 trunk 时加标签，经过中间的 trunk 一直带着，**最后一台交换机**从目标 access 口送出前去掉（Slide 16，复习课 50:23 的 VLAN 200）。

**B-A22. Two switches each have hosts in VLANs 10, 20, 30 and 40. No trunking is used. How many links are needed between the switches so that every VLAN works across both?**

- A. 1
- B. 2
- C. 4
- D. 8

> **答案：C**
>
> **C**。access 口只能带一个 VLAN，不用 trunk 就**一个 VLAN 一根线** → 4 根；用 trunk 只要 1 根（Review Q27）。

**B-A23. Which host most needs static NAT?**

- A. An internal web server that Internet users must reach
- B. An employee PC that only browses the web
- C. A printer used only by internal staff
- D. A laptop that moves between offices

> **答案：A**
>
> **A**。外面的人要**主动连进来**，需要一个固定、事先知道的公网地址 → static NAT（一对一固定，Slide 19）。只上网的员工用 PAT 就够了。

**B-A24. According to the course, which THREE are benefits of NAT? (Choose three.)**

- A. Hosts do not need new addresses when the company changes ISP.
- B. Public addresses are conserved through port-level multiplexing (PAT).
- C. Internal addresses and topology are hidden from outside.
- D. Every packet is processed faster.
- E. End-to-end traceability of each host is preserved.

> **答案：A、B、C**
>
> **A、B、C**：Lec 6 Slide 25 列了四条好处：换 ISP 不用重新编址 · PAT 节省公网地址 · 隐藏内部地址和拓扑 · **失去端到端可追踪性**（课件把它也算作好处：黑客很难追到原始地址）。
>
> - D：每个包都要查翻译表，反而**增加延迟**。
> - E：正好说反，NAT 让端到端追踪变难。

## Part B · 看图与简答（7 题）

### B1 · RIP 漏写 network（🔴 Review Q5 的变形）

![R1 — R2 — R3 串联；下面是三台路由器的 RIP 配置。所有接口都是 up/up](images/mockB_rip.svg)

*R1 — R2 — R3 串联；下面是三台路由器的 RIP 配置。所有接口都是 up/up（模拟卷 B）*

**\[Short Question · 10 marks · 表格 + 80 words] B1 🔴. (a) Which network command is missing, and on which router? (b) List the routes (C and R) in each router's routing table. (c) A host on 10.1.0.0 pings R2's S0/1 address 192.168.20.1. Where is the request dropped, and why, even though R2 itself knows 192.168.20.0? (d) Give the command, with its prompt, that fixes the problem.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] (a) R2 少了 network 192.168.20.0（连 R3 的链路）  
> ☐ \[1 分] (a) 后果：R2 的 S0/1 不发、不收、不通告 RIP  
> ☐ \[1 分] (b) R1：C 10.1.0.0、C 192.168.10.0、R 172.20.0.0  
> ☐ \[1 分] (b) R2：C 192.168.10.0、C 172.20.0.0、C 192.168.20.0、R 10.0.0.0  
> ☐ \[1 分] (b) R3：只有 C 192.168.20.0、C 172.30.0.0、C 200.5.5.0  
> ☐ \[2 分] (c) 在 R1 丢：R1 没有 192.168.20.0；R2 是直连才知道，但没写 network 就不通告  
> ☐ \[2 分] (d) R2(config)# router rip → R2(config-router)# network 192.168.20.0
>
> **English**
>
> (a) R2 has no `network 192.168.20.0`, which is its link to R3. So R2's S0/1 neither sends nor listens for RIP updates and does not advertise 192.168.20.0.
>
> (b)
>
> | Router | Routing table                                                            |
> | ------ | ------------------------------------------------------------------------ |
> | R1     | C 10.1.0.0/16, C 192.168.10.0, R 172.20.0.0 \[120/1] via R2              |
> | R2     | C 192.168.10.0, C 172.20.0.0, C 192.168.20.0, R 10.0.0.0 \[120/1] via R1 |
> | R3     | C 192.168.20.0, C 172.30.0.0, C 200.5.5.0 (nothing learned)              |
>
> R1 and R2 have no route to 172.30.0.0 or 200.5.5.0. R3 has no route to 10.0.0.0, 192.168.10.0 or 172.20.0.0, because R2 never sends it anything.
>
> (c) R1 drops it. R2 knows 192.168.20.0 only as a directly connected network; without a matching network command it does not advertise it, so R1 never learns it and has no default route.
>
> (d) `R2(config)# router rip` then `R2(config-router)# network 192.168.20.0`.
>
> **中文解析**
>
> 和 Review Q5 的区别在 (c)：Q5 里 B 配对了，所以 A 仍知道 192.168.12.0；这里漏写的就是 R2 自己，**直连网段也不会被通告**，所以 R1 连 192.168.20.0 都不知道。C 直连路由跟 RIP 无关，接口 up 就有。

### B2 · 双向静态路由 + 默认路由（🔴 Module 1 唯一考点）

![Branch — HQ — Edge 串联，Edge 再接 ISP；没有运行任何路由协议](images/mockB_chain.svg)

*Branch — HQ — Edge 串联，Edge 再接 ISP；没有运行任何路由协议（模拟卷 B）*

**\[Short Question · 10 marks · 命令 + 60 words] B2 🔴. No routing protocol is running. (a) Write the routes so that all three LANs can reach each other. Use a default route on Branch, and give Edge a default route to the ISP. Use next-hop addresses and show the prompts. (b) Why is a default route enough on Branch but not on Edge? (c) The administrator forgets Edge's route to 192.168.1.0. A PC on 192.168.1.0 pings a PC on 192.168.3.0. Follow the request and the reply. (d) Later HQ also learns 192.168.3.0 through RIP. Which route does HQ use, and why?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[1 分] Branch(config)# ip route 0.0.0.0 0.0.0.0 10.0.12.2  
> ☐ \[2 分] HQ：ip route 192.168.1.0 255.255.255.0 10.0.12.1；ip route 192.168.3.0 255.255.255.0 10.0.23.2  
> ☐ \[2 分] Edge：ip route 192.168.1.0 … 10.0.23.1；ip route 192.168.2.0 … 10.0.23.1；ip route 0.0.0.0 0.0.0.0 203.0.113.1  
> ☐ \[1 分] (b) Branch 只有一个出口（stub）；Edge 有两个方向，默认路由只能指一边  
> ☐ \[3 分] (c) 请求经 HQ 送到；回包在 Edge 查不到 192.168.1.0，按默认路由送去 ISP，回不来 → ping 失败  
> ☐ \[1 分] (d) 用静态路由：AD 1 < RIP 120
>
> **English**
>
> (a)
>
> ```
> Branch(config)# ip route 0.0.0.0 0.0.0.0 10.0.12.2
> HQ(config)# ip route 192.168.1.0 255.255.255.0 10.0.12.1
> HQ(config)# ip route 192.168.3.0 255.255.255.0 10.0.23.2
> Edge(config)# ip route 192.168.1.0 255.255.255.0 10.0.23.1
> Edge(config)# ip route 192.168.2.0 255.255.255.0 10.0.23.1
> Edge(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1
> ```
>
> (b) Branch is a stub: everything that is not local leaves through HQ, so one default route covers it. Edge has two directions, the company LANs behind HQ and the ISP; a default route can point only one way, so Edge needs specific routes for 192.168.1.0 and 192.168.2.0 and the default for everything else.
>
> (c) The request goes Branch (default) → HQ (route to 192.168.3.0) → Edge → the PC, so it arrives. The reply is addressed to 192.168.1.0; Edge has no specific route, so it matches the default route and is sent to the ISP. It never reaches HQ or Branch, so the ping fails.
>
> (d) The static route, because its administrative distance (1) is lower than RIP's (120).
>
> **中文解析**
>
> (c) 是陷阱：Edge 不是「查不到就丢」，而是有默认路由，回包**被送错方向**。HQ 也可以用一条默认路由指向 Edge 代替 192.168.3.0 那一行，答案同样算对。

### B3 · Extended ACL：写 + 逐包判断（🔴）

![R1 接 Students（Fa0/0）和 Staff（Fa0/1）；R2 接 Server LAN 172.16.50.0/24（Web .10、Exam .20）和 Internet](images/mockB_acl.svg)

*R1 接 Students（Fa0/0）和 Staff（Fa0/1）；R2 接 Server LAN 172.16.50.0/24（Web .10、Exam .20）和 Internet（模拟卷 B）*

**\[Short Question · 12 marks · 命令 + 表格] B3 🔴. Requirements: (1) Students (172.16.10.0/24) must not reach the exam server 172.16.50.20 at all. (2) Students must not Telnet to any host on the server LAN. (3) All other traffic is allowed. (a) Write one extended ACL (number 150) and apply it, with prompts. (b) For each packet, say permit or deny and which line decides: ① 172.16.10.5 → 172.16.50.10 TCP 80 ② 172.16.10.5 → 172.16.50.20 TCP 80 ③ 172.16.10.5 → 172.16.50.10 TCP 23 ④ 172.16.20.9 (Staff) → 172.16.50.20 TCP 23 ⑤ 172.16.10.5 → 8.8.8.8 UDP 53. (c) What happens if the permit ip any any line is written first? (d) Why can't a standard ACL meet these requirements?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[1 分] access-list 150 deny ip 172.16.10.0 0.0.0.255 host 172.16.50.20  
> ☐ \[1 分] access-list 150 deny tcp 172.16.10.0 0.0.0.255 172.16.50.0 0.0.0.255 eq 23  
> ☐ \[1 分] access-list 150 permit ip any any  
> ☐ \[2 分] R1 interface fa0/0 → ip access-group 150 in（离源近）  
> ☐ \[3 分] (b) ① permit 第 3 行 ② deny 第 1 行 ③ deny 第 2 行 ④ 不经过 R1 Fa0/0 in，不检查 ⑤ permit 第 3 行  
> ☐ \[2 分] (c) 第一行就命中所有包 → 全部放行，两条 deny 永远轮不到  
> ☐ \[2 分] (d) standard 只看源，分不出目的地址和端口；挡学生就会把学生上 Web 也挡掉
>
> **English**
>
> (a)
>
> ```
> R1(config)# access-list 150 deny ip 172.16.10.0 0.0.0.255 host 172.16.50.20
> R1(config)# access-list 150 deny tcp 172.16.10.0 0.0.0.255 172.16.50.0 0.0.0.255 eq 23
> R1(config)# access-list 150 permit ip any any
> R1(config)# interface fa0/0
> R1(config-if)# ip access-group 150 in
> ```
>
> It is an extended ACL, so it goes as close to the source as possible: R1, Fa0/0, inbound.
>
> (b)
>
> | # | Decided by                                               | Result    |
> | - | -------------------------------------------------------- | --------- |
> | ① | line 3 (not the exam server, not port 23)                | permit    |
> | ② | line 1 (exam server)                                     | deny      |
> | ③ | line 2 (Telnet to the server LAN)                        | deny      |
> | ④ | not checked: Staff traffic enters R1 on Fa0/1, not Fa0/0 | delivered |
> | ⑤ | line 3                                                   | permit    |
>
> (c) Every packet would match the first line and be permitted, so the two deny lines would never be reached.
>
> (d) A standard ACL matches only the source address. It cannot tell the exam server from the web server or Telnet from web traffic, so blocking students that way would also block the access they are allowed.
>
> **中文解析**
>
> 两条 deny 的顺序可以对调，结果一样；但 `permit ip any any` 必须在最后。④ 是「跟着包走」：ACL 只挂在 Fa0/0 in，Staff 的包从 Fa0/1 进来，根本不经过这个检查点。

### B4 · ACL 改错（🔴 Review Q12、Q16、Q19 的综合）

> Goal: stop the Students LAN (172.16.10.0/24) from reaching the server LAN (172.16.50.0/24); everything else must still work. The administrator entered this on **R2** (B3 topology):
>
> ```
> R2# access-list 5 deny 172.16.10.0 255.255.255.0
> R2(config)# interface fa0/0
> R2(config-if)# ip access-group 5 in
> ```

**\[Short Question · 8 marks · 列错误 + 改正命令] B4 🔴. (a) Find four errors in this configuration. (b) If the deny line were accepted as written, which source addresses would 172.16.10.0 255.255.255.0 actually match? (c) Write the corrected configuration with prompts. (d) ACL 5 already exists on the router. What must be done before re-entering it?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[1 分] ① 提示符错：access-list 要在 R2(config)#，不是 R2#  
> ☐ \[1 分] ② 写成了子网掩码，通配符应是 0.0.0.255  
> ☐ \[1 分] ③ 方向错：学生的包从 Fa0/0「出」去服务器 LAN，应挂 out  
> ☐ \[1 分] ④ 没有 permit any → 其他流量全被 implicit deny 挡掉  
> ☐ \[1 分] (b) 前三段不比，只比最后一段 = 0 → 匹配任何 x.x.x.0 的源，学生根本没被挡  
> ☐ \[2 分] (c) access-list 5 deny 172.16.10.0 0.0.0.255 / access-list 5 permit any / interface fa0/0 / ip access-group 5 out  
> ☐ \[1 分] (d) 先 no ip access-group 5 in，再 no access-list 5，然后整张重建（编号 ACL 不能只改一行）
>
> **English**
>
> (a) ① `access-list` was typed at the privileged prompt `R2#`; it must be entered in global configuration mode `R2(config)#`. ② 255.255.255.0 is a subnet mask, not a wildcard; the wildcard for a /24 is 0.0.0.255. ③ The direction is wrong: students' packets leave R2 through Fa0/0 toward the server LAN, so the ACL must be outbound; inbound on Fa0/0 checks only packets coming from the servers. ④ There is no permit statement, so the implicit deny would block all other traffic out of Fa0/0, including Staff and Internet traffic to the servers.
>
> (b) The wildcard 255.255.255.0 ignores the first three octets and checks only the last one, which must be 0. It matches any source address ending in .0, which no real host uses, so students would not be blocked at all.
>
> (c)
>
> ```
> R2(config)# access-list 5 deny 172.16.10.0 0.0.0.255
> R2(config)# access-list 5 permit any
> R2(config)# interface fa0/0
> R2(config-if)# ip access-group 5 out
> ```
>
> (d) Remove it from the interface with `no ip access-group 5 in`, delete it with `no access-list 5`, then re-enter the whole list. A numbered ACL cannot be edited one line at a time.
>
> **中文解析**
>
> 这四种错误就是 Slide 59 的 Common errors：通配符写错、没挂接口（或挂错）、方向反了、忘了 permit，再加 Review Q16 的提示符陷阱。standard 放在 R2 Fa0/0 out = 离目的最近，正确。

### B5 · 单交换机两个 VLAN：交换表和每段 MAC / IP（🔴）

![一台交换机：PC1、PC2 在 VLAN 10，PC3、PC4 在 VLAN 20；路由器 G0/0 接 Fa0/23（VLAN 10），G0/1 接 Fa0/24（VLAN 20）](images/mockB_vlan.svg)

*一台交换机：PC1、PC2 在 VLAN 10，PC3、PC4 在 VLAN 20；路由器 G0/0 接 Fa0/23（VLAN 10），G0/1 接 Fa0/24（VLAN 20）（模拟卷 B）*

**\[Short Question · 10 marks · 表格 + 60 words] B5 🔴. (a) After every device has sent at least one frame, draw the switch's switching table(s). (b) PC1 sends to PC2. Give MAC (S, D) and IP (S, D). (c) PC1 sends to PC4. Give MAC (S, D) and IP (S, D) for each segment. (d) PC2 sends an ARP broadcast. Which devices receive it? (e) What should be done with the unused ports Fa0/5 to Fa0/22, and why? (f) VLAN 20 hosts must not reach PC1, while everything else stays open. Where can this be enforced, and why there?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] (a) 两张表：VLAN 10 = MAC-1 Fa0/1、MAC-2 Fa0/2、MAC-R1 Fa0/23；VLAN 20 = MAC-3 Fa0/3、MAC-4 Fa0/4、MAC-R2 Fa0/24  
> ☐ \[1 分] (b) MAC (MAC-1, MAC-2)、IP (10.10.0.11, 10.10.0.12)，不经过路由器  
> ☐ \[2 分] (c) 段 1 MAC (MAC-1, MAC-R1)；段 2 MAC (MAC-R2, MAC-4)；IP 两段都是 (10.10.0.11, 10.20.0.14)  
> ☐ \[1 分] (d) PC1 和路由器 G0/0（VLAN 10 内）；PC3、PC4、G0/1 收不到  
> ☐ \[2 分] (e) 放进一个单独的、不用的 VLAN（低服务的默认 VLAN），别人插上去也进不了其他 VLAN（安全）  
> ☐ \[2 分] (f) 在路由器上用 ACL（例如 G0/1 in）：跨 VLAN 一定经过路由器
>
> **English**
>
> (a) Two tables, one per VLAN:
>
> | VLAN 10 MAC | Port   | VLAN 20 MAC | Port   |
> | ----------- | ------ | ----------- | ------ |
> | MAC-1       | Fa0/1  | MAC-3       | Fa0/3  |
> | MAC-2       | Fa0/2  | MAC-4       | Fa0/4  |
> | MAC-R1      | Fa0/23 | MAC-R2      | Fa0/24 |
>
> (b) Same VLAN and subnet, so the switch forwards the frame directly: MAC (MAC-1, MAC-2), IP (10.10.0.11, 10.10.0.12).
>
> (c) Segment 1, PC1 → router G0/0: MAC (MAC-1, MAC-R1). Segment 2, router G0/1 → PC4: MAC (MAC-R2, MAC-4). IP stays (10.10.0.11, 10.20.0.14) on both segments.
>
> (d) Only VLAN 10 members: PC1 and the router's G0/0.
>
> (e) Assign them to a separate unused VLAN. Anyone who plugs into a spare port then lands in an isolated VLAN instead of a working one (Lec 5 Slide 10, review class 49:17).
>
> (f) On the router, with an ACL, for example an extended ACL inbound on G0/1 that denies 10.20.0.0 0.0.0.255 to host 10.10.0.11 and permits the rest. Traffic between VLANs must pass through the router, so that is where it can be filtered.
>
> **中文解析**
>
> 对应 M05 补充讲义第 1 页：一台交换机分两个 VLAN 就是两张表；路由器接口也会出现在各自 VLAN 的表里。(f) 是复习课 49:17 Percy 的例子：敏感设备单独一个 VLAN，跨 VLAN 再用 ACL 限制。

### B6 · /29 公网块的 NAT 设计（🔴 Review Q29 的变形）

![内网 10.0.0.0/8，250 名员工 + Web 10.0.5.10 + Mail 10.0.5.20；ISP 只给了 198.51.100.8/29，边界路由器外口用 198.51.100.9](images/mockB_nat.svg)

*内网 10.0.0.0/8，250 名员工 + Web 10.0.5.10 + Mail 10.0.5.20；ISP 只给了 198.51.100.8/29，边界路由器外口用 198.51.100.9（模拟卷 B）*

**\[Short Question · 12 marks · 表格 + 80 words] B6 🔴. (a) How many usable public addresses does 198.51.100.8/29 give? Why does subnetting it not help 250 employees? (b) Propose a NAT design: which kind of NAT for the web server, the mail server and the employees, and which public addresses. (c) In this order, Emp1 10.0.1.5 source port 4000, Emp2 10.0.1.6 source port 4000 and Emp3 10.0.1.7 source port 4002 connect to 192.0.2.80 port 80. Fill in the PAT table. (d) Give Emp2's request and reply IP:port (S, D) inside and outside. (e) The outside client 203.0.113.77 connects to your web server's public address on port 80. Which inside address receives it? (f) List the four NAT benefits from the course.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] (a) .8–.15 共 8 个，去掉网络地址 .8 和广播 .15 → 6 个可用（.9–.14）；划子网不会增加公网地址总数  
> ☐ \[2 分] (b) Web、Mail 各一个 static NAT（如 .10、.11）；员工用私网 + PAT（overload）共用 .9（或池 .12–.14）  
> ☐ \[2 分] (c) 10.0.1.5:4000 → .9:4000；10.0.1.6:4000 → .9:4001；10.0.1.7:4002 → .9:4002  
> ☐ \[2 分] (d) (10.0.1.6:4000, 192.0.2.80:80) → (198.51.100.9:4001, …:80)；回 (…:80, .9:4001) → (…:80, 10.0.1.6:4000)  
> ☐ \[1 分] (e) 10.0.5.10:80（经 static NAT 换目的地址）  
> ☐ \[3 分] (f) 换 ISP 不用重新编址 · PAT 节省公网地址 · 隐藏内部地址和拓扑 · 失去端到端可追踪性
>
> **English**
>
> (a) A /29 has 8 addresses, 198.51.100.8–.15. The network address .8 and broadcast .15 cannot be assigned, leaving 6 usable: .9 to .14. Subnetting only divides these addresses into smaller blocks; it cannot create more public addresses for 250 people.
>
> (b) Give each server a static NAT entry, which is a fixed one-to-one mapping that outside users can reach: web 10.0.5.10 ↔ 198.51.100.10, mail 10.0.5.20 ↔ 198.51.100.11. Give the employees RFC 1918 addresses (10.0.0.0/8) and PAT (NAT overload) on 198.51.100.9 (or a small pool such as .12–.14), so they share the public address and are told apart by source port.
>
> (c)
>
> | Inside local  | Inside global     |
> | ------------- | ----------------- |
> | 10.0.1.5:4000 | 198.51.100.9:4000 |
> | 10.0.1.6:4000 | 198.51.100.9:4001 |
> | 10.0.1.7:4002 | 198.51.100.9:4002 |
>
> Emp2's port 4000 is taken, so it gets the first free port, 4001. Emp3's port 4002 is still free, so it is kept.
>
> (d) Request inside (10.0.1.6:4000, 192.0.2.80:80); outside (198.51.100.9:4001, 192.0.2.80:80). Reply outside (192.0.2.80:80, 198.51.100.9:4001); inside (192.0.2.80:80, 10.0.1.6:4000).
>
> (e) 10.0.5.10 port 80: the static entry translates the destination 198.51.100.10 to 10.0.5.10.
>
> (f) Hosts need no re-addressing when the company changes ISP; public addresses are conserved through PAT; internal addresses and topology are hidden from outside; end-to-end traceability is lost, so attackers find it hard to trace the original host (Lec 6 Slide 25).
>
> **中文解析**
>
> 和 A 卷 B5 对比：A 卷 PC3 想要的端口刚被占所以往后挪；这里 Emp3 想要的 4002 没被占，**保留原端口**。(b) 是 Q29 的完整版：私网 + PAT 给员工，static NAT 给服务器。

### B7 · 读 show ip eigrp topology（🔴 复习课 24:27 的读法）

> ```
> P 10.50.0.0/16, 1 successors, FD is 2172416
>         via 192.168.1.2 (2172416/28160), Serial0/0
>         via 192.168.2.2 (2684416/2172416), Serial0/1
>         via 192.168.3.2 (3014400/2169856), Serial0/2
> ```

**\[Short Question · 8 marks · 每小题 1–2 行] B7 🔴. (a) What do P and the two numbers in brackets mean? (b) Which neighbor is the successor, and what is the FD? (c) Which neighbors are feasible successors? Show the condition. (d) Write the line that appears in show ip route. (e) Serial0/0 goes down. What happens, and what is the new FD?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] (a) P = Passive（稳定）；括号 = (经这个邻居的总距离 / 邻居报的 RD)  
> ☐ \[1 分] (b) successor = 192.168.1.2（S0/0），FD = 2172416  
> ☐ \[2 分] (c) 192.168.2.2：RD 2172416 = FD → 不是；192.168.3.2：RD 2169856 < FD → 是 FS（虽然总距离最大）  
> ☐ \[1 分] (d) D 10.50.0.0/16 \[90/2172416] via 192.168.1.2, Serial0/0  
> ☐ \[2 分] (e) 192.168.3.2 直接升级为 successor，保持 Passive，新 FD = 3014400
>
> **English**
>
> (a) P means Passive: the route is stable. In each bracket the first number is the total distance through that neighbor and the second is the distance the neighbor reports (RD).
>
> (b) 192.168.1.2 on Serial0/0, with the lowest total; FD = 2172416.
>
> (c) A feasible successor needs RD < FD. 192.168.2.2 reports 2172416, which equals the FD, so it is not one. 192.168.3.2 reports 2169856, which is lower, so it is a feasible successor even though its total distance is the largest.
>
> (d) `D 10.50.0.0/16 [90/2172416] via 192.168.1.2, Serial0/0`
>
> (e) The feasible successor 192.168.3.2 is promoted at once without recomputation; the route stays Passive and the new FD is 3014400.
>
> **中文解析**
>
> 老师在复习课强调「第一个数」：successor 那一行的第一个数 = FD = 路由表 `[90/…]` 里的数。陷阱是 192.168.2.2：总距离第二小，RD 却**等于** FD，不合格；真正的 FS 是总距离最大的那条。

## 做完以后

**自评：怎么算分、错了回哪看**

> - Part A 每题 1 分（多选题全对才得分），满分 24；Part B 按得分点自评，满分 70。
> - 选择题错在 **B-A11–A19**（ACL）→ [ACL 从零讲](../final-3-acl/)、题型卷 T7–T11；**B-A1–A6** → [路由从零讲](../final-2-routing/)；**B-A7–A10** → [EIGRP 专题](../final-2b-eigrp/)；**B-A20–A24** → [VLAN 与 NAT](../final-4-vlan-nat/)。
> - B1、B2 错了，回 [期末完全讲解](../final-0b-guide-path/) 的 Module 1–2；B4 对照 Slide 59 的四种常见错误再看一遍。
> - 两套都做完后，把错的题按 Module 归类，考前只复习错得多的那一两个 Module。

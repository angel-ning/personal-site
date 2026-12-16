---
title:
  en: "Final Mock Paper A (ISOM 5190)"
  zh: "期末模拟卷 A（ISOM 5190）"
summary:
  en: "A full mock final built from the 29 review questions and what Prof. Dias stressed in the 9 Dec review class: 24 multiple-choice questions (six choose-two / choose-three) and six diagram questions. ACLs and wildcard masks carry the most weight, then VLANs, NAT / PAT and EIGRP, with static routes, RIP and administrative distance in the multiple choice. Diagram questions: write a standard and an extended ACL and place them, trace eight packets through an extended ACL, compute wildcard masks, follow an ARP broadcast and an inter-VLAN packet across a trunk, fill a PAT table with a port clash and a static NAT entry for a server, and find FD / successor / feasible successor. Every answer starts hidden."
  zh: "按 29 道 review 题和 12 月 9 日复习课 Percy 强调的内容出的一整套模拟卷：24 道选择题（6 道多选）+ 6 道看图题。分量最重的是 ACL 和通配符，其次是 VLAN、NAT / PAT、EIGRP；静态路由、RIP、AD 放在选择题里。看图题：写 standard 和 extended ACL 并说放哪、8 个包逐个过 extended ACL、算通配符、ARP 广播和跨 VLAN 的包经过 trunk、PAT 表（含端口冲突）和服务器的 static NAT、求 FD / successor / FS。所有答案一开始都是隐藏的。"
week: 0
date: 2026-12-16
tags: [FinalReview, MockExam, ACL, Wildcard, VLAN, NAT, PAT, EIGRP, RIP]
---
# 期末模拟卷 A · ISOM 5190

**配套**：[模拟卷 B](../final-8-mock-b/) · [期末完全讲解](../final-0b-guide-path/) · [29 道 Review 选择题](../final-1-mcq/) · [简答与画图练习](../final-6-sa/)

> **怎么用**：像考试一样，**先做完一整部分再看答案**。选择题点选后才显示答案，多选题要勾够数量再提交；看图题先在纸上或作答框里写完，再点开得分点和参考答案。可以开书（open book），但建议第一遍不翻资料，做完再对照 cheat sheet。

> **📌 这套卷是怎么出的**
>
> - **范围**：只考 final guide 的 6 个 Module（Lec 1 只考 Static and Default Route；Lab、OSPF、Lec 7–8 不考）。
> - **分量**：Review 29 题里 **13 题是 ACL**，Percy 在复习课 24:57、25:14、44:38 三次强调 ACL，所以 ACL + 通配符占全卷约 40%。VLAN、NAT / PAT、EIGRP 各约 15%；静态路由、RIP、AD 只出选择题。
> - **题型**：老师说期末是**选择题 + 看图 / 简答**。看图题照 review 的 exhibit 和板书的样子出：拓扑 + 地址 + 配置。
> - **不是原题**：拓扑和数字都换过了，但陷阱照着 review 原题设计（RD 等于 FD、`eq` 写在源后面、挂错方向、PAT 端口被占）。
> - 时间建议：Part A 约 35 分钟，Part B 约 75 分钟。题量和分值是我估的，不是老师给的。

## Part A · Multiple Choice（24 题）

### 静态路由、RIP、AD

**A1. R1 has Fa0/0 10.1.1.1/24 and S0/0 192.168.1.1/30. R2's S0/0 is 192.168.1.2/30 and R2's LAN is 10.2.2.0/24. No routing protocol runs. Which command lets R1 reach R2's LAN?**

- A. R1(config)# ip route 10.2.2.0 255.255.255.0 192.168.1.1
- B. R1(config)# ip route 10.2.2.0 255.255.255.0 192.168.1.2
- C. R1(config)# ip route 192.168.1.2 255.255.255.0 10.2.2.0
- D. R1# ip route 10.2.2.0 255.255.255.0 192.168.1.2

> **答案：B**
>
> **B**。顺序是 **目的网络 → 掩码 → 下一跳**，下一跳写**对端**接口 192.168.1.2，在 `(config)#` 打。
>
> - A：192.168.1.1 是 R1 自己的接口，交给自己没有意义。
> - C：目的网络和下一跳写反了。
> - D：`R1#` 是特权模式，不能改配置（Review Q8 III、Q9 同一个陷阱）。

**A2. Which TWO statements about the command ip route 0.0.0.0 0.0.0.0 S0/0 are true? (Choose two.)**

- A. It creates a default route (gateway of last resort).
- B. The router uses it only when no more specific route matches the destination.
- C. Its default administrative distance is 120.
- D. It is entered in interface configuration mode.
- E. It forwards only packets addressed to network 0.0.0.0.

> **答案：A、B**
>
> **A、B**。`0.0.0.0 0.0.0.0` 匹配所有地址，但前缀长度 0 最不具体，查表时最后才轮到它（最长前缀匹配）。
>
> - C：静态路由（含默认路由）AD = **1**；120 是 RIP。
> - D：在 `(config)#` 全局模式打。
> - E：0.0.0.0/0 的意思是「任何地址」，不是一个叫 0.0.0.0 的网络。

**A3. A router's interfaces are 172.20.5.1/24, 172.20.9.1/24 and 10.8.8.1/24. All three must take part in RIP. Which configuration is correct?**

- A. network 172.20.5.0 / network 172.20.9.0 / network 10.8.8.0
- B. network 172.20.0.0 / network 10.0.0.0
- C. network 172.0.0.0 / network 10.0.0.0
- D. network 172.20.5.1 / network 172.20.9.1 / network 10.8.8.1

> **答案：B**
>
> **B**。`network` 写 **classful 网络号**：172.20.x.x 是 B 类 → **172.20.0.0**，一行就把两个 172.20 的接口都圈进来；10.x 是 A 类 → **10.0.0.0**。
>
> - A：写的是子网号（RIP can't enter subnet，M02 补充讲义）。
> - C：172 开头是 B 类，前两段都是网络部分，不能只取 172。
> - D：写的是接口 IP。

**A4. A RIP network command matches one of the router's interfaces. Which THREE things does RIP then do on that interface? (Choose three.)**

- A. Sends RIP updates out of the interface
- B. Listens for RIP updates arriving on the interface
- C. Advertises the interface's subnet in its updates
- D. Builds a neighbor table from Hello packets
- E. Calculates a feasible distance for each route

> **答案：A、B、C**
>
> **A、B、C**：Lec 2 Slide 8 的三件事：**发、收、通告**。漏写这个接口的 `network`，三件事都不做。
>
> - D：Hello + neighbor table 是 **EIGRP**。
> - E：FD 是 EIGRP 的概念；RIP 只数跳数。

**A5. A router receives a RIP update that lists network 10.9.0.0 with a hop count of 16. What does it do?**

- A. Installs the route as the worst available path
- B. Treats the network as unreachable
- C. Passes the route to EIGRP instead
- D. Changes the route's administrative distance to 16

> **答案：B**
>
> **B**。RIP 超过 **15** 跳就丢弃，**16 = 不可达**（Lec 2 Slide 4）。AD 和跳数是两回事，AD 不会变。

**A6. A router learns 10.9.0.0/16 from RIP, from internal EIGRP and from the static route ip route 10.9.0.0 255.255.0.0 10.0.0.2. Which route is placed in the routing table?**

- A. The RIP route
- B. The EIGRP route
- C. The static route
- D. All three, load-balanced

> **答案：C**
>
> **C**。前缀一样（都是 /16），比 **AD**：static **1** < EIGRP 90 < RIP 120。不同协议的 metric 单位不同，不能直接比，所以比可信度。

**A7. Same router, but the static route is now ip route 10.9.0.0 255.255.0.0 10.0.0.2 130. The EIGRP neighbor goes down. Which route is used now?**

- A. The static route, because static routes are always preferred
- B. The RIP route
- C. No route; the network becomes unreachable
- D. The EIGRP route stays because it was learned first

> **答案：B**
>
> **B**。末尾的 **130** 就是这条静态路由的 AD（**AD can be changed**）。平时 EIGRP 90 赢；EIGRP 没了以后，RIP **120** < 130，RIP 接上。只有 RIP 也没了，这条**浮动静态路由**才会用。

### EIGRP

**A8. For network X, R1's topology table shows: via B total 40, RD 25; via C total 45, RD 40; via D total 60, RD 35. Which neighbor(s) are feasible successors?**

- A. C only
- B. D only
- C. C and D
- D. None

> **答案：B**
>
> **B**。总距离最小 40 → **successor = B，FD = 40**。FS 条件是 **RD < FD**（严格小于）：
>
> - C：RD 40 **等于** 40 → 不是 FS（常见陷阱，Review 自测 04 就是这个）。
> - D：RD 35 < 40 → **是 FS**，虽然它的总距离 60 最大。比的是 **RD**，不是总距离。

**A9. Which TWO statements describe EIGRP? (Choose two.)**

- A. It is a Cisco advanced distance-vector (hybrid) protocol.
- B. It sends its full routing table every 30 seconds.
- C. It uses RTP to deliver its packets reliably.
- D. Its metric is hop count.
- E. Its default administrative distance is 120.

> **答案：A、C**
>
> **A、C**。EIGRP 借了 link-state 的两个特点（Hello 认邻居、只发变化的部分）→ hybrid；可靠传输用 **RTP**（Review Q4）。
>
> - B、D、E 说的都是 **RIP**（30 秒整表、hop count、AD 120）。EIGRP metric = bandwidth + delay，AD 90。

**A10. Where is a feasible successor kept?**

- A. In the routing table only
- B. In the topology table only
- C. In the neighbor table
- D. In both the routing table and the topology table

> **答案：B**
>
> **B**。successor 放 **routing + topology** 两张表；FS 只在 **topology table** 待命，successor 断了才升级进路由表。

### ACL 与通配符（最重）

**A11. Which access-list number creates an extended IP ACL?**

- A. 99
- B. 1350
- C. 2050
- D. 2750

> **答案：C**
>
> **C**。编号决定类型：standard **1–99、1300–1999**；extended **100–199、2000–2699**。
>
> - A：99 是 standard。
> - B：1350 在 1300–1999 → standard。
> - D：2750 超出 2699，不是 IP ACL 的编号。

**A12. What wildcard mask matches every address in 192.168.40.0/22?**

- A. 0.0.3.255
- B. 0.0.252.255
- C. 255.255.252.0
- D. 0.0.4.255

> **答案：A**
>
> **A**。/22 → 掩码 255.255.**252**.0 → 255.255.255.255 − 掩码 = 0.0.**3**.255，匹配 192.168.40.0 – 192.168.43.255。
>
> - B：只把第三段反过来，第四段没反。
> - C：这是子网掩码，不是通配符（Slide 59 常见错误）。
> - D：4 不是「2 的幂 − 1」，第三段会比出一个奇怪的范围。

**A13. Which address and wildcard mask match exactly the range 10.1.8.0 to 10.1.15.255?**

- A. 10.1.8.0 0.0.15.255
- B. 10.1.8.0 0.0.7.255
- C. 10.1.0.0 0.0.15.255
- D. 10.1.8.0 0.0.8.255

> **答案：B**
>
> **B**。第三段 8–15 一共 **8** 个值，8 是 2 的幂，起点 8 也是 8 的倍数 → 那一段通配符 = 8 − 1 = **7**。
>
> - A：0.0.15.255 配 8 会匹配第三段 0–15（低 4 位都不管），多了 0–7。
> - C：匹配 0–15，同样多了 0–7。
> - D：8 = 00001000，只放开第 4 位，匹配的是 8 和 0 这种跳跃组合，不是一段连续范围。

**A14. ACL 30 is applied outbound on E0: access-list 30 permit host 172.16.3.9 / access-list 30 deny 172.16.3.0 0.0.0.255 / access-list 30 permit any. Which TWO packets leaving E0 are dropped? (Choose two.)**

- A. Source 172.16.3.9
- B. Source 172.16.3.20
- C. Source 172.16.4.20
- D. Source 172.16.3.200
- E. Source 10.1.1.1

> **答案：B、D**
>
> **B、D**。从上往下，**第一条命中就停**：
>
> | 源            | 命中    | 结果             |
> | ------------ | ----- | -------------- |
> | 172.16.3.9   | 第 1 行 | permit（特例写在前面） |
> | 172.16.3.20  | 第 2 行 | **deny**       |
> | 172.16.4.20  | 第 3 行 | permit         |
> | 172.16.3.200 | 第 2 行 | **deny**       |
> | 10.1.1.1     | 第 3 行 | permit         |
>
> 这就是复习课 29:15 的 ACL 50：具体在前、一般在后。

**A15. An administrator creates access-list 40 deny 10.5.5.0 0.0.0.255 and applies it outbound on an interface. No other statements are added. What is the result?**

- A. Only traffic from 10.5.5.0/24 is blocked out of that interface
- B. All traffic leaving that interface is blocked
- C. Nothing is blocked until a permit statement is added
- D. All traffic in both directions on that interface is blocked

> **答案：B**
>
> **B**。每张 ACL 末尾都有看不见的 **implicit deny any**。只有 deny 没有 permit → 这个方向的流量**全被挡**（Slide 29–30：至少要有一条 permit）。
>
> - D：ACL 只管挂上去的那一个方向（out），进来的不受影响。

**A16. Which ACL statement matches only Telnet sessions from network 192.168.10.0/24 to host 172.16.1.10?**

- A. access-list 110 deny tcp 192.168.10.0 0.0.0.255 host 172.16.1.10 eq 23
- B. access-list 10 deny 192.168.10.0 0.0.0.255 host 172.16.1.10 eq 23
- C. access-list 110 deny tcp host 172.16.1.10 192.168.10.0 0.0.0.255 eq 23
- D. access-list 110 deny ip 192.168.10.0 0.0.0.255 host 172.16.1.10 eq 23
- E. access-list 110 deny tcp 192.168.10.0 0.0.0.255 eq 23 host 172.16.1.10

> **答案：A**
>
> **A**。extended 顺序：**协议 → 源 + 通配符 → \[源端口] → 目的 + 通配符 → \[目的端口]**。Telnet = TCP **目的**端口 23。
>
> - B：编号 10 是 standard，只能写源地址。
> - C：源和目的写反了。
> - D：协议写 `ip` 就不能比端口，只有 tcp / udp 有端口。
> - E：`eq 23` 跟在**源**后面 = 源端口 23，意思完全变了。

**A17. What does access-list 101 deny tcp any eq 80 any match?**

- A. All packets going to any web server
- B. TCP packets whose source port is 80, such as replies coming back from web servers
- C. All TCP traffic
- D. Nothing; the command is rejected

> **答案：B**
>
> **B**。`eq 80` 跟在**源** `any` 后面 → 比的是**源端口**（Slide 50–51，复习课 41:46）。去网页服务器的请求，源端口是客户端的临时端口、目的端口才是 80，所以不会命中。

**A18. A standard ACL must stop host 10.1.1.5 from reaching the server LAN, while the host keeps access to everything else. Where should it be applied?**

- A. On the router closest to the host, inbound on the host's LAN interface
- B. On the router closest to the server LAN, outbound on the interface facing the server LAN
- C. Inbound on every serial interface
- D. On the host's own network card

> **答案：B**
>
> **B**。standard **只看源**：放在源附近，这台主机去**任何地方**都会被挡（误伤）；所以放在**离目的地最近**的路由器、朝目的 LAN 的接口、**out**（Slide 55，Review Q13）。

**A19. ACL 50 is applied with ip access-group 50 out on R1's Fa0/0. A packet enters R1 on Fa0/0 and leaves on S0/0. How does ACL 50 treat it?**

- A. It checks the packet as it enters Fa0/0
- B. It does not check the packet at all
- C. It drops the packet because it came in the wrong direction
- D. It checks the packet twice

> **答案：B**
>
> **B**。ACL 只管**挂的那个接口、那个方向**。这个包「进」Fa0/0、「出」S0/0，从来没有「出」Fa0/0 → ACL 50 管不到它（复习课 27:49「跟着一个包走」，自测 06）。

### VLAN 与 NAT / PAT

**A20. A switch has three VLANs configured. Two 12-port hubs are connected to it. How many bridging (switching) tables does the switch keep?**

- A. 1
- B. 2
- C. 3
- D. 27

> **答案：C**
>
> **C**。**一个 VLAN = 一个广播域 = 一张 switching table**。hub 没有表、不懂 VLAN，端口数也不影响（Review Q25，复习课 44:54）。

**A21. Which TWO statements about trunks and frame tagging are true? (Choose two.)**

- A. A trunk port carries frames from multiple VLANs over one link.
- B. An access port belongs to all VLANs.
- C. 802.1Q is the IEEE standard tagging method; ISL is Cisco proprietary.
- D. The VLAN tag stays on the frame when it is delivered to the PC.
- E. Connecting two VLANs with a trunk lets them communicate without a router.

> **答案：A、C**
>
> **A、C**。
>
> - B：反了：**access 口只属于一个 VLAN，trunk 口属于所有 VLAN**（老师原话）。
> - D：离开 backbone 时**最后一台交换机把标签去掉**，PC 收到普通帧（Slide 16）。
> - E：trunk 只让**同一个 VLAN** 跨交换机；不同 VLAN 之间一定要经过路由器。

**A22. With PAT, host 10.0.0.5 source port 2000 is already translated to 200.1.1.1:2000. Host 10.0.0.6 now opens a session from source port 2000. Which inside global address and port is it given?**

- A. 200.1.1.1:2000
- B. 200.1.1.1:2001
- C. 200.1.1.2:2000
- D. None; the packet is dropped

> **答案：B**
>
> **B**。PAT 挑端口：① 尽量保留原端口 → ② 被占了找**第一个可用端口** → ③ 这个 IP 没端口了才换池里下一个 IP → ④ 全用完才丢（Lec 6 Slide 24，复习课 58:04 的 1024 → 1025）。
>
> - A：2000 已经给了 10.0.0.5，回包会分不清。
> - C：只有一个公网 IP 的端口全用完才换 IP。

**A23. In NAT terminology, what is the inside global address?**

- A. The private address configured on an inside host
- B. The public address that represents an inside host to the outside world
- C. The address of an outside host as seen from the inside network
- D. The real address of an outside host

> **答案：B**
>
> **B**。inside / outside = **谁的**地址；local / global = **在哪边**看到（Lec 6 Slide 16）。A = inside local，C = outside local，D = outside global。

**A24. Which TWO addresses are private (RFC 1918) addresses? (Choose two.)**

- A. 172.31.200.1
- B. 172.32.1.1
- C. 10.255.0.9
- D. 192.169.1.1
- E. 11.0.0.1

> **答案：A、C**
>
> **A、C**。私网三段：**10.0.0.0/8**、**172.16.0.0 – 172.31.255.255**、**192.168.0.0/16**。
>
> - B：172.**32** 已经出了 16–31。
> - D：192.**169** 不是 192.168。
> - E：11 开头是公网。

## Part B · 看图与简答（6 题）

### B1 · 写 ACL 并决定放哪（🔴 standard 和 extended 各一次）

![B1、B2 共用的拓扑：R1 接 Sales（Fa0/0）和 HR（Fa0/1）；R2 接 Payroll（Fa0/0）、Web server 10.1.40.10（Fa0/1）和 Internet（S0/1）](images/mockA_acl.svg)

*B1、B2 共用的拓扑：R1 接 Sales（Fa0/0）和 HR（Fa0/1）；R2 接 Payroll（Fa0/0）、Web server 10.1.40.10（Fa0/1）和 Internet（S0/1）（模拟卷 A）*

**\[Short Question · 12 marks · 命令 + 80 words] B1 🔴. Hosts on the Sales LAN (10.1.10.0/24) must not reach the Payroll LAN (10.1.30.0/24). All other traffic, including Sales to the Internet, the web server and HR, must still work. (a) Write a standard ACL and give the router, interface and direction, with the commands and prompts. (b) Write an extended ACL for the same goal and say where to apply it. (c) Explain why the two are placed differently. (d) What goes wrong if the standard ACL is applied inbound on R1 Fa0/0 instead?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] Standard：access-list 10 deny 10.1.10.0 0.0.0.255 + access-list 10 permit any  
> ☐ \[2 分] 放 R2 Fa0/0 out（离目的 Payroll 最近），命令 interface fa0/0 → ip access-group 10 out  
> ☐ \[2 分] Extended：access-list 110 deny ip 10.1.10.0 0.0.0.255 10.1.30.0 0.0.0.255 + access-list 110 permit ip any any  
> ☐ \[2 分] 放 R1 Fa0/0 in（离源 Sales 最近）  
> ☐ \[2 分] 理由：standard 只看源，放源附近会误伤；extended 看得到目的，放源附近不误伤、早丢省带宽  
> ☐ \[2 分] (d) Sales 去任何地方（Internet、Web、HR）都被挡了
>
> **English**
>
> (a) A standard ACL matches only the source address, so it goes as close as possible to the destination: R2, interface Fa0/0, outbound.
>
> ```
> R2(config)# access-list 10 deny 10.1.10.0 0.0.0.255
> R2(config)# access-list 10 permit any
> R2(config)# interface fa0/0
> R2(config-if)# ip access-group 10 out
> ```
>
> (b) An extended ACL can match the destination too, so it goes as close as possible to the source: R1, interface Fa0/0, inbound.
>
> ```
> R1(config)# access-list 110 deny ip 10.1.10.0 0.0.0.255 10.1.30.0 0.0.0.255
> R1(config)# access-list 110 permit ip any any
> R1(config)# interface fa0/0
> R1(config-if)# ip access-group 110 in
> ```
>
> (c) The standard ACL cannot see where a packet is going. Placed near Sales it would block Sales from every destination, so it must sit at the Payroll LAN where only Payroll-bound traffic passes. The extended ACL checks both source and destination, so it blocks only Sales-to-Payroll traffic; placing it near the source drops that traffic before it uses the serial link.
>
> (d) Inbound on R1 Fa0/0 the standard ACL sees every packet from Sales, whatever its destination, so Sales hosts could no longer reach the Internet, the web server or HR.
>
> **中文解析**
>
> 题型卷 T7 / T8 的标准做法。两个 ACL 最后都要有 permit，否则 implicit deny 会把其他流量全挡掉。standard 的 permit 写 `permit any`（一个 any），extended 写 `permit ip any any`（源、目的各一个）。

### B2 · 8 个包逐个过 ACL（🔴 跟着包走）

> R2 has only this ACL, applied **outbound on Fa0/1** (toward the web server 10.1.40.10). Use the B1 topology.
>
> ```
> access-list 120 deny tcp 10.1.10.0 0.0.0.255 host 10.1.40.10 eq 23
> access-list 120 permit tcp any host 10.1.40.10 eq 80
> access-list 120 permit icmp 10.1.20.0 0.0.0.255 any
> interface fa0/1
>  ip access-group 120 out
> ```

**\[Short Question · 8 marks · 表格] B2 🔴. For each packet, say whether ACL 120 checks it and, if so, which line it matches and whether it is permitted or denied. ① 10.1.10.5 → 10.1.40.10 TCP dst port 80 ② 10.1.10.5 → 10.1.40.10 TCP dst port 23 ③ 10.1.20.7 → 10.1.40.10 TCP dst port 23 ④ 10.1.20.7 → 10.1.40.10 ICMP echo (ping) ⑤ 10.1.10.5 → 10.1.30.10 TCP dst port 80 ⑥ the web server's reply 10.1.40.10:80 → 10.1.10.5 ⑦ 203.0.113.9 → 10.1.40.10 TCP dst port 443 ⑧ 10.1.10.5 → 10.1.40.10 ICMP echo (ping)**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[1 分] ① 第 2 行 permit  
> ☐ \[1 分] ② 第 1 行 deny  
> ☐ \[1 分] ③ 三行都不中 → implicit deny  
> ☐ \[1 分] ④ 第 3 行 permit  
> ☐ \[1 分] ⑤ 从 R2 Fa0/0 出去，不经过 Fa0/1 out → ACL 120 不检查，送达  
> ☐ \[1 分] ⑥ 回包是从 Fa0/1「进」R2 → 不检查（方向不对）  
> ☐ \[1 分] ⑦ 端口 443 ≠ 80 → implicit deny  
> ☐ \[1 分] ⑧ Sales 的 ping：第 1、2 行是 tcp，第 3 行源不是 HR → implicit deny
>
> **English**
>
> | # | Checked by ACL 120?                       | Line matched                               | Result               |
> | - | ----------------------------------------- | ------------------------------------------ | -------------------- |
> | ① | Yes (leaves Fa0/1)                        | 2 (tcp any → host eq 80)                   | Permit               |
> | ② | Yes                                       | 1 (Sales → host eq 23)                     | Deny                 |
> | ③ | Yes                                       | none (source is HR, port 23, protocol tcp) | Deny (implicit deny) |
> | ④ | Yes                                       | 3 (icmp from HR)                           | Permit               |
> | ⑤ | No: it leaves R2 on Fa0/0                 | —                                          | Delivered            |
> | ⑥ | No: it enters Fa0/1, it does not leave it | —                                          | Delivered            |
> | ⑦ | Yes                                       | none (port 443)                            | Deny (implicit deny) |
> | ⑧ | Yes                                       | none (icmp, but source is Sales)           | Deny (implicit deny) |
>
> **中文解析**
>
> 做法两步：先问**包经不经过 Fa0/1 的 out 方向**（⑤⑥ 不经过，直接送达），再从第 1 行往下比，所有条件都成立才算命中。③ 和 ⑧ 是陷阱：两条 permit 都有限制条件，不满足就落到 implicit deny。⑥ 说明 ACL 只管一个方向。

### B3 · 通配符（🔴）

**\[Short Question · 8 marks · 每小题一行] B3 🔴. Give the address and wildcard mask that match: (a) only host 192.168.5.77 (b) network 172.18.0.0/16 (c) network 10.4.64.0/18 (d) subnet 192.168.9.32/27 (e) every address from 172.30.16.0 to 172.30.31.255 (f) Does 10.4.130.1 match your answer to (c)? Why? (g) 192.168.9.40 to 192.168.9.47 (h) Can 192.168.9.10 to 192.168.9.20 be matched by one statement? If not, how?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[1 分] (a) 192.168.5.77 0.0.0.0（或 host 192.168.5.77）  
> ☐ \[1 分] (b) 172.18.0.0 0.0.255.255  
> ☐ \[1 分] (c) /18 = 255.255.192.0 → 10.4.64.0 0.0.63.255（64–127）  
> ☐ \[1 分] (d) 192.168.9.32 0.0.0.31（.32–.63）  
> ☐ \[1 分] (e) 172.30.16.0 0.0.15.255  
> ☐ \[1 分] (f) 不匹配：第三段 130 不在 64–127  
> ☐ \[1 分] (g) 8 个、40 是 8 的倍数 → 192.168.9.40 0.0.0.7  
> ☐ \[1 分] (h) 不行：11 个不是 2 的幂；拆成 .10/0.0.0.1、.12/0.0.0.3、.16/0.0.0.3、.20/0.0.0.0
>
> **English**
>
> (a) `192.168.5.77 0.0.0.0` or `host 192.168.5.77`. (b) `172.18.0.0 0.0.255.255`. (c) /18 is 255.255.192.0, so `10.4.64.0 0.0.63.255` (10.4.64.0–10.4.127.255). (d) `192.168.9.32 0.0.0.31` (.32–.63). (e) The third octet runs 16–31, 16 values starting on a multiple of 16, so `172.30.16.0 0.0.15.255`. (f) No: the third octet 130 is outside 64–127. (g) 8 addresses starting at a multiple of 8, so `192.168.9.40 0.0.0.7`. (h) No: the range has 11 addresses, which is not a power of two. Use four statements: `192.168.9.10 0.0.0.1`, `192.168.9.12 0.0.0.3`, `192.168.9.16 0.0.0.3`, `192.168.9.20 0.0.0.0`.
>
> **中文解析**
>
> 两种算法：子网 /n → **255.255.255.255 − 掩码**；一段范围 → **个数 = 末 − 起 + 1，必须是 2 的幂、起点是个数的倍数，那一段通配符 = 个数 − 1**（Lec 4 Slides 24–26，M04 补充讲义 16–31 的二进制推导）。

### B4 · VLAN：广播、跨 VLAN、trunk（🔴）

![SW1 和 SW2 用 Fa0/24 相连；VLAN 10（蓝）= 10.10.10.0/24，VLAN 20（橙）= 10.20.20.0/24；PC5、PC6 经 hub 接在 SW1 Fa0/3（VLAN 10）；路由器 E0 接 SW2 Fa0/10（VLAN 10），E1 接 SW2 Fa0/20（VLAN 20）](images/mockA_vlan.svg)

*SW1 和 SW2 用 Fa0/24 相连；VLAN 10（蓝）= 10.10.10.0/24，VLAN 20（橙）= 10.20.20.0/24；PC5、PC6 经 hub 接在 SW1 Fa0/3（VLAN 10）；路由器 E0 接 SW2 Fa0/10（VLAN 10），E1 接 SW2 Fa0/20（VLAN 20）（模拟卷 A）*

**\[Short Question · 10 marks · 表格 + 60 words] B4 🔴. (a) How many switching (bridging) tables does SW1 keep? (b) PC1 sends an ARP broadcast asking for the MAC address of its default gateway. Which devices receive it, and which one replies? (c) PC1 sends a packet to PC4. List each segment with its MAC (S, D) and IP (S, D), and say where the frame carries a VLAN tag. (d) What type of port is Fa0/24 on each switch, and what type is Fa0/1? (e) Without trunking, how many links would be needed between SW1 and SW2?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[1 分] (a) 2 张（VLAN 10、VLAN 20）；hub 不算  
> ☐ \[2 分] (b) 收到：PC5、PC6、PC3、路由器 E0（都在 VLAN 10，后两个经 trunk）；PC2、PC4、E1 收不到；路由器 E0 回复  
> ☐ \[2 分] (c) 段 1：MAC (MAC-A, MAC-R0)，IP (10.10.10.11, 10.20.20.14)  
> ☐ \[2 分] (c) 段 2：MAC (MAC-R1, MAC-D)，IP 不变；只有段 1 经过 trunk 时带 VLAN 10 标签  
> ☐ \[1 分] (d) Fa0/24 trunk；Fa0/1 access  
> ☐ \[2 分] (e) 2 根（VLAN 10 和 VLAN 20 都跨两台交换机）
>
> **English**
>
> (a) Two: one per VLAN (VLAN 10 and VLAN 20). The hub has no table and does not add one.
>
> (b) The broadcast stays inside VLAN 10: PC5 and PC6 (through the hub), and across the trunk PC3 and the router's E0. PC2, PC4 and the router's E1 are in VLAN 20 and do not receive it. Only the router's E0, which owns 10.10.10.1, replies, with a unicast ARP reply.
>
> (c) PC4 is in another VLAN and subnet, so PC1 sends the frame to its default gateway.
>
> | Segment | Path                                       | MAC (S, D)      | IP (S, D)                  |
> | ------- | ------------------------------------------ | --------------- | -------------------------- |
> | 1       | PC1 → SW1 → trunk → SW2 Fa0/10 → router E0 | (MAC-A, MAC-R0) | (10.10.10.11, 10.20.20.14) |
> | 2       | router E1 → SW2 Fa0/20 → Fa0/2 → PC4       | (MAC-R1, MAC-D) | (10.10.10.11, 10.20.20.14) |
>
> The frame is tagged VLAN 10 only while it crosses the SW1–SW2 trunk in segment 1; SW2 removes the tag before sending it out the access port Fa0/10. Segment 2 never crosses the trunk.
>
> (d) Fa0/24 on both switches is a trunk port (it belongs to all VLANs); Fa0/1 is an access port in one VLAN.
>
> (e) Two links, one for VLAN 10 and one for VLAN 20, because both VLANs have members on both switches.
>
> **中文解析**
>
> 对应 Review Q25–Q28、SA11、M05 补充讲义。跨 VLAN 一定经过路由器：**IP 全程不变，MAC 每段换成这一段的两端**。

### B5 · PAT 端口冲突 + 服务器的 static NAT（🔴）

![内网 192.168.1.0/24；NAT 路由器外口 203.0.113.1 做 PAT；Web server 192.168.1.100 用 static NAT 映射到 203.0.113.100](images/mockA_nat.svg)

*内网 192.168.1.0/24；NAT 路由器外口 203.0.113.1 做 PAT；Web server 192.168.1.100 用 static NAT 映射到 203.0.113.100（模拟卷 A）*

**\[Short Question · 10 marks · 表格 + 60 words] B5 🔴. In this order, PC1 opens a session from source port 3000, PC2 from source port 3000 and PC3 from source port 3001, all to 198.51.100.20 port 80. (a) Fill in the PAT translation table (inside local and inside global, with ports). (b) Give IP:port (S, D) for PC2's request inside and outside, and for the reply outside and inside. (c) A reply arrives for 203.0.113.1:3002. Which host and port receive it? (d) The outside client 198.51.100.50 opens http\://203.0.113.100. What does the router do, and what are the inside local, inside global, outside local and outside global addresses of this session? (e) Why does the web server need static NAT rather than PAT?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] (a) PC1 .11:3000 → 203.0.113.1:3000；PC2 .12:3000 → :3001；PC3 .13:3001 → :3002  
> ☐ \[2 分] (b) (192.168.1.12:3000, 198.51.100.20:80) → (203.0.113.1:3001, …:80)；回 (…:80, 203.0.113.1:3001) → (…:80, 192.168.1.12:3000)  
> ☐ \[1 分] (c) PC3 192.168.1.13:3001  
> ☐ \[2 分] (d) 目的 203.0.113.100 换成 192.168.1.100；IL 192.168.1.100、IG 203.0.113.100、OL = OG = 198.51.100.50  
> ☐ \[1 分] (d) 服务器回包时源 192.168.1.100 换回 203.0.113.100  
> ☐ \[2 分] (e) 外面的人要主动连进来，需要一个固定、事先知道的公网地址；PAT 的条目只有内部先发包才会建立
>
> **English**
>
> (a)
>
> | Inside local      | Inside global    |
> | ----------------- | ---------------- |
> | 192.168.1.11:3000 | 203.0.113.1:3000 |
> | 192.168.1.12:3000 | 203.0.113.1:3001 |
> | 192.168.1.13:3001 | 203.0.113.1:3002 |
>
> PC1 keeps its port. PC2's port 3000 is already taken, so it gets the first free port, 3001. PC3 wanted 3001, but PC2 has just taken it, so PC3 gets 3002.
>
> (b) Request inside (192.168.1.12:3000, 198.51.100.20:80); outside (203.0.113.1:3001, 198.51.100.20:80). Reply outside (198.51.100.20:80, 203.0.113.1:3001); inside (198.51.100.20:80, 192.168.1.12:3000).
>
> (c) PC3, 192.168.1.13 port 3001.
>
> (d) The static entry translates the destination 203.0.113.100 to 192.168.1.100 (port 80 unchanged), and on the way back translates the source 192.168.1.100 back to 203.0.113.100. Inside local 192.168.1.100, inside global 203.0.113.100, outside local and outside global both 198.51.100.50 (the outside address is not translated).
>
> (e) Outside users must start connections to the server, so it needs a fixed public address they can be told in advance. A PAT entry is created only when an inside host sends first, so an incoming request would find no entry.
>
> **中文解析**
>
> 陷阱在 PC3：它原来想用的 3001 刚被 PC2 占了，所以是 3002，而不是保留 3001。规则是「尽量保留原端口 → 被占了找第一个可用的」（Lec 6 Slide 24）。出去改源，回来改目的；服务器那边的 IP:80 四段都不变。

### B6 · EIGRP：FD、successor、feasible successor（🔴）

![R1 经 R2、R3、R4、R5 到 172.16.50.0/24；蓝色是 R1 到邻居的 cost，橙色是邻居报告的 RD](images/mockA_eigrp.svg)

*R1 经 R2、R3、R4、R5 到 172.16.50.0/24；蓝色是 R1 到邻居的 cost，橙色是邻居报告的 RD（模拟卷 A）*

**\[Short Question · 10 marks · 表格 + 60 words] B6 🔴. (a) Complete a table with each neighbor's total distance, and find the FD and the successor. (b) Which neighbors are feasible successors? Show the condition for each. (c) Write the routing-table entry R1 installs and say which table holds the feasible successor(s). (d) The link to R3 fails. What happens, and what is the new FD? (e) Instead, the links to R3 and R2 fail at the same time. What does DUAL do?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[2 分] (a) R2 30、R3 25、R4 35、R5 45 → FD = 25，successor = R3  
> ☐ \[3 分] (b) R2：20 < 25 ✓ FS；R4：30 ≥ 25 ✗；R5：25 = 25 ✗（必须严格小于）  
> ☐ \[1 分] (c) D 172.16.50.0/24 \[90/25] via R3；FS 只在 topology table  
> ☐ \[2 分] (d) R2 直接升级为 successor，保持 Passive，不重算；新 FD = 30  
> ☐ \[2 分] (e) 没有 FS → 路由变 Active，向邻居发 Query 重算；算完 R4（35）成为新 successor，回到 Passive
>
> **English**
>
> (a)
>
> | Via | Cost | RD | Total  |
> | --- | ---- | -- | ------ |
> | R2  | 10   | 20 | 30     |
> | R3  | 15   | 10 | **25** |
> | R4  | 5    | 30 | 35     |
> | R5  | 20   | 25 | 45     |
>
> The lowest total is 25, so FD = 25 and R3 is the successor.
>
> (b) A feasible successor needs RD < FD (25). R2 (RD 20) qualifies. R4 (RD 30) does not. R5 (RD 25) does not, because its RD equals the FD and must be strictly lower.
>
> (c) `D 172.16.50.0/24 [90/25] via R3`. The routing table holds only the successor; R2, the feasible successor, is kept in the topology table.
>
> (d) R2 is promoted to successor at once without recomputation, the route stays Passive, and the new FD is 30.
>
> (e) Neither R4 nor R5 meets RD < 25, so there is no feasible successor. The route goes Active and R1 queries its neighbors. When the replies are in, R4 (total 35) becomes the new successor and the route returns to Passive.
>
> **中文解析**
>
> 和 SA5、M03 补充讲义同一种题。两个陷阱：R5 的 **RD 等于 FD** 不算；R4 总距离第二小，但 **RD 30 不小于 25**，也不算。比 FS 只看 **RD**。

## 做完以后

**自评：怎么算分、错了回哪看**

> - Part A 每题 1 分（多选题全对才得分），满分 24；Part B 按得分点自评，满分 58。
> - 选择题错在 **A11–A19**（ACL）→ 回 [ACL 从零讲](../final-3-acl/) 和题型卷 T7–T11；**A8–A10**（EIGRP）→ [EIGRP 专题](../final-2b-eigrp/)；**A20–A24** → [VLAN 与 NAT](../final-4-vlan-nat/)。
> - B2 错了的包，先检查是不是没判断「这个包经不经过 Fa0/1 out」。
> - 做完 A 卷再做 [模拟卷 B](../final-8-mock-b/)：B 卷有 RIP 漏写 network 的拓扑题、写双向静态路由、ACL 改错和读 `show ip eigrp topology`。

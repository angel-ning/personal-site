---
title:
  en: "Final Review Questions · 29 MCQs Explained"
  zh: "Final Review 选择题 · 29 题逐题解析"
summary:
  en: "Every question in the instructor's Final Exam Questions deck (Lec 1–6) with its exhibit: the answer, why each wrong option is wrong, the knowledge point behind it and a link to the review page. Choose-two / choose-three questions are interactive multi-select; the ACL, RIP and VLAN exhibits can be replayed in simulators."
  zh: "老师 Final Exam Questions 课件里的全部 29 道题（Lec 1–6，含 exhibit 图）：答案、每个错误选项错在哪、背后的知识点和复习页链接。Choose two / three 可以直接多选；ACL、RIP、VLAN 的图可以在模拟器里重放。"
week: 0
date: 2026-12-09
tags: [FinalReview, MCQ, RIP, EIGRP, ACL, VLAN, NAT, PAT]
---
# Final Review 选择题 · 29 题逐题解析

**主题：老师的 Final Exam Questions（`5190 review q.pptx`）一共 29 题。每题先自己点，再看解析；解析会讲到「为什么其他选项错」，这样换个问法也能做。**

> 优先级：🔴 必考核心 · 🟡 需要理解 · 🟢 了解即可
>
> **题目分布**：路由（静态、RIP、EIGRP）Q2–Q11 共 10 题；**ACL Q12–Q24 共 13 题，接近一半**；VLAN Q25–Q28 共 4 题；公网地址 / NAT / PAT Q1、Q29 共 2 题。复习时间也按这个比例分。

| 题号      | 考点                                                | 讲       | 详细复习                                                 |
| ------- | ------------------------------------------------- | ------- | ---------------------------------------------------- |
| Q1、Q29  | 公网 vs 私网地址、RFC 1918、PAT                           | Lec 6   | [VLAN + NAT](../final-4-vlan-nat/)                   |
| Q2–Q4   | EIGRP 三张表、feasible successor、RTP                  | Lec 3   | [EIGRP](../final-2b-eigrp/)                          |
| Q5      | RIP `network` 命令漏写一条的后果（看图）                       | Lec 2   | [路由](../final-2-routing/)                            |
| Q6、Q10  | 读 `R … [120/3]`；RIP 的特点                           | Lec 2   | [路由](../final-2-routing/)                            |
| Q7      | 距离矢量 + 链路状态混合 = EIGRP                             | Lec 1、3 | [EIGRP](../final-2b-eigrp/)                          |
| Q8      | `ip route` 静态路由命令                                 | Lec 1   | [路由](../final-2-routing/)、[命令](../final-5-commands/) |
| Q9      | `router rip` 在哪个提示符下输入                            | Lec 2   | [命令](../final-5-commands/)                           |
| Q11     | 路由器学路的方式                                          | Lec 1   | [路由](../final-2-routing/)                            |
| Q12–Q24 | ACL：写法、编号、通配符、first match、implicit deny、放哪个接口哪个方向 | Lec 4   | [ACL](../final-3-acl/)                               |
| Q25     | 一个 VLAN 一张 bridging table                         | Lec 5   | [VLAN + NAT](../final-4-vlan-nat/)                   |
| Q26–Q28 | VLAN 内广播、trunk                                    | Lec 5   | [VLAN + NAT](../final-4-vlan-nat/)                   |

## 本页大纲

- **[1. 公网地址（Q1）](#1-公网地址q1)**
- **[2. EIGRP（Q2–Q4、Q7）](#2-eigrpq2q4q7)**
- **[3. RIP 与静态路由（Q5、Q6、Q8–Q11）](#3-rip-与静态路由q5q6q8q11)**
- **[4. ACL（Q12–Q24）](#4-aclq12q24)**
- **[5. VLAN（Q25–Q28）](#5-vlanq25q28)**
- **[6. PAT（Q29）](#6-patq29)**
- **[7. 答案速查表](#7-答案速查表)**

---

## 1. 公网地址（Q1）

**1. Which statement accurately describes public IP addresses?**

- A. Public addresses cannot be used within a private network.
- B. Public IP addresses must be unique across the entire Internet.
- C. Public addresses can be duplicated only within a local network.
- D. Public IP addresses are only required to be unique within the local network.
- E. Network administrators are free to select any public addresses to use for network devices that access the Internet.

> **答案：B**
>
> **B**。Lec 6 Slide 2 原话：*Public IP addresses are unique — no two machines that connect to a public network can have the same IP address.* 公网地址在**整个 Internet 上**只能有一个，否则路由器不知道该把包送给哪一台。
>
> - A：错。公网地址当然可以配在公司内网的设备上（例如对外的 web server 直接用公网地址），只是一般不这么做，因为公网地址少、要花钱。
> - C、D：说反了。「只要在本地唯一」描述的是**私网地址**（Slide 2：private networks … can have any valid address as long as it is unique within the private network）。
> - E：错。公网地址由 ISP / 地址分配机构发，管理员不能自己随便挑。Slide 2 也说 *grabbing just any address is strongly discouraged*。

---

## 2. EIGRP（Q2–Q4、Q7）

**2. What tables does EIGRP maintain for each routed protocol it supports? (Choose three.)**

- A. adjacency table
- B. topology table
- C. neighbor table
- D. routing table
- E. link state table
- F. ARP table

> **答案：B、C、D**
>
> **B、C、D**。Lec 3 Slide 5：EIGRP maintains three tables — **neighbor table、topology table、routing table**，而且每个 routed protocol（IP、IPX、AppleTalk）各一套。
>
> | 表              | 里面是什么                                                            | 用什么命令看                          |
> | -------------- | ---------------------------------------------------------------- | ------------------------------- |
> | Neighbor table | 邻居的地址、从哪个接口连过来、hold time（靠 Hello 建立）                             | `show ip eigrp neighbors`       |
> | Topology table | 每个目的地**所有邻居报来的所有路径**，带 FD / RD，标出 successor 和 feasible successor | `show ip eigrp topology`        |
> | Routing table  | 只放最好的那条（successor），真正转发用                                         | `show ip route`（EIGRP 的行以 D 开头） |
>
> - A：adjacency table 是 OSPF 的说法。Slide 6 只说 neighbor table *comparable to the adjacency database that OSPF uses*，「类似」不等于「就是」。
> - E：link state table / database 是 OSPF 这种链路状态协议的。
> - F：ARP 表是每台 IP 设备都有的「IP → MAC」对照表，和 EIGRP 无关。

**3. What is the EIGRP term for a backup route?**

- A. backup route
- B. default route
- C. feasible successor route
- D. gateway
- E. secondary route
- F. successor route

> **答案：C**
>
> **C**。Lec 3 Slide 15：*Feasible Successor (FS) is a backup route (loop-free)*，只放在 topology table；主路由 successor 断了，FS 立刻升级成 successor，不用重新算。
>
> - F：successor 是**主路由**（进路由表的那条）。
> - B：default route 是「找不到路时走的路」（Lec 1），和 EIGRP 的备份路由没关系。
> - A、D、E：不是 EIGRP 的术语。
>
> 成为 FS 的条件：**它的 RD（邻居报的距离）< 当前 successor 的 FD**。详见 [EIGRP 专题 §5](../final-2b-eigrp/#5--successor-和-feasible-successorslides-1315q3)。

**4. Which Layer 4 protocol does EIGRP use to provide reliability for the transmission of routing information?**

- A. DUAL
- B. IP
- C. PDM
- D. RTP
- E. TCP
- F. UDP

> **答案：D**
>
> **D. RTP（Reliable Transport Protocol）**。这一题课件里没有，属于课外知识，但出现在 review 里，要记住。
>
> EIGRP 不用 TCP 也不用 UDP，而是直接跑在 IP 上（IP 协议号 88），自己带一个叫 **RTP** 的传输层协议：更新包需要对方确认（ACK），丢了会重发，所以可靠；Hello 包不需要确认。
>
> - A：DUAL 是 EIGRP **选路的算法**（Diffusing Update Algorithm），不是传输协议。
> - C：PDM（Protocol-Dependent Modules）是 EIGRP 为 IP、IPX、AppleTalk 各准备的一个模块，负责「这个 routed protocol 专门的事」，也不是传输协议。
> - B：IP 是第 3 层。
> - E、F：TCP / UDP 是第 4 层，但 EIGRP 不用它们。（对比：RIP 用 UDP 520，BGP 用 TCP 179。）
>
> > **🧠 EIGRP 四个缩写别搞混**
> >
> > **DUAL** 算路 · **RTP** 传更新 · **PDM** 支持多种 routed protocol · **FD / RD** 两个距离。

**7. All routers at a medium sized company have been upgraded. The network administrator determined that a more advanced routing protocol using a combination of both distance vector and link state features should be implemented. Which protocol should be selected?**

- A. RIP
- B. BGP
- C. OSPF
- D. EIGRP

> **答案：D**
>
> **D. EIGRP**。Lec 1 Slide 30：**Balanced Hybrid** 结合了距离矢量和链路状态的特点，例子是 IS-IS 和 **EIGRP**。Lec 3 Slide 4 又说 EIGRP 技术上是 *advanced distance-vector*，但带有链路状态的特点（partial updates、neighbor discovery）。
>
> - A. RIP：纯距离矢量。
> - B. BGP：AS 之间用的外部协议 (EGP)，不是公司内部选的。
> - C. OSPF：纯链路状态。

---

## 3. RIP 与静态路由（Q5、Q6、Q8–Q11）

![Q5 exhibit：A 连 192.168.25.0/24、172.20.0.0/16；B 连 172.18.0.0/16；A–B 链路 192.168.13.0/24，B–C 链路 192.168.12.0/24；C 连 192.168.4.0/24、172.16.0.0/16](images/q05.jpg)

*Q5 exhibit：A 连 192.168.25.0/24、172.20.0.0/16；B 连 172.18.0.0/16；A–B 链路 192.168.13.0/24，B–C 链路 192.168.12.0/24；C 连 192.168.4.0/24、172.16.0.0/16（Final Review Q5）*

**5. Router A and Router B have been correctly configured to use RIP and all interfaces are up/up. RIP is then configured on Router C: RouterC(config)# router rip / RouterC(config-router)# network 192.168.4.0 / RouterC(config-router)# network 172.16.0.0. If no additional routing is configured, what will be the result?**

- A. Networks 192.168.12.0/24, 192.168.4.0/24, and 172.16.0.0/16 will be unreachable from Router A.
- B. Router A will have no knowledge of network 192.168.12.0/24, but will have routes to networks 192.168.4.0/24 and 172.16.0.0/16.
- C. All networks shown in the graphic will be reachable by Router A, Router B, and Router C.
- D. Networks 192.168.4.0/24 and 172.16.0.0/16 will be unreachable from Router A and Router B.

> **答案：D**
>
> **D**。关键是 C **漏写了 `network 192.168.12.0`**，而 192.168.12.0 正好是 C 连向 B 的那条链路。
>
> Lec 2 Slide 8：`network` 命令匹配到一个接口后，RIP 在这个接口上做三件事——**发更新、收更新、通告这个接口的网段**。C 没有 `network 192.168.12.0`，所以 C 的 S 口（192.168.12.x）：
>
> 1. **不发** RIP 更新 → C 知道的 192.168.4.0 和 172.16.0.0 传不到 B，自然也传不到 A；
> 2. **不收** RIP 更新 → C 也学不到 A、B 那边的网络；
> 3. **不通告** 192.168.12.0。但 B 自己直连 192.168.12.0，B 配对了，会把它告诉 A。
>
> 所以：A 和 B 都**没有** 192.168.4.0、172.16.0.0 → **D**。
>
> - A：错在 192.168.12.0。A 能从 B 学到它（B 直连、B 配置正确）。
> - B：正好说反。
> - C：C 的两个 LAN 传不出去。
>
> 下面的模拟器里，可以给 C 补上 `network 192.168.12.0`，看 A、B 的路由表多出哪两行。
>
> *（网页版此处可交互：给每台路由器勾选 / 输入 network 命令、改等价路径上限，看哪些接口跑 RIP、路由表收敛成什么样；下面是预设的结果）*
>
> **Final Review Q5：C 漏了 192.168.12.0**（网段来自题目的图；接口地址 .1 / .2 / .254 是我设的。A、B 的 network 命令写全（题目说它们 correctly configured），C 只写了题目给的两条。）
>
> | 路由器 | network 命令                                                   | 跑 RIP 的接口                                                 | 没跑 RIP 的接口        |
> | --- | ------------------------------------------------------------ | --------------------------------------------------------- | ----------------- |
> | A   | network 192.168.25.0；network 172.20.0.0；network 192.168.13.0 | Fa0/0 192.168.25.254、Fa0/1 172.20.0.254、S0/0 192.168.13.1 | —                 |
> | B   | network 192.168.13.0；network 172.18.0.0；network 192.168.12.0 | S0/0 192.168.13.2、Fa0/0 172.18.0.254、S0/1 192.168.12.1    | —                 |
> | C   | network 192.168.4.0；network 172.16.0.0                       | Fa0/0 192.168.4.254、Fa0/1 172.16.0.254                    | S0/0 192.168.12.2 |
>
> ```text
> A#show ip route
> C    172.20.0.0/16 is directly connected, Fa0/1
> C    192.168.13.0/24 is directly connected, S0/0
> C    192.168.25.0/24 is directly connected, Fa0/0
> R    172.18.0.0/16 [120/1] via 192.168.13.2, S0/0
> R    192.168.12.0/24 [120/1] via 192.168.13.2, S0/0
>
> B#show ip route
> C    172.18.0.0/16 is directly connected, Fa0/0
> C    192.168.12.0/24 is directly connected, S0/1
> C    192.168.13.0/24 is directly connected, S0/0
> R    172.20.0.0/16 [120/1] via 192.168.13.1, S0/0
> R    192.168.25.0/24 [120/1] via 192.168.13.1, S0/0
>
> C#show ip route
> C    172.16.0.0/16 is directly connected, Fa0/1
> C    192.168.4.0/24 is directly connected, Fa0/0
> C    192.168.12.0/24 is directly connected, S0/0
> ```
>
> **C 没有 192.168.25.0**：A 的 Fa0/0 跑着 RIP，但更新传不过来（路上有一段链路两端没同时启用 RIP）
>
> **C 没有 172.20.0.0**：A 的 Fa0/1 跑着 RIP，但更新传不过来（路上有一段链路两端没同时启用 RIP）
>
> **C 没有 192.168.13.0**：A 的 S0/0 跑着 RIP，但更新传不过来（路上有一段链路两端没同时启用 RIP）；B 的 S0/0 跑着 RIP，但更新传不过来（路上有一段链路两端没同时启用 RIP）
>
> **C 没有 172.18.0.0**：B 的 Fa0/0 跑着 RIP，但更新传不过来（路上有一段链路两端没同时启用 RIP）
>
> **A、B 没有 192.168.4.0**：C 的 Fa0/0 跑着 RIP，但更新传不过来（路上有一段链路两端没同时启用 RIP）
>
> **A、B 没有 172.16.0.0**：C 的 Fa0/1 跑着 RIP，但更新传不过来（路上有一段链路两端没同时启用 RIP）
>
> **Q5 修好：C 补上 network 192.168.12.0**（网段来自题目的图；接口地址 .1 / .2 / .254 是我设的。A、B 的 network 命令写全（题目说它们 correctly configured），C 只写了题目给的两条。）
>
> | 路由器 | network 命令                                                   | 跑 RIP 的接口                                                 | 没跑 RIP 的接口 |
> | --- | ------------------------------------------------------------ | --------------------------------------------------------- | ---------- |
> | A   | network 192.168.25.0；network 172.20.0.0；network 192.168.13.0 | Fa0/0 192.168.25.254、Fa0/1 172.20.0.254、S0/0 192.168.13.1 | —          |
> | B   | network 192.168.13.0；network 172.18.0.0；network 192.168.12.0 | S0/0 192.168.13.2、Fa0/0 172.18.0.254、S0/1 192.168.12.1    | —          |
> | C   | network 192.168.4.0；network 172.16.0.0；network 192.168.12.0  | S0/0 192.168.12.2、Fa0/0 192.168.4.254、Fa0/1 172.16.0.254  | —          |
>
> ```text
> A#show ip route
> C    172.20.0.0/16 is directly connected, Fa0/1
> C    192.168.13.0/24 is directly connected, S0/0
> C    192.168.25.0/24 is directly connected, Fa0/0
> R    172.16.0.0/16 [120/2] via 192.168.13.2, S0/0
> R    172.18.0.0/16 [120/1] via 192.168.13.2, S0/0
> R    192.168.4.0/24 [120/2] via 192.168.13.2, S0/0
> R    192.168.12.0/24 [120/1] via 192.168.13.2, S0/0
>
> B#show ip route
> C    172.18.0.0/16 is directly connected, Fa0/0
> C    192.168.12.0/24 is directly connected, S0/1
> C    192.168.13.0/24 is directly connected, S0/0
> R    172.16.0.0/16 [120/1] via 192.168.12.2, S0/1
> R    172.20.0.0/16 [120/1] via 192.168.13.1, S0/0
> R    192.168.4.0/24 [120/1] via 192.168.12.2, S0/1
> R    192.168.25.0/24 [120/1] via 192.168.13.1, S0/0
>
> C#show ip route
> C    172.16.0.0/16 is directly connected, Fa0/1
> C    192.168.4.0/24 is directly connected, Fa0/0
> C    192.168.12.0/24 is directly connected, S0/0
> R    172.18.0.0/16 [120/1] via 192.168.12.1, S0/0
> R    172.20.0.0/16 [120/2] via 192.168.12.1, S0/0
> R    192.168.13.0/24 [120/1] via 192.168.12.1, S0/0
> R    192.168.25.0/24 [120/2] via 192.168.12.1, S0/0
> ```

**6. Based on this partial output of the show ip route command, which routing protocol is configured on the router? R 172.16.3.0/24 \[120/3] via 172.16.2.2, 00:00:27, Serial0/0**

- A. RIP
- B. EIGRP
- C. OSPF
- D. IGP
- E. BGP

> **答案：A**
>
> **A. RIP**。三条线索都指向 RIP：
>
> | 片段               | 意思                                              |
> | ---------------- | ----------------------------------------------- |
> | `R`              | 路由来源的代码：R = RIP（C 直连、S 静态、D EIGRP、O OSPF、B BGP） |
> | `[120/3]`        | \[AD / metric]：**120 = RIP 的默认 AD**，3 = 3 跳     |
> | `via 172.16.2.2` | 下一跳路由器的 IP                                      |
> | `00:00:27`       | 27 秒前收到这条路由的更新（RIP 30 秒一次）                      |
> | `Serial0/0`      | 出接口                                             |
>
> - D：IGP 是一个**类别**（AS 内部协议），RIP、EIGRP、OSPF 都是 IGP，不是一个具体协议。
> - EIGRP 的行是 `D … [90/…]`，OSPF 是 `O … [110/…]`，BGP 是 `B … [20/…]`。

**8. Which statements are true regarding the command ip route 172.16.1.0 255.255.255.0 172.16.2.1? I. This command is used to set up a static route. II. This command is used to set up a default route. III. This command is entered from global configuration mode. IV. All packets intended for network 172.16.1.0 will be sent to gateway 172.16.2.1. V. All packets intended for network 172.16.2.1 will be sent to gateway 172.16.1.0. Which three options are correct?**

- A. I, II and III
- B. I, II and VI
- C. II, III and V
- D. I, III and IV
- E. I, IV and V

> **答案：D**
>
> **D：I、III、IV**。拆开读这条命令：
>
> ```
> ip route   172.16.1.0     255.255.255.0   172.16.2.1
> 命令       目的网络        掩码             下一跳（gateway）
> ```
>
> - I ✅：`ip route` 就是配**静态路由**（Lec 1 Slide 10）。
> - II ❌：默认路由的目的网络和掩码都是 0：`ip route 0.0.0.0 0.0.0.0 <下一跳>`。这条有具体目的网络，所以不是默认路由。
> - III ✅：在全局配置模式 `Router(config)#` 下输入。
> - IV ✅：去 172.16.1.0/24 的包都交给 172.16.2.1。
> - V ❌：把目的网络和下一跳的位置搞反了。
> - 选项 B 里的「VI」根本不存在，是干扰。

**9. Which prompt and command combination sets RIP as the routing protocol?**

- A. Router# rip
- B. Router# router rip
- C. Router(config)# rip
- D. Router(config)# router rip

> **答案：D**
>
> **D**。Lec 2 Slide 6：`Router(config)#router rip` 开启 RIP 进程，提示符变成 `Router(config-router)#`，接着才写 `network`。
>
> - `Router#` 是特权模式，只能 `show`、`debug`、`ping`、`configure terminal`，不能改配置 → A、B 错。
> - 命令是 `router rip`，不是 `rip` → A、C 错。

**10. What can be concluded about the routing process on a router if the commands router rip and network 192.5.5.0 have been issued? (Choose three.)**

- A. A distance vector routing protocol was used.
- B. A link-state routing protocol was used.
- C. Routing updates will broadcast every 30 seconds.
- D. Routing updates will broadcast every 90 seconds.
- E. Hop count is the metric used for route selection.
- F. Bandwidth, load, delay, and reliability are the metrics used for route selection.

> **答案：A、C、E**
>
> **A、C、E**。Lec 2 Slide 4 的 RIP 四个关键特点，背下来：
>
> 1. **distance-vector** 路由协议 → A ✅、B ❌
> 2. **hop count** 是 metric → E ✅
> 3. hop count **超过 15** 就丢（16 = 不可达）
> 4. 默认**每 30 秒广播**一次更新 → C ✅、D ❌（90 秒是 IGRP 的更新周期）
>
> - F：带宽、负载、延迟、可靠性是 **IGRP / EIGRP** 的复合 metric（EIGRP 默认只用带宽和延迟）。

**11. How does a router know of paths to destination networks? (Choose two.)**

- A. inspection of the destination IP address in data packets
- B. ARP requests from connected routers
- C. manual configuration of routes
- D. updates from other routers
- E. DHCP information broadcasts
- F. updates from the SMTP management information base

> **答案：C、D**
>
> **C、D**。Lec 1 Slide 8「3 Ways to Learn Paths」：
>
> | 方式            | 谁做              | 对应选项                             |
> | ------------- | --------------- | -------------------------------- |
> | Static route  | 管理员手工配          | **C** manual configuration       |
> | Default route | 管理员手工配（特殊的静态路由） | **C**                            |
> | Dynamic route | 路由器从其他路由器的更新里学  | **D** updates from other routers |
>
> （另外，接口配好 IP 并且 up 以后，直连网络自动进表，Lec 1 Slide 5。）
>
> - A：看包的目的 IP 是**查表**用的，不会因此学到新路。
> - B：ARP 是在本网段里「已知 IP 问 MAC」，学不到别的网络。
> - E：DHCP 给**主机**发 IP、掩码、网关。
> - F：SMTP 是发邮件的协议，MIB 是 SNMP 的东西，都是乱拼的干扰项。

---

## 4. ACL（Q12–Q24）

> **🎯 ACL 题先抓四件事**
>
> 1. **编号** → 类型：1–99 standard（只看源地址），100–199 extended（协议 + 源 + 目的 + 端口）。
> 2. **语法**：standard = `access-list 编号 permit|deny 源 [通配符]`；extended = `access-list 编号 permit|deny 协议 源 通配符 [端口] 目的 通配符 [端口]`。
> 3. **逻辑**：从上往下比，**第一条匹配的就执行**，后面不看；全都不匹配 → 最后一条看不见的 **deny any**。
> 4. **位置**：standard 放**离目的地最近**，extended 放**离源最近**；用 `ip access-group 编号 in|out` 在**接口模式**挂上去。
>
> 不熟的先看 [ACL 复习](../final-3-acl/)。

![Q12 exhibit：Router A（fa0/0 接 192.5.5.0 Net，s0/0）— Router B（s0/1，fa0/0 接 210.93.105.0 Net）](images/q12.jpg)

*Q12 exhibit：Router A（fa0/0 接 192.5.5.0 Net，s0/0）— Router B（s0/1，fa0/0 接 210.93.105.0 Net）（Final Review Q12）*

**12. Create a standard ACL that will deny traffic from 192.5.5.25 to the 210.93.105.0 network but will allow traffic from all other hosts. (Choose two.)**

- A. Router(config)# access-list 22 deny 192.5.5.25 0.0.0.0
- B. Router(config)# access-list 22 deny host 192.5.5.25 0.0.0.0 / Router(config)# access-list 22 permit any any
- C. Router(config)# access-list 22 deny 192.5.5.25 0.0.0.0 / Router(config)# access-list 22 permit any
- D. Router(config)# access-list 22 deny host 192.5.5.25 / Router(config)# access-list 22 permit any
- E. Router(config)# access-list 22 deny 192.5.5.0 0.0.0.255 / Router(config)# access-list 22 permit any

> **答案：C、D**
>
> **C、D**。两条要求：挡**一台**主机 192.5.5.25，**其他所有人放行**。
>
> - 挡一台主机有两种等价写法：`192.5.5.25 0.0.0.0`（通配符全 0 = 每一位都要一样）或 `host 192.5.5.25`。→ C、D 的第一行都对。
> - 「其他所有人放行」必须写出来：`permit any`。不写的话，最后那条看不见的 **implicit deny any** 会把所有人挡掉。→ C、D 的第二行都对。
>
> 错的：
>
> - A：只有 deny，没有 permit → 所有流量都被 implicit deny 挡掉。
> - B：`host` 已经代表 0.0.0.0，后面再写 0.0.0.0 多了一个参数；`permit any any` 是 extended 的写法（源 any、目的 any），standard 只认一个地址 → 两行都是语法错误。
> - E：`192.5.5.0 0.0.0.255` 是整个 192.5.5.0 网段，把其他主机也挡了。
>
> 这四个选项都可以在 [ACL 复习 §9](../final-3-acl/#9--final-review-的四张拓扑在模拟器里重放) 的模拟器里挂到 B fa0/0 out 上跑一遍。

**13. Where should a standard access control list be placed?**

- A. close to the source
- B. close to the destination
- C. on an Ethernet port
- D. on a serial port

> **答案：B**
>
> **B**。Lec 4 Slide 55：*Standard ACLs — locate the ACL as close as possible to the packet's destination. Extended ACLs — as close as possible to the packet's source.*
>
> **为什么**：standard ACL **只看源地址**。如果放在离源近的地方，「挡 X 去 Y」会变成「X 哪儿都去不了」，误伤 X 去其他地方的正常流量。放到离目的地最近，只有真正去 Y 的包才会经过它。Extended 能同时看源和目的，不会误伤，就放在离源近的地方，被拒的包一出门就丢掉，不浪费后面链路的带宽。
>
> - C、D：接口类型（以太网口 / 串口）不是判断标准。

**14. The following commands were entered on a router: access-list 2 deny 172.16.5.24 / access-list 2 permit any. What can be concluded about this set of commands?**

- A. The access list statements are misconfigured.
- B. All nodes on 172.16.0.0 will be denied access when these statements are applied.
- C. The default wildcard mask, 0.0.0.0 is assumed.
- D. The default wildcard mask 255.255.255.255 is assumed.

> **答案：C**
>
> **C**。Standard ACL 里**可以省略通配符**，省略时默认 **0.0.0.0**，也就是只匹配 172.16.5.24 这一台（Lec 4 Slide 37）。所以这两行的意思是：挡 172.16.5.24，其他都放行。
>
> - A：写法完全合法。
> - B：只挡一台，不是整个 172.16.0.0。
> - D：255.255.255.255 = 每一位都不比 = any，正好相反。
>
> 注意：只有 **standard** 能省略通配符；extended 的地址后面必须写通配符，或者用 `host` / `any`。

**15. ACL statements operate in sequential, logical order. If a condition match is true, the rest of the ACL statements are not checked. If all of the ACL statements are unmatched, what happens to the packet?**

- A. The packets will be placed in a buffer and forwarded when the ACL is removed.
- B. The packets will be sent to the source with an error notification message.
- C. The implicit permit any statement placed at the end of the list will allow the packets to flow through uninhibited.
- D. The implicit deny any statement placed at the end of the list will cause the packets to be dropped.

> **答案：D**
>
> **D**。Lec 4 Slide 57：*There is an implicit deny any at the end of all access lists.* 每个 ACL 末尾都有一条看不见的 `deny any`，一条都没匹配上的包会被丢掉。
>
> - C：没有 implicit permit。这正是最常见的错误「Failure to enter a permit statement」（Slide 59）。
> - B：Slide 58 说路由器会给发送者回一个 ICMP host unreachable，但这是附带的通知，题目问的是包的结局：被丢弃。B 说「包被送回源」也不对。
> - A：路由器不会缓存被拒的包。

**16. Choose the command that will correctly configure a standard ACL.**

- A. Router# access-list 10 permit any
- B. Router# access-list 101 permit any
- C. Router(config)# access-list 10 permit any
- D. Router(config)# access-list 101 permit any
- E. Router(config)# access-list 10 permit any any

> **答案：C**
>
> **C**。三个条件同时满足：**全局配置模式** `(config)#`、**编号 1–99**、**只写一个地址**。
>
> - A、B：`Router#` 是特权模式，不能配置。
> - D：101 是 extended 编号，extended 要写协议和目的地址（`access-list 101 permit ip any any`）。
> - E：standard 不能写两个地址。

**17. Choose the commands that will correctly configure a standard ACL. (Choose two.)**

- A. Router(config)# access-list 97 permit host 192.5.5.1
- B. Router(config)# access-list 32 permit 210.93.105.3 0.0.0.0
- C. Router(config)# access-list 148 permit 201.100.11.2 0.0.0.0
- D. Router(config)# access-list 107 permit host 192.5.5.1 213.45.27.0 0.0.0.255 eq 23
- E. Router(config)# access-list 10 permit tcp 192.5.5.1 0.0.0.255 201.100.11.0 0.0.0.255 eq 80

> **答案：A、B**
>
> **A、B**：编号在 1–99，只有一个源地址（`host X` 或 `X 0.0.0.0`）。
>
> - C：148 是 extended 编号，但后面是 standard 的写法 → 编号和写法对不上。
> - D：107 是 extended，但没写协议（tcp）；而且这根本不是 standard。
> - E：10 是 standard 编号，却写了协议、目的地址和端口。

![Q18–Q19 exhibit：Router1（E0 接 192.168.1.0，S0）— Router2（S1，E0 接 192.168.2.0）；ACL：access-list 10 deny 192.168.1.0 0.0.0.255 / access-list 10 permit any](images/q19.jpg)

*Q18–Q19 exhibit：Router1（E0 接 192.168.1.0，S0）— Router2（S1，E0 接 192.168.2.0）；ACL：access-list 10 deny 192.168.1.0 0.0.0.255 / access-list 10 permit any（Final Review Q18–19）*

课件里 Q18 只有这张图，题干在 Q19。

**19. Select the commands that will apply the ACL in the diagram to filter traffic going to the 192.168.2.0 network.**

- A. Router1# configure terminal / Router1(config)# access-list 10 in E0
- B. Router1(config)# interface ethernet 0 / Router1(config-if)# access-list 10 in
- C. Router2(config)# interface s1 / Router2(config-if)# ip access-group 10 out
- D. Router2(config)# interface ethernet 0 / Router2(config-if)# ip access-group 10 out
- E. Router1(config)# interface ethernet 0 / Router1(config-if)# ip access-group 10 out
- F. Router2# configure terminal / Router2(config)# access-group 10 out

> **答案：D**
>
> **D**。分三步想：
>
> 1. **哪台路由器**：ACL 10 是 standard（只看源）→ 放离目的地 192.168.2.0 最近 → **Router2**。
> 2. **哪个接口、哪个方向**：去 192.168.2.0 的包从 Router2 的 **E0 出去** → `E0 out`。
> 3. **命令**：先 `interface ethernet 0` 进接口模式，再 `ip access-group 10 out`。
>
> 错的：
>
> - A、B、F：挂 ACL 的命令只有 `ip access-group`，而且必须在**接口模式**下打。`access-list 10 in` 是乱写的。
> - C：Router2 S1 out 管的是 Router2 **发回 Router1** 的包，源是 192.168.2.x，根本碰不到 deny；去 192.168.2.0 的包不从 S1 出去。
> - E：Router1 E0 out 管的是送进 192.168.1.0 的包，同样碰不到。

**20. The router IOS tests each condition statement in an ACL in sequence. Once a match is made, which of the following occurs? (Choose two.)**

- A. The entire ACL must be deleted and recreated.
- B. The accept or reject action is performed.
- C. The packet is forwarded to the next hop.
- D. The remaining ACL statements are not checked.
- E. The router goes through the list again to verify that a match has been made.

> **答案：B、D**
>
> **B、D**：**first match**。匹配上的那一条决定 permit 还是 deny（B），后面的语句都不再看（D）。
>
> - A：「编号 ACL 改不了，只能整个删掉重建」是 Slide 57 的另一条规则，讲的是**修改 ACL**，和匹配无关。
> - C：匹配到的是 deny 的话包会被丢，不一定转发。
> - E：不会再查一遍。

**21. Which of the following commands will correctly configure an extended ACL? (Choose two).**

- A. Router(config)# access-list 18 permit tcp host 192.168.73.3 eq 25
- B. Router(config)# access-list 102 permit tcp 10.43.0.0 0.0.255.255 any eq 80
- C. Router(config)# access-list 187 permit tcp host 192.168.42.34 172.29.0.0 0.0.255.255 eq 23
- D. Router(config)# access-list 99 permit host 10.217.32.3
- E. Router(config)# access-list 128 permit tcp host 192.168.100.31 eq 23

> **答案：B、C**
>
> **B、C**。Extended 的顺序：**编号 100–199 → permit / deny → 协议 → 源 + 通配符 → \[源端口] → 目的 + 通配符 → \[目的端口]**。
>
> | 选项 | 编号    | 协议  | 源                  | 目的            | 端口    | 结论                           |
> | -- | ----- | --- | ------------------ | ------------- | ----- | ---------------------------- |
> | A  | 18 ❌  | tcp | host …             | **缺**         | eq 25 | 编号是 standard，也缺目的            |
> | B  | 102 ✅ | tcp | 10.43.0.0/16       | any           | eq 80 | ✅                            |
> | C  | 187 ✅ | tcp | host 192.168.42.34 | 172.29.0.0/16 | eq 23 | ✅                            |
> | D  | 99 ❌  | —   | host …             | —             | —     | 合法的 **standard**，不是 extended |
> | E  | 128 ✅ | tcp | host …             | **缺**         | eq 23 | 缺目的地址，`eq 23` 被当成了源端口        |

![Q22 exhibit：Sales（S0/0 接 ISP，Fa0/1 接 192.0.2.0/24，Fa0/0）— Payroll（Fa0/0，Fa0/1 接 172.29.7.0/24）](images/q22.jpg)

*Q22 exhibit：Sales（S0/0 接 ISP，Fa0/1 接 192.0.2.0/24，Fa0/0）— Payroll（Fa0/0，Fa0/1 接 172.29.7.0/24）（Final Review Q22）*

**22. access-list 26 deny host 192.0.2.63 / access-list 26 permit any has been created to prevent traffic from the 192.0.2.63 host on the Sales LAN from accessing servers and hosts on the Payroll LAN. Which group of commands will properly place the access list so that only the host on the Sales LAN is denied access to the 172.29.7.0 network but all other traffic is permitted?**

- A. Payroll(config)# interface s0/0 / Payroll(config-if)# ip access-group 26 out
- B. Payroll(config)# interface fa0/0 / Payroll(config-if)# ip access-group 26 out
- C. Sales(config)# interface fa0/0 / Sales(config-if)# ip access-group 26 in
- D. Sales(config)# interface fa0/0 / Sales(config-if)# ip access-group 26 out

> **答案：D**
>
> **D. Sales fa0/0 out**。
>
> 先找「课本最佳位置」：standard → 离目的地 172.29.7.0 最近 → **Payroll fa0/1 out**。但选项里**没有**这个，所以要逐个看哪个选项能做到「只挡 .63 去 Payroll LAN，其他都放」：
>
> | 选项                    | 这个接口这个方向管的是哪些包                        | .63 → Payroll | .63 → ISP | 结论 |
> | --------------------- | ------------------------------------- | ------------- | --------- | -- |
> | A Payroll s0/0 out    | Payroll **没有 s0/0**（图上只有 Fa0/0、Fa0/1） | —             | —         | ❌  |
> | B Payroll fa0/0 out   | Payroll → Sales 方向，源是 172.29.7.x      | 挡不到           | —         | ❌  |
> | C Sales fa0/0 in      | 从 Payroll 进 Sales 的包，方向反了             | 挡不到           | —         | ❌  |
> | **D Sales fa0/0 out** | 从 Sales 发往 Payroll 的包                 | **挡住**        | 不经过这里，放行  | ✅  |
>
> Sales fa0/0 out 只影响往 Payroll 那边走的包，.63 去 Internet 走 S0/0，不受影响，满足题目。

![Q23 exhibit：show running-config：interface Serial0/1 上有 ip access-group 99 in；access-list 99 deny 10.213.177.76 / access-list 99 permit any](images/q23.jpg)

*Q23 exhibit：show running-config：interface Serial0/1 上有 ip access-group 99 in；access-list 99 deny 10.213.177.76 / access-list 99 permit any（Final Review Q23）*

**23. What can be concluded from the output shown in the exhibit? (Choose three.)**

- A. This is a standard IP access list.
- B. This is an extended IP access list.
- C. The keyword host is implied in the command line access-list 99 deny 10.213.177.76.
- D. The wildcard mask must be configured for this access list to function properly.
- E. Host 10.213.177.100 will be allowed access to the Serial0/1 interface.

> **答案：A、C、E**
>
> **A、C、E**。
>
> - A ✅：编号 99 在 1–99 → standard。
> - C ✅：省略通配符 = 0.0.0.0 = 等于写了 `host 10.213.177.76`（和 Q14 同一个知识点）。
> - E ✅：10.213.177.100 不是 .76，第一行不匹配，第二行 `permit any` 匹配 → 允许从 Serial0/1 进来。
> - B ❌：99 不是 extended。
> - D ❌：standard 的通配符可以不写。
>
> 顺便读一下 exhibit：`ip access-group 99 in` 写在 `interface Serial0/1` 下面 → ACL 99 挂在 S0/1 的**入**方向，检查**进入** S0/1 的包。

![Q24 exhibit：Limerick（Fa0/1 接 172.20.123.0/24，Fa0/0 接 172.19.123.0/24，S0/0）— Shannon（S0/0，S0/1 接 Internet 198.18.25.0/24，Fa0/0 接 192.0.2.0/24）](images/q24.jpg)

*Q24 exhibit：Limerick（Fa0/1 接 172.20.123.0/24，Fa0/0 接 172.19.123.0/24，S0/0）— Shannon（S0/0，S0/1 接 Internet 198.18.25.0/24，Fa0/0 接 192.0.2.0/24）（Final Review Q24）*

**24. Hosts from the Limerick LAN are not allowed access to the Shannon LAN but should be able to access the Internet. Which set of commands will create a standard ACL that will apply to traffic on the Shannon router interface Fa0/0 implementing this security?**

- A. access-list 42 deny 172.19.123.0 0.0.0.255 192.0.2.0 0.0.0.255 / access-list 42 permit any
- B. access-list 56 deny 172.19.123.0 0.0.0.255 / access-list 56 permit any
- C. access-list 61 deny 172.19.123.0 0.0.0.0 / access-list 61 permit any
- D. access-list 87 deny ip any 192.0.2.0 0.0.0.255 / access-list 87 permit ip any

> **答案：B**
>
> **B**。
>
> 1. **Limerick LAN 是哪个网段**：图上 Limerick 下面接的是 **Network 172.19.123.0/24**（Fa0/0 那边）。
> 2. **掩码 → 通配符**：/24 = 255.255.255.0 → 通配符 = 255.255.255.255 − 255.255.255.0 = **0.0.0.255**。
> 3. **Standard 的写法**：只写源 → `access-list 56 deny 172.19.123.0 0.0.0.255`，再 `permit any`。
> 4. 挂在 Shannon Fa0/0 **out**（往 Shannon LAN 发出去的方向）：Limerick 去 Shannon LAN 被挡；去 Internet 从 S0/1 出去，不经过 Fa0/0，不受影响。
>
> 错的：
>
> - A：42 是 standard 编号，却写了目的地址。
> - C：通配符 0.0.0.0 只匹配 172.19.123.0 这**一个地址**（网络号本身，没有主机用它），真正的主机一个也挡不住。
> - D：87 是 standard 编号，却写了协议 ip 和目的地址；`permit ip any` 也缺目的地址。

---

## 5. VLAN（Q25–Q28）

**25. If two 12-port hubs are connected to a switch that has three VLANs configured, how many bridging tables will the switch maintain?**

- A. 1
- B. 2
- C. 3
- D. 12
- E. 36

> **答案：C**
>
> **C. 3**。Lec 5 Slide 6：*The switch maintains a separate switching table for each VLAN.* 一个 VLAN 一张表，3 个 VLAN → 3 张。
>
> **Bridging table 是什么**：bridge（网桥）是最早的二层设备，按 MAC 地址决定帧往哪个端口走；交换机就是「端口很多的网桥」(multiport bridge)。所以 bridging table = switching table = MAC address table = CAM table，都是「MAC 地址 → 端口」这张表。
>
> - **Hub 不影响答案**：hub 是一层设备，没有表、不懂 VLAN，只是把信号从所有口转出去。两个 12 口 hub 的 24 个端口数量是干扰信息。
> - D、E（12、36）：表的数量和端口数无关。

![Q26 exhibit：Switch1 和 Switch2 相连，每台交换机下面一台 VLAN1 主机、一台 VLAN2 主机；host A 在 Switch1 的 VLAN1；Switch2 接路由器 e0](images/q26.jpg)

*Q26 exhibit：Switch1 和 Switch2 相连，每台交换机下面一台 VLAN1 主机、一台 VLAN2 主机；host A 在 Switch1 的 VLAN1；Switch2 接路由器 e0（Final Review Q26）*

**26. Host A on VLAN1 has sent a message requesting the MAC address of its default gateway. Which of the following network hosts will process this message?**

- A. The message will be seen by the hosts on VLAN1 and VLAN2.
- B. The message will be seen only by the hosts connected to Switch1.
- C. The message will be seen only by the hosts connected to VLAN1 on Switch1.
- D. The message will be seen by the hosts connected to VLAN1 on Switch1 and Switch2.
- E. The message will only be seen by router interface e0.

> **答案：D**
>
> **D**。
>
> 1. 「requesting the MAC address of its default gateway」= **ARP request**，是**广播**（目的 MAC FF-FF-FF-FF-FF-FF）。
> 2. Lec 5 Slide 3、9：一个 VLAN = 一个广播域，广播只在**本 VLAN** 里泛洪，VLAN2 的主机收不到 → A 错。
> 3. 两台交换机相连，连线带着 VLAN1 的流量，所以 Switch2 上的 VLAN1 主机**也**收到 → B、C 错。
> 4. E 错：广播会到达本 VLAN 里所有设备，不只是路由器。路由器 e0 在 VLAN1 里也会收到，并且回 ARP reply，但题目问的是「谁会看到」。

![Q27 exhibit：两台交换机之间一条 Trunk，每台交换机各有 VLAN1、VLAN2、VLAN3](images/q27.jpg)

*Q27 exhibit：两台交换机之间一条 Trunk，每台交换机各有 VLAN1、VLAN2、VLAN3（Final Review Q27）*

**27. If trunking were not used in the network shown in the graphic, how many links would be required to carry the traffic for all the VLANs between the switches?**

- A. 1
- B. 2
- C. 3
- D. 4

> **答案：C**
>
> **C. 3**。没有 trunk 时，交换机之间的每根线都是 **access link，只能属于一个 VLAN**（Lec 5 Slide 5：each switch port can be assigned to only one VLAN），所以 3 个 VLAN 要 3 根线。用了 trunk，一根线带所有 VLAN，靠帧里的 **VLAN tag**（ISL 或 802.1Q）区分（板书 p.2）。

![Q28 exhibit：ACC-1（VLAN1、2、3）的 Fa0/23 连 ACC-2（VLAN1、3、4）的 Fa0/23](images/q28.jpg)

*Q28 exhibit：ACC-1（VLAN1、2、3）的 Fa0/23 连 ACC-2（VLAN1、3、4）的 Fa0/23（Final Review Q28）*

**28. How should an administrator configure the ports on switches ACC-1 and ACC-2 to allow hosts on the same VLAN to communicate across the two switches?**

- A. as trunks
- B. as access ports
- C. as channels
- D. as inter-VLAN ports
- E. as bridge ports

> **答案：A**
>
> **A. trunks**。两台交换机共同的 VLAN 有 **VLAN1 和 VLAN3** 两个，一根线要带多个 VLAN → 两端的 Fa0/23 都设成 trunk：`switchport mode trunk`。
>
> - B：access 口只属于一个 VLAN，只能带一个。
> - C：channel（EtherChannel）是把几根线捆成一根，不解决多 VLAN 问题。
> - D、E：没有这种端口类型。

---

## 6. PAT（Q29）

**29. A company was issued 207.48.12.8/29 as its registered address from its ISP. Which of the following is a solution that will allow Internet access to 300 employees simultaneously?**

- A. VLSM to further subnet the registered address and create more IP addresses
- B. normal subnetting on the Class C network and address the host
- C. RFC 1918 and port address translation
- D. this is an impossible scenario because there are not enough addresses

> **答案：C**
>
> **C**。
>
> 1. /29 有多少个地址：2^(32−29) = **8 个**，去掉网络地址和广播地址，**6 个可用**公网地址。
> 2. 300 人同时上网，6 个公网地址显然不够一人一个。
> 3. 解决：内部用 **RFC 1918 私有地址**（10.0.0.0/8、172.16.0.0–172.31.0.0、192.168.0.0/16），出口做 **PAT（overload）**：很多私有地址共用一个公网地址，靠**不同的源端口号**区分（Lec 6 Slide 23；板书：one public → 4,000 private）。一个公网 IP 理论上能区分 6 万多个端口，300 人绰绰有余。
>
> - A、B：子网划分只是把 8 个地址**切小块**，地址总数不会变多。
> - D：有 PAT 就不是 impossible。

---

## 7. 答案速查表

| 题  | 答案          | 题     | 答案  | 题  | 答案                |
| -- | ----------- | ----- | --- | -- | ----------------- |
| 1  | B           | 11    | C、D | 21 | B、C               |
| 2  | B、C、D       | 12    | C、D | 22 | D                 |
| 3  | C           | 13    | B   | 23 | A、C、E             |
| 4  | D（RTP）      | 14    | C   | 24 | B                 |
| 5  | D           | 15    | D   | 25 | C（3）              |
| 6  | A（RIP）      | 16    | C   | 26 | D                 |
| 7  | D（EIGRP）    | 17    | A、B | 27 | C（3）              |
| 8  | D（I、III、IV） | 18–19 | D   | 28 | A（trunks）         |
| 9  | D           | 20    | B、D | 29 | C（RFC 1918 + PAT） |
| 10 | A、C、E       |       |     |    |                   |

> **💡 做完以后**
>
> 错得多的那一块回到对应的复习页：[路由](../final-2-routing/) · [ACL](../final-3-acl/) · [VLAN + NAT](../final-4-vlan-nat/) · [命令大全](../final-5-commands/)；简答 / 画图题去 [简答题练习](../final-6-sa/)。

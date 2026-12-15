---
title:
  en: "Final Review · The Whole Course on One Page, Following the Final Guide (ISOM 5190)"
  zh: "期末完全讲解 · 只看这一页（按 Final Guide，ISOM 5190）"
summary:
  en: "Everything needed for the ISOM 5190 final on one page, in the order of Prof. Dias's final exam guide: six Modules, 34 bullets. Each bullet explains what to understand and why, cites the slides, adds what Percy said in the 9 Dec review class (with recording timestamps), and puts the matching review questions (all 29 MCQs, interactive) and short-answer practice right underneath, with simulators to try. Ends with the open-book lookup tables, answer key and a self-check list. Lec 1 is examined only on static and default routes; labs are not examined."
  zh: "期末要用的全部内容放在这一页，完全按老师 Final Exam Guide 的顺序：6 个 Module、34 个 bullet。每一条讲清「懂什么、为什么」，标出课件页码，加上 12 月 9 日复习课录播里 Percy 讲的例子（带时间点），对应的 review 选择题（29 题全在，可直接点）和简答题就放在下面，再配模拟器动手试。最后是开卷查表、答案速查和自测清单。Lec 1 只考静态 / 默认路由；Lab 不考。"
week: 0
date: 2026-12-09
tags: [FinalReview, StudyPath, Static Route, RIP, EIGRP, ACL, VLAN, NAT, PAT]
---
# 期末完全讲解 · 只看这一页

**主题：期末范围 = Final Guide 的 6 个 Module、34 个 bullet。这一页按 guide 的顺序从上往下讲，每个 bullet 一节；29 道 review 选择题和简答练习都插在对应的知识点下面。从头到尾过一遍，就复习完了。**

> 优先级：🔴 必考核心 · 🟡 需要理解 · 🟢 了解即可
>
> **范围**：只有 guide 列的 bullet + 29 道 review 题。**Lec 1 只考 Static and Default Route Configuration**；**Lab 1–6 不考**；OSPF、Lec 7–8 不考。复习课上 Percy 说 **ACL 题多、很重要**（录播 24:57、25:14、44:38），EIGRP 是另一个重点。
>
> **考法**：选择题 + 简答题（看图、写命令、填表）。**Open book**：Percy 说不用死背命令（录播 29:01）。所以这页每一条先讲「为什么」，能推出来就不用背；要查的数字集中在最后的 [开卷查表](#开卷查表)，打印版是本地的 `ISOM5190_cheatsheet.pdf`。

**每一节的固定格式**：**懂什么**（一句话）→ **为什么** → **课件**（页码）→ 🎥 **复习课怎么讲的**（录播时间点）→ **原题**（点选项作答）→ **简答练习** → **自测**。

> 🎥 录播时间点来自 12 月 9 日复习课（共 3 小时 20 分）**前 64 分钟**的同学整理稿：这 64 分钟 Percy 正好按 guide 把 6 个 Module 过了一遍；之后他计划讲选择题。录播里的拓扑例子都能在课件里找到（Lec 1 S11–12、Lec 2 S5、Lec 4 S38、S48、Lec 5 S14、Lec 6 S5、S21–22），课件图就放在对应的方框旁边；ACL 50 先 permit .10 的例子和 Waycross 的默认路由课件上没有，是老师口头讲的。

## 本页大纲

- **[0. 先备好两样工具：提示符、路由表代码](#0-先备好两样工具提示符路由表代码)**
- **[Module 1 · Static and Default Route Configuration](#module-1--static-and-default-route-configuration)**
- **[Module 2 · RIP Configuration · Administrative Distance](#module-2--rip-configuration--administrative-distance)**
- **[Module 3 · EIGRP 🔴 重点](#module-3--eigrp--重点)**
- **[Module 4 · ACL 🔴 重点](#module-4--acl--重点)**
- **[Module 5 · VLANs](#module-5--vlans)**
- **[Module 6 · Private Addressing · NAT · PAT](#module-6--private-addressing--nat--pat)**
- **[简答题答题模板](#简答题答题模板)**
- **[开卷查表](#开卷查表)**
- **[29 题答案速查](#29-题答案速查)**
- **[过完以后：自测清单](#过完以后自测清单)**

---

## 0. 先备好两样工具：提示符、路由表代码

这不是 guide 的 bullet，但 Q6、Q9、Q16、Q19 和所有写命令的简答题都靠它。

```
Router>                  User EXEC
  │ enable
Router#                  Privileged EXEC    → show ip route（只看不改）
  │ configure terminal（config t）
Router(config)#          Global config      → ip route · router rip · access-list
  ├ interface Ethernet0 → Router(config-if)#      → ip access-group N in|out
  └ router rip          → Router(config-router)#  → network <classful>
exit = 退一层 · end / Ctrl-Z = 回 Router#
```

**判断规则**：改「整台路由器」的东西（一条路由、一个路由协议、一张 ACL 清单）→ `(config)#`；改「某个接口」的东西（这个口用哪张 ACL）→ 先 `interface` 进去；只是看 → `Router#`。

**路由表代码**：`C` 直连 · `S` 静态 · `S*` 默认路由 · `R` RIP · `D` EIGRP（`O` OSPF 只出现在干扰项里）。方括号 `[AD/metric]`。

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

---

## Module 1 · Static and Default Route Configuration

**这一讲只考这一条。** 🎥 06:18 Percy 原话：这一章聚焦 Static and Default Route Configuration。Lec 1 其他内容（DV / LS 分类、AS、IGP / EGP）不在 guide 里，只在 Q7、Q10 的选项里出现，到 Module 2、3 顺带说。

### 1.1 🔴 Static and Default Route Configuration

**懂什么**：路由器天生只知道自己**直连**的网段（`C`）。不直连的网络有三种学法：管理员用 `ip route` 手工写（static）、用 `0.0.0.0 0.0.0.0` 写「其他都往这儿送」（default）、靠路由协议从别的路由器学（dynamic）。

**为什么**：

- 路由器转发只看路由表。接口配好 IP 并且 up 以后，直连网段自动进表；对面路由器后面的 LAN 它不知道，所以 ping 不通。
- `ip route <目的网络> <掩码> <下一跳 IP | 出接口>`：前两项说「去哪」，最后一项说「交给谁」。改的是整台路由器，所以在 `(config)#` 打。
- **下一跳写对面路由器的接口地址**，不是自己的。
- **两个方向都要配**：A 知道怎么去 B 的 LAN 只解决了去程；回包要 B 也知道怎么回 A 的 LAN，否则包去得了、回不来。
- 默认路由 `0.0.0.0/0` 匹配所有地址，但前缀长度 0 最不具体，所以只有其他行都不匹配时才用它（查表规则：**最长前缀匹配**）。连默认路由也没有 → **丢弃**。
- 出接口写法只适合点对点串口：对面只有一台路由器，「从 S1 出去」一定到它。

| 写法  | 命令                                             | 路由表里                                                       |
| --- | ---------------------------------------------- | ---------------------------------------------------------- |
| 下一跳 | `ip route 172.16.1.0 255.255.255.0 172.16.2.1` | `S 172.16.1.0/24 [1/0] via 172.16.2.1`                     |
| 出接口 | `ip route 172.16.1.0 255.255.255.0 s1`         | `S 172.16.1.0/24 is directly connected, Serial1`           |
| 默认  | `ip route 0.0.0.0 0.0.0.0 <下一跳或出接口>`           | `S* 0.0.0.0/0 [1/0] via …` + `Gateway of last resort is …` |

**课件**：Lec 1 Slides 5–8（直连、路由表、三种学路方式）、9–12（static 两种写法）、13–14（default）、15–16（读 `show ip route`）、36（为什么用 static：stub 网络）。

![Sterling — Hoboken — Waycross：最后一项写出接口（s1、s0）](images/l1s11.jpg)

*Sterling — Hoboken — Waycross：最后一项写出接口（s1、s0）（Lec 1 Slide 11）*

![同一张图，最后一项写下一跳（对端接口 172.16.2.1、172.16.4.2）](images/l1s12.jpg)

*同一张图，最后一项写下一跳（对端接口 172.16.2.1、172.16.4.2）（Lec 1 Slide 12）*

> **📌 🎥 复习课 06:18–10:49 · Lec 1 Slides 11–12 的 Sterling — Hoboken — Waycross**
>
> 图上三台路由器从左到右：Sterling、Hoboken、Waycross，网段都是 /24。Percy 让大家**站在中间的 Hoboken 看**：
>
> | 位置              | 网段                               | Hoboken 怎么知道                        |
> | --------------- | -------------------------------- | ----------------------------------- |
> | 左边的 LAN         | 172.16.1.0                       | 不直连 → 静态路由，下一跳左邻居 172.16.2.1（或出 S1） |
> | 左链路、自己的 LAN、右链路 | 172.16.2.0、172.16.3.0、172.16.4.0 | 直连，自动有 `C`                          |
> | 右边的 LAN         | 172.16.5.0                       | 不直连 → 静态路由，下一跳右邻居 172.16.4.2（或出 S0） |
>
> ```
> Hoboken(config)# ip route 172.16.1.0 255.255.255.0 172.16.2.1
> Hoboken(config)# ip route 172.16.5.0 255.255.255.0 172.16.4.2
> ```
>
> 08:03：顺序是**目的网络 → 子网掩码 → 下一跳**；下一跳是对端接口地址（往左走，自己是 .2.2，对端才是 .2.1）。
>
> 09:04：Waycross 在边上，只有一个上游，不用一条条写，一条**默认路由**就够：
>
> ```
> Waycross(config)# ip route 0.0.0.0 0.0.0.0 S1
> ```
>
> 这就是 default route / gateway of last resort。查不到匹配、又没有默认路由时，丢包。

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

**自测：Waycross 收到去自己直连 LAN 172.16.5.0/24 的包，会交给默认路由 S1 吗？**

> 不会。直连的 /24 比默认的 /0 更具体，先取最长匹配前缀。默认路由只接「其他行都不匹配」的包。

---

## Module 2 · RIP Configuration · Administrative Distance

### 2.1 🔴 RIP Configuration

**懂什么**：两条命令。`Router(config)# router rip` 开启 RIP，提示符变成 `(config-router)#`；`Router(config-router)# network <classful 网络号>` 把接口拉进 RIP。

**为什么**：

- `network` 不是简单的「通告这个网络」：路由器拿这个 classful 网络号去比**自己每个接口**，属于它的接口做**三件事**——**发**更新、**收**更新、**通告**这个接口的网段。
- 所以写 classful 网络号就够了（172.16.4.1 和 172.16.5.1 都属于 B 类 172.16.0.0，一条全圈进来）；接口 IP 是 10.0.0.254 也写 `network 10.0.0.0`。
- **漏写一条，那个接口三件事都不做。** 漏的如果正好是连邻居的链路，这台的 LAN 传不出去，邻居的路也传不进来。

| Class | 首字节     | classful 网络号 | 例：接口 IP → network         |
| ----- | ------- | ------------ | ------------------------- |
| A     | 1–126   | x.0.0.0      | 10.1.1.1 → 10.0.0.0       |
| B     | 128–191 | x.x.0.0      | 172.22.5.1 → 172.22.0.0   |
| C     | 192–223 | x.x.x.0      | 192.168.4.1 → 192.168.4.0 |

**RIP 的四个特点**（Lec 2 Slide 4，Q10 原题）：distance vector · metric = **hop count** · 超过 **15** 跳丢弃（16 = 不可达）· 默认**每 30 秒广播**整张表。AD **120**，表里代码 `R`。收到更新：metric +1，发更新的那台就是下一跳。

**读一行 RIP 路由**（Q6）：

```
R  172.16.3.0/24 [120/3] via 172.16.2.2, 00:00:27, Serial0/0
   目的网络/掩码  [AD/跳数] via 下一跳,  距上次更新, 出接口
```

**课件**：Lec 2 Slides 4（特点）、5–6（两条命令）、7–8（network 只认 classful、三件事）、9–10（漏写 network 的例子）、11（收到更新以后）。

![BHM — GAD — BOAZ 三台的 RIP 配置](images/l2s05.jpg)

*BHM — GAD — BOAZ 三台的 RIP 配置（Lec 2 Slide 5）*

> **📌 🎥 复习课 10:49–14:31 · Lec 2 Slide 5 的 BHM 的 network 命令**
>
> 11:27 先看提示符：`router rip` 在 `(config)#`，`network` 在 `(config-router)#`。
>
> ```
> BHM(config)# router rip
> BHM(config-router)# network 10.0.0.0
> BHM(config-router)# network 192.168.13.0
> ```
>
> BHM 的 LAN 接口是 10.0.0.254，仍然写 classful 的 10.0.0.0。Percy 要求能说出 network 的**三件事**：在匹配的接口上发更新、收更新、通告这个接口的网段。
>
> 13:34：如果只写了 `network 192.168.13.0`，BHM 自己照样知道直连的 10 网段，但邻居 GAD 学不到这个 LAN。做题时还要查**两台之间的链路**有没有被 network 圈进来。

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

### 2.2 🔴 Administrative Distance

**懂什么**：同一个目的地有几个来源时：先比**最长前缀** → 再比 **AD（越小越可信）** → 同一协议内再比 metric。老师强调两句：**default AD table**、**AD can be changed**。

**为什么**：

- 不同协议的 metric 单位不一样（RIP 数跳数，EIGRP 算带宽和延迟），**不能直接比大小**，所以给每种来源一个「可信度」。
- 数字的逻辑：直连 **0**（接口就在我身上）< 静态 **1**（管理员亲手写的）< EIGRP **90**（metric 考虑带宽延迟）< RIP **120**（只数跳数）< 255（不信，不用）。完整表在 [开卷查表](#开卷查表)。
- **AD 可以改**：静态路由命令末尾加一个数就是这条路的 AD。写成 130（比 RIP 120 大）→ 平时输给动态路由，动态路由断了才顶上 = **浮动静态路由**。

| 题目在比什么                            | 看什么              |
| --------------------------------- | ---------------- |
| 前缀长度不同（/24 vs /16 vs /0）          | 最长匹配，更具体的赢，不管 AD |
| 同一前缀、不同来源（RIP vs EIGRP vs static） | AD 小的赢           |
| 同一协议、同一前缀的几条路                     | metric 小的赢       |

**课件**：Lec 2 Slides 12–14（Slide 14 标题就是 **Default** Administrative Distance）。

> **📌 🎥 复习课 14:31–16:33 · 选餐馆的比喻**
>
> Percy 用选餐馆打比方：有人要最快的，有人要最便宜的，标准不一样就没法直接比。RIP 的跳数和 EIGRP 的开销也一样，不能拿来比大小，所以比 AD。
>
> 16:04 课堂表里的常见默认 AD：直连 0、静态 1、EIGRP 内部 90、IGRP 100、OSPF 110、RIP 120、EIGRP 外部 170。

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

**自测：同一个 /24，RIP 说 1 跳，内部 EIGRP 的 metric 是七位数，选谁？**

> 选 EIGRP：默认 AD 90 < 120。两种 metric 单位不同，不能拿 1 跳和七位数比。

---

## Module 3 · EIGRP 🔴 重点

### 3.1 🔴 EIGRP Overview

**懂什么**：Cisco 私有的 **advanced distance vector** 协议，借了 link-state 的两个特点（**Hello 主动发现邻居**、**拓扑变了只发变化的部分**）→ 所以叫 **hybrid**。metric 默认 = **bandwidth + delay**；支持 VLSM / CIDR；AD **90**；路由表代码 `D`。可靠传输用它自己的 **RTP**（不用 TCP / UDP）。

**为什么收敛快**（老师强调）：它在 topology table 里**事先挑好一条保证不成环的备份路**（feasible successor）。主路断了直接换上去，不用重新算。RIP 没有备份路，只能等邻居下一次的 30 秒更新。

|         | RIP              | EIGRP                                  |
| ------- | ---------------- | -------------------------------------- |
| 类型      | distance vector  | advanced DV / balanced hybrid，Cisco 私有 |
| Metric  | hop count（最多 15） | bandwidth + delay                      |
| 更新      | 每 30 秒广播整张表      | Hello 认邻居；变化时只发变化的部分                   |
| 表       | 路由表              | neighbor · topology · routing          |
| 备份路     | 不存               | topology table 里的 FS                   |
| 收敛      | 慢                | 快（FS 直接升级）                             |
| AD / 代码 | 120 / R          | 90 / D                                 |

**课件**：Lec 3 Slides 3–4。

> 🎥 16:33 Percy 拿 RIP 每 30 秒发整表作对比：EIGRP 变化时才发局部更新；**收敛快的关键是可能已经有一条无环的备用路径**。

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

### 3.2 🔴 Neighbor Table

**懂什么**：EIGRP 维护**三张表**（Q2）：neighbor、topology、routing。Neighbor table 记谁是我的邻居：邻居地址、从哪个接口认识的、**Hold time**。

**为什么**：邻居定期发 Hello。Hold time 倒数到 0 还没收到下一个 Hello → 认为邻居死了，经它的路全部作废。RIP 不建邻居关系，只能等更新超时才发现。

| 表              | 回答哪个问题                                  |
| -------------- | --------------------------------------- |
| Neighbor table | 哪些邻居已经建立了关系？                            |
| Topology table | 邻居们报告了哪些路？哪条是当前最好的 S、哪条是合格备用 FS？        |
| Routing table  | 实际用哪条路转发？（只放 S；FS 留在 topology table 待命） |

**课件**：Lec 3 Slides 5–7（Slide 7 是 `show ip eigrp neighbors` 的输出）。🎥 19:48 Percy 按「三张表各回答一个问题」讲。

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

### 3.3 🔴 Topology Table

**懂什么**：装**所有邻居报来的所有路**。每条路两个数：**(经这个邻居的总距离 / 邻居报的 RD)**。所有总距离里最小的叫 **FD**。

| 词                                  | 意思                                |
| ---------------------------------- | --------------------------------- |
| RD（reported / advertised distance） | 邻居说「我到目的地多远」                      |
| 总距离                                | 我到这个邻居的 link cost + 它的 RD         |
| FD（feasible distance）              | 最小的那个总距离                          |
| P / A                              | Passive = 稳定可用；Active = DUAL 正在重算 |

**为什么**：读 `show ip eigrp topology` 时，successor 那一行括号里的**第一个数就是 FD**（老师强调「first number」），和首行的「FD is …」、路由表里 `[90/FD]` 是同一个数；第二个数是 RD。

```
P 170.32.0.0/16, 1 successors, FD is 2195456
     via 199.55.32.10 (2195456/2169856), Ethernet0   ← successor：总距离 = FD
     via 200.10.10.5  (2681856/2169856), Serial0     ← RD 2169856 < FD 2195456 → FS
```

**课件**：Lec 3 Slides 8–12。

> 🎥 24:27 Percy 读的就是这张课件原表：第一条总距离最小，是 S；第二条 RD 2,169,856 < FD 2,195,456，是 FS。每行括号左边是经这个邻居的总距离，右边是 RD。拓扑表里全是 P 不是坏事——**Passive 表示稳定**。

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

### 3.4 🔴 DUAL Finite-state Machine (FSM)

**懂什么**：

1. 总距离 = FD 的那条 → **successor**，放 **routing table + topology table**（等价的可以有多个 S）。
2. 其余每条：**RD < FD**（严格小于，相等也不行）→ **feasible successor**，只放 **topology table**。**比的是 RD，不是总距离。**
3. successor 断了：有 FS → **直接升级**，路由保持 Passive；**No S, no FS, then run the DUAL** → 路由变 **Active**，向邻居发 Query 重算，算完回 Passive。

**为什么 RD < FD 就不会成环**：邻居到目的地比我现在的最短距离还近，它的路就不可能绕回来经过我。

**做题 5 步**（简答必考型）：

1. 每条经邻居 N 的路：**总距离 = 我到 N 的 link cost + N 报的 RD**。
2. 总距离最小 → successor；这个最小值 = FD；进路由表 `D … [90/FD]`。
3. 其余每条：RD < FD → FS；否则不是。
4. successor 断了：有 FS → 直接升级；没有 → Active，DUAL 发 Query。
5. 答案写清：每条的总距离、FD、S、FS、各在哪张表、断了以后怎样。

> 例：经 X：10 + 20 = 30；经 Y：5 + 30 = 35；经 Z：30 + 15 = 45。FD = 30，S = X。Y：RD 30 不小于 30 ✗；Z：RD 15 < 30 ✓ → **Z 是 FS**（虽然它总距离最大）。

**课件**：Lec 3 Slides 13–15。🎥 20:08–24:27 Percy 讲的顺序：先算总成本，再判断备用资格；23:13 S 失效时有 FS 直接提升，没有合格备用才让 DUAL 进入 Active 查询。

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
> 成为 FS 的条件：**它的 RD（邻居报的距离）< 当前 successor 的 FD**。见本页 3.4。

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

**自测：FD 为 40。B 的总距离 45、RD 40；C 的总距离 52、RD 32。谁能做 FS？**

> 只有 C。B 的 RD 40 等于 FD，不是严格小于；C 虽然总距离更大，但 RD 32 < 40。

---

## Module 4 · ACL 🔴 重点

29 道 review 题里 **13 道是 ACL**（Q12–Q24）。Guide 列了 15 个 bullet，几乎是 Lec 4 的每一页，按顺序走。

> 🎥 24:57 Percy：ACL 题多；25:14、44:38 又强调一次。29:01：**不用死背命令**，要能根据拓扑判断规则什么时候生效，能逐字段读懂一条命令。

### 4.1 🔴 ACL concepts

**懂什么**：ACL = 一组**按顺序**的 permit / deny 语句，挂在路由器某个接口的某个方向上，决定包能不能过。

**为什么**：路由器处理一个包的顺序是：进接口 → **入站 ACL** → 查路由表 → 选出接口 → **出站 ACL** → 发出。所以同一张 ACL 挂 in 和挂 out，检查的包不一样：**in = 从这个口进来的；out = 要从这个口出去的**。方向永远站在路由器里看。

> 🎥 27:49 Percy 的方法：**跟着一个包走**。① 从源画箭头到目的，进接口是 in、出接口是 out（同一条链路，去和回方向相反）；② 入接口有 inbound ACL 先查，deny 就结束；③ 查路由表决定出接口，那里有 outbound ACL 还要再过一次；④ **包没经过的接口、方向，那张 ACL 根本管不到它。**

**课件**：Lec 4 Slides 3–12。

### 4.2 🔴 Basic ACL Creation Steps

**懂什么**：两步。① `Router(config)# access-list …` 建清单（**全局模式**）；② `interface …` → `ip access-group N in|out` 挂到接口（**接口模式**）。

**为什么**：清单是整台路由器的，可以给多个接口用，所以在全局模式建；「这个接口用哪张」是接口的事，所以在接口模式挂。只建不挂 = 不起作用（Slide 59 常见错误）。挂接口的命令**只有** `ip access-group`。

| 要做的事      | 命令                                                | 模式                                    |
| --------- | ------------------------------------------------- | ------------------------------------- |
| 建 / 加一行   | `access-list 50 deny 192.168.1.0 0.0.0.255`       | `(config)#`                           |
| 挂到接口      | `interface ethernet 0` → `ip access-group 50 out` | `(config-if)#`                        |
| 先拿下来      | `no ip access-group 50 out`                       | `(config-if)#`（S56）                   |
| 删整张编号 ACL | `no access-list 50`                               | `(config)#`：编号 ACL 不能只改一行，只能删了重建（S57） |
| 加注释       | `access-list 50 remark <文字>`                      | `(config)#`（S35）                      |

**课件**：Slides 13–14。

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

### 4.3 🔴 Flowchart of ACL Test Matching Process

**懂什么**：从第一行往下比；**第一条匹配的就执行**（permit 或 deny），后面不再看；都不匹配 → 末尾的 implicit deny。

**为什么**：所以**顺序决定结果**。老师说 specific to general（先具体主机、后整个网段）；在不改变结果的前提下，常匹配的放前面（每个包都要比，省 CPU）。

> **📌 🎥 复习课 29:15–31:05 · ACL 50 的前两行为什么不能换**
>
> ```
> Router(config)# access-list 50 permit 192.168.1.10
> Router(config)# access-list 50 deny 192.168.1.0 0.0.0.255
> Router(config)# access-list 50 permit any
> Router(config)# interface Ethernet0
> Router(config-if)# ip access-group 50 out
> ```
>
> | 源 IP         | 第一条匹配 | 结果                             |
> | ------------ | ----- | ------------------------------ |
> | 192.168.1.10 | 第 1 行 | 放行。要是先 deny 整个 /24，这个特例永远轮不到   |
> | 192.168.1.20 | 第 2 行 | 拒绝，不会再看 permit any             |
> | 192.168.2.20 | 第 3 行 | 放行。删掉第 3 行就会被 implicit deny 挡掉 |
>
> 31:05：**具体在前、一般在后**；整张表只有 deny → 经过它的流量全被拒。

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

### 4.4 🔴 Wildcard Mask

**懂什么**：通配符告诉路由器**哪些位要比**：**0 = 要比（必须一样），1 = 不管**。

**为什么**：和子网掩码正好相反（掩码 1 = 网络位）。要匹配一个子网 = 网络位要比、主机位不管 → **通配符 = 255.255.255.255 − 子网掩码**。

**课件**：Slides 18–24。

### 4.5 🔴 Finding the Right Wildcard Mask to Match a Subnet

**懂什么**：`/24` → `0.0.0.255`；`/16` → `0.0.255.255`；`172.16.32.0/20` → `0.0.15.255`（匹配 172.16.32.0–172.16.47.255）。完整对照表在 [开卷查表](#开卷查表)。

**为什么**：255.255.255.255 − 255.255.240.0 = 0.0.15.255。第三段的 15 = 低 4 位不管，所以第三段可以是 32 到 32+15。

> 🎥 33:53 Percy 的例子：/26 掩码末段 192，255 − 192 = 63 → `192.168.1.64 0.0.0.63` 匹配 .64 到 .127。

**课件**：Slides 25–26。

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

**自测：/27 的通配符是什么？192.168.1.96 加这个通配符，能匹配 .128 吗？**

> 0.0.0.31。匹配 .96–.127，.128 已经是下一块了，不匹配。

### 4.6 🔴 Keywords Any and Host

**懂什么**：`host X` = `X 0.0.0.0`（一台）；`any` = `0.0.0.0 255.255.255.255`（全部）。

**为什么**：**standard ACL 可以省略 host 和通配符**：不写通配符就默认 0.0.0.0。**extended 不能省**，因为 extended 的位置是固定的（源、源通配符、目的、目的通配符），省了就分不清哪个是哪个。

| 写法   | standard                                                        | extended                                |
| ---- | --------------------------------------------------------------- | --------------------------------------- |
| 一台主机 | `deny 10.1.1.1`、`deny host 10.1.1.1`、`deny 10.1.1.1 0.0.0.0` 都行 | 必须 `host 10.1.1.1` 或 `10.1.1.1 0.0.0.0` |
| 所有人  | `permit any`（一个 any）                                            | `permit ip any any`（源、目的各一个）            |

**课件**：Slides 27–28。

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

### 4.7 🔴 Implicit Deny Any Statement

**懂什么**：每个 ACL 末尾都有一条看不见的 `deny any`。没挂 ACL 时接口全放行；一挂上，这个方向就变成「没被 permit 的都丢」。

**为什么**：所以只有 deny 的 ACL 会把这个方向的流量全挡掉——要放行其他人，最后写 `permit any`（standard）或 `permit ip any any`（extended）。

**课件**：Slide 29。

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

### 4.8 🔴 Permit and Deny Statements

**懂什么**：除特殊情况外，**每个 ACL 至少要有一条 permit**。

**为什么**：4.7 的直接推论：只有 deny + implicit deny = 全部拒绝。

**课件**：Slide 30。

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

### 4.9 🔴 Syntax Details for Configuring Standard IP ACLs

**懂什么**：`access-list <1–99 或 1300–1999> {permit|deny} <源> [通配符]`。Standard **只看源 IP**，只写一个地址。

**为什么**：编号决定类型，类型决定格式。判断选项：**先看编号，再看写法对不对得上**。编号是 standard 却写了协议、目的、端口 → 错；编号是 extended 却只写一个地址 → 错。

```
STANDARD  1–99, 1300–1999
access-list N {permit|deny} 源 [通配符]            ← 不写通配符 = 0.0.0.0
EXTENDED  100–199, 2000–2699
access-list N {permit|deny} 协议 源 源通配符 [源端口] 目的 目的通配符 [目的端口]
```

**课件**：Slides 31–37。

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

### 4.10 🔴 Standard ACLs Example 1, 2 and 3

**懂什么**：课件三个例子：

- **Example #1**（Slide 38）：一行 `permit 172.16.0.0 0.0.255.255`，挂在两个 LAN 口的 out：每个 LAN 只放另一个 LAN 进来，cloud 来的靠 implicit deny 挡掉。
- **Example #2**（Slide 39）：挡一台主机 A 进 Network X；课件说第二行「could and should have been `access-list 1 permit any`」。
- **Example #3**（Slide 40）：挡整个 172.16.4.0 网段，第二行 permit any 放其余。

**为什么**：三个例子分别练 implicit deny 当「其余全挡」用、`any` 的写法、deny + permit any 的标准组合。后两个里 permit any 把 implicit deny 抵消了。

![Standard ACL Example #1：access-list 1 permit 172.16.0.0 0.0.255.255，挂 E0 out、E1 out](images/l4s38.jpg)

*Standard ACL Example #1：access-list 1 permit 172.16.0.0 0.0.255.255，挂 E0 out、E1 out（Lec 4 Slide 38）*

> 🎥 36:50 Percy 讲了 Example #1：只 permit 172.16.0.0/16，挂 E0 out 和 E1 out。两个内部 LAN 互访，源地址符合条件；外面 cloud 来的去 LAN 落到 implicit deny；反过来从 S0 出去的包不经过这两个 out，不受影响。老师让大家回去看三个例子。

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

**懂什么**：Extended 能同时看**协议、源、目的、端口**；同一行的条件是 AND，**全部成立**才算匹配。

**为什么**：所以它能做 standard 做不到的「只挡某人访问某台服务器的网页」。端口号表（Slide 43）在 [开卷查表](#开卷查表)。

|      | Standard       | Extended                |
| ---- | -------------- | ----------------------- |
| 编号   | 1–99、1300–1999 | 100–199、2000–2699       |
| 能看什么 | 只看源 IP         | 协议、源、目的；tcp / udp 还能看端口 |
| 单台主机 | 可省略 host       | 必须写 host 或 0.0.0.0      |
| 放哪   | 离目的近           | 离源近                     |

**课件**：Slides 41、43。🎥 39:30 Percy 用的就是这张对照。

### 4.12 🔴 Extended ACLs – Creating an extended ACL

**懂什么**：`access-list <100–199> {permit|deny} <协议> <源> <源通配符> [端口] <目的> <目的通配符> [端口]`；**协议、源、目的三样必写**（老师强调）。

**为什么**：缺了目的，路由器就把后面的 `eq 23` 当成源端口——Q21 选项 E 就是缺目的地址。

**课件**：Slides 42、44–45。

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

### 4.13 🔴 Extended ACLs Commands and logic

**懂什么**：运算符 `eq`（等于）、`neq`（不等于）、`gt`（大于）、`lt`（小于）、`range a b`；**只有 tcp / udp 能写端口**；端口条件**跟在哪个地址后面就是哪边的端口**。

**为什么**：端口在 TCP / UDP 头里，写 `ip` 或 `icmp` 就没有端口可比。客户端访问服务器时，**目的端口 = 服务的端口**（Telnet 23、www 80），所以常见的是 `eq` 跟在目的地址后面。`deny tcp any eq telnet any` 挡的是**源**端口 23 的包（Telnet 服务器发出的回复）。

![Extended ACL 逐条解释：第二行就是复习课读的那条](images/l4s48.jpg)

*Extended ACL 逐条解释：第二行就是复习课读的那条（Lec 4 Slide 48）*

> **📌 🎥 复习课 41:46 · 逐字段读 Lec 4 Slide 48 的第二条**
>
> ```
> access-list 101 deny tcp any gt 1023 host 10.1.1.1 eq 23
> ```
>
> | 字段                  | 意思                        |
> | ------------------- | ------------------------- |
> | 101                 | extended                  |
> | deny tcp            | 拒绝 TCP                    |
> | any gt 1023         | 任意源 IP，**源端口大于 1023**     |
> | host 10.1.1.1 eq 23 | 目的主机 10.1.1.1，**目的端口 23** |
>
> 43:03：同一行的条件**全部成立**才命中；只满足一部分就继续看下一行。

**课件**：Slides 46–51。

**自测：TCP 源端口 1023、目的 10.1.1.1:23，命中上面那条 deny 吗？**

> 不命中：gt 是严格大于，1023 不大于 1023。继续看下一行；如果后面没有别的规则，最后被 implicit deny 挡掉。

### 4.14 🔴 Extended ACLs Example 1 and 2

**懂什么**：Example 1（Slide 52）：`deny tcp 172.16.4.0 0.0.0.255 172.16.3.0 0.0.0.255 eq 21` + `permit ip 172.16.4.0 0.0.0.255 0.0.0.0 255.255.255.255`：172.16.4.0 不能 FTP（课件只挡 21 = FTP control）到 172.16.3.0，4.0 的其他流量放行，其余被 implicit deny 挡掉；Example 2（Slide 53）：172.16.4.0 不能 Telnet（23），其他全部放行。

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

**懂什么**：**Standard 放离目的地近，extended 放离源近**。

**为什么**：Standard 只看源——放在源附近，这个源去**任何地方**都被挡了，误伤；所以只能放到目的地门口。Extended 看得够细，不会误伤，就尽早在源附近丢，不浪费后面链路的带宽。

**做题 5 步**：

1. **类型**：只按源挡 → standard；要分目的 / 协议 / 端口 → extended。
2. **哪台路由器**：standard → 离目的最近那台；extended → 离源最近那台。
3. **哪个接口**：沿着包的路径找——standard：通往目的 LAN 的那个口；extended：接源 LAN 的那个口。
4. **方向**：站在路由器里看，包**出**这个口 = out（standard 常见），**进**这个口 = in（extended 常见）。
5. **检查**：要挡的包经过这个口这个方向吗？不该挡的（比如去 Internet 的）会被误伤吗？最后有没有 permit？

**课件**：Slides 54–55。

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
> 用本页 4.15 的做题步骤：类型 → 路由器 → 接口 → 方向。最后一个 `permit` 千万别忘，否则 implicit deny 把所有流量都挡了。

**自测：ACL 50 挂在 E0 out。一个源是 192.168.1.20 的包从 E0 进来、从 S0 出去，会被 ACL 50 拒绝吗？**

> 不会。它没有「从 E0 出去」，根本不经过 E0 out 这个检查点。能不能过要看 E0 in、S0 out 上有没有别的 ACL。

**自测：只想限制某台主机去 Payroll LAN，它去别的网络照常。用 standard ACL，放哪？**

> 放在通往 Payroll LAN 的最后一台路由器、朝 Payroll LAN 的接口上，方向 out。先 deny 这台主机，再 permit any。放在源附近会把它去所有地方都挡了。

---

## Module 5 · VLANs

### 5.1 🔴 VLAN's

**懂什么**：VLAN = 在交换机上用软件把端口分成几个**逻辑**的 LAN，按功能 / 部门 / 应用分，不管物理位置。

**为什么**：传统 LAN 按物理位置（接在哪台交换机上）分；VLAN 让一台交换机变成几个互相隔离的二层网络。人换了座位，只要还在同一个 VLAN 和子网，IP 地址不用改。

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

**为什么**：交换机只在同一个 VLAN 里转发帧，所以每个 VLAN 要单独记「哪个 MAC 在哪个端口」。广播（例如 ARP 找网关）也只在本 VLAN 里传，经过 trunk 能到另一台交换机的**同一个 VLAN**。bridging table = switching table = MAC 表；hub 没有表、不懂 VLAN，题里的 hub 和端口数都是干扰。

**课件**：Slides 5–6。

> 🎥 44:54 Percy：三个 VLAN 就是三张表，不看有多少 hub 或端口；同一个 VLAN 的广播可以经过 trunk 到另一台交换机，VLAN 2 收不到 VLAN 1 的广播。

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

### 5.3 🔴 The Role of Routers in VLANs

**懂什么**：不同 VLAN 之间通信必须经过**路由器**；每个 VLAN 一个**唯一的网段**，路由器在这个网段上的接口就是它的默认网关。

**为什么**：两个 VLAN = 两个隔离的二层网络 = 两个网段；跨网段只能靠三层设备查路由表。跨 VLAN 的包：PC → 网关（路由器在本 VLAN 的接口）→ 路由器查表 → 另一个 VLAN 的接口 → 目的 PC。**IP (S, D) 全程不变，MAC (S, D) 每一段换成这一段的两端。** 只接 trunk 不会让两个 VLAN 直接互通。

**课件**：Slide 7。

### 5.4 🔴 Benefits of VLANs

**懂什么**：搬位置不改地址 · **控制广播**（广播域变小）· 安全。

**课件**：Slides 8–9。

### 5.5 🔴 VLANs Improve Network Security

**懂什么**：限制每个 VLAN 的人数 · 没经 VLAN 管理程序批准不能加入 · **没用的端口放进低服务的默认 VLAN**。

**为什么**：不同 VLAN 的广播互相看不到；敏感设备单独一个 VLAN，跨 VLAN 必须经过路由器，就能在路由器上用 ACL 管谁能访问。

> 🎥 49:17 Percy 的两个例子：敏感设备放独立 VLAN，跨 VLAN 再用 ACL 限制；没用的端口分到隔离的 VLAN，限制它对外通信。

**课件**：Slide 10。

### 5.6 🔴 Trunking Concepts

**懂什么**：**Access 口只属于一个 VLAN；trunk 口属于所有 VLAN**（老师原话）。Trunk = 交换机之间一根带多个 VLAN 的线。

**为什么**：不用 trunk，每个 VLAN 都要一根自己的线（access 口只能带一个）→ **线数 = 要跨交换机的 VLAN 个数**；用 trunk 只要一根。

|           | Access port | Trunk port |
| --------- | ----------- | ---------- |
| 属于几个 VLAN | 一个          | 所有 VLAN    |
| 接什么       | PC、打印机      | 另一台交换机     |
| 帧有没有标签    | 没有          | 有          |

**课件**：Slides 11–13。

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
> **A. trunks**。两台交换机共同的 VLAN 有 **VLAN1 和 VLAN3** 两个，一根线要带多个 VLAN → 两端的 Fa0/23 都设成 trunk。
>
> - B：access 口只属于一个 VLAN，只能带一个。
> - C：channel（EtherChannel）是把几根线捆成一根，不解决多 VLAN 问题。
> - D、E：没有这种端口类型。

### 5.7 🔴 Frame Tagging

**懂什么**：帧上 trunk 时在帧头加一个 VLAN 标识，对面交换机看标识就知道它属于哪个 VLAN；**离开 backbone 时最后一台交换机把标识去掉**，PC 收到的是普通帧。两种：**ISL**（Cisco 私有）、**802.1Q**（IEEE 标准）。

**为什么**：一根 trunk 上混着几个 VLAN 的帧，不标就分不清该查哪张表。

![Frame tagging：VLAN1/2/3 的帧在 backbone 上带标签](images/l5s14.jpg)

*Frame tagging：VLAN1/2/3 的帧在 backbone 上带标签（Lec 5 Slide 14）*

> 🎥 50:23 Percy 的例子：VLAN 200 的帧从 access 口进来，上 trunk 时加 VLAN 标识，经过中间的 trunk 一直带着，最后从目标 access 口出去时去掉。这样每台交换机都知道该查 VLAN 200 的表。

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

**\[Short Question · 6 marks · 80–120 words] SA12 🔴. (a) Without trunking, how many links are needed between the two switches, and why? (b) Explain how a trunk carries all three VLANs on one link, including where the tag is added and removed. (c) Compare ISL and 802.1Q. (d) If each switch also has two 12-port hubs attached, how many bridging tables does each switch keep?**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[1 分] 3 根：access 口只属于一个 VLAN  
> ☐ \[2 分] 发往 trunk 时加 VLAN 标签；接收交换机读标签送到对应 VLAN；离开 backbone 时最后一台交换机去掉标签  
> ☐ \[2 分] ISL：Cisco 私有（Slide 17 的图：整帧包起来）；802.1Q：IEEE 标准  
> ☐ \[1 分] 每台 3 张（一个 VLAN 一张），hub 不影响
>
> **English**
>
> (a) Three links. Without trunking each inter-switch link is an access link that belongs to only one VLAN, so each VLAN needs its own link. (b) A trunk is a single link that does not belong to one VLAN. When a switch forwards a frame onto the trunk, it adds a tag identifying the frame's VLAN; the receiving switch reads the tag and forwards the frame only to ports in that VLAN; the last switch removes the tag before the frame leaves the backbone, so hosts receive normal frames. (c) ISL is Cisco proprietary and encapsulates the whole frame; IEEE 802.1Q is the IEEE standard tagging scheme. (d) Three per switch, one switching (bridging) table per VLAN; hubs have no tables and do not change this.
>
> **中文解析**
>
> Review Q25、Q27 合在一起。bridging table = MAC 表。

---

## Module 6 · Private Addressing · NAT · PAT

### 6.1 🔴 Private Addressing

**懂什么**：公网地址在整个 Internet **唯一**；私网地址（RFC 1918）只在内部用，**Internet 路由器直接丢掉**。

| 私网段            | 范围                            | 判断技巧                 |
| -------------- | ----------------------------- | -------------------- |
| 10.0.0.0/8     | 10.0.0.0 – 10.255.255.255     | 第一段是 10              |
| 172.16.0.0/12  | 172.16.0.0 – 172.31.255.255   | 第二段 16–31（172.32 不是） |
| 192.168.0.0/16 | 192.168.0.0 – 192.168.255.255 | 前两段 192.168          |

**为什么**：公网地址不够分，所以留出三段谁都可以在内部重复用的地址；代价是它们出不了门，要靠 NAT 换成公网地址。

**课件**：Lec 6 Slides 2–4。🎥 52:11。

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

### 6.2 🔴 Network Address Translation (NAT)

**懂什么**：边界路由器把包的地址换掉：**出去改源，回来改目的**；翻译表在 RAM 里。

| NAT 术语             | 谁的地址 | 什么意思            |
| ------------------ | ---- | --------------- |
| **Inside local**   | 内部主机 | 配在它网卡上的地址（多为私网） |
| **Inside global**  | 内部主机 | 外面看到的、代表它的公网地址  |
| **Outside local**  | 外部主机 | 内部主机眼里的它        |
| **Outside global** | 外部主机 | 它真实的地址          |

**记法**：inside / outside = **谁的**地址；local / global = **在哪边**看到。

![NAT：去程改源 10.1.1.1 → 200.1.1.1，回程改目的](images/l6s05.jpg)

*NAT：去程改源 10.1.1.1 → 200.1.1.1，回程改目的（Lec 6 Slide 5）*

> 🎥 53:33 Percy 的例子（Lec 6 Slide 5）：去程把**源** 10.1.1.1 换成 200.1.1.1，目的服务器 170.1.1.1 不动；回程服务器是源，路由器把**目的** 200.1.1.1 换回 10.1.1.1。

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

|       | **Static NAT** | Dynamic NAT（guide 没列，只作对比） | **PAT / overload** |
| ----- | -------------- | -------------------------- | ------------------ |
| 映射    | 1 : 1 固定       | 私网 → 地址池里任一个，临时            | **多 : 1**，靠源端口区分   |
| 用途    | 外面要访问的服务器      | 一般内网主机                     | 大量主机共用少数公网 IP      |
| 省地址   | 不省             | 有限（同时最多 = 池大小）             | 最省                 |
| 地址不够时 | 不会             | 池用完 → 新主机要等条目超时            | 所有 IP 的端口都用完才丢     |

**课件**：Slides 19–20（Dynamic NAT 在 Slides 17–18）。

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

### 6.4 🔴 Port Address Translation (PAT)

**懂什么**：**多对一**（overload）：很多内部主机共用一个公网 IP，靠**源端口**区分。挑端口的顺序：① 尽量**保留原端口** → ② 被占了找**第一个可用的** → ③ 这个 IP 没端口了换池里**下一个 IP** → ④ 全用完才丢包。

**为什么**：回包只能靠 (公网 IP, 端口) 找回是哪台内部主机，所以每个组合同一时间只能给一个会话。一个公网 IP 有几万个端口，几百人共用绰绰有余。

![PAT：三台 PC 共用 200.1.1.2，第二台端口 1024 → 1025](images/l6s22.jpg)

*PAT：三台 PC 共用 200.1.1.2，第二台端口 1024 → 1025（Lec 6 Slide 22（Slide 21 是同一个场景））*

> **📌 🎥 复习课 56:18–59:29 · Lec 6 Slides 21–22 的三台电脑访问同一台服务器**
>
> | Inside local  | Inside global      | 服务器          |
> | ------------- | ------------------ | ------------ |
> | 10.1.1.1:1024 | 200.1.1.2:1024     | 170.1.1.1:80 |
> | 10.1.1.2:1024 | **200.1.1.2:1025** | 170.1.1.1:80 |
> | 10.1.1.3:1033 | 200.1.1.2:1033     | 170.1.1.1:80 |
>
> 58:04：能保留原端口就保留；第二台的 1024 已经被第一台占了，改成 1025。回包时按公网目的 IP + 端口查表，两样都还原。80 是服务器的服务端口，全程不变。

**四段 IP:port 填法**（简答必考型）：

| 段 | 位置                     | S（源）            | D（目的）           |
| - | ---------------------- | --------------- | --------------- |
| ① | PC → 路由器（inside）       | 10.0.0.10:1555  | 128.23.2.2:80   |
| ② | 路由器 → Internet（**改源**） | 179.9.8.80:1555 | 128.23.2.2:80   |
| ③ | 服务器回包（outside）         | 128.23.2.2:80   | 179.9.8.80:1555 |
| ④ | 路由器 → PC（**改目的**）      | 128.23.2.2:80   | 10.0.0.10:1555  |

服务器那边的 IP:80 四段都不变；回包 = 去程的 S、D 对调。

**课件**：Slides 6–12（端口号基础）、21–24。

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

**自测：服务器回包的目的是 200.1.1.2:1025，路由器交给谁？**

> 交给第二台 10.1.1.2，端口还原成 1024。1025 只是对外用的端口。

### 6.5 🔴 NAT Benefits

**懂什么**：Slide 25 一共**四条**：① 换 ISP 不用给每台主机重新编址 ② 端口复用**节省公网地址** ③ 保护网络：私网不对外通告地址和内部拓扑 ④ **失去端到端可追踪性**——黑客很难找到原始地址（课件把它列在**好处**里）。

**为什么**：①③ 都来自「内部用私网地址、对外只露公网地址」；② 来自 PAT；④ 是③ 的另一面。

> 🎥 59:29 Percy：外面看到的是转换后的地址，内部地址被隐藏。63:17 最后提到：换 ISP 时内部私网地址可以保留，只改公网池和映射；代价是每次通信都要查翻译表，增加延迟（这是 Slide 26 的代价，guide 没列）。

**课件**：Slide 25。

**\[Short Question · 4 marks · 60–100 words] SA15 🟡. Give the benefits of NAT listed in the course (the final guide lists NAT Benefits) and explain briefly why each one holds.**

*（网页版此处有作答框：先自己写，再点开参考答案，按得分点自评）*

> **得分点 / Scoring points**
>
> ☐ \[1 分] 换 ISP 时内部主机不用重新编址（内部用私网地址，只改边界的公网地址）  
> ☐ \[1 分] 节省公网地址：端口复用（PAT），多台主机共用一个公网地址  
> ☐ \[1 分] 保护网络：私网不对外通告自己的地址和内部拓扑  
> ☐ \[1 分] 失去端到端可追踪性：外面只看到公网地址，黑客很难找到原始源 / 目的地址
>
> **English**
>
> NAT removes the need to re-address every host when the company changes ISP, because the inside network keeps its private addresses and only the public address on the border router changes. It conserves public addresses through port-level multiplexing: with PAT many inside hosts share one public address. It protects the network, because private networks do not advertise their addresses or internal topology. Finally, packets become much harder to trace end to end, so an attacker who wants the original source or destination address finds it difficult.
>
> **中文解析**
>
> Lec 6 Slide 25 一共四条，第四条「loss of end-to-end IP traceability」课件放在**好处**里（对黑客来说难追踪）。Slide 26 的代价（延迟、CPU 要看每个包）guide 没列，答题时不用写。

---

## 简答题答题模板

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

---

## 开卷查表

### 默认 AD（Lec 2 Slide 14）—— 小的赢

| 来源                 | AD     | 来源             | AD      |
| ------------------ | ------ | -------------- | ------- |
| Connected          | 0      | OSPF（不考）       | 110     |
| Static             | 1      | IS-IS          | 115     |
| EIGRP summary      | 5      | **RIP**        | **120** |
| External BGP       | 20     | EIGRP external | 170     |
| **Internal EIGRP** | **90** | Internal BGP   | 200     |
| IGRP               | 100    | Unknown（不用）    | 255     |

### 端口号（Lec 4 Slide 43 · Lec 6 Slide 12）

| 端口 | 协议      | 应用 / ACL 关键字     | 端口  | 协议  | 应用          |
| -- | ------- | ---------------- | --- | --- | ----------- |
| 20 | TCP     | FTP data         | 69  | UDP | TFTP        |
| 21 | TCP     | FTP control      | 80  | TCP | HTTP（`www`） |
| 23 | TCP     | Telnet（`telnet`） | 110 | TCP | POP3        |
| 25 | TCP     | SMTP             | 161 | UDP | SNMP        |
| 53 | TCP、UDP | DNS              | 520 | UDP | RIP         |

| 范围          | 名字                | 谁用               |
| ----------- | ----------------- | ---------------- |
| 0–1023      | Well-known        | 服务器              |
| 1024–49151  | Registered        | 用户装的应用；也可当客户端源端口 |
| 49152–65535 | Dynamic / private | 临时分给客户端的源端口      |

### 通配符 = 255.255.255.255 − 子网掩码

| /n  | 子网掩码            | 通配符             | 地址数        |
| --- | --------------- | --------------- | ---------- |
| /8  | 255.0.0.0       | 0.255.255.255   | 16,777,216 |
| /16 | 255.255.0.0     | 0.0.255.255     | 65,536     |
| /20 | 255.255.240.0   | 0.0.15.255      | 4,096      |
| /24 | 255.255.255.0   | 0.0.0.255       | 256        |
| /25 | 255.255.255.128 | 0.0.0.127       | 128        |
| /26 | 255.255.255.192 | 0.0.0.63        | 64         |
| /27 | 255.255.255.224 | 0.0.0.31        | 32         |
| /28 | 255.255.255.240 | 0.0.0.15        | 16         |
| /29 | 255.255.255.248 | 0.0.0.7         | 8          |
| /30 | 255.255.255.252 | 0.0.0.3         | 4          |
| /32 | 255.255.255.255 | 0.0.0.0（= host） | 1          |

/n 的地址数 = 2^(32−n)，可用主机再减 2。

---

## 29 题答案速查

| 题      | 答案          | 为什么                                        |
| ------ | ----------- | ------------------------------------------ |
| Q1     | B           | 公网地址整个 Internet 唯一                         |
| Q2     | B、C、D       | 三张表：topology、neighbor、routing              |
| Q3     | C           | 备份路 = feasible successor                   |
| Q4     | D           | RTP；DUAL 是算法                               |
| Q5     | D           | C 漏了连 B 的 network → C 后面两个网络 A、B 都到不了      |
| Q6     | A           | `R … [120/3]` = RIP                        |
| Q7     | D           | DV + LS 特点 = EIGRP                         |
| Q8     | D（I、III、IV） | 静态路由 · 全局模式 · 交给 172.16.2.1                |
| Q9     | D           | `Router(config)# router rip`               |
| Q10    | A、C、E       | DV · 30 秒 · hop count                      |
| Q11    | C、D         | 手工配置 + 别的路由器的更新                            |
| Q12    | C、D         | 挡一台 + permit any                           |
| Q13    | B           | standard 离目的近                              |
| Q14    | C           | 省略通配符 = 0.0.0.0                            |
| Q15    | D           | implicit deny → 丢弃                         |
| Q16    | C           | `(config)#` + 1–99 + 一个地址                  |
| Q17    | A、B         | 编号 1–99 + 一个源                              |
| Q18–19 | D           | Router2 E0 out                             |
| Q20    | B、D         | first match                                |
| Q21    | B、C         | 编号 100–199 + 协议、源、目的齐全                     |
| Q22    | D           | Sales Fa0/0 out                            |
| Q23    | A、C、E       | standard · 隐含 host · .100 被放行              |
| Q24    | B           | `deny 172.19.123.0 0.0.0.255` + permit any |
| Q25    | C（3）        | 一个 VLAN 一张表                                |
| Q26    | D           | 两台交换机上 VLAN1 的主机                           |
| Q27    | C（3）        | 不用 trunk：一个 VLAN 一根线                       |
| Q28    | A           | trunk                                      |
| Q29    | C           | RFC 1918 + PAT                             |

---

## 过完以后：自测清单

每一行都能**不看笔记**说出「为什么」，这个 Module 就过了；说不出来的回到对应小节。

| Module | 能做到                                                                                      |
| ------ | ---------------------------------------------------------------------------------------- |
| 1      | 给两三台路由器写两个方向的 `ip route`；默认路由怎么写、表里怎么显示；找不到路会怎样                                          |
| 2      | 给拓扑和 network 命令，推谁到不了谁；读 `[120/3]`；几个来源选哪条；浮动静态路由为什么能当备份                                 |
| 3      | 三张表各装什么；给 cost 和 RD 算 FD / S / FS；读 topology 输出的第一个数；successor 断了两种情况                    |
| 4      | 写 standard 和 extended ACL；通配符；host / any 什么时候能省；first match、implicit deny；放哪台哪个口哪个方向、为什么 |
| 5      | 几个 VLAN 几张表；广播谁收到；不用 trunk 几根线；access vs trunk；为什么跨 VLAN 要路由器                            |
| 6      | 公网 vs 私网；四个 NAT 术语；static vs PAT 各给谁用；PAT 挑端口的顺序；四条好处                                    |

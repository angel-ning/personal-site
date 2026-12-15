---
title:
  en: "Final Review · Start Here (ISOM 5190 Lec 1–6)"
  zh: "期末总复习 · 从这里开始（ISOM 5190 Lec 1–6）"
summary:
  en: "Organised around Prof. Dias's final exam guide: every heading of the guide's six modules mapped to the lecture slides and to the section of these review pages that teaches it, what the teacher stressed in the review class (EIGRP and ACLs are the focus; OSPF is not examined), what the guide leaves out, how the 29 review questions spread across the modules, the diagram question types, a one-page cram sheet, the pairs that get confused and a study order."
  zh: "按老师的 Final Exam Guide 重新整理：guide 六个 Module 的每个标题 → 课件哪几页 → 复习页哪一节；老师 review 课上强调的（EIGRP 和 ACL 是重点，OSPF 不考）；guide 没列、降级的内容；29 道 review 题落在哪个 Module；简答 / 画图题型；考前一页纸；容易混的几对；复习顺序。"
week: 0
date: 2026-12-09
tags: [FinalReview, ExamScope, RIP, EIGRP, ACL, VLAN, NAT]
---
# ISOM 5190 期末总复习 · 从这里开始

**主题：期末范围就是老师 Final Exam Guide 列的六个 Module，几乎 guide 写到的都会考。最重点是 EIGRP（Module 3）和 ACL（Module 4）；OSPF 不考。考法是选择题 + 简答题（画图）。**

> 优先级：🔴 必考核心 · 🟡 需要理解 · 🟢 了解即可
>
> **依据**：① 老师的 **Final Exam Guide**（`5190 final guide.pptx`，6 个 Module 的标题清单）；② 老师 review 课上口头强调的（我的课堂笔记）；③ Final Review 29 题（`5190 review q.pptx`）；④ 各讲板书。**Lab 1–6 不考**；Lec 7（VLSM / 汇总）和 Lec 8（AI 趋势）不在 guide 里。
>
> **Open book，所以这些页面以理解为主**：每个知识点讲「为什么」，能推出来的不用背；真正要查的数字和命令放在本地打印的 cheat sheet（`ISOM 5190/final/ISOM5190_cheatsheet.pdf`）。

> **只想看一页**：[期末完全讲解 · 只看这一页](../final-0b-guide-path/)——按 guide 的 34 个 bullet 逐条讲，复习课录播要点、29 道选择题和简答练习都插在对应知识点下面。**Lec 1 只考 Static and Default Route Configuration。**

## 复习页面

| 页面                                                         | 对应 guide         | 内容                                                                       |
| ---------------------------------------------------------- | ---------------- | ------------------------------------------------------------------------ |
| [Final Review 29 题解析](../final-1-mcq/)                     | 全部               | 每题答案 + 每个错误选项错在哪；ACL、RIP 的图可在模拟器里重放                                      |
| [路由从零讲（Lec 1–2）](../final-2-routing/)                      | Module 1、2       | 路由表、静态 / 默认路由、RIP 配置、AD（含「AD 可以改」）                                       |
| [**EIGRP 专题（Lec 3）**](../final-2b-eigrp/)                  | **Module 3（重点）** | Overview、Neighbor Table、Topology Table、DUAL FSM；读 show 输出；练习预设           |
| [**ACL 从零讲（Lec 4）**](../final-3-acl/)                      | **Module 4（重点）** | guide 的 15 个标题逐个讲，课件的 Standard Example 1–3、Extended Example 1–2 都能在模拟器里跑 |
| [VLAN、Bridge、Trunk、NAT、PAT（Lec 5–6）](../final-4-vlan-nat/) | Module 5、6       | VLAN 特性、路由器的角色、好处、trunk、标签；私网地址、NAT、Static NAT、PAT、好处                    |
| [课件里的 IOS 命令](../final-5-commands/)                        | 全部               | 老师说「all the commands」= 课件里出现的命令（Lab 不考）：在哪个提示符下打、每个词的意思、review 题里的陷阱     |
| [简答题与画图题练习](../final-6-sa/)                                | 全部               | 16 道考试形式的题：作答框 + 得分点 + 英文参考答案 + 中文解析                                     |

## 本页大纲

- **[1. 🔴 Final Guide 逐条对照](#1--final-guide-逐条对照)**
- **[2. 🔴 老师 review 课上强调的](#2--老师-review-课上强调的)**
- **[3. Guide 没列、不考或降级的](#3-guide-没列不考或降级的)**
- **[4. 29 道 review 题落在哪个 Module](#4-29-道-review-题落在哪个-module)**
- **[5. 核心地图：六讲是一个包的旅程](#5-核心地图六讲是一个包的旅程)**
- **[6. 🔴 简答 / 画图题型清单](#6--简答--画图题型清单)**
- **[7. 🔴 考前一页纸](#7--考前一页纸)**
- **[8. 🔴 容易混的几对](#8--容易混的几对)**
- **[9. 复习顺序](#9-复习顺序)**

---

## 1. 🔴 Final Guide 逐条对照

Guide 每一页只是一个 Module 的标题清单，标题基本就是课件的 slide 标题。下面把每个标题对到课件页码和复习页的小节。

### Module 1 · Static and Default Route Configuration（Lec 1）

| Guide 标题                               | 课件                   | 去哪看                                               |
| -------------------------------------- | -------------------- | ------------------------------------------------- |
| Static and Default Route Configuration | Lec 1 Slides 5–16、36 | [路由 §1–§4](../final-2-routing/#3--静态路由ip-routeq8) |

要会：读路由表、`ip route <网络> <掩码> <下一跳|出接口>`、默认路由 `ip route 0.0.0.0 0.0.0.0 <下一跳>`、两个方向都要配。

### Module 2 · RIP Configuration、Administrative Distance（Lec 2）

| Guide 标题                | 课件                 | 去哪看                                            |
| ----------------------- | ------------------ | ---------------------------------------------- |
| RIP Configuration       | Lec 2 Slides 3–11  | [路由 §6](../final-2-routing/#6--ripq5q6q9q10)   |
| Administrative Distance | Lec 2 Slides 12–14 | [路由 §7](../final-2-routing/#7--管理距离-ad几个来源选哪个) |

要会：RIP 四个特点、`router rip` + `network <classful>`、漏写 network 的后果（Q5）、读 `R … [120/3]`；**默认 AD 表**；**AD 可以改**（浮动静态路由）。

### Module 3 · EIGRP（Lec 3）🔴 重点

| Guide 标题                        | 课件           | 去哪看                                                                              |
| ------------------------------- | ------------ | -------------------------------------------------------------------------------- |
| EIGRP Overview                  | Slides 3–5   | [EIGRP §1–§2](../final-2b-eigrp/#1--eigrp-overviewslides-34q7)                   |
| Neighbor Table                  | Slides 6–7   | [EIGRP §3](../final-2b-eigrp/#3--neighbor-tableslides-67)                        |
| Topology Table                  | Slides 8–12  | [EIGRP §4](../final-2b-eigrp/#4--topology-tablefdrd接口状态slides-812)               |
| DUAL Finite-state Machine (FSM) | Slides 13–15 | [EIGRP §5–§6](../final-2b-eigrp/#5--successor-和-feasible-successorslides-1315q3) |

就是 Lec 3 的全部 15 页。

### Module 4 · ACL（Lec 4）🔴 重点

Guide 列了 15 个标题，几乎是 Lec 4 每一页；逐个对照表在 [ACL 页开头](../final-3-acl/#final-guide-的-15-个标题--本页哪里)。归成五块：

| 块                   | Guide 标题                                                                                                                                                                                               | 去哪看                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| 概念和两步配置             | ACL concepts · Basic ACL Creation Steps · Flowchart of ACL Test Matching Process                                                                                                                       | [ACL §1–§3](../final-3-acl/#1--acl-是什么路由器在哪一步检查)                      |
| 通配符                 | Wildcard Mask · Finding the Right Wildcard Mask to Match a Subnet · Keywords Any and Host                                                                                                              | [ACL §4](../final-3-acl/#4--通配符掩码-wildcard-maskq14q24)                |
| Permit / deny       | Implicit Deny Any Statement · Permit and Deny Statements                                                                                                                                               | [ACL §3.2](../final-3-acl/#32-implicit-denyslide-29)                  |
| Standard 和 Extended | Syntax Details for Configuring Standard IP ACLs · **Standard ACLs Example 1, 2 and 3** · Configuring Extended ACLs · Creating an extended ACL · Commands and logic · **Extended ACLs Example 1 and 2** | [ACL §5–§6](../final-3-acl/#5--standard-aclq12q16q17q23)              |
| 放在哪里                | Locating ACLs                                                                                                                                                                                          | [ACL §7](../final-3-acl/#7--放在哪里standard-近目的地extended-近源q13q19q22q24) |

Guide 点名了课件的 **Standard Example 1–3（Slides 38–40）** 和 **Extended Example 1–2（Slides 52–53）**，这五个例子在 ACL 页都有原图、逐行解读和模拟器。

### Module 5 · VLAN（Lec 5）

| Guide 标题                                           | 课件           | 去哪看                                                               |
| -------------------------------------------------- | ------------ | ----------------------------------------------------------------- |
| VLAN's                                             | Slides 2–4   | [VLAN §2](../final-4-vlan-nat/#2--vlan-是什么和传统-lan-有什么不同)          |
| VLAN Characteristics                               | Slides 5–6   | [VLAN §3](../final-4-vlan-nat/#3--vlan-的特性一个-vlan-一个广播域一张表q25q26) |
| The Role of Routers in VLANs                       | Slide 7      | [VLAN §4](../final-4-vlan-nat/#4--vlan-之间怎么通信路由器)                 |
| Benefits of VLANs · VLANs Improve Network Security | Slides 8–10  | [VLAN §5](../final-4-vlan-nat/#5--vlan-的好处)                       |
| Trunking Concepts · Frame Tagging                  | Slides 11–17 | [VLAN §6](../final-4-vlan-nat/#6--trunk-和打标签q27q28)               |

Bridge 和 bridging table 不在标题里，但 Q25 直接考了：[VLAN §1](../final-4-vlan-nat/#1--先补底子bridgeswitch-和-bridging-tableq25)。

### Module 6 · NAT 和 PAT（Lec 6）

| Guide 标题                          | 课件             | 去哪看                                                                                                     |
| --------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------- |
| Private Addressing                | Slides 2–4     | [NAT §7](../final-4-vlan-nat/#7--公网地址-vs-私网地址q1)                                                        |
| Network Address Translation (NAT) | Slides 5、13–16 | [NAT §8](../final-4-vlan-nat/#8--nat-怎么改地址--四个术语)                                                       |
| Static NAT                        | Slides 19–20   | [NAT §9](../final-4-vlan-nat/#9--static-nat-和-patdynamic-q29)                                           |
| Port Address Translation (PAT)    | Slides 21–24   | [NAT §9.1](../final-4-vlan-nat/#91-pat-怎么挑端口slide-24)；端口号基础在 [§10](../final-4-vlan-nat/#10--端口号pat-的基础) |
| NAT Benefits                      | Slide 25       | [NAT §11](../final-4-vlan-nat/#11--nat-的好处slide-25)                                                     |

---

## 2. 🔴 老师 review 课上强调的

我在 review 课上记的，每一句都对到复习页：

| 老师说的                                                                 | 意思                                                      | 去哪看                                                                       |
| -------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------- |
| Default AD table                                                     | 背默认 AD：直连 0、静态 1、EIGRP 90、RIP 120                       | [路由 §7](../final-2-routing/#7--管理距离-ad几个来源选哪个)                            |
| All the commands                                                     | 课件里出现的命令都要会读、会判断对错，包括在哪个提示符下打（Lab 的命令不考）                | [课件里的命令](../final-5-commands/)                                            |
| Static and default route configuration                               | `ip route` 两种写法 + 默认路由                                  | [路由 §3–§4](../final-2-routing/#3--静态路由ip-routeq8)                         |
| `config# router rip`                                                 | `router rip` 在全局配置模式下打                                  | [路由 §6.3](../final-2-routing/#63-配置-rip两条命令lec-2-slides-56q9)             |
| AD can be changed                                                    | 静态路由命令最后加 AD（浮动静态路由）                                    | [路由 §7.1](../final-2-routing/#71--ad-可以改老师-review-课强调)                    |
| EIGRP: faster convergence, using topology table to convert FS to S   | 拓扑表里早就有 FS，主路断了直接升级                                     | [EIGRP §1.2](../final-2b-eigrp/#12--为什么收敛快老师强调)                           |
| S keep in the topology table and routing table                       | successor 两张表都有；FS 只在拓扑表                                | [EIGRP §5.1](../final-2b-eigrp/#51--successor-和-feasible-successor-放在哪张表) |
| No S no FS, then run the DUAL                                        | 没有可用的 successor 和 FS，路由变 Active，DUAL 发 Query 重算         | [EIGRP §6.2](../final-2b-eigrp/#62--三种情况老师no-s-no-fs-then-run-the-dual)   |
| `show ip eigrp …`: first number is FD                                | `(2195456/2169856)`：第一个数是总距离（successor 那行就是 FD），第二个是 RD | [EIGRP §7.1](../final-2b-eigrp/#71--读-show-ip-eigrp-topology老师强调第一个数)     |
| ACL commands: global configure mode                                  | `access-list` 在 `(config)#` 下打                          | [ACL §2.1](../final-3-acl/#21-两步lec-4-slides-1314)                        |
| Implicit deny                                                        | 末尾看不见的 deny any                                         | [ACL §3.2](../final-3-acl/#32-implicit-denyslide-29)                      |
| Order: specific to general; frequently occurring comes first         | 具体在前；常匹配的在前（省 CPU）                                      | [ACL §3.3](../final-3-acl/#33-顺序很重要从具体到一般)                                |
| `host` can be omitted in standard ACL, but not extended ACL          | standard 默认通配符 0.0.0.0；extended 不能省                     | [ACL §4.3](../final-3-acl/#43--两个关键字-any-和-hostslides-2728老师强调)           |
| Wildcard mask                                                        | 255.255.255.255 − 子网掩码                                  | [ACL §4](../final-3-acl/#4--通配符掩码-wildcard-maskq14q24)                    |
| Extended ACL: protocol, source, destination (with wildcard) all must | Slide 42：至少三样                                           | [ACL §6.1](../final-3-acl/#61-语法slides-414245)                            |
| # of VLAN = # of switching table                                     | 几个 VLAN 几张表                                             | [VLAN §3](../final-4-vlan-nat/#3--vlan-的特性一个-vlan-一个广播域一张表q25q26)         |
| Access belongs to one VLAN, trunk belongs to all the VLANs           | access 口一个 VLAN；trunk 口所有 VLAN                          | [VLAN §6.1](../final-4-vlan-nat/#61-access-口-vs-trunk-口)                  |

---

## 3. Guide 没列、不考或降级的

| 内容                                         | 处理   | 理由                                                                                                                        |
| ------------------------------------------ | ---- | ------------------------------------------------------------------------------------------------------------------------- |
| **Lab 1–6**                                | ❌ 不考 | 已确认。Lab 才出现的命令（`router eigrp`、`switchport`、`ip nat …`、`no shutdown`、各种 `show`）都不收；Lec 5、Lec 6 课件没有配置命令，VLAN / NAT 只考概念和看图 |
| **OSPF**                                   | ❌ 不考 | 老师说不考；只需要认得 `O`、AD 110，用来排除选择题选项                                                                                          |
| Lec 1 的 DV / LS / hybrid 分类、AS / IGP / EGP | 🟢   | Guide Module 1 只写了静态和默认路由；只留 Q7（hybrid = EIGRP）、Q10（RIP = 距离矢量）需要的最少知识                                                    |
| RIP V1 vs V2（Lec 2 Slide 3）                | 🟢   | Guide 写的是 RIP Configuration；review 题没考，一句话带过                                                                              |
| RTP                                        | 🟢   | 课件没讲；Q4 考了 RTP，能从名字推出答案即可                                                                                                 |
| ACL 规则和常见错误（Lec 4 Slides 56–59）            | 🟢   | Guide 没列；其中「具体在前、常用在前」老师口头讲过，算 🔴                                                                                         |
| Dynamic NAT（Lec 6 Slides 17–18）            | 🟡   | Guide 只写 Static NAT 和 PAT；用来对比                                                                                            |
| 端口号（Lec 6 Slides 6–12、Lec 4 Slide 43）      | 🔴   | Guide 没单列，但 PAT 和 extended ACL 都要用；只用课件表里的端口（没有 SSH 22、HTTPS 443）                                                         |
| NAT 的问题（Lec 6 Slide 26）                    | 🟢   | Guide 只写 NAT Benefits；注意 Slide 25 把「难以追踪」列在**好处**里                                                                        |
| Lec 7 VLSM / 汇总、Lec 8                      | ❌    | 不在 guide 里                                                                                                                |

---

## 4. 29 道 review 题落在哪个 Module

| Module        | 题号           | 题数     |
| ------------- | ------------ | ------ |
| 1 · 静态 / 默认路由 | Q8、Q11       | 2      |
| 2 · RIP、AD    | Q5、Q6、Q9、Q10 | 4      |
| 3 · **EIGRP** | Q2、Q3、Q4、Q7  | 4      |
| 4 · **ACL**   | Q12–Q24      | **13** |
| 5 · VLAN      | Q25–Q28      | 4      |
| 6 · 私网地址、PAT  | Q1、Q29       | 2      |

**按知识点细分**：

| 知识点                                 | 题号                  |
| ----------------------------------- | ------------------- |
| ACL 编号 + 语法对不对（standard / extended） | Q12、Q16、Q17、Q21、Q24 |
| ACL 放哪台路由器、哪个接口、哪个方向                | Q13、Q19、Q22、Q24     |
| 通配符（0.0.0.0、host、省略、整个网段）           | Q12、Q14、Q23、Q24     |
| first match / implicit deny         | Q15、Q20             |
| 读 running-config 里的 ACL             | Q23                 |
| RIP：特点、命令、读路由表、漏写 network           | Q5、Q6、Q9、Q10        |
| EIGRP：三张表、FS、RTP、混合                 | Q2、Q3、Q4、Q7         |
| 静态路由命令、三种学路方式                       | Q8、Q11              |
| VLAN：一个 VLAN 一张表、广播范围、trunk         | Q25–Q28             |
| 公网地址唯一、RFC 1918 + PAT               | Q1、Q29              |

---

## 5. 核心地图：六讲是一个包的旅程

```
PC1 (192.168.10.5, VLAN 10)
  │ ① Module 5：交换机按端口知道它在 VLAN 10，查 VLAN 10 的 switching table
  │            广播（ARP）只在 VLAN 10 里传；跨交换机走 trunk，帧里加 802.1Q 标签
  ▼
路由器 R1（VLAN 10 的网关）
  │ ② Module 4：进接口时查 inbound ACL（extended 放这里：离源近）
  │ ③ Module 1–3：查路由表 —— 路是怎么来的？
  │            C 直连 / S 静态 / S* 默认 / R RIP / D EIGRP；多个来源比 AD
  │            EIGRP 的 successor 断了 → FS 立刻顶上
  │ ④ Module 4：出接口时查 outbound ACL（standard 放离目的地近的路由器 out）
  ▼
边界路由器
  │ ⑤ Module 6：NAT / PAT：私网源地址 192.168.10.5:49152 → 公网 200.1.1.1:49152
  ▼
Internet（只认公网地址；私网地址的包被直接丢掉）
```

**一句话**：Module 5 管二层怎么分组，Module 1–3 管三层怎么选路，Module 4 管路由器上谁能过，Module 6 管出门时换地址。

---

## 6. 🔴 简答 / 画图题型清单

| 题型              | 给你什么                        | 你要写 / 画什么                           | 练习                    |
| --------------- | --------------------------- | ----------------------------------- | --------------------- |
| **EIGRP 选路**    | 每个邻居的链路 cost + RD           | 总距离表、FD、successor、FS、断线后怎样、各存哪张表    | [SA5](../final-6-sa/) |
| **读 EIGRP 拓扑表** | `show ip eigrp topology` 输出 | P / A、括号两个数、谁是 S / FS、路由表里显示什么      | SA6b                  |
| EIGRP 三张表       | —                           | 每张表放什么、怎么来、show 命令                  | SA6                   |
| RIP vs EIGRP    | —                           | 类型、metric、更新、表、收敛、AD                | SA3                   |
| **ACL 设计**      | 拓扑 + 需求（谁不能访问谁）             | ACL 命令 + 哪台路由器、哪个接口、哪个方向 + 理由       | SA7、SA8               |
| ACL 改错          | 一段错的 ACL                    | 错在哪（顺序 / 通配符 / 忘 permit）、改写         | SA9                   |
| 通配符             | 主机 / 网段 / 范围                | 地址 + 通配符                            | SA10                  |
| RIP 配置推断        | 拓扑 + 每台路由器的 network 命令      | 每台缺哪些网络、为什么、补什么命令                   | SA1                   |
| 静态 / 默认路由       | 两三台路由器的拓扑                   | 每台的 `ip route`，两个方向                 | SA2                   |
| AD 选路           | 几个来源报的同一目的地                 | 哪条进表、断了以后换谁、浮动静态路由                  | SA4                   |
| VLAN 表和包路径      | 一台交换机 + VLAN 分配 + 路由器       | 每个 VLAN 的表；广播谁收到；跨 VLAN 每段 MAC / IP | SA11                  |
| Trunk           | 两台交换机 + VLAN                | 几根线、标签在哪加和去掉、ISL vs 802.1Q          | SA12                  |
| NAT / PAT 表     | 内部主机、公网地址、服务器               | NAT 表；四段 IP:port (S, D)；术语          | SA13                  |
| NAT 方案          | 公网地址数 + 人数                  | Static NAT 给服务器、PAT 给员工、算地址数        | SA14                  |

---

## 7. 🔴 考前一页纸

考场上用的是本地打印的 cheat sheet PDF（排版更紧凑、按「要做什么 → 用什么命令」查）。这里是网页版的同一份要点。

**Module 1–2 · 静态路由、RIP、AD**

- 路由表代码：**C** 直连 · **S** 静态 · **S\*** 默认 · **R** RIP · **D** EIGRP
- 默认 AD：直连 **0** · 静态 **1** · EIGRP **90** · RIP **120** · EIGRP 外部 170 · 未知 255。**小的赢**；先比最长前缀，再比 AD，再比 metric。**AD 可以改**：`ip route <网络> <掩码> <下一跳> 130` = 浮动静态路由。
- 静态：`ip route <网络> <掩码> <下一跳|出接口>`（全局模式）；默认：`ip route 0.0.0.0 0.0.0.0 <下一跳>`
- **RIP**：距离矢量 · hop count · 最多 15 跳（16 不可达）· 30 秒广播 · AD 120 · `router rip`（`(config)#`）+ `network <classful>` · network = 发、收、通告

**Module 3 · EIGRP**

- Cisco 私有 · advanced DV / **hybrid** · metric = bandwidth + delay · Hello 发现邻居 · 部分触发更新 · **AD 90** · 路由表 **D**
- **三张表**：neighbor（Hello、hold time）· topology（所有路，(总距离 / RD)，P / A）· routing（只有 successor）
- 总距离 = 链路 cost + RD；**FD = 最小总距离**；successor = FD 那条（最多 4 条等价）
- **FS：RD < FD**（等于不算），只在 topology table；**S 两张表都有**
- 收敛快：successor 断了 → FS 立刻升级，保持 Passive；**没有 FS → Active，DUAL 发 Query**
- `show ip eigrp topology` 括号 **(第一个数 = 总距离 / FD，第二个数 = RD)**；`show ip route` 方括号 **\[AD / metric]**
- RTP = EIGRP 的可靠传输（🟢，Q4）；课件不要求配置 EIGRP，只要求读懂表和 show 输出

**Module 4 · ACL**

- 1–99 standard（只看源）· 100–199 extended（协议 + 源 + 目的 + 端口，前三样必写）
- 建：`access-list …`（`(config)#`，全局模式）· 挂：`ip access-group N in|out`（`(config-if)#`）
- 从上往下，**first match**，后面不看；末尾 **implicit deny any** → 记得 `permit any` / `permit ip any any`；没挂 ACL = 全放行
- 顺序：**具体在前**、**常匹配的在前**
- 通配符 = 255.255.255.255 − 掩码；0 要比、1 不管 · `host X` = `X 0.0.0.0` · `any` = `0.0.0.0 255.255.255.255` · **standard 可省 host（默认 0.0.0.0），extended 不能省**
- **Standard 近目的地（out）· Extended 近源（in）**
- 只有 tcp / udp 能写端口；`eq` 紧跟目的地址 = 目的端口，紧跟源地址 = 源端口
- 端口（Slide 43）：FTP 20/21 · Telnet 23 · SMTP 25 · DNS 53 · TFTP 69 · HTTP 80（www）· POP3 110 · SNMP 161 · RIP 520

**Module 5 · VLAN**

- 一个 VLAN = 一个广播域 = **一张 switching（bridging）表**；**几个 VLAN 几张表**
- **access 口属于一个 VLAN；trunk 口属于所有 VLAN**
- 不用 trunk：几个 VLAN 几根线；用 trunk：1 根 + 标签
- 标签：上 trunk 时加、最后一台交换机去掉 · **ISL** Cisco 私有（包整帧）· **802.1Q** IEEE 标准
- 跨 VLAN 要路由器，每个 VLAN 一个唯一网段 + 一个网关
- 好处：搬位置不改地址、控制广播、安全（没用的端口放低权限 VLAN）

**Module 6 · NAT、PAT**

- 公网地址 Internet 唯一 · 私网 RFC 1918：**10.0.0.0/8 · 172.16.0.0–172.31.255.255 · 192.168.0.0/16**
- Inside local（内部主机的私网地址）· Inside global（代表它的公网地址）· Outside local / global（外部主机）
- **Static NAT** 1:1 固定（给外部要访问的服务器）· **PAT / overload** 多对一靠源端口 · Dynamic NAT 地址池、用完丢包（🟡）
- PAT：保留原端口 → 找第一个可用端口 → 换下一个 IP → 都没有才丢
- 端口范围：0–1023 well-known · 1024–49151 registered · 49152–65535 dynamic
- 好处（Slide 25 四条）：换 ISP 不用重新编址 · 省公网地址（端口复用）· 不对外通告内部地址和拓扑 · 难以追踪（黑客找不到原始地址）
- 出去改源，回来改目的；/n 有 2^(32−n) 个地址，减 2 个可用

---

## 8. 🔴 容易混的几对

| 容易混                                | 区别                                                               |
| ---------------------------------- | ---------------------------------------------------------------- |
| FD vs RD                           | FD = 我到目的地的最小总距离；RD = 邻居说它到目的地的距离                                |
| Successor vs Feasible successor    | 主路由，路由表 + 拓扑表；备份，只在拓扑表，条件 RD < FD                               |
| 括号里的两个数                            | `(2195456/2169856)` = (总距离 / RD)；`[90/2195456]` = \[AD / metric] |
| Passive vs Active                  | 稳定可用 / DUAL 正在重算（没有 FS 时）                                        |
| DUAL vs RTP                        | 算路的算法 / 可靠传输协议                                                   |
| 子网掩码 vs 通配符                        | 掩码 1 = 网络位；通配符 0 = 要比。/24：掩码 255.255.255.0，通配符 0.0.0.255         |
| `access-list` vs `ip access-group` | 前者建清单（全局），后者挂接口（接口模式）                                            |
| in vs out                          | 站在路由器里看：进这个口是 in，出这个口是 out                                       |
| Standard 放哪 vs Extended 放哪         | 只看源的放目的地附近；看得细的放源附近                                              |
| host 省略                            | standard 可以；extended 不行                                          |
| 静态路由 vs 默认路由                       | 默认路由的网络和掩码是 0.0.0.0 0.0.0.0，路由表里 S\*                             |
| Access 口 vs Trunk 口                | 一个 VLAN / 所有 VLAN                                                |
| ISL vs 802.1Q                      | Cisco 私有 / IEEE 标准（Slide 16）                                     |
| Inside local vs Inside global      | 内部主机的私网地址 / 它对外的公网地址                                             |
| Static NAT vs PAT                  | 一对一固定 / 多对一靠端口                                                   |

---

## 9. 复习顺序

1. **[EIGRP 专题](../final-2b-eigrp/)**：老师说的重点。做完板书例题、模拟器的三道练习、`eigrpfs` 和 `eigrpshow` 两组点选题，要能全对。
2. **[ACL](../final-3-acl/)**：另一个重点，题最多。按开头的 15 个 guide 标题过一遍；重点是 §4 通配符和 host、§5.3 和 §6.5 的五个课件例子、§7 放哪里的四步法、§9 四张 review 图。
3. **[29 题解析](../final-1-mcq/)**：自己做一遍，记下错题号，回到对应页。
4. **[路由](../final-2-routing/)**：静态 / 默认路由命令、RIP 的 network（Q5）、默认 AD 表和「AD 可以改」。
5. **[VLAN + NAT](../final-4-vlan-nat/)**：几个 VLAN 几张表、access vs trunk、trunk 线数、RFC 1918、Static NAT、PAT 的端口规则。
6. **[课件里的命令](../final-5-commands/)**：老师说 all the commands，重点看 §0 提示符和 §5 陷阱表。
7. **[简答题](../final-6-sa/)**：手写 SA5、SA6b、SA7、SA11、SA13 这五道画图题，再对得分点。
8. 考前再看一遍本页 §2、§7、§8。

---
title:
  en: "Final Review · ACLs from Zero (Lec 4): Standard, Extended, Wildcards, Placement"
  zh: "期末复习 · ACL 从零讲（Lec 4）：Standard、Extended、通配符、放在哪里"
summary:
  en: "Lec 4 rebuilt for someone who has never seen it, because 13 of the 29 review questions are ACLs: what an ACL does and where a router checks it (in / out), the two configuration steps (access-list + ip access-group), numbers, first match and the implicit deny, wildcard masks (host / any, mask → wildcard), standard and extended syntax read token by token, port numbers and operators, why standard goes near the destination and extended near the source, a four-step method for 'which interface, which direction' questions, the four review exhibits replayed in a simulator, rules, common errors and show commands."
  zh: "Final Review 29 题里 13 题是 ACL，所以把 Lec 4 按「完全没学过」重讲：ACL 是干什么的、路由器在哪一步检查（in / out）；配置两步（access-list + ip access-group）；编号；first match 和 implicit deny；通配符（host / any、掩码 → 通配符）；standard 和 extended 逐个词读懂；端口号和运算符；为什么 standard 放离目的地近、extended 放离源近；「哪个接口、哪个方向」四步做题法；review 四张图在模拟器里重放；规则、常见错误和查看命令。"
week: 0
date: 2026-12-09
tags: [FinalReview, ACL, Standard ACL, Extended ACL, Wildcard Mask, Implicit Deny, access-group]
---
# 期末复习 · ACL 从零讲（Lec 4）

**主题：ACL 是挂在路由器接口上的一张「放行 / 拒绝」清单。路由器从上往下逐条比，第一条匹配的说了算；一条都不匹配就拒绝。Standard 只看源地址，所以放离目的地近；Extended 能看源、目的、协议、端口，所以放离源近。**

> 优先级：🔴 必考核心 · 🟡 需要理解 · 🟢 了解即可
>
> **依据**：Final guide Module 4 一共列了 15 个标题，几乎是 Lec 4 Slides 3–55 每一页；老师在 review 课上说 **ACL 和 EIGRP 是最重点**。Final Review **Q12–Q24 共 13 题**（占 45%）。简答题最可能考：给拓扑写 ACL + 说放在哪台路由器、哪个接口、哪个方向、为什么。原始笔记：[第 4 周](../../lectures/week-04/) · [Lab 4](../../labs/lab-04/)。

> **🧠 老师 review 课上强调的（我的课堂笔记）**
>
> - ACL 的命令（`access-list`）在 **global configuration mode** 下输入。
> - **Implicit deny**：每个 ACL 末尾都有看不见的 deny any。
> - 顺序：**specific to general**（具体的在前）；**frequently occurring comes first**（常匹配的在前，省 CPU）。
> - **`host` 关键字**：standard ACL 里**可以省略**，extended ACL 里**不能省**。
> - Wildcard mask。
> - Extended ACL：**protocol、source、destination（含通配符）都必须写**。
>
> 对应 [§2.1](#21-两步lec-4-slides-1314)、[§3](#3--first-match-和-implicit-denyq15q20)、[§4.3](#43--两个关键字-any-和-hostslides-2728老师强调)、[§6.1](#61-语法slides-414245)。

### Final guide 的 15 个标题 → 本页哪里

| Guide 标题                                          | 课件           | 本页                                                                   |
| ------------------------------------------------- | ------------ | -------------------------------------------------------------------- |
| ACL concepts                                      | Slides 3–12  | [§1](#1--acl-是什么路由器在哪一步检查)                                           |
| Basic ACL Creation Steps                          | Slides 13–16 | [§2](#2--配置两步--编号)                                                   |
| Flowchart of ACL Test Matching Process            | Slide 17     | [§3.1](#31-first-match-和-slide-17-的流程图)                              |
| Wildcard Mask                                     | Slides 19–24 | [§4.1](#41-它是干什么的)                                                   |
| Finding the Right Wildcard Mask to Match a Subnet | Slides 25–26 | [§4.2](#42-子网--通配符255255255255--子网掩码slides-2526)                     |
| Keywords Any and Host                             | Slides 27–28 | [§4.3](#43--两个关键字-any-和-hostslides-2728老师强调)                         |
| Implicit Deny Any Statement                       | Slide 29     | [§3.2](#32-implicit-denyslide-29)                                    |
| Permit and Deny Statements                        | Slide 30     | [§3.2](#32-implicit-denyslide-29)                                    |
| Syntax Details for Configuring Standard IP ACLs   | Slides 35–37 | [§5.1](#51-语法slides-3537)                                            |
| Standard ACLs Example 1, 2 and 3                  | Slides 38–40 | [§5.3](#53--standard-acl-example-1-2-3slides-3840)                   |
| Configuring Extended ACLs                         | Slides 41–42 | [§6.1](#61-语法slides-414245)                                          |
| Extended ACLs – Creating an extended ACL          | Slide 45     | [§6.1](#61-语法slides-414245)                                          |
| Extended ACLs Commands and logic                  | Slides 46–51 | [§6.2](#62-端口运算符slide-46)–[§6.4](#64--commands-and-logicslides-4851) |
| Extended ACLs Example 1 and 2                     | Slides 52–53 | [§6.5](#65--extended-acl-example-1-和-2slides-5253)                   |
| Locating ACLs                                     | Slides 54–55 | [§7](#7--放在哪里standard-近目的地extended-近源q13q19q22q24)                   |

Guide **没列**的：Slides 56–59（规则、常见错误）→ 降为 🟢，放在 [§10](#10--规则常见错误查看命令)，其中老师口头强调过的两条（具体在前、常用在前）已经放进 §3.3。

## 本页大纲

- **[0. 核心地图](#0-核心地图)**
- **[1. 🔴 ACL 是什么，路由器在哪一步检查](#1--acl-是什么路由器在哪一步检查)**
- **[2. 🔴 配置两步 + 编号](#2--配置两步--编号)**
- **[3. 🔴 First match 和 implicit deny（Q15、Q20）](#3--first-match-和-implicit-denyq15q20)**
- **[4. 🔴 通配符掩码 Wildcard mask（Q14、Q24）](#4--通配符掩码-wildcard-maskq14q24)**
- **[5. 🔴 Standard ACL（Q12、Q16、Q17、Q23）](#5--standard-aclq12q16q17q23)**
- **[6. 🔴 Extended ACL（Q21）](#6--extended-aclq21)**
- **[7. 🔴 放在哪里：Standard 近目的地，Extended 近源（Q13、Q19、Q22、Q24）](#7--放在哪里standard-近目的地extended-近源q13q19q22q24)**
- **[8. 🔴 两个例子逐词读懂，并放进模拟器](#8--两个例子逐词读懂并放进模拟器)**
- **[9. 🔴 Final Review 的四张拓扑：在模拟器里重放](#9--final-review-的四张拓扑在模拟器里重放)**
- **[10. 🟢 规则、常见错误、查看命令](#10--规则常见错误查看命令)**
- **[11. 点选练习和自测题](#11-点选练习和自测题)**

---

## 0. 核心地图

```
                    ┌─────────── 第 1 步：在全局模式建清单 ───────────┐
Router(config)# access-list <编号> permit|deny <条件>
                    │ 编号 1–99 = Standard：条件只有「源 IP」
                    │ 编号 100–199 = Extended：协议 + 源 IP + 目的 IP + 端口
                    │ 从上往下比，第一条匹配就执行（first match）
                    │ 全不匹配 → 末尾隐藏的 deny any（implicit deny）
                    └──────────────────────────────────────────────────┘
                    ┌─────────── 第 2 步：在接口模式挂上去 ───────────┐
Router(config)# interface <接口>
Router(config-if)# ip access-group <编号> in|out
                    │ in  = 包进这个接口时检查（还没查路由表）
                    │ out = 包从这个接口出去时检查（已查完路由表）
                    │ Standard 挂在离目的地最近的路由器；Extended 挂在离源最近的路由器
                    └──────────────────────────────────────────────────┘
```

---

## 1. 🔴 ACL 是什么，路由器在哪一步检查

**ACL (Access Control List，访问控制列表)**：一组按顺序排的 **permit（放行）/ deny（拒绝）** 语句，路由器用它检查经过某个接口的包，决定让不让过。最常见的用途是**过滤流量**（例如不让学生访问考试服务器）；Lab 6 里它还被用来**挑出要做 NAT 的地址**。

### 1.1 Inbound vs Outbound（板书 p.2）

![板书：路由器处理一个包的 4 步：① De-encapsulation ② Check inbound ACL（permit → 去 ③；deny → 丢）③ Refer to R.T.（找不到 → filter；找到 → forward 到出接口，去 ④）④ Check outbound ACL（permit / deny）](images/l4_board_steps.png)

*板书：路由器处理一个包的 4 步：① De-encapsulation ② Check inbound ACL（permit → 去 ③；deny → 丢）③ Refer to R.T.（找不到 → filter；找到 → forward 到出接口，去 ④）④ Check outbound ACL（permit / deny）（Lec 4 板书 p.2）*

| 步                  | 做什么                               | 结果                            |
| ------------------ | --------------------------------- | ----------------------------- |
| ① De-encapsulation | 拆掉二层帧头，拿出 IP 包                    | —                             |
| ② **Inbound ACL**  | 这个**入口**接口挂了 `in` 方向的 ACL 吗？有就逐条比 | deny → 丢；permit 或没有 ACL → 去 ③ |
| ③ 查路由表             | 目的 IP 去哪个出接口                      | 找不到且没默认路由 → 丢；出口 = 入口 → 也丢    |
| ④ **Outbound ACL** | 这个**出口**接口挂了 `out` 方向的 ACL 吗？     | deny → 丢；permit → 封装成帧发出去     |

- **in**：从外面**进入**这个接口的包。好处是被拒的包连路由表都不用查，省 CPU。
- **out**：从这个接口**发出去**的包（路由表已经决定从这里出去）。
- 方向永远是**站在路由器里面**看：对 E0 来说，「进入 LAN 的包」是 E0 **out**，「从 LAN 来的包」是 E0 **in**。

> **🧠 课堂笔记（11.18）**
>
> ① standard close to destination，extended close to source；② 路由表里没有、也没有默认路由 → filter；从同一个接口进来又要从同一个接口出去 → 也 filter；③ implicit deny。

### 1.2 一个接口能挂几个

**每个接口、每个方向、每种协议，最多一个 ACL**（课外常说 one ACL per protocol, per direction, per interface）。同一个接口可以 in 挂一个、out 挂一个。

---

## 2. 🔴 配置两步 + 编号

### 2.1 两步（Lec 4 Slides 13–14）

![Basic ACL Creation Steps：第 1 步在全局配置模式下用 access-list 一行行建清单；第 2 步进接口用 ip access-group 50 out 挂上去](images/l4_13.png)

*Basic ACL Creation Steps：第 1 步在全局配置模式下用 access-list 一行行建清单；第 2 步进接口用 ip access-group 50 out 挂上去（Lec 4 Slide 13）*

Slide 13 的要点：

- 用 **`access-list` 全局配置命令**建 ACL 的每一行（提示符是 `Router(config)#`，老师特地强调是 global configuration mode）。
- 每一行列出一组**匹配条件**；同一个 ACL 的每一行用**同一个编号**。
- 按输入的**先后顺序**排列，**顺序很重要**（top down）。
- 进接口后用 **`ip access-group <编号> in|out`** 挂上去（Slide 14）。方向永远**站在路由器中间**看。每个接口每种协议可以挂一个 in、一个 out。

```
! 第 1 步：建清单（全局配置模式）
Router(config)# access-list 10 deny host 192.168.1.10
Router(config)# access-list 10 permit any

! 第 2 步：挂到接口上，说清方向（接口配置模式）
Router(config)# interface g0/0
Router(config-if)# ip access-group 10 out
```

只做第 1 步、不做第 2 步，ACL 不起任何作用（Slide 59 的常见错误「Do not apply the ACL to an interface」）。

> **⚠️ 挂接口的命令只有 ip access-group（Q19 的陷阱）**
>
> | 写法                                          | 对不对                      |
> | ------------------------------------------- | ------------------------ |
> | `Router(config-if)# ip access-group 10 out` | ✅                        |
> | `Router(config)# access-list 10 in E0`      | ❌ 没有这种写法                 |
> | `Router(config-if)# access-list 10 in`      | ❌ access-list 是建清单，不是挂接口 |
> | `Router(config)# access-group 10 out`       | ❌ 缺 `ip`，而且不在接口模式        |
> | `Router# access-list 10 permit any`         | ❌ `#` 是特权模式，不能配置（Q16）    |

### 2.2 编号决定类型（Slides 15、18、36）

| 编号                    | 类型                 |
| --------------------- | ------------------ |
| **1–99**、1300–1999    | **Standard IP**    |
| **100–199**、2000–2699 | **Extended IP**    |
| 600–699               | AppleTalk          |
| 800–899 / 900–999     | IPX / Extended IPX |

**编号和写法必须对得上**：99 号写成 extended 的样子、148 号写成 standard 的样子，都是语法错误（Q17、Q21、Q24 的大量干扰项都在考这个）。也可以用名字代替编号（named ACL），课件只提了一句。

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

---

## 3. 🔴 First match 和 implicit deny（Q15、Q20）

### 3.1 First match 和 Slide 17 的流程图

![Flowchart of the ACL Test Matching Process：Match First Test? → Match Next Tests? → Match Last Tests? 任何一步 YES 就 Permit 或 Deny；全部 NO → Implicit Deny 进垃圾桶](images/l4_17.png)

*Flowchart of the ACL Test Matching Process：Match First Test? → Match Next Tests? → Match Last Tests? 任何一步 YES 就 Permit 或 Deny；全部 NO → Implicit Deny 进垃圾桶（Lec 4 Slide 17）*

Slide 17 的四句话，每句都能出判断题：

1. ACL lines are processed **sequentially (top-down)**：从上往下一行行比。
2. When a criteria is matched, the packet is permitted or denied and **no other testing occurs** on that packet：匹配了就执行，后面不再比。
3. If **no ACL test matches**, the packet is **denied by default**：全不匹配就丢（implicit deny）。
4. If **ACLs are not configured** on the router, **all packets will be permitted**：没挂 ACL 的接口什么都放行。

路由器从**第一行开始往下**比，**第一条匹配的语句**决定 permit 还是 deny，**后面的全部不看**（Q20：the action is performed + the remaining statements are not checked）。

Slide 57：*The match condition is examined first. The permit or deny is examined only if the match is true.* 先看条件对不对得上，对上了才看动作。

### 3.2 Implicit deny（Slide 29）

**每个 ACL 末尾都有一条看不见的 `deny any`**（Slides 29、57）。Slide 29 的说法：*By default, an interface will allow all traffic in both directions. Once an ACL is applied, the default state switches to deny all traffic in the direction of the ACL.* 挂之前全放，挂上以后这个方向变成「默认拒绝」。一条都没匹配上的包被丢弃（Q15）。所以：

- 只写 deny 不写 permit 的 ACL = **什么都挡**（Q12 选项 A）。
- 想「挡一个、放其他所有」必须在最后写 `permit any`（standard）或 `permit ip any any`（extended）。
- Slide 30（Permit and Deny Statements）：*Except in special circumstances, every ACL must have **at least one permit** statement.* 只有 deny 的 ACL 加上 implicit deny，会把这个方向的流量全部挡掉。

### 3.3 顺序很重要：从具体到一般

> **✍️ 板书 p.3：两行换个顺序，结果就变了（课堂例题）**
>
> | 顺序 ⓐ                         | 顺序 ⓑ                         |
> | ---------------------------- | ---------------------------- |
> | `permit 192.168.1.10`        | `deny 192.168.1.0 0.0.0.255` |
> | `deny 192.168.1.0 0.0.0.255` | `permit 192.168.1.10`        |
>
> 包从 192.168.1.10 来：ⓐ 第 1 行就匹配 → **permit**；ⓑ 第 1 行（整个网段）先匹配 → **deny**，第 2 行永远轮不到。
>
> 规则（Slide 57）：**specific hosts first, general filters last**，具体的放前面。

> **🧠 老师强调的两条顺序规则**
>
> 1. **Specific to general**：具体的（一台主机）放前面，一般的（整个网段、any）放后面。否则具体那行永远轮不到（上面顺序 ⓑ）。
> 2. **Frequently occurring comes first**：在不影响结果的前提下，**最常被匹配的条件放前面**。路由器对每个包都要从第一行比起，常见的包早点匹配上，就少比几行，省 CPU（Slide 58：ACL 吃 CPU）。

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

---

## 4. 🔴 通配符掩码 Wildcard mask（Q14、Q24）

### 4.1 它是干什么的

ACL 里每个地址后面跟一个**通配符掩码**，说明这个地址的**哪些位要比、哪些位不管**：

- 通配符的 **0 位 = 必须一样**（check）
- 通配符的 **1 位 = 不管**（ignore）

和子网掩码**正好相反**（子网掩码 1 = 网络位）。

### 4.2 子网 → 通配符：255.255.255.255 − 子网掩码（Slides 25–26）

Slide 25–26 的两步法（**Finding the Right Wildcard Mask to Match a Subnet**）：

1. **Step 1**：把子网掩码写成点分十进制（/20 → 255.255.240.0）。
2. **Step 2**：用 **255.255.255.255 减去**它（255.255.255.255 − 255.255.240.0 = **0.0.15.255**）。

![172.16.32.0/20：255.255.255.255 − 255.255.240.0 = 0.0.15.255；范围 172.16.32.0–172.16.47.255 → access-list 6 permit 172.16.32.0 0.0.15.255](images/l4_26.png)

*172.16.32.0/20：255.255.255.255 − 255.255.240.0 = 0.0.15.255；范围 172.16.32.0–172.16.47.255 → access-list 6 permit 172.16.32.0 0.0.15.255（Lec 4 Slide 26）*

| 想匹配                    | 子网掩码            | 通配符                 | ACL 里怎么写                                         |
| ---------------------- | --------------- | ------------------- | ------------------------------------------------ |
| 一台主机 192.168.1.10      | /32             | **0.0.0.0**         | `192.168.1.10 0.0.0.0` = **`host 192.168.1.10`** |
| 一个 /24 网段 172.19.123.0 | 255.255.255.0   | **0.0.0.255**       | `172.19.123.0 0.0.0.255`                         |
| 一个 /16 网段 172.16.0.0   | 255.255.0.0     | 0.0.255.255         | `172.16.0.0 0.0.255.255`                         |
| 一个 /20 网段 172.16.32.0  | 255.255.240.0   | 0.0.15.255          | `172.16.32.0 0.0.15.255`                         |
| 一个 /30 串口链路 10.1.0.0   | 255.255.255.252 | 0.0.0.3             | `10.1.0.0 0.0.0.3`                               |
| 所有地址                   | —               | **255.255.255.255** | `0.0.0.0 255.255.255.255` = **`any`**            |

### 4.3 🔴 两个关键字 any 和 host（Slides 27–28，老师强调）

- **`any`** = `0.0.0.0 255.255.255.255`，匹配所有地址（Slide 27：*a shortcut for 0.0.0.0 255.255.255.255*）。
- **`host X`** = `X 0.0.0.0`，只匹配这一台（Slide 27：*replaces 0.0.0.0 as a wildcard mask, meaning all bits must be checked*）。

**`host` 能不能省（Slide 28 + 老师强调）**：

|                                     | Standard ACL                      | Extended ACL                                         |
| ----------------------------------- | --------------------------------- | ---------------------------------------------------- |
| 写 `host 192.168.1.10`               | ✅                                 | ✅                                                    |
| 写 `192.168.1.10 0.0.0.0`            | ✅                                 | ✅                                                    |
| 只写 `192.168.1.10`（**省略 host 和通配符**） | ✅ 默认通配符 0.0.0.0，等于 host（Slide 37） | ❌ **不能省**：extended 有源和目的两个地址，省了路由器分不清后面那个数是通配符还是目的地址 |

Slide 28 的例子，这两行**完全一样**：

```
Router(config)# access-list 75 deny host 192.168.1.10
Router(config)# access-list 75 deny 192.168.1.10
```

Q14、Q23：`access-list 2 deny 172.16.5.24` 就是挡这一台，等于隐含了 host。

> **⚠️ Q24 的陷阱：0.0.0.0 配网络号**
>
> `access-list 61 deny 172.19.123.0 0.0.0.0`：0.0.0.0 要求 32 位全部一样，只匹配「172.19.123.0」这**一个地址**——网络号本身，没有任何主机用它。所以这条什么都挡不住。要挡整个网段必须是 **0.0.0.255**。
>
> 同理 Q12 选项 E：`192.5.5.0 0.0.0.255` 挡的是整个网段，题目只要挡一台。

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

---

## 5. 🔴 Standard ACL（Q12、Q16、Q17、Q23）

### 5.1 语法（Slides 35–37）

```
Router(config)# access-list <1–99> {permit | deny} source-address [source-mask] [log]
```

| Slide 原文                                                                                                       | 中文                      |
| -------------------------------------------------------------------------------------------------------------- | ----------------------- |
| All statements with the **same number** are in the **same ACL**                                                | 编号一样 = 同一个 ACL          |
| Numbers **1–99 and 1300–1999**                                                                                 | 其他编号都不是 standard IP ACL |
| A **permit or deny** action **must** be configured                                                             | 动作必填                    |
| The **source-address** parameter **must** be configured                                                        | 源地址必填（standard 只有这一个条件） |
| The **source-mask** parameter is **optional** … if omitted, IOS assumes **0.0.0.0**                            | 通配符可以不写，不写 = 只匹配这一个地址   |
| The optional **log** keyword … periodic log message listing the number of times the statement has been matched | 🟢 加 log 会定期记录匹配次数      |
| **remark**：`access-list number remark text`                                                                    | 🟢 给 ACL 写备注，不影响过滤      |

- **只能看源 IP 地址**（Slide 31：can examine only the source IP address）。
- 没有协议、没有目的地址、没有端口。

### 5.2 对 / 错一眼判断

| 写法                                                               | 对不对 | 为什么                     |
| ---------------------------------------------------------------- | --- | ----------------------- |
| `access-list 10 permit any`                                      | ✅   | Q16                     |
| `access-list 97 permit host 192.5.5.1`                           | ✅   | Q17                     |
| `access-list 32 permit 210.93.105.3 0.0.0.0`                     | ✅   | 等于 host                 |
| `access-list 2 deny 172.16.5.24`                                 | ✅   | 省略通配符 = 0.0.0.0         |
| `access-list 22 permit any any`                                  | ❌   | standard 只有一个地址         |
| `access-list 22 deny host 192.5.5.25 0.0.0.0`                    | ❌   | host 已经是 0.0.0.0，多了一个参数 |
| `access-list 10 permit tcp …`                                    | ❌   | standard 不能写协议          |
| `access-list 42 deny 172.19.123.0 0.0.0.255 192.0.2.0 0.0.0.255` | ❌   | standard 不能写目的地址        |

### 5.3 🔴 Standard ACL Example 1, 2, 3（Slides 38–40）

三个例子用同一张图：一台路由器，**E0 接 172.16.3.0**（Slide 39 叫它 Network X），**E1 接 172.16.4.0**，S0 接外面的 cloud（非 172.16.0.0 的网络）。

**Example #1（Slide 38）：只让两个 LAN 互通，cloud 的进不来**

![access-list 1 permit 172.16.0.0 0.0.255.255，同时挂在 E0 out 和 E1 out：每个 LAN 只收另一个 LAN 来的包，不收 cloud 来的](images/l4_38.png)

*access-list 1 permit 172.16.0.0 0.0.255.255，同时挂在 E0 out 和 E1 out：每个 LAN 只收另一个 LAN 来的包，不收 cloud 来的（Lec 4 Slide 38）*

```
access-list 1 permit 172.16.0.0 0.0.255.255
interface ethernet 0
 ip access-group 1 out
interface ethernet 1
 ip access-group 1 out
```

- 只有一行 permit，后面是 **implicit deny**（*The implicit deny any blocks any other traffic*）。
- `172.16.0.0 0.0.255.255`：前两段要一样、后两段不管 → 盖住 172.16.3.0 和 172.16.4.0 两个 LAN。cloud 来的源地址不匹配 → implicit deny。
- 挂在 **E0 out 和 E1 out**：检查的是「要进入这两个 LAN」的包。

**Example #2（Slide 39）：挡一台主机 A 进 Network X**

![access-list 1 deny 172.16.4.13 0.0.0.0 / access-list 1 permit 0.0.0.0 255.255.255.255，挂在 E0 out：主机 A 不能进 Network X](images/l4_39.png)

*access-list 1 deny 172.16.4.13 0.0.0.0 / access-list 1 permit 0.0.0.0 255.255.255.255，挂在 E0 out：主机 A 不能进 Network X（Lec 4 Slide 39）*

```
access-list 1 deny 172.16.4.13 0.0.0.0
access-list 1 permit 0.0.0.0 255.255.255.255
interface ethernet 0
 ip access-group 1 out
```

- 第 1 行 `172.16.4.13 0.0.0.0` = `host 172.16.4.13`（主机 A）。
- 第 2 行 `0.0.0.0 255.255.255.255` = `any`。课件原话：*The second line could and should have been access-list 1 permit any.* 意思一样，写 any 更清楚。
- 第 2 行把 implicit deny「抵消」了（*negated*）：其他所有包都在第 2 行被放行。
- 挂在 E0 out（Network X 那一侧，离目的地近）：A 去 cloud 不受影响。

**Example #3（Slide 40）：挡整个 172.16.4.0 网段进 Network X**

![access-list 1 deny 172.16.4.0 0.0.0.255 / access-list 1 permit any，挂在 E0 out：整个 172.16.4.0 网段都进不了 172.16.3.0](images/l4_40.png)

*access-list 1 deny 172.16.4.0 0.0.0.255 / access-list 1 permit any，挂在 E0 out：整个 172.16.4.0 网段都进不了 172.16.3.0（Lec 4 Slide 40）*

```
access-list 1 deny 172.16.4.0 0.0.0.255
access-list 1 permit any
interface ethernet 0
 ip access-group 1 out
```

和 #2 一样的结构，只是从挡一台主机（0.0.0.0）变成挡整个 /24（0.0.0.255）；第 2 行让 cloud 来的流量照常进 172.16.3.0。

|    | 挡谁                        | 通配符         | 第 2 行                                   | 挂哪里             |
| -- | ------------------------- | ----------- | --------------------------------------- | --------------- |
| #1 | cloud（不在 172.16.0.0 的所有源） | 0.0.255.255 | 没有，靠 implicit deny                      | E0 out + E1 out |
| #2 | 一台主机 172.16.4.13          | 0.0.0.0     | `permit 0.0.0.0 255.255.255.255`（= any） | E0 out          |
| #3 | 整个 172.16.4.0/24          | 0.0.0.255   | `permit any`                            | E0 out          |

在模拟器里点每个包，看它从哪个接口出去、在第几行匹配：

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

---

## 6. 🔴 Extended ACL（Q21）

### 6.1 语法（Slides 41–42、45）

Slide 41：extended 和 standard 的区别——能比**源和目的 IP、传输层协议、源和目的端口**；一行可以写多个条件，**全部满足**才算匹配；编号 **100–199、2000–2699**。

Slide 42（老师强调）：*must list **at least** the following three criteria*：

1. **Protocol type**（ip、tcp、udp、icmp…）
2. **Source address**（可以用通配符，也可以用 host、any）
3. **Destination address**（同上）

Slide 45 的完整语法：

```
access-list <100–199> {permit|deny} <协议> {源 [源通配符] | host 源 | any} [源端口] {目的 [目的通配符] | host 目的 | any} [目的端口]
```

Slide 45 的例子（挡 192.168.1.0/24 上网页，其他放行）：

```
Lab-X(config)# access-list 101 deny tcp 192.168.1.0 0.0.0.255 any eq www
Lab-X(config)# access-list 101 permit ip any any
Lab-X(config)# interface fastethernet 0/0
Lab-X(config-if)# ip access-group 101 out
```

| 位置       | 写什么                                    | 例子                      |
| -------- | -------------------------------------- | ----------------------- |
| 协议       | `ip`（所有 IP 包）、`tcp`、`udp`、`icmp`（ping） | `tcp`                   |
| 源        | 地址 + 通配符，或 `host X`，或 `any`            | `192.168.1.0 0.0.0.255` |
| 源端口（可选）  | 运算符 + 端口，**紧跟在源后面**                    | 很少写                     |
| 目的       | 同上                                     | `host 10.0.0.5`         |
| 目的端口（可选） | 运算符 + 端口，**紧跟在目的后面**                   | `eq 22`                 |

- **至少要写三样**：协议、源、目的（Slide 42）。所以 `permit ip any any` 两个 any 都不能省；Q21 的选项 E `access-list 128 permit tcp host 192.168.100.31 eq 23` 缺目的地址 → 错。
- 一行里所有条件是 **AND**：全部满足才算匹配（Slide 41）。
- **只有 tcp / udp 能写端口**（Slide 47）。端口在 TCP / UDP 头里，写 `ip` 或 `icmp` 就没有端口可比。

### 6.2 端口运算符（Slide 46）

| 运算符     | 意思      | 例子                  |
| ------- | ------- | ------------------- |
| `eq`    | 等于      | `eq 80` / `eq www`  |
| `neq`   | 不等于     | `neq 80`            |
| `gt`    | 大于      | `gt 1023`（客户端的临时端口） |
| `lt`    | 小于      | `lt 1024`（知名端口）     |
| `range` | 一段（含两端） | `range 20 21`       |

### 6.3 要背的端口（Slide 43 + 课外）

| 端口      | 协议      | 服务             | 关键字            |
| ------- | ------- | -------------- | -------------- |
| 20 / 21 | TCP     | FTP 数据 / 控制    | ftp-data / ftp |
| 22      | TCP     | **SSH**（课外，常考） | —              |
| 23      | TCP     | **Telnet**     | telnet         |
| 25      | TCP     | SMTP（发邮件）      | smtp           |
| 53      | TCP、UDP | DNS            | domain         |
| 69      | UDP     | TFTP           | tftp           |
| 80      | TCP     | **HTTP（Web）**  | www            |
| 110     | TCP     | POP3（收邮件）      | pop3           |
| 161     | UDP     | SNMP           | snmp           |
| 443     | TCP     | HTTPS（课外）      | —              |
| 520     | UDP     | RIP            | rip            |

> **⚠️ eq 写在哪个地址后面，就是比哪边的端口**
>
> | 写法                                 | 比的是         | 意思                           |
> | ---------------------------------- | ----------- | ---------------------------- |
> | `deny tcp any host 10.1.1.1 eq 23` | **目的**端口 23 | 挡任何人去 Telnet 10.1.1.1 ✅ 常用   |
> | `deny tcp any eq 23 host 10.1.1.1` | **源**端口 23  | 挡源端口是 23 的包（Telnet 服务器发出的回复） |
>
> 客户端访问服务器：**目的端口 = 服务的端口**（23、80…），源端口 = 客户端随便挑的高位端口（> 1023）。

### 6.4 🔴 Commands and Logic（Slides 48–51）

![deny ip any host 10.1.1.1；deny tcp any gt 1023 host 10.1.1.1 eq 23](images/l4_48.png)

*deny ip any host 10.1.1.1；deny tcp any gt 1023 host 10.1.1.1 eq 23（Lec 4 Slide 48）*

![deny tcp any host 10.1.1.1 eq 23；deny tcp any host 10.1.1.1 eq telnet；deny udp 1.0.0.0 0.255.255.255 lt 1023 any](images/l4_49.png)

*deny tcp any host 10.1.1.1 eq 23；deny tcp any host 10.1.1.1 eq telnet；deny udp 1.0.0.0 0.255.255.255 lt 1023 any（Lec 4 Slide 49）*

| 语句                                                           | 逐段读                                                      | 匹配什么                     |
| ------------------------------------------------------------ | -------------------------------------------------------- | ------------------------ |
| `access-list 101 deny ip any host 10.1.1.1`                  | 协议 ip · 源 any · 目的 host 10.1.1.1                         | 发给 10.1.1.1 的**所有 IP 包** |
| `access-list 101 deny tcp any gt 1023 host 10.1.1.1 eq 23`   | tcp · 源 any · **源端口 > 1023** · 目的 10.1.1.1 · **目的端口 23** | 客户端连 10.1.1.1 的 Telnet   |
| `access-list 101 deny tcp any host 10.1.1.1 eq 23`           | 同上，但**没写源端口 = 任何源端口**                                    | 任何人 Telnet 10.1.1.1      |
| `access-list 101 deny tcp any host 10.1.1.1 eq telnet`       | 和上一行完全一样，用关键字 telnet 代替 23                               | 同上                       |
| `access-list 101 deny udp 1.0.0.0 0.255.255.255 lt 1023 any` | udp · 源 1.0.0.0/8 · **源端口 < 1023** · 目的 any             | 1.x.x.x 从知名端口发出的 UDP 包   |

Slide 50–51 的两条规则：

- 顺序永远是 **协议 → 源 IP → 源端口 → 目的 IP → 目的端口**。端口参数**紧跟在源 IP 后面 = 比源端口**；**紧跟在目的 IP 后面 = 比目的端口**。
- *When you check for TCP or UDP port numbers, you **must specify the TCP or UDP protocol**.* 写 `ip` 就不能跟端口。
- 例：`access-list 101 deny tcp any eq telnet any` 的 `eq telnet` 跟在**源** any 后面 → 匹配**源端口 23** 的包（Telnet 服务器发回来的），不是去 Telnet 的包。

### 6.5 🔴 Extended ACL Example 1 和 2（Slides 52–53）

还是 Slides 38–40 那张图：E0 → 172.16.3.0，E1 → 172.16.4.0，S0 → cloud。

**Example 1（Slide 52）：172.16.4.0 不能 FTP 到 172.16.3.0，4.0 的其他流量都行**

![access-list 101 deny tcp 172.16.4.0 0.0.0.255 172.16.3.0 0.0.0.255 eq 21 / access-list 101 permit ip 172.16.4.0 0.0.0.255 0.0.0.0 255.255.255.255 /（implicit deny any），挂在 E0 out](images/l4_52.png)

*access-list 101 deny tcp 172.16.4.0 0.0.0.255 172.16.3.0 0.0.0.255 eq 21 / access-list 101 permit ip 172.16.4.0 0.0.0.255 0.0.0.0 255.255.255.255 /（implicit deny any），挂在 E0 out（Lec 4 Slide 52）*

```
access-list 101 deny tcp 172.16.4.0 0.0.0.255 172.16.3.0 0.0.0.255 eq 21
access-list 101 permit ip 172.16.4.0 0.0.0.255 0.0.0.0 255.255.255.255
(implicit deny ip 0.0.0.0 255.255.255.255 0.0.0.0 255.255.255.255)
interface ethernet 0
 ip access-group 101 out
```

| 行   | 逐段读                                                                 | 意思                              |
| --- | ------------------------------------------------------------------- | ------------------------------- |
| 1   | deny · tcp · 源 172.16.4.0/24 · 目的 172.16.3.0/24 · **eq 21**         | 4.0 → 3.0 的 **FTP** 丢掉          |
| 2   | permit · ip · 源 172.16.4.0/24 · 目的 `0.0.0.0 255.255.255.255`（= any） | 4.0 的**其他所有流量**放行               |
| 隐藏行 | deny ip any any                                                     | **cloud 来的包进不了 3.0**（课件特地把它写出来） |

**Example 2（Slide 53）：172.16.4.0 不能 Telnet，其他全部放行**

![access-list 101 deny tcp 172.16.4.0 0.0.0.255 any eq 23 / access-list 101 permit ip any any，挂在 E0 out](images/l4_53.png)

*access-list 101 deny tcp 172.16.4.0 0.0.0.255 any eq 23 / access-list 101 permit ip any any，挂在 E0 out（Lec 4 Slide 53）*

```
access-list 101 deny tcp 172.16.4.0 0.0.0.255 any eq 23
access-list 101 permit ip any any
interface ethernet 0
 ip access-group 101 out
```

- 第 1 行：172.16.4.0/24 发往任何地方的 **Telnet（目的端口 23）** 丢掉。
- 第 2 行：其他全部放行（`permit ip any any` 让 implicit deny 永远轮不到）。
- 挂在 **E0 out**：实际只挡「172.16.4.0 → 172.16.3.0 的 Telnet」。

![板书 p.6：① 200.3.4.6 → 172.16.4.6 eq 21 ② 172.16.4.1 → 172.16.3.6 eq 22 ③ 172.16.4.1 → 172.16.3.6 eq 21 ④ 200.3.4.6 → 172.16.3.6 eq 21 ⑤ 172.16.4.1 → 172.16.3.6 eq 23；右边两栏 e.g.1、e.g.2](images/l4_BOARD_EXTENDED.png)

*✍️ 板书 p.6：① 200.3.4.6 → 172.16.4.6 eq 21 ② 172.16.4.1 → 172.16.3.6 eq 22 ③ 172.16.4.1 → 172.16.3.6 eq 21 ④ 200.3.4.6 → 172.16.3.6 eq 21 ⑤ 172.16.4.1 → 172.16.3.6 eq 23；右边两栏 e.g.1、e.g.2（Lec 4 板书 p.6）*

> **✍️ 我的解答：板书 p.6，e.g.1 = Slide 52，e.g.2 = Slide 53**
>
> 先只看 **ACL 列表本身**（逐行比，不管挂在哪）：
>
> | 包                               | e.g.1（Slide 52）               | e.g.2（Slide 53） |
> | ------------------------------- | ----------------------------- | --------------- |
> | ① 200.3.4.6 → 172.16.4.6 eq 21  | Deny（implicit：源不是 172.16.4.x） | Permit（第 2 行）   |
> | ② 172.16.4.1 → 172.16.3.6 eq 22 | Permit（第 1 行端口不对，第 2 行匹配）     | Permit（第 2 行）   |
> | ③ 172.16.4.1 → 172.16.3.6 eq 21 | **Deny（第 1 行）**               | Permit（第 2 行）   |
> | ④ 200.3.4.6 → 172.16.3.6 eq 21  | Deny（implicit）                | Permit（第 2 行）   |
> | ⑤ 172.16.4.1 → 172.16.3.6 eq 23 | Permit（第 2 行）                 | **Deny（第 1 行）** |
>
> 再考虑两个 ACL 都**挂在 E0 out**：只有要从 E0 出去（目的在 172.16.3.0）的包才会被检查。
>
> - ① 的目的是 172.16.**4**.6，从 **E1** 出去，**根本不经过 E0 out** → 两种情况下都**送达**。这是最容易错的地方。
> - ②–⑤ 的目的都在 172.16.3.0，都要过 E0 out，结果和上表一样。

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

> **📌 为什么课件的 extended 例子挂在 E0 out，而不是「离源近」**
>
> Slides 52–53 只有一台路由器，源（E1 那边）和目的（E0 那边）都接在它上面，所以「离源最近的路由器」就是它本身。课件选 E0 out 是为了只检查去 172.16.3.0 的包。按 Slide 55 的推荐，也可以挂在 **E1 in**（源一进路由器就检查）；但那样 Example 1 的隐藏 deny 只影响 4.0 发出的包，cloud 来的包就不受限制了，结果会不一样。考试按题目给的接口判断即可。

---

## 7. 🔴 放在哪里：Standard 近目的地，Extended 近源（Q13、Q19、Q22、Q24）

![Locating ACLs：Extended ACL 放 Inbound R1 FA0/0（靠近源 PC1）；Standard ACL 放 Outbound R3 FA0/0（靠近目的 PC6）](images/l4_p54.png)

*Locating ACLs：Extended ACL 放 Inbound R1 FA0/0（靠近源 PC1）；Standard ACL 放 Outbound R3 FA0/0（靠近目的 PC6）（Lec 4 Slide 54）*

|               | Standard                                    | Extended                               |
| ------------- | ------------------------------------------- | -------------------------------------- |
| 能看什么          | **只有源 IP**                                  | 源 IP、目的 IP、协议、端口                       |
| 放哪里（Slide 55） | **as close as possible to the destination** | **as close as possible to the source** |
| 为什么           | 放在源附近会**误伤**：它不知道包要去哪，「挡 X 去 Y」变成「X 哪儿也去不了」 | 条件够细，不会误伤；越早丢越好，**不浪费后面链路的带宽**         |

### 7.1 🔴 板书 p.1：同一个需求，两种 ACL 各放哪里

![板书：Percy（PC1，IP-1）和 Student（PC2，IP-2）接在 A 的 E0 / E1；Exam Server（IP-3）和 Email Server（IP-4）接在 B 的 E0 / E1；A S0 — B S0。Standard – use only source address；extend – both source and destination and more](images/l4_board_topo.png)

*板书：Percy（PC1，IP-1）和 Student（PC2，IP-2）接在 A 的 E0 / E1；Exam Server（IP-3）和 Email Server（IP-4）接在 B 的 E0 / E1；A S0 — B S0。Standard – use only source address；extend – both source and destination and more（Lec 4 板书 p.1）*

**需求**：Student 不能访问 Exam Server，其他都可以。

| 方案            | ACL                                                                                 | 挂哪里                            | 结果                                 |
| ------------- | ----------------------------------------------------------------------------------- | ------------------------------ | ---------------------------------- |
| Standard ✅    | `access-list 10 deny host IP-2` + `access-list 10 permit any`                       | **B E0 out**（离 Exam Server 最近） | Student 进不了 Exam Server，能去 Email   |
| Standard 放错 ❌ | 同上                                                                                  | A E1 in（离 Student 最近）          | Student **连 Email 也去不了**（误伤）       |
| Extended ✅    | `access-list 110 deny ip host IP-2 host IP-3` + `access-list 110 permit ip any any` | **A E1 in**（离 Student 最近）      | 只挡 Student → Exam；被拒的包一进 A 就丢，不占串口 |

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

### 7.2 🔴 「哪台路由器、哪个接口、哪个方向」四步做题法

1. **定类型**：编号 1–99 → standard；100–199 → extended。
2. **定路由器**：standard → 离**目的网络**最近的路由器；extended → 离**源主机**最近的路由器。
3. **定接口**：standard → 那台路由器上**通往目的网络**的接口；extended → 那台路由器上**源主机进来**的接口。
4. **定方向**：包**离开**路由器进目的网络 = **out**；包从源主机**进入**路由器 = **in**。

写成命令：

```
Router2(config)# interface ethernet 0
Router2(config-if)# ip access-group 10 out
```

**检查**：在图上画出被挡的包的路径，确认它**经过**你选的接口、**方向一致**；再画一个应该放行的包（例如同一个源去别的地方），确认它不经过这个接口或者能被 permit。

---

## 8. 🔴 两个例子逐词读懂，并放进模拟器

```
! 标准 ACL：拒绝来自 192.168.1.10 的所有流量
access-list 10 deny host 192.168.1.10
access-list 10 permit any

! 扩展 ACL：只拒绝 192.168.1.10 访问 10.0.0.5 的 SSH
access-list 110 deny tcp host 192.168.1.10 host 10.0.0.5 eq 22
access-list 110 permit ip any any
```

### 8.1 标准 ACL 逐词

| 词                   | 意思                                              |
| ------------------- | ----------------------------------------------- |
| `access-list`       | 建 / 加一条 ACL 语句（全局配置模式）                          |
| `10`                | 编号，1–99 → **standard**                          |
| `deny`              | 匹配上就丢                                           |
| `host 192.168.1.10` | 源 IP 正好是 192.168.1.10（= `192.168.1.10 0.0.0.0`） |
| 第二行 `permit any`    | 其他任何源都放行；没有这一行，implicit deny 会把所有人挡掉            |

**注意「所有流量」的范围**：这个 ACL 本身只认源，挂在哪里决定了挡的是「去哪的」流量。挂在离目的网络近的接口 out 上，就是「.10 不能访问这个网络」；挂在 .10 所在 LAN 的入口 in 上，就是「.10 哪也去不了」。

### 8.2 扩展 ACL 逐词

| 词                       | 意思                                  |
| ----------------------- | ----------------------------------- |
| `110`                   | 100–199 → **extended**              |
| `deny`                  | 匹配上就丢                               |
| `tcp`                   | 只管 TCP 包（SSH 跑在 TCP 上）              |
| `host 192.168.1.10`     | 源 IP = 192.168.1.10                 |
| `host 10.0.0.5`         | 目的 IP = 10.0.0.5                    |
| `eq 22`                 | **目的端口** = 22（SSH）；写在目的地址后面，所以是目的端口 |
| 第二行 `permit ip any any` | 所有协议、任何源、任何目的都放行（`ip` = 所有 IP 包）    |

所以：.10 访问 10.0.0.5 的网页（tcp 80）、.10 SSH 别的服务器、别人 SSH 10.0.0.5，都**不受影响**，只有「.10 → 10.0.0.5 的 SSH」被挡。

### 8.3 在模拟器里对比

拓扑：R1 的 G0/0 接 192.168.1.0/24（.10 和 .20），R1 S0/0 — R2 S0/0，R2 的 G0/0 接 10.0.0.0/24（服务器 10.0.0.5），G0/1 接 172.16.1.0/24（另一台服务器 172.16.1.9，地址是我设的）。三个预设：standard 放对、standard 放错、extended。

*（网页版此处可交互：可以直接改 access-list 语句、选 ACL 挂在哪个接口的 in / out、自己设包，逐行看比对过程；下面是预设的结果）*

**例子 · Standard ACL 10，放 R2 G0/0 out（离目的地近）**：目标：192.168.1.10 不能访问 10.0.0.0 网段。standard 只看源，所以放在离目的地最近的 R2 G0/0 out：.10 去 10.0.0.5 的所有服务都被挡，去 172.16.1.9 不受影响。

```
access-list 10 deny host 192.168.1.10
access-list 10 permit any
! 挂在 R2 G0/0 out
```

| 包                            | 结果       | 在哪里被判              |
| ---------------------------- | -------- | ------------------ |
| ① .10 → 10.0.0.5 SSH（tcp 22） | **⛔ 丢弃** | 第 1 行（R2 G0/0 out） |
| ② .10 → 10.0.0.5 网页（tcp 80）  | **⛔ 丢弃** | 第 1 行（R2 G0/0 out） |
| ③ .10 → 172.16.1.9 SSH       | **✅ 通过** | 路径上没有 ACL          |
| ④ .20 → 10.0.0.5 SSH         | **✅ 通过** | 第 2 行              |

**例子 · 同一个 Standard ACL 放错：R1 G0/0 in（离源近）**：standard 放在离源近的地方：.10 去哪里都不行了（③ 去 172.16.1.9 也被挡），这就是「standard 要放离目的地近」的原因。

```
access-list 10 deny host 192.168.1.10
access-list 10 permit any
! 挂在 R1 G0/0 in
```

| 包                            | 结果       | 在哪里被判             |
| ---------------------------- | -------- | ----------------- |
| ① .10 → 10.0.0.5 SSH（tcp 22） | **⛔ 丢弃** | 第 1 行（R1 G0/0 in） |
| ② .10 → 10.0.0.5 网页（tcp 80）  | **⛔ 丢弃** | 第 1 行（R1 G0/0 in） |
| ③ .10 → 172.16.1.9 SSH       | **⛔ 丢弃** | 第 1 行（R1 G0/0 in） |
| ④ .20 → 10.0.0.5 SSH         | **✅ 通过** | 第 2 行             |

**例子 · Extended ACL 110，放 R1 G0/0 in（离源近）**：只挡 .10 → 10.0.0.5 的 SSH（tcp 22）。条件够细，放在离源最近的 R1 G0/0 in，被拒的包一进 R1 就丢，不占串口带宽；其他流量都不受影响。

```
access-list 110 deny tcp host 192.168.1.10 host 10.0.0.5 eq 22
access-list 110 permit ip any any
! 挂在 R1 G0/0 in
```

| 包                            | 结果       | 在哪里被判             |
| ---------------------------- | -------- | ----------------- |
| ① .10 → 10.0.0.5 SSH（tcp 22） | **⛔ 丢弃** | 第 1 行（R1 G0/0 in） |
| ② .10 → 10.0.0.5 网页（tcp 80）  | **✅ 通过** | 第 2 行             |
| ③ .10 → 172.16.1.9 SSH       | **✅ 通过** | 第 2 行             |
| ④ .20 → 10.0.0.5 SSH         | **✅ 通过** | 第 2 行             |

| 包                      | Standard 放 R2 G0/0 out | Standard 放 R1 G0/0 in | Extended 放 R1 G0/0 in |
| ---------------------- | ---------------------- | --------------------- | --------------------- |
| ① .10 → 10.0.0.5 SSH   | ⛔                      | ⛔                     | ⛔                     |
| ② .10 → 10.0.0.5 网页    | ⛔                      | ⛔                     | ✅                     |
| ③ .10 → 172.16.1.9 SSH | ✅                      | ⛔ 误伤                  | ✅                     |
| ④ .20 → 10.0.0.5 SSH   | ✅                      | ✅                     | ✅                     |

---

## 9. 🔴 Final Review 的四张拓扑：在模拟器里重放

每个预设都是题目里的一个选项（或课本最佳位置）。先自己判断每个包过不过，再点包看路由器的 4 步。

### Q12：Router A — Router B

![192.5.5.0 Net — A fa0/0；A s0/0 — B s0/1；B fa0/0 — 210.93.105.0 Net](images/q12.jpg)

*192.5.5.0 Net — A fa0/0；A s0/0 — B s0/1；B fa0/0 — 210.93.105.0 Net（Final Review Q12）*

需求：挡 192.5.5.25 去 210.93.105.0，其他放行。Standard → 离目的地近 → **B fa0/0 out**。选项 C、D 对；A 少了 permit；E 挡了整个网段。

*（网页版此处可交互：可以直接改 access-list 语句、选 ACL 挂在哪个接口的 in / out、自己设包，逐行看比对过程；下面是预设的结果）*

**Q12 选项 C：deny 192.5.5.25 0.0.0.0 + permit any**：Standard ACL 只看源 → 放在离目的地 210.93.105.0 最近的 B fa0/0 out。0.0.0.0 = 只匹配这一个地址。

```
access-list 22 deny 192.5.5.25 0.0.0.0
access-list 22 permit any
! 挂在 B fa0/0 out
```

| 包                                 | 结果       | 在哪里被判              |
| --------------------------------- | -------- | ------------------ |
| ① 192.5.5.25 → 210.93.105.10（要挡）  | **⛔ 丢弃** | 第 1 行（B fa0/0 out） |
| ② 192.5.5.26 → 210.93.105.10（要放）  | **✅ 通过** | 第 2 行              |
| ③ 210.93.105.10 → 192.5.5.25（反方向） | **✅ 通过** | 路径上没有 ACL          |

**Q12 选项 D：deny host 192.5.5.25 + permit any**：host 192.5.5.25 和 192.5.5.25 0.0.0.0 完全等价，结果和选项 C 一样。

```
access-list 22 deny host 192.5.5.25
access-list 22 permit any
! 挂在 B fa0/0 out
```

| 包                                 | 结果       | 在哪里被判              |
| --------------------------------- | -------- | ------------------ |
| ① 192.5.5.25 → 210.93.105.10（要挡）  | **⛔ 丢弃** | 第 1 行（B fa0/0 out） |
| ② 192.5.5.26 → 210.93.105.10（要放）  | **✅ 通过** | 第 2 行              |
| ③ 210.93.105.10 → 192.5.5.25（反方向） | **✅ 通过** | 路径上没有 ACL          |

**Q12 选项 A：只有 deny，没有 permit**：少了 permit any → 所有人都撞上最后的 implicit deny，连 .26 也过不去。

```
access-list 22 deny 192.5.5.25 0.0.0.0
! 挂在 B fa0/0 out
```

| 包                                 | 结果       | 在哪里被判                      |
| --------------------------------- | -------- | -------------------------- |
| ① 192.5.5.25 → 210.93.105.10（要挡）  | **⛔ 丢弃** | 第 1 行（B fa0/0 out）         |
| ② 192.5.5.26 → 210.93.105.10（要放）  | **⛔ 丢弃** | implicit deny（B fa0/0 out） |
| ③ 210.93.105.10 → 192.5.5.25（反方向） | **✅ 通过** | 路径上没有 ACL                  |

**Q12 选项 E：deny 192.5.5.0 0.0.0.255**：通配符 0.0.0.255 = 整个 192.5.5.0 网段都被挡，误伤 .26。

```
access-list 22 deny 192.5.5.0 0.0.0.255
access-list 22 permit any
! 挂在 B fa0/0 out
```

| 包                                 | 结果       | 在哪里被判              |
| --------------------------------- | -------- | ------------------ |
| ① 192.5.5.25 → 210.93.105.10（要挡）  | **⛔ 丢弃** | 第 1 行（B fa0/0 out） |
| ② 192.5.5.26 → 210.93.105.10（要放）  | **⛔ 丢弃** | 第 1 行（B fa0/0 out） |
| ③ 210.93.105.10 → 192.5.5.25（反方向） | **✅ 通过** | 路径上没有 ACL          |

### Q18–Q19：Router1 — Router2

![192.168.1.0 — Router1 E0；Router1 S0 — Router2 S1；Router2 E0 — 192.168.2.0；access-list 10 deny 192.168.1.0 0.0.0.255 / permit any](images/q19.jpg)

*192.168.1.0 — Router1 E0；Router1 S0 — Router2 S1；Router2 E0 — 192.168.2.0；access-list 10 deny 192.168.1.0 0.0.0.255 / permit any（Final Review Q18–19）*

需求：过滤去 192.168.2.0 的流量。答案 **Router2 E0 out**。S1 out 和 Router1 E0 out 都是方向 / 位置错，ACL 形同虚设。

*（网页版此处可交互：可以直接改 access-list 语句、选 ACL 挂在哪个接口的 in / out、自己设包，逐行看比对过程；下面是预设的结果）*

**Q19 选项 D：Router2 E0 out ✅**：过滤「去 192.168.2.0 的流量」= 在 Router2 往 192.168.2.0 发出去的那个口（E0）的 out 方向。

```
access-list 10 deny 192.168.1.0 0.0.0.255
access-list 10 permit any
! 挂在 Router2 E0 out
```

| 包                                  | 结果       | 在哪里被判                 |
| ---------------------------------- | -------- | --------------------- |
| ① 192.168.1.10 → 192.168.2.20（要挡）  | **⛔ 丢弃** | 第 1 行（Router2 E0 out） |
| ② 192.168.2.20 → 192.168.1.10（反方向） | **✅ 通过** | 路径上没有 ACL             |

**Q19 选项 C：Router2 S1 out ✗**：S1 out 管的是从 Router2 发回 Router1 的包，源是 192.168.2.x，不会命中 deny；去 2.0 的包根本不从 S1 出去。

```
access-list 10 deny 192.168.1.0 0.0.0.255
access-list 10 permit any
! 挂在 Router2 S1 out
```

| 包                                  | 结果       | 在哪里被判     |
| ---------------------------------- | -------- | --------- |
| ① 192.168.1.10 → 192.168.2.20（要挡）  | **✅ 通过** | 路径上没有 ACL |
| ② 192.168.2.20 → 192.168.1.10（反方向） | **✅ 通过** | 第 2 行     |

**Q19 选项 E：Router1 E0 out ✗**：Router1 E0 out 管的是送进 192.168.1.0 的包，源不是 1.0，ACL 形同虚设。

```
access-list 10 deny 192.168.1.0 0.0.0.255
access-list 10 permit any
! 挂在 Router1 E0 out
```

| 包                                  | 结果       | 在哪里被判     |
| ---------------------------------- | -------- | --------- |
| ① 192.168.1.10 → 192.168.2.20（要挡）  | **✅ 通过** | 路径上没有 ACL |
| ② 192.168.2.20 → 192.168.1.10（反方向） | **✅ 通过** | 第 2 行     |

### Q22：Sales — Payroll

![Sales：S0/0 → ISP，Fa0/1 → 192.0.2.0/24，Fa0/0 → Payroll Fa0/0；Payroll Fa0/1 → 172.29.7.0/24](images/q22.jpg)

*Sales：S0/0 → ISP，Fa0/1 → 192.0.2.0/24，Fa0/0 → Payroll Fa0/0；Payroll Fa0/1 → 172.29.7.0/24（Final Review Q22）*

需求：只挡 Sales 的 192.0.2.63 去 Payroll LAN。课本最佳是 Payroll fa0/1 out，但选项里没有；选项中能做到的只有 **Sales fa0/0 out**（只管去 Payroll 方向的包，.63 上网不受影响）。

*（网页版此处可交互：可以直接改 access-list 语句、选 ACL 挂在哪个接口的 in / out、自己设包，逐行看比对过程；下面是预设的结果）*

**Q22 选项 D：Sales fa0/0 out ✅**：选项里没有理想位置 Payroll fa0/1 out；Sales fa0/0 out 只管去 Payroll 那边的包，.63 去 Internet 不受影响。

```
access-list 26 deny host 192.0.2.63
access-list 26 permit any
! 挂在 Sales fa0/0 out
```

| 包                            | 结果       | 在哪里被判                  |
| ---------------------------- | -------- | ---------------------- |
| ① .63 → Payroll LAN（要挡）      | **⛔ 丢弃** | 第 1 行（Sales fa0/0 out） |
| ② .64 → Payroll LAN（要放）      | **✅ 通过** | 第 2 行                  |
| ③ .63 → Internet（要放）         | **✅ 通过** | 路径上没有 ACL              |
| ④ Internet → Payroll LAN（要放） | **✅ 通过** | 第 2 行                  |

**Q22 选项 C：Sales fa0/0 in ✗**：fa0/0 in 管的是从 Payroll 进 Sales 的包，方向反了，.63 发出去的包照样过。

```
access-list 26 deny host 192.0.2.63
access-list 26 permit any
! 挂在 Sales fa0/0 in
```

| 包                            | 结果       | 在哪里被判     |
| ---------------------------- | -------- | --------- |
| ① .63 → Payroll LAN（要挡）      | **✅ 通过** | 路径上没有 ACL |
| ② .64 → Payroll LAN（要放）      | **✅ 通过** | 路径上没有 ACL |
| ③ .63 → Internet（要放）         | **✅ 通过** | 路径上没有 ACL |
| ④ Internet → Payroll LAN（要放） | **✅ 通过** | 路径上没有 ACL |

**Q22 选项 B：Payroll fa0/0 out ✗**：Payroll fa0/0 out 是从 Payroll 发往 Sales 的方向，源是 172.29.7.x，挡不到 .63。

```
access-list 26 deny host 192.0.2.63
access-list 26 permit any
! 挂在 Payroll fa0/0 out
```

| 包                            | 结果       | 在哪里被判     |
| ---------------------------- | -------- | --------- |
| ① .63 → Payroll LAN（要挡）      | **✅ 通过** | 路径上没有 ACL |
| ② .64 → Payroll LAN（要放）      | **✅ 通过** | 路径上没有 ACL |
| ③ .63 → Internet（要放）         | **✅ 通过** | 路径上没有 ACL |
| ④ Internet → Payroll LAN（要放） | **✅ 通过** | 路径上没有 ACL |

**Q22 课本最佳：Payroll fa0/1 out**：Standard ACL 的标准答案位置：离目的地 172.29.7.0 最近的接口出方向。选项里没给，但简答题要会说。

```
access-list 26 deny host 192.0.2.63
access-list 26 permit any
! 挂在 Payroll fa0/1 out
```

| 包                            | 结果       | 在哪里被判                    |
| ---------------------------- | -------- | ------------------------ |
| ① .63 → Payroll LAN（要挡）      | **⛔ 丢弃** | 第 1 行（Payroll fa0/1 out） |
| ② .64 → Payroll LAN（要放）      | **✅ 通过** | 第 2 行                    |
| ③ .63 → Internet（要放）         | **✅ 通过** | 路径上没有 ACL                |
| ④ Internet → Payroll LAN（要放） | **✅ 通过** | 第 2 行                    |

### Q24：Limerick — Shannon — Internet

![Limerick：Fa0/1 → 172.20.123.0/24，Fa0/0 → 172.19.123.0/24，S0/0 → Shannon S0/0；Shannon：S0/1 → Internet，Fa0/0 → 192.0.2.0/24](images/q24.jpg)

*Limerick：Fa0/1 → 172.20.123.0/24，Fa0/0 → 172.19.123.0/24，S0/0 → Shannon S0/0；Shannon：S0/1 → Internet，Fa0/0 → 192.0.2.0/24（Final Review Q24）*

需求：Limerick LAN（172.19.123.0/24）不能进 Shannon LAN，但能上网；standard ACL 挂 Shannon Fa0/0。答案 **B**：`access-list 56 deny 172.19.123.0 0.0.0.255` + `permit any`，挂 Shannon Fa0/0 **out**。最后一个预设是「如果改用 extended」：放在离源最近的 Limerick Fa0/0 **in**。

*（网页版此处可交互：可以直接改 access-list 语句、选 ACL 挂在哪个接口的 in / out、自己设包，逐行看比对过程；下面是预设的结果）*

**Q24 选项 B：ACL 56，Shannon Fa0/0 out ✅**：Limerick LAN = 172.19.123.0/24（Fa0/0 那边）。Standard → 离目的地 Shannon LAN 最近的 Shannon Fa0/0 out。

```
access-list 56 deny 172.19.123.0 0.0.0.255
access-list 56 permit any
! 挂在 Shannon Fa0/0 out
```

| 包                                | 结果       | 在哪里被判                    |
| -------------------------------- | -------- | ------------------------ |
| ① Limerick LAN → Shannon LAN（要挡） | **⛔ 丢弃** | 第 1 行（Shannon Fa0/0 out） |
| ② Limerick LAN → Internet（要放）    | **✅ 通过** | 路径上没有 ACL                |
| ③ 172.20.123.0 → Shannon LAN（要放） | **✅ 通过** | 第 2 行                    |
| ④ Internet → Shannon LAN（要放）     | **✅ 通过** | 第 2 行                    |

**Q24 选项 C：ACL 61，通配符 0.0.0.0 ✗**：172.19.123.0 0.0.0.0 只匹配「172.19.123.0」这一个地址（网络号本身），真正的主机 .5 一个也挡不住。

```
access-list 61 deny 172.19.123.0 0.0.0.0
access-list 61 permit any
! 挂在 Shannon Fa0/0 out
```

| 包                                | 结果       | 在哪里被判     |
| -------------------------------- | -------- | --------- |
| ① Limerick LAN → Shannon LAN（要挡） | **✅ 通过** | 第 2 行     |
| ② Limerick LAN → Internet（要放）    | **✅ 通过** | 路径上没有 ACL |
| ③ 172.20.123.0 → Shannon LAN（要放） | **✅ 通过** | 第 2 行     |
| ④ Internet → Shannon LAN（要放）     | **✅ 通过** | 第 2 行     |

**Q24 选项 A：ACL 42 写了目的地址 ✗**：42 是 standard 编号，后面不能写目的地址 → 第一行语法错误（路由器不接受），只剩 permit any，什么都挡不住。

```
access-list 42 deny 172.19.123.0 0.0.0.255 192.0.2.0 0.0.0.255
access-list 42 permit any
! 挂在 Shannon Fa0/0 out
```

| 包                                | 结果       | 在哪里被判     |
| -------------------------------- | -------- | --------- |
| ① Limerick LAN → Shannon LAN（要挡） | **✅ 通过** | 第 1 行     |
| ② Limerick LAN → Internet（要放）    | **✅ 通过** | 路径上没有 ACL |
| ③ 172.20.123.0 → Shannon LAN（要放） | **✅ 通过** | 第 1 行     |
| ④ Internet → Shannon LAN（要放）     | **✅ 通过** | 第 1 行     |

**Q24 进阶：改用 extended，放在离源近的 Limerick Fa0/0 in**：如果允许用 extended（同时看源和目的），就放在离源最近的 Limerick Fa0/0 in，被拒的包一进门就丢。

```
access-list 124 deny ip 172.19.123.0 0.0.0.255 192.0.2.0 0.0.0.255
access-list 124 permit ip any any
! 挂在 Limerick Fa0/0 in
```

| 包                                | 结果       | 在哪里被判                    |
| -------------------------------- | -------- | ------------------------ |
| ① Limerick LAN → Shannon LAN（要挡） | **⛔ 丢弃** | 第 1 行（Limerick Fa0/0 in） |
| ② Limerick LAN → Internet（要放）    | **✅ 通过** | 第 2 行                    |
| ③ 172.20.123.0 → Shannon LAN（要放） | **✅ 通过** | 路径上没有 ACL                |
| ④ Internet → Shannon LAN（要放）     | **✅ 通过** | 路径上没有 ACL                |

---

## 10. 🟢 规则、常见错误、查看命令

> **📌 Final guide 没列 Slides 56–59**
>
> 这一节降为 🟢。其中「具体在前」「常用在前」「implicit deny」老师口头强调过，已经放在 §3；查看命令属于「all the commands」，扫一眼。

### 10.1 规则（Slides 56–58）

1. 在路由器外面用文本编辑器写好，再粘贴进去。
2. 改 ACL 之前，先用 `no ip access-group` 把它从接口上拿下来。
3. Standard 放离目的地近，extended 放离源近。
4. 从上往下处理，第一条匹配就停；没匹配就丢。**末尾有 implicit deny any。**
5. **从具体到一般**：先写具体主机，再写网段。
6. 先比条件，条件成立才看 permit / deny。
7. **编号 ACL 不能改某一行，只能 `no access-list <编号>` 整个删掉重建**。
8. 被拒的包会被丢弃，路由器给发送者回一个 ICMP host unreachable。
9. ACL 吃 CPU（每个包都要比），**常出现的条件放前面**。

### 10.2 常见错误（Slide 59）

| 错误        | 例子                                      |
| --------- | --------------------------------------- |
| 通配符写错     | 挡网段写成 0.0.0.0（Q24 选项 C）                 |
| 没挂到接口上    | 只写了 access-list，没写 ip access-group      |
| 方向反了      | 应该 out 写成 in（Q22 选项 C）                  |
| 忘了 permit | 只写 deny → implicit deny 挡掉所有人（Q12 选项 A） |

### 10.3 查看命令（Lab 4）

| 命令                          | 看什么                                                                      |
| --------------------------- | ------------------------------------------------------------------------ |
| `show access-lists`         | 每条语句 + 被匹配了几次 (matches)                                                  |
| `show ip interface g0/0`    | 这个接口挂了哪个 ACL：`Outgoing access list is 10` / `Inbound access list is 110` |
| `show running-config`       | 全部配置，`access-list` 行和接口下的 `ip access-group` 行（Q23 的 exhibit 就是这个）        |
| `no access-list 10`         | 删掉整个 ACL 10                                                              |
| `no ip access-group 10 out` | 把 ACL 从接口上拿下来（ACL 本身还在）                                                  |

---

## 11. 点选练习和自测题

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

**1. 写一个 standard ACL：挡 10.1.1.0/24 整个网段，其他放行。**

> ```
> access-list 5 deny 10.1.1.0 0.0.0.255
> access-list 5 permit any
> ```

**2. 写一个 extended ACL：172.16.4.0/24 不能用 Telnet 访问任何地方，其他都放行。挂哪里？**

> ```
> access-list 101 deny tcp 172.16.4.0 0.0.0.255 any eq 23
> access-list 101 permit ip any any
> ```
>
> Extended 放离源最近：挂在 172.16.4.0 所在 LAN 的那个路由器接口的 **in** 方向。（课件 Slide 53 挂的是 E0 out，因为那一页只讨论去 E0 那边的流量，见 §6.5 的说明。）

**3. 只允许 192.168.10.0/24 访问 web server 10.0.0.80 的网页，其他人都不能访问这台服务器的网页，但其他流量都放行。**

> ```
> access-list 120 permit tcp 192.168.10.0 0.0.0.255 host 10.0.0.80 eq 80
> access-list 120 deny tcp any host 10.0.0.80 eq 80
> access-list 120 permit ip any any
> ```
>
> 顺序：先具体的 permit，再一般的 deny，最后 permit 其他。

**4. 下面这个 ACL 有什么问题？access-list 1 permit 10.0.0.0 0.255.255.255 / access-list 1 deny host 10.1.1.1**

> 顺序错了：10.1.1.1 属于 10.0.0.0/8，会被第一行 permit 匹配，第二行永远不会执行。要挡 10.1.1.1 就把 deny 放到第一行。另外这个 ACL 末尾有 implicit deny，10.0.0.0/8 以外的源都会被挡。

**5. \`access-list 101 permit tcp any any eq 80\` 挂在内网口的 in 方向，内网主机还能 ping 外面吗？**

> 不能。只有 TCP 目的端口 80 的包被放行，ICMP（ping）不匹配这一行，撞上 implicit deny 被丢。要放行就再加 `access-list 101 permit icmp any any` 或 `permit ip any any`。

**6. 一个 standard ACL 为什么不能放在离源近的地方？用一句英文回答。**

> Because a standard ACL checks only the source address, placing it near the source would block that source from reaching every destination, not just the one we want to protect; so it should be placed as close as possible to the destination.

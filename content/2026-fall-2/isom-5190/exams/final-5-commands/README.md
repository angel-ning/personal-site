---
title:
  en: "Final Review · Every Cisco IOS Command (Lec 1–6 + Labs 1–6)"
  zh: "期末复习 · Cisco IOS 命令大全（Lec 1–6 + Lab 1–6）"
summary:
  en: "Every IOS command from the lectures and labs in one place, each with the prompt it is typed at, what every argument means and what you see afterwards: command modes and how to move between them, basic interface setup, static and default routes, RIP, EIGRP, standard / extended ACLs and applying them, VLANs, trunks and router-on-a-stick, static / dynamic NAT and PAT, the show / debug commands and what each one answers, a full worked configuration, and the prompt-and-syntax traps from the final review."
  zh: "把课件和 Lab 里出现过的所有 IOS 命令放在一页：每条写清在哪个提示符下打、每个参数什么意思、打完能看到什么。包括命令模式和怎么切换、接口基本配置、静态 / 默认路由、RIP、EIGRP、standard / extended ACL 和挂接口、VLAN / trunk / router-on-a-stick、Static / Dynamic NAT 和 PAT、各个 show / debug 命令回答什么问题、一个完整的配置例子，以及 Final Review 里「提示符 + 语法」的陷阱。"
week: 0
date: 2026-12-09
tags: [FinalReview, Cisco IOS, Commands, RIP, EIGRP, ACL, VLAN, NAT]
---
# 期末复习 · Cisco IOS 命令大全（Lec 1–6 + Lab 1–6）

**主题：选择题很爱考「这条命令在哪个提示符下打」「这条命令写得对不对」（Q9、Q12、Q16、Q17、Q19、Q21）。先学会看提示符，再按主题记命令。**

> 优先级：🔴 必考核心 · 🟡 需要理解 · 🟢 了解即可
>
> 来源：Lec 1 Slides 11–12（ip route）、Lec 2 Slide 6（RIP）、Lec 4 Slides 13–53（ACL）、Lab 1–6 的命令页。`<…>` 是要换成真实值的参数，`[…]` 是可选，`{a | b}` 是二选一。

## 本页大纲

- **[0. 🔴 先学会看提示符：命令模式](#0--先学会看提示符命令模式)**
- **[1. 🔴 接口和基本配置（Lab 1）](#1--接口和基本配置lab-1)**
- **[2. 🔴 静态路由和默认路由（Lec 1、Lab 1）](#2--静态路由和默认路由lec-1lab-1)**
- **[3. 🔴 RIP（Lec 2、Lab 2）](#3--riplec-2lab-2)**
- **[4. 🔴 EIGRP（Lec 3、Lab 3）](#4--eigrplec-3lab-3)**
- **[5. 🔴 ACL（Lec 4、Lab 4）](#5--acllec-4lab-4)**
- **[6. 🔴 VLAN、Trunk、子接口（Lec 5、Lab 5）](#6--vlantrunk子接口lec-5lab-5)**
- **[7. 🔴 NAT 和 PAT（Lec 6、Lab 6）](#7--nat-和-patlec-6lab-6)**
- **[8. 🔴 想知道什么，用哪条 show](#8--想知道什么用哪条-show)**
- **[9. 🟡 一个完整的配置例子](#9--一个完整的配置例子)**
- **[10. 🔴 Final Review 里的命令陷阱](#10--final-review-里的命令陷阱)**

---

## 0. 🔴 先学会看提示符：命令模式

**提示符（prompt）告诉你现在在哪一层**。很多选择题的错误选项命令本身没错，只是**提示符不对**。

| 模式                      | 提示符                      | 怎么进                               | 能干什么                                                                                  |
| ----------------------- | ------------------------ | --------------------------------- | ------------------------------------------------------------------------------------- |
| User EXEC               | `Router>`                | 登录后就在这里                           | 只能看很少的东西、`ping`                                                                       |
| Privileged EXEC         | `Router#`                | `enable`                          | **所有 `show`、`debug`、`ping`、`copy`、`reload`**；不能改配置                                    |
| Global configuration    | `Router(config)#`        | `configure terminal`（简写 `conf t`） | **改整台路由器的配置**：`hostname`、`ip route`、`router rip`、`access-list`、`ip nat …`、`vlan`      |
| Interface configuration | `Router(config-if)#`     | `interface g0/0`                  | 改**这个接口**：`ip address`、`no shutdown`、`ip access-group`、`ip nat inside`、`switchport …` |
| Sub-interface           | `Router(config-subif)#`  | `interface g0/0.10`               | `encapsulation dot1q 10`、`ip address`                                                 |
| Router configuration    | `Router(config-router)#` | `router rip` / `router eigrp 101` | `network`、`version 2`、`no auto-summary`                                               |
| VLAN configuration      | `Switch(config-vlan)#`   | `vlan 10`                         | `name …`                                                                              |

### 怎么移动

```
Router> enable                       → Router#
Router# configure terminal           → Router(config)#
Router(config)# interface g0/0       → Router(config-if)#
Router(config-if)# exit              → 回上一层 Router(config)#
Router(config-if)# end               → 直接回 Router#（Ctrl-Z 一样）
Router# disable                      → Router>
```

### 三个通用技巧

| 写法             | 意思                                                                                                    |
| -------------- | ----------------------------------------------------------------------------------------------------- |
| `?`            | 列出当前模式下能打的命令 / 下一个参数                                                                                  |
| `no <命令>`      | **撤销**这条命令：`no shutdown` 打开接口、`no ip route …` 删路由、`no access-list 10` 删整个 ACL、`no network …` 删 RIP 网络 |
| `do <show 命令>` | 在配置模式里临时执行 `#` 下的命令，例如 `Router(config)# do show ip route`                                             |

*（网页版此处是点选练习：这条命令要在哪个模式下输入？（Lab 1 p.13 · worksheet Step 4）；下表是全部题目和答案）*

| 情景                                                  | 答案                                  | 理由                                                     |
| --------------------------------------------------- | ----------------------------------- | ------------------------------------------------------ |
| hostname R1                                         | **Global config  Router(config)#**  | Step 5：给整台路由器改名，在全局配置模式                                |
| show ip route                                       | **Privileged EXEC  Router#**        | show 命令在 Router# 下输入（Step 9）                           |
| ip address 192.168.1.1 255.255.255.0                | **Interface / 子模式  (config-if)# 等** | 先 interface g0/0 进入接口模式，再配地址（Step 6）                   |
| enable                                              | **User EXEC  Router>**              | 从 Router> 进入 Router# 的命令                               |
| ip route 192.168.3.0 255.255.255.0 192.168.2.2      | **Global config  Router(config)#**  | 静态路由属于整台路由器的配置（Step 10）                                |
| no shutdown                                         | **Interface / 子模式  (config-if)# 等** | 打开某一个接口                                                |
| configure terminal                                  | **Privileged EXEC  Router#**        | 从 Router# 进入 Router(config)#                           |
| erase startup-config 和 reload                       | **Privileged EXEC  Router#**        | Step 15：在 Privileged EXEC 模式下清配置、重启                    |
| access-list 1 deny host 192.168.1.2                 | **Global config  Router(config)#**  | Lab 4：ACL 在全局模式下写                                      |
| ip access-group 1 out                               | **Interface / 子模式  (config-if)# 等** | Lab 4：把 ACL 挂到接口上，要先进接口                                |
| network 192.168.1.0（在 router rip / router eigrp 下面） | **Interface / 子模式  (config-if)# 等** | 这是 router 子模式 Router(config-router)#，和接口模式一样是从全局模式再进一层 |
| switchport mode trunk                               | **Interface / 子模式  (config-if)# 等** | Lab 5：交换机端口的配置                                         |
| ip nat inside source static 10.10.10.2 199.99.9.33  | **Global config  Router(config)#**  | Lab 6：NAT 映射是全局配置；ip nat inside / outside 才在接口下        |
| show vlan brief                                     | **Privileged EXEC  Router#**        | Lab 5：S1# show vlan brief                              |

---

## 1. 🔴 接口和基本配置（Lab 1）

| 提示符            | 命令                                     | 作用                                              |
| -------------- | -------------------------------------- | ----------------------------------------------- |
| `(config)#`    | `hostname R1`                          | 改名字，提示符变成 `R1(config)#`                         |
| `(config)#`    | `interface g0/0`                       | 进接口（`fa0/0`、`s0/0/0`、`e0` 按设备实际名字）              |
| `(config-if)#` | `ip address 192.168.1.1 255.255.255.0` | 配 IP 和**子网掩码**（这里是掩码，不是通配符）                     |
| `(config-if)#` | `no shutdown`                          | **打开接口**（路由器接口默认是关的）                            |
| `(config-if)#` | `shutdown`                             | 关掉接口                                            |
| `(config-if)#` | `clock rate 64000`                     | 串口 DCE 端给时钟（拓扑图上带钟形图标的一端）                       |
| `(config-if)#` | `bandwidth 64`                         | 告诉路由协议这个接口的带宽（kbps），**EIGRP 用它算 metric**；不改实际速度 |
| `(config-if)#` | `description To-R2`                    | 写个备注                                            |
| `#`            | `show ip interface brief`              | 一行一个接口：IP、Status、Protocol                       |
| `#`            | `show running-config`                  | 当前所有配置（在 RAM 里）                                 |
| `#`            | `copy running-config startup-config`   | 保存，重启后还在                                        |
| `#`            | `erase startup-config` → `reload`      | 清配置并重启（问 Save? 答 no）                            |
| `#` / `>`      | `ping 192.168.3.2`                     | 测连通                                             |

**`show ip interface brief` 的 Status / Protocol**：

| Status                | Protocol | 意思                             |
| --------------------- | -------- | ------------------------------ |
| up                    | up       | 正常                             |
| administratively down | down     | 忘了 `no shutdown`               |
| down                  | down     | 线有问题，或对端没配好                    |
| up                    | down     | 二层问题（例如串口两端封装不一致、没 clock rate） |

*（网页版此处是点选练习：show ip interface brief 会显示什么？（Lab 1 worksheet Step 7）；下表是全部题目和答案）*

| 情景                                 | 答案                               | 理由                                                        |
| ---------------------------------- | -------------------------------- | --------------------------------------------------------- |
| 配了 IP 地址，但忘了输入 no shutdown         | **administratively down / down** | The no shutdown command has not been set on the interface |
| R1 的 S0/0 已经 no shutdown，R2 那一端还没配 | **down / down**                  | Another router interface not configured yet               |
| 两端都配好，网线也对                         | **up / up**                      | Both layer 1 and 2 are working properly                   |
| 线没插好 / 用错了线                        | **down / down**                  | There is a cable issue                                    |
| 物理层正常，但两端的二层协议（例如串口封装）不一致          | **up / down**                    | There is a protocol issue（课外例子：一端 HDLC，一端 PPP）            |
| 管理员故意输入了 shutdown                  | **administratively down / down** | shutdown 就是管理性关闭                                          |
| PC 已开机、网卡正常，路由器 G0/0 no shutdown   | **up / up**                      | 一层二层都通                                                    |

---

## 2. 🔴 静态路由和默认路由（Lec 1、Lab 1）

```
Router(config)# ip route <目的网络> <子网掩码> {<下一跳 IP> | <出接口>} [AD]
```

| 命令                                                | 意思                                                |
| ------------------------------------------------- | ------------------------------------------------- |
| `ip route 172.16.1.0 255.255.255.0 172.16.2.1`    | 去 172.16.1.0/24 → 交给下一跳 172.16.2.1（Q8）            |
| `ip route 172.16.1.0 255.255.255.0 s1`            | 去 172.16.1.0/24 → 从 S1 发出（只适合串口）                  |
| `ip route 0.0.0.0 0.0.0.0 192.168.2.2`            | **默认路由**：找不到路的都交给 192.168.2.2                     |
| `ip route 10.5.0.0 255.255.0.0 10.1.1.2 130`      | **浮动静态路由**：AD 写成 130，比 RIP 120 大，平时不用，RIP 的路断了才顶上 |
| `no ip route 172.16.1.0 255.255.255.0 172.16.2.1` | 删掉                                                |

路由表里：`S 172.16.1.0/24 [1/0] via 172.16.2.1`；默认路由是 `S* 0.0.0.0/0 [1/0] via …`，上面多一行 `Gateway of last resort is …`。

---

## 3. 🔴 RIP（Lec 2、Lab 2）

| 提示符                | 命令                             | 作用                                                  |
| ------------------ | ------------------------------ | --------------------------------------------------- |
| `(config)#`        | `router rip`                   | 开启 RIP，进入 `(config-router)#`（Q9：必须在 `(config)#` 下）  |
| `(config-router)#` | `network 192.168.1.0`          | 把一个 **classful** 网络加进 RIP：属于它的接口**发、收、通告**          |
| `(config-router)#` | `version 2`                    | 用 RIP V2（组播 224.0.0.9、带掩码）                          |
| `(config-router)#` | `no auto-summary`              | 关掉在大网边界的自动汇总（不连续子网、VLSM 时必须）                        |
| `(config-router)#` | `passive-interface g0/0`       | （课外）这个口不发更新，照样通告                                    |
| `(config)#`        | `no router rip`                | 删掉整个 RIP 配置                                         |
| `#`                | `show ip route`                | R 开头的行：`R 172.16.3.0/24 [120/3] via …` = \[AD / 跳数] |
| `#`                | `show ip protocols`            | 版本、哪些网络、计时器（30 / 180 / 180 / 240）、从谁学到              |
| `#`                | `debug ip rip`                 | 实时看收发的更新                                            |
| `#`                | `no debug all` / `undebug all` | 关掉所有 debug                                          |

> **⚠️ network 只写 classful 网络号**
>
> 接口是 172.16.4.1/24 和 172.16.5.1/24 → 只写一条 `network 172.16.0.0`（B 类）。接口是 10.1.1.1/24 → `network 10.0.0.0`（A 类）。写子网号，IOS 会自动改成 classful 网络号。**每个直连的 classful 网络都要写，漏一条那个接口就不跑 RIP**（Q5）。

---

## 4. 🔴 EIGRP（Lec 3、Lab 3）

| 提示符                | 命令                             | 作用                                            |
| ------------------ | ------------------------------ | --------------------------------------------- |
| `(config)#`        | `router eigrp 101`             | 开启 EIGRP，**101 = AS 号**，同一个 AS 的路由器必须一样才能成为邻居 |
| `(config-router)#` | `network 172.16.0.0`           | 哪些接口参加 EIGRP（发 Hello、建邻居、通告）                  |
| `(config-router)#` | `network 172.16.1.0 0.0.0.255` | （课外）带通配符，只选这一个子网                              |
| `(config-router)#` | `no auto-summary`              | 关自动汇总                                         |
| `(config-if)#`     | `bandwidth 64`                 | 改带宽 → 改 metric → 可能改 successor                |
| `#`                | `show ip eigrp neighbors`      | **neighbor table**                            |
| `#`                | `show ip eigrp topology`       | **topology table**：successor、FS，括号里 (FD / RD) |
| `#`                | `show ip route`                | **routing table**：D 开头，`[90/…]`               |
| `#`                | `show ip protocols`            | AS 号、网络、AD 90                                 |

---

## 5. 🔴 ACL（Lec 4、Lab 4）

### 5.1 建清单（全局模式）

```
Router(config)# access-list <1–99> {permit|deny} {<源> [<通配符>] | host <源> | any}
Router(config)# access-list <100–199> {permit|deny} <协议> <源> <源通配符> [<运算符> <端口>] <目的> <目的通配符> [<运算符> <端口>]
```

| 命令                                                               | 意思                                   |
| ---------------------------------------------------------------- | ------------------------------------ |
| `access-list 10 deny host 192.168.1.10`                          | standard：挡源 192.168.1.10             |
| `access-list 10 deny 192.168.1.0 0.0.0.255`                      | standard：挡整个 192.168.1.0/24          |
| `access-list 10 permit any`                                      | standard：其他都放（不写就被 implicit deny 全挡） |
| `access-list 110 deny tcp host 192.168.1.10 host 10.0.0.5 eq 22` | extended：只挡 .10 → 10.0.0.5 的 SSH     |
| `access-list 101 deny icmp host 192.168.1.2 host 192.168.2.2`    | extended：只挡 ping（ICMP 没有端口）          |
| `access-list 101 deny tcp 192.168.1.0 0.0.0.255 any eq www`      | extended：挡这个网段上网页（80）                |
| `access-list 101 permit ip any any`                              | extended：其他所有 IP 流量放行                |
| `no access-list 10`                                              | **删整个** ACL 10（编号 ACL 不能只删一行）        |

### 5.2 挂到接口上（接口模式）

```
Router(config)# interface g0/0
Router(config-if)# ip access-group 10 out        ← in = 进接口时查；out = 出接口时查
Router(config-if)# no ip access-group 10 out     ← 拿下来（ACL 本身还在）
```

### 5.3 查看

| 命令                             | 看什么                                                         |
| ------------------------------ | ----------------------------------------------------------- |
| `show access-lists`            | 每条语句 + matches 次数                                           |
| `show ip interface g0/0`       | `Outgoing access list is 10` / `Inbound access list is 110` |
| `show running-config`          | access-list 行 + 接口下的 `ip access-group` 行                    |
| `clear access-list counters 1` | 匹配次数清零                                                      |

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

---

## 6. 🔴 VLAN、Trunk、子接口（Lec 5、Lab 5）

### 6.1 交换机：建 VLAN、分端口

| 提示符                | 命令                                 | 作用                                             |
| ------------------ | ---------------------------------- | ---------------------------------------------- |
| `S1(config)#`      | `vlan 20`                          | 建 VLAN 20，进入 `(config-vlan)#`                  |
| `S1(config-vlan)#` | `name student`                     | 起名（不起名默认 vlan0020）                             |
| `S1(config)#`      | `interface fa0/18`                 | 进端口                                            |
| `S1(config-if)#`   | `switchport mode access`           | 设成 **access 口**（接 PC，只属于一个 VLAN）               |
| `S1(config-if)#`   | `switchport access vlan 20`        | 放进 VLAN 20                                     |
| `S1(config-if)#`   | `no switchport access vlan`        | 放回 VLAN 1                                      |
| `S1(config)#`      | `no vlan 20`                       | 删 VLAN 20（先把端口移走）                              |
| `S1#`              | `delete flash:vlan.dat` → `reload` | 删所有 VLAN（VLAN 信息存在 vlan.dat，不在 running-config） |

### 6.2 Trunk

| 提示符              | 命令                                          | 作用                                             |
| ---------------- | ------------------------------------------- | ---------------------------------------------- |
| `S1(config-if)#` | `switchport mode trunk`                     | 设成 **trunk**（交换机之间、接 router-on-a-stick 的口；Q28） |
| `S1(config-if)#` | `switchport trunk native vlan 99`           | native VLAN（不打标签的那个）改成 99                      |
| `S1(config-if)#` | `switchport trunk allowed vlan 10,20,30,99` | 只让这几个 VLAN 走这条 trunk                           |

### 6.3 路由器子接口（router-on-a-stick）

```
R1(config)# interface g0/0/1.10
R1(config-subif)# encapsulation dot1q 10             ← 这个子接口负责 VLAN 10（802.1Q）
R1(config-subif)# ip address 192.168.10.1 255.255.255.0   ← VLAN 10 主机的网关
R1(config)# interface g0/0/1
R1(config-if)# no shutdown                           ← 物理接口要打开
```

### 6.4 查看

| 命令                                  | 看什么                              |
| ----------------------------------- | -------------------------------- |
| `show vlan brief`                   | 每个 VLAN 的名字、状态、端口                |
| `show interfaces trunk`             | 哪些口是 trunk、native VLAN、允许哪些 VLAN |
| `show interfaces fa0/18 switchport` | 这个口的模式和 VLAN                     |

---

## 7. 🔴 NAT 和 PAT（Lec 6、Lab 6）

| 种类                    | 命令（全局模式）                                                                                 |
| --------------------- | ---------------------------------------------------------------------------------------- |
| **Static NAT**        | `ip nat inside source static 192.168.10.254 209.165.201.5`（inside local → inside global） |
| **Dynamic NAT** ① 地址池 | `ip nat pool NAT-POOL1 209.165.200.226 209.165.200.240 netmask 255.255.255.224`          |
| ② 哪些地址要翻译（ACL）        | `access-list 1 permit 192.168.0.0 0.0.255.255`                                           |
| ③ 绑定                  | `ip nat inside source list 1 pool NAT-POOL1`                                             |
| **PAT**（用出接口的地址）      | `ip nat inside source list 1 interface serial 0/1/1 overload`                            |
| **PAT**（用地址池）         | `ip nat inside source list 1 pool NAT-POOL1 overload`                                    |

三种都还要在**接口模式**标出内外：

```
R2(config)# interface serial 0/1/0
R2(config-if)# ip nat inside
R2(config)# interface serial 0/1/1
R2(config-if)# ip nat outside
```

| 命令                           | 作用                                                                |
| ---------------------------- | ----------------------------------------------------------------- |
| `show ip nat translations`   | NAT 表：Pro、Inside global、Inside local、Outside local、Outside global |
| `show ip nat statistics`     | （课外）命中次数、池子用了多少                                                   |
| `clear ip nat translation *` | 清掉所有**动态**条目                                                      |

> **📌 NAT 里的 ACL 不挡流量**
>
> Dynamic NAT / PAT 的 `access-list 1 permit …` 只是用来**挑出要翻译的内部地址**，不会丢任何包，和第 5 节挂在接口上过滤流量的 ACL 用途不同。

---

## 8. 🔴 想知道什么，用哪条 show

| 想知道                                | 命令                                |
| ---------------------------------- | --------------------------------- |
| 接口名、IP、是不是 up / up                 | `show ip interface brief`         |
| 路由表（C / S / R / D、下一跳、AD / metric） | `show ip route`                   |
| 跑了什么路由协议、参数、从谁学到                   | `show ip protocols`               |
| EIGRP 邻居                           | `show ip eigrp neighbors`         |
| EIGRP successor / FS、FD / RD       | `show ip eigrp topology`          |
| RIP 实时更新                           | `debug ip rip`（看完 `no debug all`） |
| ACL 每条被匹配了几次                       | `show access-lists`               |
| 某接口挂了哪个 ACL                        | `show ip interface <接口>`          |
| VLAN 和端口                           | `show vlan brief`                 |
| 哪些口是 trunk                         | `show interfaces trunk`           |
| NAT 翻译了什么                          | `show ip nat translations`        |
| 全部配置                               | `show running-config`             |

*（网页版此处是点选练习：想确认这件事，用哪条命令？（Lab 1–6）；下表是全部题目和答案）*

| 情景                                            | 答案                                          | 理由                                                    |
| --------------------------------------------- | ------------------------------------------- | ----------------------------------------------------- |
| 接口名叫 G0/0 还是 Fa0/0？地址配对了吗？是不是 up/up？          | **show ip interface brief**                 | Lab 1 Step 6–7                                        |
| 静态路由有没有加进路由表                                  | **show ip route**                           | Lab 1 Step 11：S 开头的条目                                 |
| EIGRP 的 AS 号、通告了哪些网络、从谁那里学到路由                 | **show ip protocols**                       | Lab 3 Step 3                                          |
| R1 和 R2、R3 有没有建立邻居关系                          | **show ip eigrp neighbors / topology**      | Lab 3 Step 4：show ip eigrp neighbors                  |
| 每条 ACL 语句被匹配了多少次                              | **show access-lists**                       | Lab 4 Step 4：统计 matches，可以 clear access-list counters |
| Fa0/3 是不是 trunk、放行了哪些 VLAN                    | **show vlan brief / show interfaces trunk** | Lab 5 Step 5：show interface trunk                     |
| PCA 被翻译成了哪个公网地址                               | **show ip nat translations**                | Lab 6 每一步最后都用它                                        |
| successor 和 feasible successor 是谁、FD 和 RD 是多少 | **show ip eigrp neighbors / topology**      | Lab 3 Step 5、7：show ip eigrp topology                 |
| D 开头的路由的下一跳 (via) 是谁                          | **show ip route**                           | Lab 3 Step 6–7                                        |
| PC1、PC2 的端口有没有分进 VLAN 10、20                   | **show vlan brief / show interfaces trunk** | Lab 5 Step 3：show vlan brief                          |
| 子接口 G0/0.10、G0/0.20 是否 up、地址对不对               | **show ip interface brief**                 | Lab 5 Step 6                                          |
| RIP 的版本、计时器、在哪些接口收发                           | **show ip protocols**                       | Lab 2、Lab 4 Step 2                                    |

---

## 9. 🟡 一个完整的配置例子

拓扑（我设的）：PC 在 192.168.1.0/24（R1 G0/0 = .1）；R1 S0/0/0 = 10.0.0.1/30 — R2 S0/0/0 = 10.0.0.2/30；R2 G0/0 = 192.168.2.1/24 接服务器 192.168.2.10。要求：跑 RIP V2；只挡 192.168.1.10 访问服务器的 Telnet。

```
! ===== R1 =====
Router> enable
Router# configure terminal
Router(config)# hostname R1
R1(config)# interface g0/0
R1(config-if)# ip address 192.168.1.1 255.255.255.0
R1(config-if)# no shutdown
R1(config-if)# exit
R1(config)# interface s0/0/0
R1(config-if)# ip address 10.0.0.1 255.255.255.252
R1(config-if)# clock rate 64000
R1(config-if)# no shutdown
R1(config-if)# exit
R1(config)# router rip
R1(config-router)# version 2
R1(config-router)# network 192.168.1.0
R1(config-router)# network 10.0.0.0
R1(config-router)# no auto-summary
R1(config-router)# exit
! extended ACL → 放离源最近：R1 G0/0 in
R1(config)# access-list 110 deny tcp host 192.168.1.10 host 192.168.2.10 eq 23
R1(config)# access-list 110 permit ip any any
R1(config)# interface g0/0
R1(config-if)# ip access-group 110 in
R1(config-if)# end
R1# copy running-config startup-config

! ===== R2 =====
R2(config)# interface g0/0
R2(config-if)# ip address 192.168.2.1 255.255.255.0
R2(config-if)# no shutdown
R2(config)# interface s0/0/0
R2(config-if)# ip address 10.0.0.2 255.255.255.252
R2(config-if)# no shutdown
R2(config)# router rip
R2(config-router)# version 2
R2(config-router)# network 192.168.2.0
R2(config-router)# network 10.0.0.0
R2(config-router)# no auto-summary

! ===== 检查 =====
R1# show ip interface brief        ← 两个接口 up / up
R1# show ip route                  ← 有 R 192.168.2.0/24 [120/1] via 10.0.0.2
R1# show access-lists              ← 110 两行，看 matches
R1# show ip interface g0/0         ← Inbound access list is 110
```

如果要求改成 standard（挡 192.168.1.10 访问整个 192.168.2.0）：`access-list 10 deny host 192.168.1.10` + `access-list 10 permit any`，挂在 **R2 G0/0 out**（离目的地最近）。

---

## 10. 🔴 Final Review 里的命令陷阱

| 题   | 错误写法                                                   | 错在哪                       | 正确                                                 |
| --- | ------------------------------------------------------ | ------------------------- | -------------------------------------------------- |
| Q9  | `Router# router rip`                                   | 提示符：`#` 不能配置              | `Router(config)# router rip`                       |
| Q9  | `Router(config)# rip`                                  | 命令名                       | `router rip`                                       |
| Q16 | `Router# access-list 10 permit any`                    | 提示符                       | `Router(config)# access-list 10 permit any`        |
| Q16 | `access-list 101 permit any`                           | 101 是 extended，要写协议和目的    | `access-list 101 permit ip any any`                |
| Q12 | `access-list 22 permit any any`                        | standard 只能一个地址           | `access-list 22 permit any`                        |
| Q12 | `access-list 22 deny host 192.5.5.25 0.0.0.0`          | host 和 0.0.0.0 重复         | `deny host 192.5.5.25` 或 `deny 192.5.5.25 0.0.0.0` |
| Q17 | `access-list 148 permit 201.100.11.2 0.0.0.0`          | 编号是 extended，写法是 standard | `access-list 48 …`                                 |
| Q21 | `access-list 128 permit tcp host 192.168.100.31 eq 23` | 缺目的地址                     | `… host 192.168.100.31 any eq 23`                  |
| Q19 | `Router1(config)# access-list 10 in E0`                | 不是挂接口的命令                  | `interface e0` → `ip access-group 10 in`           |
| Q19 | `Router1(config-if)# access-list 10 in`                | 同上                        | `ip access-group 10 in`                            |
| Q19 | `Router2(config)# access-group 10 out`                 | 缺 `ip`、不在接口模式             | `interface e0` → `ip access-group 10 out`          |
| Q8  | 以为 `ip route 172.16.1.0 …` 是默认路由                       | 默认路由目的是 0.0.0.0 0.0.0.0   | `ip route 0.0.0.0 0.0.0.0 …`                       |

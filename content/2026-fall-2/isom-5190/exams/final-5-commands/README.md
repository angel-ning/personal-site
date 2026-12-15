---
title:
  en: "Final Review · IOS Commands in the Lectures (Lec 1–6)"
  zh: "期末复习 · 课件里的 IOS 命令（Lec 1–6）"
summary:
  en: "Only the commands that appear in the Lec 1–6 slides (labs are not examined): how to read the prompt, static and default routes with ip route (including a floating static route), router rip and the classful network command, standard and extended access-list, applying and removing an ACL with ip access-group, deleting a numbered ACL, and how to read show ip route and the EIGRP show outputs. Ends with the prompt-and-syntax traps from the 29 review questions, each with the reason it is wrong."
  zh: "只收 Lec 1–6 课件里出现的命令（Lab 不考）：怎么看提示符；ip route 写静态 / 默认 / 浮动静态路由；router rip + classful network；standard / extended access-list；ip access-group 挂上和拿下；删编号 ACL；读 show ip route 和 EIGRP 的 show 输出。最后是 29 道 review 题里的「提示符 + 语法」陷阱，每条写清为什么错。"
week: 0
date: 2026-12-09
tags: [FinalReview, Cisco IOS, Commands, RIP, ACL]
---
# 期末复习 · 课件里的 IOS 命令（Lec 1–6）

**主题：考试只考课件里的命令，而且考法是「这条命令写得对不对、在哪个提示符下打」（Q8、Q9、Q12、Q16、Q17、Q19、Q21）。命令一共没几条，重点是看懂每个词在干什么，错的选项就能自己推出来。**

> 优先级：🔴 必考核心 · 🟡 需要理解 · 🟢 了解即可
>
> 来源：Lec 1 Slides 10–16（ip route、show ip route）、Lec 2 Slide 6（RIP）、Lec 3 Slides 7、9–12（EIGRP 的 show 输出）、Lec 4 Slides 13–14、25–30、35–53、55–59（ACL）。**Lab 1–6 不考**，Lab 里才出现的命令（`router eigrp`、`switchport`、`ip nat …`、`no shutdown`、`show vlan` 等）这里不收。Lec 5（VLAN）和 Lec 6（NAT）的课件**没有配置命令**，这两部分只考概念。
>
> 写法：`<…>` 换成真实值，`[…]` 可选，`{a | b}` 二选一。考场上要查的版本在本地 cheat sheet PDF。

## 本页大纲

- **[0. 🔴 提示符：命令在哪一层打](#0--提示符命令在哪一层打)**
- **[1. 🔴 静态路由和默认路由](#1--静态路由和默认路由)**
- **[2. 🔴 RIP](#2--rip)**
- **[3. 🔴 ACL：建、挂、拿下、删](#3--acl建挂拿下删)**
- **[4. 🔴 读 show 输出](#4--读-show-输出)**
- **[5. 🔴 Final Review 里的命令陷阱](#5--final-review-里的命令陷阱)**

---

## 0. 🔴 提示符：命令在哪一层打

**为什么要看提示符**：路由器把命令分层——「看」的命令在一层，「改整台路由器」的在一层，「改某个接口」的又在下一层。很多选择题的错误选项命令本身没错，只是**打错了层**。

| 提示符                      | 模式                      | 怎么进                              | 课件里在这一层的命令                                          |
| ------------------------ | ----------------------- | -------------------------------- | --------------------------------------------------- |
| `Router>`                | User EXEC               | 登录后                              | —                                                   |
| `Router#`                | Privileged EXEC         | `enable`                         | `show ip route`、`config t`                          |
| `Router(config)#`        | Global configuration    | `configure terminal`（`config t`） | `ip route`、`router rip`、`access-list`、`interface …` |
| `Router(config-if)#`     | Interface configuration | `interface Ethernet0`            | `ip address`、`ip access-group`                      |
| `Router(config-router)#` | Router configuration    | `router rip`                     | `network`                                           |

**推理规则**：改的东西属于「整台路由器」（路由、路由协议、一张 ACL 清单）→ `(config)#`；属于「某一个接口」（地址、这个口用哪张 ACL）→ 先 `interface` 进去；只是看 → `#`。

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

## 1. 🔴 静态路由和默认路由

```
Router(config)# ip route <目的网络> <子网掩码> {<下一跳 IP> | <出接口>} [AD]
```

逐词：`ip route` = 加一条静态路由；目的网络 + 掩码 = 「去哪」；下一跳或出接口 = 「交给谁 / 从哪个口出去」（Lec 1 Slides 11–12 两种写法）；最后可选的数字 = 这条路的 AD。

| 要做的事                          | 命令                                             | 为什么这样写                                                                |
| ----------------------------- | ---------------------------------------------- | --------------------------------------------------------------------- |
| 去 172.16.1.0/24 交给 172.16.2.1 | `ip route 172.16.1.0 255.255.255.0 172.16.2.1` | Q8：静态路由、全局模式、去 172.16.1.0 的包交给 172.16.2.1                             |
| 同上，但写出接口                      | `ip route 172.16.1.0 255.255.255.0 s0/0`       | 点对点串口只有一个对端，说「从哪个口出去」就够                                               |
| 找不到路的都交给 ISP                  | `ip route 0.0.0.0 0.0.0.0 <下一跳>`               | 0.0.0.0/0 匹配任何地址，但前缀最短，所以只有别的路都不匹配时才用它（Slides 13–14）                  |
| 备用路：主路断了才用                    | `ip route 10.5.0.0 255.255.0.0 10.1.1.2 130`   | 浮动静态路由：AD 130 > RIP 120，平时输给 RIP，RIP 的路消失后才进路由表（老师：AD can be changed） |

**两个方向都要配**：R1 知道怎么去 R2 的 LAN，回包还要 R2 知道怎么回 R1 的 LAN。

**Slide 10 的一句**：出接口不通时，这条静态路由**不会进路由表**。

---

## 2. 🔴 RIP

| 提示符                      | 命令                       | 作用（Lec 2 Slide 6）               |
| ------------------------ | ------------------------ | ------------------------------- |
| `Router(config)#`        | `router rip`             | 启动 RIP 进程，进入 `(config-router)#` |
| `Router(config-router)#` | `network <classful 网络号>` | 把这个网络和 RIP 关联起来                 |

**`network` 到底做了什么**（Slides 7–10）：路由器拿自己每个接口的地址去比，属于这个 classful 网络的接口就 ① **发** RIP 更新 ② **听** RIP 更新 ③ **通告**这个接口所在的子网。

推出来的两个结论：

- **为什么只写 classful 网络号**：`network` 是用 A / B / C 类边界去「圈」接口。接口 172.16.4.1/24 和 172.16.5.1/24 都在 B 类 172.16.0.0 里，写一条 `network 172.16.0.0` 就都圈进去了。
- **漏写一条会怎样（Q5）**：那个接口不发、不听、不通告 → 它所在的网络别人学不到；如果它就是连向邻居的那条线，两边连邻居都学不到。Slide 9–10 的解法就是「补一条 `network 172.22.0.0`」。

---

## 3. 🔴 ACL：建、挂、拿下、删

**为什么分两步**：ACL 先是一张**清单**（全局的，可以被多个地方用），然后才**挂到某个接口的某个方向**。清单写好但没挂 = 不起作用（Slide 59 常见错误）。

### 3.1 建清单（全局模式）

```
Router(config)# access-list <1–99>    {permit|deny} <源> [<源通配符>]
Router(config)# access-list <100–199> {permit|deny} <协议> <源> <源通配符> [<运算符> <端口>] <目的> <目的通配符> [<运算符> <端口>]
```

| 要做的事               | 命令                                                          | 逐词看懂                                                                        |
| ------------------ | ----------------------------------------------------------- | --------------------------------------------------------------------------- |
| 挡一台主机（standard）    | `access-list 75 deny host 192.168.1.10`                     | 75 在 1–99 → standard，只看源；`host X` = `X 0.0.0.0`                             |
| 同上，省掉 host         | `access-list 75 deny 192.168.1.10`                          | standard 不写通配符时默认 0.0.0.0（Slide 28；Q14、Q23）                                 |
| 挡一个网段              | `access-list 50 deny 192.168.1.0 0.0.0.255`                 | 通配符 0.0.0.255 = 前三段要比、最后一段不管 = 整个 /24                                       |
| 其余都放               | `access-list 50 permit any`                                 | 不写的话末尾 implicit deny any 把剩下的全挡（Slides 29–30）                               |
| 挡一个网段上网页（extended） | `access-list 101 deny tcp 192.168.1.0 0.0.0.255 any eq www` | 101 → extended；协议 tcp + 源 + 目的 **三样必写**；`eq www` 跟在目的后面 = 目的端口 80（Slide 45） |
| extended 其余都放      | `access-list 101 permit ip any any`                         | `ip` = 所有 IP 流量；extended 的 permit 也要写源和目的两个 any                             |
| 写注释                | `access-list 1 remark <文字>`                                 | Slide 35                                                                    |

**`eq` 放在哪决定比哪个端口**（Slides 50–51）：紧跟**源**地址 = 源端口，紧跟**目的**地址 = 目的端口。`access-list 101 deny tcp any eq telnet any` 挡的是**源端口** 23 的包（Telnet 服务器发回来的），不是去 Telnet 的包。只有 `tcp` / `udp` 能写端口。

### 3.2 挂到接口上（接口模式）

```
Router(config)# interface Ethernet0
Router(config-if)# ip access-group 50 out
```

`in` = 包**进**这个接口时查；`out` = 包**从**这个接口出去时查。站在路由器里面看方向。

放哪：**standard 近目的地**（它只看源，放在源附近会把这个源去所有地方的流量都挡掉）；**extended 近源**（它看得够细，可以早点丢，不浪费带宽）（Slide 55）。

### 3.3 改和删（Slides 56–57）

| 要做的事         | 命令                                              | 为什么                                                    |
| ------------ | ----------------------------------------------- | ------------------------------------------------------ |
| 改 ACL 之前先拿下来 | `Router(config-if)# no ip access-group 101 out` | 改到一半的 ACL 还挂着，可能把流量全挡了                                 |
| 删整张编号 ACL    | `Router(config)# no access-list 101`            | 编号 ACL **不能改某一行**，只能整张删掉重建（所以 Slide 56 建议在文本编辑器里写好再粘贴） |

---

## 4. 🔴 读 show 输出

课件只要求**读懂**输出，不要求自己配 EIGRP。

| 输出                                                                                       | 怎么读                                                                                | 课件                 |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------ |
| `S 172.16.1.0/24 [1/0] via 172.16.2.1`                                                   | S 静态；`[AD / metric]`                                                               | Lec 1 Slide 16     |
| `S* 0.0.0.0/0 [1/0] via …`                                                               | S\* = 默认路由（Gateway of last resort）                                                 | Lec 1 Slides 13–14 |
| `R 172.16.3.0/24 [120/3] via 172.16.2.2, 00:00:27, Serial0/0`                            | RIP；AD 120，3 跳；下一跳；27 秒前更新过；从 S0/0 出去（Q6）                                          | Lec 2              |
| `D 10.1.0.0/16 [90/2195456] via …`                                                       | EIGRP；AD 90，metric = FD                                                            | Lec 3              |
| `show ip eigrp neighbors`                                                                | 邻居地址、从哪个接口认识的、Hold time（多久没收到 Hello 就判它死）                                          | Lec 3 Slide 7      |
| `P 10.1.0.0/16, 1 successors, FD is 2195456` + `via 10.0.0.2 (2195456/2169856), Serial0` | P = Passive（稳定）/ A = Active（在重算）；括号 = (经这个邻居的总距离 / 邻居报的 RD)；successor 那行的第一个数就是 FD | Lec 3 Slides 9–12  |

详细推理在 [EIGRP 专题 §7](../final-2b-eigrp/#7--读-show-输出里的数字)。

---

## 5. 🔴 Final Review 里的命令陷阱

判断一个选项的顺序：**① 提示符对不对 → ② 命令名对不对 → ③ 编号和写法是不是同一类 → ④ 该有的部分齐不齐**。

| 题   | 错误写法                                                   | 用哪条规则判出来                         | 正确                                                 |
| --- | ------------------------------------------------------ | -------------------------------- | -------------------------------------------------- |
| Q9  | `Router# router rip`                                   | ① `#` 只能看不能改                     | `Router(config)# router rip`                       |
| Q9  | `Router(config)# rip`                                  | ② 没有 `rip` 这条命令                  | `router rip`                                       |
| Q16 | `Router# access-list 10 permit any`                    | ① 提示符                            | `Router(config)# access-list 10 permit any`        |
| Q16 | `access-list 101 permit any`                           | ④ 101 是 extended，缺协议和目的          | `access-list 101 permit ip any any`                |
| Q12 | `access-list 22 permit any any`                        | ③ standard 只有一个地址（源）             | `access-list 22 permit any`                        |
| Q12 | `access-list 22 deny host 192.5.5.25 0.0.0.0`          | ④ `host` 已经等于 0.0.0.0，再写一遍是多余的参数 | `deny host 192.5.5.25` 或 `deny 192.5.5.25 0.0.0.0` |
| Q17 | `access-list 148 permit 201.100.11.2 0.0.0.0`          | ③ 编号是 extended，写法是 standard      | 编号改到 1–99                                          |
| Q17 | `access-list 10 permit tcp …`                          | ③ 编号是 standard，写法是 extended      | 编号改到 100–199                                       |
| Q21 | `access-list 128 permit tcp host 192.168.100.31 eq 23` | ④ 缺目的地址                          | `… host 192.168.100.31 any eq 23`                  |
| Q19 | `Router1(config)# access-list 10 in E0`                | ② `access-list` 只建清单，不负责挂        | `interface e0` → `ip access-group 10 in`           |
| Q19 | `Router2(config)# access-group 10 out`                 | ①② 缺 `ip`、不在接口模式                 | `interface e0` → `ip access-group 10 out`          |
| Q8  | 以为 `ip route 172.16.1.0 …` 是默认路由                       | 默认路由的目的是 0.0.0.0 0.0.0.0         | `ip route 0.0.0.0 0.0.0.0 …`                       |

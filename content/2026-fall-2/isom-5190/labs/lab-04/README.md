---
title:
  en: "Lab 4 · Standard and Extended ACLs"
  zh: "Lab 4 · Standard ACL 与 Extended ACL"
summary:
  en: "Lab 4 notes for ISOM 5190: RIPv2 between R1 and R2, a standard ACL that blocks PC1 placed close to the destination (R2 G0/0 out), an extended ACL that blocks only ICMP from PC1 to PC2 placed close to the source (R1 G0/0 in), widening it to the whole subnet with a wildcard, verifying with show access-lists and show ip interface, and the typos in the worksheet — with each step's expected result and an ACL simulator on the lab topology."
  zh: "ISOM 5190 Lab 4 笔记：R1、R2 之间跑 RIPv2；standard ACL 挡 PC1，放在离目的地近的 R2 G0/0 out；extended ACL 只挡 PC1 到 PC2 的 ICMP，放在离源近的 R1 G0/0 in；用通配符扩大到整个网段；用 show access-lists、show ip interface 检查；以及 worksheet 里的几处笔误。附每一步的预期结果和这张拓扑上的 ACL 模拟器。"
week: 4
date: 2026-11-18
tags: [Lab, ACL, Standard ACL, Extended ACL, Wildcard Mask, access-group, RIPv2]
---
# Lab 4 · Standard ACL 与 Extended ACL

**这一页怎么用**：上机前看第 1 节的命令；做的时候按第 3–5 节对照每一次 ping 该通还是不通；第 6 节是 worksheet 的笔误，照抄会出错。  
原理在 [第 4 周笔记](../../lectures/week-04/)（ACL 的编号、通配符、first match、implicit deny、放在哪里），这里只讲上机。

> 材料：*Lab 4 worksheet.pdf*（4 页实验步骤，这次没有讲解 PDF）。  
> 标记：**「Step N」** = worksheet 的步骤；**「预期输出」**是我按 Cisco IOS 的常见格式写的示例；判断「通 / 不通」的理由标 **「我的解答」**。

---

## 0. 一张图看懂这次 lab

![PC1 — R1 ═（串口）═ R2 — PC2](images/TOPO.png)

*PC1 — R1 ═（串口）═ R2 — PC2（Worksheet p.1）*

| Device | Interface | IPv4 Address | Subnet Mask         | Default Gateway |
| ------ | --------- | ------------ | ------------------- | --------------- |
| R1     | G0/0      | 192.168.1.1  | 255.255.255.0       | N/A             |
| R1     | S0/0/0    | 10.0.0.1     | 255.255.255.**252** | N/A             |
| R2     | G0/0      | 192.168.2.1  | 255.255.255.0       | N/A             |
| R2     | S0/0/0    | 10.0.0.2     | 255.255.255.**252** | N/A             |
| PC1    | NIC       | 192.168.1.2  | 255.255.255.0       | 192.168.1.1     |
| PC2    | NIC       | 192.168.2.2  | 255.255.255.0       | 192.168.2.1     |

串口用 **/30**（255.255.255.252）：10.0.0.0/30 只有 .1 和 .2 两个可用地址，正好给两端，这就是第 7 周 VLSM 讲的做法。

```
配接口 → RIPv2 → PC1 ping PC2 先确认通（Step 3）
  → Standard ACL 1：挡 PC1 → 放在 R2 G0/0 out（离目的地近）      Step 4
  → 删掉，换 Extended ACL 101：只挡 PC1→PC2 的 ping → R1 G0/0 in   Step 5
  → 再换 ACL 102：整个 192.168.1.0/24 都挡 ping
```

---

## 1. 🔴 命令速查

| 提示符            | 命令                                                            | 作用                                                                      |
| -------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `(config)#`    | `access-list 1 deny host 192.168.1.2`                         | Standard ACL（1–99）：只看**源地址**                                            |
| `(config)#`    | `access-list 1 permit any`                                    | 其他都放行（否则最后的 **implicit deny** 会挡掉所有人）                                   |
| `(config)#`    | `access-list 101 deny icmp host 192.168.1.2 host 192.168.2.2` | Extended ACL（100–199）：**协议 + 源 + 目的**（还能加端口）                            |
| `(config)#`    | `access-list 101 permit ip any any`                           | 其他所有 IP 流量放行                                                            |
| `(config-if)#` | `ip access-group 1 out`                                       | 把 ACL 挂在这个接口的**出**方向（`in` = 进方向）                                        |
| `(config)#`    | `no access-list 1`                                            | **整个** ACL 1 删掉（编号 ACL 不能只删一行）                                          |
| `#`            | `show access-lists`                                           | 每条语句和它被匹配的次数（matches）                                                   |
| `#`            | `show ip interface g0/0`                                      | 这个接口挂了哪个 ACL：`Outgoing access list is 1` / `Inbound access list is 101` |
| `#`            | `clear access-list counters 1`                                | 把 ACL 1 的匹配次数清零                                                         |

---

## 2. 🟡 先配好路由（Step 1–3）

接口按上表配（`ip address` + `no shutdown`），然后用 **RIPv2**：

```
R1(config)# router rip
R1(config-router)# version 2
R1(config-router)# network 192.168.1.0
R1(config-router)# network 10.0.0.0

R2(config)# router rip
R2(config-router)# version 2
R2(config-router)# network 192.168.2.0
R2(config-router)# network 10.0.0.0
```

**Step 3**：加 ACL 之前先确认 **PC1 ping PC2 是通的**。不然之后 ping 不通，分不清是 ACL 挡的还是路由本来就有问题。

---

## 3. 🔴 Standard ACL：挡 PC1（Step 4）

**目标**：PC1 的所有流量都不能进 192.168.2.0/24。

```
R2(config)# access-list 1 deny host 192.168.1.2
R2(config)# access-list 1 permit any
R2(config)# interface G0/0
R2(config-if)# ip access-group 1 out
```

**为什么放在 R2 G0/0 out**：standard ACL 只能看源地址。如果放在 R1（离源近），PC1 去**任何**地方的流量都会被挡，不只是去 192.168.2.0。所以 standard 要**尽量靠近目的地**。

> **✍️ Step 4 的两次 ping（我的解答）**
>
> | 测试                      | 结果   | 为什么                                                            |
> | ----------------------- | ---- | -------------------------------------------------------------- |
> | PC1 ping 192.168.2.2    | ❌ 不通 | 包从 R2 G0/0 出去时匹配第 1 行 deny host 192.168.1.2                    |
> | **R1** ping 192.168.2.2 | ✅ 通  | R1 发出的包源地址是 **10.0.0.1**（串口），不是 192.168.1.2，匹配第 2 行 permit any |
>
> 第二个测试说明 standard ACL **只认源地址**：同一个目的地，换一个源就能过。

预期输出：

```
R2# show access-lists
Standard IP access list 1
    10 deny   192.168.1.2 (4 match(es))
    20 permit any (4 match(es))

R2# show ip interface G0/0
GigabitEthernet0/0 is up, line protocol is up
  Internet address is 192.168.2.1/24
  ...
  Outgoing access list is 1
  Inbound  access list is not set
```

4 次 match = PC1 的一次 ping 发 4 个 echo request，全部被 deny；R1 的 ping 也是 4 个，全部被 permit any 放行。

---

## 4. 🔴 Extended ACL：只挡 ping（Step 5）

**目标**：PC1 到 PC2 只挡 **ping（ICMP）**，其他流量（例如网页）都放行。

```
R2(config)# no access-list 1                 ← 先删掉 standard ACL

R1(config)# access-list 101 deny icmp host 192.168.1.2 host 192.168.2.2
R1(config)# access-list 101 permit ip any any
R1(config)# interface G0/0
R1(config-if)# ip access-group 101 in
```

**为什么放在 R1 G0/0 in**：extended ACL 能同时看源、目的和协议，放在离源最近的地方，被挡的包一进 R1 就丢掉，不浪费串口带宽。所以 extended 要**尽量靠近源**。

> **✍️ Step 5 的测试（我的解答）**
>
> | 测试                            | 结果   | 为什么                                              |
> | ----------------------------- | ---- | ------------------------------------------------ |
> | PC1（192.168.1.2）ping PC2      | ❌ 不通 | 协议 ICMP、源、目的都匹配第 1 行                             |
> | PC1 打开 PC2 的网页（TCP 80）        | ✅ 通  | 协议是 TCP 不是 ICMP，第 1 行不匹配，第 2 行 permit ip any any |
> | PC1 改成 **192.168.1.3** 再 ping | ✅ 通  | 第 1 行是 host 192.168.1.2，只挡这一个地址                  |

### 扩大到整个网段（Step 5 后半）

```
R1(config)# no access-list 101
R1(config)# access-list 102 deny icmp 192.168.1.2 0.0.0.255 192.168.2.2 0.0.0.255
R1(config)# access-list 102 permit ip any any
R1(config)# interface G0/0
R1(config-if)# ip access-group 102 in
```

通配符 **0.0.0.255** = 前三段要一样、最后一段随便 → 192.168.1.**x** 的所有主机 ping 192.168.2.**x** 都被挡。PC1 换成 192.168.1.0/24 里任何地址再 ping，都**不通**。

*（网页版此处可交互：可以直接改 access-list 语句、选 ACL 挂在哪个接口的 in / out、自己设包，逐行看比对过程；下面是预设的结果）*

**Step 4：Standard ACL 1，R2 G0/0 out**：挡 PC1（host 192.168.1.2）去 192.168.2.0/24 的所有流量；standard 放在离目的地近的 R2。

```
access-list 1 deny host 192.168.1.2
access-list 1 permit any
! 挂在 R2 G0/0 out
```

| 包                          | 结果       | 在哪里被判              |
| -------------------------- | -------- | ------------------ |
| PC1 ping PC2               | **⛔ 丢弃** | 第 1 行（R2 G0/0 out） |
| PC1 → PC2 网页（tcp 80）       | **⛔ 丢弃** | 第 1 行（R2 G0/0 out） |
| PC1 改成 192.168.1.3 再 ping  | **✅ 通过** | 第 2 行              |
| PC1 改成 192.168.1.77 再 ping | **✅ 通过** | 第 2 行              |
| R1 ping PC2（源 10.0.0.1）    | **✅ 通过** | 第 2 行              |

**Step 5：Extended ACL 101，R1 G0/0 in**：只挡 PC1 → PC2 的 ping（ICMP），其他放行；extended 放在离源近的 R1。

```
access-list 101 deny icmp host 192.168.1.2 host 192.168.2.2
access-list 101 permit ip any any
! 挂在 R1 G0/0 in
```

| 包                          | 结果       | 在哪里被判             |
| -------------------------- | -------- | ----------------- |
| PC1 ping PC2               | **⛔ 丢弃** | 第 1 行（R1 G0/0 in） |
| PC1 → PC2 网页（tcp 80）       | **✅ 通过** | 第 2 行             |
| PC1 改成 192.168.1.3 再 ping  | **✅ 通过** | 第 2 行             |
| PC1 改成 192.168.1.77 再 ping | **✅ 通过** | 第 2 行             |
| R1 ping PC2（源 10.0.0.1）    | **✅ 通过** | 路径上没有 ACL         |

**Step 5 后半：Extended ACL 102（整个网段）**：worksheet 原文写 192.168.1.2 0.0.0.255，通配符的 0 位只比前三段，效果等于 192.168.1.0 0.0.0.255。

```
access-list 102 deny icmp 192.168.1.2 0.0.0.255 192.168.2.2 0.0.0.255
access-list 102 permit ip any any
! 挂在 R1 G0/0 in
```

| 包                          | 结果       | 在哪里被判             |
| -------------------------- | -------- | ----------------- |
| PC1 ping PC2               | **⛔ 丢弃** | 第 1 行（R1 G0/0 in） |
| PC1 → PC2 网页（tcp 80）       | **✅ 通过** | 第 2 行             |
| PC1 改成 192.168.1.3 再 ping  | **⛔ 丢弃** | 第 1 行（R1 G0/0 in） |
| PC1 改成 192.168.1.77 再 ping | **⛔ 丢弃** | 第 1 行（R1 G0/0 in） |
| R1 ping PC2（源 10.0.0.1）    | **✅ 通过** | 路径上没有 ACL         |

> **💡 试一试**
>
> - 在 Standard 那一组，把挂的位置改成 **R1 G0/0 in**：PC1 去 PC2 的所有流量照样被挡，可是这样一来 PC1 去 R2 后面的任何网络、甚至去 Internet 都会被挡（这张图上只有一个远端网络，看不出来，第 4 周 Slide 9 的例子能看出来）。
> - 在 ACL 101 里把 `icmp` 改成 `ip`：网页也被挡了。
> - 把 ACL 102 的第 2 行删掉：192.168.1.0/24 进 R1 G0/0 的所有流量（包括网页）都被最后的 implicit deny 挡掉。

> **🎯 考点：放在哪里，记一句话**
>
> **Standard 靠近目的地，Extended 靠近源。** standard 只看源地址，放得太靠前会误伤去别处的流量；extended 能精确描述「谁去哪里做什么」，越早丢越省资源。

---

## 5. 🟡 worksheet 里要注意的地方

> **⚠️ 照抄会出错的几处**
>
> 1. **Step 2 的提示符**：`R1(config)# version 2` 应该是 `R1(config-router)# version 2`（`version` 是 `router rip` 下面的命令，输完 `router rip` 提示符已经变了）。R2 那一段又写成了 `R1(config)#version 2`，在 R2 上打就是 `R2(config-router)# version 2`。
> 2. **ACL 102 的地址写法**：`deny icmp 192.168.1.2 0.0.0.255 192.168.2.2 0.0.0.255`。通配符 0.0.0.255 的意思是最后一段不比，所以写 .2 和写 .0 效果一样；IOS 会把它显示成 `192.168.1.0 0.0.0.255`。规范写法是 `192.168.1.0 0.0.0.255 192.168.2.0 0.0.0.255`。
> 3. **Step 5 后半的目标写的是「deny traffic from 192.168.1.0/24 to 192.168.2.0/24」**，但 ACL 102 只 deny **icmp**，其他流量照样通。要真的挡所有流量，第 1 行要写成 `deny ip 192.168.1.0 0.0.0.255 192.168.2.0 0.0.0.255`。（我的分析）
> 4. `no access-list 101` 删掉了 ACL，但 G0/0 上的 `ip access-group 101 in` 还在。挂着一个不存在的 ACL 等于不过滤（课外：IOS 对引用了但不存在的 ACL 一律放行）。紧接着又挂上 102，就把 101 的引用替换掉了。

---

## 模拟自测题

**Standard ACL 能根据什么来过滤？**

- A. 源 IP 地址
- B. 目的 IP 地址
- C. 协议和端口
- D. 源和目的 IP

> **答案：A**
>
> Standard ACL（1–99）只看源地址；要看目的地址、协议、端口要用 extended ACL（100–199）。

**ACL 1 挂在 R2 G0/0 out，内容是 deny host 192.168.1.2 和 permit any。从 R1 ping 192.168.2.2 为什么能通？**

- A. ACL 只对 PC 有效
- B. ACL 是 out 方向，ping 是进来的
- C. R1 发出的包源地址是 10.0.0.1，不是 192.168.1.2
- D. R1 的 ping 不经过 R2

> **答案：C**
>
> 路由器自己发的包用出接口的地址当源地址（串口 10.0.0.1），匹配 permit any。

**如果 ACL 1 只写了 deny host 192.168.1.2，没有 permit any，会怎样？**

- A. 只有 PC1 被挡
- B. 所有从 G0/0 出去的流量都被挡
- C. 没有任何效果
- D. IOS 拒绝这条命令

> **答案：B**
>
> 每个 ACL 最后都有一条看不见的 implicit deny any。

**access-list 101 deny icmp host 192.168.1.2 host 192.168.2.2 + permit ip any any，挂在 R1 G0/0 in。PC1 打开 PC2 上的网页会？**

- A. 被挡，因为源地址匹配
- B. 被挡，因为 implicit deny
- C. 只有第一次能打开
- D. 能打开：协议是 TCP，第 1 行不匹配

> **答案：D**
>
> 一行要协议、源、目的全部匹配才算匹配（first match）。

**通配符 0.0.0.255 和 192.168.1.2 搭配，匹配哪些地址？**

- A. 只有 192.168.1.2
- B. 192.168.1.0 – 192.168.1.255
- C. 192.168.0.0 – 192.168.255.255
- D. 除了 192.168.1.2 以外的所有地址

> **答案：B**
>
> 通配符 0 位要一样、1 位不管：前三段必须是 192.168.1，最后一段随便。

**为什么 extended ACL 一般放在离源近的地方？**

- A. extended ACL 只能挂 in 方向
- B. IOS 规定的
- C. 被挡的包越早丢越好，不浪费后面链路的带宽，又不会误伤其他流量
- D. 靠近目的地时 extended ACL 不能用

> **答案：C**
>
> extended ACL 能精确指定源、目的和协议，不会误伤；standard 只看源，只能靠近目的地放。

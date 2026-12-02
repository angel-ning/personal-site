---
title:
  en: "Lab 3 · Configuring EIGRP: AS Number, Bandwidth and Feasible Successors"
  zh: "Lab 3 · 配置 EIGRP：AS 号、带宽与 Feasible Successor"
summary:
  en: "Lab 3 notes for ISOM 5190: the three-router EIGRP triangle in Packet Tracer, router eigrp with an autonomous system number, network commands and no auto-summary, the four verification commands (show ip protocols, show ip eigrp neighbors, show ip route, show ip eigrp topology), how the bandwidth command changes the composite metric and the successor, feasible distance vs reported distance, and what happens when a link is shut — with the worksheet questions answered and a metric calculator."
  zh: "ISOM 5190 Lab 3 笔记：Packet Tracer 里三台路由器的 EIGRP 三角形、router eigrp 和 AS 号、network 命令与 no auto-summary、四个检查命令（show ip protocols、show ip eigrp neighbors、show ip route、show ip eigrp topology）、bandwidth 命令怎样改变复合 metric 和 successor、FD 与 RD、关掉一条链路以后会怎样；worksheet 的问题全部解答，附 metric 计算器。"
week: 3
date: 2026-11-11
tags: [Lab, EIGRP, Autonomous System, Bandwidth, Successor, Feasible Successor, Packet Tracer]
---
# Lab 3 · 配置 EIGRP

**这一页怎么用**：上机前看第 1 节的命令；做的时候按第 3 节对照预期输出；worksheet 的三个问题在第 4、5 节，用第 4 节的计算器自己改带宽验证。  
原理在 [第 3 周笔记](../../lectures/week-03/)（三张表、DUAL、successor 和 feasible successor），这里只讲上机。

> 材料：*Lab 3.pdf*（4 页讲解）+ *Lab 3 worksheet.pdf*（7 页实验步骤，用 **Packet Tracer** 做）。  
> 标记：**「Lab p.N」** = 讲解第 N 页；**「Step N」** = worksheet 的步骤；**「预期输出」**和 metric 数字是我按 Packet Tracer 的默认值算的（串口 1544 kbps / 延迟 20,000 µs，FastEthernet 100,000 kbps / 100 µs），worksheet 里要填的空标 **「我的解答」**。

---

## 0. 一张图看懂这次 lab

![R1、R2、R3 三角形：R1 Se2/0 — R2 Se2/0，R1 Se3/0 — R3 Se2/0，R2 Se3/0 — R3 Se3/0；每台路由器 Fa0/0 接一台 PC（钟形图标 = DCE 端）](images/TOPO.png)

*R1、R2、R3 三角形：R1 Se2/0 — R2 Se2/0，R1 Se3/0 — R3 Se2/0，R2 Se3/0 — R3 Se3/0；每台路由器 Fa0/0 接一台 PC（钟形图标 = DCE 端）（Worksheet p.1）*

| Device          | Interface             | IPv4 Address                          | 所在网络                    |
| --------------- | --------------------- | ------------------------------------- | ----------------------- |
| R1              | Fa0/0 · Se2/0 · Se3/0 | 192.168.1.1 · 172.16.1.1 · 172.16.2.1 | PC1 LAN · R1–R2 · R1–R3 |
| R2              | Fa0/0 · Se2/0 · Se3/0 | 192.168.2.1 · 172.16.1.2 · 172.16.3.1 | PC2 LAN · R1–R2 · R2–R3 |
| R3              | Fa0/0 · Se2/0 · Se3/0 | 192.168.3.1 · 172.16.2.2 · 172.16.3.2 | PC3 LAN · R1–R3 · R2–R3 |
| PC1 / PC2 / PC3 | NIC                   | 192.168.1.2 / 2.2 / 3.2               | 网关是各自路由器的 .1            |

所有掩码都是 255.255.255.0。

```
配接口 → router eigrp 101 + network + no auto-summary（三台都配）
   → show ip protocols / show ip eigrp neighbors / show ip route（D 开头）/ show ip eigrp topology
   → Step 6：R1 去 192.168.2.0 走谁？（都是 1544 → 直接走 R2）
   → 改带宽 64 / 1544 / 1024 → Step 7：现在走谁？（绕 R3）
   → Step 8：shutdown R2 S2/0 → 路由表怎么变
```

---

## 1. 🔴 EIGRP 命令（Lab p.2–4 · Step 2）

### AS 号（Lab p.2）

```
Router(config)# router eigrp <as-number>
```

- **Autonomous System number**：一个 EIGRP 路由域的编号。**同一个 AS 里的路由器才互相交换路由**；一台路由器可以同时跑几个不同 AS 的 EIGRP。
- 这次 lab 用 **101**，三台路由器必须一样（Lab p.3：must match all routers within the internetwork）。AS 号不一样，邻居建不起来。

### network 命令（Lab p.3）

```
Router(config-router)# network <network-number> [wildcard mask]
```

network 决定两件事：**哪些接口参加 EIGRP**（在这些接口上发 Hello、建邻居），以及**通告哪些网络**。不写通配符时按 classful 网络算；写了通配符就能只选某几个子网（课外：例如 `network 172.16.1.0 0.0.0.255` 只包括 172.16.1.0/24）。

### 本次 lab 的配置（Step 2）

```
R1(config)# router eigrp 101
R1(config-router)# network 172.16.0.0        ← 一条就包括 172.16.1.0 和 172.16.2.0 两个子网
R1(config-router)# network 192.168.1.0
R1(config-router)# no auto-summary

R2(config)# router eigrp 101
R2(config-router)# network 172.16.0.0
R2(config-router)# network 192.168.2.0
R2(config-router)# no auto-summary

R3(config)# router eigrp 101
R3(config-router)# network 172.16.0.0
R3(config-router)# network 192.168.3.0
R3(config-router)# no auto-summary
```

> **⚠️ 为什么要 no auto-summary**
>
> 172.16.1.0、172.16.2.0、172.16.3.0 都属于 B 类大网 172.16.0.0。打开自动汇总时，路由器在大网边界只通告一条 172.16.0.0/16，子网信息丢失，和 [Lab 2](../lab-02/) Part 2 的问题一样。第 7 周讲的 VLSM 和汇总也要求关掉自动汇总、按需要手工汇总（课外：新版 IOS 的 EIGRP 默认已经是 no auto-summary，但 Packet Tracer 的老版本默认还开着）。

> **➕ 课外：串口的 clock rate**
>
> 拓扑图上串口旁边的钟形图标表示这一端是 **DCE**，在真实设备和 Packet Tracer 里要配时钟，否则串口起不来：`R1(config-if)# clock rate 64000`。worksheet Step 1 提到的「clock rate etc.」就是这个。

### 检查命令（Lab p.4 · Step 3–5）

| 命令                        | 看什么                                                          |
| ------------------------- | ------------------------------------------------------------ |
| `show ip protocols`       | EIGRP 当前的参数：AS 号、通告的网络、邻居（routing information sources）、AD 90 |
| `show ip eigrp neighbors` | **邻居表**：和谁建了邻居、从哪个接口、Hold 时间                                 |
| `show ip route`           | 路由表：EIGRP 学来的路由以 **D** 开头（D = DUAL）                          |
| `show ip eigrp topology`  | **拓扑表**：每个目的地的 successor 和 feasible successor，括号里是 (FD / RD) |

---

## 2. 🟡 预期输出（Step 3–5）

```
R1# show ip eigrp neighbors
IP-EIGRP neighbors for process 101
H   Address         Interface   Hold Uptime    SRTT   RTO   Q   Seq
                                (sec)          (ms)        Cnt  Num
0   172.16.1.2      Se2/0       13   00:01:10  40     1000  0   5
1   172.16.2.2      Se3/0       12   00:01:05  40     1000  0   6
```

两个邻居：R2（172.16.1.2）和 R3（172.16.2.2）。

```
R1# show ip route
D    192.168.2.0/24 [90/2172416] via 172.16.1.2, 00:01:10, Serial2/0
D    192.168.3.0/24 [90/2172416] via 172.16.2.2, 00:01:05, Serial3/0
D    172.16.3.0/24 [90/2681856] via 172.16.1.2, 00:01:10, Serial2/0
                   [90/2681856] via 172.16.2.2, 00:01:05, Serial3/0
```

- `[90/2172416]` = \[AD / metric]：EIGRP 的 AD 是 **90**。
- 172.16.3.0（R2–R3 之间的线）经 R2、经 R3 两条路一样长 → **两条都进路由表**（等价负载均衡）。

Step 5 的话：**括号里第一个数是 feasible distance，第二个是 reported distance**（`show ip eigrp topology` 里是 (FD/RD)）。

---

## 3. 🔴 metric 是怎么算出来的

EIGRP 的默认复合 metric 只看**带宽和延迟**（K1 = K3 = 1，其他 K = 0）：

```
metric = 256 × ( 10⁷ ÷ 路径上最小的带宽(kbps)  +  路径上所有延迟之和(µs) ÷ 10 )
```

例：Step 5 时 R1 → R2 → 192.168.2.0：

| 项      | 算法                                                | 值                         |
| ------ | ------------------------------------------------- | ------------------------- |
| 最小带宽   | R1–R2 串口 1544 kbps，R2 Fa0/0 100,000 kbps → 取 1544 | 10⁷ ÷ 1544 = **6476**（取整） |
| 延迟和    | 串口 20,000 µs + FastEthernet 100 µs = 20,100 µs    | 20,100 ÷ 10 = **2010**    |
| metric | 256 × (6476 + 2010)                               | **2,172,416**             |

和路由表里的 `[90/2172416]` 一致。

---

## 4. 🔴 改带宽：successor 换了（Step 6–7）

> **✍️ Step 6：On R1, what is the next hop for the destination 192.168.2.0/24?（我的解答）**
>
> **172.16.1.2（R2，从 Serial2/0 出去）**。三条串口带宽一样（都 1544），直接走 R2 只经过 1 条串口，绕 R3 要经过 2 条，延迟多一倍：直接 2,172,416，绕 R3 2,684,416。

然后按 worksheet 改带宽：

| 链路    | 两端接口            | 新带宽           |
| ----- | --------------- | ------------- |
| R1–R2 | R1 S2/0、R2 S2/0 | **64** kbps   |
| R1–R3 | R1 S3/0、R3 S2/0 | **1544** kbps |
| R2–R3 | R2 S3/0、R3 S3/0 | **1024** kbps |

```
R1(config)# interface s2/0
R1(config-if)# bandwidth 64
R1(config)# interface s3/0
R1(config-if)# bandwidth 1544
```

R2、R3 照 worksheet 配。**`bandwidth` 只改路由协议算 metric 用的数字，不改链路真正的速度**（Step 6 的 Note）。两端要配成一样，否则两个方向的 metric 不同（课外）。

> **✍️ Step 7：现在 R1 去 192.168.2.0/24 的下一跳？（我的解答）**
>
> **172.16.2.2（R3，从 Serial3/0 出去）**。
>
> | R1 去 192.168.2.0 | 最小带宽                    | 延迟和              | metric                            |
> | ---------------- | ----------------------- | ---------------- | --------------------------------- |
> | 直接经 R2           | 64 → 10⁷ ÷ 64 = 156,250 | 20,100 µs → 2010 | 256 × 158,260 = **40,514,560**    |
> | 绕 R3 → R2        | 1024 → 9765             | 40,100 µs → 4010 | 256 × 13,775 = **3,526,400** ← 更小 |
>
> 64 kbps 的链路太慢了，绕一圈反而更好。R3 成为 **successor**，**FD = 3,526,400**。
>
> 再看 R2 这条路：R2 报给 R1 的 **RD = 28,160**（R2 到自己直连的 LAN），28,160 < FD 3,526,400 → 满足 feasibility condition，**R2 是 feasible successor**。
>
> ```
> R1# show ip eigrp topology
> P 192.168.2.0/24, 1 successors, FD is 3526400
>         via 172.16.2.2 (3526400/3014400), Serial3/0
>         via 172.16.1.2 (40514560/28160), Serial2/0
> ```

*（网页版此处可以改三条链路的带宽、断开链路、换一台路由器看；下面是 worksheet 三个步骤时 R1 的拓扑表。假设 Packet Tracer 默认：串口延迟 20,000 µs，FastEthernet 100,000 kbps / 100 µs）*

**Step 5：默认带宽（都 1544）**

| 目的网络                     | 经过                | 总距离       | RD        | 角色            |
| ------------------------ | ----------------- | --------- | --------- | ------------- |
| 172.16.3.0/24（R2–R3）     | R2 via 172.16.1.2 | 2,681,856 | 2,169,856 | **Successor** |
| 172.16.3.0/24（R2–R3）     | R3 via 172.16.2.2 | 2,681,856 | 2,169,856 | **Successor** |
| 192.168.2.0/24（R2 的 LAN） | R2 via 172.16.1.2 | 2,172,416 | 28,160    | **Successor** |
| 192.168.2.0/24（R2 的 LAN） | R3 via 172.16.2.2 | 2,684,416 | 2,172,416 | —             |
| 192.168.3.0/24（R3 的 LAN） | R3 via 172.16.2.2 | 2,172,416 | 28,160    | **Successor** |
| 192.168.3.0/24（R3 的 LAN） | R2 via 172.16.1.2 | 2,684,416 | 2,172,416 | —             |

**Step 6–7：64 / 1544 / 1024**

| 目的网络                     | 经过                | 总距离        | RD        | 角色                 |
| ------------------------ | ----------------- | ---------- | --------- | ------------------ |
| 172.16.3.0/24（R2–R3）     | R3 via 172.16.2.2 | 3,523,840  | 3,011,840 | **Successor**      |
| 172.16.3.0/24（R2–R3）     | R2 via 172.16.1.2 | 41,024,000 | 3,011,840 | Feasible successor |
| 192.168.2.0/24（R2 的 LAN） | R3 via 172.16.2.2 | 3,526,400  | 3,014,400 | **Successor**      |
| 192.168.2.0/24（R2 的 LAN） | R2 via 172.16.1.2 | 40,514,560 | 28,160    | Feasible successor |
| 192.168.3.0/24（R3 的 LAN） | R3 via 172.16.2.2 | 2,172,416  | 28,160    | **Successor**      |
| 192.168.3.0/24（R3 的 LAN） | R2 via 172.16.1.2 | 41,026,560 | 3,014,400 | —                  |

**Step 8：再 shutdown R2 S2/0**

| 目的网络                     | 经过                | 总距离       | RD        | 角色            |
| ------------------------ | ----------------- | --------- | --------- | ------------- |
| 172.16.1.0/24（R1–R2）     | —                 | —         | —         | 不可达           |
| 172.16.3.0/24（R2–R3）     | R3 via 172.16.2.2 | 3,523,840 | 3,011,840 | **Successor** |
| 192.168.2.0/24（R2 的 LAN） | R3 via 172.16.2.2 | 3,526,400 | 3,014,400 | **Successor** |
| 192.168.3.0/24（R3 的 LAN） | R3 via 172.16.2.2 | 2,172,416 | 28,160    | **Successor** |

> **💡 试一试**
>
> - 切到「Step 6–7」，看 **192.168.3.0**：直接走 R3（2,172,416）；R2 报的 RD 是 3,014,400，比 FD 大 → R2 **不是** feasible successor。同一张拓扑表里，有的目的地有备胎，有的没有。
> - 站在 R2 上看 192.168.1.0：R2 直接走 R1 的那条 64 kbps 链路也变差了，同样改成绕 R3。
> - 把 R1–R3 也改成 64：两条路差不多慢，看 successor 怎么变。

---

## 5. 🔴 断一条链路（Step 8）

```
R2# conf t
R2(config)# interface s2/0
R2(config-if)# shutdown
R1# show ip route
```

> **✍️ Step 8：R1 的路由表会怎样？（我的解答）**
>
> R1–R2 这条链路断了（R2 那头关了，R1 的 Se2/0 也变成 down / down）：
>
> - **172.16.1.0/24**（R1–R2 那条线）：两端都不能用了，从路由表里**消失**；
> - **192.168.2.0/24**：本来就走 R3，**不变**，只是少了 R2 这个 feasible successor；
> - **172.16.3.0/24**：本来就走 R3（Step 6 之后），不变；
> - 邻居表里 R2 消失（`%DUAL-5-NBRCHANGE … Neighbor 172.16.1.2 is down`）。
>
> 如果是在 Step 6（带宽都一样）就断这条线，R1 去 192.168.2.0 的 successor 是 R2，断了以后要找别的路：那时 R3 的 RD（2,172,416）不小于 FD（2,172,416），**不是** FS，R1 要把这条路由变成 **Active**、向邻居发 Query 才能重新算出经 R3 的路（第 3 周的 DUAL）。改带宽以后再断，R1 早已在走 R3，什么都不用重新算。

---

## 模拟自测题

**三台路由器跑 EIGRP，R3 配成 router eigrp 102，R1、R2 是 101。会怎样？**

- A. 三台正常交换路由
- B. R3 和 R1、R2 建不起邻居
- C. R3 自动改成 101
- D. 只有 R3 的 LAN 不通告

> **答案：B**
>
> Lab p.2–3：路由更新只在同一个 AS 里交换，AS 号必须一致。

**EIGRP 学来的路由在 show ip route 里用哪个字母？AD 是多少？**

- A. E，110
- B. R，120
- C. D，90
- D. O，110

> **答案：C**
>
> Step 5：D 代表 DUAL；EIGRP 内部路由的 AD 是 90。

**在 show ip eigrp topology 里看到 via 172.16.2.2 (3526400/3014400)。3014400 是？**

- A. Feasible distance
- B. Administrative distance
- C. 链路带宽
- D. Reported distance：邻居 R3 到这个网络的距离

> **答案：D**
>
> 括号里第一个是 FD（本路由器经这个邻居的总距离），第二个是 RD（邻居报告的距离）。

**bandwidth 64 这条命令会怎样？**

- A. 只改 EIGRP 等路由协议算 metric 用的带宽，不改链路真实速度
- B. 把链路真实速度限制到 64 kbps
- C. 同时改带宽和延迟
- D. 改 AD

> **答案：A**
>
> Step 6 的 Note：The bandwidth command only modifies the bandwidth metric used by routing protocols。

**一个邻居能成为 feasible successor 的条件是？**

- A. 它的 RD 大于当前的 FD
- B. 它的 RD 小于当前的 FD
- C. 它的带宽比 successor 大
- D. 它的 AS 号更小

> **答案：B**
>
> Feasibility condition：RD < FD，保证经过它的路不会绕回本路由器形成环路（第 3 周）。

**改带宽后（R1–R2 64、R1–R3 1544、R2–R3 1024），R1 去 192.168.2.0 走？**

- A. 直接经 R2（172.16.1.2）
- B. 两条等价都走
- C. 路由丢失
- D. 绕 R3（172.16.2.2）

> **答案：D**
>
> 直接经 R2 的最小带宽只有 64 kbps，metric 40,514,560；绕 R3 最小带宽 1024，metric 3,526,400，更小。

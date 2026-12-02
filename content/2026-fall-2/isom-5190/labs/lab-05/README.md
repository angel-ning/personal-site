---
title:
  en: "Lab 5 · VLANs, Trunks and Inter-VLAN Routing"
  zh: "Lab 5 · VLAN、Trunk 与 VLAN 间路由"
summary:
  en: "Lab 5 notes for ISOM 5190: the default VLAN, trunks and the 802.1Q tag (TPID, priority, CFI, 12-bit VLAN ID), the native VLAN, creating and naming VLANs, assigning access ports, verifying with show vlan, deleting VLANs, trunk commands, and the three inter-VLAN routing options — then the worksheet: legacy routing with one router port per VLAN, rebuilt as router-on-a-stick with subinterfaces — with expected outputs and a simulator that shows the tag, MAC and IP on every segment and what breaks when a step is missed."
  zh: "ISOM 5190 Lab 5 笔记：默认 VLAN、trunk 和 802.1Q 标签（TPID、优先级、CFI、12 位 VLAN ID）、native VLAN、建 VLAN 和命名、分配 access 口、用 show vlan 检查、删 VLAN、trunk 命令，以及三种 VLAN 间路由；然后是 worksheet：先用「每个 VLAN 一个路由器接口」，再改成 router-on-a-stick 子接口。附预期输出和模拟器：每一段的标签、MAC、IP，以及漏掉某一步会在哪里断。"
week: 5
date: 2026-11-25
tags: [Lab, VLAN, Trunk, 802.1Q, Native VLAN, Router-on-a-Stick, Inter-VLAN Routing]
---
# Lab 5 · VLAN、Trunk 与 VLAN 间路由

**这一页怎么用**：上机前看第 2 节的命令表；做的时候按第 4 节对照；第 5 节的模拟器可以故意漏一步，看 ping 会断在哪里。  
原理在 [第 5 周笔记](../../lectures/week-05/)（广播域、每个 VLAN 一张 MAC 表、trunk 和标签），这里只讲上机。

> 材料：*Lab 5.pdf*（25 页讲解）+ *Lab 5 Worksheet.pdf*（3 页实验步骤）。  
> 标记：**「Lab p.N」** = 讲解第 N 页；**「Step N」** = worksheet 的步骤；**「预期输出」**是我按 Cisco IOS 的常见格式写的示例；解释和判断标 **「我的解答」**。

---

## 0. 一张图看懂这次 lab

![Step 1–3：PC1 — S1 Fa0/1，PC2 — S1 Fa0/2，R1 G0/0 — S1 Fa0/3，R1 G0/1 — S1 Fa0/4（青色曲线是 console 线）](images/TOPO_LEGACY.png)

*Step 1–3：PC1 — S1 Fa0/1，PC2 — S1 Fa0/2，R1 G0/0 — S1 Fa0/3，R1 G0/1 — S1 Fa0/4（青色曲线是 console 线）（Worksheet p.1）*

| Device | Interface | IP Address | Subnet Mask   | Default gateway |
| ------ | --------- | ---------- | ------------- | --------------- |
| R1     | G0/0      | 10.0.10.1  | 255.255.255.0 | N/A             |
| R1     | G0/1      | 10.0.20.1  | 255.255.255.0 | N/A             |
| PC1    | NIC       | 10.0.10.2  | 255.255.255.0 | 10.0.10.1       |
| PC2    | NIC       | 10.0.20.2  | 255.255.255.0 | 10.0.20.1       |

```
Step 1–3  Legacy：VLAN 10（PC1 + R1 G0/0）、VLAN 20（PC2 + R1 G0/1），两根线 → PC1 ping PC2 通
Step 4    拔掉 R1 G0/1 那根线
Step 5    S1 Fa0/3 改成 trunk（一根线带两个 VLAN）
Step 6    R1 G0/0 去掉地址，建子接口 G0/0.10、G0/0.20 → Router-on-a-stick → 再 ping 通
Step 7    清配置、重启
```

![Step 4 之后：只剩 R1 G0/0 — S1 Fa0/3 一根线](images/TOPO_ROAS.png)

*Step 4 之后：只剩 R1 G0/0 — S1 Fa0/3 一根线（Worksheet p.2）*

**一句话**：一个 VLAN 一个子网；两个 VLAN 之间要靠路由器。路由器可以每个 VLAN 用一个物理接口（legacy），也可以一个物理接口切成几个子接口，通过一条 trunk 带所有 VLAN（router-on-a-stick）。

---

## 1. 🔴 VLAN 和 trunk 的几个概念（Lab p.2–7）

### 默认 VLAN（Lab p.2）

**VLAN 1** 同时是：默认 VLAN（所有端口出厂都在 VLAN 1）、默认 **native VLAN**、默认**管理 VLAN**；**不能删除，也不能改名**。

### Trunk（Lab p.3）

trunk 是两台网络设备之间的**点对点**链路：

- 能同时带**不止一个 VLAN**；
- 让 VLAN **跨越整个网络**（跨多台交换机）；
- **默认允许所有 VLAN**；
- 支持 **802.1Q** 封装。

### 802.1Q 标签（Lab p.4）

![802.1Q 标签插在源 MAC 后面，4 字节：Type（TPID 0x8100）、User Priority、CFI、VLAN ID](images/page_04.png)

*802.1Q 标签插在源 MAC 后面，4 字节：Type（TPID 0x8100）、User Priority、CFI、VLAN ID（Lab p.4）*

| 字段                                   | 长度       | 作用                            |
| ------------------------------------ | -------- | ----------------------------- |
| **Type**（TPID，Tag Protocol ID）       | 2 字节     | 固定 **0x8100**，告诉对方「这是带标签的帧」   |
| **User Priority**                    | 3 位      | 优先级（课外：用于 QoS，0–7）            |
| **CFI**（Canonical Format Identifier） | 1 位      | 让 Token Ring 的帧能在以太网上走        |
| **VLAN ID (VID)**                    | **12 位** | 这个帧属于哪个 VLAN；2¹² = **4096** 个 |

- 标签一共 **4 字节**；加了标签，**FCS 要重算**；
- 送到终端设备（PC）之前，标签要**去掉**，FCS 再算回原来的值。PC 永远看不到标签。

### Native VLAN（Lab p.5）

- trunk 上的 VLAN 流量**一般都带标签**；
- **native VLAN 的流量不带标签**（为了兼容不认识标签的老设备）；trunk 上收到没标签的帧，就当成 native VLAN 的；
- VLAN 1 是默认的 native VLAN；trunk **两端的 native VLAN 必须一样**；每条 trunk 可以配不同的 native VLAN。

> **➕ 课外：为什么要把 native VLAN 改成 99**
>
> Lab p.15–16 的例子把 native VLAN 改成 99。原因是安全：如果 native VLAN 就是用户所在的 VLAN 1，攻击者可以发一个**两层标签**的帧（外层 = native VLAN，到第一台交换机被去掉；内层 = 目标 VLAN），让它跳进本来进不去的 VLAN，这叫 **VLAN hopping（double tagging）**。把 native VLAN 改成一个没人用的 VLAN，就能防住。

### Lab p.6–7：两张图

![VLAN tagging：S1（PC1 VLAN10、PC2 VLAN20）和 S2（PC3 VLAN20、PC4 VLAN10）之间一条 trunk；PC1 发广播](images/page_06.png)

*VLAN tagging：S1（PC1 VLAN10、PC2 VLAN20）和 S2（PC3 VLAN20、PC4 VLAN10）之间一条 trunk；PC1 发广播（Lab p.6）*

> **✍️ Lab p.6：PC1 发广播，谁收得到？（我的解答）**
>
> PC1 在 VLAN 10。S1 把广播发给本机 VLAN 10 的端口（没有别的）和 trunk，在 trunk 上打上 **VLAN 10** 的标签。S2 收到后看标签，去掉标签，只发给 VLAN 10 的 **PC4**。**PC2、PC3（VLAN 20）都收不到**。
>
> Lab p.7 在两台交换机中间加了一个 **hub**：hub 是一层设备，不看标签，原样转发。带标签的帧照样穿过 hub 到 S3，S3 再按标签只发给 VLAN 10 的端口。所以加 hub 不影响 VLAN 的隔离（课外：但 hub 上如果直接接一台 PC，它收到的就是带标签的帧）。

---

## 2. 🔴 命令速查（Lab p.8–16、p.23–25）

### 建 VLAN、分端口（Lab p.8–11）

| 提示符                | 命令                          | 作用                               |
| ------------------ | --------------------------- | -------------------------------- |
| `S1(config)#`      | `vlan 20`                   | 建 VLAN 20（进入 `(config-vlan)#`）   |
| `S1(config-vlan)#` | `name student`              | 起名；不起名默认叫 **vlan0020**           |
| `S1(config)#`      | `interface fa0/18`          | 进端口                              |
| `S1(config-if)#`   | `switchport mode access`    | 设成 **access 口**（只属于一个 VLAN，接 PC） |
| `S1(config-if)#`   | `switchport access vlan 20` | 把这个端口放进 VLAN 20                  |

VLAN 信息存在 **vlan.dat** 文件里（在 flash 中，不在 running-config 里）。

### 查看、修改、删除（Lab p.12–14）

| 命令                                           | 作用                                           |
| -------------------------------------------- | -------------------------------------------- |
| `show vlan brief`                            | 一行一个 VLAN：名字、状态、有哪些端口                        |
| `show vlan id 20` / `show vlan name student` | 只看某一个 VLAN                                   |
| `show interfaces fa0/18 switchport`          | 看某个端口的模式和所属 VLAN                             |
| 再打一次 `switchport access vlan <新的>`           | 把端口换到别的 VLAN                                 |
| `no switchport access vlan`                  | 把端口放回 **VLAN 1**                             |
| `no vlan 20`                                 | 删除 VLAN 20（**先把它的端口移走**，否则这些端口没有 VLAN 可用、不通） |
| `delete flash:vlan.dat`                      | 删除所有 VLAN；之后要 **reload**                     |

### Trunk（Lab p.15–16）

| 提示符              | 命令                                          | 作用                                 |
| ---------------- | ------------------------------------------- | ---------------------------------- |
| `S1(config-if)#` | `switchport mode trunk`                     | 设成永久 trunk                         |
| `S1(config-if)#` | `switchport trunk native vlan 99`           | native VLAN 改成 99                  |
| `S1(config-if)#` | `switchport trunk allowed vlan 10,20,30,99` | 只允许这几个 VLAN 走这条 trunk              |
| `S1#`            | `show interfaces trunk`                     | 看哪些端口是 trunk、native VLAN、允许哪些 VLAN |

### 路由器子接口（Lab p.23–24）

| 提示符                 | 命令                                      | 作用                                                                  |
| ------------------- | --------------------------------------- | ------------------------------------------------------------------- |
| `R1(config)#`       | `interface g0/0/1.10`                   | 建子接口（编号**一般和 VLAN 号一样**，只是方便记）                                      |
| `R1(config-subif)#` | `encapsulation dot1q 10 [native]`       | 这个子接口负责 VLAN 10 的帧（**真正决定 VLAN 的是这一条**）；加 `native` 表示它是 native VLAN |
| `R1(config-subif)#` | `ip address 192.168.10.1 255.255.255.0` | 子接口的地址 = 这个 VLAN 里主机的网关                                             |

检查（Lab p.25）：`ping`、`show ip route`、`show ip interface brief`、`show interfaces`、`show interfaces trunk`。

---

## 3. 🔴 三种 VLAN 间路由（Lab p.17–22）

不同 VLAN 的主机**不能直接通信**，除非有路由器或三层交换机提供路由（Lab p.17）。

| 方式                                      | 怎么接                                                       | 优点           | 缺点                         |
| --------------------------------------- | --------------------------------------------------------- | ------------ | -------------------------- |
| **Legacy inter-VLAN routing**（Lab p.18） | 路由器的**每个物理接口**接交换机一个 access 口，一个 VLAN 一个                  | 简单，和普通路由一样   | VLAN 一多，路由器的物理接口很快就**不够用** |
| **Router-on-a-stick**（Lab p.19）         | 路由器**一个物理接口**接交换机的 **trunk 口**，切成多个**子接口**，每个子接口负责一个 VLAN | 一根线搞定所有 VLAN | 所有 VLAN 间的流量都挤在这一根线上，进去又出来 |
| **Layer 3 switch + SVI**（Lab p.17）      | 三层交换机自己做路由，每个 VLAN 一个**虚拟接口 (SVI)**                       | 最快，现代网络的常见做法 | 要三层交换机（课外，这次 lab 不做）       |

![Legacy：R1 G0/0（10.0.0.1/8）接 S2 的 VLAN 10 口，G0/1（20.0.0.1/8）接 VLAN 20 口；PC1 发给 PC2](images/page_20.png)

*Legacy：R1 G0/0（10.0.0.1/8）接 S2 的 VLAN 10 口，G0/1（20.0.0.1/8）接 VLAN 20 口；PC1 发给 PC2（Lab p.20）*

![Router-on-a-stick：R1 一个接口，子接口 G0/0.10（VLAN 10，10.0.0.1/8）、G0/0.20（VLAN 20，20.0.0.1/8），和 S2 之间是 trunk](images/page_21.png)

*Router-on-a-stick：R1 一个接口，子接口 G0/0.10（VLAN 10，10.0.0.1/8）、G0/0.20（VLAN 20，20.0.0.1/8），和 S2 之间是 trunk（Lab p.21）*

**Lab p.19 的流程**：带 VLAN 标签的帧进入路由器 → 交给对应 VLAN 的子接口 → 按目的 IP 查路由表，决定出接口 → 出接口如果是子接口，就**打上新 VLAN 的标签**，从**同一个物理接口**发回去。

![Router-on-a-Stick Scenario：R1 G0/0/1 切成三个子接口；S1 F0/5 接 R1、F0/1 连 S2；PC1 192.168.10.10（VLAN 10）、PC2 192.168.20.10（VLAN 20）；子接口表 G0/0/1.10 → 10，G0/0/1.20 → 20，G0/0/1.30 → 99](images/page_22.png)

*Router-on-a-Stick Scenario：R1 G0/0/1 切成三个子接口；S1 F0/5 接 R1、F0/1 连 S2；PC1 192.168.10.10（VLAN 10）、PC2 192.168.20.10（VLAN 20）；子接口表 G0/0/1.10 → 10，G0/0/1.20 → 20，G0/0/1.30 → 99（Lab p.22）*

> **⚠️ Lab p.22 的表和 p.24 的配置对不上**
>
> p.22 的表把 VLAN 99 的子接口写成 **G0/0/1.30**，p.24 的配置用的是 **G0/0/1.99**。两种都能用：子接口编号只是名字，真正决定 VLAN 的是 `encapsulation dot1q 99`。p.23 的建议是「usually matching the VLAN number」，按 p.24 写 .99 更不容易搞混。

---

## 4. 🔴 Worksheet 逐步（Step 1–7）

### Step 1：路由器配两个接口

```
R1(config)# interface G0/0
R1(config-if)# ip address 10.0.10.1 255.255.255.0
R1(config-if)# no shutdown
R1(config)# interface G0/1
R1(config-if)# ip address 10.0.20.1 255.255.255.0
R1(config-if)# no shutdown
```

### Step 2–3：建 VLAN、分端口

```
S1(config)# vlan 10
S1(config-vlan)# name VLAN10
S1(config-vlan)# exit
S1(config)# vlan 20
S1(config-vlan)# name VLAN20

S1(config)# interface fa0/1            ← PC1
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 10
S1(config)# interface fa0/2            ← PC2
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 20
S1(config)# interface fa0/3            ← R1 G0/0
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 10
S1(config)# interface fa0/4            ← R1 G0/1
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 20
```

预期输出：

```
S1# show vlan brief
VLAN Name                             Status    Ports
---- -------------------------------- --------- -------------------------------
1    default                          active    Fa0/5, Fa0/6, …, Gig0/1, Gig0/2
10   VLAN10                           active    Fa0/1, Fa0/3
20   VLAN20                           active    Fa0/2, Fa0/4
```

> **✍️ Step 2：建 VLAN 之前 show vlan 看到什么？（我的解答）**
>
> 只有 **VLAN 1（default）**，所有端口都在里面（另外还有 1002–1005 四个给 FDDI / Token Ring 保留的老 VLAN）。这时 PC1、PC2、R1 的两个接口都在同一个广播域。

**Step 3 结束时 PC1 能 ping 通 PC2**：PC1（VLAN 10）→ 网关 R1 G0/0 → 路由器查表，10.0.20.0 直连 G0/1 → 从 G0/1 出去，进 VLAN 20 → PC2。这就是 **legacy inter-VLAN routing**。

### Step 4–6：改成 router-on-a-stick

```
（拔掉 R1 G0/1 那根线）

S1(config)# interface fa0/3
S1(config-if)# switchport mode trunk          ← Step 5

R1(config)# interface g0/0                    ← Step 6
R1(config-if)# no ip address
R1(config-if)# no shutdown
R1(config)# interface g0/0.10
R1(config-subif)# encapsulation dot1q 10
R1(config-subif)# ip address 10.0.10.1 255.255.255.0
R1(config)# interface g0/0.20
R1(config-subif)# encapsulation dot1q 20
R1(config-subif)# ip address 10.0.20.1 255.255.255.0
```

预期输出：

```
S1# show interfaces trunk
Port        Mode         Encapsulation  Status        Native vlan
Fa0/3       on           802.1q         trunking      1

Port        Vlans allowed on trunk
Fa0/3       1-1005

R1# show ip route
C    10.0.10.0/24 is directly connected, GigabitEthernet0/0.10
L    10.0.10.1/32 is directly connected, GigabitEthernet0/0.10
C    10.0.20.0/24 is directly connected, GigabitEthernet0/0.20
L    10.0.20.1/32 is directly connected, GigabitEthernet0/0.20
```

> **✍️ 为什么 G0/0 要先 no ip address？（我的解答）**
>
> 10.0.10.1 本来在物理接口 G0/0 上。子接口 G0/0.10 也要用 10.0.10.1，同一个网段不能出现在两个接口上，IOS 会报 `% 10.0.10.0 overlaps with GigabitEthernet0/0`，子接口的地址配不上。**物理接口不需要地址，但必须 no shutdown**：它 down 了，下面的子接口全部 down。
>
> 同样的道理，**G0/1 上还留着 10.0.20.1**（Step 4 只是拔线，没删配置）。配 G0/0.20 时可能遇到同样的 overlaps 提示；保险起见，在 G0/1 上也 `no ip address`。（推断，worksheet 没写）

### Step 7：收尾

```
Router# erase startup-config
Router# reload
```

交换机除了 erase startup-config，还要 `delete vlan.dat`（或 `delete flash:vlan.dat`）再 reload，否则 VLAN 10、20 还在（Lab p.14）。

---

## 5. 🔴 动手：两种 VLAN 间路由，每一段的帧

*（网页版此处可以切换 legacy / router-on-a-stick、勾选常见的配错，看每一段的 VLAN 标签、MAC 和 IP；下面是预设的结果）*

**Step 3：Legacy（G0/0 + G0/1 两根线）**：ping 成功。Reply from 10.0.20.2：两个 VLAN 之间靠 R1 路由

```text
S1(config)# vlan 10
S1(config-vlan)# name VLAN10
S1(config)# vlan 20
S1(config-vlan)# name VLAN20
S1(config)# interface fa0/1
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 10
S1(config)# interface fa0/2
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 20
S1(config)# interface fa0/3
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 10
S1(config)# interface fa0/4
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 20

R1(config)# interface g0/0
R1(config-if)# ip address 10.0.10.1 255.255.255.0
R1(config-if)# no shutdown
R1(config)# interface g0/1
R1(config-if)# ip address 10.0.20.1 255.255.255.0
R1(config-if)# no shutdown
```

| 方向 | 这一段                | VLAN 标签           | MAC (S → D)        | IP (S → D)            |
| -- | ------------------ | ----------------- | ------------------ | --------------------- |
| 去  | PC1 → S1 Fa0/1     | 无（access 口）       | MAC-PC1 → MAC-G0/0 | 10.0.10.2 → 10.0.20.2 |
| 去  | S1 Fa0/3 → R1 G0/0 | 无（access VLAN 10） | MAC-PC1 → MAC-G0/0 | 10.0.10.2 → 10.0.20.2 |
| 路由 | R1                 | —                 | —                  | 10.0.10.2 → 10.0.20.2 |
| 去  | R1 G0/1 → S1 Fa0/4 | 无（access VLAN 20） | MAC-G0/1 → MAC-PC2 | 10.0.10.2 → 10.0.20.2 |
| 去  | S1 Fa0/2 → PC2     | 无（交换机去掉标签）        | MAC-G0/1 → MAC-PC2 | 10.0.10.2 → 10.0.20.2 |
| 回  | PC2 → R1 G0/1      | 无                 | MAC-PC2 → MAC-G0/1 | 10.0.20.2 → 10.0.10.2 |
| 回  | R1 G0/0 → PC1      | 无                 | MAC-G0/0 → MAC-PC1 | 10.0.20.2 → 10.0.10.2 |

**Step 5–6：Router-on-a-stick**：ping 成功。Reply from 10.0.20.2：两个 VLAN 之间靠 R1 路由

```text
S1(config)# vlan 10
S1(config-vlan)# name VLAN10
S1(config)# vlan 20
S1(config-vlan)# name VLAN20
S1(config)# interface fa0/1
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 10
S1(config)# interface fa0/2
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 20
S1(config)# interface fa0/3
S1(config-if)# switchport mode trunk

R1(config)# interface g0/0
R1(config-if)# no ip address
R1(config-if)# no shutdown
R1(config)# interface g0/0.10
R1(config-subif)# encapsulation dot1q 10
R1(config-subif)# ip address 10.0.10.1 255.255.255.0
R1(config)# interface g0/0.20
R1(config-subif)# encapsulation dot1q 20
R1(config-subif)# ip address 10.0.20.1 255.255.255.0
```

| 方向 | 这一段                          | VLAN 标签                   | MAC (S → D)        | IP (S → D)            |
| -- | ---------------------------- | ------------------------- | ------------------ | --------------------- |
| 去  | PC1 → S1 Fa0/1               | 无（access 口）               | MAC-PC1 → MAC-G0/0 | 10.0.10.2 → 10.0.20.2 |
| 去  | S1 Fa0/3（trunk） → R1 G0/0.10 | 802.1Q VLAN 10            | MAC-PC1 → MAC-G0/0 | 10.0.10.2 → 10.0.20.2 |
| 路由 | R1                           | —                         | —                  | 10.0.10.2 → 10.0.20.2 |
| 去  | R1 G0/0.20 → S1 Fa0/3（trunk） | 802.1Q VLAN 20            | MAC-G0/0 → MAC-PC2 | 10.0.10.2 → 10.0.20.2 |
| 去  | S1 Fa0/2 → PC2               | 无（交换机去掉标签）                | MAC-G0/0 → MAC-PC2 | 10.0.10.2 → 10.0.20.2 |
| 回  | PC2 → R1 G0/0.20             | 802.1Q VLAN 20（在 trunk 上） | MAC-PC2 → MAC-G0/0 | 10.0.20.2 → 10.0.10.2 |
| 回  | R1 G0/0.10 → PC1             | 802.1Q VLAN 10（在 trunk 上） | MAC-G0/0 → MAC-PC1 | 10.0.20.2 → 10.0.10.2 |

**忘了配 trunk**：在 S1 → R1 断了。Fa0/3 是 access 口，帧不带标签进 R1；子接口只收 dot1Q 10 / 20 的帧，没标签的帧没人要 → 丢弃

| 方向 | 这一段            | VLAN 标签     | MAC (S → D)        | IP (S → D)            |
| -- | -------------- | ----------- | ------------------ | --------------------- |
| 去  | PC1 → S1 Fa0/1 | 无（access 口） | MAC-PC1 → MAC-G0/0 | 10.0.10.2 → 10.0.20.2 |

**dot1q 编号写错**：在 S1 断了。子接口把帧打上了 VLAN 30，交换机没有 VLAN 30（PC2 在 VLAN 20）→ 丢弃。ARP 请求也一样，R1 根本学不到 PC2 的 MAC

| 方向 | 这一段                          | VLAN 标签          | MAC (S → D)        | IP (S → D)            |
| -- | ---------------------------- | ---------------- | ------------------ | --------------------- |
| 去  | PC1 → S1 Fa0/1               | 无（access 口）      | MAC-PC1 → MAC-G0/0 | 10.0.10.2 → 10.0.20.2 |
| 去  | S1 Fa0/3（trunk） → R1 G0/0.10 | 802.1Q VLAN 10   | MAC-PC1 → MAC-G0/0 | 10.0.10.2 → 10.0.20.2 |
| 路由 | R1                           | —                | —                  | 10.0.10.2 → 10.0.20.2 |
| 去  | R1 G0/0.20 → S1 Fa0/3（trunk） | 802.1Q VLAN 30 ✗ | MAC-G0/0 → MAC-PC2 | 10.0.10.2 → 10.0.20.2 |

> **💡 试一试**
>
> - **Legacy** 和 **router-on-a-stick** 对比看 MAC：legacy 回到 PC2 那一段源 MAC 是 **G0/1** 的；router-on-a-stick 两段都是 **G0/0** 的，因为子接口共用物理接口的 MAC。
> - 看「VLAN 标签」一列：PC 和交换机之间永远**没有标签**；只有 trunk 上（Fa0/3 ↔ G0/0）有，而且同一根线上去程是 10、回程是 20。
> - 勾「忘了配 trunk」：帧不带标签进路由器，子接口不认，丢弃。这是这次 lab 最常见的错。
> - 勾「PC2 网关写错」：去程全部正常，只是回不来。和 Lab 1 的「只配了一边的路由」是同一种现象。

> **🎯 考点：legacy vs router-on-a-stick 的配置差别**
>
> |           | Legacy                   | Router-on-a-stick                                                                          |
> | --------- | ------------------------ | ------------------------------------------------------------------------------------------ |
> | 交换机接路由器的口 | 每个 VLAN 一个 **access** 口  | 一个 **trunk** 口（`switchport mode trunk`）                                                    |
> | 路由器       | 每个 VLAN 一个**物理接口**，各配 IP | 一个物理接口（**no ip address**、no shutdown）+ 每个 VLAN 一个**子接口**：`encapsulation dot1q <vlan>` + IP |
> | 线         | VLAN 数量那么多根              | 一根                                                                                         |
> | 网关        | 物理接口的 IP                 | 子接口的 IP                                                                                    |

---

## 模拟自测题

**关于 VLAN 1，下列哪个说法是错的？**

- A. 它是默认 VLAN
- B. 它是默认的 native VLAN
- C. 可以用 no vlan 1 删掉
- D. 它是默认的管理 VLAN

> **答案：C**
>
> Lab p.2：VLAN 1 cannot be deleted or renamed。

**802.1Q 标签里的 VLAN ID 有多少位？最多支持多少个 VLAN？**

- A. 12 位，4096 个
- B. 8 位，256 个
- C. 16 位，65536 个
- D. 3 位，8 个

> **答案：A**
>
> Lab p.4：12-bit VLAN identifier that can support up to 4096 VLANs。

**trunk 上收到一个没有标签的帧，交换机会把它当成？**

- A. 丢弃
- B. VLAN 4095 的帧
- C. 广播
- D. native VLAN 的帧

> **答案：D**
>
> Lab p.5：Untagged frames on a trunk are sent to the native VLAN。

**S1 上建了 VLAN 30 但没有 name，show vlan brief 显示它的名字是？**

- A. VLAN30
- B. vlan0030
- C. default
- D. 没有名字

> **答案：B**
>
> Lab p.9：IOS 默认命名为 vlan + 四位数字，例如 vlan0020。

**router-on-a-stick 中，决定子接口 G0/0.20 属于哪个 VLAN 的是？**

- A. 子接口编号 .20
- B. ip address
- C. encapsulation dot1q 20
- D. 交换机端口号

> **答案：C**
>
> 子接口编号只是名字（Lab p.22 甚至用 .30 对应 VLAN 99），encapsulation dot1q 才指定 VLAN。

**改成 router-on-a-stick 后 PC1 ping 不通 PC2，show interfaces trunk 里看不到 Fa0/3。最可能漏了哪一步？**

- A. S1 Fa0/3 上的 switchport mode trunk
- B. R1 G0/0 的 no ip address
- C. PC1 的默认网关
- D. VLAN 20 的 name

> **答案：A**
>
> Fa0/3 还是 access 口，帧不带标签，路由器的子接口不收。

**Legacy inter-VLAN routing 最大的缺点是？**

- A. 不能用 VLAN 1
- B. 路由器每个 VLAN 要一个物理接口，接口很快不够用
- C. 不支持 802.1Q
- D. PC 要配两个网关

> **答案：B**
>
> Lab p.18：Requiring one physical router interface per VLAN quickly exhausts the physical interface capacity of a router。

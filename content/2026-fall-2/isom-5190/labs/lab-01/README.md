---
title:
  en: "Lab 1 · Configuring Static and Default Routes"
  zh: "Lab 1 · 配置静态路由与默认路由"
summary:
  en: "Lab 1 notes for ISOM 5190: cabling (console, Ethernet, serial), PC IP settings, PuTTY over the console port, IOS command modes, interface configuration and show ip interface brief (status / protocol), static routes with a next hop or an exit interface, default routes, ping problems in the lab (firewall, two NICs), and clearing the router — with the worksheet's steps, expected outputs and a static-route simulator."
  zh: "ISOM 5190 Lab 1 笔记：接线（console、以太网、串口）、PC 配 IP、用 PuTTY 走 console 口登录、IOS 命令模式、配接口和 show ip interface brief（Status / Protocol）、静态路由（下一跳 / 出接口）、默认路由、实验室里 ping 不通的两个原因（防火墙、两张网卡）、清配置重启；附 worksheet 每一步的预期结果和一个静态路由模拟器。"
week: 1
date: 2026-10-28
tags: [Lab, Static Route, Default Route, Cisco IOS, show ip route, show ip interface brief]
---
# Lab 1 · 配置静态路由与默认路由

**这一页怎么用**：上机前看第 2、3 节的命令和第 4 节的静态路由语法；做的时候按第 6 节的步骤对照预期结果；ping 不通时先看第 5 节的实验，再看第 7 节的两个常见原因。  
原理在 [第 1 周笔记](../../lectures/week-01/)（connected / static / default / dynamic 路由），这里只讲上机。

> 材料：*Lab 1.pdf*（21 页讲解）+ *Lab 1 worksheet.pdf*（11 页实验步骤）。  
> 标记：**「Lab p.N」** = 讲解第 N 页；**「Step N」** = worksheet 的步骤；**「预期输出」**是我按 Cisco IOS 15 的常见格式写的示例，实际的接口名、计时器可能不同；worksheet 里要自己填的空，答案标 **「我的解答」**。

---

## 0. 一张图看懂这次 lab

![PC1 — R1 ═（串口）═ R2 — PC2](images/TOPO.png)

*PC1 — R1 ═（串口）═ R2 — PC2（Worksheet p.1）*

| Device | Interface | IPv4 Address | Subnet Mask   | Default Gateway |
| ------ | --------- | ------------ | ------------- | --------------- |
| R1     | G0/0      | 192.168.1.1  | 255.255.255.0 | N/A             |
| R1     | S0/0      | 192.168.2.1  | 255.255.255.0 | N/A             |
| R2     | G0/0      | 192.168.3.1  | 255.255.255.0 | N/A             |
| R2     | S0/0      | 192.168.2.2  | 255.255.255.0 | N/A             |
| PC1    | NIC       | 192.168.1.2  | 255.255.255.0 | 192.168.1.1     |
| PC2    | NIC       | 192.168.3.2  | 255.255.255.0 | 192.168.3.1     |

```
接线 → PC 配 IP → 路由器接口配 IP（no shutdown）→ 看路由表：只有直连的 C
     → 两台路由器各加一条静态路由（指向对方后面的 LAN）→ ping 通
     → 删掉静态路由，改成默认路由 0.0.0.0/0 → 还是 ping 通
     → 清配置、重启、还线
```

**一句话**：三个网络里，R1 只直连 192.168.1.0 和 192.168.2.0，R2 只直连 192.168.2.0 和 192.168.3.0。两台路由器都不知道对面的 LAN，所以**两边各要一条路由**：R1 要知道去 192.168.3.0，R2 要知道回 192.168.1.0。

---

## 1. 🟡 接线（Lab p.3–6 · Step 1）

| 连接           | 从 → 到                               | 线（Lab 的说法）                  | 用来做什么                    |
| ------------ | ----------------------------------- | --------------------------- | ------------------------ |
| **Console**  | PC 的 console 口 → 路由器的 **console 口** | 蓝色线（Lab 写 straight through） | 管理：用 PuTTY 打命令           |
| **Ethernet** | PC 的网卡（NIC）→ 路由器的**以太网口**           | 红色 **crossover**（交叉线）       | 数据：PC1 和 R1 G0/0 之间的 LAN |
| **Serial**   | 路由器的**串口** → 另一台路由器的**串口**          | serial cable                | 数据：R1 和 R2 之间的 WAN 链路    |

![Console connection：PC 的 console 口 → 路由器的 console 口；路由器背板上 console port、serial port、ethernet port 的位置](images/page_04.png)

*Console connection：PC 的 console 口 → 路由器的 console 口；路由器背板上 console port、serial port、ethernet port 的位置（Lab p.4）*

![Serial connection：两台路由器的 serial port 用 serial cable 相连](images/page_06.png)

*Serial connection：两台路由器的 serial port 用 serial cable 相连（Lab p.6）*

worksheet Step 1 的规则：**PC 接交换机用直通线（straight-through），PC 直接接路由器用交叉线（crossover）**。同类设备（PC 和路由器都是「终端」那一类）之间要交叉，不同类（PC 和交换机）用直通。

> **➕ 课外补充：蓝色 console 线其实是 rollover**
>
> Cisco 那条蓝色、一头 RJ-45 一头 DB-9 / USB 的 console 线，线序是**全反（rollover）**的，严格说不是直通线。Lab 把它叫 straight through，考试按课件写即可。另外现在的设备大多支持 **Auto-MDIX**，直通、交叉插错也能自动适应，但实验室的老设备不一定支持，按规定的线接最保险。

---

## 2. 🔴 PC 和路由器的基本操作（Lab p.7–16 · Step 2–7）

### PC 配 IP（Step 2）

控制面板 → Network and Sharing Center → **Change adapter settings** → 右键 **Realtek PCI GbE Family Controller**（实验用的那张网卡）→ Properties → **Internet Protocol Version 4 (TCP/IPv4)** → 填 IP、掩码、默认网关 → OK 两次。  
在 cmd 里用 `ipconfig` 检查（Lab p.16）。

### 用 PuTTY 登录路由器（Step 3–4）

PuTTY 选 **Serial**，Serial line 填 **COM3 或 COM4**（在设备管理器里看是哪个）。开机后：

- 问要不要进 **Initial Setup Mode**（初始配置对话）→ 答 **no**；
- 看到 `Press RETURN to get started!` → 按回车；
- 出现 `Router>` 就可以打命令了。

### 🔴 命令模式（Lab p.13 · Step 4）

![User EXEC \[Router>\] ⇄ enable / disable ⇄ Privileged EXEC \[Router#\] ⇄ configure terminal / exit ⇄ Global configuration \[Router(config)#\] ⇄ interface … / exit ⇄ Specific configuration \[Router(config-if)#、Router(config-line)#\]](images/page_13.png)

*User EXEC \[Router>] ⇄ enable / disable ⇄ Privileged EXEC \[Router#] ⇄ configure terminal / exit ⇄ Global configuration \[Router(config)#] ⇄ interface … / exit ⇄ Specific configuration \[Router(config-if)#、Router(config-line)#]（Lab p.13）*

| Command Mode            | Prompt               | 怎么进                  | 怎么出                 |
| ----------------------- | -------------------- | -------------------- | ------------------- |
| User EXEC               | `Router>`            | 登录                   | `logout`、`exit`     |
| Privileged EXEC         | `Router#`            | `enable`             | `disable`           |
| Global configuration    | `Router(config)#`    | `configure terminal` | `exit`、`end`、Ctrl-Z |
| Interface configuration | `Router(config-if)#` | `interface g0/0`     | `exit`、`end`、Ctrl-Z |

- 在任何提示符下打 `?` 列出当前可用的命令（Step 4c）。
- `exit` 回上一层；`end` / Ctrl-Z 直接回到 `Router#`。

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

### 🔴 配接口（Lab p.14 · Step 5–6）

```
Router(config)# hostname R1
R1(config)# interface g0/0
R1(config-if)# ip address 192.168.1.1 255.255.255.0
R1(config-if)# no shutdown
R1(config-if)# exit
R1(config)# interface s0/0
R1(config-if)# ip address 192.168.2.1 255.255.255.0
R1(config-if)# no shutdown
```

R2 一样，地址换成 192.168.3.1（G0/0）和 192.168.2.2（S0/0）。**路由器接口默认是关的**，`no shutdown` 才会打开；`shutdown` 关掉。

> **✍️ Step 6a：What are the names of the interfaces on your routers?（我的解答）**
>
> 先用 `show ip interface brief` 看，**不同型号的接口名不一样**（Fa0/0、G0/0、S0/0、S0/0/0、S0/2/0……）。worksheet 的地址表用的是 **G0/0 和 S0/0**。实验室常见的 Cisco 2911 一般是 GigabitEthernet0/0、0/1、0/2 和 Serial0/0/0、0/0/1；以你自己屏幕上的为准，配置时把命令里的接口名换成它。

### 🔴 show ip interface brief：Status 和 Protocol（Step 7）

预期输出（R1，两边都配好以后）：

```
R1# show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     192.168.1.1     YES manual up                    up
Serial0/0              192.168.2.1     YES manual up                    up
```

| Status                    | Protocol | 意思（worksheet 的表）     |
| ------------------------- | -------- | -------------------- |
| **up**                    | **up**   | 一层、二层都正常             |
| **administratively down** | down     | 没有输入 `no shutdown`   |
| **down**                  | down     | 线有问题，或者**对端接口还没配**   |
| **up**                    | **down** | 协议问题（课外：例如串口两端封装不一致） |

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

> **💡 配 R1 的串口时看到 down / down 是正常的**
>
> R1 先配好 S0/0，R2 那一端还没 `no shutdown`，R1 的串口就会是 down / down。等 R2 配好后会自动变成 up / up，不用重新配。

### 其他常用命令（Lab p.15–16）

| 在哪      | 命令                        | 看什么              |
| ------- | ------------------------- | ---------------- |
| 路由器 `#` | `show ip interface brief` | 接口名、IP、up / down |
| 路由器 `#` | `ping <ip>`               | 从路由器测连通          |
| 路由器 `#` | `show ip route`           | 路由表              |
| 路由器 `#` | `show running-config`     | 当前所有配置（静态路由也在里面） |
| PC cmd  | `ipconfig`                | PC 的 IP、掩码、网关    |
| PC cmd  | `ping <ip>`               | 从 PC 测连通         |

---

## 3. 🔴 Step 8–9：先看「只有直连」时的路由表

PC 先 ping 自己的网关（`ping 192.168.1.1`、`ping 192.168.3.1`），通了说明 PC 的 IP、线、路由器接口都没问题。

预期输出（还没加任何路由时）：

```
R1# show ip route
Gateway of last resort is not set

      192.168.1.0/24 is variably subnetted, 2 subnets, 2 masks
C        192.168.1.0/24 is directly connected, GigabitEthernet0/0
L        192.168.1.1/32 is directly connected, GigabitEthernet0/0
      192.168.2.0/24 is variably subnetted, 2 subnets, 2 masks
C        192.168.2.0/24 is directly connected, Serial0/0
L        192.168.2.1/32 is directly connected, Serial0/0
```

- **有**：两个直连网络（C），以及接口自己的地址（L = local，/32）。
- **缺**：**192.168.3.0**（R2 后面的 LAN）。worksheet 的话：目的网络不在路由表里，路由器就不知道怎么转发。这时 PC1 ping PC2，R1 会回 **Destination host unreachable**。

---

## 4. 🔴 静态路由和默认路由（Lab p.19–21 · Step 10–14）

### 静态路由的语法（Lab p.19）

```
Router(config)# ip route <destination network> <mask> <next hop address | outgoing interface> [administrative distance]
```

| 部分                      | 意思                             |
| ----------------------- | ------------------------------ |
| `ip route`              | 建静态路由的命令                       |
| destination network     | 要让路由器知道的**远端网络**               |
| mask                    | 远端网络的子网掩码                      |
| next hop address        | 下一跳路由器的 IP（它收到包后再转给远端网络）       |
| outgoing interface name | 可以用出接口代替下一跳；**只能用在点对点链路（串口）上** |
| administrative distance | 静态路由默认 **AD = 1**              |

### Step 10：两边各加一条

```
R1(config)# ip route 192.168.3.0 255.255.255.0 192.168.2.2      ← 下一跳写法
R1(config)# ip route 192.168.3.0 255.255.255.0 S0/0             ← 或者出接口写法

R2(config)# ip route 192.168.1.0 255.255.255.0 192.168.2.1
R2(config)# ip route 192.168.1.0 255.255.255.0 S0/0
```

两种写法选一种即可。预期多出来的一行：

```
S     192.168.3.0/24 [1/0] via 192.168.2.2              ← 下一跳写法
S     192.168.3.0/24 is directly connected, Serial0/0   ← 出接口写法
```

`[1/0]` = \[AD / metric]：静态路由的 AD 是 1，metric 是 0。

> **⚠️ 为什么出接口写法只能用在串口上**
>
> 串口是点对点的，线的另一头只有一台路由器，「从 S0/0 发出去」就一定到 R2。以太网口后面可能有很多台设备，只说「从 G0/0 发出去」，路由器不知道该发给谁，要对每个目的地址做 ARP（课外：所以以太网上要写下一跳）。

### 默认路由（Lab p.20 · Step 12–14）

- **Default route**：目的网络在路由表里找不到时才用的路由，也叫 **Gateway of Last Resort**，作用和 PC 的默认网关一样。
- 写法：网络和掩码都是 0（`0.0.0.0 0.0.0.0`，匹配所有地址，但前缀最短，所以优先级最低）。

```
R1(config)# no ip route 192.168.3.0 255.255.255.0 192.168.2.2   ← Step 12：先删掉静态路由
R1(config)# ip route 0.0.0.0 0.0.0.0 192.168.2.2               ← Step 13
R2(config)# ip route 0.0.0.0 0.0.0.0 192.168.2.1
```

预期：

```
Gateway of last resort is 192.168.2.2 to network 0.0.0.0
S*    0.0.0.0/0 [1/0] via 192.168.2.2
```

`S*` = 静态的**候选默认路由**。

> **🎯 考点：静态 vs 默认**
>
> |       | 静态路由                         | 默认路由                               |
> | ----- | ---------------------------- | ---------------------------------- |
> | 目的    | 一个具体的远端网络（192.168.3.0/24）    | 0.0.0.0/0：所有找不到的                   |
> | 路由表代码 | `S`                          | `S*` + Gateway of last resort      |
> | 什么时候用 | 这条路由匹配到目的地址时                 | 其他路由都不匹配时                          |
> | 适合    | 只有少数几个远端网络                   | **stub network**（只有一个出口），例如公司接 ISP |
> | 删除    | `no ip route …`（整条照抄，前面加 no） | 同左                                 |

---

## 5. 🔴 动手：两台路由器的路由和 ping

*（网页版此处可以给 R1、R2 选静态 / 默认路由、开关接口、改网关和防火墙，看 show ip route 和 ping 的去程、回程；下面是预设的结果）*

| 情景                     | 路由                                  | ping              | 结果                                                        | 在哪一步断                                                                       |
| ---------------------- | ----------------------------------- | ----------------- | --------------------------------------------------------- | --------------------------------------------------------------------------- |
| Step 9：还没加路由           | R1：不配；R2：不配                         | PC1 → 192.168.3.2 | **Reply from 192.168.1.1: Destination host unreachable.** | R1：路由表里找不到 192.168.3.2 的网段，也没有默认路由 → 丢包，回 ICMP Destination host unreachable |
| 只在 R1 加了静态路由           | R1：静态路由 · 下一跳 IP；R2：不配              | PC1 → 192.168.3.2 | **Request timed out.（请求到了，回包回不来）**                        | R2：路由表里找不到 192.168.1.2 的网段，也没有默认路由 → 丢包，回 ICMP Destination host unreachable |
| Step 10：两边都加静态路由       | R1：静态路由 · 下一跳 IP；R2：静态路由 · 下一跳 IP   | PC1 → 192.168.3.2 | **Reply from 192.168.3.2: bytes=32 time<1ms TTL=126**    | 去程、回程都通                                                                     |
| Step 11：PC2 防火墙没关      | R1：静态路由 · 下一跳 IP；R2：静态路由 · 下一跳 IP   | PC1 → 192.168.3.2 | **Request timed out.**                                    | PC2：Windows 防火墙挡掉了 ICMP echo request                                        |
| Step 13：改成默认路由         | R1：默认路由 · 下一跳 IP；R2：默认路由 · 出接口 S0/0 | PC1 → 192.168.3.2 | **Reply from 192.168.3.2: bytes=32 time<1ms TTL=126**    | 去程、回程都通                                                                     |
| R2 S0/0 忘了 no shutdown | R1：静态路由 · 下一跳 IP；R2：静态路由 · 下一跳 IP   | PC1 → 192.168.3.2 | **Reply from 192.168.1.1: Destination host unreachable.** | R1：路由表里找不到 192.168.3.2 的网段，也没有默认路由 → 丢包，回 ICMP Destination host unreachable |
| 没路由，但从 R1 ping PC2？    | R1：静态路由 · 下一跳 IP；R2：不配              | R1 → 192.168.3.2  | **Reply from 192.168.3.2: bytes=32 time<1ms TTL=127**    | 去程、回程都通                                                                     |

**Step 10 之后 R1# show ip route**

```text
Gateway of last resort is not set

C    192.168.1.0/24 is directly connected, GigabitEthernet0/0
L    192.168.1.1/32 is directly connected, GigabitEthernet0/0
C    192.168.2.0/24 is directly connected, Serial0/0
L    192.168.2.1/32 is directly connected, Serial0/0
S    192.168.3.0/24 [1/0] via 192.168.2.2
```

> **💡 试一试**
>
> - **Step 9**：没路由，PC1 ping PC2 → R1 回 Destination host unreachable。
> - **只在 R1 加路由**：请求到了 PC2，但 R2 不知道怎么回 192.168.1.0 → Request timed out。**两边都要加**是这次 lab 最重要的一点。
> - 同样「只在 R1 加路由」，从 **R1** ping PC2 却成功：R1 发出的包源地址是 192.168.2.1（串口），R2 直连 192.168.2.0，知道怎么回。**路由器 ping 通不代表 PC ping 得通**。
> - 把 R2 S0/0 的 no shutdown 勾掉：R1 的串口变 down / down，静态路由也从路由表里消失（running-config 里还在）。

---

## 6. 🟡 ping 不通的两个实验室原因（Lab p.17–18 · Step 11）

| 现象                              | 原因                                   | 办法                                                                             |
| ------------------------------- | ------------------------------------ | ------------------------------------------------------------------------------ |
| 路由表都对，ping 还是 Request timed out | **Windows 防火墙**挡掉了 ICMP echo request | 暂时关掉 Windows Defender Firewall，做完**再打开**（Step 15a）                             |
| ping 从错的网卡发出去                   | 实验室 PC 有**两张网卡**（一张上网、一张接实验设备）       | `ping -S <源地址> <目的地址>` 指定源地址，例如 `ping -S 192.168.1.2 192.168.3.2`；或者暂时停用上网那张网卡 |

---

## 7. 🟢 收尾（Step 15）

```
R1# erase startup-config        ← 删掉 NVRAM 里保存的配置
R1# reload
System configuration has been modified. Save? [yes/no]: no
Proceed with reload? [confirm]   ← 按回车
```

然后打开防火墙、拆线、还线。

> **➕ 课外：running-config 和 startup-config**
>
> `running-config` 在 RAM 里，是正在生效的配置，重启就没了；`startup-config` 在 NVRAM 里，开机时读进来。`copy running-config startup-config`（或 `write memory`）把当前配置保存下来。所以 reload 时问 Save? 答 **no**，再加上 erase startup-config，路由器重启后就是空白的，下一组同学可以从头做。

---

## 模拟自测题

**PC1 直接接到路由器 R1 的以太网口，按 Lab 1 应该用哪种线？**

- A. 直通线 straight-through
- B. 交叉线 crossover
- C. serial cable
- D. console 线

> **答案：B**
>
> Step 1：PC to Router – Crossover Cables；PC to Switch 才用直通线。

**提示符是 R1(config)#，要输入 ip address 192.168.1.1 255.255.255.0，下一步应该？**

- A. 直接输入
- B. 先 enable
- C. 先 interface g0/0
- D. 先 exit

> **答案：C**
>
> ip address 是接口配置模式 (config-if)# 的命令，要先进入接口。

**show ip interface brief 显示 Serial0/0 是 administratively down / down，最可能的原因是？**

- A. 对端路由器没配
- B. 线接错了
- C. 二层协议不匹配
- D. 这个接口没输入 no shutdown

> **答案：D**
>
> worksheet Step 7 的表：administratively down = The no shutdown command has not been set。

**R1 要去 R2 后面的 192.168.3.0/24，R2 的串口是 192.168.2.2。下面哪条是正确的静态路由？**

- A. ip route 192.168.3.0 255.255.255.0 192.168.2.2
- B. ip route 192.168.2.2 255.255.255.0 192.168.3.0
- C. ip route 192.168.3.0 255.255.255.0 192.168.2.1
- D. ip route 0.0.0.0 192.168.3.0 192.168.2.2

> **答案：A**
>
> 格式是 ip route 目的网络 掩码 下一跳；下一跳是对端 R2 的地址 192.168.2.2，不是自己的 192.168.2.1。

**只在 R1 上加了去 192.168.3.0 的静态路由，R2 什么都没加。PC1 ping PC2 的结果是？**

- A. 成功
- B. R1 回 Destination host unreachable
- C. Request timed out：请求到了 PC2，回包回不来
- D. PC1 报网卡错误

> **答案：C**
>
> R1 能把请求送到 R2、再到 PC2；PC2 的回复交给 R2，R2 的路由表里没有 192.168.1.0，回包被丢。

**静态路由默认的 administrative distance 是？**

- A. 0
- B. 1
- C. 90
- D. 120

> **答案：B**
>
> Lab p.19：By default, static routes have an AD of 1（直连是 0、EIGRP 90、RIP 120）。

**ip route 0.0.0.0 0.0.0.0 192.168.2.2 配好后，show ip route 第一行会显示？**

- A. Gateway of last resort is not set
- B. Gateway of last resort is 192.168.2.2 to network 0.0.0.0
- C. Default gateway is 192.168.1.1
- D. S 192.168.3.0/24 via 192.168.2.2

> **答案：B**
>
> 默认路由就是 Gateway of Last Resort（Lab p.20），路由表里显示为 S\* 0.0.0.0/0。

**路由表都正确，PC1 ping PC2 仍然超时，而 PC1 能 ping 通自己的网关。实验室里最可能的原因是？**

- A. 静态路由的 AD 太大
- B. PC2 的 Windows 防火墙挡掉了 ping
- C. 串口没有 clock rate
- D. 路由器需要 reload

> **答案：B**
>
> Lab p.17：Firewall of the PCs will block the ping request。另一个原因是 ping 从上网那张网卡发出去了，用 ping -S 指定源地址（Lab p.18）。

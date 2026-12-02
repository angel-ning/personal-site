---
title:
  en: "Lab 6 · Configuring Static NAT, Dynamic NAT and PAT"
  zh: "Lab 6 · 配置 Static NAT、Dynamic NAT 与 PAT"
summary:
  en: "Lab 6 notes for ISOM 5190: NAT terminology as the lab slides define it, static NAT (two tasks), dynamic NAT (five tasks: pool, ACL, bind, inside, outside), PAT on the outside interface and on a pool, how PAT picks ports (port groups) and handles ICMP with query IDs, reading show ip nat translations, and the worksheet: an ISP static route, a default route at the gateway, then static NAT, dynamic NAT and two kinds of PAT — with expected translation tables, the slide typos, and a NAT simulator on the lab topology."
  zh: "ISOM 5190 Lab 6 笔记：lab 课件定义的 NAT 术语、Static NAT（两步）、Dynamic NAT（五步：地址池、ACL、绑定、inside、outside）、PAT 用出接口地址和用地址池、PAT 怎样挑端口（端口组）以及 ICMP 的 query ID、读 show ip nat translations；然后是 worksheet：ISP 上的静态路由、Gateway 上的默认路由，再依次做 Static NAT、Dynamic NAT、两种 PAT。附每一步预期的翻译表、课件里的笔误，以及这张拓扑上的 NAT 模拟器。"
week: 6
date: 2026-12-02
tags: [Lab, NAT, PAT, Static NAT, Dynamic NAT, Overload, show ip nat translations]
---
# Lab 6 · 配置 Static NAT、Dynamic NAT 与 PAT

**这一页怎么用**：上机前看第 2 节的配置模板；做的时候按第 4 节对照每一步的 `show ip nat translations`；第 5 节的模拟器用的就是 worksheet 的地址。  
原理在 [第 6 周笔记](../../lectures/week-06/)（私有地址、四个术语、三种 NAT、PAT 选端口），这里只讲上机。

> 材料：*Lab 6.pdf*（21 页讲解）+ *Lab 6 worksheet.pdf*（5 页实验步骤）。  
> 标记：**「Lab p.N」** = 讲解第 N 页；**「Step N」** = worksheet 的步骤；**「预期输出」**是我按 Cisco IOS / Packet Tracer 的常见格式写的示例，端口号（ICMP 的 query ID）每次可能不同；解释标 **「我的解答」**。

---

## 0. 一张图看懂这次 lab

![PCA — G0/0 Gateway S0/0/0 ═ S0/0/0 ISP G0/0 — PCB](images/TOPO.png)

*PCA — G0/0 Gateway S0/0/0 ═ S0/0/0 ISP G0/0 — PCB（Worksheet p.1）*

| Device  | Interface | IPv4 Address | Subnet Mask   | Default Gateway |
| ------- | --------- | ------------ | ------------- | --------------- |
| Gateway | G0/0      | 10.10.10.1   | 255.255.255.0 | N/A             |
| Gateway | S0/0/0    | 200.2.2.18   | 255.255.255.0 | N/A             |
| ISP     | G0/0      | 172.16.1.1   | 255.255.255.0 | N/A             |
| ISP     | S0/0/0    | 200.2.2.17   | 255.255.255.0 | N/A             |
| PCA     | NIC       | 10.10.10.2   | 255.255.255.0 | 10.10.10.1      |
| PCB     | NIC       | 172.16.1.2   | 255.255.255.0 | 172.16.1.1      |

- **Gateway** = 公司的边界路由器，做 NAT / PAT；它的 G0/0 是 **inside**，S0/0/0 是 **outside**。
- **ISP** = 运营商。它分给公司一个公网网段 **199.99.9.0/24**（Step 2）。PCB 代表 Internet 上的一台主机。

```
配接口 → ISP 加静态路由：199.99.9.0/24 交给 Gateway（Step 2）
      → Gateway 加默认路由：其他一切交给 ISP（Step 3）
      → Static NAT：10.10.10.2 ↔ 199.99.9.33（Step 4）
      → Dynamic NAT：地址池 199.99.9.40 – .62（Step 5）→ 删掉（Step 6）
      → PAT：用 S0/0/0 自己的 200.2.2.18（Step 7）→ 删掉（Step 8）
      → PAT：用地址池 199.99.9.1 – .12（Step 9）
```

---

## 1. 🔴 NAT 的基本概念（Lab p.2–9）

### 什么是 NAT（Lab p.2）

- NAT 的主要用途是**节省公网 IPv4 地址**：内部用私有地址，需要时再翻译成公网地址。
- NAT 路由器一般在 **stub network**（只有一个出口的网络）的**边界**上。内部设备要和外面通信时，包先到边界路由器，由它把内部私有地址换成可路由的公网地址。

### 四个术语（Lab p.3–4）

![PC1 192.168.10.10 → R2（NAT）→ Web Server 209.165.201.1；R2 NAT Table：Inside Global 209.165.200.226、Inside Local 192.168.10.10、Outside Local / Outside Global 209.165.201.1](images/page_04.png)

*PC1 192.168.10.10 → R2（NAT）→ Web Server 209.165.201.1；R2 NAT Table：Inside Global 209.165.200.226、Inside Local 192.168.10.10、Outside Local / Outside Global 209.165.201.1（Lab p.4）*

Lab 课件的定义角度：**术语总是站在「被翻译的那台设备」的角度说**。

|                     | 意思                                     | Lab p.4 的例子         |
| ------------------- | -------------------------------------- | ------------------- |
| **Inside** address  | 被 NAT 翻译的那台设备的地址（源）                    | PC1                 |
| **Outside** address | 目的设备的地址                                | Web server          |
| **Local**           | 出现在网络**内部**那一段的地址                      |                     |
| **Global**          | 出现在网络**外部**那一段的地址                      |                     |
| **Inside local**    | 从内部看的源地址，通常是私有地址                       | **192.168.10.10**   |
| **Inside global**   | 从外部看的源地址                               | **209.165.200.226** |
| **Outside global**  | 从外部看的目的地址                              | **209.165.201.1**   |
| **Outside local**   | 从内部看的目的地址；一般和 outside global 一样，少数情况不同 | **209.165.201.1**   |

### 三种 NAT（Lab p.5–8）

| 类型                          | 做法                               | 适合                                           | Lab 的提醒          |
| --------------------------- | -------------------------------- | -------------------------------------------- | ---------------- |
| **Static NAT**（p.5）         | 管理员配的**一对一**固定映射                 | 要从 Internet 访问的 web server；也适合只给授权人员在外面访问的设备 | 公网地址要够所有同时在线的会话用 |
| **Dynamic NAT**（p.6）        | 一个公网地址**池**，**先到先得**             | 一批内部主机轮流上网                                   | 同上：池子要够大         |
| **PAT / NAT overload**（p.7） | 多个私有地址共用**一个或几个**公网地址，用**源端口**区分 | 公司员工上网、家用路由器                                 | 每个会话用不同的端口       |

### 🔴 PAT 怎么挑端口（Lab p.8）

1. **先试着保留原来的源端口**；
2. 原端口已经被用了 → 从对应**端口组的开头**找第一个可用的：**0–511、512–1023、1024–65535** 三组；
3. 这个公网地址上没有端口了，而池子里还有别的地址 → 换下一个地址，**再试原端口**；
4. 所有地址、所有端口都用完 → 不能再翻译。

> **📌 和第 6 周课件的差别**
>
> 第 6 周 Slide 24 只说「找第一个可用端口」。Lab p.8 补充了**按端口组找**：原端口在 0–511 里，就从 0–511 里找；在 1024 以上，就从 1024 开始找。下面的模拟器用的是第 6 周的简化规则（从 1024 往上找），两者在常见的高端口上结果一样。

### 没有端口号的包：ICMP（Lab p.9）

ping（ICMP echo request / reply）**没有四层端口号**。ICMP 的查询消息带一个 **Query ID**，PAT 就用这个 ID 代替端口，来区分不同的 ping 会话。所以这次 lab 只用 ping 测试，`show ip nat translations` 里照样能看到 `icmp 200.2.2.18:1 …` 这样的条目，`:1` 就是 query ID。

---

## 2. 🔴 配置模板（Lab p.10–21）

### Static NAT：两步（Lab p.11）

```
R2(config)# ip nat inside source static 192.168.10.254 209.165.201.5   ← ① 建映射：inside local → inside global
R2(config)# interface serial 0/1/0
R2(config-if)# ip nat inside                                           ← ② 标出 inside / outside 接口
R2(config)# interface serial 0/1/1
R2(config-if)# ip nat outside
```

![Analyze Static NAT：① Client（209.165.200.254）发给 209.165.201.5 → ② R2 在 outside 接口收到，查 NAT 表 → ③ 目的地址换成 192.168.10.254 → ④ Web server 回包 → ⑤ R2 在 inside 接口收到，把源地址换回 209.165.201.5](images/page_12.png)

*Analyze Static NAT：① Client（209.165.200.254）发给 209.165.201.5 → ② R2 在 outside 接口收到，查 NAT 表 → ③ 目的地址换成 192.168.10.254 → ④ Web server 回包 → ⑤ R2 在 inside 接口收到，把源地址换回 209.165.201.5（Lab p.12）*

### Dynamic NAT：五步（Lab p.15–16）

```
R2(config)# ip nat pool NAT-POOL1 209.165.200.226 209.165.200.240 netmask 255.255.255.224   ← ① 地址池
R2(config)# access-list 1 permit 192.168.0.0 0.0.255.255                                    ← ② standard ACL：哪些地址要翻译
R2(config)# ip nat inside source list 1 pool NAT-POOL1                                      ← ③ 把 ACL 绑到地址池
R2(config)# interface serial 0/1/0
R2(config-if)# ip nat inside                                                                ← ④
R2(config)# interface serial 0/1/1
R2(config-if)# ip nat outside                                                               ← ⑤
```

注意第②步的 ACL **只用来选择「要翻译的地址」**，不挡任何流量，和 Lab 4 的 ACL 用途不同。

### PAT（Lab p.19–20）

```
! 用出接口自己的地址（一个公网 IP）
R2(config)# ip nat inside source list 1 interface serial 0/1/1 overload

! 用一个地址池
R2(config)# ip nat inside source list 1 pool NAT-POOL2 overload
```

和 dynamic NAT 的唯一差别就是最后的 **`overload`**。

> **⚠️ Lab p.20 的笔误**
>
> p.20 的配置里两次都写了 `interface serial0/1/0`，第二次后面跟的是 `ip nat outside`，应该是 **serial0/1/1**（同一个接口不能既是 inside 又是 outside，p.19 写的是对的）。

### 看翻译表（Lab p.13、17、21）

```
R2# show ip nat translations
Pro Inside global          Inside local         Outside local      Outside global
tcp 209.165.200.225:1444  192.168.10.10:1444   209.165.201.1:80   209.165.201.1:80
tcp 209.165.200.225:1445  192.168.11.10:1444   209.165.202.129:80 209.165.202.129:80
```

- 第一列 `Pro`：协议；`---` 表示一条**静态**映射（或者 dynamic NAT 的 IP 对 IP 条目，没有端口）。
- p.21 的例子：两台不同的主机都用源端口 1444，翻译后共用 209.165.200.225，第二台的端口被改成 **1445**，PAT 靠端口区分两次会话。
- Static NAT 的条目**一直在表里**，不管有没有通信（p.13）；有会话时会多一条带 outside 地址的条目。

| 命令                                   | 作用                     |
| ------------------------------------ | ---------------------- |
| `show ip nat translations`           | 当前所有翻译                 |
| `show running-config \| include nat` | 看 NAT 相关的配置（p.18）      |
| `clear ip nat translation *`         | 清掉所有**动态**条目（Step 6、8） |

---

## 3. 🟡 先让路由通（Step 1–3）

```
ISP(config)# ip route 199.99.9.0 255.255.255.0 200.2.2.18       ← Step 2
Gateway(config)# ip route 0.0.0.0 0.0.0.0 200.2.2.17            ← Step 3
```

> **✍️ 为什么两条路由缺一不可（我的解答）**
>
> - **ISP 的静态路由**：PCB 回包的目的地址是翻译后的 **199.99.9.x**。这个网段不在 ISP 的任何接口上，没有这条路由，ISP 根本不知道该交给谁，回包丢掉。现实中 ISP 卖给你一段地址，就会在自己的路由器上加一条这样的路由。
> - **Gateway 的默认路由**：公司内部不知道 Internet 上有哪些网段，所以「其他一切」交给 ISP，Gateway 是一个典型的 stub network 出口（Lab 1 讲过的默认路由）。
> - Step 7 的 PAT 用的是 **200.2.2.18**，这个地址在 ISP 的直连网段 200.2.2.0/24 里，**不需要** Step 2 那条静态路由也能回来。

---

## 4. 🔴 Worksheet 逐步和预期翻译表

### Step 4：Static NAT（PCA 固定 = 199.99.9.33）

```
Gateway(config)# ip nat inside source static 10.10.10.2 199.99.9.33
Gateway(config)# interface g0/0
Gateway(config-if)# ip nat inside
Gateway(config-if)# interface s0/0/0
Gateway(config-if)# ip nat outside
```

PCA ping PCB 之后：

```
Gateway# show ip nat translations
Pro  Inside global     Inside local     Outside local    Outside global
icmp 199.99.9.33:1     10.10.10.2:1     172.16.1.2:1     172.16.1.2:1
---  199.99.9.33       10.10.10.2       ---              ---
```

> **✍️ Step 4 说明（我的解答）**
>
> - 第二行（`---`）是配置出来的静态映射，**一直都在**；第一行是这次 ping 产生的。
> - 「当外面的人连 199.99.9.33，会自动连到 PCA」：static NAT 允许**外面主动发起**连接，PCB ping 199.99.9.33 也能通，这是它和 dynamic NAT、PAT 最大的区别。

### Step 5：Dynamic NAT（地址池 199.99.9.40 – .62）

```
Gateway(config)# no ip nat inside source static 10.10.10.2 199.99.9.33
Gateway(config)# ip nat pool nat-pool 199.99.9.40 199.99.9.62 netmask 255.255.255.0
Gateway(config)# access-list 1 permit 10.10.10.0 0.0.0.255
Gateway(config)# ip nat inside source list 1 pool nat-pool
```

inside / outside 接口 Step 4 已经标过，不用再配。PCA ping PCB 之后：

```
Pro  Inside global     Inside local     Outside local    Outside global
icmp 199.99.9.40:1     10.10.10.2:1     172.16.1.2:1     172.16.1.2:1
---  199.99.9.40       10.10.10.2       ---              ---
```

PCA 拿到池子里的**第一个**地址 199.99.9.40。池子一共 23 个地址（.40 – .62），最多 23 台内部主机同时上网。

### Step 6：删除

```
Gateway(config)# no ip nat inside source list 1 pool nat-pool
Gateway(config)# no ip nat pool nat-pool
Gateway(config)# no access-list 1
Gateway# clear ip nat translation *
```

> **💡 删除的顺序**
>
> 先删「绑定」（`ip nat inside source list …`），再删地址池。如果先删池子，IOS 会提示这个池子还在用（`%Pool nat-pool in use, cannot destroy`）。有动态条目在用时，删除绑定也可能要求先 `clear ip nat translation *`。（课外）

### Step 7：PAT，overload 出接口的地址

```
Gateway(config)# access-list 1 permit 10.10.10.0 0.0.0.255
Gateway(config)# ip nat inside source list 1 interface s0/0/0 overload
```

```
Pro  Inside global     Inside local     Outside local    Outside global
icmp 200.2.2.18:1      10.10.10.2:1     172.16.1.2:1     172.16.1.2:1
```

翻译后的地址是 Gateway 自己 S0/0/0 的 **200.2.2.18**，不再用 ISP 给的 199.99.9.0/24。家里的宽带路由器就是这样做的。

### Step 8–9：PAT，overload 一个地址池

```
Gateway(config)# no access-list 1
Gateway(config)# no ip nat inside source list 1 interface s0/0/0 overload
Gateway# clear ip nat translation *

Gateway(config)# access-list 1 permit 10.10.10.0 0.0.0.255
Gateway(config)# ip nat pool pat-pool 199.99.9.1 199.99.9.12 netmask 255.255.255.0
Gateway(config)# ip nat inside source list 1 pool pat-pool overload
```

```
Pro  Inside global     Inside local     Outside local    Outside global
icmp 199.99.9.1:1      10.10.10.2:1     172.16.1.2:1     172.16.1.2:1
```

先用池子里第一个地址 199.99.9.1；它的端口用完才换 .2（Lab p.8）。

> **🎯 考点：四种配置的差别只在一行**
>
> | 步骤             | 关键命令                                                    | 翻译后 PCA 的地址        |
> | -------------- | ------------------------------------------------------- | ------------------ |
> | Step 4 Static  | `ip nat inside source static 10.10.10.2 199.99.9.33`    | 199.99.9.33（固定）    |
> | Step 5 Dynamic | `ip nat inside source list 1 pool nat-pool`             | 199.99.9.40（池子第一个） |
> | Step 7 PAT（接口） | `ip nat inside source list 1 interface s0/0/0 overload` | 200.2.2.18 + 端口    |
> | Step 9 PAT（池）  | `ip nat inside source list 1 pool pat-pool overload`    | 199.99.9.1 + 端口    |
>
> 四种都要 `ip nat inside`（G0/0）和 `ip nat outside`（S0/0/0）；后三种都要一条 **standard ACL** 选出要翻译的地址。

---

## 5. 🔴 动手：在 lab 的拓扑上翻译

*（网页版此处可交互：选 Static / Dynamic / PAT，让内部主机往外发包、对方回包、外面主动连进来，看 NAT 表和被改掉的字段；下面是几个预设的结果）*

**Lab 6 Step 4：Static NAT，PCA ping PCB，再从外面连 199.99.9.33**

| 包                      | 翻译前 IP (S, D)             | 翻译前 Port (S, D) | 翻译后 IP (S, D)                 | 翻译后 Port (S, D) | 说明                                                                                                                        |
| ---------------------- | ------------------------- | --------------- | ----------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------- |
| PCA → PCB              | (10.10.10.2, 172.16.1.2)  | (1, 1)          | **(199.99.9.33, 172.16.1.2)** | (1, 1)          | 静态表里早就有 10.10.10.2 ↔ 199.99.9.33，直接换源地址（Slide 19：static map created）。 出去时只改源 IP（Slide 14：NAT changes the source IP）；端口不动。 |
| PCB → PCA（回包）          | (172.16.1.2, 199.99.9.33) | (1, 1)          | **(172.16.1.2, 10.10.10.2)**  | (1, 1)          | 查表：199.99.9.33 ↔ 10.10.10.2 → 把目的 IP 换回内部地址，源地址不动。 静态映射永远在表里，所以外面可以主动访问这台内部主机（Slide 19：适合要从 Internet 访问的服务器）。             |
| PCB 主动连 199.99.9.33:80 | (172.16.1.2, 199.99.9.33) | (1, 80)         | **(172.16.1.2, 10.10.10.2)**  | (1, 80)         | 查表：199.99.9.33 ↔ 10.10.10.2 → 把目的 IP 换回内部地址，源地址不动。 静态映射永远在表里，所以外面可以主动访问这台内部主机（Slide 19：适合要从 Internet 访问的服务器）。             |

| Inside Local | Inside Global | 类型 |
| ------------ | ------------- | -- |
| 10.10.10.2   | 199.99.9.33   | 静态 |

**Lab 6 Step 5：Dynamic NAT，从 nat-pool 先到先得**

| 包             | 翻译前 IP (S, D)             | 翻译前 Port (S, D) | 翻译后 IP (S, D)                 | 翻译后 Port (S, D) | 说明                                                                                                                           |
| ------------- | ------------------------- | --------------- | ----------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| PCA → PCB     | (10.10.10.2, 172.16.1.2)  | (1, 1)          | **(199.99.9.40, 172.16.1.2)** | (1, 1)          | 10.10.10.2 符合翻译条件、表里没有它 → 从地址池拿第一个空闲的 199.99.9.40，写进 NAT 表（Slide 18 ②③）。 出去时只改源 IP（Slide 14：NAT changes the source IP）；端口不动。 |
| PCB → PCA（回包） | (172.16.1.2, 199.99.9.40) | (1, 1)          | **(172.16.1.2, 10.10.10.2)**  | (1, 1)          | 查表：199.99.9.40 ↔ 10.10.10.2 → 把目的 IP 换回内部地址，源地址不动。                                                                           |
| PCC（假设） → PCB | (10.10.10.3, 172.16.1.2)  | (2, 1)          | **(199.99.9.41, 172.16.1.2)** | (2, 1)          | 10.10.10.3 符合翻译条件、表里没有它 → 从地址池拿第一个空闲的 199.99.9.41，写进 NAT 表（Slide 18 ②③）。 出去时只改源 IP（Slide 14：NAT changes the source IP）；端口不动。 |

| Inside Local | Inside Global | 类型 |
| ------------ | ------------- | -- |
| 10.10.10.2   | 199.99.9.40   | 动态 |
| 10.10.10.3   | 199.99.9.41   | 动态 |

**Lab 6 Step 7：PAT overload 出接口地址 200.2.2.18**

| 包             | 翻译前 IP (S, D)            | 翻译前 Port (S, D) | 翻译后 IP (S, D)                | 翻译后 Port (S, D) | 说明                                                                                                            |
| ------------- | ------------------------ | --------------- | ---------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------- |
| PCA → PCB     | (10.10.10.2, 172.16.1.2) | (1, 1)          | **(200.2.2.18, 172.16.1.2)** | (1, 1)          | 200.2.2.18 上端口 1 没人用 → 保留原来的源端口（Slide 24：PAT tries to preserve the source port）。 出去时改的是源 IP 和源端口；目的地址、目的端口不动。 |
| PCB → PCA（回包） | (172.16.1.2, 200.2.2.18) | (1, 1)          | **(172.16.1.2, 10.10.10.2)** | (1, 1)          | 查表：200.2.2.18:1 ↔ 10.10.10.2:1 → 把目的 IP 和目的端口换回去。                                                             |
| PCC（假设） → PCB | (10.10.10.3, 172.16.1.2) | (2, 1)          | **(200.2.2.18, 172.16.1.2)** | (2, 1)          | 200.2.2.18 上端口 2 没人用 → 保留原来的源端口（Slide 24：PAT tries to preserve the source port）。 出去时改的是源 IP 和源端口；目的地址、目的端口不动。 |

| Inside Local | Inside Global | 类型  |
| ------------ | ------------- | --- |
| 10.10.10.2:1 | 200.2.2.18:1  | PAT |
| 10.10.10.3:2 | 200.2.2.18:2  | PAT |

> **💡 试一试**
>
> - **Static**：让 PCB 主动连 199.99.9.33，能进来；换成 Dynamic、PAT 再试，都被丢掉。
> - **Dynamic**：PCA、PCC 先后发包，分别拿到 .40 和 .41。
> - **PAT（接口）**：两台都翻译成 200.2.2.18，靠端口（这里是 ICMP 的 query ID）区分。PCC 是我加的第二台主机，worksheet 里只有 PCA。

---

## 模拟自测题

**按 Lab p.4 的定义，PC1（192.168.10.10）的包被 R2 翻译成 209.165.200.226。209.165.200.226 是？**

- A. Inside local
- B. Inside global
- C. Outside local
- D. Outside global

> **答案：B**
>
> Inside global = 从外面看到的源地址。

**配置 Dynamic NAT 的五个步骤里，access-list 1 permit 10.10.10.0 0.0.0.255 的作用是？**

- A. 挡掉 10.10.10.0/24 的流量
- B. 定义地址池
- C. 选出哪些内部地址需要被翻译
- D. 标出 inside 接口

> **答案：C**
>
> Lab p.15 Step 2：Configure a standard ACL to identify (permit) only those addresses that are to be translated。

**把 Dynamic NAT 改成 PAT，只需要？**

- A. 在 ip nat inside source 命令后面加 overload
- B. 把 ACL 改成 extended
- C. 把 ip nat inside 改成 ip nat outside
- D. 删除地址池

> **答案：A**
>
> Lab p.19–20：add the keyword overload to the ip nat inside source command。

**PAT 收到的源端口已经被用了，按 Lab p.8 会怎样？**

- A. 直接丢包
- B. 换池子里的下一个地址
- C. 使用 65535
- D. 从这个端口所属的端口组开头找第一个可用端口

> **答案：D**
>
> 端口组是 0–511、512–1023、1024–65535；这个地址的端口用完了才换下一个地址。

**ping 没有端口号，PAT 用什么区分不同的 ping 会话？**

- A. TTL
- B. ICMP 的 Query ID
- C. MAC 地址
- D. IP 头的 ID 字段

> **答案：B**
>
> Lab p.9：ICMPv4 query messages, echo requests, and echo replies include a Query ID。

**Worksheet Step 2 中 ISP 为什么要配 ip route 199.99.9.0 255.255.255.0 200.2.2.18？**

- A. 让 PCB 能 ping 通 ISP
- B. 让 Gateway 能上网
- C. PCB 回包的目的地址是翻译后的 199.99.9.x，ISP 要知道把它交给 Gateway
- D. NAT 必须有静态路由才能启动

> **答案：C**
>
> 199.99.9.0/24 不是 ISP 的直连网段，没有这条路由，回包无处可送。

**哪种配置能让外面的 PCB 主动连到 PCA？**

- A. Static NAT
- B. Dynamic NAT
- C. PAT（接口）
- D. PAT（地址池）

> **答案：A**
>
> Lab p.10：Static NAT allows external devices to initiate connections to internal devices using the statically assigned public address。

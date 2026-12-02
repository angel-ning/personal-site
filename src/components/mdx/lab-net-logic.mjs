// ISOM 5190 lab pages (labs/lab-01, lab-03, lab-05): pure logic shared by lab-net-labs.tsx and
// scripts/lib/mdx-core.mjs. Three small simulators built on the worksheets' own topologies:
//   · Lab 1  static / default routes between R1 and R2, ping walked hop by hop (and the reply)
//   · Lab 3  EIGRP composite metric on the R1–R2–R3 triangle: successor, FD, RD, feasible successor
//   · Lab 5  inter-VLAN routing: legacy (one router port per VLAN) vs router-on-a-stick, with faults

const ipInt = (s) => s.split(".").reduce((n, x) => n * 256 + Number(x), 0);
const inNet = (ip, net, prefix) => Math.floor(ipInt(ip) / 2 ** (32 - prefix)) === Math.floor(ipInt(net) / 2 ** (32 - prefix));

// =====================================================================================
// Lab 1 · static routes
// =====================================================================================

export const L1_ROUTE_OPTIONS = [
  { id: "none", label: "不配" },
  { id: "nh", label: "静态路由 · 下一跳 IP" },
  { id: "if", label: "静态路由 · 出接口 S0/0" },
  { id: "dnh", label: "默认路由 · 下一跳 IP" },
  { id: "dif", label: "默认路由 · 出接口 S0/0" },
];

// Worksheet p.1 addressing table.
export const L1 = {
  R1: { lan: { name: "G0/0", ip: "192.168.1.1", net: "192.168.1.0" }, ser: { name: "S0/0", ip: "192.168.2.1" }, remote: "192.168.3.0", peer: "R2" },
  R2: { lan: { name: "G0/0", ip: "192.168.3.1", net: "192.168.3.0" }, ser: { name: "S0/0", ip: "192.168.2.2" }, remote: "192.168.1.0", peer: "R1" },
  PC1: { ip: "192.168.1.2", gw: "192.168.1.1", router: "R1" },
  PC2: { ip: "192.168.3.2", gw: "192.168.3.1", router: "R2" },
};
const IFNAME = { "G0/0": "GigabitEthernet0/0", "S0/0": "Serial0/0" };

export const L1_DEFAULT = {
  routes: { R1: "nh", R2: "nh" },
  up: { "R1 G0/0": true, "R1 S0/0": true, "R2 S0/0": true, "R2 G0/0": true },
  gwOk: { PC1: true, PC2: true },
  firewall: { PC1: false, PC2: false },
};

// show ip interface brief: Status / Protocol (worksheet Step 7 table).
export function l1Brief(s) {
  const rows = [];
  for (const r of ["R1", "R2"]) {
    const R = L1[r];
    const peer = L1[R.peer];
    for (const f of [R.lan, R.ser]) {
      const key = `${r} ${f.name}`;
      const on = s.up[key];
      const otherOn = f === R.ser ? s.up[`${R.peer} ${peer.ser.name}`] : true;
      const status = !on ? "administratively down" : otherOn ? "up" : "down";
      const proto = on && otherOn ? "up" : "down";
      rows.push({ router: r, iface: IFNAME[f.name], ip: f.ip, status, proto, why: !on ? "没有 no shutdown" : !otherOn ? "对端接口没开（或线没接好）" : "一层、二层都正常" });
    }
  }
  return rows;
}
const ifUp = (s, r, name) => l1Brief(s).find((x) => x.router === r && x.iface === IFNAME[name]).proto === "up";

// The router's routing table as show ip route would print it (IOS 15 style, with L routes).
export function l1Table(s, r) {
  const R = L1[r];
  const peer = L1[R.peer];
  const rows = [];
  const lanUp = ifUp(s, r, "G0/0");
  const serUp = ifUp(s, r, "S0/0");
  if (lanUp) rows.push({ code: "C", net: R.lan.net, prefix: 24, text: `C    ${R.lan.net}/24 is directly connected, ${IFNAME["G0/0"]}`, kind: "lan" });
  if (lanUp) rows.push({ code: "L", net: R.lan.ip, prefix: 32, text: `L    ${R.lan.ip}/32 is directly connected, ${IFNAME["G0/0"]}`, kind: "local" });
  if (serUp) rows.push({ code: "C", net: "192.168.2.0", prefix: 24, text: `C    192.168.2.0/24 is directly connected, ${IFNAME["S0/0"]}`, kind: "ser" });
  if (serUp) rows.push({ code: "L", net: R.ser.ip, prefix: 32, text: `L    ${R.ser.ip}/32 is directly connected, ${IFNAME["S0/0"]}`, kind: "local" });
  const opt = s.routes[r];
  // A static route only enters the table when its exit (or the network of its next hop) is up.
  if (opt !== "none" && serUp) {
    const def = opt === "dnh" || opt === "dif";
    const net = def ? "0.0.0.0" : R.remote;
    const prefix = def ? 0 : 24;
    const via = opt === "nh" || opt === "dnh" ? `[1/0] via ${peer.ser.ip}` : `is directly connected, ${IFNAME["S0/0"]}`;
    rows.push({ code: def ? "S*" : "S", net, prefix, text: `${def ? "S*" : "S "}   ${net}/${prefix} ${via}`, kind: "static" });
  }
  rows.sort((a, b) => ipInt(a.net) - ipInt(b.net) || a.prefix - b.prefix);
  const d = rows.find((x) => x.prefix === 0);
  const head = d ? `Gateway of last resort is ${opt === "dnh" ? peer.ser.ip : "0.0.0.0"} to network 0.0.0.0` : "Gateway of last resort is not set";
  return { rows, head, missing: opt !== "none" && !serUp };
}

export function l1Command(r, opt) {
  const R = L1[r];
  const peer = L1[R.peer];
  return {
    none: "",
    nh: `ip route ${R.remote} 255.255.255.0 ${peer.ser.ip}`,
    if: `ip route ${R.remote} 255.255.255.0 S0/0`,
    dnh: `ip route 0.0.0.0 0.0.0.0 ${peer.ser.ip}`,
    dif: `ip route 0.0.0.0 0.0.0.0 S0/0`,
  }[opt];
}

// Walk one packet. Returns { ok, hops: [text], fail?, failBy? } — failBy says who reports the failure.
function l1Forward(s, from, srcIp, dstIp, isRequest) {
  const hops = [];
  let at = from;
  if (at === "PC1" || at === "PC2") {
    const H = L1[at];
    if (!s.gwOk[at]) return { ok: false, hops: [`${at} 的默认网关设错了，包发不到路由器`], fail: "timeout" };
    if (!ifUp(s, H.router, "G0/0")) return { ok: false, hops: [`${at} → ${H.router} G0/0：接口没开，网关不通`], fail: "timeout" };
    hops.push(`${at}（${H.ip}）目的地不在本网段 → 交给默认网关 ${H.gw}（${H.router}）`);
    at = H.router;
  }
  for (let guard = 0; guard < 4; guard++) {
    const R = L1[at];
    if ([R.lan.ip, R.ser.ip].includes(dstIp)) {
      hops.push(`${at}：目的地就是自己的接口 ${dstIp}，收下`);
      return { ok: true, hops };
    }
    const t = l1Table(s, at).rows.filter((x) => x.kind !== "local" && inNet(dstIp, x.net, x.prefix)).sort((a, b) => b.prefix - a.prefix)[0];
    if (!t) {
      hops.push(`${at}：路由表里找不到 ${dstIp} 的网段，也没有默认路由 → 丢包，回 ICMP Destination host unreachable`);
      return { ok: false, hops, fail: "unreach", failBy: at };
    }
    if (t.kind === "lan") {
      const pc = ["PC1", "PC2"].find((p) => L1[p].ip === dstIp);
      if (!pc) {
        hops.push(`${at}：${dstIp} 在直连网段但没有这台主机`);
        return { ok: false, hops, fail: "timeout" };
      }
      hops.push(`${at}：查到 C ${t.net}/24 直连 → 从 G0/0 交给 ${pc}`);
      if (isRequest && s.firewall[pc]) {
        hops.push(`${pc}：Windows 防火墙挡掉了 ICMP echo request`);
        return { ok: false, hops, fail: "timeout" };
      }
      hops.push(`${pc} 收到`);
      return { ok: true, hops };
    }
    hops.push(`${at}：查到「${t.text.trim()}」→ 从 S0/0 发给 ${R.peer}`);
    at = R.peer;
  }
  return { ok: false, hops, fail: "timeout" };
}

const L1_SRC_IP = (s, who, dstIp) => {
  if (who === "PC1" || who === "PC2") return L1[who].ip;
  // A router pings from the interface the packet leaves by: for a remote LAN that is S0/0.
  const R = L1[who];
  return inNet(dstIp, R.lan.net, 24) ? R.lan.ip : R.ser.ip;
};

export const L1_TARGETS = [
  { id: "PC2", ip: "192.168.3.2" },
  { id: "PC1", ip: "192.168.1.2" },
  { id: "R2 G0/0", ip: "192.168.3.1" },
  { id: "R1 G0/0", ip: "192.168.1.1" },
];

export function l1Ping(s, from, dstIp) {
  const srcIp = L1_SRC_IP(s, from, dstIp);
  const req = l1Forward(s, from, srcIp, dstIp, true);
  if (!req.ok) {
    const F = req.failBy && L1[req.failBy];
    const out = req.fail === "unreach" ? `Reply from ${inNet(srcIp, F.lan.net, 24) ? F.lan.ip : F.ser.ip}: Destination host unreachable.` : "Request timed out.";
    return { ok: false, srcIp, req, rep: null, result: out };
  }
  // The reply starts at whoever owns dstIp.
  const owner = ["PC1", "PC2"].find((p) => L1[p].ip === dstIp) ?? ["R1", "R2"].find((r) => [L1[r].lan.ip, L1[r].ser.ip].includes(dstIp));
  const rep = l1Forward(s, owner, dstIp, srcIp, false);
  // TTL: Windows starts at 128, IOS at 255; each router that forwards the reply takes one off.
  const forwarded = rep.hops.filter((h) => h.includes("→ 从")).length;
  const ttl = owner.startsWith("PC") ? 128 - forwarded : 255 - Math.max(0, forwarded - 1); // a router's own first line is it sending, not forwarding
  return { ok: rep.ok, srcIp, req, rep, result: rep.ok ? `Reply from ${dstIp}: bytes=32 time<1ms TTL=${ttl}` : "Request timed out.（请求到了，回包回不来）" };
}

export const L1_PRESETS = [
  { id: "step9", label: "Step 9：还没加路由", s: { ...L1_DEFAULT, routes: { R1: "none", R2: "none" } }, from: "PC1", to: "192.168.3.2" },
  { id: "half", label: "只在 R1 加了静态路由", s: { ...L1_DEFAULT, routes: { R1: "nh", R2: "none" } }, from: "PC1", to: "192.168.3.2" },
  { id: "step10", label: "Step 10：两边都加静态路由", s: { ...L1_DEFAULT }, from: "PC1", to: "192.168.3.2" },
  { id: "fw", label: "Step 11：PC2 防火墙没关", s: { ...L1_DEFAULT, firewall: { PC1: false, PC2: true } }, from: "PC1", to: "192.168.3.2" },
  { id: "step13", label: "Step 13：改成默认路由", s: { ...L1_DEFAULT, routes: { R1: "dnh", R2: "dif" } }, from: "PC1", to: "192.168.3.2" },
  { id: "shut", label: "R2 S0/0 忘了 no shutdown", s: { ...L1_DEFAULT, up: { ...L1_DEFAULT.up, "R2 S0/0": false } }, from: "PC1", to: "192.168.3.2" },
  { id: "router", label: "没路由，但从 R1 ping PC2？", s: { ...L1_DEFAULT, routes: { R1: "nh", R2: "none" } }, from: "R1", to: "192.168.3.2" },
];

// =====================================================================================
// Lab 3 · EIGRP metric on the triangle
// =====================================================================================

// Worksheet p.1: R1 Se2/0 ↔ R2 Se2/0 (172.16.1.0), R1 Se3/0 ↔ R3 Se2/0 (172.16.2.0), R2 Se3/0 ↔ R3 Se3/0 (172.16.3.0).
export const L3_LINKS = [
  { id: "12", a: "R1", b: "R2", net: "172.16.1.0", ifA: "Serial2/0", ifB: "Serial2/0", ipA: "172.16.1.1", ipB: "172.16.1.2" },
  { id: "13", a: "R1", b: "R3", net: "172.16.2.0", ifA: "Serial3/0", ifB: "Serial2/0", ipA: "172.16.2.1", ipB: "172.16.2.2" },
  { id: "23", a: "R2", b: "R3", net: "172.16.3.0", ifA: "Serial3/0", ifB: "Serial3/0", ipA: "172.16.3.1", ipB: "172.16.3.2" },
];
export const L3_LANS = { R1: "192.168.1.0", R2: "192.168.2.0", R3: "192.168.3.0" };
export const L3_ROUTERS = ["R1", "R2", "R3"];
// Packet Tracer defaults: serial 1544 kbit/s, 20000 µs; FastEthernet 100000 kbit/s, 100 µs.
export const SERIAL_DELAY = 20000;
export const FA = { bw: 100000, delay: 100 };

/** Classic EIGRP metric (K1 = K3 = 1): 256 × (10^7 / min bandwidth + total delay / 10). */
export function eigrpMetric(minBw, delayUs) {
  return 256 * (Math.floor(1e7 / minBw) + Math.floor(delayUs / 10));
}

// Best path from router r to network `net` (link nets and LANs), as { metric, minBw, delay, via, hops }.
function pathsFrom(r, net, bw, down, avoid = []) {
  const out = [];
  if (L3_LANS[r] === net) out.push({ minBw: FA.bw, delay: FA.delay, hops: [r], connected: true });
  for (const l of L3_LINKS) {
    if (down[l.id]) continue;
    if (l.net === net && (l.a === r || l.b === r)) out.push({ minBw: bw[l.id], delay: SERIAL_DELAY, hops: [r], connected: true });
  }
  for (const l of L3_LINKS) {
    if (down[l.id] || (l.a !== r && l.b !== r)) continue;
    const nb = l.a === r ? l.b : l.a;
    if (avoid.includes(nb)) continue;
    for (const p of pathsFrom(nb, net, bw, down, [...avoid, r])) {
      if (p.connected && p.hops.length === 1 && (l.net === net)) continue;
      out.push({ minBw: Math.min(bw[l.id], p.minBw), delay: SERIAL_DELAY + p.delay, hops: [r, ...p.hops], connected: false, link: l.id });
    }
  }
  return out.map((p) => ({ ...p, metric: eigrpMetric(p.minBw, p.delay) }));
}

const best = (paths) => paths.reduce((m, p) => (m === null || p.metric < m.metric ? p : m), null);

/**
 * EIGRP view of router r for every network: per neighbor the total distance and that neighbor's RD
 * (its own best metric, not advertised back over the link it uses — split horizon), successor(s), FD, FS.
 */
export function eigrpView(r, bw, down) {
  const nets = [...L3_LINKS.map((l) => ({ net: l.net, label: `${l.net}/24（${l.a}–${l.b}）` })), ...L3_ROUTERS.map((x) => ({ net: L3_LANS[x], label: `${L3_LANS[x]}/24（${x} 的 LAN）` }))];
  return nets.map(({ net, label }) => {
    const own = pathsFrom(r, net, bw, down).filter((p) => p.connected);
    if (own.length) return { net, label, connected: true };
    const cands = [];
    for (const l of L3_LINKS) {
      if (down[l.id] || (l.a !== r && l.b !== r)) continue;
      const nb = l.a === r ? l.b : l.a;
      const nbBest = best(pathsFrom(nb, net, bw, down));
      if (!nbBest) continue;
      if (nbBest.hops[1] === r) continue; // split horizon: nb reaches net through r, so it does not advertise it to r
      const total = eigrpMetric(Math.min(bw[l.id], nbBest.minBw), SERIAL_DELAY + nbBest.delay);
      cands.push({ via: nb, nbIp: l.a === r ? l.ipB : l.ipA, outIf: l.a === r ? l.ifA : l.ifB, total, rd: nbBest.metric, path: [r, ...nbBest.hops].join(" → ") });
    }
    if (!cands.length) return { net, label, unreachable: true, cands };
    const fd = Math.min(...cands.map((c) => c.total));
    const rows = cands
      .sort((a, b) => a.total - b.total)
      .map((c) => ({ ...c, role: c.total === fd ? "successor" : c.rd < fd ? "fs" : "none" }));
    return { net, label, fd, cands: rows };
  });
}

export const L3_PRESETS = [
  { id: "step5", label: "Step 5：默认带宽（都 1544）", bw: { 12: 1544, 13: 1544, 23: 1544 }, down: {} },
  { id: "step6", label: "Step 6–7：64 / 1544 / 1024", bw: { 12: 64, 13: 1544, 23: 1024 }, down: {} },
  { id: "step8", label: "Step 8：再 shutdown R2 S2/0", bw: { 12: 64, 13: 1544, 23: 1024 }, down: { 12: true } },
];

// =====================================================================================
// Lab 5 · inter-VLAN routing
// =====================================================================================

export const L5_FAULTS = {
  legacy: [
    { id: "fa03vlan1", label: "Fa0/3 忘了 switchport access vlan 10（还在 VLAN 1）" },
    { id: "g01shut", label: "R1 G0/1 没有 no shutdown" },
    { id: "pc2gw", label: "PC2 的默认网关写错" },
  ],
  roas: [
    { id: "noTrunk", label: "Fa0/3 没改成 trunk（还是 access VLAN 10）" },
    { id: "keepIp", label: "G0/0 上忘了 no ip address" },
    { id: "dot1q30", label: "G0/0.20 写成 encapsulation dot1q 30" },
    { id: "g00shut", label: "G0/0 物理接口是 shutdown" },
    { id: "pc2gw", label: "PC2 的默认网关写错" },
  ],
};

const M = { PC1: "MAC-PC1", PC2: "MAC-PC2", G0: "MAC-G0/0", G1: "MAC-G0/1" };

export function l5Config(mode, faults) {
  const f = new Set(faults);
  const sw = [
    "S1(config)# vlan 10",
    "S1(config-vlan)# name VLAN10",
    "S1(config)# vlan 20",
    "S1(config-vlan)# name VLAN20",
    "S1(config)# interface fa0/1",
    "S1(config-if)# switchport mode access",
    "S1(config-if)# switchport access vlan 10",
    "S1(config)# interface fa0/2",
    "S1(config-if)# switchport mode access",
    "S1(config-if)# switchport access vlan 20",
  ];
  let r;
  if (mode === "legacy") {
    sw.push("S1(config)# interface fa0/3", "S1(config-if)# switchport mode access", ...(f.has("fa03vlan1") ? ["! （漏了 switchport access vlan 10）"] : ["S1(config-if)# switchport access vlan 10"]));
    sw.push("S1(config)# interface fa0/4", "S1(config-if)# switchport mode access", "S1(config-if)# switchport access vlan 20");
    r = ["R1(config)# interface g0/0", "R1(config-if)# ip address 10.0.10.1 255.255.255.0", "R1(config-if)# no shutdown", "R1(config)# interface g0/1", "R1(config-if)# ip address 10.0.20.1 255.255.255.0", ...(f.has("g01shut") ? ["! （漏了 no shutdown）"] : ["R1(config-if)# no shutdown"])];
  } else {
    sw.push("S1(config)# interface fa0/3", f.has("noTrunk") ? "S1(config-if)# switchport access vlan 10   ! （没改成 trunk）" : "S1(config-if)# switchport mode trunk");
    r = [
      "R1(config)# interface g0/0",
      f.has("keepIp") ? "! （漏了 no ip address：G0/0 还是 10.0.10.1）" : "R1(config-if)# no ip address",
      f.has("g00shut") ? "R1(config-if)# shutdown" : "R1(config-if)# no shutdown",
      "R1(config)# interface g0/0.10",
      "R1(config-subif)# encapsulation dot1q 10",
      "R1(config-subif)# ip address 10.0.10.1 255.255.255.0",
      "R1(config)# interface g0/0.20",
      `R1(config-subif)# encapsulation dot1q ${f.has("dot1q30") ? 30 : 20}`,
      "R1(config-subif)# ip address 10.0.20.1 255.255.255.0",
    ];
  }
  return { sw, r };
}

/** PC1 pings PC2 (10.0.10.2 → 10.0.20.2). Returns the segments of the request and of the reply, and where it breaks. */
export function l5Ping(mode, faults) {
  const f = new Set(faults);
  const seg = (dir, from, to, tag, mac, ip, note = "") => ({ dir, from, to, tag, mac, ip, note });
  const req = [];
  const rep = [];
  const ipReq = "10.0.10.2 → 10.0.20.2";
  const ipRep = "10.0.20.2 → 10.0.10.2";
  const fail = (where, why) => ({ ok: false, req, rep, where, why });

  req.push(seg("去", "PC1", "S1 Fa0/1", "无（access 口）", `${M.PC1} → ${M.G0}`, ipReq, "PC1 先 ARP 网关 10.0.10.1，广播只在 VLAN 10 里泛洪"));
  if (mode === "legacy") {
    if (f.has("fa03vlan1")) return fail("S1", "Fa0/3 在 VLAN 1，PC1 在 VLAN 10：ARP 广播到不了 R1 G0/0，网关不通 → Request timed out");
    req.push(seg("去", "S1 Fa0/3", "R1 G0/0", "无（access VLAN 10）", `${M.PC1} → ${M.G0}`, ipReq, "交换机在 VLAN 10 的 MAC 表里查到 G0/0 在 Fa0/3"));
    if (f.has("g01shut")) return fail("R1", "G0/1 是 administratively down：路由表里没有 10.0.20.0/24 → 回 Destination host unreachable");
    req.push(seg("路由", "R1", "", "", "", ipReq, "查路由表：10.0.20.0/24 直连 G0/1"));
    req.push(seg("去", "R1 G0/1", "S1 Fa0/4", "无（access VLAN 20）", `${M.G1} → ${M.PC2}`, ipReq, "换了一次 MAC：源变成 G0/1 自己的 MAC"));
  } else {
    if (f.has("keepIp")) return fail("R1", "建 G0/0.10 时 IOS 报错「% 10.0.10.0 overlaps with GigabitEthernet0/0」，子接口没有地址：先在 G0/0 上 no ip address（worksheet Step 6）");
    if (f.has("g00shut")) return fail("R1", "物理接口 G0/0 down，它下面的子接口 G0/0.10、G0/0.20 也全部 down");
    if (f.has("noTrunk")) return fail("S1 → R1", "Fa0/3 是 access 口，帧不带标签进 R1；子接口只收 dot1Q 10 / 20 的帧，没标签的帧没人要 → 丢弃");
    req.push(seg("去", "S1 Fa0/3（trunk）", "R1 G0/0.10", "802.1Q VLAN 10", `${M.PC1} → ${M.G0}`, ipReq, "交换机在 trunk 上加 4 字节的标签，重算 FCS"));
    req.push(seg("路由", "R1", "", "", "", ipReq, "看标签 10 → 交给 G0/0.10；查路由表：10.0.20.0/24 直连 G0/0.20"));
    if (f.has("dot1q30")) {
      req.push(seg("去", "R1 G0/0.20", "S1 Fa0/3（trunk）", "802.1Q VLAN 30 ✗", `${M.G0} → ${M.PC2}`, ipReq, ""));
      return fail("S1", "子接口把帧打上了 VLAN 30，交换机没有 VLAN 30（PC2 在 VLAN 20）→ 丢弃。ARP 请求也一样，R1 根本学不到 PC2 的 MAC");
    }
    req.push(seg("去", "R1 G0/0.20", "S1 Fa0/3（trunk）", "802.1Q VLAN 20", `${M.G0} → ${M.PC2}`, ipReq, "同一根线回到交换机；源 MAC 还是 G0/0 的 MAC（子接口共用物理接口的 MAC）"));
  }
  req.push(seg("去", "S1 Fa0/2", "PC2", "无（交换机去掉标签）", `${mode === "legacy" ? M.G1 : M.G0} → ${M.PC2}`, ipReq, "到达"));
  if (f.has("pc2gw")) return fail("PC2", "请求到了，但 PC2 的网关不是 10.0.20.1，回包发不回 R1 → PC1 看到 Request timed out");
  const gwMac = mode === "legacy" ? M.G1 : M.G0;
  rep.push(seg("回", "PC2", mode === "legacy" ? "R1 G0/1" : "R1 G0/0.20", mode === "legacy" ? "无" : "802.1Q VLAN 20（在 trunk 上）", `${M.PC2} → ${gwMac}`, ipRep, ""));
  rep.push(seg("回", mode === "legacy" ? "R1 G0/0" : "R1 G0/0.10", "PC1", mode === "legacy" ? "无" : "802.1Q VLAN 10（在 trunk 上）", `${M.G0} → ${M.PC1}`, ipRep, ""));
  return { ok: true, req, rep, why: "Reply from 10.0.20.2：两个 VLAN 之间靠 R1 路由" };
}

export const L5_PRESETS = [
  { id: "legacy", label: "Step 3：Legacy（G0/0 + G0/1 两根线）", mode: "legacy", faults: [] },
  { id: "roas", label: "Step 5–6：Router-on-a-stick", mode: "roas", faults: [] },
  { id: "noTrunk", label: "忘了配 trunk", mode: "roas", faults: ["noTrunk"] },
  { id: "dot1q30", label: "dot1q 编号写错", mode: "roas", faults: ["dot1q30"] },
];

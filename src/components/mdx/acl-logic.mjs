// Cisco IP ACLs (ISOM 5190 week 4): wildcard masks, parsing real `access-list` commands,
// first-match evaluation with the implicit deny, and a packet's walk through one or more
// routers (board p.2: de-encapsulate → inbound ACL → routing table → outbound ACL).
// Pure functions shared by acl-lab.tsx / wildcard-lab.tsx and the README export in scripts/lib/mdx-core.mjs.

// ---------- addresses and wildcard masks ----------

export function ipToInt(s) {
  const p = String(s).trim().split(".");
  if (p.length !== 4) return null;
  let n = 0;
  for (const x of p) {
    if (!/^\d{1,3}$/.test(x) || Number(x) > 255) return null;
    n = n * 256 + Number(x);
  }
  return n;
}
export const intToIp = (n) => [24, 16, 8, 0].map((s) => Math.floor(n / 2 ** s) % 256).join(".");
export const octetBin = (n) => Number(n).toString(2).padStart(8, "0");
export const ipBin = (n) => intToIp(n).split(".").map(octetBin).join(" ");
const ALL = 2 ** 32 - 1;
// Bitwise helpers that stay unsigned (JS bit ops are signed 32-bit).
const and = (a, b) => (a & b) >>> 0;
const or = (a, b) => (a | b) >>> 0;
const not = (a) => ~a >>> 0;

export const prefixToMask = (p) => (p === 0 ? 0 : (ALL - (2 ** (32 - p) - 1)) >>> 0);
export const maskToWildcard = (mask) => ALL - mask;
export function maskToPrefix(mask) {
  for (let p = 0; p <= 32; p++) if (prefixToMask(p) === mask) return p;
  return null;
}

/** Does `ip` match `addr` + wildcard `wc`? (0 bit = must match, 1 bit = ignore) */
export const wcMatch = (addr, wc, ip) => and(ip, not(wc)) === and(addr, not(wc));

/** Bit-by-bit view (Slides 22–23): which bits are checked, and the first one that differs. */
export function wcCompare(addr, wc, ip) {
  const bits = [];
  let firstDiff = null;
  for (let i = 31; i >= 0; i--) {
    const w = Math.floor(wc / 2 ** i) % 2;
    const a = Math.floor(addr / 2 ** i) % 2;
    const b = Math.floor(ip / 2 ** i) % 2;
    const diff = w === 0 && a !== b;
    if (diff && firstDiff === null) firstDiff = 31 - i;
    bits.push({ w, a, b, check: w === 0, diff });
  }
  return { bits, match: firstDiff === null, firstDiff };
}

/** What an address/wildcard pair covers: count, whether it is one contiguous block, first / last. */
export function wcSummary(addr, wc) {
  let ones = 0;
  for (let i = 0; i < 32; i++) if (Math.floor(wc / 2 ** i) % 2) ones++;
  const contiguous = wc + 1 === 2 ** ones;
  const base = and(addr, not(wc));
  return { ones, count: 2 ** ones, contiguous, base, first: base, last: or(base, wc), normalized: base !== addr };
}

/** Smallest aligned block that holds first..last (board p.5 / Slide 24): address + wildcard, and whether it is exact. */
export function rangeToWildcard(first, last) {
  const lo = Math.min(first, last);
  const hi = Math.max(first, last);
  let ones = 0;
  while (ones < 32 && Math.floor(lo / 2 ** ones) !== Math.floor(hi / 2 ** ones)) ones++;
  const wc = 2 ** ones - 1;
  const base = and(lo, not(wc));
  return { addr: base, wc, exact: base === lo && or(base, wc) === hi, last: or(base, wc) };
}

// ---------- parsing access-list commands ----------

export const PORT_NAMES = { "ftp-data": 20, ftp: 21, ssh: 22, telnet: 23, smtp: 25, domain: 53, tftp: 69, www: 80, http: 80, pop3: 110, snmp: 161, rip: 520, https: 443 };
const portNo = (t) => (t in PORT_NAMES ? PORT_NAMES[t] : /^\d+$/.test(t) ? Number(t) : null);

/** ACL number → type (Slides 15, 18, 36). */
export function aclType(n) {
  if ((n >= 1 && n <= 99) || (n >= 1300 && n <= 1999)) return "standard";
  if ((n >= 100 && n <= 199) || (n >= 2000 && n <= 2699)) return "extended";
  if (n >= 600 && n <= 699) return "appletalk";
  if (n >= 800 && n <= 899) return "ipx";
  if (n >= 900 && n <= 999) return "extended-ipx";
  if (n >= 1000 && n <= 1099) return "ipx-sap";
  return null;
}
export const ACL_TYPE_LABEL = { standard: "Standard IP", extended: "Extended IP", appletalk: "AppleTalk", ipx: "IPX", "extended-ipx": "Extended IPX", "ipx-sap": "IPX SAP" };

// Address spec: any | host A | A [W]; for standard ACLs the wildcard may be omitted (→ 0.0.0.0, Slide 37).
function takeAddr(tok, i, optionalWc) {
  const t = tok[i];
  if (t === "any") return { spec: { addr: 0, wc: ALL, text: "any" }, next: i + 1 };
  if (t === "host") {
    const a = ipToInt(tok[i + 1]);
    if (a === null) return { error: `host 后面要跟一个 IP 地址` };
    return { spec: { addr: a, wc: 0, text: `host ${tok[i + 1]}` }, next: i + 2 };
  }
  const a = ipToInt(t);
  if (a === null) return { error: `「${t ?? "（空）"}」不是 IP 地址，也不是 any / host` };
  const w = ipToInt(tok[i + 1]);
  if (w !== null) return { spec: { addr: a, wc: w, text: `${t} ${tok[i + 1]}` }, next: i + 2 };
  if (!optionalWc) return { error: `Extended ACL 的地址后面要写通配符（或者用 host / any）` };
  return { spec: { addr: a, wc: 0, text: t }, next: i + 1, defaulted: true };
}

function takePort(tok, i) {
  const op = tok[i];
  if (!["eq", "neq", "gt", "lt", "range"].includes(op)) return { next: i };
  const a = portNo(tok[i + 1]);
  if (a === null) return { error: `${op} 后面要跟端口号或关键字（www、telnet、ftp…）` };
  if (op === "range") {
    const b = portNo(tok[i + 2]);
    if (b === null) return { error: `range 要两个端口号` };
    return { port: { op, a, b, text: `range ${tok[i + 1]} ${tok[i + 2]}` }, next: i + 3 };
  }
  return { port: { op, a, text: `${op} ${tok[i + 1]}` }, next: i + 2 };
}

/** Parse one `access-list …` line (the leading "access-list" and "Router(config)#" are optional). */
export function parseAclLine(raw) {
  const line = raw.replace(/^\s*\S*\(config\)#\s*/i, "").trim();
  if (!line) return null;
  const tok = line.toLowerCase().split(/\s+/);
  let i = tok[0] === "access-list" ? 1 : 0;
  const num = Number(tok[i]);
  if (!Number.isInteger(num)) return { raw, error: "缺 ACL 编号" };
  const type = aclType(num);
  i++;
  if (tok[i] === "remark") return { raw, num, type, remark: line.replace(/^.*?\bremark\s*/i, "") };
  const action = tok[i];
  if (action !== "permit" && action !== "deny") return { raw, num, type, error: "动作只能是 permit 或 deny" };
  i++;
  if (type === "standard") {
    const s = takeAddr(tok, i, true);
    if (s.error) return { raw, num, type, action, error: s.error };
    const rest = tok.slice(s.next).filter((t) => t !== "log");
    if (rest.length) return { raw, num, type, action, error: `Standard ACL 只能看源地址，多出来「${rest.join(" ")}」` };
    return { raw, num, type, action, proto: "ip", src: s.spec, dst: null, wcDefaulted: !!s.defaulted, log: tok.includes("log") };
  }
  if (type === "extended") {
    const proto = tok[i];
    if (!["ip", "tcp", "udp", "icmp"].includes(proto)) return { raw, num, type, action, error: "Extended ACL 要先写协议：ip / tcp / udp / icmp" };
    i++;
    const s = takeAddr(tok, i, false);
    if (s.error) return { raw, num, type, action, error: "源地址：" + s.error };
    const sp = takePort(tok, s.next);
    if (sp.error) return { raw, num, type, action, error: sp.error };
    const d = takeAddr(tok, sp.next, false);
    if (d.error) return { raw, num, type, action, error: "目的地址：" + d.error };
    const dp = takePort(tok, d.next);
    if (dp.error) return { raw, num, type, action, error: dp.error };
    if ((sp.port || dp.port) && proto !== "tcp" && proto !== "udp") return { raw, num, type, action, error: "只有 tcp / udp 有端口号（Slide 47）" };
    const rest = tok.slice(dp.next).filter((t) => t !== "log");
    if (rest.length) return { raw, num, type, action, error: `看不懂「${rest.join(" ")}」` };
    return { raw, num, type, action, proto, src: s.spec, sport: sp.port ?? null, dst: d.spec, dport: dp.port ?? null, log: tok.includes("log") };
  }
  return { raw, num, type, error: type ? `${ACL_TYPE_LABEL[type]} ACL，不是 IP ACL` : `${num} 不在任何 IP ACL 的编号范围` };
}

export function parseAcl(text) {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("!") && !/^\(/.test(l))
    .map(parseAclLine)
    .filter(Boolean);
}

// ---------- evaluation ----------

const portOk = (p, n) => {
  if (!p) return true;
  if (n === null || n === undefined) return false;
  if (p.op === "eq") return n === p.a;
  if (p.op === "neq") return n !== p.a;
  if (p.op === "gt") return n > p.a;
  if (p.op === "lt") return n < p.a;
  return n >= p.a && n <= p.b;
};
const addrText = (spec, ip) => (spec.text === "any" ? "any ✓" : `${intToIp(ip)} vs ${spec.text}`);

/** Check one parsed line against a packet {src, dst, proto, sport, dport} (addresses as ints). */
export function checkLine(rule, pkt) {
  const checks = [];
  if (rule.proto !== "ip") checks.push({ what: "协议", ok: pkt.proto === rule.proto, detail: `${pkt.proto.toUpperCase()} vs ${rule.proto.toUpperCase()}` });
  checks.push({ what: "源 IP", ok: wcMatch(rule.src.addr, rule.src.wc, pkt.src), detail: addrText(rule.src, pkt.src) });
  if (rule.sport) checks.push({ what: "源端口", ok: portOk(rule.sport, pkt.sport), detail: `${pkt.sport ?? "—"} ${rule.sport.text}` });
  if (rule.dst) checks.push({ what: "目的 IP", ok: wcMatch(rule.dst.addr, rule.dst.wc, pkt.dst), detail: addrText(rule.dst, pkt.dst) });
  if (rule.dport) checks.push({ what: "目的端口", ok: portOk(rule.dport, pkt.dport), detail: `${pkt.dport ?? "—"} ${rule.dport.text}` });
  // Only the first failing check matters for the explanation; all must be true to match (Slide 41).
  return { checks, match: checks.every((c) => c.ok) };
}

/** First match wins; no match → implicit deny (Slides 16–17, 29, 34). */
export function evaluateAcl(rules, pkt) {
  const lines = rules.filter((r) => !r.error && !r.remark);
  const trace = [];
  for (let i = 0; i < lines.length; i++) {
    const c = checkLine(lines[i], pkt);
    trace.push({ rule: lines[i], ...c });
    if (c.match) return { action: lines[i].action, matched: i, trace, implicit: false };
  }
  return { action: "deny", matched: null, trace, implicit: true };
}

// ---------- packets through routers ----------

const inNet = (iface, ip) => iface.net && wcMatch(ipToInt(iface.net), maskToWildcard(prefixToMask(iface.prefix)), ip);

// Routing table of one router: its connected networks, plus a default toward the iface with `peer`/`cloud`.
export function routingTable(router) {
  const rows = router.ifaces.filter((f) => f.net).map((f) => ({ net: `${f.net}/${f.prefix}`, iface: f.name, how: "connected" }));
  for (const f of router.ifaces) for (const r of f.remote ?? []) rows.push({ net: r, iface: f.name, how: `经 ${f.peer ?? "外部"}` });
  const def = defaultIf(router);
  if (def) rows.push({ net: "其他（默认）", iface: def.name, how: def.peer ? `经 ${def.peer}` : "去外部网络" });
  return rows;
}
// `remote: ["a.b.c.d/n"]` on an interface = networks behind the router on that side (a learned route);
// `default: true` picks which peer / cloud interface carries the default route (otherwise the first one).
const inCidr = (cidr, ip) => {
  const [n, p] = cidr.split("/");
  return wcMatch(ipToInt(n), maskToWildcard(prefixToMask(Number(p))), ip);
};
const defaultIf = (router) => router.ifaces.find((f) => f.default) ?? router.ifaces.find((f) => f.peer || f.cloud);
const lookup = (router, ip) =>
  router.ifaces.find((f) => inNet(f, ip)) ?? router.ifaces.find((f) => (f.remote ?? []).some((c) => inCidr(c, ip))) ?? defaultIf(router);
const ingressOf = (topo, ip) => {
  for (const r of topo.routers) {
    const f = r.ifaces.find((x) => inNet(x, ip));
    if (f) return { router: r, iface: f };
  }
  const r = topo.routers.find((x) => x.ifaces.some((f) => f.cloud));
  return r ? { router: r, iface: r.ifaces.find((f) => f.cloud) } : null;
};

/**
 * Walk a packet through the topology. `apply` = [{ router, iface, dir: "in"|"out" }] for the ACL `rules`.
 * Returns hops; each hop lists the board p.2 steps and the ACL result where one is applied.
 */
export function walkPacket(topo, rules, apply, pkt) {
  const start = ingressOf(topo, pkt.src);
  if (!start) return { verdict: "drop", hops: [], why: "源地址不在任何网段" };
  const hops = [];
  let cur = start.router;
  let inIf = start.iface;
  for (let guard = 0; guard < 6; guard++) {
    const hop = { router: cur.name, inIf: inIf.name, steps: [] };
    hops.push(hop);
    hop.steps.push({ step: 1, label: "De-encapsulation", text: `从 ${inIf.name} 收到帧，拆掉二层头，看 IP 头` });
    const inApp = apply.find((a) => a.router === cur.name && a.iface === inIf.name && a.dir === "in");
    if (inApp) {
      const r = evaluateAcl(rules, pkt);
      hop.steps.push({ step: 2, label: `Inbound ACL（${inIf.name} in）`, acl: r });
      if (r.action === "deny") return { verdict: "deny", where: `${cur.name} ${inIf.name} in`, hops, acl: r };
    } else hop.steps.push({ step: 2, label: "Inbound ACL", text: `${inIf.name} 没有入站 ACL → 放行` });
    const out = lookup(cur, pkt.dst);
    hop.outIf = out.name;
    const how = inNet(out, pkt.dst) ? `${out.net}/${out.prefix} 直连` : (out.remote ?? []).some((c) => inCidr(c, pkt.dst)) ? `${out.remote.find((c) => inCidr(c, pkt.dst))}，经 ${out.peer ?? "外部"}` : out.peer ? `默认路由，经 ${out.peer}` : "外部网络";
    hop.steps.push({ step: 3, label: "查路由表", text: `${intToIp(pkt.dst)} → ${how}，从 ${out.name} 出去` });
    if (out === inIf) return { verdict: "drop", hops, why: "出口和入口是同一个接口，这个包不需要经过路由器" };
    const outApp = apply.find((a) => a.router === cur.name && a.iface === out.name && a.dir === "out");
    if (outApp) {
      const r = evaluateAcl(rules, pkt);
      hop.steps.push({ step: 4, label: `Outbound ACL（${out.name} out）`, acl: r });
      if (r.action === "deny") return { verdict: "deny", where: `${cur.name} ${out.name} out`, hops, acl: r };
    } else hop.steps.push({ step: 4, label: "Outbound ACL", text: `${out.name} 没有出站 ACL → 放行` });
    if (!out.peer || (out.net && inNet(out, pkt.dst))) return { verdict: "permit", hops, checked: hops.some((h) => h.steps.some((s) => s.acl)) };
    const next = topo.routers.find((r) => r.name === out.peer);
    cur = next;
    inIf = next.ifaces.find((f) => f.peer === hop.router);
  }
  return { verdict: "drop", hops, why: "环路" };
}

export function makePacket(p) {
  return { src: ipToInt(p.src), dst: ipToInt(p.dst), proto: p.proto ?? "ip", sport: p.sport ?? null, dport: p.dport ?? null };
}
export const packetText = (p) => `${p.src} → ${p.dst}${p.proto && p.proto !== "ip" ? ` ${p.proto.toUpperCase()}` : ""}${p.dport ? ` eq ${p.dport}` : ""}`;

// ---------- presets ----------

const SLIDE_TOPO = {
  label: "Slides 38–53 的路由器",
  routers: [
    {
      name: "R",
      ifaces: [
        { name: "E0", net: "172.16.3.0", prefix: 24 },
        { name: "E1", net: "172.16.4.0", prefix: 24 },
        { name: "S0", cloud: true, label: "Non-172.16.0.0" },
      ],
    },
  ],
};

// Board p.1: Percy (PC1) and Student (PC2) on router A; exam and email servers on router B.
// IP-1 … IP-4 are not given on the board; the addresses below are mine.
const BOARD_TOPO = {
  label: "板书 p.1（IP-1 到 IP-4 是我设的地址）",
  routers: [
    {
      name: "A",
      ifaces: [
        { name: "E0", net: "10.1.1.0", prefix: 24 },
        { name: "E1", net: "10.1.2.0", prefix: 24 },
        { name: "S0", peer: "B" },
      ],
    },
    {
      name: "B",
      ifaces: [
        { name: "E0", net: "10.1.3.0", prefix: 24 },
        { name: "E1", net: "10.1.4.0", prefix: 24 },
        { name: "S0", peer: "A" },
      ],
    },
  ],
};
const BOARD_HOSTS = { "10.1.1.10": "Percy PC1（IP-1）", "10.1.2.20": "Student PC2（IP-2）", "10.1.3.30": "Exam Server（IP-3）", "10.1.4.40": "Email Server（IP-4）" };
const BOARD_PACKETS = [
  { src: "10.1.2.20", dst: "10.1.3.30", label: "Student → Exam Server" },
  { src: "10.1.2.20", dst: "10.1.4.40", label: "Student → Email Server" },
  { src: "10.1.1.10", dst: "10.1.3.30", label: "Percy → Exam Server" },
  { src: "10.1.1.10", dst: "10.1.4.40", label: "Percy → Email Server" },
];

const BOARD6_PACKETS = [
  { src: "200.3.4.6", dst: "172.16.4.6", proto: "tcp", sport: 1050, dport: 21, label: "① 200.3.4.6 → 172.16.4.6 eq 21" },
  { src: "172.16.4.1", dst: "172.16.3.6", proto: "tcp", sport: 1051, dport: 22, label: "② 172.16.4.1 → 172.16.3.6 eq 22" },
  { src: "172.16.4.1", dst: "172.16.3.6", proto: "tcp", sport: 1052, dport: 21, label: "③ 172.16.4.1 → 172.16.3.6 eq 21" },
  { src: "200.3.4.6", dst: "172.16.3.6", proto: "tcp", sport: 1053, dport: 21, label: "④ 200.3.4.6 → 172.16.3.6 eq 21" },
  { src: "172.16.4.1", dst: "172.16.3.6", proto: "tcp", sport: 1054, dport: 23, label: "⑤ 172.16.4.1 → 172.16.3.6 eq 23" },
];
const BOARD3_PACKETS = [
  { src: "192.168.1.10", dst: "192.168.5.20", label: "① 192.168.1.10" },
  { src: "192.168.1.15", dst: "192.168.5.20", label: "② 192.168.1.15" },
  { src: "192.168.2.3", dst: "192.168.5.20", label: "③ 192.168.2.3" },
];
const SLIDE38_PACKETS = [
  { src: "172.16.4.13", dst: "172.16.3.20", label: "172.16.4.13（服务器）→ 172.16.3.0" },
  { src: "172.16.3.20", dst: "172.16.4.13", label: "172.16.3.20 → 服务器 172.16.4.13" },
  { src: "8.8.8.8", dst: "172.16.3.20", label: "外部 8.8.8.8 → 172.16.3.0" },
  { src: "8.8.8.8", dst: "172.16.4.13", label: "外部 8.8.8.8 → 服务器" },
];

// Lab 4 worksheet: PC1 — R1 G0/0 … S0/0/0 ═ S0/0/0 R2 G0/0 — PC2. R2's serial carries the link network so a
// ping that R1 sources from 10.0.0.1 enters the walk at R2 S0/0/0.
const LAB4_TOPO = {
  label: "Lab 4 worksheet",
  routers: [
    { name: "R1", ifaces: [{ name: "G0/0", net: "192.168.1.0", prefix: 24 }, { name: "S0/0/0", peer: "R2" }] },
    { name: "R2", ifaces: [{ name: "G0/0", net: "192.168.2.0", prefix: 24 }, { name: "S0/0/0", net: "10.0.0.0", prefix: 30, peer: "R1" }] },
  ],
};
const LAB4_HOSTS = { "192.168.1.2": "PC1", "192.168.1.3": "PC1 改成 .3", "192.168.1.77": "PC1 改成 .77", "192.168.2.2": "PC2", "10.0.0.1": "R1（S0/0/0）" };
const LAB4_PACKETS = [
  { src: "192.168.1.2", dst: "192.168.2.2", proto: "icmp", label: "PC1 ping PC2" },
  { src: "192.168.1.2", dst: "192.168.2.2", proto: "tcp", sport: 49152, dport: 80, label: "PC1 → PC2 网页（tcp 80）" },
  { src: "192.168.1.3", dst: "192.168.2.2", proto: "icmp", label: "PC1 改成 192.168.1.3 再 ping" },
  { src: "192.168.1.77", dst: "192.168.2.2", proto: "icmp", label: "PC1 改成 192.168.1.77 再 ping" },
  { src: "10.0.0.1", dst: "192.168.2.2", proto: "icmp", label: "R1 ping PC2（源 10.0.0.1）" },
];

// ---------- Final Review exhibits (5190 review q.pptx) ----------
// Addresses of hosts are not given in the exhibits; .10 / .20 / .25 / .63 hosts below are mine except where the question names them.
const Q12_TOPO = {
  label: "Final Review Q12（Router A — Router B）",
  routers: [
    { name: "A", ifaces: [{ name: "fa0/0", net: "192.5.5.0", prefix: 24 }, { name: "s0/0", peer: "B" }] },
    { name: "B", ifaces: [{ name: "fa0/0", net: "210.93.105.0", prefix: 24 }, { name: "s0/1", peer: "A" }] },
  ],
};
const Q12_HOSTS = { "192.5.5.25": "题目要挡的主机 192.5.5.25", "192.5.5.26": "同网段另一台 192.5.5.26", "210.93.105.10": "210.93.105.0 网段的主机" };
const Q12_PACKETS = [
  { src: "192.5.5.25", dst: "210.93.105.10", label: "① 192.5.5.25 → 210.93.105.10（要挡）" },
  { src: "192.5.5.26", dst: "210.93.105.10", label: "② 192.5.5.26 → 210.93.105.10（要放）" },
  { src: "210.93.105.10", dst: "192.5.5.25", label: "③ 210.93.105.10 → 192.5.5.25（反方向）" },
];
const Q19_TOPO = {
  label: "Final Review Q18–19（Router1 — Router2）",
  routers: [
    { name: "Router1", ifaces: [{ name: "E0", net: "192.168.1.0", prefix: 24 }, { name: "S0", peer: "Router2" }] },
    { name: "Router2", ifaces: [{ name: "E0", net: "192.168.2.0", prefix: 24 }, { name: "S1", peer: "Router1" }] },
  ],
};
const Q19_PACKETS = [
  { src: "192.168.1.10", dst: "192.168.2.20", label: "① 192.168.1.10 → 192.168.2.20（要挡）" },
  { src: "192.168.2.20", dst: "192.168.1.10", label: "② 192.168.2.20 → 192.168.1.10（反方向）" },
];
const Q22_TOPO = {
  label: "Final Review Q22（Sales — Payroll，Sales 另一边是 ISP）",
  routers: [
    {
      name: "Sales",
      ifaces: [
        { name: "fa0/1", net: "192.0.2.0", prefix: 24 },
        { name: "fa0/0", peer: "Payroll", remote: ["172.29.7.0/24"] },
        { name: "s0/0", cloud: true, default: true, label: "ISP" },
      ],
    },
    { name: "Payroll", ifaces: [{ name: "fa0/0", peer: "Sales" }, { name: "fa0/1", net: "172.29.7.0", prefix: 24 }] },
  ],
};
const Q22_HOSTS = { "192.0.2.63": "Sales 的 192.0.2.63（要挡）", "192.0.2.64": "Sales 的另一台 192.0.2.64", "172.29.7.10": "Payroll LAN 的主机", "8.8.8.8": "Internet 上的主机" };
const Q22_PACKETS = [
  { src: "192.0.2.63", dst: "172.29.7.10", label: "① .63 → Payroll LAN（要挡）" },
  { src: "192.0.2.64", dst: "172.29.7.10", label: "② .64 → Payroll LAN（要放）" },
  { src: "192.0.2.63", dst: "8.8.8.8", label: "③ .63 → Internet（要放）" },
  { src: "8.8.8.8", dst: "172.29.7.10", label: "④ Internet → Payroll LAN（要放）" },
];
const Q24_TOPO = {
  label: "Final Review Q24（Limerick — Shannon — Internet）",
  routers: [
    {
      name: "Limerick",
      ifaces: [
        { name: "Fa0/1", net: "172.20.123.0", prefix: 24 },
        { name: "Fa0/0", net: "172.19.123.0", prefix: 24 },
        { name: "S0/0", peer: "Shannon" },
      ],
    },
    {
      name: "Shannon",
      ifaces: [
        { name: "S0/0", peer: "Limerick", remote: ["172.19.123.0/24", "172.20.123.0/24"] },
        { name: "S0/1", cloud: true, default: true, label: "Internet" },
        { name: "Fa0/0", net: "192.0.2.0", prefix: 24 },
      ],
    },
  ],
};
const Q24_HOSTS = { "172.19.123.5": "Limerick LAN 主机", "172.20.123.5": "172.20.123.0 网段主机", "192.0.2.10": "Shannon LAN 主机", "8.8.8.8": "Internet 主机" };
const Q24_PACKETS = [
  { src: "172.19.123.5", dst: "192.0.2.10", label: "① Limerick LAN → Shannon LAN（要挡）" },
  { src: "172.19.123.5", dst: "8.8.8.8", label: "② Limerick LAN → Internet（要放）" },
  { src: "172.20.123.5", dst: "192.0.2.10", label: "③ 172.20.123.0 → Shannon LAN（要放）" },
  { src: "8.8.8.8", dst: "192.0.2.10", label: "④ Internet → Shannon LAN（要放）" },
];

// The two example ACLs from the final-review page (deny 192.168.1.10; deny its Telnet to 10.0.0.5). Addresses of the second server are mine.
const SNIP_TOPO = {
  label: "复习页例子：R1（192.168.1.0）— R2（10.0.0.0、172.16.1.0）",
  routers: [
    { name: "R1", ifaces: [{ name: "G0/0", net: "192.168.1.0", prefix: 24 }, { name: "S0/0", peer: "R2" }] },
    { name: "R2", ifaces: [{ name: "S0/0", peer: "R1" }, { name: "G0/0", net: "10.0.0.0", prefix: 24 }, { name: "G0/1", net: "172.16.1.0", prefix: 24 }] },
  ],
};
const SNIP_HOSTS = { "192.168.1.10": "PC 192.168.1.10（被限制的人）", "192.168.1.20": "PC 192.168.1.20", "10.0.0.5": "服务器 10.0.0.5", "172.16.1.9": "另一台服务器 172.16.1.9" };
const SNIP_PACKETS = [
  { src: "192.168.1.10", dst: "10.0.0.5", proto: "tcp", sport: 50000, dport: 23, label: "① .10 → 10.0.0.5 Telnet（tcp 23）" },
  { src: "192.168.1.10", dst: "10.0.0.5", proto: "tcp", sport: 50001, dport: 80, label: "② .10 → 10.0.0.5 网页（tcp 80）" },
  { src: "192.168.1.10", dst: "172.16.1.9", proto: "tcp", sport: 50002, dport: 23, label: "③ .10 → 172.16.1.9 Telnet" },
  { src: "192.168.1.20", dst: "10.0.0.5", proto: "tcp", sport: 50003, dport: 23, label: "④ .20 → 10.0.0.5 Telnet" },
];

export const ACL_PRESETS = [
  {
    id: "snipstd",
    label: "例子 · Standard ACL 10，放 R2 G0/0 out（离目的地近）",
    note: "目标：192.168.1.10 不能访问 10.0.0.0 网段。standard 只看源，所以放在离目的地最近的 R2 G0/0 out：.10 去 10.0.0.5 的所有服务都被挡，去 172.16.1.9 不受影响。",
    acl: "access-list 10 deny host 192.168.1.10\naccess-list 10 permit any",
    topo: SNIP_TOPO,
    hosts: SNIP_HOSTS,
    apply: [{ router: "R2", iface: "G0/0", dir: "out" }],
    packets: SNIP_PACKETS,
  },
  {
    id: "snipstdbad",
    label: "例子 · 同一个 Standard ACL 放错：R1 G0/0 in（离源近）",
    note: "standard 放在离源近的地方：.10 去哪里都不行了（③ 去 172.16.1.9 也被挡），这就是「standard 要放离目的地近」的原因。",
    acl: "access-list 10 deny host 192.168.1.10\naccess-list 10 permit any",
    topo: SNIP_TOPO,
    hosts: SNIP_HOSTS,
    apply: [{ router: "R1", iface: "G0/0", dir: "in" }],
    packets: SNIP_PACKETS,
  },
  {
    id: "snipext",
    label: "例子 · Extended ACL 110，放 R1 G0/0 in（离源近）",
    note: "只挡 .10 → 10.0.0.5 的 Telnet（tcp 23）。条件够细，放在离源最近的 R1 G0/0 in，被拒的包一进 R1 就丢，不占串口带宽；其他流量都不受影响。",
    acl: "access-list 110 deny tcp host 192.168.1.10 host 10.0.0.5 eq 23\naccess-list 110 permit ip any any",
    topo: SNIP_TOPO,
    hosts: SNIP_HOSTS,
    apply: [{ router: "R1", iface: "G0/0", dir: "in" }],
    packets: SNIP_PACKETS,
  },
  {
    id: "q12c",
    label: "Q12 选项 C：deny 192.5.5.25 0.0.0.0 + permit any",
    note: "Standard ACL 只看源 → 放在离目的地 210.93.105.0 最近的 B fa0/0 out。0.0.0.0 = 只匹配这一个地址。",
    acl: "access-list 22 deny 192.5.5.25 0.0.0.0\naccess-list 22 permit any",
    topo: Q12_TOPO,
    hosts: Q12_HOSTS,
    apply: [{ router: "B", iface: "fa0/0", dir: "out" }],
    packets: Q12_PACKETS,
  },
  {
    id: "q12d",
    label: "Q12 选项 D：deny host 192.5.5.25 + permit any",
    note: "host 192.5.5.25 和 192.5.5.25 0.0.0.0 完全等价，结果和选项 C 一样。",
    acl: "access-list 22 deny host 192.5.5.25\naccess-list 22 permit any",
    topo: Q12_TOPO,
    hosts: Q12_HOSTS,
    apply: [{ router: "B", iface: "fa0/0", dir: "out" }],
    packets: Q12_PACKETS,
  },
  {
    id: "q12a",
    label: "Q12 选项 A：只有 deny，没有 permit",
    note: "少了 permit any → 所有人都撞上最后的 implicit deny，连 .26 也过不去。",
    acl: "access-list 22 deny 192.5.5.25 0.0.0.0",
    topo: Q12_TOPO,
    hosts: Q12_HOSTS,
    apply: [{ router: "B", iface: "fa0/0", dir: "out" }],
    packets: Q12_PACKETS,
  },
  {
    id: "q12e",
    label: "Q12 选项 E：deny 192.5.5.0 0.0.0.255",
    note: "通配符 0.0.0.255 = 整个 192.5.5.0 网段都被挡，误伤 .26。",
    acl: "access-list 22 deny 192.5.5.0 0.0.0.255\naccess-list 22 permit any",
    topo: Q12_TOPO,
    hosts: Q12_HOSTS,
    apply: [{ router: "B", iface: "fa0/0", dir: "out" }],
    packets: Q12_PACKETS,
  },
  {
    id: "q19d",
    label: "Q19 选项 D：Router2 E0 out ✅",
    note: "过滤「去 192.168.2.0 的流量」= 在 Router2 往 192.168.2.0 发出去的那个口（E0）的 out 方向。",
    acl: "access-list 10 deny 192.168.1.0 0.0.0.255\naccess-list 10 permit any",
    topo: Q19_TOPO,
    apply: [{ router: "Router2", iface: "E0", dir: "out" }],
    packets: Q19_PACKETS,
  },
  {
    id: "q19c",
    label: "Q19 选项 C：Router2 S1 out ✗",
    note: "S1 out 管的是从 Router2 发回 Router1 的包，源是 192.168.2.x，不会命中 deny；去 2.0 的包根本不从 S1 出去。",
    acl: "access-list 10 deny 192.168.1.0 0.0.0.255\naccess-list 10 permit any",
    topo: Q19_TOPO,
    apply: [{ router: "Router2", iface: "S1", dir: "out" }],
    packets: Q19_PACKETS,
  },
  {
    id: "q19e",
    label: "Q19 选项 E：Router1 E0 out ✗",
    note: "Router1 E0 out 管的是送进 192.168.1.0 的包，源不是 1.0，ACL 形同虚设。",
    acl: "access-list 10 deny 192.168.1.0 0.0.0.255\naccess-list 10 permit any",
    topo: Q19_TOPO,
    apply: [{ router: "Router1", iface: "E0", dir: "out" }],
    packets: Q19_PACKETS,
  },
  {
    id: "q22d",
    label: "Q22 选项 D：Sales fa0/0 out ✅",
    note: "选项里没有理想位置 Payroll fa0/1 out；Sales fa0/0 out 只管去 Payroll 那边的包，.63 去 Internet 不受影响。",
    acl: "access-list 26 deny host 192.0.2.63\naccess-list 26 permit any",
    topo: Q22_TOPO,
    hosts: Q22_HOSTS,
    apply: [{ router: "Sales", iface: "fa0/0", dir: "out" }],
    packets: Q22_PACKETS,
  },
  {
    id: "q22c",
    label: "Q22 选项 C：Sales fa0/0 in ✗",
    note: "fa0/0 in 管的是从 Payroll 进 Sales 的包，方向反了，.63 发出去的包照样过。",
    acl: "access-list 26 deny host 192.0.2.63\naccess-list 26 permit any",
    topo: Q22_TOPO,
    hosts: Q22_HOSTS,
    apply: [{ router: "Sales", iface: "fa0/0", dir: "in" }],
    packets: Q22_PACKETS,
  },
  {
    id: "q22b",
    label: "Q22 选项 B：Payroll fa0/0 out ✗",
    note: "Payroll fa0/0 out 是从 Payroll 发往 Sales 的方向，源是 172.29.7.x，挡不到 .63。",
    acl: "access-list 26 deny host 192.0.2.63\naccess-list 26 permit any",
    topo: Q22_TOPO,
    hosts: Q22_HOSTS,
    apply: [{ router: "Payroll", iface: "fa0/0", dir: "out" }],
    packets: Q22_PACKETS,
  },
  {
    id: "q22best",
    label: "Q22 课本最佳：Payroll fa0/1 out",
    note: "Standard ACL 的标准答案位置：离目的地 172.29.7.0 最近的接口出方向。选项里没给，但简答题要会说。",
    acl: "access-list 26 deny host 192.0.2.63\naccess-list 26 permit any",
    topo: Q22_TOPO,
    hosts: Q22_HOSTS,
    apply: [{ router: "Payroll", iface: "fa0/1", dir: "out" }],
    packets: Q22_PACKETS,
  },
  {
    id: "q24b",
    label: "Q24 选项 B：ACL 56，Shannon Fa0/0 out ✅",
    note: "Limerick LAN = 172.19.123.0/24（Fa0/0 那边）。Standard → 离目的地 Shannon LAN 最近的 Shannon Fa0/0 out。",
    acl: "access-list 56 deny 172.19.123.0 0.0.0.255\naccess-list 56 permit any",
    topo: Q24_TOPO,
    hosts: Q24_HOSTS,
    apply: [{ router: "Shannon", iface: "Fa0/0", dir: "out" }],
    packets: Q24_PACKETS,
  },
  {
    id: "q24c",
    label: "Q24 选项 C：ACL 61，通配符 0.0.0.0 ✗",
    note: "172.19.123.0 0.0.0.0 只匹配「172.19.123.0」这一个地址（网络号本身），真正的主机 .5 一个也挡不住。",
    acl: "access-list 61 deny 172.19.123.0 0.0.0.0\naccess-list 61 permit any",
    topo: Q24_TOPO,
    hosts: Q24_HOSTS,
    apply: [{ router: "Shannon", iface: "Fa0/0", dir: "out" }],
    packets: Q24_PACKETS,
  },
  {
    id: "q24a",
    label: "Q24 选项 A：ACL 42 写了目的地址 ✗",
    note: "42 是 standard 编号，后面不能写目的地址 → 第一行语法错误（路由器不接受），只剩 permit any，什么都挡不住。",
    acl: "access-list 42 deny 172.19.123.0 0.0.0.255 192.0.2.0 0.0.0.255\naccess-list 42 permit any",
    topo: Q24_TOPO,
    hosts: Q24_HOSTS,
    apply: [{ router: "Shannon", iface: "Fa0/0", dir: "out" }],
    packets: Q24_PACKETS,
  },
  {
    id: "q24ext",
    label: "Q24 进阶：改用 extended，放在离源近的 Limerick Fa0/0 in",
    note: "如果允许用 extended（同时看源和目的），就放在离源最近的 Limerick Fa0/0 in，被拒的包一进门就丢。",
    acl: "access-list 124 deny ip 172.19.123.0 0.0.0.255 192.0.2.0 0.0.0.255\naccess-list 124 permit ip any any",
    topo: Q24_TOPO,
    hosts: Q24_HOSTS,
    apply: [{ router: "Limerick", iface: "Fa0/0", dir: "in" }],
    packets: Q24_PACKETS,
  },
  {
    id: "board3a",
    label: "板书 p.3 ⓐ：先 permit 主机",
    note: "板书只写了地址；按 Slide 13 的写法，192.168.1.0 这一行配 0.0.0.255（整个网段）。只看列表，不管接口。",
    acl: "access-list 50 permit 192.168.1.10\naccess-list 50 deny 192.168.1.0 0.0.0.255",
    topo: null,
    packets: BOARD3_PACKETS,
  },
  {
    id: "board3b",
    label: "板书 p.3 ⓑ：先 deny 网段",
    note: "同样两行，顺序反过来。对比 ⓐ：192.168.1.10 的结果变了。",
    acl: "access-list 50 deny 192.168.1.0 0.0.0.255\naccess-list 50 permit 192.168.1.10",
    topo: null,
    packets: BOARD3_PACKETS,
  },
  {
    id: "slide13",
    label: "Slide 13",
    note: "Slide 13 的三行（加了 permit any）。",
    acl: "access-list 50 permit 192.168.1.10\naccess-list 50 deny 192.168.1.0 0.0.0.255\naccess-list 50 permit any",
    topo: null,
    packets: BOARD3_PACKETS,
  },
  {
    id: "slide38",
    label: "Slide 38：只放 172.16 互通",
    note: "同一个 ACL 1 同时挂在 E0 out 和 E1 out。",
    acl: "access-list 1 permit 172.16.0.0 0.0.255.255",
    topo: SLIDE_TOPO,
    apply: [
      { router: "R", iface: "E0", dir: "out" },
      { router: "R", iface: "E1", dir: "out" },
    ],
    packets: SLIDE38_PACKETS,
  },
  {
    id: "slide39",
    label: "Slide 39：挡主机 A",
    note: "A = 172.16.4.13，Network X = 172.16.3.0（E0）。",
    acl: "access-list 1 deny 172.16.4.13 0.0.0.0\naccess-list 1 permit 0.0.0.0 255.255.255.255",
    topo: SLIDE_TOPO,
    apply: [{ router: "R", iface: "E0", dir: "out" }],
    packets: SLIDE38_PACKETS,
  },
  {
    id: "slide40",
    label: "Slide 40：挡整个 172.16.4.0",
    note: "",
    acl: "access-list 1 deny 172.16.4.0 0.0.0.255\naccess-list 1 permit any",
    topo: SLIDE_TOPO,
    apply: [{ router: "R", iface: "E0", dir: "out" }],
    packets: SLIDE38_PACKETS,
  },
  {
    id: "slide52",
    label: "Slide 52 + 板书 p.6 e.g.1",
    note: "挡 172.16.4.0 到 172.16.3.0 的 FTP（eq 21），4.0 的其他流量放行，其余全部隐式拒绝。",
    acl: "access-list 101 deny tcp 172.16.4.0 0.0.0.255 172.16.3.0 0.0.0.255 eq 21\naccess-list 101 permit ip 172.16.4.0 0.0.0.255 0.0.0.0 255.255.255.255",
    topo: SLIDE_TOPO,
    apply: [{ router: "R", iface: "E0", dir: "out" }],
    packets: BOARD6_PACKETS,
  },
  {
    id: "slide53",
    label: "Slide 53 + 板书 p.6 e.g.2",
    note: "只挡 172.16.4.0 出去的 Telnet（eq 23），其他全部放行。",
    acl: "access-list 101 deny tcp 172.16.4.0 0.0.0.255 any eq 23\naccess-list 101 permit ip any any",
    topo: SLIDE_TOPO,
    apply: [{ router: "R", iface: "E0", dir: "out" }],
    packets: BOARD6_PACKETS,
  },
  {
    id: "board1std",
    label: "板书 p.1：Standard，放 B E0 out",
    note: "目标：Student 不能访问 Exam Server，其他都可以。Standard 只能看源地址 → 放在离目的地最近的地方（Slide 55）。",
    acl: "access-list 10 deny host 10.1.2.20\naccess-list 10 permit any",
    topo: BOARD_TOPO,
    hosts: BOARD_HOSTS,
    apply: [{ router: "B", iface: "E0", dir: "out" }],
    packets: BOARD_PACKETS,
  },
  {
    id: "board1bad",
    label: "板书 p.1：Standard 放错 A E1 in",
    note: "同一个 standard ACL 放在离源最近的地方：Student 连 Email 也去不了（和 Slide 9 的问题一样）。",
    acl: "access-list 10 deny host 10.1.2.20\naccess-list 10 permit any",
    topo: BOARD_TOPO,
    hosts: BOARD_HOSTS,
    apply: [{ router: "A", iface: "E1", dir: "in" }],
    packets: BOARD_PACKETS,
  },
  {
    id: "board1ext",
    label: "板书 p.1：Extended，放 A E1 in",
    note: "Extended 能同时看源和目的 → 放在离源最近的地方，被拒的包一进 A 就丢，不占 serial 链路。",
    acl: "access-list 110 deny ip host 10.1.2.20 host 10.1.3.30\naccess-list 110 permit ip any any",
    topo: BOARD_TOPO,
    hosts: BOARD_HOSTS,
    apply: [{ router: "A", iface: "E1", dir: "in" }],
    packets: BOARD_PACKETS,
  },
  {
    id: "lab4std",
    label: "Step 4：Standard ACL 1，R2 G0/0 out",
    note: "挡 PC1（host 192.168.1.2）去 192.168.2.0/24 的所有流量；standard 放在离目的地近的 R2。",
    acl: "access-list 1 deny host 192.168.1.2\naccess-list 1 permit any",
    topo: LAB4_TOPO,
    hosts: LAB4_HOSTS,
    apply: [{ router: "R2", iface: "G0/0", dir: "out" }],
    packets: LAB4_PACKETS,
  },
  {
    id: "lab4ext101",
    label: "Step 5：Extended ACL 101，R1 G0/0 in",
    note: "只挡 PC1 → PC2 的 ping（ICMP），其他放行；extended 放在离源近的 R1。",
    acl: "access-list 101 deny icmp host 192.168.1.2 host 192.168.2.2\naccess-list 101 permit ip any any",
    topo: LAB4_TOPO,
    hosts: LAB4_HOSTS,
    apply: [{ router: "R1", iface: "G0/0", dir: "in" }],
    packets: LAB4_PACKETS,
  },
  {
    id: "lab4ext102",
    label: "Step 5 后半：Extended ACL 102（整个网段）",
    note: "worksheet 原文写 192.168.1.2 0.0.0.255，通配符的 0 位只比前三段，效果等于 192.168.1.0 0.0.0.255。",
    acl: "access-list 102 deny icmp 192.168.1.2 0.0.0.255 192.168.2.2 0.0.0.255\naccess-list 102 permit ip any any",
    topo: LAB4_TOPO,
    hosts: LAB4_HOSTS,
    apply: [{ router: "R1", iface: "G0/0", dir: "in" }],
    packets: LAB4_PACKETS,
  },
];

/** Outcome of every preset packet (used by the lab's summary table and the README export). */
export function runPreset(preset, aclText = preset.acl, apply = preset.apply ?? []) {
  const rules = parseAcl(aclText);
  return preset.packets.map((p) => {
    const pkt = makePacket(p);
    if (!preset.topo) {
      const r = evaluateAcl(rules, pkt);
      return { p, verdict: r.action, line: r.matched, implicit: r.implicit, acl: r };
    }
    const w = walkPacket(preset.topo, rules, apply, pkt);
    const acl = w.acl ?? w.hops.flatMap((h) => h.steps).find((s) => s.acl)?.acl ?? null;
    return { p, verdict: w.verdict, where: w.where, checked: !!acl, line: acl?.matched ?? null, implicit: acl?.implicit ?? false, walk: w, acl };
  });
}

export const WILDCARD_PRESETS = {
  match: [
    { label: "Slide 22", addr: "172.16.2.0", wc: "0.0.0.255", ip: "172.16.1.1" },
    { label: "Slide 23", addr: "172.16.0.0", wc: "0.0.255.255", ip: "172.16.1.1" },
    { label: "Slide 24", addr: "172.30.16.0", wc: "0.0.15.255", ip: "172.30.27.9" },
    { label: "板书 p.4 ①", addr: "192.168.12.6", wc: "0.0.0.0", ip: "192.168.12.6" },
    { label: "板书 p.4 ②", addr: "192.168.12.0", wc: "0.0.0.255", ip: "192.168.12.77" },
    { label: "板书 p.4 ③", addr: "172.30.0.0", wc: "0.0.255.255", ip: "172.30.200.1" },
  ],
  mask: [
    { label: "Slide 25：/24", prefix: 24, net: "172.16.2.0" },
    { label: "Slide 26：/20", prefix: 20, net: "172.16.32.0" },
    { label: "板书 p.4 ③：/16", prefix: 16, net: "172.30.0.0" },
    { label: "/30 串口", prefix: 30, net: "10.1.0.0" },
  ],
  range: [
    { label: "Slide 24 + 板书 p.5", first: "172.30.16.0", last: "172.30.31.255" },
    { label: "Slide 26", first: "172.16.32.0", last: "172.16.47.255" },
    { label: "不对齐的范围", first: "172.30.10.0", last: "172.30.20.255" },
  ],
};

// ISOM 5190 week 7 (Module 7 · VLSM): allocate variable-length subnets and summarize routes.
// Pure functions shared by vlsm-lab.tsx and scripts/lib/mdx-core.mjs.

export const ipToInt = (s) => {
  const p = String(s).trim().split(".");
  if (p.length !== 4) return null;
  let n = 0;
  for (const x of p) {
    if (!/^\d{1,3}$/.test(x) || Number(x) > 255) return null;
    n = n * 256 + Number(x);
  }
  return n;
};
export const intToIp = (n) => [24, 16, 8, 0].map((s) => Math.floor(n / 2 ** s) % 256).join(".");
export const prefixToMask = (p) => intToIp(p === 0 ? 0 : (2 ** 32 - 2 ** (32 - p)));
export const toBin = (n) => [24, 16, 8, 0].map((s) => (Math.floor(n / 2 ** s) % 256).toString(2).padStart(8, "0")).join(".");
const alignDown = (n, p) => n - (n % 2 ** (32 - p));

// Smallest host-bit count h with 2^h − 2 ≥ hosts (a point-to-point link needs 2 → h = 2 → /30).
export function hostBitsFor(hosts) {
  let h = 2;
  while (2 ** h - 2 < hosts) h++;
  return h;
}

function parseBase(base, prefix) {
  const n = ipToInt(base);
  const p = Number(prefix);
  if (n === null) return { error: `「${base}」不是合法的 IPv4 地址` };
  if (!Number.isInteger(p) || p < 8 || p > 30) return { error: "前缀长度要在 /8 – /30 之间" };
  if (n % 2 ** (32 - p) !== 0) return { error: `${base}/${p} 的 host 位不是全 0：网络地址应该是 ${intToIp(alignDown(n, p))}` };
  return { n, p };
}

function block(net, p, extra) {
  const size = 2 ** (32 - p);
  return { network: intToIp(net), prefix: p, mask: prefixToMask(p), first: intToIp(net + 1), last: intToIp(net + size - 2), broadcast: intToIp(net + size - 1), usable: size - 2, start: net, size, ...extra };
}

// Free space after allocation, as the largest aligned blocks.
function freeBlocks(start, end, used) {
  const taken = [...used].sort((a, b) => a.start - b.start);
  const gaps = [];
  let cur = start;
  for (const u of taken) {
    if (u.start > cur) gaps.push([cur, u.start]);
    cur = Math.max(cur, u.start + u.size);
  }
  if (cur < end) gaps.push([cur, end]);
  const out = [];
  for (const [a, b] of gaps) {
    let x = a;
    while (x < b) {
      let s = 1;
      while (x % (s * 2) === 0 && x + s * 2 <= b) s *= 2;
      out.push({ network: intToIp(x), prefix: 32 - Math.log2(s), size: s });
      x += s;
    }
  }
  return out;
}

// VLSM, largest first: sort by size (stable), hand out aligned blocks back to back from the base.
export function vlsmAllocate(base, prefix, reqs) {
  const b = parseBase(base, prefix);
  if (b.error) return { ok: false, error: b.error };
  const total = 2 ** (32 - b.p);
  const order = reqs.map((r, i) => ({ ...r, i, h: hostBitsFor(Math.max(1, Number(r.hosts) || 0)) })).sort((x, y) => y.h - x.h || x.i - y.i);
  let cur = b.n;
  const rows = [];
  for (const r of order) {
    const p = 32 - r.h;
    if (p < b.p || cur + 2 ** r.h > b.n + total) return { ok: false, error: `地址不够：分到「${r.name}」（需要 /${p}，${2 ** r.h} 个地址）时，${base}/${b.p} 已经没有空间了`, rows };
    rows.push(block(cur, p, { name: r.name, hosts: Number(r.hosts), kind: r.kind ?? "lan", waste: 2 ** r.h - 2 - Number(r.hosts) }));
    cur += 2 ** r.h;
  }
  const used = cur - b.n;
  return { ok: true, base: `${intToIp(b.n)}/${b.p}`, total, used, rows, free: freeBlocks(b.n, b.n + total, rows.map((r) => ({ start: r.start, size: r.size }))) };
}

// Fixed-length subnetting for comparison: one mask that fits the largest requirement, used everywhere.
export function fixedCompare(base, prefix, reqs) {
  const b = parseBase(base, prefix);
  if (b.error) return null;
  const h = Math.max(...reqs.map((r) => hostBitsFor(Math.max(1, Number(r.hosts) || 0))));
  const p = 32 - h;
  if (p < b.p) return { prefix: p, subnets: 0, needed: reqs.length, fits: false, wasted: 0 };
  const subnets = 2 ** (p - b.p);
  const wasted = reqs.reduce((s, r) => s + (2 ** h - 2 - Number(r.hosts)), 0);
  return { prefix: p, mask: prefixToMask(p), subnets, needed: reqs.length, fits: subnets >= reqs.length, perSubnet: 2 ** h - 2, wasted };
}

// The slides' two-step way (Slides 5–6, 8–9): subnet the block with one mask for the LANs,
// then take ONE unused subnet and subnet it again (sub-subnets) for the point-to-point links.
export function twoStep(base, prefix, lans, links, pick) {
  const b = parseBase(base, prefix);
  if (b.error) return { ok: false, error: b.error };
  const h = Math.max(...lans.map((r) => hostBitsFor(Number(r.hosts) || 1)));
  const p1 = 32 - h;
  if (p1 < b.p) return { ok: false, error: "最大的 LAN 比整个地址块还大" };
  const count = 2 ** (p1 - b.p);
  if (lans.length > count) return { ok: false, error: `只有 ${count} 个 /${p1} 子网，放不下 ${lans.length} 个 LAN` };
  const subnets = Array.from({ length: Math.min(count, 64) }, (_, i) => {
    const net = b.n + i * 2 ** h;
    const lan = lans[i];
    return block(net, p1, { index: i, use: lan ? lan.name : i === pick ? "→ 再细分给串行线" : "空闲", hosts: lan ? Number(lan.hosts) : null });
  });
  if (pick < lans.length) return { ok: false, error: `subnet ${pick} 已经给了「${lans[pick].name}」：Only unused subnets can be further subnetted（Slide 8）`, p1, subnets, count };
  if (pick >= count) return { ok: false, error: `没有 subnet ${pick}（一共 ${count} 个）`, p1, subnets, count };
  const parent = b.n + pick * 2 ** h;
  const p2 = 30;
  const sub = Array.from({ length: 2 ** (p2 - p1) }, (_, j) => {
    const net = parent + j * 4;
    const l = links[j];
    return block(net, p2, { index: j, use: l ? l.name : "空闲", ends: l ? [l.a, l.b] : null });
  });
  if (links.length > sub.length) return { ok: false, error: `一个 /${p1} 只能分出 ${sub.length} 个 /30，放不下 ${links.length} 条线`, p1, subnets, count, sub };
  return { ok: true, p1, p2, count, h, subnets, pick, parent: block(parent, p1), sub };
}

export const VLSM_PRESETS = [
  {
    id: "s4",
    label: "Slides 4–6：192.168.187.0/24",
    base: "192.168.187.0",
    prefix: 24,
    lans: [
      { name: "Sydney LAN", hosts: 30 },
      { name: "Brisbane LAN", hosts: 30 },
      { name: "Perth LAN", hosts: 30 },
      { name: "Melbourne LAN", hosts: 30 },
    ],
    links: [
      { name: "Sydney – Brisbane", a: "Sydney .193", b: "Brisbane .194" },
      { name: "Brisbane – Perth", a: "Brisbane .197", b: "Perth .198" },
      { name: "Perth – Melbourne", a: "Perth .201", b: "Melbourne .202" },
    ],
    pick: 6,
    note: "课件的做法：先全部按 /27 切成 8 个子网，LAN 用 subnet 0–3，再把没用的 subnet 6（.192/27）切成 8 个 /30 给三条串行线。",
  },
  {
    id: "s9",
    label: "Slides 8–9：172.16.32.0/20",
    base: "172.16.32.0",
    prefix: 20,
    lans: [
      { name: "LAN 1", hosts: 62 },
      { name: "LAN 2", hosts: 62 },
      { name: "LAN 3", hosts: 62 },
      { name: "LAN 4", hosts: 62 },
    ],
    links: [
      { name: "中心 – 路由器 1", a: "172.16.33.1", b: "172.16.33.2" },
      { name: "中心 – 路由器 2", a: "172.16.33.5", b: "172.16.33.6" },
      { name: "中心 – 路由器 3", a: "172.16.33.9", b: "172.16.33.10" },
      { name: "中心 – 路由器 4", a: "172.16.33.13", b: "172.16.33.14" },
    ],
    pick: 4,
    note: "/20 借 6 位 → 64 个 /26（每个 62 台主机）。LAN 用 subnet 0–3（172.16.32.0、.64、.128、.192），没用的 subnet 4 = 172.16.33.0/26 再切成 /30 给四条串行线（板书 supp2 p.2 同一题：A 连 B、C、D、E，每个 62 IP）。",
  },
  {
    id: "s10",
    label: "Slides 10–13：192.168.10.0（60 / 28 / 12 / 12）",
    base: "192.168.10.0",
    prefix: 24,
    lans: [
      { name: "Perth LAN", hosts: 60 },
      { name: "KL LAN", hosts: 28 },
      { name: "Sydney LAN", hosts: 12 },
      { name: "Singapore LAN", hosts: 12 },
    ],
    links: [
      { name: "Perth – KL", a: "Perth", b: "KL" },
      { name: "Sydney – KL", a: "Sydney", b: "KL" },
      { name: "Singapore – KL", a: "Singapore .137 (S0)", b: "KL .138 (S1)" },
    ],
    pick: null,
    note: "四个 LAN 大小都不一样，只能「最大优先」逐个分：/26 → /27 → /28 → /28 → 三个 /30。",
  },
];

// Requirements list for the largest-first allocator.
export const presetReqs = (x) => [...x.lans.map((l) => ({ name: l.name, hosts: l.hosts, kind: "lan" })), ...x.links.map((l) => ({ name: l.name, hosts: 2, kind: "link" }))];

// ---------- Route summarization (Slides 14–20) ----------

export function parseNets(text) {
  const nets = [];
  const errors = [];
  for (const raw of String(text).split(/[\s,;]+/).filter(Boolean)) {
    const [ip, pre] = raw.split("/");
    const n = ipToInt(ip);
    const p = pre === undefined ? 24 : Number(pre);
    if (n === null || !Number.isInteger(p) || p < 1 || p > 32) {
      errors.push(raw);
      continue;
    }
    nets.push({ text: `${intToIp(alignDown(n, p))}/${p}`, n: alignDown(n, p), p });
  }
  return { nets, errors };
}

// Longest common prefix of the network addresses (never longer than the shortest prefix).
export function summarize(nets) {
  if (!nets.length) return null;
  const minP = Math.min(...nets.map((x) => x.p));
  let common = 0;
  while (common < minP) {
    const bit = (n) => Math.floor(n / 2 ** (31 - common)) % 2;
    const b0 = bit(nets[0].n);
    if (nets.some((x) => bit(x.n) !== b0)) break;
    common++;
  }
  const net = alignDown(nets[0].n, common);
  const size = 2 ** (32 - common);
  // How much of the summary is really covered by the listed networks?
  const covered = new Set();
  let coveredAddrs = 0;
  for (const x of [...nets].sort((a, b) => a.p - b.p)) {
    const key = `${x.n}/${x.p}`;
    if (covered.has(key)) continue;
    covered.add(key);
    coveredAddrs += 2 ** (32 - x.p);
  }
  // Uncovered gaps, expressed in units of the most common listed prefix.
  const unit = Math.max(...nets.map((x) => x.p));
  const step = 2 ** (32 - unit);
  const missing = [];
  for (let a = net; a < net + size && missing.length <= 64; a += step) {
    if (!nets.some((x) => a >= x.n && a < x.n + 2 ** (32 - x.p))) missing.push(`${intToIp(a)}/${unit}`);
  }
  return {
    common,
    summary: `${intToIp(net)}/${common}`,
    mask: prefixToMask(common),
    first: intToIp(net),
    last: intToIp(net + size - 1),
    size,
    exact: missing.length === 0 && coveredAddrs <= size,
    missing,
    unit,
    rows: nets.map((x) => ({ ...x, bin: toBin(x.n) })),
    summaryBin: toBin(net),
  };
}

export const SUMMARY_PRESETS = [
  { id: "s15", label: "Slide 15：192.168.98–105", text: "192.168.98.0 192.168.99.0 192.168.100.0 192.168.101.0 192.168.102.0 192.168.105.0" },
  { id: "rta", label: "Slide 16 RTA", text: "200.199.48.0/24 200.199.49.0/24 200.199.50.0/24 200.199.51.0/24" },
  { id: "rtb", label: "Slide 16 RTB", text: "200.199.52.0/24 200.199.53.0/24 200.199.54.0/24 200.199.55.0/24" },
  { id: "rtc", label: "Slide 16 RTC", text: "200.199.56.0/24 200.199.57.0/24 200.199.58.0/24 200.199.59.0/24 200.199.60.0/24 200.199.61.0/24 200.199.62.0/24 200.199.63.0/24" },
  { id: "rtz", label: "Slide 16 RTZ → 上游", text: "200.199.48.0/22 200.199.52.0/22 200.199.56.0/21" },
  { id: "s20", label: "Slide 20：207.21.54–55", text: "207.21.54.0/24 207.21.55.0/24" },
  { id: "s9", label: "Slide 9：四条 /30", text: "172.16.33.0/30 172.16.33.4/30 172.16.33.8/30 172.16.33.12/30" },
];

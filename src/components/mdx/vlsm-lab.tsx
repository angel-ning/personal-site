"use client";

import { useState } from "react";
import { fixedCompare, parseNets, presetReqs, summarize, SUMMARY_PRESETS, toBin, twoStep, vlsmAllocate, VLSM_PRESETS } from "./vlsm-logic.mjs";

type Req = { name: string; hosts: number; kind?: string };
type Block = { network: string; prefix: number; mask: string; first: string; last: string; broadcast: string; usable: number; start: number; size: number };
type Row = Block & { name: string; hosts: number; kind: string; waste: number };
type Alloc = { ok: boolean; error?: string; base?: string; total?: number; used?: number; rows?: Row[]; free?: { network: string; prefix: number; size: number }[] };
type Fixed = { prefix: number; mask?: string; subnets: number; needed: number; fits: boolean; perSubnet?: number; wasted: number } | null;
type Sub = Block & { index: number; use: string; hosts?: number | null; ends?: string[] | null };
type Two = { ok: boolean; error?: string; p1?: number; count?: number; subnets?: Sub[]; sub?: Sub[]; parent?: Block };
type Preset = (typeof VLSM_PRESETS)[number];

const mono = { fontFamily: "var(--font-mono)", fontVariantLigatures: "none" as const };
const COLORS = ["var(--c-tip, #0f766e)", "var(--c-exam, #b45309)", "var(--c-extra, #7c3aed)", "var(--c-board, #2563eb)"];

// The address block drawn as one bar; each allocated subnet is a coloured segment.
function SpaceBar({ start, total, rows }: { start: number; total: number; rows: { start: number; size: number; label: string; kind?: string }[] }) {
  return (
    <div style={{ position: "relative", height: 30, borderRadius: 6, background: "var(--subtle)", overflow: "hidden", margin: ".6em 0" }} aria-label="地址空间示意">
      {rows.map((r, i) => (
        <div
          key={i}
          title={`${r.label}（${r.size} 个地址）`}
          style={{
            position: "absolute",
            left: `${((r.start - start) / total) * 100}%`,
            width: `${(r.size / total) * 100}%`,
            top: 0,
            bottom: 0,
            background: r.kind === "link" ? "var(--c-warn, #dc2626)" : COLORS[i % COLORS.length],
            opacity: 0.75,
            borderRight: "1px solid var(--bg, #fff)",
          }}
        />
      ))}
    </div>
  );
}

// Binary of the network address: prefix bits bold, host bits faded.
function NetBits({ ip, prefix, from }: { ip: number; prefix: number; from: number }) {
  const bin = toBin(ip).replaceAll(".", "");
  const startOct = Math.floor(from / 8);
  const parts: React.ReactNode[] = [];
  for (let i = startOct * 8; i < 32; i++) {
    if (i > startOct * 8 && i % 8 === 0) parts.push(<span key={`d${i}`}>.</span>);
    parts.push(
      <span key={i} style={i < from ? { opacity: 0.55 } : i < prefix ? { color: "var(--accent)", fontWeight: 700 } : { opacity: 0.35 }}>
        {bin[i]}
      </span>,
    );
  }
  return <span style={mono}>{parts}</span>;
}

// Module 7 Slides 4–13: VLSM. Largest-first allocation vs the slides' "subnet, then sub-subnet an unused subnet".
export function VlsmLab() {
  const [pid, setPid] = useState<string>("s10");
  const P = VLSM_PRESETS.find((x) => x.id === pid) as Preset | undefined;
  const [base, setBase] = useState("192.168.10.0");
  const [prefix, setPrefix] = useState(24);
  const [reqs, setReqs] = useState<Req[]>(presetReqs(VLSM_PRESETS[2]));
  const [mode, setMode] = useState<"vlsm" | "two">("vlsm");
  const [pick, setPick] = useState(6);

  const load = (x: Preset) => {
    setPid(x.id);
    setBase(x.base);
    setPrefix(x.prefix);
    setReqs(presetReqs(x));
    setMode(x.pick != null ? "two" : "vlsm");
    if (x.pick != null) setPick(x.pick);
  };
  const edit = (i: number, patch: Partial<Req>) => {
    setPid("custom");
    setReqs(reqs.map((r, k) => (k === i ? { ...r, ...patch } : r)));
  };

  const res = vlsmAllocate(base, prefix, reqs) as Alloc;
  const fixed = fixedCompare(base, prefix, reqs) as Fixed;
  const lans = reqs.filter((r) => r.kind !== "link");
  const links = reqs.filter((r) => r.kind === "link").map((r, i) => ({ name: r.name, a: P?.links[i]?.a ?? "", b: P?.links[i]?.b ?? "" }));
  const canTwo = lans.length > 0 && links.length > 0;
  const two = mode === "two" && canTwo ? (twoStep(base, prefix, lans, links, pick) as Two) : null;
  const baseInt = res.rows?.[0]?.start ?? 0;
  const vlsmWaste = res.rows?.reduce((s, r) => s + r.waste, 0) ?? 0;

  return (
    <div className="lab not-prose">
      <div className="lab-head">
        <span className="lab-kicker" style={{ textTransform: "none" }}>
          INTERACTIVE · VLSM：按每个网络的大小分配不同长度的掩码
        </span>
      </div>
      <div className="lab-controls">
        {VLSM_PRESETS.map((x) => (
          <button key={x.id} type="button" className={`lab-btn ${pid === x.id ? "lab-btn-on" : ""}`} onClick={() => load(x)}>
            {x.label}
          </button>
        ))}
      </div>
      {P && pid !== "custom" && <p className="text-[13px] text-fg-2">{P.note}</p>}

      <div className="lab-controls">
        <label>
          地址块{" "}
          <input className="lab-select" style={{ width: "9em" }} value={base} onChange={(e) => (setBase(e.target.value), setPid("custom"))} /> /{" "}
          <input className="lab-select" style={{ width: "3.6em" }} type="number" min={8} max={30} value={prefix} onChange={(e) => (setPrefix(Number(e.target.value)), setPid("custom"))} />
        </label>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table className="lab-table" style={{ whiteSpace: "nowrap" }}>
          <thead>
            <tr>
              <th>网络</th>
              <th>类型</th>
              <th>需要几台主机</th>
              <th>host 位 → 掩码</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {reqs.map((r, i) => {
              const row = res.rows?.find((x) => x.name === r.name);
              return (
                <tr key={i}>
                  <td>
                    <input className="lab-select" style={{ width: "11em" }} value={r.name} onChange={(e) => edit(i, { name: e.target.value })} />
                  </td>
                  <td>
                    <select className="lab-select" value={r.kind ?? "lan"} onChange={(e) => edit(i, { kind: e.target.value, hosts: e.target.value === "link" ? 2 : r.hosts })}>
                      <option value="lan">LAN</option>
                      <option value="link">点对点线路</option>
                    </select>
                  </td>
                  <td>
                    <input className="lab-select" style={{ width: "5em" }} type="number" min={1} value={r.hosts} disabled={r.kind === "link"} onChange={(e) => edit(i, { hosts: Number(e.target.value) })} />
                  </td>
                  <td style={mono}>{row ? `${32 - row.prefix} 位：2^${32 - row.prefix} − 2 = ${row.usable} ≥ ${r.hosts} → /${row.prefix}` : "—"}</td>
                  <td>
                    <button type="button" className="lab-btn" onClick={() => (setReqs(reqs.filter((_, k) => k !== i)), setPid("custom"))} aria-label="删除这一行">
                      ✕
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="lab-controls">
        <button type="button" className="lab-btn" onClick={() => (setReqs([...reqs, { name: `LAN ${reqs.filter((r) => r.kind !== "link").length + 1}`, hosts: 10, kind: "lan" }]), setPid("custom"))}>
          + LAN
        </button>
        <button type="button" className="lab-btn" onClick={() => (setReqs([...reqs, { name: `串行线 ${reqs.filter((r) => r.kind === "link").length + 1}`, hosts: 2, kind: "link" }]), setPid("custom"))}>
          + 点对点线路
        </button>
        <span style={{ marginLeft: "auto" }} />
        <button type="button" className={`lab-btn ${mode === "vlsm" ? "lab-btn-on" : ""}`} onClick={() => setMode("vlsm")}>
          ① 最大优先，逐个分配
        </button>
        <button type="button" className={`lab-btn ${mode === "two" ? "lab-btn-on" : ""}`} disabled={!canTwo} onClick={() => setMode("two")}>
          ② 课件做法：先定长，再细分一个空子网
        </button>
      </div>

      {mode === "vlsm" &&
        (res.ok ? (
          <>
            <p className="text-[13px]">
              <b>步骤</b>：按需要的地址数从大到小排序（一样大的保持原顺序），从 {res.base} 的开头一块接一块往后放。大的先放，后面每一块都自然落在自己大小的边界上，不会重叠。
            </p>
            <SpaceBar start={baseInt} total={res.total!} rows={res.rows!.map((r) => ({ start: r.start, size: r.size, label: `${r.name} ${r.network}/${r.prefix}`, kind: r.kind }))} />
            <div style={{ overflowX: "auto" }}>
              <table className="lab-table" style={{ whiteSpace: "nowrap" }}>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>网络</th>
                    <th>Network / 前缀</th>
                    <th>掩码</th>
                    <th>网络地址的二进制（前缀蓝色，host 浅色）</th>
                    <th>主机范围</th>
                    <th>Broadcast</th>
                    <th>可用 / 需要</th>
                  </tr>
                </thead>
                <tbody>
                  {res.rows!.map((r, i) => (
                    <tr key={r.name + i}>
                      <td>{i + 1}</td>
                      <td>{r.name}</td>
                      <td style={mono}>
                        <b>
                          {r.network}/{r.prefix}
                        </b>
                      </td>
                      <td style={mono}>{r.mask}</td>
                      <td>
                        <NetBits ip={r.start} prefix={r.prefix} from={prefix} />
                      </td>
                      <td style={mono}>
                        {r.first} – {r.last}
                      </td>
                      <td style={mono}>{r.broadcast}</td>
                      <td>
                        {r.usable} / {r.hosts}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="lab-decision lab-forward">
              <b>
                用掉 {res.used} / {res.total} 个地址，剩下 {res.total! - res.used!} 个，还空着的块：{res.free!.length ? res.free!.map((f) => `${f.network}/${f.prefix}`).join("、") : "无"}
              </b>
              <span>
                VLSM 在每个子网里浪费的地址一共 {vlsmWaste} 个。
                {fixed &&
                  (fixed.fits
                    ? ` 如果全部用同一个掩码 /${fixed.prefix}（按最大的那个网络定，每个子网 ${fixed.perSubnet} 台），${fixed.needed} 个网络要用掉 ${fixed.needed} 个子网，浪费 ${fixed.wasted} 个地址；每条串行线只用 2 个地址却占 ${fixed.perSubnet} 个。`
                    : ` 如果全部用同一个掩码 /${fixed.prefix}（按最大的那个网络定），只切得出 ${fixed.subnets} 个子网，不够 ${fixed.needed} 个网络用——这正是 VLSM 要解决的问题。`)}
              </span>
            </p>
          </>
        ) : (
          <p className="lab-decision lab-flood">
            <b>分配失败</b>
            <span>{res.error}</span>
          </p>
        ))}

      {mode === "two" && two && (
        <>
          {two.subnets && (
            <>
              <p className="text-[13px]">
                <b>第一步</b>：整个地址块全部按最大 LAN 需要的 /{two.p1} 切开，一共 {two.count} 个子网，LAN 按顺序用掉前 {lans.length} 个。<b>第二步</b>：挑一个<b>还没用</b>的子网（Only unused subnets can be further subnetted，Slide 8）再切成 /30 给点对点线路。点一行没用的子网试试：
              </p>
              <div style={{ overflowX: "auto" }}>
                <table className="lab-table" style={{ whiteSpace: "nowrap" }}>
                  <thead>
                    <tr>
                      <th>Subnet #</th>
                      <th>Network / 前缀</th>
                      <th>二进制</th>
                      <th>用途</th>
                    </tr>
                  </thead>
                  <tbody>
                    {two.subnets.slice(0, 16).map((s) => (
                      <tr key={s.index} className={s.index === pick ? "lab-hot" : ""} style={{ cursor: "pointer" }} onClick={() => setPick(s.index)}>
                        <td>subnet {s.index}</td>
                        <td style={mono}>
                          {s.network}/{s.prefix}
                        </td>
                        <td>
                          <NetBits ip={s.start} prefix={s.prefix} from={prefix} />
                        </td>
                        <td>{s.index < lans.length ? s.use : s.index === pick ? "→ 再细分给点对点线路" : "空闲"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {two.count! > 16 && <p className="text-[12px] text-fg-3">（一共 {two.count} 个子网，这里只列前 16 个。）</p>}
            </>
          )}
          {two.ok ? (
            <>
              <p className="text-[13px]">
                <b>
                  subnet {pick} = {two.parent!.network}/{two.p1} 切成 /30 的 sub-subnets：
                </b>
              </p>
              <div style={{ overflowX: "auto" }}>
                <table className="lab-table" style={{ whiteSpace: "nowrap" }}>
                  <thead>
                    <tr>
                      <th>sub-subnet</th>
                      <th>Network/30</th>
                      <th>两端接口</th>
                      <th>Broadcast</th>
                      <th>给谁</th>
                    </tr>
                  </thead>
                  <tbody>
                    {two.sub!.map((s) => (
                      <tr key={s.index} className={s.ends ? "lab-hot" : ""}>
                        <td>sub-subnet {s.index}</td>
                        <td style={mono}>{s.network}/30</td>
                        <td style={mono}>
                          {s.first}, {s.last}
                        </td>
                        <td style={mono}>{s.broadcast}</td>
                        <td>{s.ends ? `${s.use}${s.ends[0] ? `（${s.ends.join(" · ")}）` : ""}` : "空闲"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="lab-decision lab-forward">
                <b>
                  两种做法都对，地址都不重叠
                </b>
                <span>
                  课件的做法便于手算（每一步只用一个掩码），但把一个 /{two.p1} 拆散后，剩下的空间是零碎的；「最大优先」把所有块挤在前面，留下的是一大块连续空间，以后更好用、也更好汇总。考试按题目要求：题目给了「先按 /{two.p1} 划分」就用这一种。
                </span>
              </p>
            </>
          ) : (
            <p className="lab-decision lab-flood">
              <b>不能这样分</b>
              <span>{two.error}</span>
            </p>
          )}
        </>
      )}
    </div>
  );
}

type Sum = { common: number; summary: string; mask: string; first: string; last: string; size: number; exact: boolean; missing: string[]; unit: number; rows: { text: string; n: number; p: number; bin: string }[]; summaryBin: string };

// Bits of one network: the common prefix in accent colour, the first differing bit red.
function SumBits({ bin, common, diff }: { bin: string; common: number; diff: boolean }) {
  let k = 0;
  return (
    <span style={mono}>
      {bin.split("").map((ch, i) => {
        if (ch === ".") return <span key={i}>.</span>;
        const idx = k++;
        const style = idx < common ? { color: "var(--accent)", fontWeight: 700 } : idx === common && diff ? { color: "var(--c-warn)", fontWeight: 700 } : { opacity: 0.45 };
        return (
          <span key={i} style={style}>
            {ch}
          </span>
        );
      })}
    </span>
  );
}

// Module 7 Slides 14–20: route summarization / supernetting — find the common high-order bits.
export function SummaryLab() {
  const [text, setText] = useState(SUMMARY_PRESETS[0].text);
  const { nets, errors } = parseNets(text) as { nets: { text: string; n: number; p: number }[]; errors: string[] };
  const s = summarize(nets) as Sum | null;

  return (
    <div className="lab not-prose">
      <div className="lab-head">
        <span className="lab-kicker" style={{ textTransform: "none" }}>
          INTERACTIVE · 路由汇总：几条路由的公共高位 = 汇总路由
        </span>
      </div>
      <div className="lab-controls">
        {SUMMARY_PRESETS.map((x) => (
          <button key={x.id} type="button" className={`lab-btn ${text === x.text ? "lab-btn-on" : ""}`} onClick={() => setText(x.text)}>
            {x.label}
          </button>
        ))}
      </div>
      <label className="text-[13px]" style={{ display: "block" }}>
        要汇总的网络（空格或换行隔开，不写前缀就当 /24）
        <textarea className="lab-select" style={{ width: "100%", minHeight: "4.5em", ...mono }} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      {errors.length > 0 && <p className="text-[13px]" style={{ color: "var(--c-warn)" }}>看不懂：{errors.join("、")}</p>}

      {s && (
        <>
          <div style={{ overflowX: "auto" }}>
            <table className="lab-table" style={{ whiteSpace: "nowrap" }}>
              <thead>
                <tr>
                  <th>网络</th>
                  <th>二进制（公共的高位蓝色，第一个不一样的位红色）</th>
                </tr>
              </thead>
              <tbody>
                {s.rows.map((r) => (
                  <tr key={r.text}>
                    <td style={mono}>{r.text}</td>
                    <td>
                      <SumBits bin={r.bin} common={s.common} diff={nets.length > 1} />
                    </td>
                  </tr>
                ))}
                <tr className="lab-hot">
                  <td style={mono}>
                    <b>{s.summary}</b>
                  </td>
                  <td>
                    <SumBits bin={s.summaryBin} common={s.common} diff={false} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={`lab-decision ${s.exact ? "lab-forward" : "lab-filter"}`}>
            <b>
              汇总路由 {s.summary}（掩码 {s.mask}），范围 {s.first} – {s.last}
            </b>
            <span>
              前 {s.common} 位全部相同，所以前缀长度 = {s.common}；把后面的位全写 0 就是汇总后的网络地址。
              {s.exact
                ? ` 列出的网络正好填满这个范围，汇总不多也不少。`
                : ` 但这个范围里还有 ${s.missing.length}${s.missing.length > 64 ? "+" : ""} 个 /${s.unit} 没有列出来（${s.missing.slice(0, 6).join("、")}${s.missing.length > 6 ? "……" : ""}）：路由器会把发往它们的包也送过来。地址要按层次连续分配（Slide 17），汇总才不会多包。`}
            </span>
          </p>
        </>
      )}
    </div>
  );
}

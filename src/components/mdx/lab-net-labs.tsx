"use client";

import { useState } from "react";
import {
  L1,
  L1_DEFAULT,
  L1_PRESETS,
  L1_ROUTE_OPTIONS,
  L1_TARGETS,
  l1Brief,
  l1Command,
  l1Ping,
  l1Table,
  eigrpView,
  L3_LINKS,
  L3_PRESETS,
  L3_ROUTERS,
  L5_FAULTS,
  L5_PRESETS,
  l5Config,
  l5Ping,
} from "./lab-net-logic.mjs";

const mono = { fontFamily: "var(--font-mono)", fontVariantLigatures: "none" as const };
const pre = { ...mono, fontSize: "12.5px", lineHeight: 1.6, background: "var(--subtle)", borderRadius: 6, padding: ".6em .8em", overflowX: "auto" as const, whiteSpace: "pre" as const, margin: ".4em 0" };

type L1State = typeof L1_DEFAULT;
type Brief = { router: string; iface: string; ip: string; status: string; proto: string; why: string };
type Ping = { ok: boolean; srcIp: string; req: { hops: string[] }; rep: { hops: string[] } | null; result: string };

// Lab 1: static / default routes between R1 and R2; ping walked there and back.
export function StaticPingLab() {
  const [s, setS] = useState<L1State>(L1_PRESETS[0].s);
  const [from, setFrom] = useState("PC1");
  const [to, setTo] = useState("192.168.3.2");
  const [pid, setPid] = useState("step9");
  const set = (patch: Partial<L1State>) => (setS({ ...s, ...patch }), setPid(""));
  const brief = l1Brief(s) as Brief[];
  const ping = l1Ping(s, from, to) as Ping;

  return (
    <div className="lab not-prose">
      <div className="lab-head">
        <span className="lab-kicker" style={{ textTransform: "none" }}>
          INTERACTIVE · Lab 1：PC1 — R1 ═ R2 — PC2，静态路由 / 默认路由
        </span>
      </div>
      <div className="lab-controls">
        {L1_PRESETS.map((p) => (
          <button key={p.id} type="button" className={`lab-btn ${pid === p.id ? "lab-btn-on" : ""}`} onClick={() => (setS(p.s), setFrom(p.from), setTo(p.to), setPid(p.id))}>
            {p.label}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gap: ".8em", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", margin: ".6em 0" }}>
        {(["R1", "R2"] as const).map((r) => (
          <div key={r} className="text-[13px]">
            <b>{r} 上的路由</b>
            <select className="lab-select" style={{ display: "block", width: "100%", marginTop: ".3em" }} value={s.routes[r]} onChange={(e) => set({ routes: { ...s.routes, [r]: e.target.value } })}>
              {L1_ROUTE_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
            {s.routes[r] !== "none" && <code style={{ ...mono, fontSize: "12px" }}>{r}(config)# {l1Command(r, s.routes[r])}</code>}
          </div>
        ))}
      </div>
      <div className="lab-controls text-[13px]">
        {Object.keys(s.up).map((k) => (
          <label key={k} style={{ display: "inline-flex", gap: ".3em", alignItems: "center" }}>
            <input type="checkbox" checked={s.up[k as keyof typeof s.up]} onChange={(e) => set({ up: { ...s.up, [k]: e.target.checked } })} />
            {k} no shutdown
          </label>
        ))}
      </div>
      <div className="lab-controls text-[13px]">
        {(["PC1", "PC2"] as const).map((p) => (
          <span key={p} style={{ display: "inline-flex", gap: ".8em" }}>
            <label style={{ display: "inline-flex", gap: ".3em", alignItems: "center" }}>
              <input type="checkbox" checked={s.gwOk[p]} onChange={(e) => set({ gwOk: { ...s.gwOk, [p]: e.target.checked } })} />
              {p} 网关 = {L1[p].gw}
            </label>
            <label style={{ display: "inline-flex", gap: ".3em", alignItems: "center" }}>
              <input type="checkbox" checked={s.firewall[p]} onChange={(e) => set({ firewall: { ...s.firewall, [p]: e.target.checked } })} />
              {p} 防火墙开着
            </label>
          </span>
        ))}
      </div>

      <div style={{ overflowX: "auto" }}>
        <table className="lab-table" style={{ whiteSpace: "nowrap" }}>
          <thead>
            <tr>
              <th>show ip interface brief</th>
              <th>IP-Address</th>
              <th>Status</th>
              <th>Protocol</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            {brief.map((b) => (
              <tr key={b.router + b.iface} className={b.proto === "up" ? "" : "lab-hot"}>
                <td style={mono}>
                  {b.router} {b.iface}
                </td>
                <td style={mono}>{b.ip}</td>
                <td>{b.status}</td>
                <td>{b.proto}</td>
                <td>{b.why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ display: "grid", gap: ".6em", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        {(["R1", "R2"] as const).map((r) => {
          const t = l1Table(s, r) as { rows: { text: string }[]; head: string; missing: boolean };
          return (
            <div key={r}>
              <div className="text-[13px]">
                <b>{r}# show ip route</b>
              </div>
              <div style={pre}>{[t.head, "", ...t.rows.map((x) => x.text)].join("\n")}</div>
              {t.missing && <p className="text-[12px]" style={{ color: "var(--c-warn)" }}>静态路由配了，但 S0/0 不是 up/up，所以没有进路由表（running-config 里还在）。</p>}
            </div>
          );
        })}
      </div>

      <div className="lab-controls">
        <label>
          从{" "}
          <select className="lab-select" value={from} onChange={(e) => setFrom(e.target.value)}>
            {["PC1", "PC2", "R1", "R2"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          ping{" "}
          <select className="lab-select" value={to} onChange={(e) => setTo(e.target.value)}>
            {L1_TARGETS.map((x) => (
              <option key={x.ip} value={x.ip}>
                {x.ip}（{x.id}）
              </option>
            ))}
          </select>
        </label>
      </div>
      <ol className="text-[13px]" style={{ paddingLeft: "1.3em", listStyle: "decimal" }}>
        <li style={{ listStyle: "none", marginLeft: "-1.3em" }}>
          <b>去程（echo request，源 {ping.srcIp}）</b>
        </li>
        {ping.req.hops.map((h, i) => (
          <li key={"q" + i}>{h}</li>
        ))}
        {ping.rep && (
          <>
            <li style={{ listStyle: "none", marginLeft: "-1.3em", marginTop: ".4em" }}>
              <b>回程（echo reply）</b>
            </li>
            {ping.rep.hops.map((h, i) => (
              <li key={"p" + i}>{h}</li>
            ))}
          </>
        )}
      </ol>
      <p className={`lab-decision ${ping.ok ? "lab-forward" : "lab-flood"}`}>
        <b style={mono}>{ping.result}</b>
        <span>{ping.ok ? "去程和回程都有路：两台路由器都要知道对方后面的 LAN。" : "看上面哪一步断了：是去程（没路由、接口没开、防火墙）还是回程（对面路由器不知道怎么回来）。"}</span>
      </p>
    </div>
  );
}

type Cand = { via: string; nbIp: string; outIf: string; total: number; rd: number; path: string; role: string };
type View = { net: string; label: string; connected?: boolean; unreachable?: boolean; fd?: number; cands?: Cand[] };
const ROLE = { successor: "Successor ✓", fs: "Feasible successor（RD < FD）", none: "都不是（RD ≥ FD）" } as Record<string, string>;

// Lab 3: EIGRP composite metric on the worksheet triangle; change bandwidth, shut a link.
export function EigrpMetricLab() {
  const [bw, setBw] = useState<Record<string, number>>(L3_PRESETS[0].bw);
  const [down, setDown] = useState<Record<string, boolean>>({});
  const [router, setRouter] = useState("R1");
  const [pid, setPid] = useState("step5");
  const view = eigrpView(router, bw, down) as View[];
  const fmt = (n: number) => n.toLocaleString("en-US");

  return (
    <div className="lab not-prose">
      <div className="lab-head">
        <span className="lab-kicker" style={{ textTransform: "none" }}>
          INTERACTIVE · Lab 3：EIGRP metric = 256 × (10⁷ / 最小带宽 + 总延迟 / 10)
        </span>
      </div>
      <div className="lab-controls">
        {L3_PRESETS.map((p) => (
          <button key={p.id} type="button" className={`lab-btn ${pid === p.id ? "lab-btn-on" : ""}`} onClick={() => (setBw(p.bw), setDown(p.down as Record<string, boolean>), setPid(p.id))}>
            {p.label}
          </button>
        ))}
      </div>
      <div className="lab-controls text-[13px]">
        {L3_LINKS.map((l) => (
          <span key={l.id} style={{ display: "inline-flex", gap: ".4em", alignItems: "center" }}>
            {l.a}–{l.b}
            <input className="lab-select" style={{ width: "6em" }} type="number" min={1} value={bw[l.id]} onChange={(e) => (setBw({ ...bw, [l.id]: Math.max(1, Number(e.target.value) || 1) }), setPid(""))} /> kbps
            <label style={{ display: "inline-flex", gap: ".2em" }}>
              <input type="checkbox" checked={!!down[l.id]} onChange={(e) => (setDown({ ...down, [l.id]: e.target.checked }), setPid(""))} />
              断开
            </label>
          </span>
        ))}
      </div>
      <div className="lab-controls">
        站在{" "}
        {L3_ROUTERS.map((r) => (
          <button key={r} type="button" className={`lab-btn ${router === r ? "lab-btn-on" : ""}`} onClick={() => setRouter(r)}>
            {r}
          </button>
        ))}
        上看（show ip eigrp topology）
      </div>
      <div style={{ overflowX: "auto" }}>
        <table className="lab-table" style={{ whiteSpace: "nowrap" }}>
          <thead>
            <tr>
              <th>目的网络</th>
              <th>经过邻居</th>
              <th>路径</th>
              <th>总距离（FD 候选）</th>
              <th>RD（邻居报的）</th>
              <th>角色</th>
            </tr>
          </thead>
          <tbody>
            {view.map((v) =>
              v.connected ? (
                <tr key={v.net}>
                  <td style={mono}>{v.label}</td>
                  <td colSpan={5}>直连（C）</td>
                </tr>
              ) : v.unreachable ? (
                <tr key={v.net} className="lab-hot">
                  <td style={mono}>{v.label}</td>
                  <td colSpan={5}>没有任何邻居通告 → 路由表里没有</td>
                </tr>
              ) : (
                v.cands!.map((c, i) => (
                  <tr key={v.net + c.via} className={c.role === "successor" ? "lab-hot" : ""}>
                    {i === 0 && (
                      <td rowSpan={v.cands!.length} style={mono}>
                        {v.label}
                        <br />
                        <span className="text-fg-3">FD = {fmt(v.fd!)}</span>
                      </td>
                    )}
                    <td style={mono}>
                      {c.via} via {c.nbIp}
                    </td>
                    <td>{c.path}</td>
                    <td style={mono}>{fmt(c.total)}</td>
                    <td style={mono}>{fmt(c.rd)}</td>
                    <td>{ROLE[c.role]}</td>
                  </tr>
                ))
              ),
            )}
          </tbody>
        </table>
      </div>
      <div className="text-[13px]">
        <b>{router}# show ip route eigrp</b>
      </div>
      <div style={pre}>
        {view
          .filter((v) => !v.connected && !v.unreachable)
          .flatMap((v) => v.cands!.filter((c) => c.role === "successor").map((c, i) => `${i === 0 ? "D    " + v.net + "/24" : "     " + " ".repeat(v.net.length + 3)} [90/${v.fd}] via ${c.nbIp}, 00:00:12, ${c.outIf}`))
          .join("\n") || "（没有 EIGRP 学来的路由）"}
      </div>
      <p className="text-[12px] text-fg-3">
        假设：Packet Tracer 的默认值，串口延迟 20,000 µs、FastEthernet 带宽 100,000 kbps / 延迟 100 µs；K 值默认（只算带宽和延迟）。每一项先取整再相加。RD 是邻居自己的最佳距离；邻居经过本路由器才到的网络不会通告回来（split horizon）。
      </p>
    </div>
  );
}

type Seg = { dir: string; from: string; to: string; tag: string; mac: string; ip: string; note: string };
type L5 = { ok: boolean; req: Seg[]; rep: Seg[]; where?: string; why: string };

// Lab 5: inter-VLAN routing, legacy vs router-on-a-stick, with common mistakes.
export function InterVlanLab() {
  const [mode, setMode] = useState<"legacy" | "roas">("legacy");
  const [faults, setFaults] = useState<string[]>([]);
  const [pid, setPid] = useState("legacy");
  const r = l5Ping(mode, faults) as L5;
  const cfg = l5Config(mode, faults) as { sw: string[]; r: string[] };
  const toggle = (id: string) => (setFaults(faults.includes(id) ? faults.filter((x) => x !== id) : [...faults, id]), setPid(""));

  return (
    <div className="lab not-prose">
      <div className="lab-head">
        <span className="lab-kicker" style={{ textTransform: "none" }}>
          INTERACTIVE · Lab 5：PC1（VLAN 10）ping PC2（VLAN 20）
        </span>
      </div>
      <div className="lab-controls">
        {L5_PRESETS.map((p) => (
          <button key={p.id} type="button" className={`lab-btn ${pid === p.id ? "lab-btn-on" : ""}`} onClick={() => (setMode(p.mode as "legacy" | "roas"), setFaults(p.faults), setPid(p.id))}>
            {p.label}
          </button>
        ))}
      </div>
      <div className="lab-controls">
        <button type="button" className={`lab-btn ${mode === "legacy" ? "lab-btn-on" : ""}`} onClick={() => (setMode("legacy"), setFaults([]), setPid(""))}>
          Legacy：每个 VLAN 一个路由器接口
        </button>
        <button type="button" className={`lab-btn ${mode === "roas" ? "lab-btn-on" : ""}`} onClick={() => (setMode("roas"), setFaults([]), setPid(""))}>
          Router-on-a-stick：一根 trunk + 子接口
        </button>
      </div>
      <div className="lab-controls text-[13px]">
        故意弄错：
        {L5_FAULTS[mode].map((f) => (
          <label key={f.id} style={{ display: "inline-flex", gap: ".3em", alignItems: "center" }}>
            <input type="checkbox" checked={faults.includes(f.id)} onChange={() => toggle(f.id)} />
            {f.label}
          </label>
        ))}
      </div>
      <div style={{ display: "grid", gap: ".6em", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        <div>
          <div className="text-[13px]">
            <b>S1 配置</b>
          </div>
          <div style={pre}>{cfg.sw.join("\n")}</div>
        </div>
        <div>
          <div className="text-[13px]">
            <b>R1 配置</b>
          </div>
          <div style={pre}>{cfg.r.join("\n")}</div>
        </div>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table className="lab-table" style={{ whiteSpace: "nowrap" }}>
          <thead>
            <tr>
              <th>方向</th>
              <th>这一段</th>
              <th>VLAN 标签</th>
              <th>MAC (S → D)</th>
              <th>IP (S → D)</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            {[...r.req, ...r.rep].map((x, i) => (
              <tr key={i}>
                <td>{x.dir}</td>
                <td>{x.to ? `${x.from} → ${x.to}` : x.from}</td>
                <td>{x.tag}</td>
                <td style={mono}>{x.mac}</td>
                <td style={mono}>{x.ip}</td>
                <td style={{ whiteSpace: "normal", minWidth: "16em" }}>{x.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={`lab-decision ${r.ok ? "lab-forward" : "lab-flood"}`}>
        <b>{r.ok ? "ping 成功" : `在 ${r.where} 断了`}</b>
        <span>{r.why}</span>
      </p>
    </div>
  );
}

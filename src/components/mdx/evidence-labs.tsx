"use client";

import { useState } from "react";
import {
  CLOSURE_FLAGS,
  CLOSURE_ITEMS,
  DQ_DIMS,
  EXPORT_CHECKS,
  EXPORT_FACTS,
  FINDING_FIELDS,
  GROUPINGS,
  PROFILE_PRESETS,
  PROFILE_SOURCE,
  ROUTE_CHOICES,
  closureStatus,
  exportRate,
  groupBy,
  pct,
  profile,
  scoreFinding,
} from "./evidence-logic.mjs";

type Row = { id: number; amount: number; route: string };

const dimColor = (d: string) => (d === "accuracy" ? "var(--c-warn)" : d === "uniqueness" ? "var(--c-extra)" : d === "completeness" ? "var(--accent)" : "var(--c-exam)");

// ISOM 6200 L6 · Slide 12: profile an audit working copy against the source register (four checks + the row-count trap).
export function DataProfileLab() {
  const [rows, setRows] = useState<Row[]>(PROFILE_PRESETS.s12.rows.map((r) => ({ ...r })));
  const r = profile(rows);
  const setRow = (i: number, patch: Partial<Row>) => setRows(rows.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const load = (k: keyof typeof PROFILE_PRESETS) => setRows(PROFILE_PRESETS[k].rows.map((x) => ({ ...x })));

  return (
    <div className="lab not-prose">
      <div className="lab-head">
        <span className="lab-kicker">Interactive · 分析之前先检查审计副本</span>
        <span className="text-[12px] text-fg-3">Slide 12 · Data profiling</span>
      </div>
      <div className="lab-controls">
        {(Object.keys(PROFILE_PRESETS) as (keyof typeof PROFILE_PRESETS)[]).map((k) => (
          <button key={k} className="lab-btn" onClick={() => load(k)}>
            {PROFILE_PRESETS[k].label}
          </button>
        ))}
        <button className="lab-btn" onClick={() => setRows([...rows, { id: 105, amount: 0, route: "AI Assistant" }])}>
          + 加一行
        </button>
      </div>
      <p className="mt-2 text-[13px] text-fg-2">
        来源登记册：{PROFILE_SOURCE.map((s) => `${s.id}（${s.amount}${s.assumed ? "，假设" : ""}）`).join(" · ")}。允许的路由：Human Agent / AI Assistant。改副本里的值，看四项检查怎么变。
      </p>
      <div className="overflow-x-auto">
        <table className="lab-table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Audit copy 金额</th>
              <th>Recorded route</th>
              <th>发现的问题</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((x, i) => (
              <tr key={i} className={r.rowIssues[i].length ? "lab-hot" : undefined}>
                <td>
                  <select className="lab-select" value={x.id} onChange={(e) => setRow(i, { id: Number(e.target.value) })}>
                    {[101, 102, 103, 104, 105].map((id) => (
                      <option key={id} value={id}>
                        {id}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <input type="number" className="lab-select w-[5.5em]" value={x.amount} onChange={(e) => setRow(i, { amount: Number(e.target.value) })} />
                </td>
                <td>
                  <select className="lab-select" value={x.route} onChange={(e) => setRow(i, { route: e.target.value })}>
                    {ROUTE_CHOICES.map((c) => (
                      <option key={c} value={c}>
                        {c || "（空）"}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="text-[12px]">
                  {r.rowIssues[i].length
                    ? r.rowIssues[i].map((p, k) => (
                        <span key={k} className="block" style={{ color: dimColor(p.dim) }}>
                          {DQ_DIMS.find((d) => d.id === p.dim)?.label.split(" · ")[1]}：{p.why}
                        </span>
                      ))
                    : "—"}
                </td>
                <td>
                  <button className="lab-btn" onClick={() => setRows(rows.filter((_, j) => j !== i))} aria-label="删除这一行">
                    ×
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 grid gap-2 text-[13px] sm:grid-cols-2">
        <div className="rounded-lg border border-line px-3 py-2">
          <b>行数对账</b>：副本 {rows.length} 行 · 来源 {PROFILE_SOURCE.length} 条 → {r.rowCountMatch ? "相等 ✓" : "不等 ✗"}
          <span className="block text-[12px] text-fg-3">这一项最容易让人放心，但它查不出重复 + 缺失互相抵消。</span>
        </div>
        {DQ_DIMS.map((d) => {
          const list = r.byDim[d.id];
          return (
            <div key={d.id} className="rounded-lg border border-line px-3 py-2">
              <b style={{ color: list.length ? dimColor(d.id) : "var(--c-tip)" }}>
                {d.label} {list.length ? `✗ ${list.length}` : "✓"}
              </b>
              <span className="block text-[12px] text-fg-3">{d.zh}</span>
              {list.map((p: { why: string }, k: number) => (
                <span key={k} className="block text-[12px]">
                  · {p.why}
                </span>
              ))}
            </div>
          );
        })}
      </div>
      <p className={`lab-decision ${r.clean ? "lab-forward" : "lab-flood"}`}>
        <b>{r.clean ? "可以分析" : "先修正数据，再分析"}</b>
        <span>{r.verdict}</span>
      </p>
    </div>
  );
}

// Slide 10: Alderbrook's initial export — what each reconciliation check catches, and how far equal row totals can mislead.
export function ExportReconcileLab() {
  const [run, setRun] = useState<string[]>([]);
  const [m, setM] = useState(10);
  const [d, setD] = useState(10);
  const s = exportRate({ m, d });
  const F = EXPORT_FACTS;
  const toggle = (id: string) => setRun(run.includes(id) ? run.filter((x) => x !== id) : [...run, id]);

  return (
    <div className="lab not-prose">
      <div className="lab-head">
        <span className="lab-kicker">Interactive · 这份导出能用来验证 95% 吗</span>
        <span className="text-[12px] text-fg-3">Slide 10 · 登记册 {F.register.toLocaleString()} 条 · 导出 {F.rows.toLocaleString()} 行</span>
      </div>
      <p className="mt-2 text-[13px] text-fg-2">逐项点「跑这项检查」，看每一项能发现什么。</p>
      <table className="lab-table">
        <thead>
          <tr>
            <th>检查</th>
            <th>结果</th>
          </tr>
        </thead>
        <tbody>
          {EXPORT_CHECKS.map((c) => {
            const on = run.includes(c.id);
            return (
              <tr key={c.id}>
                <td>
                  <button className={`lab-btn ${on ? "lab-btn-on" : ""}`} onClick={() => toggle(c.id)}>
                    {on ? "✓ 已跑" : "跑这项检查"}
                  </button>{" "}
                  {c.label}
                </td>
                <td className="text-[13px]">
                  {on ? (
                    <>
                      <b style={{ color: c.ok === true ? "var(--c-tip)" : c.ok === false ? "var(--c-warn)" : "var(--c-extra)" }}>{c.result}</b>
                      <span className="block text-[12px] text-fg-3">{c.lesson}</span>
                    </>
                  ) : (
                    <span className="text-fg-3">—</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {run.length === 1 && run[0] === "rows" ? (
        <p className="lab-decision lab-filter">
          <b>只跑了行数对账</b>
          <span>1,000 = 1,000 会让人以为导出完整。再跑其他几项看看。</span>
        </p>
      ) : null}

      <p className="mt-4 text-[13px]">
        <b>如果不检查就直接用这份导出算改后的合规率，会偏多少？</b>（讲义没说缺失和重复的行属于哪个期间；下面两个数是<b>假设</b>，只为看影响范围。修正后的真实结果是 380 / 400。）
      </p>
      <div className="lab-controls text-[13px]">
        <label className="flex items-center gap-1.5">
          缺失的 10 条里，有
          <input type="range" min={0} max={10} value={m} onChange={(e) => setM(Number(e.target.value))} />
          <b>{m}</b> 条是改后的失败请求
        </label>
        <label className="flex items-center gap-1.5">
          重复的 10 行里，有
          <input type="range" min={0} max={10} value={d} onChange={(e) => setD(Number(e.target.value))} />
          <b>{d}</b> 行是改后的合规请求
        </label>
      </div>
      <div className="mt-2 grid gap-2 text-[13px] sm:grid-cols-3">
        <div>
          导出里改后的行数：<b>{s.rows}</b>（登记册 400）
        </div>
        <div>
          导出算出的合规率：<b>{pct(s.rate)}</b>（{s.ok} / {s.rows}）
        </div>
        <div>
          修正后的真实结果：<b>{pct(s.trueRate)}</b>
        </div>
      </div>
      <p className={`lab-decision ${Math.abs(s.rate - s.trueRate) < 0.0005 ? "lab-filter" : "lab-flood"}`}>
        <b>{Math.abs(s.rate - s.trueRate) < 0.0005 ? "这次碰巧一样" : `偏了 ${((s.rate - s.trueRate) * 100).toFixed(1)} 个百分点`}</b>
        <span>
          行数始终是 1,000，但滑块范围内结果在 95.0%–97.5% 之间；反过来（缺的是改后合规、重复的是改后失败）会低到 92.5%。所以不能依赖这份导出：先从同一个保存的 snapshot 取得授权的修正版，逐 ID 对账、按期间和语言核对小计、记录 retry 保留规则，再分析。
        </span>
      </p>
    </div>
  );
}

// Slide 13: the same 400 requests grouped four ways — an average can hide where the failures are.
export function GroupBreakdownLab() {
  const [by, setBy] = useState("all");
  const g = groupBy(by);
  return (
    <div className="lab not-prose">
      <div className="lab-head">
        <span className="lab-kicker">Interactive · 同一批 400 条，换一种分组看</span>
        <span className="text-[12px] text-fg-3">Slide 13 · 路由规则更新后</span>
      </div>
      <div className="lab-controls">
        {GROUPINGS.map((x) => (
          <button key={x.id} className={`lab-btn ${by === x.id ? "lab-btn-on" : ""}`} onClick={() => setBy(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="mt-2 space-y-1.5">
        {g.rows.map((x) => (
          <div key={x.key} className="grid grid-cols-[7em_1fr_auto] items-center gap-2 text-[13px]">
            <span>{x.name}</span>
            <span className="relative block h-4 overflow-hidden rounded" style={{ background: "color-mix(in oklab, var(--c-warn) 35%, transparent)" }}>
              <span className="absolute inset-y-0 left-0 block" style={{ width: `${x.rate * 100}%`, background: "var(--accent)" }} />
            </span>
            <span className="whitespace-nowrap text-right font-mono" style={{ color: x.rate < 1 ? "var(--c-warn)" : undefined }}>
              {x.ok}/{x.n} · {pct(x.rate, 0)}
            </span>
          </div>
        ))}
      </div>
      <p className={`lab-decision ${by === "all" ? "lab-filter" : "lab-flood"}`}>
        <b>{by === "all" ? "平均数" : "失败在哪里"}</b>
        <span>{g.msg}</span>
      </p>
      <p className="mt-2 text-[12px] text-fg-3">
        长条的实色部分 = 符合政策的路由，剩下的部分 = 失败（AI 先给了个案建议）。两个半段每种语言的请求数一样（英 120 · 粤 40 · 普 40），但请求的类型和运行条件可能不同——这正是要比较的地方。
      </p>
    </div>
  );
}

// Slides 17 & 20: pick one statement per report field; see which ones the evidence supports.
export function FindingBuilderLab() {
  const [picks, setPicks] = useState<Record<string, string>>({});
  const s = scoreFinding(picks);
  return (
    <div className="lab not-prose">
      <div className="lab-head">
        <span className="lab-kicker">Interactive · 写一条证据撑得住的 finding</span>
        <span className="text-[12px] text-fg-3">Slides 17、20 · Alderbrook 审计报告</span>
      </div>
      <p className="mt-2 text-[13px] text-fg-2">每一栏选一句你会写进报告的话。选完会告诉你这句话有没有越过证据。</p>
      {FINDING_FIELDS.map((f) => {
        const pick = f.options.find((o) => o.id === picks[f.id]);
        return (
          <div key={f.id} className="mt-3">
            <b className="text-[13px]">{f.label}</b>
            <div className="mt-1 space-y-1">
              {f.options.map((o) => {
                const on = picks[f.id] === o.id;
                return (
                  <button
                    key={o.id}
                    className={`lab-btn block w-full text-left ${on ? "lab-btn-on" : ""}`}
                    style={on ? { borderColor: o.ok ? "var(--c-tip)" : "var(--c-warn)", color: o.ok ? "var(--c-tip)" : "var(--c-warn)" } : undefined}
                    onClick={() => setPicks({ ...picks, [f.id]: o.id })}
                  >
                    {o.text}
                  </button>
                );
              })}
            </div>
            {pick ? (
              <p className="mt-1 text-[12px]" style={{ color: pick.ok ? "var(--c-tip)" : "var(--c-warn)" }}>
                {pick.ok ? "✓ 有证据支持：" : "✗ 越过了证据："}
                {pick.why}
              </p>
            ) : null}
          </div>
        );
      })}
      {s.done === s.total ? (
        <>
          <p className={`lab-decision ${s.good === s.total ? "lab-forward" : "lab-flood"}`}>
            <b>
              {s.good} / {s.total} 栏有证据支持
            </b>
            <span>{s.good === s.total ? "这就是 Slide 31 说的：Report what the evidence supports。" : "红色的那几栏要改：要么编了标准，要么把未知写成了事实，要么越过了管理层和审计的分工。"}</span>
          </p>
          <div className="mt-2 rounded-lg border border-line px-3 py-2 text-[13px]">
            <b>你的报告草稿</b>
            {s.rows.map((r) => (
              <p key={r.field.id} className="mt-1" style={{ color: r.pick?.ok ? undefined : "var(--c-warn)" }}>
                <b>{r.field.label.split("（")[0]}：</b>
                {r.pick?.text}
              </p>
            ))}
          </div>
        </>
      ) : (
        <p className="mt-3 text-[12px] text-fg-3">
          还有 {s.total - s.done} 栏没选。
          <button className="lab-btn ml-2" onClick={() => setPicks(Object.fromEntries(FINDING_FIELDS.map((f) => [f.id, f.options.find((o) => o.ok)!.id])))}>
            直接看参考答案
          </button>
        </p>
      )}
    </div>
  );
}

// Slides 18–19: management reports DONE; audit decides whether the agreed closure conditions are met.
export function ActionClosureLab() {
  const [have, setHave] = useState<string[]>([]);
  const [flags, setFlags] = useState<string[]>([]);
  const r = closureStatus(have, flags);
  const tog = (list: string[], set: (x: string[]) => void, id: string) => set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  return (
    <div className="lab not-prose">
      <div className="lab-head">
        <span className="lab-kicker">Interactive · ticket 是 DONE，能关闭这项 action 吗</span>
        <span className="text-[12px] text-fg-3">Slides 18–19</span>
      </div>
      <p className="mt-2 text-[13px]">
        <b>管理层报告</b>：Service Director 接受 20 条失败，把修正 ticket 标为 <b>DONE</b>。勾选审计拿到的证据：
      </p>
      <table className="lab-table">
        <thead>
          <tr>
            <th>阶段</th>
            <th>审计核实的证据</th>
          </tr>
        </thead>
        <tbody>
          {CLOSURE_ITEMS.map((i) => (
            <tr key={i.id}>
              <td className="whitespace-nowrap">{i.group}</td>
              <td>
                <label className="flex items-start gap-1.5">
                  <input type="checkbox" className="mt-1" checked={have.includes(i.id)} onChange={() => tog(have, setHave, i.id)} />
                  <span>{i.label}</span>
                </label>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="lab-controls text-[13px]">
        {CLOSURE_FLAGS.map((f) => (
          <label key={f.id} className="flex items-center gap-1.5">
            <input type="checkbox" checked={flags.includes(f.id)} onChange={() => tog(flags, setFlags, f.id)} />
            {f.label}
          </label>
        ))}
      </div>
      <p className={`lab-decision lab-${r.tone}`}>
        <b>{r.status}</b>
        <span>{r.why}</span>
      </p>
      {r.notes.map((n) => (
        <p key={n} className="lab-decision lab-filter">
          <b>独立性</b>
          <span>{n}</span>
        </p>
      ))}
    </div>
  );
}

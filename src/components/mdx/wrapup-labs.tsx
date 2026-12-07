"use client";

import { useState } from "react";
import {
  EXAM_TYPES,
  FLOW_DEFAULT,
  FLOW_MODELS,
  FLOW_STEPS,
  LEV_DEFAULT,
  LEV_PRESETS,
  flowTotals,
  flowVerdict,
  fmtInt,
  fmtPct1,
  fmtSigned,
  fmtUsdK,
  leverage,
  leverageVerdict,
  pctChange,
} from "./wrapup-logic.mjs";

const chip = (on: boolean) => `lab-btn ${on ? "lab-btn-on" : ""}`;

function Head({ children }: { children: React.ReactNode }) {
  return (
    <div className="lab-head">
      <span className="lab-kicker" style={{ textTransform: "none" }}>
        INTERACTIVE · {children}
      </span>
    </div>
  );
}

function Num({ value, step, min = 0, max, onChange, width = "5.5em" }: { value: number; step: number; min?: number; max?: number; onChange: (v: number) => void; width?: string }) {
  return (
    <input
      type="number"
      step={step}
      min={min}
      max={max}
      value={value}
      onChange={(e) => {
        const v = Number(e.target.value);
        onChange(Math.min(max ?? Infinity, Math.max(min, Number.isFinite(v) ? v : 0)));
      }}
      className="lab-select px-2 py-1 text-[13px]"
      style={{ width }}
    />
  );
}

function Slider({ label, value, min, max, step = 1, onChange, show }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; show?: string }) {
  return (
    <label className="flex items-center gap-2 text-[13px]">
      <span style={{ width: 150, flexShrink: 0 }}>{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} style={{ flex: 1, minWidth: 50, accentColor: "var(--accent)" }} />
      <b style={{ width: 54, flexShrink: 0, textAlign: "right" }}>{show ?? value}</b>
    </label>
  );
}

// ---------- BMW Exhibit 8 ----------

type Step = { pt: number; wt: number; q: number };
const STEP_COLORS = ["var(--accent, #2563eb)", "var(--c-exam, #c53030)", "var(--c-tip, #2f855a)", "var(--fg-3, #888)"];

export function FlowEconomicsLab() {
  const [startId, setStartId] = useState("om1");
  const [mine, setMine] = useState<Step[]>(FLOW_MODELS[1].steps.map((s) => ({ ...s })));
  const [opts, setOpts] = useState(FLOW_DEFAULT);
  const models = [...FLOW_MODELS, { id: "mine", label: "我的设计", steps: mine }];
  const totals = models.map((m) => flowTotals(m.steps, opts));
  const base = totals[0];
  const v = flowVerdict(totals[3], base);
  const setCell = (i: number, k: keyof Step, val: number) => setMine((s) => s.map((row, j) => (j === i ? { ...row, [k]: val } : row)));

  // Stacked bars of waiting time (days) per step.
  const W = 560, rowH = 26, L = 128, R = 44, T = 6;
  const H = T + models.length * (rowH + 8) + 18;
  const maxWt = Math.max(100, ...totals.map((t) => t.wt));
  const sx = (d: number) => (d / maxWt) * (W - L - R);

  return (
    <div className="lab not-prose">
      <Head>BMW Exhibit 8：只加速一个步骤 vs 重新设计整条流程（案例作者的示意数字）</Head>
      <div className="lab-controls">
        <span className="text-[13px]">「我的设计」从这里开始改：</span>
        {FLOW_MODELS.map((m) => (
          <button key={m.id} type="button" className={chip(startId === m.id)} onClick={() => { setStartId(m.id); setMine(m.steps.map((s) => ({ ...s }))); }}>
            {m.label}
          </button>
        ))}
      </div>
      <div className="lab-controls text-[13px]">
        <label className="flex items-center gap-1.5">每年执行次数 <Num value={opts.runs} step={100} onChange={(x) => setOpts((o) => ({ ...o, runs: x }))} /></label>
        <label className="flex items-center gap-1.5">一个全职员工每年工时（假设）<Num value={opts.fteHours} step={50} min={1} onChange={(x) => setOpts((o) => ({ ...o, fteHours: x }))} /></label>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table className="lab-table">
          <thead>
            <tr><th>我的设计：步骤</th><th>处理时间 PT（分钟）</th><th>等待 WT（天）</th><th>质量 Q（%）</th><th>有效处理时间 = PT ÷ Q</th></tr>
          </thead>
          <tbody>
            {mine.map((s, i) => (
              <tr key={i}>
                <th>{FLOW_STEPS[i]}</th>
                <td><Num value={s.pt} step={100} onChange={(x) => setCell(i, "pt", x)} /></td>
                <td><Num value={s.wt} step={1} onChange={(x) => setCell(i, "wt", x)} /></td>
                <td><Num value={s.q} step={1} min={1} max={100} onChange={(x) => setCell(i, "q", x)} /></td>
                <td className="font-mono">{fmtInt(totals[3].per[i].eff)} 分钟</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table className="lab-table">
          <thead>
            <tr><th>每次询价</th>{models.map((m) => <th key={m.id}>{m.label}</th>)}</tr>
          </thead>
          <tbody>
            <tr><th>处理时间合计</th>{totals.map((t, i) => <td key={i} className="font-mono">{fmtInt(t.pt)} 分钟</td>)}</tr>
            <tr><th>有效处理时间（含返工）</th>{totals.map((t, i) => <td key={i} className="font-mono">{t.effHours.toFixed(1)} 小时 <span className="text-fg-3">{i ? fmtSigned(pctChange(t.eff, base.eff)) : ""}</span></td>)}</tr>
            <tr><th>等待时间合计（周期）</th>{totals.map((t, i) => <td key={i} className="font-mono">{t.wt} 天 <span className="text-fg-3">{i ? fmtSigned(pctChange(t.wt, base.wt)) : ""}</span></td>)}</tr>
            <tr><th>等得最久的步骤</th>{totals.map((t, i) => <td key={i}>{FLOW_STEPS[t.bottleneck]}</td>)}</tr>
            <tr><th>每年工时（× 执行次数）</th>{totals.map((t, i) => <td key={i} className="font-mono">{fmtInt(t.yearHours)} 小时</td>)}</tr>
            <tr><th>约合全职人数（假设）</th>{totals.map((t, i) => <td key={i} className="font-mono">{t.fte === null ? "—" : t.fte.toFixed(0)}</td>)}</tr>
          </tbody>
        </table>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W, height: "auto", marginTop: 8 }} role="img" aria-label="每个模式下各步骤的等待天数">
        {models.map((m, r) => {
          let x = L;
          const y = T + r * (rowH + 8);
          return (
            <g key={m.id}>
              <text x={L - 6} y={y + rowH / 2 + 4} fontSize={11} textAnchor="end" fill="var(--fg, #222)">{m.label}</text>
              {m.steps.map((s, i) => {
                const w = sx(s.wt);
                const el = <rect key={i} x={x} y={y} width={Math.max(0, w)} height={rowH} fill={STEP_COLORS[i]} opacity={0.75} />;
                x += w;
                return el;
              })}
              <text x={x + 4} y={y + rowH / 2 + 4} fontSize={11} fill="var(--fg-3, #888)">{totals[r].wt} 天</text>
            </g>
          );
        })}
        {FLOW_STEPS.map((s, i) => (
          <g key={s}>
            <rect x={L + i * 108} y={H - 12} width={10} height={10} fill={STEP_COLORS[i]} opacity={0.75} />
            <text x={L + i * 108 + 14} y={H - 3} fontSize={10} fill="var(--fg-3, #888)">{s}</text>
          </g>
        ))}
      </svg>

      <p className={`lab-decision ${pctChange(totals[3].wt, base.wt) <= -40 ? "lab-forward" : "lab-flood"}`}>
        <b>我的设计 vs 现状：{v.head}</b>
        <span>{v.body}</span>
      </p>
    </div>
  );
}

// ---------- McKinsey: pricing × productivity ----------

type Lev = typeof LEV_DEFAULT;

export function LeverageLab() {
  const [presetId, setPresetId] = useState(LEV_PRESETS[0].id);
  const [x, setX] = useState<Lev>(LEV_PRESETS[0].x as Lev);
  const r = leverage(x);
  const v = leverageVerdict(r);
  const preset = LEV_PRESETS.find((p) => p.id === presetId);
  const set = <K extends keyof Lev>(k: K, val: Lev[K]) => {
    setPresetId("custom");
    setX((s) => ({ ...s, [k]: val }));
  };
  const rows: [string, (s: typeof r.base) => string][] = [
    ["收入", (s) => fmtUsdK(s.rev)],
    ["交付成本（含工具费）", (s) => fmtUsdK(s.cost)],
    ["利润", (s) => fmtUsdK(s.profit)],
    ["利润率", (s) => fmtPct1(s.margin)],
    ["初级顾问总工时", (s) => `${fmtInt(s.jHours)} 小时`],
    ["其中：研究、综合、起草", (s) => `${fmtInt(s.grunt)} 小时`],
    ["其中：分析、客户、解决问题", (s) => `${fmtInt(s.judgment)} 小时`],
  ];

  return (
    <div className="lab not-prose">
      <Head>Lilli 省下 30% 的研究和综合时间：按什么收费决定谁拿到好处（一个示意项目，除 30% 外都是假设）</Head>
      <div className="lab-controls">
        {LEV_PRESETS.map((p) => (
          <button key={p.id} type="button" className={chip(presetId === p.id)} onClick={() => { setPresetId(p.id); setX(p.x as Lev); }}>
            {p.label}
          </button>
        ))}
      </div>
      {preset && <p className="mt-1 text-[12.5px] text-fg-3">{preset.note}</p>}

      <div className="lab-controls">
        <span className="text-[13px]">收费方式：</span>
        <button type="button" className={chip(x.pricing === "hourly")} onClick={() => set("pricing", "hourly")}>按小时（人头 × 费率）</button>
        <button type="button" className={chip(x.pricing === "fixed")} onClick={() => set("pricing", "fixed")}>按项目固定费用</button>
      </div>
      <div className="mt-2 grid gap-1 sm:grid-cols-2">
        <Slider label="Lilli 能碰到的初级工时" value={x.touch} min={0} max={100} step={5} onChange={(val) => set("touch", val)} show={`${x.touch}%`} />
        <Slider label="这部分省下的时间（案例 30%）" value={x.save} min={0} max={80} step={5} onChange={(val) => set("save", val)} show={`${x.save}%`} />
        <Slider label="省下的时间投回分析" value={x.reinvest} min={0} max={100} step={10} onChange={(val) => set("reinvest", val)} show={`${x.reinvest}%`} />
        <Slider label="客户要求降价（固定费用）" value={x.discount} min={0} max={40} step={5} onChange={(val) => set("discount", val)} show={x.pricing === "fixed" ? `${x.discount}%` : "—"} />
      </div>

      <table className="lab-table">
        <thead>
          <tr><th>一个项目</th><th>不用 Lilli</th><th>用 Lilli</th></tr>
        </thead>
        <tbody>
          {rows.map(([label, f]) => (
            <tr key={label}><th>{label}</th><td className="font-mono">{f(r.base)}</td><td className="font-mono">{f(r.now)}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="text-[11.5px] text-fg-3">
        假设：初级 {fmtInt(x.jHours)} 小时（成本 ${x.jCost} / 收费 ${x.jRate}）、合伙人和项目经理 {fmtInt(x.sHours)} 小时（${x.sCost} / ${x.sRate}）、工具费 {fmtUsdK(x.tool)}；固定费用 = 不用 Lilli 时按小时算出的收入。
      </p>

      <p className={`lab-decision ${r.now.profit >= r.base.profit ? "lab-forward" : "lab-flood"}`}>
        <b>{v.head}</b>
        <span>{v.body}</span>
      </p>
    </div>
  );
}

// ---------- Exam planner ----------

export function ExamPlanner() {
  const [id, setId] = useState(EXAM_TYPES[0].id);
  const t = EXAM_TYPES.find((e) => e.id === id) ?? EXAM_TYPES[0];
  return (
    <div className="lab not-prose">
      <Head>考场速查：看到这种题 → 用哪个框架、按什么顺序写、引用哪个案例</Head>
      <div className="lab-controls">
        {EXAM_TYPES.map((e) => (
          <button key={e.id} type="button" className={chip(id === e.id)} onClick={() => setId(e.id)}>
            {e.label}
          </button>
        ))}
      </div>
      <table className="lab-table">
        <tbody>
          <tr><th style={{ width: 110 }}>课程模块</th><td>{t.module}</td></tr>
          <tr><th>题目信号</th><td>{t.signals}</td></tr>
          <tr><th>框架</th><td><b>{t.framework}</b></td></tr>
          <tr>
            <th>答题顺序</th>
            <td>
              <ol style={{ margin: 0, paddingLeft: "1.2em", listStyle: "decimal" }}>
                {t.steps.map((s) => <li key={s}>{s}</li>)}
              </ol>
            </td>
          </tr>
          <tr>
            <th>引用的案例</th>
            <td>{t.cases.map(([c, why]) => <div key={c}><b>{c}</b>：{why}</div>)}</td>
          </tr>
          <tr><th>常见丢分点</th><td>{t.pitfalls}</td></tr>
          <tr><th>英文开头</th><td style={{ fontStyle: "italic" }}>{t.template}</td></tr>
        </tbody>
      </table>
    </div>
  );
}

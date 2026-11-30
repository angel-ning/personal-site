"use client";

import { useState } from "react";
import { ROSI_DEFAULT, ROSI_PRESETS, TRAJ_DEFAULT, TRAJ_PRESETS, TRAJ_YEARS, fmtPct, fmtUsd, rosi, trajVerdict, trajectories } from "./disrupt-logic.mjs";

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

function Slider({ label, value, min, max, step = 1, onChange, show }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; show?: string }) {
  return (
    <label className="flex items-center gap-2 text-[13px]">
      <span style={{ width: 118, flexShrink: 0 }}>{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} style={{ flex: 1, minWidth: 50, accentColor: "var(--accent)" }} />
      <b style={{ width: 54, flexShrink: 0, textAlign: "right" }}>{show ?? value}</b>
    </label>
  );
}

// ---------- Disruption trajectories (Slides 19–23) ----------

type TrajInputs = typeof TRAJ_DEFAULT;

const LINE_STYLE: Record<string, { color: string; dash?: string }> = {
  inc: { color: "var(--fg, #222)" },
  main: { color: "var(--fg, #222)", dash: "6 4" },
  ent: { color: "var(--accent, #2563eb)" },
  new: { color: "var(--accent, #2563eb)", dash: "6 4" },
};

export function DisruptionLab() {
  const [presetId, setPresetId] = useState(TRAJ_PRESETS[0].id);
  const [x, setX] = useState<TrajInputs>(TRAJ_DEFAULT);
  const r = trajectories(x);
  const v = trajVerdict(r);
  const preset = TRAJ_PRESETS.find((p) => p.id === presetId);
  const set = (k: keyof TrajInputs, val: number) => {
    setPresetId("custom");
    setX((s) => ({ ...s, [k]: val }));
  };

  // Log-scale chart: 1 MB to 10,000 MB, 1975–1995.
  const W = 560, H = 300, L = 46, R = 12, T = 12, B = 30;
  const px = (year: number) => L + ((year - TRAJ_YEARS.from) / (TRAJ_YEARS.to - TRAJ_YEARS.from)) * (W - L - R);
  const py = (mb: number) => T + (1 - Math.log10(Math.min(Math.max(mb, 1), 10000)) / 4) * (H - T - B);
  const path = (values: (number | null)[]) =>
    values
      .map((val, i) => (val === null || val > 10000 ? null : `${px(r.years[i]).toFixed(1)},${py(val).toFixed(1)}`))
      .filter(Boolean)
      .map((p, i) => `${i === 0 ? "M" : "L"}${p}`)
      .join(" ");
  const crossX = r.invade !== null ? px(r.invade) : null;
  const crossY = r.invade !== null ? py(x.mainStart * Math.pow(1 + x.mainGrowth / 100, r.invade - x.mainYear)) : null;

  return (
    <div className="lab not-prose">
      <Head>技术供给 vs 市场需求：新技术什么时候「够用」（Slides 19–23，起点为目测假设）</Head>
      <div className="lab-controls">
        {TRAJ_PRESETS.map((p) => (
          <button key={p.id} type="button" className={chip(presetId === p.id)} onClick={() => { setPresetId(p.id); setX(p.x); }}>
            {p.label}
          </button>
        ))}
      </div>
      {preset && <p className="mt-1 text-[12.5px] text-fg-3">{preset.note}</p>}

      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", maxWidth: W, height: "auto", marginTop: 8 }} role="img" aria-label="硬盘容量供给和需求轨迹（对数坐标）">
        {[1, 10, 100, 1000, 10000].map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={py(t)} y2={py(t)} stroke="var(--line, #e5e5e5)" />
            <text x={L - 6} y={py(t) + 4} fontSize={10} textAnchor="end" fill="var(--fg-3, #888)">{t.toLocaleString("en-US")}</text>
          </g>
        ))}
        {[1975, 1980, 1985, 1990, 1995].map((y) => (
          <text key={y} x={px(y)} y={H - 10} fontSize={10} textAnchor="middle" fill="var(--fg-3, #888)">{y}</text>
        ))}
        <text x={12} y={T + 4} fontSize={10} fill="var(--fg-3, #888)" transform={`rotate(-90 12 ${T + 4})`} textAnchor="end">容量 MB（对数）</text>
        {r.lines.map((l) => (
          <path key={l.id} d={path(l.values)} fill="none" stroke={LINE_STYLE[l.id].color} strokeWidth={2} strokeDasharray={LINE_STYLE[l.id].dash} />
        ))}
        {crossX !== null && crossY !== null && <circle cx={crossX} cy={crossY} r={8} fill="none" stroke="var(--c-exam, #c53030)" strokeWidth={2} />}
      </svg>
      <p className="text-[11.5px] text-fg-3">
        黑实线 = 8 英寸硬盘 · 黑虚线 = 小型机需求 · 蓝实线 = 5.25 英寸硬盘 · 蓝虚线 = 台式 PC 需求 · 红圈 = 5.25 英寸追上小型机需求
      </p>

      <div className="mt-2 grid gap-1 sm:grid-cols-2">
        <Slider label="8 英寸技术进步 / 年" value={x.incGrowth} min={5} max={80} onChange={(val) => set("incGrowth", val)} show={`${x.incGrowth}%`} />
        <Slider label="小型机需求增长 / 年" value={x.mainGrowth} min={5} max={80} onChange={(val) => set("mainGrowth", val)} show={`${x.mainGrowth}%`} />
        <Slider label="5.25 英寸技术进步 / 年" value={x.entGrowth} min={5} max={80} onChange={(val) => set("entGrowth", val)} show={`${x.entGrowth}%`} />
        <Slider label="PC 需求增长 / 年" value={x.newGrowth} min={5} max={80} onChange={(val) => set("newGrowth", val)} show={`${x.newGrowth}%`} />
        <Slider label="5.25 英寸 1980 年起点" value={x.entStart} min={1} max={40} onChange={(val) => set("entStart", val)} show={`${x.entStart} MB`} />
        <Slider label="小型机需求 1978 年起点" value={x.mainStart} min={5} max={60} onChange={(val) => set("mainStart", val)} show={`${x.mainStart} MB`} />
      </div>

      <p className={`lab-decision ${v.tone === "flood" ? "lab-flood" : "lab-forward"}`}>
        <b>{v.head}</b>
        <span>{v.body}</span>
      </p>
    </div>
  );
}

// ---------- SLE / ALE / ROSI (IT Security Slide 24) ----------

type RosiInputs = typeof ROSI_DEFAULT;

function Num({ label, value, step, onChange, suffix }: { label: string; value: number; step: number; onChange: (v: number) => void; suffix?: string }) {
  return (
    <label className="flex items-center gap-1.5 text-[13px]">
      {label}
      <input type="number" step={step} min={0} value={value} onChange={(e) => onChange(Math.max(0, Number(e.target.value)))} className="lab-select w-[7.5em] px-2 py-1 text-[13px]" />
      {suffix && <span className="text-fg-3">{suffix}</span>}
    </label>
  );
}

export function RosiLab() {
  const [presetId, setPresetId] = useState(ROSI_PRESETS[0].id);
  const [x, setX] = useState<RosiInputs>(ROSI_DEFAULT);
  const r = rosi(x);
  const preset = ROSI_PRESETS.find((p) => p.id === presetId);
  const set = (k: keyof RosiInputs, val: number) => {
    setPresetId("custom");
    setX((s) => ({ ...s, [k]: val }));
  };
  const good = r.rosi !== null && r.rosi > 0;

  return (
    <div className="lab not-prose">
      <Head>Put a number on the risk：SLE → ALE → ROSI（IT Security Slide 24）</Head>
      <div className="lab-controls">
        {ROSI_PRESETS.map((p) => (
          <button key={p.id} type="button" className={chip(presetId === p.id)} onClick={() => { setPresetId(p.id); setX(p.x); }}>
            {p.label}
          </button>
        ))}
      </div>
      {preset && <p className="mt-1 text-[12.5px] text-fg-3">{preset.note}</p>}

      <div className="lab-controls">
        <Num label="每天停机损失" value={x.perDay} step={50000} onChange={(v) => set("perDay", v)} suffix="US$" />
        <Num label="停机天数" value={x.days} step={1} onChange={(v) => set("days", v)} />
        <Num label="应对和法律费用" value={x.response} step={50000} onChange={(v) => set("response", v)} suffix="US$" />
      </div>
      <div className="lab-controls">
        <Num label="ARO 最可能" value={x.aro} step={0.05} onChange={(v) => set("aro", v)} suffix="次/年" />
        <Num label="ARO 区间：低" value={x.aroLow} step={0.05} onChange={(v) => set("aroLow", v)} />
        <Num label="高" value={x.aroHigh} step={0.05} onChange={(v) => set("aroHigh", v)} />
      </div>
      <div className="lab-controls">
        <Num label="控制措施年成本" value={x.control} step={10000} onChange={(v) => set("control", v)} suffix="US$" />
        <Num label="措施能避免的损失比例" value={x.effect} step={10} onChange={(v) => set("effect", Math.min(100, v))} suffix="%" />
      </div>

      <table className="lab-table">
        <tbody>
          <tr><th>SLE = 停机损失 + 应对费用</th><td className="font-mono">{fmtUsd(x.perDay)} × {x.days} + {fmtUsd(x.response)} = <b>{fmtUsd(r.sle)}</b></td></tr>
          <tr><th>ALE = SLE × ARO</th><td className="font-mono">{fmtUsd(r.sle)} × {x.aro} = <b>{fmtUsd(r.ale)}</b> / 年</td></tr>
          <tr><th>避免的损失 = ALE × 有效性</th><td className="font-mono">{fmtUsd(r.ale)} × {x.effect}% = <b>{fmtUsd(r.avoided)}</b> / 年</td></tr>
          <tr><th>ROSI = (避免的损失 − 成本) ÷ 成本</th><td className="font-mono">({fmtUsd(r.avoided)} − {fmtUsd(x.control)}) ÷ {fmtUsd(x.control)} = <b>{fmtPct(r.rosi)}</b></td></tr>
          <tr><th>ARO 区间对应的 ROSI</th><td className="font-mono">ARO {x.aroLow} → {fmtPct(r.low)}　·　ARO {x.aroHigh} → {fmtPct(r.high)}</td></tr>
          <tr><th>回本的 ARO</th><td className="font-mono">{r.breakEvenAro === null ? "—" : `${r.breakEvenAro.toFixed(3)} 次/年（约 ${(1 / r.breakEvenAro).toFixed(0)} 年一次）`}</td></tr>
        </tbody>
      </table>

      <p className={`lab-decision ${good ? "lab-forward" : "lab-flood"}`}>
        <b>{good ? `按最可能的 ARO，这笔投资回报约 ${fmtPct(r.rosi)}` : "按最可能的 ARO，避免的损失低于措施成本"}</b>
        <span>
          {r.low !== null && r.high !== null && (r.low > 0) !== (r.high > 0)
            ? "但 ARO 区间两端的结论相反：结论取决于你对发生频率的估计，要把区间和假设一起交给决策者。"
            : "ARO 区间两端结论一致，结论对频率估计不敏感。"}
          这里没算的：声誉、监管罚款和客户流失（课件说这些「resist pricing」，要单独判断）。
        </span>
      </p>
    </div>
  );
}

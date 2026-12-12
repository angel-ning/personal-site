"use client";

import { useState } from "react";
import { GROUP_PRESETS, ROUTE_PRESETS, groupPeriod, practiceQuestion, ratePct, routeRates } from "./rate-logic.mjs";

type Counts = { tp: number; fn: number; fp: number; tn: number };
type Cell = { ok: number; n: number };

const num = (v: string, min = 0) => Math.max(min, Math.floor(Number(v) || 0));

// ISOM 6200 final review: FP / FN rate denominators, a practice generator, and the group × period table.
export function RateLab({ start = "route" }: { start?: "route" | "group" }) {
  const [tab, setTab] = useState<"route" | "group">(start);
  return (
    <div className="lab not-prose">
      <div className="lab-head">
        <span className="lab-kicker">Interactive · 比例算对分母</span>
        <span className="text-[12px] text-fg-3">选择题里的计算几乎都在考「除以谁」</span>
      </div>
      <div className="lab-controls">
        <button type="button" className={`lab-btn ${tab === "route" ? "lab-btn-on" : ""}`} onClick={() => setTab("route")}>
          ① 误报率 / 漏报率
        </button>
        <button type="button" className={`lab-btn ${tab === "group" ? "lab-btn-on" : ""}`} onClick={() => setTab("group")}>
          ② 按组 × 期间拆开
        </button>
      </div>
      {tab === "route" ? <RoutePart /> : <GroupPart />}
    </div>
  );
}

function RoutePart() {
  const [pi, setPi] = useState(0);
  const [c, setC] = useState<Counts>({ ...ROUTE_PRESETS[0].counts });
  const [qi, setQi] = useState(0);
  const [guess, setGuess] = useState("");
  const [shown, setShown] = useState(false);
  const p = ROUTE_PRESETS[pi];
  const r = routeRates(c);
  const q = practiceQuestion(qi);
  const g = Number(guess);
  const correct = guess.trim() !== "" && q.answer !== null && Math.abs(g / 100 - q.answer) < 0.0015;

  const load = (i: number) => {
    setPi(i);
    setC({ ...ROUTE_PRESETS[i].counts });
  };
  const box = (k: keyof Counts, title: string, sub: string, bad: boolean) => (
    <td style={{ background: bad ? "color-mix(in oklab, var(--c-warn, #d97706) 12%, transparent)" : undefined }}>
      <b>{title}</b>
      <span className="block text-[12px] text-fg-3">{sub}</span>
      <input type="number" min={0} value={c[k]} onChange={(e) => setC({ ...c, [k]: num(e.target.value) })} className="lab-select mt-1 w-20" />
    </td>
  );

  return (
    <>
      <div className="lab-controls">
        {ROUTE_PRESETS.map((x, i) => (
          <button key={x.id} type="button" className={`lab-btn ${i === pi ? "lab-btn-on" : ""}`} onClick={() => load(i)}>
            {x.label}
          </button>
        ))}
      </div>
      <table className="lab-table">
        <thead>
          <tr>
            <th>按政策应该 ↓ ／ 服务实际 →</th>
            <th>送给人工（positive）</th>
            <th>留给 AI（negative）</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>{p.pos}（{r.pos}）</th>
            {box("tp", "TP", "该送，送了", false)}
            {box("fn", "FN 漏报", "该送，没送", true)}
          </tr>
          <tr>
            <th>{p.neg}（{r.neg}）</th>
            {box("fp", "FP 误报", "不用送，送了", true)}
            {box("tn", "TN", "不用送，没送", false)}
          </tr>
        </tbody>
      </table>
      <table className="lab-table">
        <thead>
          <tr>
            <th>指标</th>
            <th>公式（分母 = 「应该」那一行）</th>
            <th>结果</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <b>误报率 FPR</b>
            </td>
            <td className="font-mono text-[12px]">
              FP ÷ (FP + TN) = {c.fp} ÷ {r.neg}
            </td>
            <td className="font-mono">{ratePct(r.fpr)}</td>
          </tr>
          <tr>
            <td>
              <b>漏报率 FNR</b>
            </td>
            <td className="font-mono text-[12px]">
              FN ÷ (FN + TP) = {c.fn} ÷ {r.pos}
            </td>
            <td className="font-mono">{ratePct(r.fnr)}</td>
          </tr>
          <tr>
            <td>整体准确率</td>
            <td className="font-mono text-[12px]">
              (TP + TN) ÷ N = {c.tp + c.tn} ÷ {r.n}
            </td>
            <td className="font-mono">{ratePct(r.acc)}</td>
          </tr>
          {r.traps.map((t) => (
            <tr key={t.label}>
              <td className="text-fg-3">✗ 陷阱：{t.label}</td>
              <td className="text-[12px] text-fg-3">{t.why}</td>
              <td className="font-mono text-fg-3">{ratePct(t.value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="lab-decision">{p.note}</div>

      <div className="mt-3 rounded-lg border border-border p-3">
        <div className="mb-1 text-[12px] font-semibold text-fg-2">练一题（第 {qi + 1} 题）</div>
        <p className="text-[13.5px]">
          {q.stem} <b>{q.wording}</b> 是多少？
        </p>
        <div className="lab-controls">
          <input type="number" step="0.1" value={guess} onChange={(e) => setGuess(e.target.value)} className="lab-select w-24" placeholder="%" />
          <span className="text-[12px] text-fg-2">%</span>
          <button type="button" className="lab-btn" onClick={() => setShown(true)}>
            看答案
          </button>
          <button
            type="button"
            className="lab-btn"
            onClick={() => {
              setQi(qi + 1);
              setGuess("");
              setShown(false);
            }}
          >
            下一题
          </button>
          {guess.trim() !== "" ? <span className="text-[13px]">{correct ? "✓ 对了" : "✗ 再想想分母"}</span> : null}
        </div>
        {shown ? (
          <p className="font-mono text-[12.5px]">
            {q.steps} = {ratePct(q.answer)}
          </p>
        ) : null}
      </div>
    </>
  );
}

function GroupPart() {
  const [pi, setPi] = useState(0);
  const [cells, setCells] = useState<Cell[][]>(GROUP_PRESETS[0].cells.map((row) => row.map((x) => ({ ...x }))));
  const [target, setTarget] = useState(90);
  const p = GROUP_PRESETS[pi];
  const r = groupPeriod({ groups: p.groups, periods: p.periods, cells, target: target / 100 });

  const load = (i: number) => {
    setPi(i);
    setCells(GROUP_PRESETS[i].cells.map((row) => row.map((x) => ({ ...x }))));
    setTarget(Math.round(GROUP_PRESETS[i].target * 100));
  };
  const edit = (g: number, k: number, key: "ok" | "n", v: string) =>
    setCells((cs) => cs.map((row, gi) => row.map((x, ki) => (gi === g && ki === k ? { ...x, [key]: num(v, key === "n" ? 1 : 0) } : x))));
  const mark = (rate: number | null) => (rate === null ? "" : rate >= target / 100 ? " ✓" : " ✗");

  return (
    <>
      <div className="lab-controls">
        {GROUP_PRESETS.map((x, i) => (
          <button key={x.id} type="button" className={`lab-btn ${i === pi ? "lab-btn-on" : ""}`} onClick={() => load(i)}>
            {x.label}
          </button>
        ))}
        <span className="text-[12px] text-fg-2">每组标准 ≥</span>
        <input type="number" min={50} max={100} value={target} onChange={(e) => setTarget(Math.min(100, Math.max(50, Number(e.target.value) || 90)))} className="lab-select w-16" />
        <span className="text-[12px] text-fg-2">%</span>
      </div>
      <table className="lab-table">
        <thead>
          <tr>
            <th>组</th>
            {p.periods.map((x) => (
              <th key={x}>{x}（对 / 测）</th>
            ))}
            {p.periods.length > 1 ? <th>该组合计</th> : null}
          </tr>
        </thead>
        <tbody>
          {p.groups.map((gname, g) => (
            <tr key={gname}>
              <th>{gname}</th>
              {p.periods.map((per, k) => (
                <td key={per} className="whitespace-nowrap font-mono text-[12px]">
                  <input type="number" value={cells[g][k].ok} onChange={(e) => edit(g, k, "ok", e.target.value)} className="lab-select w-16" /> /{" "}
                  <input type="number" value={cells[g][k].n} onChange={(e) => edit(g, k, "n", e.target.value)} className="lab-select w-16" />
                  <span className="block">
                    {ratePct(r.cellRates[g][k])}
                    {mark(r.cellRates[g][k])}
                  </span>
                </td>
              ))}
              {p.periods.length > 1 ? (
                <td className="font-mono text-[12px]">
                  {r.rowTot[g].ok} / {r.rowTot[g].n} = {ratePct(r.rowTot[g].rate)}
                </td>
              ) : null}
            </tr>
          ))}
          <tr>
            <th>整体</th>
            {r.colTot.map((t: { ok: number; n: number; rate: number | null }, k: number) => (
              <td key={k} className="font-mono text-[12px]">
                {t.ok} / {t.n} = {ratePct(t.rate)}
              </td>
            ))}
            {p.periods.length > 1 ? (
              <td className="font-mono text-[12px]">
                {r.all.ok} / {r.all.n} = {ratePct(r.all.rate)}
              </td>
            ) : null}
          </tr>
        </tbody>
      </table>
      <div className="lab-decision">
        <b>{r.verdict}</b>
        <span className="mt-1 block text-[12.5px]">{p.note}</span>
      </div>
    </>
  );
}

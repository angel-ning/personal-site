"use client";

import { useFinalText } from "./language6200";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import originalPapers from "./data/final-mock.json";
import case6200 from "./data/isom6200-case-paper.json";

const mocks = { ...originalPapers, case6200 };

type Q = { part: string; case?: string; tag: string; kind: string; q: string; a: string; b: string; c: string; d: string; answer: string; why: string };
type Saved = { deferred?: boolean; round?: number; answers: Record<number, string>; remaining: number; running: boolean; endAt: number | null; submitted: boolean };

const KEYS = ["a", "b", "c", "d"] as const;
const storeKey = (id: string) => `mockexam:${id}`;
const fmt = (s: number) => {
  const t = Math.max(0, Math.round(s));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const sec = t % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};

// Saved state per paper: an in-memory map mirrored to localStorage, read through useSyncExternalStore so
// the server render and the first client render agree (blank paper), then fill in.
const mem = new Map<string, Saved>();
const listeners = new Set<() => void>();
const blankFor = (minutes: number): Saved => ({ answers: {}, remaining: minutes * 60, running: false, endAt: null, submitted: false });
const BLANKS = new Map<number, Saved>();
const blank = (minutes: number) => {
  if (!BLANKS.has(minutes)) BLANKS.set(minutes, blankFor(minutes));
  return BLANKS.get(minutes)!;
};
function get(id: string, minutes: number): Saved {
  if (!mem.has(id)) {
    let v = blank(minutes);
    try {
      const raw = window.localStorage.getItem(storeKey(id));
      if (raw) v = { ...v, ...JSON.parse(raw) };
    } catch {
      /* storage blocked: start blank */
    }
    mem.set(id, v);
  }
  return mem.get(id)!;
}
function put(id: string, v: Saved) {
  mem.set(id, v);
  try {
    window.localStorage.setItem(storeKey(id), JSON.stringify(v));
  } catch {
    /* private mode: keep it in memory only */
  }
  listeners.forEach((f) => f());
}
const subscribe = (f: () => void) => {
  listeners.add(f);
  return () => {
    listeners.delete(f);
  };
};

// Timed mock paper: countdown, answer sheet kept in localStorage, explanations and scores only after submitting.
export function MockExam({ set = "isom6200", id = "isom6200-final" }: { set?: keyof typeof mocks; id?: string }) {
  const t = useFinalText(set === "case6200" || set === "isom6200");
  const data = mocks[set] ?? mocks.isom6200;

  const total = data.minutes * 60;
  const st = useSyncExternalStore(subscribe, () => get(id, data.minutes), () => blank(data.minutes));
  const round = st.round ?? 0;
  const qs = useMemo(() => {
    const originals = data.questions as Q[];
    if (set !== "case6200" || !round) return originals;
    // Each attempt keeps its record groups intact and remaps the four rationale lines.
    let seed = 6200 + round;
    return originals.map((item) => {
      const order = [...KEYS];
      for (let i = 3; i > 0; i--) {
        seed = (1664525 * seed + 1013904223) >>> 0;
        const j = seed % (i + 1);
        [order[i], order[j]] = [order[j], order[i]];
      }
      const lines = item.why.split("\n");
      const copy = { ...item };
      copy.why = order.map((key, i) => {
        copy[KEYS[i]] = item[key];
        const letter = KEYS[i].toUpperCase();
        if (key.toUpperCase() === item.answer) copy.answer = letter;
        return letter + lines[KEYS.indexOf(key)].slice(1);
      }).concat(lines.slice(4)).join("\n");
      return copy;
    });
  }, [data, set, round]);
  const setSt = (f: (s: Saved) => Saved) => put(id, f(get(id, data.minutes)));
  const instant = (set === "case6200" || set === "isom6200") && !st.deferred;
  const [now, setNow] = useState(0);
  const [onlyWrong, setOnlyWrong] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  // Tick once a second while running; submit automatically when time runs out.
  useEffect(() => {
    if (!st.running) return;
    const tick = () => {
      const t = Date.now();
      setNow(t);
      const s = get(id, data.minutes);
      if (s.running && s.endAt && s.endAt <= t) put(id, { ...s, running: false, remaining: 0, endAt: null, submitted: true });
    };
    const h = setInterval(tick, 1000);
    return () => clearInterval(h);
  }, [st.running, id, data.minutes]);

  const left = st.running && st.endAt && now ? Math.max(0, (st.endAt - now) / 1000) : st.remaining;
  const firstOfCase = useMemo(() => new Set(qs.map((x, i) => (x.case && x.case !== qs[i - 1]?.case ? i : -1)).filter((i) => i >= 0)), [qs]);
  const start = () => setSt((s) => ({ ...s, running: true, endAt: Date.now() + s.remaining * 1000 }));
  const pause = () => setSt((s) => ({ ...s, running: false, remaining: s.endAt ? Math.max(0, (s.endAt - Date.now()) / 1000) : s.remaining, endAt: null }));
  const pick = (i: number, k: string) => !st.submitted && setSt((s) => instant && s.answers[i] ? s : ({ ...s, answers: { ...s.answers, [i]: k } }));
  const answered = Object.keys(st.answers).length;
  const submit = () => {
    const miss = qs.length - answered;
    if (miss > 0 && !window.confirm(`还有 ${miss} 题没答（错了不扣分，最好都填）。确定交卷？`)) return;
    setSt((s) => ({ ...s, running: false, remaining: s.endAt ? Math.max(0, (s.endAt - Date.now()) / 1000) : s.remaining, endAt: null, submitted: true }));
    top.current?.scrollIntoView({ behavior: "smooth" });
  };
  const reset = () => {
    if (!window.confirm("清空所有作答并把时间重置为 " + data.minutes + " 分钟？")) return;
    setSt(() => ({ ...blank(data.minutes), deferred: st.deferred, round: set === "case6200" ? round + 1 : 0 }));
    setOnlyWrong(false);
  };
  const jump = (i: number) => document.getElementById(`mock-q${i + 1}`)?.scrollIntoView({ behavior: "smooth", block: "center" });

  const score = useMemo(() => {
    const by: Record<string, { ok: number; n: number }> = {};
    const part: Record<string, { ok: number; n: number }> = {};
    let ok = 0;
    qs.forEach((x, i) => {
      const r = st.answers[i] === x.answer;
      if (r) ok++;
      by[x.tag] ??= { ok: 0, n: 0 };
      by[x.tag].n++;
      if (r) by[x.tag].ok++;
      part[x.part] ??= { ok: 0, n: 0 };
      part[x.part].n++;
      if (r) part[x.part].ok++;
    });
    return { ok, by, part };
  }, [qs, st.answers]);

  const used = total - left;
  const low = st.running && left < 15 * 60;

  return (
    <div className="lab not-prose" ref={top}>
      <div className="lab-head">
        <span className="lab-kicker">Mock paper · {qs.length} questions · {data.minutes} minutes</span>
        <span className="text-[12px] text-fg-3">作答只存在这台设备的浏览器里</span>
      </div>

      {!st.submitted && (set === "case6200" || set === "isom6200") && (
        <div className="mb-3 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={instant} disabled={answered > 0}
              onChange={() => setSt((s) => ({ ...s, deferred: instant }))} />
            选完立即看答案
          </label>
          <p>{instant ? "每题记录首次选择，选完显示正确答案和解析。" : "考试模式可改选，交卷后显示答案。"}{answered > 0 ? "重新开始后可切换模式。" : ""}</p>
        </div>
      )}
      <div className="sticky z-20 -mx-1 mb-3 rounded-lg border border-border px-3 py-2" style={{ background: "var(--bg)", top: 104 }}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[22px] font-semibold" style={{ color: low ? "var(--c-warn)" : undefined }}>
            {fmt(left)}
          </span>
          {!st.submitted ? (
            st.running ? (
              <button type="button" className="lab-btn" onClick={pause}>
                暂停
              </button>
            ) : (
              <button type="button" className="lab-btn lab-btn-on" onClick={start}>
                {st.remaining < total ? "继续计时" : "开始计时"}
              </button>
            )
          ) : null}
          <span className="text-[12.5px] text-fg-2">
            已答 {answered} / {qs.length}
          </span>
          {!st.submitted ? (
            <button type="button" className="lab-btn" onClick={submit}>
              交卷
            </button>
          ) : (
            <b className="text-[14px]">
              得分 {score.ok} / {qs.length}
            </b>
          )}
          <button type="button" className="lab-btn" onClick={reset}>
            重新开始
          </button>
          <button type="button" className="lab-btn sm:hidden" onClick={() => setShowGrid((v) => !v)}>
            答题卡 {showGrid ? "▴" : "▾"}
          </button>
        </div>
        <div className={`mt-2 ${showGrid ? "flex" : "hidden"} flex-wrap gap-1 sm:flex`}>
          {qs.map((x, i) => {
            const a = st.answers[i];
            const bg = st.submitted || (instant && a) ? (a === x.answer ? "var(--c-tip)" : "var(--c-warn)") : a ? "var(--accent)" : "transparent";
            return (
              <button
                key={i}
                type="button"
                onClick={() => jump(i)}
                className="h-6 w-7 rounded border border-border font-mono text-[11px]"
                style={{ background: `color-mix(in oklab, ${bg} 30%, transparent)` }}
                title={`Q${i + 1}${a ? ` · ${a}` : ""}`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>

      {st.submitted ? (
        <div className="lab-decision mb-3">
          <b>
            总分 {score.ok} / {qs.length}（{Math.round((score.ok / qs.length) * 100)}%）· 用时 {fmt(used)}
          </b>
          <table className="lab-table mt-2">
            <thead>
              <tr>
                <th>部分 / 主题</th>
                <th>对 / 题数</th>
              </tr>
            </thead>
            <tbody>
              {data.parts.map((p) => (
                <tr key={p.id}>
                  <th>{p.title.split(" · ")[0]}</th>
                  <td className="font-mono">
                    {score.part[p.id]?.ok ?? 0} / {score.part[p.id]?.n ?? 0}
                  </td>
                </tr>
              ))}
              {Object.entries(score.by).map(([t, v]) => (
                <tr key={t}>
                  <td>{t === "Case" ? "Part B 案例" : t}</td>
                  <td className="font-mono" style={{ color: v.ok / v.n < 0.7 ? "var(--c-warn)" : undefined }}>
                    {v.ok} / {v.n}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <label className="mt-2 flex items-center gap-2 text-[13px]">
            <input type="checkbox" checked={onlyWrong} onChange={(e) => setOnlyWrong(e.target.checked)} /> 只看做错 / 没答的题
          </label>
        </div>
      ) : null}

      {data.parts.map((p) => (
        <div key={p.id}>
          <h3 className="mb-1 mt-4 text-[16px] font-semibold">{t(p.title)}</h3>
          <p className="mb-2 text-[13px] text-fg-2">{t(p.note)}</p>
          {qs.map((x, i) => {
            if (x.part !== p.id) return null;
            const revealed = st.submitted || (instant && !!st.answers[i]);
            const wrong = st.answers[i] !== x.answer;
            const showCase = firstOfCase.has(i);
            const cs = x.case ? (data.cases as Record<string, { title: string; records: string[] }>)[x.case] : null;
            return (
              <div key={i}>
                {showCase && cs ? (
                  <div className="my-3 rounded-lg border border-border p-3 text-[13.5px]">
                    <b>{t(cs.title)}</b>
                    <ul className="mt-1 list-disc pl-5">
                      {cs.records.map((r) => (
                        <li key={r}>{t(r)}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {st.submitted && onlyWrong && !wrong ? null : (
                  <div id={`mock-q${i + 1}`} className="mcq">
                    {set === "case6200" && cs && !showCase && (
                      <details className="mb-2 text-sm text-fg-2">
                        <summary className="cursor-pointer">回看材料 · {t(cs.title)}</summary>
                        {cs.records.map((line) => <p key={line} className="mt-2">{t(line)}</p>)}
                      </details>
                    )}
                    <p className="mcq-q">
                      Q{i + 1}. {t(x.q)}
                    </p>
                    <div className="mcq-opts">
                      {KEYS.map((k) => {
                        const K = k.toUpperCase();
                        const mine = st.answers[i] === K;
                        const cls = !revealed ? (mine ? "mcq-on" : "") : K === x.answer ? "mcq-right" : mine ? "mcq-wrong" : "mcq-dim";
                        return (
                          <button key={k} type="button" disabled={revealed} onClick={() => pick(i, K)} className={`mcq-opt ${cls}`}>
                            <b>{K}</b>
                            <span>{t(x[k])}</span>
                          </button>
                        );
                      })}
                    </div>
                    {revealed ? (
                      <div role="status" className={`mcq-why ${wrong ? "lab-flood" : "lab-forward"}`}>
                        <b>{!st.answers[i] ? `没答，答案 ${x.answer}` : wrong ? `✗ 你选了 ${st.answers[i]}，答案 ${x.answer}` : `✓ ${x.answer}`}</b>
                        <div className="mcq-body whitespace-pre-line">{x.why}</div>
                      </div>
                    ) : null}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}

      {!st.submitted ? (
        <div className="mt-3">
          <button type="button" className="lab-btn lab-btn-on" onClick={submit}>
            交卷并看解析
          </button>
        </div>
      ) : null}
    </div>
  );
}

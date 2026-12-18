"use client";

import { useFinalText } from "./language6200";

import { useState, useSyncExternalStore } from "react";
import banks from "./data/bank6200.json";

type Attempt = { pick?: number; round: number; missed?: boolean };
type History = Record<number, Attempt>;
const letters = "ABCD";
const listeners = new Set<() => void>();
const cache = new Map<string, History>();
const empty: History = {};
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}
function read(key: string) {
  if (!cache.has(key)) {
    try { cache.set(key, JSON.parse(localStorage.getItem(key) || "{}") ?? {}); }
    catch { cache.set(key, {}); }
  }
  return cache.get(key)!;
}
function save(key: string, value: History) {
  cache.set(key, value);
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* memory only */ }
  listeners.forEach(fn => fn());
}
function orderFor(id: number, round: number) {
  const order = [0, 1, 2, 3];
  if (!round) return order;
  let seed = (id * 7919 + round * 104729) >>> 0;
  for (let i = 3; i > 0; i--) {
    seed = (1664525 * seed + 1013904223) >>> 0;
    const j = Math.floor(seed / 4294967296 * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (order.every((n,i) => n===i)) order.push(order.shift()!);
  return order;
}

export function QuestionBank6200({ set }: {set: keyof typeof banks}) {
  const t = useFinalText();
  const original = set === "midterm";
  const all: (typeof banks.practice[number] & { reasons?: string[] })[] = banks[set];
  const key = "isom6200:bank:v1:" + set;
  const history = useSyncExternalStore(subscribe, () => read(key), () => empty);
  const [lecture, setLecture] = useState(0);
  const [kind, setKind] = useState("all");
  const [mode, setMode] = useState("all");
  const [session, setSession] = useState<number[]>([]);
  const pool = all.filter(q => (!lecture || q.lecture === lecture) &&
    (kind === "all" || (kind === "focus" ? q.topic === "高错率" : (kind === "case") === !!q.group)));
  const pending = pool.filter(q => history[q.id]?.pick == null);
  const wrong = pool.filter(q => history[q.id]?.missed);
  const list = mode === "all" ? pool : pool.filter(q => session.includes(q.id));
  function filter(next: string) {
    setMode(next);
    // Freeze the filtered list so an answer never disappears while its explanation is open.
    setSession((next === "wrong" ? wrong : pending).map(q => q.id));
  }
  function retry(ids: number[]) {
    const next = {...history};
    for (const id of ids) {
      const a = next[id];
      if (a?.pick != null) next[id] = {round: a.round + 1, missed: a.missed};
    }
    save(key,next);
  }
  return <section className="not-prose my-5" aria-label="6200 练习">
    <div className="lab">
      {original && <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="期中题型">
        {Object.entries({all:"完整 20 题",single:"独立题 16 题",case:"案例题 4 题",focus:"高错率 6 题"}).map(([value,label]) =>
          <button key={value} type="button" className={"lab-btn "+(kind===value?"lab-btn-on":"")}
            aria-pressed={kind===value} onClick={()=>{ setKind(value); filter("all"); }}>{label}</button>)}
      </div>}
      {!original && <div className="flex flex-wrap gap-2 mb-3">
        <select className="max-w-full bg-transparent border border-border rounded-md p-2 text-sm" aria-label="讲次" value={lecture} onChange={e=>{setLecture(+e.target.value);filter("all");}}>
          <option value={0}>全部六讲</option>
          {all.filter((_,i)=>i%10===0).map(q=><option key={q.lecture} value={q.lecture}>L{q.lecture} · {q.topic}</option>)}
        </select>
        <select className="max-w-full bg-transparent border border-border rounded-md p-2 text-sm" aria-label="题型" value={kind} onChange={e=>{setKind(e.target.value);filter("all");}}>
          <option value="all">全部题型</option><option value="case">Mentimeter · 共享案例</option><option value="single">Midterm · 独立情境</option>
        </select>
      </div>}
      <div className="flex flex-wrap gap-2 items-center">
        {([["all","全部",pool.length],["pending","未做",pending.length],["wrong","错题",wrong.length]] as const).map(([value,label,n])=>
          <button type="button" key={value} aria-pressed={mode===value} className={"lab-btn "+(mode===value?"lab-btn-on":"")} onClick={()=>filter(value)}>{label} {n}</button>)}
        <button type="button" className="lab-btn" disabled={!list.some(q=>history[q.id]?.pick!=null)} onClick={()=>{
          if (window.confirm("重新练习当前列表的 "+list.length+" 题？已选答案将清空，错题会保留到答对为止。")) retry(list.map(q=>q.id));
        }}>重做当前列表</button>
      </div>
      <p className="mt-3 text-sm text-fg-2">已答 {pool.length-pending.length} / {pool.length} · 答对 {pool.filter(q=>history[q.id]?.pick===q.key).length} · 进度保存在本机浏览器</p>
      {mode!=="all" && <p className="text-sm text-fg-3 mt-1">本轮保留已展开的解析，再点筛选按钮可刷新列表。</p>}
    </div>
    {!list.length && <p className="my-5">当前范围没有{mode==="wrong"?"错题":"未答题"}。</p>}
    {list.map((q,i)=>{
      const a = history[q.id];
      const pick = a?.pick;
      const order = orderFor(q.id, original ? 0 : a?.round || 0);
      const shown = pick != null;
      const first = q.group && list[i-1]?.group !== q.group;
      const records = q.records.map((r,j)=><p key={r} className="mt-2"><b>R{j+1} · </b>{t(r)}</p>);
      return <div key={q.id}>
        {first && <div className="lab my-4"><b>{original ? t(q.group) : "L"+q.lecture+" · "+t(q.group)}</b>{records}</div>}
        <div className="mcq" id={"bank-q"+q.id}>
          {q.group && !first && <details className="mb-3 text-sm"><summary className="cursor-pointer">{t(q.group)} · 回看材料</summary>{records}</details>}
          <div className="text-xs text-fg-3 mb-2">{original?"Midterm":("L"+q.lecture+" · "+q.topic+" · "+(q.group?"共享案例":"独立情境"))}</div>
          <p className="mcq-q whitespace-pre-line">Q{q.id}. {t(q.q)}</p>
          <div className="mcq-opts">
            {order.map((k,j)=><button key={k} type="button" disabled={shown}
              className={"mcq-opt "+(!shown?"":k===q.key?"mcq-right":k===pick?"mcq-wrong":"mcq-dim")}
              onClick={()=>save(key,{...read(key),[q.id]:{pick:k,round:a?.round||0,missed:k!==q.key}})}>
              <b>{letters[j]}</b><span>{t(q.options[k])}</span>
            </button>)}
          </div>
          {shown && <div role="status" className={"mcq-why "+(pick===q.key?"lab-forward":"lab-flood")}>
            <b>{pick===q.key?"✓ 正确":"你选了 "+letters[order.indexOf(pick)]+"，正确答案是"} {letters[order.indexOf(q.key)]}</b>
            <p className="mcq-body">{q.why}</p><p className="text-xs mt-2">{q.ref}</p>
            {q.reasons && <details className="mt-3 text-sm">
              <summary className="cursor-pointer">老师的英文逐项讲评 · A–D</summary>
              {q.reasons.map((reason, j) => <p className="mt-2" key={j}><b>{letters[j]}.</b> {reason}</p>)}
            </details>}
            <button type="button" className="mcq-retry" onClick={()=>retry([q.id])}>再做一次</button>
          </div>}
        </div>
      </div>;
    })}
  </section>;
}

"use client";

import { useState, useSyncExternalStore } from "react";
import data from "./data/isom5100-cloze.json";
import { parseTemplate, filledCount } from "./cloze-logic.mjs";

// ISOM 5100 final practice: read a new short case, (1) pick the question type, then
// (2) fill the [ ] blanks of the matching cheat-sheet template from the case, and compare
// with the reference fills. Typed fills are kept in localStorage under "cloze:<id>".
// <TemplateCloze id="c1" n="1" />

type Tok = { t: "text"; v: string } | { t: "bold"; v: string } | { t: "blank"; n: number };
const tokens = (p: string) => parseTemplate(p) as Tok[];

type Option = { label: string; ok: boolean; why: string };
type Blank = { hint: string; answer: string };
type Item = { title: string; guide: string; caseText: string[]; question: string; options: Option[]; template: string[]; blanks: Blank[]; connect?: string };
const ITEMS = data as Record<string, Item>;

const STORE = "cloze:";
const mem = new Map<string, string>();
const listeners = new Set<() => void>();
const load = (id: string) => {
  if (!mem.has(id)) {
    try {
      mem.set(id, localStorage.getItem(STORE + id) ?? "[]");
    } catch {
      mem.set(id, "[]");
    }
  }
  return mem.get(id)!;
};
const save = (id: string, fills: string[]) => {
  const v = JSON.stringify(fills);
  mem.set(id, v);
  try {
    if (fills.some((f) => f)) localStorage.setItem(STORE + id, v);
    else localStorage.removeItem(STORE + id);
  } catch {}
  listeners.forEach((l) => l());
};
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

export function TemplateCloze({ id, n }: { id: string; n?: string }) {
  const item = ITEMS[id];
  const raw = useSyncExternalStore(subscribe, () => load(id), () => "[]");
  const fills: string[] = JSON.parse(raw);
  const [tried, setTried] = useState<number[]>([]);
  const [shown, setShown] = useState(false);
  const [full, setFull] = useState(false);
  if (!item) return <p>未找到题目 {id}</p>;

  const solved = tried.some((i) => item.options[i].ok);
  const setFill = (k: number, v: string) => {
    const next = [...fills];
    next[k] = v;
    save(id, next);
  };
  const filled = filledCount(fills, item.blanks.length);

  return (
    <div className="lab cloze not-prose">
      <div className="lab-head">
        <span className="lab-kicker">
          题型 + 填空{n ? ` · 第 ${n} 题` : ""} · {item.guide}
        </span>
        <span className="text-fg-3 text-sm">Short Question · ≤ 250 words</span>
      </div>

      <div className="cloze-case">
        {item.caseText.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <p className="cloze-q">{item.question}</p>
      </div>

      <p className="cloze-step">第一步：这道题是哪种题型？（对照 Cheat Sheet 的题型总表）</p>
      <div className="mcq-opts">
        {item.options.map((o, i) => {
          const isTried = tried.includes(i);
          const state = isTried ? (o.ok ? "mcq-right" : "mcq-wrong") : solved ? "mcq-dim" : "";
          return (
            <button key={i} type="button" disabled={solved || isTried} className={`mcq-opt ${state}`} onClick={() => setTried((t) => [...t, i])}>
              {o.label}
            </button>
          );
        })}
      </div>
      {tried.map((i) => (
        <p key={i} className={`cloze-why ${item.options[i].ok ? "cloze-ok" : "cloze-no"}`}>
          {item.options[i].ok ? "✓ 对。" : "✗ 不是这个。"}
          {item.options[i].why}
        </p>
      ))}
      {!solved && tried.length > 0 && <p className="text-fg-3 text-sm">再选一次。</p>}

      {solved && (
        <>
          <p className="cloze-step">第二步：按 Cheat Sheet 的模板，从案例里找事实填进每个框（灰字是模板里方括号的原话）</p>
          <div className="cloze-template">
            {item.template.map((para, pi) => (
              <p key={pi}>
                {tokens(para).map((tok, ti) =>
                  tok.t === "text" ? (
                    <span key={ti}>{tok.v}</span>
                  ) : tok.t === "bold" ? (
                    <b key={ti}>{tok.v}</b>
                  ) : (
                    <span key={ti} className="cloze-slot">
                      <sup>{tok.n}</sup>
                      <input
                        className="cloze-input"
                        value={fills[tok.n - 1] ?? ""}
                        placeholder={`[${item.blanks[tok.n - 1].hint}]`}
                        size={Math.max(10, Math.min(60, Math.max(item.blanks[tok.n - 1].hint.length, (fills[tok.n - 1] ?? "").length) + 2))}
                        onChange={(e) => setFill(tok.n - 1, e.target.value)}
                      />
                      {shown && <span className="cloze-ref">{item.blanks[tok.n - 1].answer}</span>}
                    </span>
                  ),
                )}
              </p>
            ))}
          </div>
          <div className="wqa-bar">
            <span className="text-fg-3">
              已填 {filled} / {item.blanks.length}
            </span>
            <button type="button" className="lab-btn" onClick={() => setShown((s) => !s)}>
              {shown ? "收起参考答案" : "对照参考答案"}
            </button>
            <button type="button" className="lab-btn" onClick={() => setFull((s) => !s)}>
              {full ? "收起完整段落" : "看完整参考段落"}
            </button>
            {filled > 0 && (
              <button
                type="button"
                className="lab-btn"
                onClick={() => {
                  if (confirm("清空这道题填的内容？")) save(id, []);
                }}
              >
                清空
              </button>
            )}
            <button type="button" className="lab-btn" onClick={() => setTried([])}>
              重做题型
            </button>
          </div>
          {full && (
            <div className="cloze-full">
              {item.template.map((para, pi) => (
                <p key={pi}>
                  {tokens(para).map((tok, ti) =>
                    tok.t === "text" ? <span key={ti}>{tok.v}</span> : tok.t === "bold" ? <b key={ti}>{tok.v}</b> : <mark key={ti}>{item.blanks[tok.n - 1].answer}</mark>,
                  )}
                </p>
              ))}
            </div>
          )}
          {shown && item.connect && <p className="cloze-why cloze-ok">💡 {item.connect}</p>}
        </>
      )}
    </div>
  );
}

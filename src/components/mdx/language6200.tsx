"use client";

import { useSyncExternalStore } from "react";
import translations from "./data/final6200-zh.json";

import english from "./data/final6200-en.json";

const englishText: Record<string, string> = english;
const dictionary: Record<string, string> = translations;
const key = "isom6200:final:bilingual";
const listeners = new Set<() => void>();
let bilingual = true;

function notify() {
  listeners.forEach(listener => listener());
}
function readLanguage() {
  try {
    bilingual = localStorage.getItem(key) !== "en";
  } catch { /* Keep the current selection when storage is unavailable. */ }
  notify();
}
function subscribe(listener: () => void) {
  if (!listeners.size) {
    readLanguage();
    window.addEventListener("storage", onStorage);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) window.removeEventListener("storage", onStorage);
  };
}
function onStorage(event: StorageEvent) {
  if (event.key === key || event.key === null) readLanguage();
}
const useBilingual = () => useSyncExternalStore(subscribe, () => bilingual, () => true);
const original = (text: string) => englishText[text] ?? text;

function paired(text: string) {
  const en = original(text);
  const zh = dictionary[text] ?? text;
  if (en === zh) return en;
  return <>
    <span lang="en">{en}</span>
    <span lang="zh-Hans" className="mt-1 block text-[0.94em] font-normal leading-relaxed opacity-90">
      {zh.replace(/^(?:Q\d+ · |\d+\. |R\d+ · |C\d+ · |AAIA \d+ · )/, "")}
    </span>
  </>;
}

const unchanged = (text: string) => text;

export function useFinalText(enabled = true) {
  const active = useBilingual();
  if (!enabled) return unchanged;
  return active ? paired : original;
}

export function FinalLanguage() {
  const active = useBilingual();
  function toggle() {
    bilingual = !active;
    try {
      localStorage.setItem(key, bilingual ? "both" : "en");
    } catch { /* The switch also works in memory. */ }
    notify();
  }
  return <button type="button" className="lab-btn lab-btn-on" onClick={toggle}
    aria-pressed={active}>
    {active ? "隐藏中文" : "中英对照"}
  </button>;
}

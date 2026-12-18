"use client";

import { useSyncExternalStore } from "react";
import translations from "./data/final6200-zh.json";

const dictionary: Record<string, string> = translations;
const key = "isom6200:final:language";
const listeners = new Set<() => void>();
let chinese = false;

function notify() {
  listeners.forEach(listener => listener());
}
function readLanguage() {
  try {
    chinese = localStorage.getItem(key) === "zh";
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
const useChinese = () => useSyncExternalStore(subscribe, () => chinese, () => false);
const translate = (text: string) => dictionary[text] ?? text;
const original = (text: string) => text;

export function useFinalText(enabled = true) {
  return useChinese() && enabled ? translate : original;
}

export function FinalLanguage() {
  const active = useChinese();
  function toggle() {
    chinese = !active;
    try {
      localStorage.setItem(key, chinese ? "zh" : "en");
    } catch { /* The switch also works in memory. */ }
    notify();
  }
  return <button type="button" className="lab-btn lab-btn-on" onClick={toggle}
    title={active ? "切换为英文原题" : "切换为中文题目"}>
    {active ? "English" : "中文"}
  </button>;
}

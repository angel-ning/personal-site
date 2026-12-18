"use client";

import { FinalLanguage, useFinalText } from "./language6200";
import { useState, type ComponentProps } from "react";
import { MCQ } from "./mcq";

export function FinalNav({active}:{active:string}) {
  return <nav aria-label="ISOM 6200 Final" className="not-prose my-5 flex flex-wrap gap-2">
    {Object.entries({review:"全解析", cases:"课堂案例", mock:"Mock Questions", "case-mock":"Case Mock · 案例卷", bank:"六讲题库", midterm:"期中原题重做"}).map(([key,label]) =>
      <a key={key} href={`../final-${key}/`} aria-current={active===key?"page":undefined}
        className={`lab-btn ${active===key?"lab-btn-on":""}`}>{label}</a>)}
    {active !== "review" && <FinalLanguage />}
  </nav>;
}

export function FinalMCQ(props: ComponentProps<typeof MCQ>) {
  const t = useFinalText();
  return <MCQ {...props} q={t(props.q)} a={props.a && t(props.a)} b={props.b && t(props.b)}
    c={props.c && t(props.c)} d={props.d && t(props.d)} />;
}

export function AaiaPractice(){
  const [rows,setRows]=useState<string[][]>([]);
  const [index,setIndex]=useState(0);
  const [error,setError]=useState(false);
  const [round,setRound]=useState(0);
  const [section,setSection]=useState("");
  async function load(file:File){
    try {
      const data=JSON.parse(await file.text());
      if(!Array.isArray(data)||data.length!==556||!data.every(q=>Array.isArray(q)&&q.length===8&&q.every(v=>typeof v==="string")&&/^[ABCD]$/.test(q[5])))throw Error();
      setRows(data);setIndex(0);setRound(0);setSection("");setError(false);
    } catch {setError(true);}
  }
  const pool=rows.map((q,i)=>({q,i})).filter(x=>!section||x.q[6]===section);
  let seed=6200+round;
  if(round) for(let i=pool.length-1;i>0;i--){
    seed=(1664525*seed+1013904223)>>>0;
    const j=seed%(i+1);
    [pool[i],pool[j]]=[pool[j],pool[i]];
  }
  const row=pool[index];
  const q=row?.q;
  return <div className="lab not-prose">
    <label>选择本机的 AAIA-6200.json
      <input className="block w-full my-2 file:cursor-pointer file:underline" type="file" accept=".json" onChange={e=>{const file=e.target.files?.[0];if(file)void load(file);}}/>
    </label>
    {error&&<p role="alert">文件格式不符，请选择已转换的 556 题 JSON。</p>}
    {row&&<>
      <div className="lab-controls flex flex-wrap gap-2">
        <select aria-label="题库章节" className="max-w-full" value={section} onChange={e=>{setSection(e.target.value);setIndex(0);}}>
          <option value="">全部章节</option>
          {Array.from(new Set(rows.map(x=>x[6]))).map(s=><option key={s}>{s}</option>)}
        </select>
        <button className="lab-btn" disabled={!index} onClick={()=>setIndex(index-1)}>上一题</button>
        <select aria-label="跳题" value={index} onChange={e=>setIndex(+e.target.value)}>
          {pool.map((x,i)=><option key={x.i} value={i}>Q{x.i+1}</option>)}
        </select>
        <button className="lab-btn" disabled={index===pool.length-1} onClick={()=>setIndex(index+1)}>下一题</button>
        <button className="lab-btn" onClick={()=>{setRound(round+1);setIndex(0);}}>打乱重练</button>
        <button className="lab-btn" onClick={()=>{setRound(0);setIndex(0);}}>恢复顺序</button>
      </div>
      <p>{index+1} / {pool.length} · {q[6]}</p>
      <MCQ key={round+"-"+row.i} q={q[0]} a={q[1]} b={q[2]} c={q[3]} d={q[4]} answer={q[5]}>{q[7]}</MCQ>
    </>}
  </div>;
}

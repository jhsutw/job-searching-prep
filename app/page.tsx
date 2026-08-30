"use client";

import { useEffect, useMemo, useState } from "react";

type Task = { id: string; label: string; minutes: number; category: string };
type Application = { id: number; company: string; role: string; country: string; tier: string; status: string; date: string };
const todayTasks: Task[] = [
  { id: "lc", label: "LeetCode：2 題（1 Medium + 複習錯題）", minutes: 75, category: "Coding" },
  { id: "apply", label: "精準投遞 3 間公司並記錄 JD", minutes: 55, category: "Applications" },
  { id: "network", label: "聯絡 1 位校友／工程師", minutes: 25, category: "Networking" },
  { id: "story", label: "複習 1 個 STAR / FDE case 故事", minutes: 25, category: "Interview" },
];
const week = [
  ["MON", "Coding + 投遞", "2 LC · 3 applications · 1 outreach"], ["TUE", "System Design", "AI platform design · 3 applications"],
  ["WED", "AI Project", "Build + test · 3 applications · 1 outreach"], ["THU", "FDE Case", "Case drill · 3 applications"],
  ["FRI", "Interview", "2 LC · mock interview · follow-ups"], ["SAT", "Deep Work", "Project milestone · 5 applications"],
  ["SUN", "Review", "錯題複習 · weekly review · next-week plan"],
];

export default function Home() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [tab, setTab] = useState<"today" | "roadmap" | "companies" | "tracker">("today");
  const [applications, setApplications] = useState<Application[]>([]);
  useEffect(() => {
    const saved = localStorage.getItem("launchpad-checks"); if (saved) setDone(JSON.parse(saved));
    const savedApps = localStorage.getItem("launchpad-applications"); if (savedApps) setApplications(JSON.parse(savedApps));
  }, []);
  const toggle = (id: string) => { const next = { ...done, [id]: !done[id] }; setDone(next); localStorage.setItem("launchpad-checks", JSON.stringify(next)); };
  const complete = useMemo(() => todayTasks.filter((t) => done[t.id]).length, [done]);
  const pct = Math.round((complete / todayTasks.length) * 100);
  return <main>
    <aside className="rail"><div className="mark">J<span>27</span></div><nav aria-label="主選單">
      <button className={tab === "today" ? "active" : ""} onClick={() => setTab("today")}><i>01</i><b>今日</b></button>
      <button className={tab === "roadmap" ? "active" : ""} onClick={() => setTab("roadmap")}><i>02</i><b>半年作戰</b></button>
      <button className={tab === "companies" ? "active" : ""} onClick={() => setTab("companies")}><i>03</i><b>公司名單</b></button>
      <button className={tab === "tracker" ? "active" : ""} onClick={() => setTab("tracker")}><i>04</i><b>投遞紀錄</b></button>
    </nav><div className="rail-foot">SEP 2026<br/>— FEB 2027</div></aside>
    <section className="canvas"><header><div><span className="eyebrow">2027 NEW GRAD · JOB SEARCH OS</span><h1>{tab === "today" ? "今日作戰室" : tab === "roadmap" ? "半年作戰地圖" : tab === "companies" ? "目標公司雷達" : "投遞控制台"}</h1></div><div className="date"><span>DAY 001</span><strong>SEP 01</strong></div></header>
    {tab === "today" && <><div className="hero-grid"><section className="score-card"><span className="eyebrow">TODAY&apos;S EXECUTION</span><div className="score"><strong>{pct}</strong><span>%</span></div><div className="meter"><span style={{width: `${pct}%`}} /></div><p>{complete} / {todayTasks.length} 任務完成 · 約 3 小時</p></section><section className="north-star"><span className="eyebrow">NORTH STAR</span><strong>500</strong><p>六個月投遞目標</p><div><span>US 275</span><span>NL 125</span><span>DE 100</span></div></section></div>
      <section className="tasks"><div className="section-head"><h2>今日清單</h2><span>3 HOURS</span></div>{todayTasks.map((task, index) => <button key={task.id} className={`task ${done[task.id] ? "done" : ""}`} onClick={() => toggle(task.id)}><span className="num">0{index + 1}</span><span className="check">{done[task.id] ? "✓" : ""}</span><span className="task-copy"><b>{task.label}</b><small>{task.category}</small></span><span className="mins">{task.minutes} MIN</span></button>)}</section>
      <section className="week-strip"><div className="section-head"><h2>本週節奏</h2><span>20 APPLICATIONS</span></div><div className="days">{week.map((d, i) => <div key={d[0]} className={i === 0 ? "current" : ""}><span>{d[0]}</span><b>{d[1]}</b><p>{d[2]}</p></div>)}</div></section></>}
    {tab === "roadmap" && <Roadmap />}{tab === "companies" && <Companies />}{tab === "tracker" && <Tracker applications={applications} setApplications={setApplications}/>}</section>
  </main>;
}

function Roadmap() {
  const phases = [
    ["SEP", "定位與啟動", "60 投遞", "完成 SWE / AI / FDE 三版履歷；LinkedIn 故事線；40 LC；啟動 production AI 專案。", ["W1｜履歷盤點、建立 tracker、投 10 間", "W2｜三版履歷定稿、15 間、10 LC", "W3｜LinkedIn + GitHub 改版、15 間、首次 mock", "W4｜專案架構與 MVP、20 間、月檢討"]],
    ["OCT", "美國主戰", "95 投遞", "50 LC；每週 1 system design + 1 mock；AI agent 完成 tool calling、RAG、evaluation。", ["W5｜Tier 1 referral sprint、25 間", "W6｜Tree / Graph、RAG ingestion、25 間", "W7｜System design ×2、evaluation dataset、25 間", "W8｜Mock loop、回覆率 A/B test、20 間"]],
    ["NOV", "面試轉化", "95 投遞", "Graph / DP 集中訓練；6 個 STAR 故事；FDE discovery case；專案部署與可觀測性。", ["W9｜DP pattern、20 間", "W10｜FDE discovery + requirements、20 間", "W11｜Tracing / retry / cache、20 間", "W12｜Behavioral story bank、20 間", "W13｜感恩節 follow-up、15 間、月檢討"]],
    ["DEC", "歐洲加速", "80 投遞", "荷蘭／德國履歷在地化；簽證文件研究；每週 2 technical cases。", ["W14｜NL sponsor 名單、20 間", "W15｜DE Blue Card / 城市名單、20 間", "W16｜英文 FDE case ×2、20 間", "W17｜歐洲 alumni outreach、20 間"]],
    ["JAN", "第二波招募", "100 投遞", "New Year hiring sprint；公司別面經；每週 2 mock；完成公開技術 case study。", ["W18｜新年職缺掃描、25 間", "W19｜AI system design loop、20 間", "W20｜SWE mock loop、20 間", "W21｜FDE case loop、20 間", "W22｜履歷轉化率檢討、15 間"]],
    ["FEB", "衝刺與收斂", "70 投遞", "補齊 500；onsite loop 模擬；談薪與簽證說法；依數據調整策略。", ["W23｜Pipeline 補洞、20 間", "W24｜Onsite simulation、20 間", "W25｜談薪 / 簽證 script、15 間", "W26｜補齊 500、總檢討、15 間"]],
  ];
  return <section className="roadmap"><div className="metric-row"><Metric n="500" label="Applications"/><Metric n="150+" label="LeetCode"/><Metric n="24" label="System Designs"/><Metric n="18" label="Mock Interviews"/></div><div className="section-head"><h2>六個月里程碑</h2><span>26 WEEKS · 2–3 HRS / DAY</span></div><div className="phase-list">{phases.map((p, i) => <article key={p[0]}><div className="phase-num">0{i+1}</div><div className="month">{p[0]}</div><div><h3>{p[1]}</h3><p>{p[3] as string}</p><div className="week-details">{(p[4] as string[]).map(w=><span key={w}>{w}</span>)}</div></div><strong>{p[2]}</strong></article>)}</div></section>;
}
function Metric({n,label}:{n:string,label:string}) { return <div className="metric"><strong>{n}</strong><span>{label}</span></div> }

function Companies() {
  const groups = [
    ["TIER 1", "深度客製 · Referral 必須", "美國", "Palantir, Databricks, NVIDIA, Microsoft, Amazon, Google, Meta, Snowflake, Cloudflare, MongoDB", "荷蘭", "ASML, Booking.com, Adyen, Databricks, Uber, Optiver, IMC", "德國", "SAP, Celonis, Siemens, NVIDIA, Microsoft, Amazon"],
    ["TIER 2", "半客製 · Alumni 優先", "美國", "Confluent, Datadog, Scale AI, Applied Intuition, Anduril, Ramp, Elastic, ServiceNow", "荷蘭", "TomTom, Elastic, Mollie, Picnic, Philips, NXP", "德國", "Zalando, Delivery Hero, Bosch, Infineon, Personio, DeepL"],
    ["TIER 3", "高效率大量投遞", "美國", "成長型 SaaS、AI infra、新創與區域科技公司", "荷蘭", "Amsterdam / Eindhoven 英語職缺與認可 sponsor", "德國", "Berlin / Munich / Dresden 英語軟體、工業 AI 公司"],
  ];
  return <section className="companies"><div className="company-top"><div><span className="eyebrow">PORTFOLIO TARGET</span><strong>500</strong><p>US 55% · NL 25% · DE 20%</p></div><div className="stack"><span style={{width:"55%"}}>US 275</span><span style={{width:"25%"}}>NL 125</span><span style={{width:"20%"}}>DE 100</span></div></div>
    {groups.map((g, i) => <article key={g[0]} className={`tier tier-${i+1}`}><div className="tier-title"><span>0{i+1}</span><h2>{g[0]}</h2><p>{g[1]}</p></div>{[2,4,6].map(k => <div className="country" key={g[k]}><b>{g[k]}</b><p>{g[k+1]}</p></div>)}<div className="prep"><b>投遞標準</b><p>{i===0 ? "讀 JD → 選履歷版本 → 重寫 3–5 個 bullet → 找 2 位人脈 → 附專案／case study → 7 天 follow-up" : i===1 ? "選對履歷版本 → 對齊關鍵字 → 找 1 位校友 → 5 天 follow-up" : "確認簽證與職位吻合 → 快速投遞 → 統一追蹤；有回覆再深度研究"}</p></div></article>)}
  </section>;
}

function Tracker({applications,setApplications}:{applications:Application[];setApplications:(a:Application[])=>void}) {
  const [form,setForm]=useState({company:"",role:"SWE",country:"US",tier:"Tier 2",status:"Applied"});
  const save=(next:Application[])=>{setApplications(next);localStorage.setItem("launchpad-applications",JSON.stringify(next))};
  const add=(e:React.FormEvent)=>{e.preventDefault();if(!form.company.trim())return;save([{...form,id:Date.now(),date:new Date().toISOString().slice(0,10)},...applications]);setForm({...form,company:""})};
  const interviews=applications.filter(a=>["OA","Interview","Offer"].includes(a.status)).length;
  const offer=applications.filter(a=>a.status==="Offer").length;
  return <section className="tracker"><div className="metric-row"><Metric n={String(applications.length)} label="Total Applied"/><Metric n={`${Math.round(applications.length/500*100)}%`} label="500 Goal"/><Metric n={String(interviews)} label="Active Leads"/><Metric n={String(offer)} label="Offers"/></div>
    <form onSubmit={add}><label>公司<input value={form.company} onChange={e=>setForm({...form,company:e.target.value})} placeholder="Company name"/></label><label>職位<select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option>SWE</option><option>AI Engineer</option><option>FDE</option></select></label><label>國家<select value={form.country} onChange={e=>setForm({...form,country:e.target.value})}><option>US</option><option>NL</option><option>DE</option></select></label><label>Tier<select value={form.tier} onChange={e=>setForm({...form,tier:e.target.value})}><option>Tier 1</option><option>Tier 2</option><option>Tier 3</option></select></label><button type="submit">＋ 新增投遞</button></form>
    <div className="goal-bars">{[["US",275],["NL",125],["DE",100]].map(([c,n])=>{const x=applications.filter(a=>a.country===c).length;return <div key={c}><b>{c}</b><span><i style={{width:`${Math.min(100,x/(n as number)*100)}%`}}/></span><small>{x} / {n}</small></div>})}</div>
    <div className="app-list">{applications.length===0?<div className="empty"><strong>尚未有投遞紀錄</strong><p>從上方加入第一間公司，儀表板會自動更新。</p></div>:applications.map(a=><article key={a.id}><b>{a.company}</b><span>{a.role}</span><span>{a.country} · {a.tier}</span><select value={a.status} onChange={e=>save(applications.map(x=>x.id===a.id?{...x,status:e.target.value}:x))}><option>Applied</option><option>OA</option><option>Interview</option><option>Rejected</option><option>Offer</option></select><time>{a.date}</time><button onClick={()=>save(applications.filter(x=>x.id!==a.id))} aria-label={`刪除 ${a.company}`}>×</button></article>)}</div>
  </section>
}

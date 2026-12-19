import { useEffect, useState } from 'react';
import { OSCE_STATIONS } from '../data/osceStations';
import { formatTimerSeconds } from '../utils/studyLogic';
import { ChevronDown, Clock } from 'lucide-react';
type Session={ids:string[];index:number;checks:Record<string,boolean>;scores:number[];revealed:boolean;deadline:number;finished:boolean};
const KEY='ukmppd_osce_circuit_v1';
function restore():Session|null {try{const s=JSON.parse(localStorage.getItem(KEY)??'null');return s&&Array.isArray(s.ids)&&s.ids.length&&s.ids.every((id:string)=>OSCE_STATIONS.some(st=>st.id===id))&&Number.isInteger(s.index)&&s.index>=0&&s.index<s.ids.length&&Array.isArray(s.scores)&&s.checks&&Number.isFinite(s.deadline)?s:null;}catch{return null;}}
export function OsceCircuit(){
 const [session,setSession]=useState<Session|null>(restore);
 const [open,setOpen]=useState(Boolean(session));
 const [count,setCount]=useState(3);
 const [timed,setTimed]=useState(true);
 const [now,setNow]=useState(Date.now());
 useEffect(()=>{try{if(session)localStorage.setItem(KEY,JSON.stringify(session));else localStorage.removeItem(KEY);}catch{}},[session]);
 useEffect(()=>{if(!session||session.finished||!session.deadline)return;const t=setInterval(()=>setNow(Date.now()),500);return()=>clearInterval(t);},[session?.deadline,session?.finished]);
 const station=session?OSCE_STATIONS.find(s=>s.id===session.ids[session.index]):undefined;
 const seconds=session?.deadline?Math.max(0,Math.ceil((session.deadline-now)/1000)):null;
 function start(){const pool=[...OSCE_STATIONS];for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}setSession({ids:pool.slice(0,count).map(s=>s.id),index:0,checks:{},scores:[],revealed:false,deadline:timed?Date.now()+15*60000:0,finished:false});setNow(Date.now());}
 function advance(){if(!session||!station)return;const score=Math.round(100*station.checklist.filter(c=>session.checks[c.id]).length/station.checklist.length);const scores=[...session.scores,score];if(session.index===session.ids.length-1)setSession({...session,scores,finished:true});else setSession({...session,index:session.index+1,checks:{},scores,revealed:false,deadline:session.deadline?Date.now()+15*60000:0});setNow(Date.now());}
 return <section className="rounded-xl border border-border-hairline bg-surface overflow-hidden print:hidden" data-testid="osce-circuit">
 <button onClick={()=>setOpen(!open)} aria-expanded={open} className="w-full p-4 flex items-center gap-3 text-left"><Clock className="text-teal-primary w-5 h-5 shrink-0"/><span className="flex-1"><strong className="text-ink">Sirkuit OSCE</strong><span className="block text-xs text-ink-muted">Latihan beberapa stasiun tanpa melihat checklist terlebih dahulu.</span></span><ChevronDown className="w-5 h-5 text-teal-primary"/></button>
 {open&&<div className="border-t border-border-hairline p-4 sm:p-6 space-y-4">
 {!session?<><label className="block text-sm font-semibold text-ink">Jumlah stasiun<select className="block mt-2 w-full rounded-lg border border-border-hairline bg-canvas p-2.5" value={count} onChange={e=>setCount(Number(e.target.value))}><option value={3}>3 stasiun</option><option value={5}>5 stasiun</option></select></label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={timed} onChange={e=>setTimed(e.target.checked)}/> Timer latihan 15 menit/stasiun</label><button className="bg-teal-primary text-white px-4 py-2.5 rounded-lg font-semibold text-sm" onClick={start}>Mulai sirkuit</button></>:session.finished?<><h3 className="font-display text-xl text-ink">Sirkuit selesai! ♡</h3><p className="text-sm text-ink-secondary">Rata-rata checklist mandiri: {Math.round(session.scores.reduce((a,b)=>a+b,0)/session.scores.length)}%</p>{session.ids.map((id,i)=><div key={id} className="flex gap-2 justify-between text-sm"><span>{OSCE_STATIONS.find(st=>st.id===id)?.title.id}</span><strong>{session.scores[i]}%</strong></div>)}<button className="bg-teal-soft text-teal-primary px-4 py-2.5 rounded-lg" onClick={()=>setSession(null)}>Sirkuit baru</button></>:station&&<>
 <div className="flex flex-wrap justify-between gap-2 text-xs text-ink-muted"><span>Stasiun {session.index+1}/{session.ids.length}</span><span className={seconds===0?'text-status-amber':''}>{seconds===null?'Tanpa timer':seconds===0?'Waktu latihan habis':formatTimerSeconds(seconds)}</span></div>
 <h3 className="font-display text-lg text-ink">Kasus {session.index+1}</h3><p className="text-sm leading-relaxed text-ink">{station.scenario.id}</p><p className="rounded-lg bg-canvas p-3 text-sm text-ink-secondary">{station.task.id}</p>
 {!session.revealed?<button className="rounded-lg bg-teal-primary text-white px-4 py-2.5 text-sm font-semibold" onClick={()=>setSession({...session,revealed:true})}>Selesai praktik · buka checklist</button>:<><h4 className="font-semibold text-sm text-ink">{station.title.id}</h4><p className="text-xs text-ink-muted">Centang hanya langkah yang benar-benar dilakukan.</p>{station.checklist.map(c=><label key={c.id} className="flex gap-2 text-sm text-ink"><input type="checkbox" className="accent-teal-primary mt-1 shrink-0" checked={!!session.checks[c.id]} onChange={()=>setSession({...session,checks:{...session.checks,[c.id]:!session.checks[c.id]}})}/>{c.label.id}</label>)}{station.source&&<a href={station.source.url} target="_blank" rel="noreferrer" className="text-xs underline text-teal-primary">{station.source.label}</a>}<div><button className="rounded-lg bg-teal-primary text-white px-4 py-2.5 text-sm font-semibold" onClick={advance}>{session.index===session.ids.length-1?'Lihat hasil sirkuit':'Stasiun berikutnya'}</button></div></>}
 <button className="text-xs underline text-ink-muted" onClick={()=>{if(window.confirm('Akhiri sirkuit saat ini?'))setSession(null)}}>Akhiri sirkuit</button>
 </>}
 <p className="text-[11px] text-ink-muted">Sesi tersimpan otomatis pada perangkat ini. Penilaian mandiri latihan, bukan rubrik kelulusan resmi UKMPPD.</p>
 </div>}</section>;
}

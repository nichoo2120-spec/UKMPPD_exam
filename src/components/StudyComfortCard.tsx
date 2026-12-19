import { useEffect, useState } from 'react';
import { Heart, BookOpen, Coffee, Sparkles } from 'lucide-react';
import type { ErrorLogEntry, TabId, TryoutScoreEntry } from '../types/study';
import { getTodayIsoDate } from '../utils/studyLogic';
import { SYLLABUS_SYSTEMS } from '../data/syllabus';
import { CBT_QUESTION_BANK } from '../data/cbtQuestions';
import { readCbtSession } from '../utils/cbtSession';

export type StudyPreset = { count: number; systemId: string; timed: boolean };
type Energy = 'ringan' | 'normal' | 'fokus' | 'istirahat';
const KEY = 'ukmppd_comfort_daily_v1';
const MODES: Record<Energy, { label: string; count: number; text: string }> = {
  ringan: {label:'Lagi capek · 10 menit', count:5, text:'Cukup 5 soal tanpa timer. Berhenti kapan pun kamu perlu.'},
  normal: {label:'Santai · 30 menit', count:15, text:'Baca satu topik, lalu 15 soal. Ulas alasan jawaban yang salah.'},
  fokus: {label:'Fokus · 60 menit', count:20, text:'Latihan 20 soal, ulas kesalahan, lalu satu station OSCE.'},
  istirahat: {label:'Hari istirahat', count:0, text:'Tidak ada target wajib hari ini. Kalau ingin, baca satu kartu kilat saja.'},
};
const MESSAGES = [
  'Pelan-pelan juga tetap maju. Kamu boleh beristirahat.',
  'Satu konsep yang dipahami lebih berharga daripada sepuluh yang terburu-buru.',
  'Hasil latihan adalah petunjuk belajar, bukan penilaian dirimu.',
  'Hari ini tidak harus sempurna. Kita mulai dari langkah yang kecil.',
  'Istirahat itu bagian dari perjalanan, bukan kegagalan.',
  'Salah di latihan memberi ruang untuk memahami lagi.',
  'Kamu sudah berjuang sampai sini. Beri dirimu waktu bernapas.',
  'Fokus pada yang bisa dilakukan sekarang, satu kasus demi satu kasus.',
  'Tidak perlu mengejar ritme orang lain. Temukan ritmemu sendiri.',
  'Setiap kali kamu kembali belajar, kamu sedang bertumbuh.',
  'Belajar dengan tenang, lalu beri ruang untuk kehidupanmu juga.',
  'Aku mendukungmu, apa pun hasil hari ini.',
];
function initialEnergy(): Energy {
  try { const a = JSON.parse(localStorage.getItem(KEY) ?? 'null'); if (a?.date === getTodayIsoDate() && Object.hasOwn(MODES,a.mode)) return a.mode; } catch {}
  return 'normal';
}
export function StudyComfortCard({tryoutLogs, errorLogs, onStart, onNavigate}: {tryoutLogs: TryoutScoreEntry[]; errorLogs: ErrorLogEntry[]; onStart:(preset:StudyPreset)=>void; onNavigate:(tab:TabId,systemId?:string)=>void}) {
  const [energy, setEnergy] = useState<Energy>(initialEnergy);
  const [showNote,setShowNote]=useState(false);
  const today=getTodayIsoDate();
  useEffect(()=>{try {localStorage.setItem(KEY,JSON.stringify({date:today,mode:energy}));}catch{}},[today,energy]);
  const scores = new Map<string,number>();
  for (const [i, log] of tryoutLogs.slice(0,5).entries()) if(log.weakSystemId) scores.set(log.weakSystemId,(scores.get(log.weakSystemId)??0)+5-i);
  for (const error of errorLogs.slice(0,10)) if(error.systemId) scores.set(error.systemId,(scores.get(error.systemId)??0)+1);
  const ranked = [...scores].filter(([id])=>CBT_QUESTION_BANK.some(q=>q.systemId===id)).sort((a,b)=>b[1]-a[1]);
  const weakId=ranked[0]?.[0];
  const weak = SYLLABUS_SYSTEMS.find(s=>s.id===weakId);
  const mode=MODES[energy];
  const actual = weakId && CBT_QUESTION_BANK.filter(q=>q.systemId===weakId).length >= mode.count ? weakId : 'all';
  const active=readCbtSession(CBT_QUESTION_BANK);
  const note=MESSAGES[Math.floor(Date.parse(today+'T00:00:00Z')/86400000/3)%MESSAGES.length];
  return <section className="rounded-xl border border-border-hairline bg-surface p-5 sm:p-6 space-y-4" data-testid="comfort-card">
    <div className="flex items-start gap-3"><div className="rounded-xl bg-teal-soft p-2.5 text-teal-primary"><Heart className="w-5 h-5"/></div><div className="min-w-0"><h2 className="font-display text-xl text-ink">Belajar sesuai energimu</h2><p className="text-xs text-ink-muted mt-1">Sister Flow · Kamu yang menentukan langkah hari ini.</p></div></div>
    <div className="grid grid-cols-2 gap-2">{(Object.keys(MODES) as Energy[]).map(key=><button key={key} type="button" aria-pressed={energy===key} onClick={()=>setEnergy(key)} className={'rounded-lg px-3 py-3 text-xs sm:text-sm text-left font-semibold border '+(energy===key?'bg-teal-soft border-teal-primary text-teal-primary':'bg-canvas border-border-hairline text-ink-secondary')}>{MODES[key].label}</button>)}</div>
    <p className="text-sm text-ink-secondary leading-relaxed">{mode.text}</p>
    {energy!=='istirahat' && <p className="text-xs leading-relaxed text-ink-muted">{weak ? <>Fokus berdasarkan catatan nilai dan kesalahan terakhir: <button onClick={()=>onNavigate('syllabus',weak.id)} className="underline text-teal-primary font-semibold">{weak.title.id}</button>. {actual==='all'?'Soal campuran agar jumlah mencukupi.':'Latihan terarah pada sistem ini.'}</> : 'Belum ada sistem lemah dari hasil latihan; mulai dari soal campuran.'}</p>}
    <div className="flex flex-wrap items-center gap-2">
      {energy==='istirahat' ? <button onClick={()=>onNavigate('flashcards')} className="rounded-lg bg-teal-soft text-teal-primary px-4 py-2.5 text-sm font-semibold"><Coffee className="inline w-4 h-4 mr-1"/> Kartu kilat opsional</button> : <button onClick={()=>onStart({count:mode.count,systemId:actual,timed:false})} className="rounded-lg bg-teal-primary text-white px-4 py-2.5 text-sm font-semibold">{active?.phase==='running'?'Lanjutkan sesi CBT':`Siapkan ${mode.count} soal`}</button>}
      {energy==='fokus' && <button onClick={()=>onNavigate('osce')} className="rounded-lg border border-border-hairline px-4 py-2.5 text-sm text-teal-primary font-semibold"><BookOpen className="inline w-4 h-4 mr-1"/> OSCE</button>}
      <button onClick={()=>setShowNote(x=>!x)} aria-expanded={showNote} className="rounded-lg border border-border-hairline px-3 py-2.5 text-sm text-teal-primary"><Sparkles className="inline w-4 h-4 mr-1"/> Pesan semangat</button>
    </div>
    {showNote&&<p className="p-4 rounded-lg bg-teal-soft text-ink text-sm leading-relaxed" role="status">“{note}” ♡</p>}
    <p className="text-[11px] text-ink-muted">Selesaikan dan simpan latihan agar tercatat dalam progres. Hari istirahat tidak menghapus riwayat belajar.</p>
  </section>;
}

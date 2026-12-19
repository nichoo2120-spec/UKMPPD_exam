import { useState } from 'react';
import { BookOpen, CheckCircle2, ChevronDown, ExternalLink, Printer } from 'lucide-react';
import { CLINICAL_LIBRARY } from '../data/clinicalLibrary';
import { CLINICAL_QUESTIONS } from '../data/clinicalQuestions';
const KEY = 'ukmppd_clinical_read_v1';
function readProgress(): Record<string, boolean> {
  try {const p=JSON.parse(localStorage.getItem(KEY)??'{}');return p && typeof p==='object' && !Array.isArray(p)?p:{};}catch{return {};}
}
export function ClinicalLibraryView({onRead}:{onRead?:()=>void}) {
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState(CLINICAL_LIBRARY[0].id);
  const [done,setDone]=useState(readProgress);
  const [answers,setAnswers]=useState<Record<string,number>>({});
  const [focus,setFocus]=useState(false);
  const ch=CLINICAL_LIBRARY.find(c=>c.id===active)!;
  const qs=CLINICAL_QUESTIONS.filter(q=>q.id.startsWith('q-clinical-'+active+'-'));
  const correct=qs.filter(q=>answers[q.id]===q.correctIndex).length;
  const answered=qs.filter(q=>answers[q.id]!==undefined).length;
  function toggleDone(){const next={...done,[active]:!done[active]};setDone(next);if(next[active])onRead?.();try{localStorage.setItem(KEY,JSON.stringify(next));}catch{}}
  function printChapter(){
    // Printable mode uses the actual rendered chapter; no pop-up and no data leaves the device.
    document.documentElement.classList.add('print-clinical');
    const clear=()=>document.documentElement.classList.remove('print-clinical');
    window.addEventListener('afterprint',clear,{once:true});
    window.print();
    clear();
  }
  return <section className="rounded-xl border border-border-hairline bg-surface overflow-hidden" data-testid="clinical-library">
    <button onClick={()=>setOpen(!open)} aria-expanded={open} className="w-full p-5 flex items-center gap-3 text-left"><div className="bg-teal-soft text-teal-primary rounded-lg p-3"><BookOpen className="w-5 h-5"/></div><span className="flex-1 min-w-0"><span className="block font-display text-xl text-ink">Perpustakaan klinis</span><span className="block text-xs text-ink-muted mt-1">{CLINICAL_LIBRARY.length} bab baru · {CLINICAL_LIBRARY.filter(c=>done[c.id]).length} selesai · mini-kuis & sumber</span></span><ChevronDown className={'w-5 h-5 shrink-0 text-teal-primary '+(open?'rotate-180':'')}/></button>
    {open&&<div className="border-t border-border-hairline p-4 sm:p-6 space-y-4">
      <label className="block text-sm font-semibold text-ink-secondary">Pilih bab<select value={active} onChange={e=>{setActive(e.target.value);setFocus(false);}} className="block w-full border border-border-hairline rounded-lg p-3 bg-canvas text-ink mt-1"><optgroup label="Materi klinis">{CLINICAL_LIBRARY.map(c=><option key={c.id} value={c.id}>{done[c.id]?'✓ ':''}{c.title}</option>)}</optgroup></select></label>
      <div className="flex flex-wrap gap-2"><button onClick={()=>setFocus(v=>!v)} className="rounded-lg bg-teal-soft text-teal-primary px-3 py-2 text-xs font-semibold">{focus?'Ukuran normal':'Bacaan lebih besar'}</button><button onClick={printChapter} className="rounded-lg border border-border-hairline text-teal-primary px-3 py-2 text-xs"><Printer className="inline w-3.5 h-3.5 mr-1"/> Cetak / PDF</button></div>
      <article id="clinical-print-chapter" className={'space-y-5 '+(focus?'clinical-large':'')}>
        <header className="space-y-2"><h2 className="font-display text-2xl text-ink leading-snug">{ch.title}</h2><p className="text-xs text-ink-muted">Ringkasan pembelajaran · bukan panduan merawat pasien secara mandiri.</p></header>
        {ch.sections.map(([title,body])=><section key={title} className="space-y-1"><h3 className="font-semibold text-teal-primary">{title}</h3><p className="text-sm text-ink leading-relaxed">{body}</p></section>)}
        <aside className="bg-status-amber-soft border border-border-hairline rounded-lg p-4 space-y-1"><h3 className="font-semibold text-status-amber">Jebakan umum</h3><p className="text-sm leading-relaxed text-ink">{ch.trap}</p></aside>
        <a href={ch.source.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-teal-primary underline text-xs break-words"><ExternalLink className="w-3.5 h-3.5 shrink-0"/>{ch.source.label}</a>
        <p className="text-xs text-ink-muted">Untuk dosis, batas usia, protokol rujukan dan tata laksana rinci, cocokkan pedoman Indonesia dan fasilitas yang berlaku.</p>
        <div className="space-y-3 border-t border-border-hairline pt-5 clinical-no-print">
          <h3 className="font-display text-xl text-ink">Cek pemahaman · {answered}/{qs.length}</h3>
          {qs.map((q,i)=><div key={q.id} className="rounded-lg bg-canvas border border-border-hairline p-4 space-y-3"><p className="text-sm font-semibold text-ink">{i+1}. {q.vignette.id}</p><div className="space-y-1.5">{q.options.map((o,n)=><button type="button" aria-pressed={answers[q.id]===n} onClick={()=>setAnswers(a=>({...a,[q.id]:n}))} key={n} className={'w-full rounded-lg border px-3 py-2 text-left text-sm '+(answers[q.id]===n?'border-teal-primary bg-teal-soft text-teal-primary':'border-border-hairline bg-surface text-ink')}>{String.fromCharCode(65+n)}. {o.id}</button>)}</div>{answers[q.id]!==undefined&&<div className="text-sm leading-relaxed bg-surface rounded-md p-3" role="status"><strong className={answers[q.id]===q.correctIndex?'text-status-green':'text-status-amber'}>{answers[q.id]===q.correctIndex?'Tepat!':'Belum tepat — tidak apa-apa.'}</strong><p className="text-ink mt-1">{q.rationale.id}</p></div>}</div>)}
          {answered===qs.length&&<p className="text-sm font-semibold text-teal-primary">Skor latihan: {correct}/{qs.length} · ulang kapan saja.</p>}
        </div>
      </article>
      <button onClick={toggleDone} aria-pressed={!!done[active]} className="rounded-lg bg-teal-soft text-teal-primary px-4 py-2.5 text-sm font-semibold"><CheckCircle2 className="inline w-4 h-4 mr-1"/>{done[active]?'Sudah dibaca ✓':'Tandai selesai dibaca'}</button>
    </div>}
  </section>;
}

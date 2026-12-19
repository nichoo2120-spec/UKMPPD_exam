import { useState } from 'react';
import { Search } from 'lucide-react';
import type { Language } from '../types/study';
import { ECG_TERRITORIES, NORMAL_LAB_VALUES } from '../data/clinicalRef';
import {
  calcHollidaySegar,
  calcParkland,
  interpretAbg,
  interpretHepBSerology,
} from '../utils/clinicalLogic';

interface CalculatorsViewProps {
  lang: Language;
}

type ToolTab = 'abg' | 'scores' | 'fluids' | 'serology' | 'labs';

export function CalculatorsView({ lang }: CalculatorsViewProps) {
  const [tool, setTool] = useState<ToolTab>('abg');

  // ABG state
  const [ph, setPh] = useState('7.28');
  const [paco2, setPaco2] = useState('28');
  const [hco3, setHco3] = useState('13');
  const [na, setNa] = useState('138');
  const [cl, setCl] = useState('100');

  // GCS state
  const [gcsE, setGcsE] = useState(4);
  const [gcsV, setGcsV] = useState(5);
  const [gcsM, setGcsM] = useState(6);

  // APGAR state
  const [apgar, setApgar] = useState([2, 2, 2, 2, 2]);

  // CURB-65
  const [curb, setCurb] = useState([false, false, false, false, false]);

  // Alvarado
  const [alv, setAlv] = useState([false, false, false, false, false, false, false, false]);

  // Fluids & Peds dose
  const [weightKg, setWeightKg] = useState('18');
  const [tbsa, setTbsa] = useState('20');
  const [dosePerKg, setDosePerKg] = useState('15');

  // Hep B Serology
  const [hbsAg, setHbsAg] = useState(false);
  const [antiHbs, setAntiHbs] = useState(true);
  const [antiHbcIgM, setAntiHbcIgM] = useState(false);
  const [antiHbcIgG, setAntiHbcIgG] = useState(false);

  // Lab search
  const [labQuery, setLabQuery] = useState('');

  const abgRes = interpretAbg(
    Number(ph),
    Number(paco2),
    Number(hco3),
    na.trim() ? Number(na) : undefined,
    cl.trim() ? Number(cl) : undefined,
  );
  const gcsTotal = gcsE + gcsV + gcsM;
  const apgarTotal = apgar.reduce((a, b) => a + b, 0);
  const curbTotal = curb.filter(Boolean).length;
  const alvWeights = [1, 1, 1, 2, 1, 1, 2, 1];
  const alvTotal = alv.reduce((sum, on, i) => sum + (on ? alvWeights[i] : 0), 0);

  const wNum = Math.max(0, Number(weightKg) || 0);
  const hsRes = calcHollidaySegar(wNum);
  const parkRes = calcParkland(wNum, Number(tbsa) || 0);
  const singleDoseMg = Math.round(wNum * (Number(dosePerKg) || 0) * 10) / 10;

  const hepBRes = interpretHepBSerology(hbsAg, antiHbs, antiHbcIgM, antiHbcIgG);

  const filteredLabs = NORMAL_LAB_VALUES.filter((item) => {
    const q = labQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.id.toLowerCase().includes(q) ||
      item.name.en.toLowerCase().includes(q) ||
      item.pearl[lang].toLowerCase().includes(q)
    );
  });

  const tabs: Array<{ id: ToolTab; label: string }> = [
    { id: 'abg', label: lang === 'id' ? 'Analisa AGD' : 'ABG Analyzer' },
    { id: 'scores', label: lang === 'id' ? 'Skor Klinis' : 'Clinical Scores' },
    { id: 'fluids', label: lang === 'id' ? 'Cairan & Dosis' : 'Fluids & Dosing' },
    { id: 'serology', label: lang === 'id' ? 'Serologi & EKG' : 'Hep B & ECG' },
    { id: 'labs', label: lang === 'id' ? 'Nilai Lab Normal' : 'Normal Labs' },
  ];

  return (
    <div className="space-y-6">
      <header className="space-y-2 border-b border-border-hairline pb-6">
        <h1 className="font-display text-3xl font-medium tracking-tight text-ink">
          {lang === 'id' ? 'Kalkulator Klinis & Referensi Lab' : 'Clinical Calculators & Lab Reference'}
        </h1>
        <p className="text-[15px] text-ink-secondary max-w-2xl">
          {lang === 'id'
            ? 'Alat saku offline untuk latihan cepat CBT & OSCE: analisa AGD, GCS, APGAR, CURB-65, Alvarado, cairan Parkland/Holliday-Segar, serologi Hepatitis B, dan nilai lab normal.'
            : 'Offline pocket tools for rapid CBT & OSCE prep: ABG analyzer, GCS, APGAR, CURB-65, Alvarado, Parkland/Holliday-Segar fluids, Hep B serology, and normal labs.'}
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTool(item.id)}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              tool === item.id
                ? 'bg-teal-primary border-teal-primary text-white'
                : 'bg-surface border-border-hairline text-ink-secondary hover:text-ink'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* ABG Analyzer */}
      {tool === 'abg' && (
        <section className="max-w-2xl bg-surface border border-border-hairline rounded-xl p-6 space-y-5">
          <h2 className="font-display text-xl font-medium text-ink">
            {lang === 'id' ? 'Interpretasi Analisa Gas Darah (AGD)' : 'Arterial Blood Gas (ABG) Analyzer'}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              ['pH', ph, setPh, '0.01'],
              ['PaCO₂ (mmHg)', paco2, setPaco2, '1'],
              ['HCO₃⁻ (mEq/L)', hco3, setHco3, '1'],
              ['Na⁺ (opsional)', na, setNa, '1'],
              ['Cl⁻ (opsional)', cl, setCl, '1'],
            ].map(([lbl, val, setter, step]) => (
              <label key={lbl as string} className="space-y-1">
                <span className="block text-xs font-medium text-ink-secondary">{lbl as string}</span>
                <input
                  type="number"
                  step={step as string}
                  value={val as string}
                  onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                  className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm font-mono tabular-nums text-ink"
                />
              </label>
            ))}
          </div>

          <div className="rounded-lg bg-teal-soft/70 border border-border-hairline p-4 space-y-1.5">
            <p className="text-xs font-semibold text-teal-primary">
              {lang === 'id' ? 'Hasil Interpretasi' : 'Interpretation'}
            </p>
            <p className="text-sm font-medium text-ink leading-relaxed">
              {lang === 'id' ? abgRes.detailId : abgRes.detailEn}
            </p>
            {abgRes.anionGap !== null && (
              <p className="text-xs font-mono text-ink-secondary tabular-nums">
                Anion Gap = {abgRes.anionGap} mEq/L ({lang === 'id' ? 'normal 8–12' : 'normal 8–12'})
              </p>
            )}
          </div>
        </section>
      )}

      {/* Clinical Scores: GCS, APGAR, CURB-65, Alvarado */}
      {tool === 'scores' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* GCS */}
          <section className="bg-surface border border-border-hairline rounded-xl p-6 space-y-4">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-lg font-medium text-ink">GCS (Glasgow Coma Scale)</h2>
              <span className="font-mono text-2xl font-semibold text-teal-primary tabular-nums">{gcsTotal}/15</span>
            </div>
            <div className="space-y-3 text-xs">
              <label className="block space-y-1">
                <span className="font-medium text-ink-secondary">Eye (E): {gcsE}</span>
                <select value={gcsE} onChange={(e) => setGcsE(Number(e.target.value))} className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm text-ink">
                  <option value={4}>4 — {lang === 'id' ? 'Spontan' : 'Spontaneous'}</option>
                  <option value={3}>3 — {lang === 'id' ? 'Dengan perintah suara' : 'To voice'}</option>
                  <option value={2}>2 — {lang === 'id' ? 'Dengan rangsang nyeri' : 'To pain'}</option>
                  <option value={1}>1 — {lang === 'id' ? 'Tidak ada respon' : 'None'}</option>
                </select>
              </label>
              <label className="block space-y-1">
                <span className="font-medium text-ink-secondary">Verbal (V): {gcsV}</span>
                <select value={gcsV} onChange={(e) => setGcsV(Number(e.target.value))} className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm text-ink">
                  <option value={5}>5 — {lang === 'id' ? 'Orientasi baik' : 'Oriented'}</option>
                  <option value={4}>4 — {lang === 'id' ? 'Bingung / disorientasi' : 'Confused'}</option>
                  <option value={3}>3 — {lang === 'id' ? 'Kata-kata tidak tepat' : 'Inappropriate words'}</option>
                  <option value={2}>2 — {lang === 'id' ? 'Suara mengerang' : 'Incomprehensible sounds'}</option>
                  <option value={1}>1 — {lang === 'id' ? 'Tidak ada' : 'None'}</option>
                </select>
              </label>
              <label className="block space-y-1">
                <span className="font-medium text-ink-secondary">Motor (M): {gcsM}</span>
                <select value={gcsM} onChange={(e) => setGcsM(Number(e.target.value))} className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm text-ink">
                  <option value={6}>6 — {lang === 'id' ? 'Ikut perintah' : 'Obeys commands'}</option>
                  <option value={5}>5 — {lang === 'id' ? 'Melokalisasi nyeri' : 'Localizes pain'}</option>
                  <option value={4}>4 — {lang === 'id' ? 'Fleksi menghindar' : 'Withdraws'}</option>
                  <option value={3}>3 — {lang === 'id' ? 'Fleksi abnormal (dekortikasi)' : 'Abnormal flexion'}</option>
                  <option value={2}>2 — {lang === 'id' ? 'Ekstensi (deserebrasi)' : 'Extension'}</option>
                  <option value={1}>1 — {lang === 'id' ? 'Tidak ada' : 'None'}</option>
                </select>
              </label>
            </div>
            <p className="text-xs text-ink-muted">
              {gcsTotal <= 8
                ? lang === 'id' ? 'Cedera kepala berat (≤8): pertimbangkan intubasi ("GCS 8, intubate").' : 'Severe (≤8): consider airway protection / intubation.'
                : gcsTotal <= 12
                  ? lang === 'id' ? 'Cedera kepala sedang (9–12).' : 'Moderate brain injury (9–12).'
                  : lang === 'id' ? 'Cedera kepala ringan (13–15).' : 'Mild / normal (13–15).'}
            </p>
          </section>

          {/* APGAR */}
          <section className="bg-surface border border-border-hairline rounded-xl p-6 space-y-4">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-lg font-medium text-ink">APGAR Score</h2>
              <span className="font-mono text-2xl font-semibold text-teal-primary tabular-nums">{apgarTotal}/10</span>
            </div>
            <div className="space-y-2.5 text-xs">
              {[
                ['Appearance', lang === 'id' ? 'Biru/pucat' : 'Blue/pale', lang === 'id' ? 'Akrosianosis' : 'Acrocyanosis', lang === 'id' ? 'Merah muda' : 'Pink'],
                ['Pulse', lang === 'id' ? 'Tidak ada' : 'Absent', '<100x/mnt', '≥100x/mnt'],
                ['Grimace', lang === 'id' ? 'Tidak ada' : 'None', lang === 'id' ? 'Meringis' : 'Grimace', lang === 'id' ? 'Menangis/batuk' : 'Cry/cough'],
                ['Activity', lang === 'id' ? 'Lemas' : 'Limp', lang === 'id' ? 'Sedikit fleksi' : 'Some flexion', lang === 'id' ? 'Aktif' : 'Active'],
                ['Respiration', lang === 'id' ? 'Tidak ada' : 'Absent', lang === 'id' ? 'Lambat/tidak teratur' : 'Slow/irregular', lang === 'id' ? 'Menangis kuat' : 'Strong cry'],
              ].map(([name, s0, s1, s2], i) => (
                <div key={name} className="flex items-center justify-between gap-2">
                  <span className="font-medium text-ink w-24 shrink-0">{name}</span>
                  <div className="flex gap-1 flex-1 justify-end">
                    {[s0, s1, s2].map((lbl, val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setApgar((prev) => prev.map((v, k) => (k === i ? val : v)))}
                        className={`px-2 py-1 rounded border text-[11px] cursor-pointer ${
                          apgar[i] === val
                            ? 'bg-teal-soft border-teal-primary text-teal-primary font-semibold'
                            : 'border-border-hairline text-ink-muted hover:text-ink'
                        }`}
                      >
                        {val}: {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-ink-muted">
              {apgarTotal >= 7
                ? lang === 'id' ? 'Normal (7–10): perawatan rutin.' : 'Reassuring (7–10): routine care.'
                : apgarTotal >= 4
                  ? lang === 'id' ? 'Asfiksia sedang (4–6): stimulasi/ventilasi.' : 'Moderately depressed (4–6): stimulate/assist.'
                  : lang === 'id' ? 'Asfiksia berat (0–3): resusitasi segera.' : 'Severely depressed (0–3): immediate resuscitation.'}
            </p>
          </section>

          {/* CURB-65 */}
          <section className="bg-surface border border-border-hairline rounded-xl p-6 space-y-4">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-lg font-medium text-ink">CURB-65 (CAP)</h2>
              <span className="font-mono text-2xl font-semibold text-teal-primary tabular-nums">{curbTotal}/5</span>
            </div>
            <div className="space-y-2 text-sm">
              {[
                'Confusion (disorientasi baru)',
                'Urea > 7 mmol/L (BUN > 19 mg/dL)',
                'Respiratory rate ≥ 30x/mnt',
                'Blood pressure < 90/60 mmHg',
                'Usia / Age ≥ 65 tahun',
              ].map((label, i) => (
                <label key={label} className="flex items-center gap-2.5 cursor-pointer text-ink-secondary">
                  <input
                    type="checkbox"
                    checked={curb[i]}
                    onChange={() => setCurb((prev) => prev.map((v, k) => (k === i ? !v : v)))}
                    className="w-4 h-4 accent-teal-primary"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
            <p className="text-xs text-ink-muted">
              {curbTotal <= 1
                ? lang === 'id' ? 'Skor 0–1: rawat jalan.' : 'Score 0–1: outpatient care.'
                : curbTotal === 2
                  ? lang === 'id' ? 'Skor 2: pertimbangkan rawat inap.' : 'Score 2: inpatient admission.'
                  : lang === 'id' ? 'Skor 3–5: pneumonia berat — pertimbangkan ICU.' : 'Score 3–5: severe — consider ICU.'}
            </p>
          </section>

          {/* Alvarado */}
          <section className="bg-surface border border-border-hairline rounded-xl p-6 space-y-4">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-lg font-medium text-ink">Alvarado (MANTRELS)</h2>
              <span className="font-mono text-2xl font-semibold text-teal-primary tabular-nums">{alvTotal}/10</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {[
                ['M — Migratory RLQ pain', 1],
                ['A — Anorexia', 1],
                ['N — Nausea / vomiting', 1],
                ['T — Tenderness RLQ', 2],
                ['R — Rebound tenderness', 1],
                ['E — Elevated temp ≥37.3°C', 1],
                ['L — Leukocytosis >10.000', 2],
                ['S — Shift to left (PMN >75%)', 1],
              ].map(([label, pts], i) => (
                <label key={label as string} className="flex items-center gap-2 cursor-pointer text-ink-secondary">
                  <input
                    type="checkbox"
                    checked={alv[i]}
                    onChange={() => setAlv((prev) => prev.map((v, k) => (k === i ? !v : v)))}
                    className="w-4 h-4 accent-teal-primary"
                  />
                  <span>{label} (+{pts})</span>
                </label>
              ))}
            </div>
            <p className="text-xs text-ink-muted">
              {alvTotal >= 7
                ? lang === 'id' ? 'Skor ≥7: kemungkinan kuat apendisitis akut.' : 'Score ≥7: high likelihood of acute appendicitis.'
                : alvTotal >= 5
                  ? lang === 'id' ? 'Skor 5–6: observasi / evaluasi pencitraan.' : 'Score 5–6: equivocal — observe or image.'
                  : lang === 'id' ? 'Skor ≤4: kemungkinan rendah.' : 'Score ≤4: unlikely.'}
            </p>
          </section>
        </div>
      )}

      {/* Fluids & Pediatric Dosing */}
      {tool === 'fluids' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-surface border border-border-hairline rounded-xl p-6 space-y-4">
            <h2 className="font-display text-xl font-medium text-ink">
              {lang === 'id' ? 'Input Berat Badan & Parameter' : 'Patient Weight & Parameters'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="space-y-1">
                <span className="block text-xs font-medium text-ink-secondary">{lang === 'id' ? 'Berat (kg)' : 'Weight (kg)'}</span>
                <input type="number" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm font-mono text-ink" />
              </label>
              <label className="space-y-1">
                <span className="block text-xs font-medium text-ink-secondary">TBSA (%)</span>
                <input type="number" value={tbsa} onChange={(e) => setTbsa(e.target.value)} className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm font-mono text-ink" />
              </label>
              <label className="space-y-1">
                <span className="block text-xs font-medium text-ink-secondary">{lang === 'id' ? 'Dosis (mg/kg)' : 'Dose (mg/kg)'}</span>
                <input type="number" value={dosePerKg} onChange={(e) => setDosePerKg(e.target.value)} className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm font-mono text-ink" />
              </label>
            </div>
            <div className="pt-2 border-t border-border-hairline space-y-2 text-sm">
              <p className="text-ink">
                <strong>{lang === 'id' ? 'Dosis Tunggal:' : 'Single Dose:'}</strong>{' '}
                <span className="font-mono text-teal-primary font-semibold tabular-nums">{singleDoseMg} mg</span>
              </p>
              <p className="text-xs text-ink-muted">
                {lang === 'id'
                  ? 'Contoh Parasetamol anak: 10–15 mg/kg/kali tiap 4–6 jam (selalu cek dosis maksimum dewasa).'
                  : 'Example pediatric acetaminophen: 10–15 mg/kg/dose q4–6h (always cap at max adult dose).'}
              </p>
            </div>
          </section>

          <section className="bg-surface border border-border-hairline rounded-xl p-6 space-y-4">
            <h2 className="font-display text-xl font-medium text-ink">
              {lang === 'id' ? 'Hasil Kebutuhan Cairan' : 'Fluid Calculations'}
            </h2>
            <div className="space-y-3">
              <div className="rounded-lg bg-teal-soft/70 p-4 space-y-1">
                <p className="text-xs font-semibold text-teal-primary">Holliday-Segar (Maintenance IV)</p>
                <p className="font-mono text-xl font-semibold text-ink tabular-nums">
                  {hsRes.dailyMl} mL/24h · {hsRes.hourlyMl} mL/h
                </p>
              </div>
              <div className="rounded-lg bg-canvas border border-border-hairline p-4 space-y-1">
                <p className="text-xs font-semibold text-ink-secondary">Parkland Burn (4 mL × kg × %TBSA)</p>
                <p className="font-mono text-lg font-semibold text-ink tabular-nums">
                  {parkRes.totalMl} mL / 24h
                </p>
                <p className="text-xs text-ink-muted font-mono tabular-nums">
                  {lang === 'id' ? '8 jam pertama:' : 'First 8h:'} {parkRes.first8hMl} mL ({parkRes.first8hRate} mL/h) · {lang === 'id' ? '16 jam berikutnya:' : 'Next 16h:'} {parkRes.next16hMl} mL ({parkRes.next16hRate} mL/h)
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Hep B Serology & ECG Territories */}
      {tool === 'serology' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-surface border border-border-hairline rounded-xl p-6 space-y-4">
            <h2 className="font-display text-xl font-medium text-ink">
              {lang === 'id' ? 'Decoder Serologi Hepatitis B' : 'Hepatitis B Serology Decoder'}
            </h2>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                ['HBsAg', hbsAg, setHbsAg],
                ['Anti-HBs', antiHbs, setAntiHbs],
                ['Anti-HBc IgM', antiHbcIgM, setAntiHbcIgM],
                ['Anti-HBc IgG', antiHbcIgG, setAntiHbcIgG],
              ].map(([label, val, setter]) => (
                <button
                  key={label as string}
                  type="button"
                  aria-pressed={val as boolean}
                  onClick={() => (setter as (v: boolean) => void)(!(val as boolean))}
                  className={`rounded-lg border px-3 py-2.5 text-left flex items-center justify-between cursor-pointer ${
                    val
                      ? 'bg-teal-soft border-teal-primary text-teal-primary font-semibold'
                      : 'bg-canvas border-border-hairline text-ink-secondary'
                  }`}
                >
                  <span>{label as string}</span>
                  <span className="font-mono text-xs">{val ? '(+)' : '(−)'}</span>
                </button>
              ))}
            </div>
            <div className="rounded-lg bg-teal-soft/70 p-4">
              <p className="text-xs font-semibold text-teal-primary mb-1">
                {lang === 'id' ? 'Interpretasi' : 'Interpretation'}
              </p>
              <p className="text-sm font-medium text-ink">{hepBRes[lang]}</p>
            </div>
          </section>

          <section className="bg-surface border border-border-hairline rounded-xl p-6 space-y-4">
            <h2 className="font-display text-xl font-medium text-ink">
              {lang === 'id' ? 'Teritori Koroner EKG (STEMI)' : 'ECG Coronary Territories'}
            </h2>
            <div className="divide-y divide-border-hairline">
              {ECG_TERRITORIES.map((item) => (
                <div key={item.id} className="py-3 first:pt-0 last:pb-0 space-y-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-ink">{item.territory[lang]}</span>
                    <span className="font-mono text-xs text-teal-primary font-semibold">{item.leads} · {item.artery}</span>
                  </div>
                  <p className="text-xs text-ink-secondary">{item.clue[lang]}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Normal Lab Values */}
      {tool === 'labs' && (
        <section className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={labQuery}
              onChange={(e) => setLabQuery(e.target.value)}
              placeholder={lang === 'id' ? 'Cari parameter lab (mis. Hb, Kalium, pH)...' : 'Search lab (e.g., Hb, Potassium, pH)...'}
              className="w-full rounded-lg border border-border-hairline bg-surface pl-10 pr-4 py-2 text-sm text-ink placeholder:text-ink-muted"
            />
          </div>

          <div className="bg-surface border border-border-hairline rounded-xl divide-y divide-border-hairline">
            {filteredLabs.map((item) => (
              <div key={item.id} className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-ink">{item.name[lang]}</p>
                  <p className="text-xs text-ink-secondary">{item.pearl[lang]}</p>
                </div>
                <span className="font-mono text-xs font-semibold text-teal-primary tabular-nums shrink-0">
                  {item.range}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

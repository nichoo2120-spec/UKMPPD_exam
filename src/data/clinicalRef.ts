import type { BilingualText, SkdiLevel } from '../types/study';

export interface NormalLabItem {
  id: string;
  group: 'hematology' | 'chemistry' | 'electrolytes' | 'abg' | 'urinalysis';
  name: BilingualText;
  range: string;
  pearl: BilingualText;
}

export const NORMAL_LAB_VALUES: NormalLabItem[] = [
  { id: 'lab-hb-m', group: 'hematology', name: { id: 'Hemoglobin (Laki-laki / Perempuan)', en: 'Hemoglobin (Male / Female)' }, range: '13.5–17.5 / 12–15.5 g/dL', pearl: { id: 'Anemia bila di bawah batas bawah (WHO ibu hamil <11 g/dL).', en: 'WHO defines anemia in pregnancy as Hb <11 g/dL.' } },
  { id: 'lab-mcv', group: 'hematology', name: { id: 'MCV (Mean Corpuscular Volume)', en: 'MCV (Mean Corpuscular Volume)' }, range: '80–100 fL', pearl: { id: '<80 mikrositik (ADB, talasemia); >100 makrositik (B12/folat).', en: '<80 microcytic (IDA, thalassemia); >100 macrocytic (B12/folate).' } },
  { id: 'lab-wbc', group: 'hematology', name: { id: 'Leukosit (WBC)', en: 'White Blood Cells (WBC)' }, range: '4,500–11,000 /µL', pearl: { id: 'Shift to the left = infeksi bakteri; leukopenia = pertimbangkan dengue/viral.', en: 'Left shift favors bacterial infection; leukopenia favors dengue/viral.' } },
  { id: 'lab-plt', group: 'hematology', name: { id: 'Trombosit (Platelets)', en: 'Platelets' }, range: '150,000–450,000 /µL', pearl: { id: 'Trombosit <100.000/µL + hemokonsentrasi (Ht naik ≥20%) = curiga DHF.', en: 'Platelets <100k + hemoconcentration (Hct ↑≥20%) = warning sign for DHF.' } },
  { id: 'lab-na', group: 'electrolytes', name: { id: 'Natrium (Na⁺)', en: 'Sodium (Na⁺)' }, range: '135–145 mEq/L', pearl: { id: 'Koreksi Na⁺ terlalu cepat pada hiponatremia kronis berisiko ODS.', en: 'Rapid correction of chronic hyponatremia risks osmotic demyelination.' } },
  { id: 'lab-k', group: 'electrolytes', name: { id: 'Kalium (K⁺)', en: 'Potassium (K⁺)' }, range: '3.5–5.0 mEq/L', pearl: { id: 'DKA: tahan insulin bila K⁺ <3,3 mEq/L. Hiperkalemia: EKG peaked T.', en: 'DKA: hold insulin if K⁺ <3.3. Hyperkalemia: peaked T waves.' } },
  { id: 'lab-ca', group: 'electrolytes', name: { id: 'Kalsium Total (Ca²⁺)', en: 'Total Calcium (Ca²⁺)' }, range: '8.5–10.5 mg/dL', pearl: { id: 'Koreksi: Ca terukur + 0,8 × (4,0 − albumin).', en: 'Corrected Ca = measured Ca + 0.8 × (4.0 − albumin).' } },
  { id: 'lab-cl', group: 'electrolytes', name: { id: 'Klorida (Cl⁻)', en: 'Chloride (Cl⁻)' }, range: '98–106 mEq/L', pearl: { id: 'Dipakai menghitung Anion Gap: Na⁺ − (Cl⁻ + HCO₃⁻) normal 8–12.', en: 'Used for Anion Gap: Na⁺ − (Cl⁻ + HCO₃⁻), normal 8–12 mEq/L.' } },
  { id: 'lab-ph', group: 'abg', name: { id: 'pH Arteri', en: 'Arterial pH' }, range: '7.35–7.45', pearl: { id: '<7,35 asidemia; >7,45 alkalemia.', en: '<7.35 acidemia; >7.45 alkalemia.' } },
  { id: 'lab-paco2', group: 'abg', name: { id: 'PaCO₂', en: 'PaCO₂' }, range: '35–45 mmHg', pearl: { id: 'Komponen respiratorik; tinggi = asidosis respiratorik.', en: 'Respiratory component; elevated = respiratory acidosis.' } },
  { id: 'lab-hco3', group: 'abg', name: { id: 'HCO₃⁻ (Bikarbonat)', en: 'HCO₃⁻ (Bicarbonate)' }, range: '22–26 mEq/L', pearl: { id: 'Komponen metabolik; rendah = asidosis metabolik.', en: 'Metabolic component; low = metabolic acidosis.' } },
  { id: 'lab-gds', group: 'chemistry', name: { id: 'Glukosa Puasa / Sewaktu', en: 'Fasting / Random Glucose' }, range: '70–99 / <140 mg/dL', pearl: { id: 'DM: GDP ≥126, GDS ≥200 + gejala klasik, atau HbA1c ≥6,5%.', en: 'DM criteria: FPG ≥126, random ≥200 + symptoms, or HbA1c ≥6.5%.' } },
  { id: 'lab-cr', group: 'chemistry', name: { id: 'Kreatinin Serum', en: 'Serum Creatinine' }, range: '0.6–1.3 mg/dL', pearl: { id: 'Kenaikan ≥0,3 mg/dL dalam 48 jam memenuhi kriteria AKI (KDIGO).', en: 'Rise ≥0.3 mg/dL within 48 hours meets KDIGO AKI criteria.' } },
  { id: 'lab-sgot', group: 'chemistry', name: { id: 'AST (SGOT) / ALT (SGPT)', en: 'AST (SGOT) / ALT (SGPT)' }, range: '10–40 U/L', pearl: { id: 'AST:ALT >2:1 = curiga hepatitis alkoholik; ALT dominan = viral.', en: 'AST:ALT >2:1 suggests alcoholic injury; ALT predominance favors viral.' } },
  { id: 'lab-up', group: 'urinalysis', name: { id: 'Protein Urin Dipstick', en: 'Urine Dipstick Protein' }, range: 'Negatif / Trace', pearl: { id: '≥+1 dengan TD ≥140/90 pada usia ≥20 mgg = evaluasi preeklampsia.', en: '≥1+ with BP ≥140/90 at ≥20 weeks = evaluate for preeclampsia.' } },
];

export interface EcgTerritory {
  id: string;
  leads: string;
  territory: BilingualText;
  artery: string;
  clue: BilingualText;
}

export const ECG_TERRITORIES: EcgTerritory[] = [
  { id: 'ecg-ant', leads: 'V1–V4', territory: { id: 'Anterior / Anteroseptal', en: 'Anterior / Anteroseptal' }, artery: 'LAD', clue: { id: 'Elevasi ST luas V1–V4, risiko gagal jantung & syok kardiogenik tinggi.', en: 'V1–V4 ST elevation; high risk for LV dysfunction and shock.' } },
  { id: 'ecg-inf', leads: 'II, III, aVF', territory: { id: 'Inferior', en: 'Inferior' }, artery: 'RCA (80%)', clue: { id: 'Cek V4R bila hipotensi! Hindari nitrat pada infark ventrikel kanan.', en: 'Check V4R if hypotensive; avoid nitrates in RV infarction.' } },
  { id: 'ecg-lat', leads: 'I, aVL, V5–V6', territory: { id: 'Lateral', en: 'Lateral' }, artery: 'LCx', clue: { id: 'Sering disertai depresi ST resiprokal di sadapan inferior.', en: 'Often accompanied by reciprocal ST depression in inferior leads.' } },
  { id: 'ecg-post', leads: 'V1–V3 (depresi ST) → V7–V9', territory: { id: 'Posterior', en: 'Posterior' }, artery: 'RCA / LCx', clue: { id: 'Gelombang R tinggi & ST depresi horizontal di V1–V3.', en: 'Tall R waves and horizontal ST depression in V1–V3.' } },
];

export const EXAM_WEEK_CHECKLIST_ITEMS: Array<{ id: string; label: BilingualText; group: 'docs' | 'gear' | 'mindset' }> = [
  { id: 'ew-ktp', group: 'docs', label: { id: 'KTP / identitas resmi asli yang masih berlaku', en: 'Valid original national ID (KTP) or passport' } },
  { id: 'ew-card', group: 'docs', label: { id: 'Kartu peserta ujian cetak (CBT & OSCE)', en: 'Printed exam admission card (CBT & OSCE)' } },
  { id: 'ew-loc', group: 'docs', label: { id: 'Cek lokasi gedung, ruang ujian, dan waktu tiba H-1', en: 'Verify venue location, room, and arrival time 1 day prior' } },
  { id: 'ew-coat', group: 'gear', label: { id: 'Jas dokter bersih, pakaian rapi & name tag (OSCE)', en: 'Clean white coat, professional attire, and name tag (OSCE)' } },
  { id: 'ew-steth', group: 'gear', label: { id: 'Stetoskop, penlight, jam tangan berdetik & pulpen', en: 'Stethoscope, penlight, analog watch, and black pen' } },
  { id: 'ew-meal', group: 'gear', label: { id: 'Air minum, camilan ringan & sarapan rendah gula sebelum berangkat', en: 'Water bottle, light snacks, and balanced breakfast' } },
  { id: 'ew-sleep', group: 'mindset', label: { id: 'Tidur cukup 7–8 jam malam sebelum ujian (stop belajar pukul 21.00)', en: 'Sleep 7–8 hours the night before (stop reviewing by 9 PM)' } },
  { id: 'ew-pace', group: 'mindset', label: { id: 'Aturan CBT: maksimal ~80 detik/soal, tandai yang ragu lalu lanjut', en: 'CBT rule: ~80 sec/question max; flag uncertain items and move on' } },
  { id: 'ew-osce', group: 'mindset', label: { id: 'Aturan OSCE: tarik napas di pintu stasiun, cuci tangan & empati dulu', en: 'OSCE rule: pause at the door, sanitize hands, and lead with empathy' } },
];

export const SKDI_LEVEL_DESCRIPTIONS: Record<SkdiLevel, BilingualText> = {
  '4A': { id: 'Tuntas mandiri di layanan primer', en: 'Manage independently to completion' },
  '3B': { id: 'Gawat darurat: stabilisasi & rujuk segera', en: 'Emergency: stabilize & refer immediately' },
  '3A': { id: 'Non-gawat: diagnosis, terapi awal & rujuk', en: 'Non-emergency: diagnose, initial Rx & refer' },
  '2': { id: 'Kenali klinis & rujuk langsung', en: 'Recognize clinically & refer directly' },
  '1': { id: 'Kenali & jelaskan gambaran umum', en: 'Recognize & explain general concept' },
};

// Default SKDI competency mapping by chapter ID (used cleanly without altering all 93 lines).
export function getChapterSkdiLevel(chapterId: string): SkdiLevel {
  const level4A = [
    'cv-htn', 'resp-asthma', 'resp-cap', 'resp-tb', 'resp-urti',
    'neuro-tth', 'neuro-migraine', 'neuro-vertigo', 'neuro-bells',
    'gi-gerd', 'gi-gastritis', 'gi-hepa',
    'ku-uti', 'ku-pyelo',
    'rep-anc', 'rep-labor', 'rep-sti', 'rep-contraception',
    'end-dm', 'end-obesity', 'end-malnutrition',
    'hem-anemia-micro', 'hem-dengue', 'hem-anaphylaxis',
    'msk-sprain', 'msk-oa', 'msk-gout', 'msk-lbp',
    'derm-impetigo', 'derm-tinea', 'derm-herpes', 'derm-eczema', 'derm-urticaria', 'derm-leprosy',
    'ent-conj', 'ent-refrac', 'ent-oe', 'ent-ar', 'ent-sinus', 'ent-tons', 'ent-epi',
    'psy-gad', 'psy-ptsd', 'psy-soma',
    'ph-epi', 'ph-puskesmas', 'ph-law', 'ph-bioethics', 'ph-forensic',
  ];
  const level3B = [
    'cv-acs', 'cv-arrhythmia', 'cv-hf',
    'resp-pneumo', 'resp-dyspnea', 'resp-effusion', 'resp-copd',
    'neuro-stroke', 'neuro-seizure', 'neuro-meningitis',
    'gi-abdomen', 'gi-obstruction', 'gi-pancreatitis',
    'ku-aki', 'ku-nephritic',
    'rep-preeclampsia', 'rep-pph', 'rep-ectopic', 'rep-dystocia',
    'end-dka', 'end-electrolyte',
    'msk-fracture', 'msk-septic',
    'ent-glaucoma', 'ent-keratitis', 'ent-fb',
    'psy-psychosis', 'psy-emerg',
  ];
  const level2 = ['cv-chd', 'cv-valve', 'hem-leukemia', 'rep-dystocia'];
  if (level4A.some((k) => chapterId.includes(k))) return '4A';
  if (level3B.some((k) => chapterId.includes(k))) return '3B';
  if (level2.some((k) => chapterId.includes(k))) return '2';
  return '3A';
}

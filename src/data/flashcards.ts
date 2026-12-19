import type { FlashcardItem } from '../types/study';

export const HIGH_YIELD_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-acs',
    systemId: 'cardiovascular',
    title: { id: 'Tatalaksana Awal ACS (STEMI)', en: 'Initial ACS (STEMI) Protocol' },
    prompt: {
      id: 'Apa komponen awal tatalaksana ACS di IGD dan kapan nitrat harus dihindari?',
      en: 'What are the key immediate steps for ACS in the ED, and when are nitrates contraindicated?',
    },
    answer: {
      id: 'Oksigen hanya bila SpO2 <90%, Aspirin kunyah 160–320 mg (+ P2Y12), Nitrat SL jika nyeri & stabil, Morfin selektif, serta target PCI <90–120 mnt atau fibrinolitik <30 mnt.',
      en: 'Oxygen only if SpO2 <90%, chewed aspirin 160–320 mg (+ P2Y12), SL nitrate if safe, selective morphine, and reperfusion (PCI <90–120 min or fibrinolysis <30 min).',
    },
    memoryTip: {
      id: 'Hindari nitrat pada infark ventrikel kanan (inferior ST↑ + hipotensi), TD sistolik <90 mmHg, atau pemakaian sildenafil <24 jam.',
      en: 'Avoid nitrates in RV infarction (inferior MI + hypotension), SBP <90 mmHg, or recent PDE-5 inhibitor use (<24–48h).',
    },
  },
  {
    id: 'fc-light',
    systemId: 'respiratory',
    title: { id: 'Kriteria Light (Efusi Pleura)', en: 'Light’s Criteria (Pleural Effusion)' },
    prompt: {
      id: 'Kapan efusi pleura dikategorikan sebagai EKSUDAT berdasarkan kriteria Light?',
      en: 'When is a pleural effusion classified as an EXUDATE by Light’s criteria?',
    },
    answer: {
      id: 'Minimal 1 dari 3 terpenuhi: Protein pleura/serum >0,5; LDH pleura/serum >0,6; atau LDH pleura >2/3 batas atas normal LDH serum.',
      en: 'At least 1 of 3: Pleural/serum protein >0.5; pleural/serum LDH >0.6; or pleural LDH >2/3 the upper limit of normal serum LDH.',
    },
    memoryTip: {
      id: 'Eksudat: infeksi (TB, pneumonia), keganasan, emboli paru. Transudat: CHF, sirosis, sindrom nefrotik.',
      en: 'Exudate = inflammation/leaky vessels (TB, pneumonia, malignancy). Transudate = pressure imbalance (CHF, cirrhosis, nephrotic).',
    },
  },
  {
    id: 'fc-curb65',
    systemId: 'respiratory',
    title: { id: 'Skor CURB-65 (CAP)', en: 'CURB-65 Score (CAP)' },
    prompt: {
      id: 'Sebutkan komponen CURB-65 dan interpretasi rawat jalan vs rawat inap.',
      en: 'List the CURB-65 components and disposition thresholds for CAP.',
    },
    answer: {
      id: 'Confusion, Urea >7 mmol/L (BUN >19), RR ≥30x/mnt, Blood pressure <90/60 mmHg, usia ≥65 tahun. Skor 0–1: rawat jalan; 2: rawat inap; 3–5: pertimbangkan ICU.',
      en: 'Confusion, Urea >7 mmol/L (BUN >19), RR ≥30/min, BP <90/60 mmHg, Age ≥65. 0–1: outpatient; 2: ward; 3–5: consider ICU.',
    },
    memoryTip: {
      id: 'Ingat CRB-65 saat di Puskesmas tanpa laboratorium ureum.',
      en: 'Use CRB-65 in primary care (Puskesmas) when lab urea is unavailable.',
    },
  },
  {
    id: 'fc-tb-oat',
    systemId: 'respiratory',
    title: { id: 'Efek Samping OAT Lini Pertama', en: 'First-Line TB Drug Side Effects' },
    prompt: {
      id: 'Pasangkan efek samping khas dengan obat TB: urin oranye, neuropati perifer, gangguan penglihatan warna, hiperurisemia, ototoksik.',
      en: 'Match classic side effects to TB drugs: orange urine, neuropathy, optic neuritis, hyperuricemia, ototoxicity.',
    },
    answer: {
      id: 'Rifampisin: urin/keringat oranye. Isoniazid: neuropati perifer (cegah vit B6). Etambutol: neuritis optik (buta warna merah-hijau). Pirazinamid: hiperurisemia/gout. Streptomisin: ototoksik/nefrotoksik.',
      en: 'Rifampin: orange secretions. Isoniazid: neuropathy (add B6). Ethambutol: red-green optic neuritis. Pyrazinamide: hyperuricemia/gout. Streptomycin: ototoxicity/nephrotoxicity.',
    },
    memoryTip: {
      id: 'Ingat: Etambutol = E untuk Eye (mata); Rifampisin = R untuk Red/orange urine.',
      en: 'Mnemonic: Ethambutol = Eye; Rifampin = Red-orange urine; Pyridoxine protects against Isoniazid neuropathy.',
    },
  },
  {
    id: 'fc-stroke',
    systemId: 'nervous',
    title: { id: 'Bell’s Palsy vs Stroke Sentral (CN VII)', en: 'Bell’s Palsy vs Central CN VII Stroke' },
    prompt: {
      id: 'Bagaimana membedakan lesi saraf fasialis perifer (LMN) dari sentral (UMN)?',
      en: 'How do you distinguish a peripheral (LMN) facial palsy from a central (UMN) stroke?',
    },
    answer: {
      id: 'LMN (Bell’s palsy): dahi ikut lumpuh (tidak bisa angkat alis/mengerutkan dahi, lagoftalmos). UMN (stroke): dahi masih tersisa simetris, hanya mulut/bagian bawah wajah yang mencong.',
      en: 'LMN (Bell’s palsy): entire half of face affected including forehead (cannot raise eyebrow/close eye). UMN (stroke): forehead spared bilaterally; lower face droops contralaterally.',
    },
    memoryTip: {
      id: 'Bell’s palsy: kortikosteroid oral dini (<72 jam) + tetes air mata buatan & plester mata saat tidur.',
      en: 'Bell’s palsy: early oral steroids (<72h) + artificial tears and nighttime eye protection.',
    },
  },
  {
    id: 'fc-csf',
    systemId: 'nervous',
    title: { id: 'Interpretasi LCS Meningitis', en: 'CSF Profiles in Meningitis' },
    prompt: {
      id: 'Bandingkan dominasi sel, glukosa, dan protein pada meningitis bakterialis, viral, dan TB.',
      en: 'Compare cell predominance, glucose, and protein across bacterial, viral, and TB meningitis.',
    },
    answer: {
      id: 'Bakterial: PMN tinggi, glukosa sangat rendah, protein tinggi. Viral: limfosit, glukosa normal, protein normal–sedikit naik. TB: limfosit, glukosa rendah, protein sangat tinggi (pellicle/xantokrom).',
      en: 'Bacterial: neutrophils, very low glucose, high protein. Viral: lymphocytes, normal glucose, mild/normal protein. TB: lymphocytes, low glucose, very high protein.',
    },
    memoryTip: {
      id: 'Glukosa turun drastis = pikirkan Bakteri atau TB (bukan virus!).',
      en: 'Low CSF glucose strongly points to Bacterial or TB meningitis rather than viral.',
    },
  },
  {
    id: 'fc-alvarado',
    systemId: 'gi',
    title: { id: 'Skor Alvarado (Apendisitis)', en: 'Alvarado Score (Appendicitis)' },
    prompt: {
      id: 'Komponen mana pada skor Alvarado yang bernilai 2 poin?',
      en: 'Which two items in the Alvarado score carry 2 points each?',
    },
    answer: {
      id: 'Nyeri tekan RLQ / McBurney (2 poin) dan Leukositosis >10.000/µL (2 poin). Sisanya masing-masing 1 poin (MANTRELS total 10).',
      en: 'RLQ Tenderness (2 points) and Leukocytosis >10,000/µL (2 points). All other 6 criteria are 1 point each (total 10).',
    },
    memoryTip: {
      id: 'Ingat MANTRELS: T & L masing-masing ×2. Skor ≥7 = kemungkinan kuat apendisitis.',
      en: 'MANTRELS: T (tenderness) and L (leukocytosis) get 2 pts. Score ≥7 suggests likely appendicitis.',
    },
  },
  {
    id: 'fc-hbv',
    systemId: 'gi',
    title: { id: 'Serologi Hepatitis B', en: 'Hepatitis B Serology Matrix' },
    prompt: {
      id: 'Bedakan profil serologi: vaksinasi vs infeksi lampau sembuh vs infeksi kronis.',
      en: 'Distinguish HBV serology for: vaccination vs resolved past infection vs chronic infection.',
    },
    answer: {
      id: 'Vaksinasi: hanya Anti-HBs (+). Sembuh/lampau: Anti-HBs (+) & Anti-HBc IgG (+). Kronis: HBsAg (+) >6 bln & Anti-HBc IgG (+). Akut: HBsAg (+) & Anti-HBc IgM (+).',
      en: 'Vaccinated: Anti-HBs (+) alone. Resolved: Anti-HBs (+) + IgG Anti-HBc (+). Chronic: HBsAg (+) >6 mo + IgG Anti-HBc (+). Acute: HBsAg (+) + IgM Anti-HBc (+).',
    },
    memoryTip: {
      id: 'Cek Anti-HBc untuk membedakan kebal karena vaksin (-) vs pernah terinfeksi (+).',
      en: 'Anti-HBc separates vaccine immunity (negative) from natural infection history (positive).',
    },
  },
  {
    id: 'fc-aki',
    systemId: 'renal',
    title: { id: 'Indikasi Hemodialisis Cito (AEIOU)', en: 'Urgent Dialysis Indications (AEIOU)' },
    prompt: {
      id: 'Sebutkan 5 indikasi utama hemodialisis emergensi pada AKI/CKD.',
      en: 'What are the 5 classic indications for urgent hemodialysis?',
    },
    answer: {
      id: 'A: Asidosis metabolik berat refrakter; E: Elektrolit (hiperkalemia refrakter); I: Intoksikasi obat (salisilat, metanol, litium); O: Overload cairan (edema paru refrakter); U: Uremia (perikarditis, ensefalopati).',
      en: 'A: Refractory Acidosis; E: Electrolytes (hyperkalemia); I: Intoxication; O: Fluid Overload (pulmonary edema); U: Uremia (encephalopathy/pericarditis).',
    },
    memoryTip: {
      id: 'Kata kunci soal UKMPPD: “refrakter terhadap obat” atau “ensefalopati uremikum”.',
      en: 'Exam cue: “refractory to medical therapy” or uremic pericarditis/encephalopathy.',
    },
  },
  {
    id: 'fc-mgso4',
    systemId: 'reproductive',
    title: { id: 'Syarat & Antidotum MgSO4', en: 'MgSO4 Prerequisites & Antidote' },
    prompt: {
      id: 'Sebutkan 4 syarat wajib sebelum memberi MgSO4 pada preeklampsia berat/eklampsia.',
      en: 'What 4 checks are required before giving MgSO4 in severe preeclampsia/eclampsia?',
    },
    answer: {
      id: '1) Refleks patella (+), 2) Laju napas ≥16x/mnt, 3) Produksi urin ≥30 ml/jam (≥0,5 ml/kg/jam dalam 4 jam terakhir), 4) Tersedia antidotum Ca glukonas 10% 1 g (10 ml) IV pelan.',
      en: '1) Present patellar reflex, 2) RR ≥16/min, 3) Urine output ≥30 mL/h, 4) Calcium gluconate 10% (1 g / 10 mL IV slow) available at bedside.',
    },
    memoryTip: {
      id: 'Tanda toksisitas pertama MgSO4 adalah hilangnya refleks patella (sebelum depresi napas!).',
      en: 'Loss of patellar reflex is the earliest bedside sign of MgSO4 toxicity before respiratory depression.',
    },
  },
  {
    id: 'fc-dka',
    systemId: 'endocrine',
    title: { id: 'Batas Kalium pada DKA', en: 'Potassium Threshold in DKA' },
    prompt: {
      id: 'Kapan insulin IV boleh dimulai berdasarkan kadar kalium serum pada DKA?',
      en: 'When is it safe to start IV insulin in DKA based on serum potassium?',
    },
    answer: {
      id: 'Jika K+ <3,3 mEq/L: TUNDA insulin dan koreksi kalium dulu (+ cairan NaCl 0,9%). Jika K+ 3,3–5,2: beri insulin + kalium. Jika K+ >5,2: beri insulin dulu, pantau K+ tiap 2 jam.',
      en: 'If K+ <3.3 mEq/L: HOLD insulin and replete K+ first (alongside isotonic fluids). If 3.3–5.2: give insulin + K+. If >5.2: start insulin and recheck K+ every 2h.',
    },
    memoryTip: {
      id: 'Langkah paling pertama DKA selalu resusitasi cairan (NaCl 0,9%), bukan insulin langsung.',
      en: 'First step in DKA is always IV fluid resuscitation, never insulin before checking K+.',
    },
  },
  {
    id: 'fc-anaph',
    systemId: 'hematology',
    title: { id: 'Dosis Epinefrin Anafilaksis', en: 'Anaphylaxis Epinephrine Dose' },
    prompt: {
      id: 'Berapa dosis, sediaan, rute, dan lokasi injeksi epinefrin pada syok anafilaksis dewasa?',
      en: 'What is the exact dose, concentration, route, and injection site for adult anaphylaxis?',
    },
    answer: {
      id: 'Epinefrin 0,3–0,5 mg (0,3–0,5 mL dari ampul 1:1000) secara INTRAMUSKULAR di m. vastus lateralis (paha anterolateral), dapat diulang tiap 5–15 menit bila belum membaik.',
      en: 'Epinephrine 0.3–0.5 mg (0.3–0.5 mL of 1:1000) IM into the mid-outer thigh (vastus lateralis); repeat every 5–15 min if needed.',
    },
    memoryTip: {
      id: 'Antihistamin dan steroid hanya tambahan — jangan pernah menunda epinefrin IM!',
      en: 'Antihistamines and steroids are adjuncts only — never delay IM epinephrine.',
    },
  },
  {
    id: 'fc-leprosy',
    systemId: 'integumentary',
    title: { id: '3 Tanda Kardinal Kusta (Morbus Hansen)', en: '3 Cardinal Signs of Leprosy' },
    prompt: {
      id: 'Sebutkan 3 tanda kardinal Morbus Hansen dan perbedaan jumlah lesi PB vs MB.',
      en: 'Name the 3 cardinal signs of leprosy and the lesion count cutoff for PB vs MB.',
    },
    answer: {
      id: '1) Bercak kulit hipopigmentasi/eritema disertai baal (anestesi), 2) Penebalan saraf tepi + gangguan fungsi, 3) BTA positif dari slit-skin smear. PB: ≤5 lesi (6 bln MDT); MB: >5 lesi (12 bln MDT).',
      en: '1) Hypopigmented/erythematous patch with loss of sensation, 2) Thickened peripheral nerve with deficit, 3) Positive AFB smear. PB: ≤5 lesions (6 mo MDT); MB: >5 lesions (12 mo MDT).',
    },
    memoryTip: {
      id: 'Cukup 1 dari 3 tanda kardinal untuk menegakkan diagnosis kusta.',
      en: 'Even 1 of the 3 cardinal signs confirms the diagnosis of Morbus Hansen.',
    },
  },
  {
    id: 'fc-centor',
    systemId: 'sense',
    title: { id: 'Kriteria Centor (Faringitis)', en: 'Modified Centor Criteria' },
    prompt: {
      id: 'Sebutkan kriteria Centor untuk menilai risiko faringitis Streptococcus grup A (GAS).',
      en: 'List the Centor criteria used to assess Group A Strep pharyngitis probability.',
    },
    answer: {
      id: '1) Demam (>38°C), 2) Tidak ada batuk, 3) Limfadenopati servikal anterior nyeri, 4) Eksudat/bengkak tonsil. (McIsaac: +1 jika usia 3–14 thn, -1 jika ≥45 thn).',
      en: '1) Fever (>38°C), 2) Absence of cough, 3) Tender anterior cervical nodes, 4) Tonsillar exudate/swelling. (McIsaac: +1 for age 3–14, -1 for ≥45).',
    },
    memoryTip: {
      id: 'Ada batuk + pilek + suara serak = jauh lebih mungkin viral (hindari antibiotik rutin).',
      en: 'Cough, rhinorrhea, and hoarseness favor viral pharyngitis — avoid unnecessary antibiotics.',
    },
  },
  {
    id: 'fc-epi',
    systemId: 'publichealth',
    title: { id: 'Sensitivitas, Spesifisitas, PPV & NPV', en: 'Sensitivity, Specificity, PPV & NPV' },
    prompt: {
      id: 'Mana yang ideal untuk skrining (rule-out) vs konfirmasi (rule-in) pada tabel 2×2?',
      en: 'Which metric rules OUT disease (screening) vs rules IN disease (confirmation)?',
    },
    answer: {
      id: 'Sensitivitas = a/(a+c): tinggi untuk skrining (SnNout). Spesifisitas = d/(b+d): tinggi untuk konfirmasi (SpPin). PPV naik jika prevalensi naik; Sens/Spes tidak berubah oleh prevalensi.',
      en: 'Sensitivity = a/(a+c): best for screening (SnNout). Specificity = d/(b+d): best for confirmation (SpPin). PPV rises with prevalence; Sens/Spec stay independent.',
    },
    memoryTip: {
      id: 'Ingat SnNout (Sensitive → Negative rules Out) & SpPin (Specific → Positive rules In).',
      en: 'SnNout (Sensitive Negative rules Out) and SpPin (Specific Positive rules In).',
    },
  },
  {
    id: 'fc-ver',
    systemId: 'publichealth',
    title: { id: 'Derajat Luka Forensik (KUHP)', en: 'Forensic Injury Grading (KUHP)' },
    prompt: {
      id: 'Bedakan luka ringan (Ps 352), sedang (Ps 351), dan berat (Ps 90 KUHP).',
      en: 'Differentiate minor (Art 352), moderate (Art 351), and severe (Art 90) injuries.',
    },
    answer: {
      id: 'Ringan (352): tidak menimbulkan penyakit/halangan kerja. Sedang (351): menimbulkan penyakit/halangan sementara menjalankan pekerjaan. Berat (90): tidak sembuh sempurna, bahaya maut, cacat permanen, gugur kandungan, hilang panca indera.',
      en: 'Minor (352): no illness or work disruption. Moderate (351): temporary inability to work/perform daily tasks. Severe (90): permanent disability, life-threatening, sensory loss, miscarriage, or >4 wks recovery without full healing.',
    },
    memoryTip: {
      id: 'Fokus pada frasa “menimbulkan halangan sementara” = Pasal 351 (luka sedang).',
      en: 'Exam clue: “temporary disruption of daily work” maps to moderate injury (Art 351).',
    },
  },
];

import type { Skdi4aCheatSheet } from '../types/study';

export const SKDI_4A_CHEAT_SHEETS: Skdi4aCheatSheet[] = [
  {
    id: 'cs-htn',
    systemId: 'cardiovascular',
    title: { id: 'Hipertensi Esensial', en: 'Essential Hypertension' },
    keywords: {
      id: 'TD ≥140/90 mmHg pada ≥2 kunjungan, sering asimtomatik atau sakit kepala tengkuk pagi.',
      en: 'BP ≥140/90 mmHg on ≥2 visits, often asymptomatic or morning occipital headache.',
    },
    goldStandard: {
      id: 'Pengukuran TD terstandar berulang (ABPM / HBPM untuk konfirmasi white-coat).',
      en: 'Standardized repeat BP measurements (ABPM / HBPM to confirm white-coat).',
    },
    firstLineTherapy: {
      id: 'Amlodipin 5–10 mg PO 1x/hari, atau Kaptopril 12,5–25 mg 2–3x/hari / Ramipril 5–10 mg 1x/hari, atau HCT 12,5–25 mg 1x/hari. (Hamil: Metildopa 250–500 mg 2–3x/hari).',
      en: 'Amlodipine 5–10 mg PO daily, Ramipril 5–10 mg daily, or HCTZ 12.5–25 mg daily. (Pregnancy: Methyldopa 250–500 mg BID–TID).',
    },
    redFlags: {
      id: 'TD ≥180/120 mmHg dengan kerusakan organ target (nyeri dada, sesak, defisit neurologis, papiledema).',
      en: 'BP ≥180/120 mmHg with target-organ damage (chest pain, dyspnea, neuro deficit, papilledema).',
    },
  },
  {
    id: 'cs-tb',
    systemId: 'respiratory',
    title: { id: 'TB Paru Dewasa (Kasus Baru)', en: 'Adult Pulmonary TB (New Case)' },
    keywords: {
      id: 'Batuk berdahak ≥2 minggu, keringat malam, demam subfebris, BB turun, riwayat kontak serumah.',
      en: 'Cough ≥2 weeks, night sweats, low-grade fever, weight loss, household contact.',
    },
    goldStandard: {
      id: 'TCM (Xpert MTB/RIF) / kultur dahak + pemeriksaan BTA & foto toraks pendukung.',
      en: 'Xpert MTB/RIF (TCM) / sputum culture + AFB smear & supporting chest X-ray.',
    },
    firstLineTherapy: {
      id: 'OAT Kategori 1 (2HRZE/4HR) dosis FDC dewasa sesuai BB: 30–37 kg (2 tab), 38–54 kg (3 tab), 55–70 kg (4 tab), ≥71 kg (5 tab) 1x/hari.',
      en: 'Category 1 ATT (2HRZE/4HR) weight-based adult FDC: 30–37 kg (2 tabs), 38–54 kg (3), 55–70 kg (4), ≥71 kg (5) daily.',
    },
    redFlags: {
      id: 'Ikterus/muntah berat (DILI), gangguan penglihatan warna (etambutol), hemoptisis masif, sesak berat, resistensi rifampisin.',
      en: 'Jaundice/severe vomiting (DILI), vision changes (ethambutol), massive hemoptysis, severe dyspnea, rifampin resistance.',
    },
  },
  {
    id: 'cs-asma',
    systemId: 'respiratory',
    title: { id: 'Asma Bronkial Akut Ringan–Sedang', en: 'Mild–Moderate Acute Asthma' },
    keywords: {
      id: 'Sesak napas episodik, mengi (wheezing), batuk malam/pagi, riwayat atopi, membaik dengan bronkodilator.',
      en: 'Episodic dyspnea, wheezing, nocturnal cough, atopy history, reversible with bronchodilator.',
    },
    goldStandard: {
      id: 'Spirometri: FEV1/FVC <0,75–0,80 dengan reversibilitas FEV1 ≥12% dan ≥200 mL pasca-bronkodilator.',
      en: 'Spirometry: FEV1/FVC <0.75–0.80 with post-bronchodilator FEV1 increase ≥12% and ≥200 mL.',
    },
    firstLineTherapy: {
      id: 'Nebulisasi Salbutamol 2,5–5 mg (+ Ipratropium 0,5 mg bila sedang) tiap 20 menit ×3, lalu Metilprednisolon 32–40 mg PO 1x/hari (3–5 hari).',
      en: 'Nebulized Salbutamol 2.5–5 mg (+ Ipratropium 0.5 mg if moderate) q20m ×3, plus Prednisone/Methylprednisolone 32–40 mg PO daily (3–5 days).',
    },
    redFlags: {
      id: 'Silent chest, bicara kata per kata, sianosis, SpO2 <90%, penurunan kesadaran, kelelahan napas.',
      en: 'Silent chest, word-by-word speech, cyanosis, SpO2 <90%, altered mental status, respiratory fatigue.',
    },
  },
  {
    id: 'cs-cap',
    systemId: 'respiratory',
    title: { id: 'Pneumonia Komunitas (CAP Rawat Jalan)', en: 'Community-Acquired Pneumonia (Outpatient)' },
    keywords: {
      id: 'Demam akut, batuk produktif purulen, nyeri dada pleuritik, takipnea, ronki basah halus, CURB-65 = 0–1.',
      en: 'Acute fever, purulent cough, pleuritic pain, tachypnea, crackles, CURB-65 = 0–1.',
    },
    goldStandard: {
      id: 'Foto toraks PA/lateral menunjukkan infiltrat/konsolidasi baru yang sesuai gambaran klinis.',
      en: 'PA/lateral chest X-ray showing new infiltrate/consolidation matching clinical presentation.',
    },
    firstLineTherapy: {
      id: 'Amoksisilin 500–1000 mg PO 3x/hari (5–7 hari), atau Azitromisin 500 mg hari-1 lalu 250 mg PO 1x/hari (hari 2–5).',
      en: 'Amoxicillin 500–1000 mg PO TID (5–7 days), or Azithromycin 500 mg day 1 then 250 mg daily (days 2–5).',
    },
    redFlags: {
      id: 'CURB-65 ≥2, SpO2 <92%, hipotensi, bingung akut, muntah tak bisa minum obat oral.',
      en: 'CURB-65 ≥2, SpO2 <92%, hypotension, acute confusion, inability to tolerate oral intake.',
    },
  },
  {
    id: 'cs-bells',
    systemId: 'nervous',
    title: { id: "Bell's Palsy", en: "Bell's Palsy" },
    keywords: {
      id: 'Mulut mencong mendadak <72 jam, dahi sisi sakit tidak bisa berkerut, mata tak menutup rapat (LMN CN VII).',
      en: 'Acute unilateral facial droop <72 h, forehead cannot wrinkle, lagophthalmos (LMN CN VII).',
    },
    goldStandard: {
      id: 'Diagnosis klinis eksklusi (tidak ada defisit neurologis fokal lain atau vesikel telinga).',
      en: 'Clinical diagnosis of exclusion (no other focal neuro deficits or ear vesicles).',
    },
    firstLineTherapy: {
      id: 'Prednison 60 mg PO 1x/hari selama 5 hari lalu tapering off (mulai <72 jam) + tetes air mata buatan & plester mata saat tidur.',
      en: 'Prednisone 60 mg PO daily for 5 days then taper (start <72 h) + artificial tears & nocturnal eye taping.',
    },
    redFlags: {
      id: 'Dahi tetap simetris (pikirkan stroke!), kelemahan lengan/tungkai, nyeri hebat + vesikel telinga (Ramsay Hunt).',
      en: 'Spared forehead (suspect stroke!), limb weakness, severe ear pain + vesicles (Ramsay Hunt).',
    },
  },
  {
    id: 'cs-bppv',
    systemId: 'nervous',
    title: { id: 'BPPV (Vertigo Posisional)', en: 'BPPV (Positional Vertigo)' },
    keywords: {
      id: 'Pusing berputar singkat (<1 menit) saat menoleh/bangun tidur, mual ringan, tanpa tuli/tinitus.',
      en: 'Brief spinning vertigo (<1 min) on head turn/rolling in bed, mild nausea, no hearing loss/tinnitus.',
    },
    goldStandard: {
      id: 'Uji Dix-Hallpike positif (nistagmus torsional dengan masa laten & kelelahan).',
      en: 'Positive Dix-Hallpike test (latency-onset fatigable torsional nystagmus).',
    },
    firstLineTherapy: {
      id: 'Manuver Epley (reposisi kanalit) sebagai terapi utama; simtomatik jangka pendek Betahistin 3×6–12 mg atau Dimenhidrinat 50 mg PO bila sangat mual.',
      en: 'Epley canalith repositioning maneuver (definitive); brief symptomatic Betahistine 6–12 mg TID or Dimenhydrinate 50 mg PRN.',
    },
    redFlags: {
      id: 'Diplopia, disartria, ataksia berat, nistagmus vertikal/persisten, kelemahan fokal (vertigo sentral).',
      en: 'Diplopia, dysarthria, severe ataxia, vertical/persistent nystagmus, focal weakness (central vertigo).',
    },
  },
  {
    id: 'cs-tth',
    systemId: 'nervous',
    title: { id: 'Tension-Type Headache (TTH)', en: 'Tension-Type Headache (TTH)' },
    keywords: {
      id: 'Nyeri kepala bilateral seperti diikat pita, ringan–sedang, tidak memberat dengan aktivitas, tanpa aura/muntah.',
      en: 'Bilateral band-like tightening headache, mild–moderate, not worsened by activity, no aura/vomiting.',
    },
    goldStandard: {
      id: 'Diagnosis klinis sesuai kriteria ICHD-3 (tanpa tanda bahaya sekunder).',
      en: 'Clinical diagnosis per ICHD-3 criteria (no secondary red flags).',
    },
    firstLineTherapy: {
      id: 'Parasetamol 500–1000 mg PO tiap 6–8 jam atau Ibuprofen 400 mg PO tiap 6–8 jam (maks 10–15 hari/bulan).',
      en: 'Acetaminophen 500–1000 mg PO q6–8h or Ibuprofen 400 mg PO q6–8h (limit <10–15 days/month).',
    },
    redFlags: {
      id: 'SNOOP: onset thunderclap, demam/kaku kuduk, defisit neurologis, papiledema, usia >50 tahun onset baru.',
      en: 'SNOOP: thunderclap onset, fever/stiff neck, focal neuro deficits, papilledema, new onset >50 years.',
    },
  },
  {
    id: 'cs-gerd',
    systemId: 'gi',
    title: { id: 'GERD Tanpa Tanda Bahaya', en: 'Uncomplicated GERD' },
    keywords: {
      id: 'Rasa panas di dada (heartburn) dan regurgitasi asam terutama habis makan atau berbaring.',
      en: 'Heartburn and acid regurgitation worse after meals or lying flat.',
    },
    goldStandard: {
      id: 'Klinis + respons uji PPI (endoskopi hanya bila ada alarm symptoms atau gagal terapi).',
      en: 'Clinical + PPI trial response (endoscopy only for alarm symptoms or refractory cases).',
    },
    firstLineTherapy: {
      id: 'Omeprazol 20 mg PO 1x/hari (30 mnt sebelum makan pagi) atau Lansoprazol 30 mg 1x/hari selama 4–8 minggu + modifikasi gaya hidup.',
      en: 'Omeprazole 20 mg PO daily (30 min before breakfast) or Lansoprazole 30 mg daily for 4–8 weeks + lifestyle changes.',
    },
    redFlags: {
      id: 'Disfagia progresif, odinofagia, BB turun tanpa sebab, hematemesis/melena, anemia defisiensi besi, onset >50 th.',
      en: 'Progressive dysphagia, odynophagia, unexplained weight loss, hematemesis/melena, iron-deficiency anemia, age >50.',
    },
  },
  {
    id: 'cs-diare',
    systemId: 'gi',
    title: { id: 'Diare Akut Dewasa (Tanpa Dehidrasi Berat)', en: 'Acute Adult Diarrhea' },
    keywords: {
      id: 'BAB cair ≥3x/hari <14 hari, kram perut ringan, tanpa darah/lendir masif atau demam tinggi.',
      en: 'Watery stools ≥3×/day for <14 days, mild cramps, no gross blood or high fever.',
    },
    goldStandard: {
      id: 'Diagnosis klinis & penilaian derajat dehidrasi (feses rutin/kultur hanya bila berat/berdarah).',
      en: 'Clinical dehydration grading (stool studies only if severe, bloody, or prolonged).',
    },
    firstLineTherapy: {
      id: 'Oralit (ORS) tiap BAB cair sesuai kebutuhan + Loperamid awal 4 mg lalu 2 mg tiap diare (maks 16 mg/hari, hindari bila disentri/demam).',
      en: 'Oral Rehydration Solution (ORS) after each loose stool + Loperamide 4 mg then 2 mg PRN (max 16 mg/d; avoid if fever/bloody).',
    },
    redFlags: {
      id: 'BAB berdarah/lendir, demam tinggi, tanda dehidrasi berat (hipotensi, oliguria, letargi), gagal asupan oral.',
      en: 'Bloody/mucoid stools, high fever, severe dehydration (hypotension, oliguria, lethargy), failed oral intake.',
    },
  },
  {
    id: 'cs-isk',
    systemId: 'renal',
    title: { id: 'ISK Bawah (Sistitis Akut Tanpa Komplikasi)', en: 'Uncomplicated Acute Cystitis' },
    keywords: {
      id: 'Perempuan sehat tidak hamil: disuria, frekuensi, urgensi, nyeri suprapubik tanpa demam/nyeri pinggang.',
      en: 'Healthy non-pregnant woman: dysuria, frequency, urgency, suprapubic pain, no fever/flank pain.',
    },
    goldStandard: {
      id: 'Urinalisis (leukosit esterase +, nitrit +, piuria) & kultur urin bila berulang/komplikasi.',
      en: 'Urinalysis (leukocyte esterase +, nitrites +, pyuria) & urine culture if recurrent/complicated.',
    },
    firstLineTherapy: {
      id: 'Nitrofurantoin 100 mg PO 2x/hari selama 5 hari, atau Fosfomisin 3 g PO dosis tunggal.',
      en: 'Nitrofurantoin 100 mg PO BID for 5 days, or Fosfomycin 3 g PO single dose.',
    },
    redFlags: {
      id: 'Demam ≥38°C, menggigil, nyeri ketok CVA (pielonefritis), hamil, pria, kateter urin, atau retensi.',
      en: 'Fever ≥38°C, chills, CVA tenderness (pyelonephritis), pregnancy, male sex, catheter, or retention.',
    },
  },
  {
    id: 'cs-dm2',
    systemId: 'endocrine',
    title: { id: 'DM Tipe 2 Tanpa Komplikasi', en: 'Uncomplicated Type 2 Diabetes' },
    keywords: {
      id: 'Poliuria, polidipsia, polifagia, BB turun perlahan, faktor risiko obesitas/riwayat keluarga.',
      en: 'Polyuria, polydipsia, polyphagia, gradual weight loss, obesity/family history.',
    },
    goldStandard: {
      id: 'GDP ≥126 mg/dL, atau GDS/TTGO 2 jam ≥200 mg/dL, atau HbA1c ≥6,5%.',
      en: 'FPG ≥126 mg/dL, or 2-h OGTT / random glucose ≥200 mg/dL, or HbA1c ≥6.5%.',
    },
    firstLineTherapy: {
      id: 'Metformin 500 mg PO 1–2x/hari saat makan (titrasi bertahap hingga maks 2000–2550 mg/hari) + edukasi diet & aktivitas fisik.',
      en: 'Metformin 500 mg PO once–twice daily with meals (titrate up to 2000–2550 mg/d) + nutrition & exercise.',
    },
    redFlags: {
      id: 'Napas Kussmaul/keton urin (+) (DKA), GDS >600 mg/dL + dehidrasi berat (HHS), hipoglikemia <70 mg/dL, ulkus kaki terinfeksi.',
      en: 'Kussmaul breathing/ketonuria (DKA), BG >600 + severe dehydration (HHS), hypoglycemia <70 mg/dL, infected foot ulcer.',
    },
  },
  {
    id: 'cs-dyslip',
    systemId: 'endocrine',
    title: { id: 'Dislipidemia', en: 'Dyslipidemia' },
    keywords: {
      id: 'Skrening rutin dewasa/komorbid DM/HTN menunjukkan LDL tinggi, trigliserida tinggi, atau HDL rendah.',
      en: 'Routine screening in adults/DM/HTN showing elevated LDL, triglycerides, or low HDL.',
    },
    goldStandard: {
      id: 'Profil lipid puasa lengkap (kolesterol total, LDL, HDL, trigliserida).',
      en: 'Fasting full lipid panel (total cholesterol, LDL, HDL, triglycerides).',
    },
    firstLineTherapy: {
      id: 'Modifikasi gaya hidup + Simvastatin 10–40 mg PO malam hari atau Atorvastatin 10–20 mg PO 1x/hari (sesuai risiko KV).',
      en: 'Lifestyle changes + Simvastatin 10–40 mg PO nightly or Atorvastatin 10–20 mg daily (per CV risk).',
    },
    redFlags: {
      id: 'Trigliserida ≥500 mg/dL (risiko pankreatitis akut), nyeri otot berat/urin gelap pasca-statin (rabdomiolisis).',
      en: 'Triglycerides ≥500 mg/dL (pancreatitis risk), severe myalgia/dark urine on statin (rhabdomyolysis).',
    },
  },
  {
    id: 'cs-dengue',
    systemId: 'hematology',
    title: { id: 'Demam Dengue Tanpa Tanda Bahaya', en: 'Dengue Fever (No Warning Signs)' },
    keywords: {
      id: 'Demam tinggi mendadak 2–7 hari (pelana kuda), nyeri retro-orbital, mialgia, leukopenia/trombositopenia.',
      en: 'Sudden high fever 2–7 days, retro-orbital pain, myalgia, leukopenia/thrombocytopenia.',
    },
    goldStandard: {
      id: 'NS1 (hari 1–5) atau IgM/IgG anti-dengue (≥hari 5) + darah lengkap serial (Ht, trombosit).',
      en: 'NS1 (days 1–5) or IgM/IgG serology (≥day 5) + serial CBC (Hct, platelets).',
    },
    firstLineTherapy: {
      id: 'Cairan oral adekuat (target urin jernih cukup) + Parasetamol 500–1000 mg PO tiap 6 jam (maks 4 g/hari). Hindari NSAID/aspirin.',
      en: 'Adequate oral fluids + Acetaminophen 500–1000 mg PO q6h (max 4 g/d). Avoid NSAIDs/aspirin.',
    },
    redFlags: {
      id: 'Nyeri perut hebat, muntah terus-menerus, perdarahan mukosa, letargi, kenaikan Ht ≥20%, akral dingin/syok.',
      en: 'Severe abdominal pain, persistent vomiting, mucosal bleeding, lethargy, Hct rise ≥20%, cold extremities/shock.',
    },
  },
  {
    id: 'cs-anaph',
    systemId: 'hematology',
    title: { id: 'Syok Anafilaksis (Tatalaksana Awal)', en: 'Anaphylaxis (Initial Emergency)' },
    keywords: {
      id: 'Menit–jam pasca-pemicu (obat/makanan/sengatan): urtikaria, mengi/stridor, hipotensi, muntah.',
      en: 'Minutes after trigger: urticaria, wheezing/stridor, hypotension, GI distress.',
    },
    goldStandard: {
      id: 'Diagnosis klinis cepat berdasarkan keterlibatan ≥2 sistem organ pasca-paparan alergen.',
      en: 'Rapid clinical diagnosis with ≥2 organ systems involved after allergen exposure.',
    },
    firstLineTherapy: {
      id: 'Epinefrin 1:1000 (1 mg/mL) 0,3–0,5 mg IM di paha anterolateral (m. vastus lateralis); ulang tiap 5–15 menit bila perlu + O2 & kristaloid IV.',
      en: 'Epinephrine 1:1000 (1 mg/mL) 0.3–0.5 mg IM into anterolateral thigh; repeat q5–15m as needed + O2 & IV crystalloid.',
    },
    redFlags: {
      id: 'Obstruksi jalan napas atas progresif, hipotensi refrakter, risiko reaksi bifasik (wajib observasi ketat).',
      en: 'Progressive airway obstruction, refractory shock, biphasic reaction risk (strict observation required).',
    },
  },
  {
    id: 'cs-gout',
    systemId: 'musculoskeletal',
    title: { id: 'Artritis Gout Akut (Podagra)', en: 'Acute Gout Flare (Podagra)' },
    keywords: {
      id: 'Monoartritis akut sangat nyeri, bengkak, merah di MTP-1 (ibu jari kaki) pasca-makanan tinggi purin/alkohol.',
      en: 'Acute exquisitely painful, red, swollen 1st MTP joint after purine-rich meal/alcohol.',
    },
    goldStandard: {
      id: 'Aspirasi cairan sendi: kristal monosodium urat berbentuk jarum birefringence negatif kuat.',
      en: 'Joint aspiration: needle-shaped negatively birefringent monosodium urate crystals.',
    },
    firstLineTherapy: {
      id: 'Natrium diklofenak 50 mg PO 2–3x/hari (atau Naproksen 500 mg 2x/hari) atau Kolkisin 1 mg lalu 0,5 mg 1 jam kemudian (bila ginjal normal). Jangan mulai alopurinol saat akut.',
      en: 'Diclofenac 50 mg PO BID–TID (or Naproxen 500 mg BID) or Colchicine 1 mg then 0.5 mg 1 h later (normal renal). Do not start allopurinol acutely.',
    },
    redFlags: {
      id: 'Demam tinggi & kaku gerak ekstrem (waspada artritis septik!), gagal ginjal berat, keterlibatan poliartikular mendadak.',
      en: 'High fever & extreme pain on motion (rule out septic arthritis!), severe CKD, sudden polyarticular spread.',
    },
  },
  {
    id: 'cs-tinea',
    systemId: 'integumentary',
    title: { id: 'Tinea Korporis / Kruris', en: 'Tinea Corporis / Cruris' },
    keywords: {
      id: 'Plak eritema anular gatal (makin gatal saat berkeringat), tepi lebih aktif berskuama dengan central healing.',
      en: 'Pruritic annular erythematous plaque (worse with sweating), active scaly border with central healing.',
    },
    goldStandard: {
      id: 'Kerokan kulit tepi lesi + KOH 10–20% menunjukkan hifa panjang bersepta & artrospora.',
      en: 'Skin scraping with 10–20% KOH showing long septate hyphae and arthrospores.',
    },
    firstLineTherapy: {
      id: 'Krim Mikonazol 2% atau Ketokonazol 2% topikal 2x/hari selama 2–4 minggu (lanjut 1–2 minggu pasca-sembuh). Luas: Terbinafin 250 mg PO 1x/hari (2–4 minggu).',
      en: 'Topical Miconazole 2% or Ketoconazole 2% cream BID for 2–4 weeks. Extensive: oral Terbinafine 250 mg daily (2–4 weeks).',
    },
    redFlags: {
      id: 'Tinea incognito akibat steroid topikal, infeksi bakteri sekunder bernanah, lesi sangat luas pada imunokompromais.',
      en: 'Tinea incognito from steroid misuse, purulent bacterial superinfection, widespread disease in immunocompromised host.',
    },
  },
  {
    id: 'cs-impetigo',
    systemId: 'integumentary',
    title: { id: 'Impetigo Krustosa (Non-Bulosa)', en: 'Non-Bullous Impetigo' },
    keywords: {
      id: 'Anak dengan vesikel/pustul pecah membentuk krusta kuning kecokelatan (honey-colored crust) di sekitar mulut/hidung.',
      en: 'Child with ruptured vesicles forming honey-colored crusts around mouth/nose.',
    },
    goldStandard: {
      id: 'Diagnosis klinis (kultur/Gram swab lesi bila gagal terapi atau wabah).',
      en: 'Clinical diagnosis (lesion swab/culture if treatment fails or outbreak).',
    },
    firstLineTherapy: {
      id: 'Lesi terbatas: Salep Mupirosin 2% topikal 3x/hari (5–7 hari). Luas/multipel (dewasa): Sefaleksin 500 mg PO 2–4x/hari atau Kloksasilin 500 mg PO 4x/hari (7 hari).',
      en: 'Limited: topical Mupirocin 2% TID (5–7 d). Extensive (adult): Cephalexin 500 mg PO BID–QID (7 days).',
    },
    redFlags: {
      id: 'Demam tinggi, selulitis luas, nyeri hebat, urin berwarna teh (waspada GNAPS pasca-streptokokus).',
      en: 'High fever, spreading cellulitis, severe pain, cola-colored urine (post-strep GN risk).',
    },
  },
  {
    id: 'cs-konj',
    systemId: 'sense',
    title: { id: 'Konjungtivitis Bakterial Akut', en: 'Acute Bacterial Conjunctivitis' },
    keywords: {
      id: 'Mata merah tidak nyeri, sekret mukopurulen/lengket saat bangun tidur, visus normal, injeksi konjungtiva.',
      en: 'Painless red eye, mucopurulent morning crusting, normal visual acuity, conjunctival injection.',
    },
    goldStandard: {
      id: 'Pemeriksaan klinis mata (visus normal, tanpa injeksi siliar; apusan Gram bila sekret sangat purulen/gonore).',
      en: 'Clinical eye exam (normal acuity, no ciliary flush; Gram stain if hyperpurulent/gonococcal).',
    },
    firstLineTherapy: {
      id: 'Tetes mata Kloramfenikol 0,5% atau Tobramisin 0,3% 1 tetes tiap 2–4 jam (atau salep malam hari) selama 5–7 hari.',
      en: 'Chloramphenicol 0.5% or Tobramycin 0.3% eye drops q2–4h for 5–7 days.',
    },
    redFlags: {
      id: 'Visus menurun, nyeri hebat, fotofobia, kornea keruh, pupil mid-dilatasi, pengguna lensa kontak (risiko ulkus kornea).',
      en: 'Decreased acuity, severe pain, photophobia, corneal haze, fixed pupil, contact lens wearer (corneal ulcer risk).',
    },
  },
  {
    id: 'cs-oma',
    systemId: 'sense',
    title: { id: 'Otitis Media Akut (OMA)', en: 'Acute Otitis Media (AOM)' },
    keywords: {
      id: 'Nyeri telinga akut (otalgia), demam, riwayat ISPA baru, membran timpani hiperemis/menonjol (bulging).',
      en: 'Acute ear pain (otalgia), fever, recent URI, bulging/erythematous tympanic membrane.',
    },
    goldStandard: {
      id: 'Otoskopi menunjukkan membran timpani bulging sedang–berat atau otore akut.',
      en: 'Otoscopy showing moderate–severe bulging tympanic membrane or acute otorrhea.',
    },
    firstLineTherapy: {
      id: 'Dewasa: Amoksisilin 500 mg PO 3x/hari (5–7 hari) + Parasetamol/Ibuprofen. Bila alergi penisilin: Azitromisin 500 mg hari-1 lalu 250 mg hari 2–5.',
      en: 'Adult: Amoxicillin 500 mg PO TID (5–7 d) + analgesia. Penicillin allergy: Azithromycin 500 mg day 1 then 250 mg days 2–5.',
    },
    redFlags: {
      id: 'Bengkak/nyeri belakang telinga (mastoiditis), vertigo berat, paresis fasialis, kaku kuduk/tanda meningitis.',
      en: 'Post-auricular swelling/tenderness (mastoiditis), severe vertigo, facial palsy, meningismus.',
    },
  },
  {
    id: 'cs-insomnia',
    systemId: 'psychiatry',
    title: { id: 'Insomnia Non-Organik', en: 'Primary / Non-Organic Insomnia' },
    keywords: {
      id: 'Sulit memulai/mempertahankan tidur atau bangun terlalu pagi ≥3 malam/minggu disertai lelah siang hari.',
      en: 'Difficulty initiating/maintaining sleep ≥3 nights/week with daytime fatigue.',
    },
    goldStandard: {
      id: 'Anamnesis pola tidur (sleep diary ≥2 minggu) & singkirkan depresi, cemas, OSA, serta obat/kafein.',
      en: 'Sleep history/diary (≥2 weeks) ruling out depression, anxiety, OSA, and stimulants.',
    },
    firstLineTherapy: {
      id: 'Lini pertama non-obat: Sleep hygiene & CBT-I. Jangka pendek sangat selektif bila perlu saja (mis. Zolpidem 5–10 mg PO sebelum tidur <2 minggu).',
      en: 'First-line non-drug: Sleep hygiene & CBT-I. Brief adjunct only if severe (e.g., Zolpidem 5–10 mg PO QHS <2 weeks).',
    },
    redFlags: {
      id: 'Ideasi bunuh diri/depresi berat, episode mania, mendengkur dengan henti napas (OSA), ketergantungan sedatif.',
      en: 'Suicidal ideation/severe depression, mania, witnessed apneas (OSA), sedative dependence.',
    },
  },
  {
    id: 'cs-faringitis',
    systemId: 'sense',
    title: { id: 'Faringitis Akut (GAS vs Viral)', en: 'Acute Pharyngitis (GAS vs Viral)' },
    keywords: {
      id: 'Nyeri menelan akut, demam >38°C, eksudat tonsil, kelenjar servikal anterior nyeri, TANPA batuk (Centor ≥3).',
      en: 'Acute sore throat, fever >38°C, tonsillar exudate, tender anterior cervical nodes, NO cough (Centor ≥3).',
    },
    goldStandard: {
      id: 'Skor Centor/McIsaac + swab tenggorok / Rapid Antigen Detection Test (RADT) untuk Streptokokus grup A.',
      en: 'Centor/McIsaac score + throat swab / RADT for Group A Strep.',
    },
    firstLineTherapy: {
      id: 'GAS (Centor tinggi/RADT+): Amoksisilin 500 mg PO 2–3×/hari (10 hari) atau Benzatin penisilin G 1,2 juta IU IM tunggal. Viral: suportif/analgesik.',
      en: 'GAS: Amoxicillin 500 mg PO BID–TID (10 d) or Benzathine Penicillin G 1.2 MU IM once. Viral: supportive care only.',
    },
    redFlags: {
      id: 'Trismus, uvula deviasi, suara muffled/hot potato (abses peritonsil), stridor, sesak napas.',
      en: 'Trismus, uvular deviation, muffled voice (peritonsillar abscess), stridor, airway compromise.',
    },
  },
  {
    id: 'cs-rhinitis',
    systemId: 'sense',
    title: { id: 'Rinitis Alergi', en: 'Allergic Rhinitis' },
    keywords: {
      id: 'Bersin berulang pagi hari, rinore encer, hidung gatal/tersumbat, konka livide edema, allergic salute/shiner.',
      en: 'Paroxysmal morning sneezing, watery rhinorrhea, nasal itch/congestion, pale boggy turbinates.',
    },
    goldStandard: {
      id: 'Diagnosis klinis klasik (skin prick test / IgE spesifik bila perlu konfirmasi alergen).',
      en: 'Classic clinical diagnosis (skin prick test / specific IgE if needed).',
    },
    firstLineTherapy: {
      id: 'Hindari alergen + Antihistamin generasi 2 (Cetirizin 10 mg atau Loratadin 10 mg PO 1×/hari). Persisten sedang–berat: semprot hidung steroid (Flutikason/Mometason).',
      en: 'Allergen avoidance + 2nd-gen antihistamine (Cetirizine 10 mg or Loratadine 10 mg daily); intranasal steroid for persistent/moderate disease.',
    },
    redFlags: {
      id: 'Sekret purulen unilateral berbau busuk (benda asing/tumor), epistaksis berulang, polip hidung obstruksi total.',
      en: 'Unilateral foul purulent discharge (foreign body/mass), recurrent epistaxis, complete obstruction.',
    },
  },
  {
    id: 'cs-sinusitis',
    systemId: 'sense',
    title: { id: 'Rinosinusitis Akut', en: 'Acute Rhinosinusitis' },
    keywords: {
      id: 'Hidung tersumbat, sekret mukopurulen, nyeri/tekan wajah memberat saat menunduk, >10 hari atau double sickening.',
      en: 'Nasal congestion, purulent discharge, facial pressure worse bending forward, >10 days or double sickening.',
    },
    goldStandard: {
      id: 'Diagnosis klinis kriteria gejala (CT sinus hanya bila curiga komplikasi atau kronis refrakter).',
      en: 'Clinical symptom criteria (sinus CT only for suspected complications or refractory chronic disease).',
    },
    firstLineTherapy: {
      id: 'Irigasi salin + analgesik + dekongestan singkat (≤3–5 hr). Bila curiga bakterial: Amoksisilin-klavulanat 500/125 mg PO 3×/hari (5–7 hari) atau Amoksisilin 500 mg 3×/hari.',
      en: 'Saline irrigation + analgesia; if bacterial criteria met: Amoxicillin-clavulanate 500/125 mg PO TID (5–7 d) or Amoxicillin 500 mg TID.',
    },
    redFlags: {
      id: 'Edema/eritema periorbita, diplopia, nyeri kepala hebat, kaku kuduk, demam tinggi menetap (komplikasi orbita/intrakranial).',
      en: 'Periorbital swelling, diplopia, severe headache, meningismus, persistent high fever (orbital/CNS spread).',
    },
  },
  {
    id: 'cs-oe',
    systemId: 'sense',
    title: { id: 'Otitis Eksterna Akut', en: 'Acute Otitis Externa' },
    keywords: {
      id: 'Nyeri telinga pasca-berenang, nyeri tekan tragus & tarik daun telinga (+), liang telinga edema/eritema.',
      en: 'Ear pain after swimming, tragal/pinna tenderness, edematous erythematous external canal.',
    },
    goldStandard: {
      id: 'Otoskopi liang telinga (membran timpani umumnya utuh; singkirkan perforasi sebelum tetes ototoksik).',
      en: 'Otoscopy of external canal (verify intact tympanic membrane before choosing drops).',
    },
    firstLineTherapy: {
      id: 'Pembersihan debris lembut + tetes antibiotik topikal (mis. Ofloksasin atau Polimiksin B/Neomisin + hidrokortison) 3–4×/hari + jaga telinga kering.',
      en: 'Gentle aural toilet + topical antibiotic (± steroid) ear drops (e.g., Ofloxacin) + keep ear dry.',
    },
    redFlags: {
      id: 'Pasien DM/imunokompromais dengan nyeri hebat malam hari & jaringan granulasi (otitis eksterna maligna!), paresis fasialis.',
      en: 'Diabetes/immunocompromised with severe night pain & granulation tissue (malignant OE!), facial palsy.',
    },
  },
  {
    id: 'cs-migraine',
    systemId: 'nervous',
    title: { id: 'Migrain Tanpa Aura', en: 'Migraine Without Aura' },
    keywords: {
      id: 'Nyeri kepala unilateral berdenyut 4–72 jam, intensitas sedang–berat, mual/muntah, fotofobia & fonofobia.',
      en: 'Unilateral throbbing headache 4–72 h, moderate–severe, nausea, photophobia, phonophobia.',
    },
    goldStandard: {
      id: 'Kriteria klinis ICHD-3 (≥5 serangan khas, pemeriksaan neurologis normal, tanpa tanda bahaya sekunder).',
      en: 'ICHD-3 clinical criteria (≥5 typical attacks, normal neuro exam, no secondary red flags).',
    },
    firstLineTherapy: {
      id: 'Ringan–sedang: Ibuprofen 400–600 mg atau Parasetamol 1000 mg PO. Sedang–berat: Sumatriptan 50–100 mg PO (hindari pada penyakit KV). Profilaksis bila ≥4 hr/bln: Propranolol/Amitriptilin.',
      en: 'Mild–mod: Ibuprofen 400–600 mg or Acetaminophen 1000 mg. Mod–severe: Sumatriptan 50–100 mg PO (avoid in CAD). Prophylaxis if ≥4 d/mo.',
    },
    redFlags: {
      id: 'Thunderclap onset, defisit fokal menetap, demam/kaku kuduk, papiledema, nyeri baru >50 th atau progresif cepat.',
      en: 'Thunderclap onset, persistent focal deficit, fever/meningismus, papilledema, new onset >50 y.',
    },
  },
  {
    id: 'cs-febrile-sz',
    systemId: 'nervous',
    title: { id: 'Kejang Demam Sederhana (KDS)', en: 'Simple Febrile Seizure' },
    keywords: {
      id: 'Anak 6 bln–5 th, demam tinggi (>38°C), kejang umum tonik-klonik <15 menit, tidak berulang dalam 24 jam, sadar penuh pascakejang.',
      en: 'Child 6 mo–5 y, fever >38°C, generalized seizure <15 min, single in 24 h, rapid return to baseline.',
    },
    goldStandard: {
      id: 'Diagnosis klinis eksklusi infeksi SSP (cari fokus demam ekstraserebral; pungsi lumbal bila curiga meningitis).',
      en: 'Clinical diagnosis excluding CNS infection (evaluate fever source; LP if meningitis suspected).',
    },
    firstLineTherapy: {
      id: 'Saat kejang aktif: Diazepam rektal 5 mg (<12 kg) / 10 mg (≥12 kg). Turunkan demam: Parasetamol 10–15 mg/kg/kali PO + edukasi menenangkan orang tua.',
      en: 'Active seizure: rectal diazepam 5 mg (<12 kg) / 10 mg (≥12 kg). Antipyretic: Acetaminophen 10–15 mg/kg + family reassurance.',
    },
    redFlags: {
      id: 'Kejang >15 menit, fokal, berulang >1× dalam 24 jam (KDK), defisit neurologis pascakejang, kaku kuduk/ubun-ubun membonjol.',
      en: 'Duration >15 min, focal features, >1 in 24 h (complex), post-ictal deficit, meningismus/bulging fontanelle.',
    },
  },
  {
    id: 'cs-typhoid',
    systemId: 'gi',
    title: { id: 'Demam Tifoid', en: 'Typhoid Fever' },
    keywords: {
      id: 'Demam naik bertahap (step-ladder) ≥7 hari terutama sore–malam, lidah kotor tepi hiperemis, bradikardia relatif, konstipasi/diare.',
      en: 'Step-ladder fever ≥7 days (worse evening), coated tongue with red rim, relative bradycardia, GI symptoms.',
    },
    goldStandard: {
      id: 'Kultur darah (minggu 1, baku emas) / kultur feses; pendukung Tubex TF (IgM anti-O9) / Widal serial.',
      en: 'Blood culture (week 1, gold standard); supportive Tubex TF (IgM) or rising Widal titers.',
    },
    firstLineTherapy: {
      id: 'Dewasa non-hamil: Siprofloksasin 500 mg PO 2×/hari (7–10 hr) atau Azitromisin 500 mg 1×/hari (7 hr). Hamil: Seftriakson IV atau Amoksisilin 500 mg 3×/hari.',
      en: 'Non-pregnant adult: Ciprofloxacin 500 mg PO BID (7–10 d) or Azithromycin 500 mg daily (7 d). Pregnancy: Ceftriaxone IV or Amoxicillin.',
    },
    redFlags: {
      id: 'Nyeri perut hebat + defans muskular (perforasi ileum), melena/perdarahan GI masif, penurunan kesadaran (ensefalopati tifosa).',
      en: 'Severe abdominal pain/rigidity (ileal perforation), GI bleeding, delirium/encephalopathy.',
    },
  },
  {
    id: 'cs-disentri',
    systemId: 'gi',
    title: { id: 'Disentri Ameba', en: 'Amebic Dysentery' },
    keywords: {
      id: 'BAB berdarah dan berlendir dengan tenesmus/kram perut, onset subakut, riwayat sanitasi kurang.',
      en: 'Bloody mucoid stools with tenesmus/cramps, subacute onset, poor sanitation exposure.',
    },
    goldStandard: {
      id: 'Pemeriksaan feses segar menemukan trofozoit Entamoeba histolytica berisi eritrosit (eritrofagositosis).',
      en: 'Fresh stool microscopy showing Entamoeba histolytica trophozoites with ingested RBCs.',
    },
    firstLineTherapy: {
      id: 'Rehidrasi oral + Metronidazol 750 mg PO 3×/hari selama 7–10 hari (lanjut luminal bila tersedia). Hindari loperamid.',
      en: 'Oral hydration + Metronidazole 750 mg PO TID for 7–10 days (+ luminal agent). Avoid loperamide.',
    },
    redFlags: {
      id: 'Nyeri perut kanan atas + hepatomegali + demam (abses hati ameba), tanda peritonitis, dehidrasi berat/syok.',
      en: 'RUQ pain/hepatomegaly/fever (amebic liver abscess), peritonitis, severe dehydration/shock.',
    },
  },
  {
    id: 'cs-gastritis',
    systemId: 'gi',
    title: { id: 'Gastritis / Dispepsia', en: 'Gastritis / Dyspepsia' },
    keywords: {
      id: 'Nyeri/perih ulu hati, cepat kenyang, kembung, mual, riwayat telat makan atau pemakaian NSAID/jamu.',
      en: 'Epigastric burning/pain, early satiety, bloating, nausea, NSAID use or irregular meals.',
    },
    goldStandard: {
      id: 'Diagnosis klinis pada usia muda tanpa tanda bahaya (endoskopi / uji H. pylori bila persisten atau >45–50 th).',
      en: 'Clinical diagnosis in young low-risk patients (endoscopy / H. pylori testing if persistent or >45–50 y).',
    },
    firstLineTherapy: {
      id: 'PPI (Omeprazol 20 mg PO 1×/hari sebelum makan) atau Antagonis H2 (Ranitidin/Famotidin) + Antasida bila perlu. Hentikan NSAID/alkohol/kopi berlebih.',
      en: 'PPI (Omeprazole 20 mg PO daily before breakfast) or H2RA + PRN antacids; stop offending NSAIDs/irritants.',
    },
    redFlags: {
      id: 'Muntah darah/BAB hitam (melena), BB turun drastis, disfagia, anemia, massa epigastrium, usia >50 th onset baru.',
      en: 'Hematemesis/melena, unexplained weight loss, dysphagia, anemia, epigastric mass, new onset >50 y.',
    },
  },
  {
    id: 'cs-malaria',
    systemId: 'hematology',
    title: { id: 'Malaria Tanpa Komplikasi', en: 'Uncomplicated Malaria' },
    keywords: {
      id: 'Trias malaria (menggigil, demam tinggi, berkeringat), sakit kepala, splenomegali, riwayat pergi ke daerah endemis (Papua/NTT).',
      en: 'Fever paroxysms (chills–fever–sweats), headache, splenomegaly, recent travel to endemic area.',
    },
    goldStandard: {
      id: 'Sediaan apus darah tebal dan tipis (identifikasi spesies & densitas parasit) atau RDT malaria.',
      en: 'Thick and thin blood smears (gold standard for species & parasitemia) or RDT.',
    },
    firstLineTherapy: {
      id: 'ACT (Dihidroartemisinin-Piperakuin / DHP) sesuai BB selama 3 hari + Primakuin (falciparum: dosis tunggal 0,25 mg/kg; vivax/ovale: 14 hari bila G6PD normal).',
      en: 'ACT (DHP) weight-based for 3 days + Primaquine (falciparum: single 0.25 mg/kg; vivax/ovale: 14 days if G6PD normal).',
    },
    redFlags: {
      id: 'Penurunan kesadaran (malaria serebral), kejang, ikterus berat, hemoglobinuria (blackwater fever), anemia berat, sesak/syok.',
      en: 'Altered consciousness (cerebral malaria), seizures, severe jaundice, dark urine, severe anemia, ARDS/shock.',
    },
  },
  {
    id: 'cs-adb',
    systemId: 'hematology',
    title: { id: 'Anemia Defisiensi Besi', en: 'Iron-Deficiency Anemia' },
    keywords: {
      id: 'Lemas, pucat, 5L, koilonikia, stomatitis angularis, pica, riwayat haid banyak atau perdarahan GI kronis.',
      en: 'Fatigue, pallor, koilonychia, angular cheilitis, pica, menorrhagia or chronic GI blood loss.',
    },
    goldStandard: {
      id: 'Anemia mikrositik hipokromik + feritin serum rendah (<30 ng/mL) + TIBC meningkat (Mentzer >13).',
      en: 'Microcytic hypochromic anemia + low ferritin (<30 ng/mL) + high TIBC (Mentzer >13).',
    },
    firstLineTherapy: {
      id: 'Sulfas ferosus 325 mg (65 mg besi elemental) PO 1–3×/hari bersama vit C (selama 3–6 bln setelah Hb normal) + tangani sumber perdarahan.',
      en: 'Ferrous sulfate 325 mg (65 mg elemental iron) PO daily–TID with vitamin C (continue 3–6 mo post-normalization) + find source.',
    },
    redFlags: {
      id: 'Hb <7 g/dL atau angina/gagal jantung (pertimbangkan transfusi), melena/keganasan GI pada laki-laki atau wanita pascamenopause.',
      en: 'Hb <7 g/dL or cardiopulmonary symptoms (consider transfusion), suspected GI malignancy in men/postmenopausal women.',
    },
  },
  {
    id: 'cs-scabies',
    systemId: 'integumentary',
    title: { id: 'Skabies', en: 'Scabies' },
    keywords: {
      id: 'Pruritus nokturnal, terowongan (kanalikuli) di sela jari/pergelangan/genital, mengenai sekelompok orang serumah/asrama.',
      en: 'Nocturnal itching, burrows in finger webs/wrists/groin, affecting multiple household/dorm contacts.',
    },
    goldStandard: {
      id: 'Kerokan kulit kanalikuli + mikroskop menemukan tungau Sarcoptes scabiei, telur, atau skibala.',
      en: 'Skin scraping of burrow showing Sarcoptes scabiei mite, eggs, or scybala.',
    },
    firstLineTherapy: {
      id: 'Krim Permetrin 5% seluruh tubuh (leher ke bawah, diamkan 8–12 jam malam, ulang hari ke-7) + obati semua kontak erat serentak + cuci sprei air panas.',
      en: 'Permethrin 5% cream neck-down (8–12 h overnight, repeat day 7) + treat all contacts simultaneously + hot-wash linens.',
    },
    redFlags: {
      id: 'Skabies krustosa/Norwegia (sangat menular pada imunokompromais), selulitis atau impetiginisasi sekunder berat.',
      en: 'Crusted (Norwegian) scabies (hyper-contagious in immunocompromised), severe bacterial superinfection.',
    },
  },
  {
    id: 'cs-herpes-zoster',
    systemId: 'integumentary',
    title: { id: 'Herpes Zoster Tanpa Komplikasi', en: 'Uncomplicated Herpes Zoster' },
    keywords: {
      id: 'Nyeri terbakar/kesemutan unilateral diikuti vesikel berkelompok di atas dasar eritema sesuai 1 dermatom.',
      en: 'Unilateral burning pain followed by grouped vesicles on erythematous base in 1 dermatome.',
    },
    goldStandard: {
      id: 'Diagnosis klinis klasik (tes Tzanck menunjukkan sel datia berinti banyak bila meragukan).',
      en: 'Classic clinical diagnosis (Tzanck smear shows multinucleated giant cells if uncertain).',
    },
    firstLineTherapy: {
      id: 'Mulai <72 jam: Asiklovir 800 mg PO 5×/hari selama 7 hari (atau Valasiklovir 1000 mg 3×/hari 7 hr) + analgesik adekuat.',
      en: 'Start <72 h: Acyclovir 800 mg PO 5×/day for 7 days (or Valacyclovir 1000 mg TID 7 d) + analgesia.',
    },
    redFlags: {
      id: 'Ujung hidung terlibat (tanda Hutchinson — risiko herpes zoster oftalmikus!), Ramsay Hunt (CN VII/VIII), lesi diseminata/imunokompromais.',
      en: 'Hutchinson sign (nasal tip → eye risk!), Ramsay Hunt syndrome, disseminated lesions/immunocompromise.',
    },
  },
  {
    id: 'cs-bv',
    systemId: 'reproductive',
    title: { id: 'Vaginosis Bakterialis (BV)', en: 'Bacterial Vaginosis (BV)' },
    keywords: {
      id: 'Keputihan homogen abu-abu encer berbau amis terutama pascahubungan seksual, iritasi minimal.',
      en: 'Thin homogeneous gray discharge with fishy odor after intercourse, minimal irritation.',
    },
    goldStandard: {
      id: 'Kriteria Amsel (≥3 dari 4): sekret homogen, pH >4,5, whiff test KOH 10% (+), clue cells >20%.',
      en: 'Amsel criteria (≥3 of 4): thin gray discharge, pH >4.5, positive whiff test, >20% clue cells.',
    },
    firstLineTherapy: {
      id: 'Metronidazol 500 mg PO 2×/hari selama 7 hari (hindari alkohol saat minum obat). Pasangan seksual tidak wajib diobati.',
      en: 'Metronidazole 500 mg PO BID for 7 days (avoid alcohol). Routine partner treatment not required.',
    },
    redFlags: {
      id: 'Demam, nyeri goyang portio/nyeri perut bawah (PID), kehamilan (risiko persalinan prematur — tetap terapi aman).',
      en: 'Fever, cervical motion tenderness/pelvic pain (PID), pregnancy (preterm birth risk — still treat safely).',
    },
  },
  {
    id: 'cs-candidiasis-vv',
    systemId: 'reproductive',
    title: { id: 'Kandidiasis Vulvovaginalis', en: 'Vulvovaginal Candidiasis' },
    keywords: {
      id: 'Gatal hebat vulva/vagina, keputihan putih kental menggumpal seperti susu/keju (cottage cheese), pH normal (4–4,5).',
      en: 'Intense vulvovaginal itch, thick white curdy discharge (cottage cheese), normal vaginal pH (4–4.5).',
    },
    goldStandard: {
      id: 'Apusan basah KOH 10% menunjukkan pseudohifa/blastospora Candida.',
      en: '10% KOH wet mount showing Candida pseudohyphae and budding yeast.',
    },
    firstLineTherapy: {
      id: 'Flukonazol 150 mg PO dosis tunggal (tidak hamil), atau Klotrimazol/Mikonazol supositoria vagina malam hari (3–7 hari; aman pada hamil).',
      en: 'Fluconazole 150 mg PO single dose (non-pregnant), or intravaginal Clotrimazole/Miconazole (3–7 d; safe in pregnancy).',
    },
    redFlags: {
      id: 'Kambuh ≥4×/tahun (curiga DM tidak terkontrol/imunodefisiensi), nyeri panggul/demam, hamil (hindari flukonazol oral).',
      en: 'Recurrent ≥4×/yr (screen for diabetes/HIV), pelvic pain/fever, pregnancy (avoid oral fluconazole).',
    },
  },
];

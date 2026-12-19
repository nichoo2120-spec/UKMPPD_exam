import type { OsceStation } from '../types/study';

export const OSCE_STATIONS: OsceStation[] = [
  {
    id: 'osce-acs',
    code: 'ST-01',
    systemId: 'cardiovascular',
    category: 'anamnesis',
    recommendedMinutes: 15,
    title: {
      id: 'Nyeri Dada Akut — Dugaan ACS',
      en: 'Acute Chest Pain — Suspected ACS',
    },
    scenario: {
      id: 'Laki-laki 56 tahun datang ke IGD dengan nyeri dada kiri sejak 1 jam lalu yang menjalar ke lengan kiri dan disertai keringat dingin.',
      en: 'A 56-year-old man arrives at the ED with crushing left-sided chest pain radiating to the left arm for 1 hour, accompanied by diaphoresis.',
    },
    task: {
      id: 'Lakukan anamnesis terfokus (OLD CARTS), tentukan pemeriksaan penunjang segera, jelaskan diagnosis kerja, dan berikan tatalaksana awal.',
      en: 'Perform focused history taking (OLD CARTS), decide urgent investigations, explain the working diagnosis, and outline initial management.',
    },
    samplePhrasing: {
      id: '“Selamat pagi Bapak, saya dokter yang berjaga hari ini. Boleh ceritakan rasa nyeri di dadanya muncul mendadak atau bertahap? Seberapa berat nilainya dari 1 sampai 10?”',
      en: '“Good morning Sir, I am the doctor on duty. Could you describe whether the chest pain began suddenly or gradually, and rate it from 1 to 10?”',
    },
    checklist: [
      { id: 'acs-1', section: 'communication', label: { id: 'Salam, perkenalan, dan verifikasi identitas pasien', en: 'Greet, introduce yourself, and verify patient identity' } },
      { id: 'acs-2', section: 'history', label: { id: 'Gali onset, lokasi, durasi, karakter, penjalaran, dan skala nyeri', en: 'Assess onset, location, duration, quality, radiation, and severity' } },
      { id: 'acs-3', section: 'history', label: { id: 'Tanyakan faktor risiko kardiovaskular & riwayat obat (nitrat/PDE-5)', en: 'Ask CV risk factors and medications (nitrates/PDE-5 inhibitors)' } },
      { id: 'acs-4', section: 'exam', label: { id: 'Cek tanda vital, SpO2, pemeriksaan jantung-paru, dan minta EKG 12 sadapan <10 menit', en: 'Check vitals, SpO2, cardiopulmonary exam, and request 12-lead ECG <10 min' } },
      { id: 'acs-5', section: 'management', label: { id: 'Pertimbangkan oksigen bila hipoksia, aspirin kunyah, nitrat (bila aman), dan rujuk reperfusi', en: 'Outline O2 if hypoxic, chewed aspirin, nitrate safety check, and reperfusion referral' } },
      { id: 'acs-6', section: 'communication', label: { id: 'Sampaikan kondisi dengan empati dan jelas pada pasien/keluarga', en: 'Communicate urgency empathetically and clearly to patient/family' } },
    ],
  },
  {
    id: 'osce-tb',
    code: 'ST-02',
    systemId: 'respiratory',
    category: 'counseling',
    recommendedMinutes: 15,
    title: {
      id: 'Edukasi & Konseling TB Paru Baru',
      en: 'Newly Diagnosed Pulmonary TB Counseling',
    },
    scenario: {
      id: 'Perempuan 32 tahun baru didiagnosis TB paru terkonfirmasi bakteriologis di Puskesmas dan tampak cemas akan pengobatan jangka panjang.',
      en: 'A 32-year-old woman was just diagnosed with bacteriologically confirmed pulmonary TB at a Puskesmas and feels anxious about the long treatment.',
    },
    task: {
      id: 'Berikan konseling mengenai regimen OAT, efek samping penting, pencegahan penularan di rumah, dan pentingnya kepatuhan minum obat.',
      en: 'Counsel on the OAT regimen, key side effects, household transmission prevention, and the importance of adherence.',
    },
    samplePhrasing: {
      id: '“Ibu tidak perlu berkecil hati, TB paru dapat sembuh tuntas bila obat diminum teratur selama 6 bulan. Mari kita bahas jadwal dan cara mencegah penularan di rumah.”',
      en: '“Please do not lose hope — pulmonary TB is completely curable when medication is taken consistently for 6 months. Let us walk through the plan and home prevention steps.”',
    },
    checklist: [
      { id: 'tb-1', section: 'communication', label: { id: 'Tanggapi kecemasan pasien dengan empati sebelum menjelaskan fakta medis', en: 'Acknowledge patient anxiety empathetically before sharing facts' } },
      { id: 'tb-2', section: 'management', label: { id: 'Jelaskan fase intensif (2 bulan) dan fase lanjutan (4 bulan) OAT', en: 'Explain intensive phase (2 mo) and continuation phase (4 mo) OAT' } },
      { id: 'tb-3', section: 'management', label: { id: 'Sebutkan efek samping ringan (urin kemerahan) vs tanda bahaya (ikterus, gangguan penglihatan)', en: 'Distinguish expected effects (orange urine) from red flags (jaundice, vision changes)' } },
      { id: 'tb-4', section: 'management', label: { id: 'Edukasi etika batuk, ventilasi rumah, masker, dan skrining kontak serumah', en: 'Educate on cough etiquette, ventilation, masks, and household contact screening' } },
      { id: 'tb-5', section: 'communication', label: { id: 'Lakukan teach-back untuk memastikan pasien paham jadwal kontrol & PMO', en: 'Use teach-back to confirm understanding of follow-up and PMO support' } },
    ],
  },
  {
    id: 'osce-pe',
    code: 'ST-03',
    systemId: 'reproductive',
    category: 'physical_exam',
    recommendedMinutes: 15,
    title: {
      id: 'ANC & Skrining Preeklampsia',
      en: 'ANC Visit & Preeclampsia Screening',
    },
    scenario: {
      id: 'Ibu hamil G2P1A0 usia kehamilan 33 minggu datang dengan sakit kepala dan penglihatan sedikit buram. Tekanan darah tercatat 162/106 mmHg.',
      en: 'A G2P1A0 pregnant woman at 33 weeks presents with headache and mild blurred vision. Blood pressure reads 162/106 mmHg.',
    },
    task: {
      id: 'Lakukan pemeriksaan fisik obstetri terfokus (Leopold & tanda bahaya), konfirmasi penunjang, serta jelaskan stabilisasi awal sebelum rujukan.',
      en: 'Perform focused obstetric assessment (Leopold & warning signs), identify needed labs, and outline initial stabilization prior to referral.',
    },
    samplePhrasing: {
      id: '“Ibu, karena tekanan darah tinggi disertai keluhan sakit kepala, kita perlu memeriksa kondisi ibu dan detak jantung janin segera serta menyiapkan langkah pencegahan kejang.”',
      en: '“Because your blood pressure is elevated with headache, we need to check both you and the baby’s heart rate right away and prepare seizure-prevention care.”',
    },
    checklist: [
      { id: 'pe-1', section: 'history', label: { id: 'Konfirmasi HPHT/usia kehamilan, gerak janin, nyeri ulu hati, & riwayat hipertensi', en: 'Confirm LMP/GA, fetal movement, epigastric pain, and HTN history' } },
      { id: 'pe-2', section: 'exam', label: { id: 'Ulangi pengukuran TD dengan manset tepat, nilai edema, dan refleks patella', en: 'Recheck BP with proper cuff, assess edema, and patellar reflexes' } },
      { id: 'pe-3', section: 'exam', label: { id: 'Lakukan Leopold I–IV dan auskultasi DJJ dengan izin & privasi terjaga', en: 'Perform Leopold I–IV and FHR auscultation with consent and privacy' } },
      { id: 'pe-4', section: 'management', label: { id: 'Usulkan proteinuria & lab organ (trombosit, SGOT/SGPT, kreatinin)', en: 'Request proteinuria & end-organ labs (platelets, AST/ALT, creatinine)' } },
      { id: 'pe-5', section: 'management', label: { id: 'Siapkan protokol MgSO4, cek syarat pemberian, antihipertensi, dan rujukan segera', en: 'Prepare MgSO4 protocol, verify prerequisites, antihypertensive, and urgent referral' } },
    ],
  },
  {
    id: 'osce-app',
    code: 'ST-04',
    systemId: 'gi',
    category: 'physical_exam',
    recommendedMinutes: 15,
    title: {
      id: 'Pemeriksaan Abdomen Akut (Apendisitis)',
      en: 'Acute Abdomen Exam (Appendicitis)',
    },
    scenario: {
      id: 'Remaja laki-laki 19 tahun mengeluhkan nyeri perut yang awalnya di ulu hati lalu berpindah ke kanan bawah sejak 12 jam lalu, disertai mual.',
      en: 'A 19-year-old man reports abdominal pain that migrated from the periumbilical area to the right lower quadrant over 12 hours, with nausea.',
    },
    task: {
      id: 'Lakukan pemeriksaan fisik abdomen sistematis beserta tanda khusus apendisitis, lalu sampaikan rencana awal kepada pasien.',
      en: 'Perform a systematic abdominal exam with special appendicitis signs, then share the initial plan with the patient.',
    },
    samplePhrasing: {
      id: '“Permisi, saya akan membuka area perut secukupnya dan mulai memeriksa dari sisi yang tidak nyeri terlebih dahulu. Tolong beri tahu bila terasa sakit ya.”',
      en: '“With your permission, I will expose the abdomen appropriately and begin examining away from the painful side first. Please tell me if anything hurts.”',
    },
    checklist: [
      { id: 'app-1', section: 'communication', label: { id: 'Cuci tangan, minta izin, dan posisikan pasien dengan lutut sedikit fleksi', en: 'Wash hands, obtain consent, and position patient comfortably' } },
      { id: 'app-2', section: 'exam', label: { id: 'Lakukan inspeksi, auskultasi, perkusi, dan palpasi mulai dari kuadran tidak nyeri', en: 'Follow inspection, auscultation, percussion, palpation from non-tender area' } },
      { id: 'app-3', section: 'exam', label: { id: 'Periksa nyeri tekan McBurney, rebound, Rovsing, Psoas, dan Obturator', en: 'Test McBurney tenderness, rebound, Rovsing, Psoas, and Obturator signs' } },
      { id: 'app-4', section: 'management', label: { id: 'Hitung skor Alvarado, usulkan lab darah lengkap/urinalisis, dan konsultasi bedah', en: 'Estimate Alvarado score, order CBC/UA, and plan surgical consult' } },
      { id: 'app-5', section: 'management', label: { id: 'Instruksikan puasa (NPO) dan cairan IV sementara menunggu evaluasi', en: 'Advise NPO status and IV fluid support pending evaluation' } },
    ],
  },
  {
    id: 'osce-dengue',
    code: 'ST-05',
    systemId: 'hematology',
    category: 'anamnesis',
    recommendedMinutes: 15,
    title: {
      id: 'Demam Akut — Evaluasi Dengue / DHF',
      en: 'Acute Fever — Dengue / DHF Evaluation',
    },
    scenario: {
      id: 'Mahasiswa 21 tahun datang dengan demam tinggi mendadak hari ke-4, nyeri belakang mata, pegal sendi, dan bintik merah halus di lengan.',
      en: 'A 21-year-old student presents on day 4 of sudden high fever with retro-orbital pain, myalgia, and fine red spots on the forearm.',
    },
    task: {
      id: 'Lakukan anamnesis tanda bahaya dengue, jelaskan fase kritis, pemeriksaan laboratorium yang diperlukan, dan edukasi rawat jalan/inap.',
      en: 'Screen for dengue warning signs, explain the critical phase, choose appropriate labs, and counsel on warning signs and fluid care.',
    },
    samplePhrasing: {
      id: '“Pada hari ke-4 sampai ke-5, demam memang bisa turun, namun justru saat itulah kita perlu waspada terhadap tanda bahaya seperti nyeri perut hebat atau muntah terus-menerus.”',
      en: '“Around days 4 to 5, the fever may drop, yet that is the exact window to watch closely for warning signs like severe abdominal pain or persistent vomiting.”',
    },
    checklist: [
      { id: 'dhf-1', section: 'history', label: { id: 'Tentukan hari demam secara tepat dan cek riwayat asupan cairan & frekuensi BAK', en: 'Establish exact fever day, oral intake, and urine output' } },
      { id: 'dhf-2', section: 'history', label: { id: 'Skrining tanda bahaya: nyeri perut, muntah persisten, perdarahan mukosa, letargi', en: 'Screen warning signs: abdominal pain, persistent vomiting, bleeding, lethargy' } },
      { id: 'dhf-3', section: 'exam', label: { id: 'Periksa perfusi perifer, CRT, nadi, tekanan darah, dan uji torniquet bila sesuai', en: 'Assess perfusion, CRT, pulse, BP, and tourniquet test if appropriate' } },
      { id: 'dhf-4', section: 'management', label: { id: 'Usulkan darah lengkap serial (Ht, trombosit, leukosit) dan serologi sesuai hari demam', en: 'Order serial CBC (Hct, platelets, WBC) and day-appropriate serology' } },
      { id: 'dhf-5', section: 'communication', label: { id: 'Berikan instruksi kapan harus segera kembali ke IGD & hindari NSAID/aspirin', en: 'Explain red-flag return precautions and advise avoiding NSAIDs/aspirin' } },
    ],
  },
  {
    id: 'osce-dm',
    code: 'ST-06',
    systemId: 'endocrine',
    category: 'counseling',
    recommendedMinutes: 15,
    title: {
      id: 'Edukasi Perawatan Kaki & Hipoglikemia DM',
      en: 'DM Foot Care & Hypoglycemia Counseling',
    },
    scenario: {
      id: 'Bapak 58 tahun dengan DM tipe 2 baru mendapatkan tambahan terapi dan pernah merasa gemetar serta keringat dingin saat terlambat makan siang.',
      en: 'A 58-year-old man with type 2 diabetes recently started additional medication and felt shaky and sweaty after skipping lunch.',
    },
    task: {
      id: 'Jelaskan tanda hipoglikemia, aturan penanganan 15-15, dan langkah perawatan kaki harian secara sederhana dan ramah.',
      en: 'Explain hypoglycemia symptoms, the 15-15 rescue rule, and simple daily foot care steps.',
    },
    samplePhrasing: {
      id: '“Kalau suatu saat muncul gemetar, pusing, atau keringat dingin, segera konsumsi sekitar 15 gram gula cepat serap seperti setengah gelas air gula, lalu periksa kembali setelah 15 menit.”',
      en: '“If shakiness, dizziness, or cold sweats happen, take 15 grams of fast-acting sugar right away, then recheck your symptoms and blood sugar after 15 minutes.”',
    },
    checklist: [
      { id: 'dm-1', section: 'history', label: { id: 'Gali waktu keluhan, pola makan, kepatuhan obat, dan riwayat luka kaki', en: 'Review timing of episode, meals, medication adherence, and foot history' } },
      { id: 'dm-2', section: 'management', label: { id: 'Jelaskan gejala otonom & neuroglikopenik hipoglikemia', en: 'Explain autonomic and neuroglycopenic symptoms of hypoglycemia' } },
      { id: 'dm-3', section: 'management', label: { id: 'Ajarkan aturan 15-15 dengan contoh makanan/minuman lokal yang mudah didapat', en: 'Teach the 15-15 rule using practical, locally available examples' } },
      { id: 'dm-4', section: 'management', label: { id: 'Edukasi cek kaki harian, alas kaki tertutup, hindari air panas & jalan tanpa alas', en: 'Counsel daily foot inspection, closed shoes, avoiding bare feet & hot water' } },
      { id: 'dm-5', section: 'communication', label: { id: 'Gunakan bahasa non-teknis dan konfirmasi ulang poin terpenting', en: 'Use plain language and confirm key takeaways with patient' } },
    ],
  },
  {
    id: 'osce-suture',
    code: 'ST-07',
    systemId: 'integumentary',
    category: 'procedure',
    recommendedMinutes: 15,
    title: {
      id: 'Perawatan Luka & Jahit Interuptus Sederhana',
      en: 'Wound Care & Simple Interrupted Suturing',
    },
    scenario: {
      id: 'Seorang pekerja mengalami luka robek bersih sepanjang 3 cm di lengan bawah akibat seng tipis 2 jam yang lalu.',
      en: 'A worker sustained a clean 3 cm laceration on the forearm from a thin metal edge 2 hours ago.',
    },
    task: {
      id: 'Demonstrasikan persiapan aseptik, anestesi infiltrasi lokal, penjahitan interuptus sederhana, serta edukasi perawatan luka dan profilaksis tetanus.',
      en: 'Demonstrate aseptic prep, local infiltration anesthesia, simple interrupted suturing, wound care instructions, and tetanus prophylaxis check.',
    },
    samplePhrasing: {
      id: '“Sebelum kita bersihkan dan jahit lukanya, saya akan mengecek riwayat vaksin tetanus Bapak dan memberi obat bius lokal agar prosesnya nyaman.”',
      en: '“Before we clean and close the wound, I will verify your tetanus history and numb the area gently so you stay comfortable.”',
    },
    checklist: [
      { id: 'sut-1', section: 'history', label: { id: 'Cek mekanisme luka, alergi obat anestesi, dan status imunisasi tetanus', en: 'Check mechanism, anesthetic allergy, and tetanus immunization status' } },
      { id: 'sut-2', section: 'exam', label: { id: 'Evaluasi fungsi neurovaskular dan tendon distal sebelum penutupan luka', en: 'Assess distal neurovascular and tendon function before closure' } },
      { id: 'sut-3', section: 'management', label: { id: 'Lakukan cuci tangan, APD/sarung tangan steril, irigasi NaCl 0,9%, dan antiseptik', en: 'Perform hand hygiene, sterile gloves, saline irrigation, and antiseptic prep' } },
      { id: 'sut-4', section: 'management', label: { id: 'Demonstrasikan aspirasi sebelum injeksi anestesi lokal & eversi tepi luka', en: 'Aspirate prior to local infiltration and achieve gentle edge eversion' } },
      { id: 'sut-5', section: 'communication', label: { id: 'Jelaskan tanda infeksi, perawatan balutan, dan jadwal buka jahitan', en: 'Explain infection signs, dressing care, and suture removal timing' } },
    ],
  },
  {
    id: 'osce-anaph',
    code: 'ST-08',
    systemId: 'hematology',
    category: 'procedure',
    recommendedMinutes: 10,
    title: {
      id: 'Penanganan Cepat Syok Anafilaksis',
      en: 'Rapid Anaphylaxis Management',
    },
    scenario: {
      id: 'Pasien 27 tahun tiba-tiba sesak napas, suara serak, biduran menyeluruh, dan TD 78/48 mmHg lima menit setelah mendapat injeksi antibiotik.',
      en: 'A 27-year-old patient develops sudden dyspnea, hoarseness, generalized urticaria, and BP 78/48 mmHg five minutes after an antibiotic injection.',
    },
    task: {
      id: 'Lakukan stabilisasi ABCDE cepat, hentikan pemicu, sebutkan dosis & lokasi epinefrin IM dengan tepat, serta observasi risiko bifasik.',
      en: 'Perform rapid ABCDE stabilization, stop the trigger, state exact IM epinephrine dosing and site, and plan biphasic observation.',
    },
    samplePhrasing: {
      id: '“Tolong hentikan segera pemberian obatnya, aktifkan bantuan tim, siapkan epinefrin 1:1000 secara intramuskular di paha luar sekarang.”',
      en: '“Stop the infusion immediately, call for team help, and draw up 1:1000 epinephrine for intramuscular injection into the mid-outer thigh right now.”',
    },
    checklist: [
      { id: 'an-1', section: 'management', label: { id: 'Hentikan segera agen pencetus dan panggil bantuan (call for help)', en: 'Stop the offending trigger immediately and call for help' } },
      { id: 'an-2', section: 'exam', label: { id: 'Nilai cepat airway (stridor), breathing, circulation, dan posisikan supinasi/angkat tungkai', en: 'Rapidly assess ABCs and lay patient supine with legs elevated' } },
      { id: 'an-3', section: 'management', label: { id: 'Berikan epinefrin IM 0,3–0,5 mg (1:1000) di m. vastus lateralis; evaluasi ulang tiap 5–15 menit', en: 'Administer IM epinephrine 0.3–0.5 mg (1:1000) in vastus lateralis; reassess every 5–15 min' } },
      { id: 'an-4', section: 'management', label: { id: 'Berikan oksigen aliran tinggi, akses IV & resusitasi cairan kristaloid', en: 'Provide high-flow O2, IV access, and crystalloid fluid bolus' } },
      { id: 'an-5', section: 'communication', label: { id: 'Dokumentasikan alergi obat & rencanakan observasi untuk reaksi bifasik', en: 'Document drug allergy and observe for biphasic reaction' } },
    ],
  },
  {
    id: 'osce-stroke',
    code: 'ST-09',
    systemId: 'nervous',
    category: 'physical_exam',
    recommendedMinutes: 15,
    title: {
      id: 'Defisit Neurologis Akut — Skrining Stroke (FAST)',
      en: 'Acute Neurologic Deficit — Stroke Screening (FAST)',
    },
    scenario: {
      id: 'Laki-laki 64 tahun tiba-tiba pelo dan lemah lengan-tungkai kanan sejak 2 jam lalu saat sarapan pagi. Riwayat hipertensi tidak rutin kontrol.',
      en: 'A 64-year-old man developed sudden slurred speech and right-sided arm/leg weakness 2 hours ago at breakfast, with poorly controlled hypertension.',
    },
    task: {
      id: 'Tentukan waktu onset terakhir terlihat normal (LKW), lakukan pemeriksaan neurologis terfokus (CN VII, motorik, GCS), dan usulkan CT kepala non-kontras segera.',
      en: 'Establish last-known-well (LKW) time, perform focused neuro exam (CN VII, motor, GCS), and order emergent non-contrast head CT.',
    },
    samplePhrasing: {
      id: '“Ibu, jam berapa tepatnya Bapak terakhir terlihat bicara dan bergerak normal sebelum keluhan ini muncul? Informasi itu menentukan pilihan terapi segera.”',
      en: '“At what exact time did you last see him speaking and moving normally? That timing determines our urgent treatment options.”',
    },
    checklist: [
      { id: 'str-1', section: 'history', label: { id: 'Tetapkan jam last-known-well (LKW) dan skrining kontraindikasi trombolisis', en: 'Establish last-known-well time and thrombolysis contraindications' } },
      { id: 'str-2', section: 'exam', label: { id: 'Cek ABC, gula darah kapiler (singkirkan hipoglikemia), TD, dan GCS', en: 'Check ABCs, fingerstick glucose (rule out hypoglycemia), BP, and GCS' } },
      { id: 'str-3', section: 'exam', label: { id: 'Nilai paresis fasialis sentral (dahi simetris), kekuatan motorik, refleks Babinski', en: 'Assess central CN VII palsy (forehead spared), motor strength, Babinski' } },
      { id: 'str-4', section: 'management', label: { id: 'Minta CT kepala non-kontras cito untuk bedakan iskemik vs hemoragik', en: 'Order urgent non-contrast head CT to distinguish ischemic vs hemorrhagic' } },
      { id: 'str-5', section: 'management', label: { id: 'Jangan turunkan TD agresif sebelum CT kecuali sangat tinggi sesuai pedoman', en: 'Avoid aggressive BP lowering prior to CT unless severely elevated per protocol' } },
    ],
  },
  {
    id: 'osce-renal',
    code: 'ST-10',
    systemId: 'renal',
    category: 'anamnesis',
    recommendedMinutes: 15,
    title: {
      id: 'Nyeri Kolik Pinggang — Dugaan Urolitiasis',
      en: 'Flank Colic Pain — Suspected Urolithiasis',
    },
    scenario: {
      id: 'Laki-laki 42 tahun datang dengan nyeri pinggang kanan hebat hilang timbul menjalar ke selangkangan sejak 5 jam lalu, disertai urin kemerahan.',
      en: 'A 42-year-old man presents with severe intermittent right flank pain radiating to the groin for 5 hours, with reddish urine.',
    },
    task: {
      id: 'Lakukan anamnesis untuk menyingkirkan pielonefritis/red flags, periksa nyeri ketok CVA, dan susun rencana pencitraan serta nyeri.',
      en: 'Take focused history ruling out infection/obstruction red flags, test CVA tenderness, and plan analgesia and imaging.',
    },
    samplePhrasing: {
      id: '“Apakah Bapak mengalami demam, menggigil, atau berkurangnya jumlah buang air kecil sejak nyeri ini muncul?”',
      en: '“Have you noticed any fever, chills, or a drop in how much urine you pass since the pain began?”',
    },
    checklist: [
      { id: 'ren-1', section: 'history', label: { id: 'Gali penjalaran nyeri, hematuria, riwayat batu, asupan cairan, dan pekerjaan', en: 'Explore pain radiation, hematuria, prior stones, fluid intake, occupation' } },
      { id: 'ren-2', section: 'history', label: { id: 'Skrining tanda bahaya: demam/sepsis, anuria, ginjal tunggal, atau hamil', en: 'Screen red flags: fever/sepsis, anuria, solitary kidney, pregnancy' } },
      { id: 'ren-3', section: 'exam', label: { id: 'Lakukan pemeriksaan tanda vital, abdomen, dan nyeri ketok CVA kanan/kiri', en: 'Check vitals, abdominal exam, and bilateral CVA tenderness' } },
      { id: 'ren-4', section: 'management', label: { id: 'Usulkan urinalisis, ureum/kreatinin, serta USG atau CT non-kontras', en: 'Order urinalysis, serum creatinine, and US or non-contrast CT' } },
      { id: 'ren-5', section: 'communication', label: { id: 'Berikan analgesik adekuat, hidrasi, edukasi ukuran batu & tanda kembali ke IGD', en: 'Plan analgesia, hydration, stone-size guidance, and ED return precautions' } },
    ],
  },
  {
    id: 'osce-msk',
    code: 'ST-11',
    systemId: 'musculoskeletal',
    category: 'physical_exam',
    recommendedMinutes: 15,
    title: {
      id: 'Trauma Tungkai & Skrining Sindrom Kompartemen',
      en: 'Limb Trauma & Compartment Syndrome Screen',
    },
    scenario: {
      id: 'Pemuda 24 tahun pasca kecelakaan motor 4 jam lalu dengan nyeri betis yang makin berat meski sudah dibidai dan diberi analgesik biasa.',
      en: 'A 24-year-old man arrives 4 hours after a motorcycle crash with escalating calf pain despite splinting and standard analgesia.',
    },
    task: {
      id: 'Lakukan penilaian look-feel-move terbatas, skrining 5P/6P sindrom kompartemen, dan tentukan tindakan rujukan darurat.',
      en: 'Perform focused look-feel-move exam, screen the 5Ps/6Ps for compartment syndrome, and arrange emergent referral.',
    },
    samplePhrasing: {
      id: '“Saya akan memeriksa denyut nadi, rasa raba, dan pergerakan jari kaki secara perlahan. Tolong sampaikan jika nyerinya sangat tajam saat jari saya gerakkan.”',
      en: '“I will gently check the pulses, sensation, and toe movement. Please tell me immediately if passive movement causes sharp pain.”',
    },
    checklist: [
      { id: 'msk-1', section: 'history', label: { id: 'Gali mekanisme cedera, waktu kejadian, serta nyeri di luar proporsi (out of proportion)', en: 'Review injury mechanism, timing, and pain out of proportion' } },
      { id: 'msk-2', section: 'exam', label: { id: 'Inspeksi pembengkakan/luka terbuka & palpasi ketegangan kompartemen', en: 'Inspect swelling/open wounds and palpate compartment firmness' } },
      { id: 'msk-3', section: 'exam', label: { id: 'Periksa 5P: Pain on passive stretch, Pallor, Paresthesia, Paralysis, Pulselessness', en: 'Check 5Ps: pain on passive stretch, pallor, paresthesia, paralysis, pulselessness' } },
      { id: 'msk-4', section: 'management', label: { id: 'Longgarkan balutan/bidai ketat, posisikan setinggi jantung (jangan elevasi berlebihan)', en: 'Loosen tight bandages/casts and keep limb at heart level (not high elevation)' } },
      { id: 'msk-5', section: 'communication', label: { id: 'Konsultasi ortopedi cito untuk evaluasi fasiotomi & foto polos AP/lateral', en: 'Urgent orthopedic consult for fasciotomy evaluation and AP/lateral X-rays' } },
    ],
  },
  {
    id: 'osce-eye',
    code: 'ST-12',
    systemId: 'sense',
    category: 'anamnesis',
    recommendedMinutes: 15,
    title: {
      id: 'Mata Merah Nyeri & Buram — Glaukoma Akut',
      en: 'Painful Red Eye & Blurred Vision — Acute Glaucoma',
    },
    scenario: {
      id: 'Perempuan 58 tahun datang dengan mata kanan sangat nyeri, merah, pandangan berkabut melihat pelangi di sekitar lampu, serta mual sejak tadi malam.',
      en: 'A 58-year-old woman reports severe right eye pain, redness, halos around lights, blurred vision, and nausea since last night.',
    },
    task: {
      id: 'Lakukan evaluasi mata merah visus turun (visus, pupil, injeksi, TIO palpasi) dan berikan tatalaksana penurun TIO awal sebelum rujukan spesialis mata.',
      en: 'Evaluate red eye with decreased vision (acuity, pupil, injection, digital IOP) and initiate acute IOP-lowering care prior to ophthalmology referral.',
    },
    samplePhrasing: {
      id: '“Karena tekanan di dalam bola mata Ibu tampak meningkat, kita akan memberikan obat penurun tekanan segera dan merujuk langsung ke dokter spesialis mata hari ini.”',
      en: '“Because pressure inside the eye appears elevated, we will give pressure-lowering medication immediately and refer you urgently to an ophthalmologist today.”',
    },
    checklist: [
      { id: 'eye-1', section: 'history', label: { id: 'Tanyakan onset, nyeri hebat, halo sekitar lampu, mual/muntah, & riwayat obat', en: 'Ask onset, severe pain, halos around lights, nausea/vomiting, medications' } },
      { id: 'eye-2', section: 'exam', label: { id: 'Periksa tajam penglihatan (visus), injeksi silier, kornea keruh, & pupil mid-dilatasi', en: 'Check visual acuity, ciliary flush, corneal haze, mid-dilated fixed pupil' } },
      { id: 'eye-3', section: 'exam', label: { id: 'Lakukan palpasi TIO digital (bandingkan mata kanan vs kiri)', en: 'Estimate digital IOP comparing right and left eyes' } },
      { id: 'eye-4', section: 'management', label: { id: 'Berikan asetazolamid, timolol tetes (bila tak ada asma), & analgesik/antiemetik', en: 'Initiate acetazolamide, topical timolol (check asthma), analgesia/antiemetic' } },
      { id: 'eye-5', section: 'communication', label: { id: 'Hindari tetes steroid/midriatikum & rujuk cito ke spesialis mata', en: 'Avoid steroids/mydriatics and refer emergently to ophthalmology' } },
    ],
  },
  {
    id: 'osce-psych',
    code: 'ST-13',
    systemId: 'psychiatry',
    category: 'counseling',
    recommendedMinutes: 15,
    title: {
      id: 'Evaluasi Depresi Mayor & Risiko Bunuh Diri',
      en: 'Major Depression & Suicide Risk Assessment',
    },
    scenario: {
      id: 'Perempuan 26 tahun mengeluh sulit tidur, lelah terus-menerus, dan kehilangan minat bekerja selama 1 bulan terakhir setelah kehilangan anggota keluarga.',
      en: 'A 26-year-old woman reports insomnia, persistent fatigue, and loss of interest in work for 1 month following a family loss.',
    },
    task: {
      id: 'Lakukan wawancara empatik non-menghakimi, evaluasi kriteria episode depresi mayor, dan skrining risiko bunuh diri secara langsung namun lembut.',
      en: 'Conduct an empathetic, non-judgmental interview, check MDD criteria, and gently yet directly screen for suicide risk.',
    },
    samplePhrasing: {
      id: '“Terima kasih sudah berani bercerita. Saat beban terasa seberat ini, apakah pernah terlintas pikiran untuk menyakiti diri sendiri atau tidak ingin melanjutkan hidup?”',
      en: '“Thank you for trusting me with this. When things feel this heavy, have you had any thoughts of hurting yourself or wishing you were not here?”',
    },
    checklist: [
      { id: 'psy-1', section: 'communication', label: { id: 'Ciptakan suasana aman, validasi perasaan, dan dengarkan tanpa menghakimi', en: 'Build rapport, validate emotions, and listen without judgment' } },
      { id: 'psy-2', section: 'history', label: { id: 'Gali 3 gejala utama (afek murung, anhedonia, anergia) & durasi ≥2 minggu', en: 'Assess core symptoms (depressed mood, anhedonia, fatigue) & ≥2-week duration' } },
      { id: 'psy-3', section: 'history', label: { id: 'Singkirkan episode mania/bipolar sebelumnya, penggunaan zat, dan penyebab organik (tiroid)', en: 'Screen past mania/bipolar, substance use, and organic mimics (thyroid)' } },
      { id: 'psy-4', section: 'history', label: { id: 'Tanyakan ideasi, rencana, akses sarana, & faktor pelindung risiko bunuh diri', en: 'Directly ask ideation, plan, means access, and protective factors' } },
      { id: 'psy-5', section: 'management', label: { id: 'Susun rencana keselamatan, dukungan keluarga, dan tindak lanjut psikiatri/SSRI', en: 'Create a safety plan, involve support system, arrange follow-up/SSRI' } },
    ],
  },
  {
    id: 'osce-ethics',
    code: 'ST-14',
    systemId: 'publichealth',
    category: 'counseling',
    recommendedMinutes: 15,
    title: {
      id: 'Informed Consent Tindakan & Prinsip Bioetika',
      en: 'Informed Consent & Bioethics Discussion',
    },
    scenario: {
      id: 'Seorang ibu meminta penjelasan sebelum menyetujui tindakan transfusi darah pada anaknya yang mengalami anemia berat (Hb 5,4 g/dL).',
      en: 'A mother asks for clear explanation before consenting to a blood transfusion for her child with severe anemia (Hb 5.4 g/dL).',
    },
    task: {
      id: 'Berikan penjelasan informed consent lengkap (diagnosis, tujuan, manfaat, risiko, alternatif) dengan menghormati otonomi keluarga dan empati.',
      en: 'Deliver complete informed consent (diagnosis, indication, benefits, risks, alternatives) while respecting autonomy and empathy.',
    },
    samplePhrasing: {
      id: '“Ibu berhak mengetahui manfaat, risiko, maupun alternatif tindakan ini sebelum mengambil keputusan. Mari kita bahas satu per satu dengan tenang.”',
      en: '“You have every right to understand the benefits, risks, and alternatives before deciding. Let us walk through each part calmly together.”',
    },
    checklist: [
      { id: 'eth-1', section: 'communication', label: { id: 'Perkenalkan diri, pastikan kapasitas pengambil keputusan (wali sah)', en: 'Introduce yourself and verify legal decision-maker capacity' } },
      { id: 'eth-2', section: 'management', label: { id: 'Jelaskan diagnosis, alasan medis tindakan, dan risiko bila ditolak', en: 'Explain diagnosis, clinical indication, and risks of declining treatment' } },
      { id: 'eth-3', section: 'management', label: { id: 'Sebutkan risiko reaksi transfusi ringan hingga berat & alternatif yang tersedia', en: 'Disclose mild-to-severe transfusion risks and available alternatives' } },
      { id: 'eth-4', section: 'communication', label: { id: 'Beri kesempatan bertanya tanpa paksaan (autonomy & beneficence)', en: 'Invite questions free from coercion (autonomy & beneficence)' } },
      { id: 'eth-5', section: 'management', label: { id: 'Pastikan dokumentasi tertulis & tanda tangan saksi sebelum tindakan', en: 'Confirm written documentation and witness signature before procedure' } },
    ],
  },
];

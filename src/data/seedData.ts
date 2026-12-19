import type {
  BreakReminder,
  EncouragementQuote,
  ErrorLogEntry,
  ResourceItem,
} from '../types/study';

export const ENCOURAGEMENT_QUOTES: EncouragementQuote[] = [
  {
    id: 'q1',
    text: {
      id: 'Kamu tidak perlu menguasai seluruh buku hari ini. Cukup pahami satu pola klinis dengan tenang dan tuntas.',
      en: 'You do not need to master every textbook page today. Understanding one clinical pattern calmly is real progress.',
    },
    subtext: {
      id: 'Konsistensi kecil setiap hari jauh lebih kuat dari belajar terburu-buru semalam.',
      en: 'Small daily consistency always outlasts frantic last-minute cramming.',
    },
  },
  {
    id: 'q2',
    text: {
      id: 'Setiap soal tryout yang keliru sekarang menyelamatkan satu poin berharga saat ujian CBT nanti.',
      en: 'Every tryout question missed today protects a valuable point on the real CBT exam.',
    },
    subtext: {
      id: 'Salah kaprah bukan tanda gagal — ia hanya penunjuk arah mana yang perlu dirapikan.',
      en: 'An error is never a verdict; it is simply a quiet signpost pointing to what to tidy up.',
    },
  },
  {
    id: 'q3',
    text: {
      id: 'Saat memasuki ruang OSCE, tarik napas pelan: pasien di depanmu hanya butuh dokter yang mendengar dengan tulus.',
      en: 'Before opening an OSCE door, breathe slowly: patients respond to calm listening before memorized scripts.',
    },
    subtext: {
      id: 'Salam hangat, empati, dan struktur yang rapi sudah membawa kamu separuh jalan.',
      en: 'A warm greeting, empathy, and clear structure carry you halfway there.',
    },
  },
  {
    id: 'q4',
    text: {
      id: 'Istirahat juga merupakan bagian dari persiapan ujian. Otak merapikan ingatan paling baik saat kamu cukup tidur dan terhidrasi.',
      en: 'Rest is part of exam preparation. Your mind consolidates memory best when you sleep well and stay hydrated.',
    },
    subtext: {
      id: 'Tidak apa-apa menutup catatan lebih awal ketika kepala mulai terasa penuh.',
      en: 'It is completely okay to close your notes early when your head feels full.',
    },
  },
  {
    id: 'q5',
    text: {
      id: 'Kamu sudah melewati bertahun-tahun kuliah dan koas. Fondasi itu sudah ada di dalam dirimu — kita tinggal menyusunnya kembali.',
      en: 'You already carried yourself through years of medical school and clinical rotations. The foundation is already there.',
    },
    subtext: {
      id: 'Percayai proses belajar yang sedang dijalani hari demi hari.',
      en: 'Trust the steady work you are putting in day by day.',
    },
  },
];

export const BREAK_REMINDERS: BreakReminder[] = [
  {
    id: 'b1',
    title: { id: 'Aturan 20-20-20 untuk Mata', en: '20-20-20 Eye Rest' },
    detail: {
      id: 'Arahkan pandangan ke objek sejauh 6 meter selama 20 detik untuk meredakan lelah mata.',
      en: 'Look at something 20 feet (6 meters) away for 20 seconds to relax your eye muscles.',
    },
  },
  {
    id: 'b2',
    title: { id: 'Teguk Air Putih', en: 'Drink a Glass of Water' },
    detail: {
      id: 'Dehidrasi ringan sering terasa seperti sulit konsentrasi. Isi ulang botol minummu sebentar.',
      en: 'Mild dehydration often disguises itself as brain fog. Refill your bottle and take a few sips.',
    },
  },
  {
    id: 'b3',
    title: { id: 'Lepaskan Tegang di Bahu', en: 'Drop Your Shoulders' },
    detail: {
      id: 'Tarik bahu ke atas, tahan 3 detik, lalu embuskan napas sambil menurunkannya pelan.',
      en: 'Shrug your shoulders gently, hold for 3 seconds, and exhale as you let them fall.',
    },
  },
  {
    id: 'b4',
    title: { id: 'Berdiri & Regangkan Punggung', en: 'Stand and Stretch' },
    detail: {
      id: 'Berjalan 1–2 menit menjauh dari meja agar sirkulasi darah kembali segar sebelum blok berikutnya.',
      en: 'Walk away from your desk for a minute or two to refresh circulation before the next block.',
    },
  },
  {
    id: 'b5',
    title: { id: 'Napas Kotak 4-4-4-4', en: '4-4-4-4 Box Breathing' },
    detail: {
      id: 'Tarik napas 4 detik, tahan 4 detik, embuskan 4 detik, diam 4 detik. Ulangi tiga kali.',
      en: 'Inhale 4s, hold 4s, exhale 4s, rest 4s. Repeat three calm cycles.',
    },
  },
];

export const CURATED_RESOURCES: ResourceItem[] = [
  // Official Chapter Standards & Clinical Guideline PDFs
  {
    id: 'res-skdi-2024',
    title: 'Standar Pendidikan Profesi Dokter 2024 — Keputusan KKI No. 193/KKI/KEP/VIII/2024',
    description: {
      id: 'Standar pendidikan profesi dokter tahun 2024; berbeda dari daftar tingkat kompetensi penyakit dalam SKDI 2012.',
      en: '2024 medical profession education standard; distinct from the disease-level competency list in SKDI 2012.',
    },
    url: 'https://docs.paralegal.id/PERATURAN-LPNK/PKKI/KEPKKI/2024/KEPKKI-193-KKI-KEP-VIII-2024.pdf',
    category: 'guideline',
    sourceType: 'official',
  },
  {
    id: 'res-ppk-fktp',
    title: 'PPK FKTP Kemenkes — KMK 1186/2022 & Perubahan 1936/2022 (PDF)',
    description: {
      id: 'Buku resmi Panduan Praktik Klinis Dokter di layanan primer (Puskesmas): diagnosis, terapi lini pertama, dan kriteria rujukan.',
      en: 'Official Ministry of Health primary-care clinical guideline PDF: diagnostic criteria, first-line treatment, and referral rules.',
    },
    url: 'https://jdih.kemkes.go.id',
    category: 'guideline',
    sourceType: 'official',
  },
  {
    id: 'res-perki',
    title: 'PERKI — Pedoman Kardiovaskular Indonesia',
    description: {
      id: 'Rujukan cepat tata laksana ACS, hipertensi, aritmia, dan gagal jantung di Indonesia.',
      en: 'Indonesian Heart Association guidelines covering ACS, hypertension, arrhythmias, and heart failure.',
    },
    url: 'https://www.inaheart.org',
    category: 'guideline',
    sourceType: 'official',
    systemId: 'cardiovascular',
  },
  {
    id: 'res-idai',
    title: 'IDAI — Rekomendasi & Jadwal Imunisasi Anak',
    description: {
      id: 'Jadwal imunisasi terbaru dan pedoman klinis pediatri yang sangat sering muncul di soal CBT.',
      en: 'Updated pediatric immunization schedule and clinical recommendations frequently tested on CBT.',
    },
    url: 'https://www.idai.or.id',
    category: 'guideline',
    sourceType: 'official',
  },
  {
    id: 'res-skdi-2012-archive',
    title: 'SKDI 2012 (Perkonsil 11/2012) — Dokumen Resmi',
    description: {
      id: 'Dokumen resmi untuk memeriksa tingkat kompetensi setiap penyakit; ikuti juga standar dan pedoman klinis terkini.',
      en: 'Official disease-specific competency reference; also consult current standards and clinical guidelines.',
    },
    url: 'https://jdih.kemkes.go.id/common/dokumen/Salinan%20Perkonsil%20Nomor%2011%20Tahun%202012%20Tentang%20Standar%20Kompetensi%20Dokter%20Indonesia.pdf',
    category: 'guideline',
    sourceType: 'official',
  },

  // Question Papers & Full 150-Question Tryout Portals
  {
    id: 'res-dokcbt',
    title: 'dokCBT — Simulasi Tryout CBT & OSCE Real-Time',
    description: {
      id: 'Platform latihan CBT & OSCE mirip ujian asli dengan akses free trial, analisis per topik, dan checklist OSCE.',
      en: 'Real-time CBT & OSCE exam simulator with free trial access, topic-level analytics, and OSCE checklists.',
    },
    url: 'https://dokcbt.com',
    category: 'tryout',
    sourceType: 'community',
  },
  {
    id: 'res-sejawatidn',
    title: 'Sejawat.idn — Free Try Out UKMPPD (150 Soal)',
    description: {
      id: 'Program tryout gratis berkala dengan format 150 soal berwaktu serta sesi pembahasan klinis.',
      en: 'Periodic free 150-question timed UKMPPD mock tryouts paired with clinical review sessions.',
    },
    url: 'https://sejawatidn.com',
    category: 'tryout',
    sourceType: 'community',
  },
  {
    id: 'res-ukomacademy',
    title: 'UKOM Academy — Latihan Soal UKMPPD Online',
    description: {
      id: 'Latihan soal kasus klinis mandiri berbasis web untuk membiasakan kecepatan membaca vinyet CBT.',
      en: 'Online self-paced clinical vignette practice to build reading speed and exam stamina for CBT.',
    },
    url: 'https://ukomacademy.com',
    category: 'tryout',
    sourceType: 'community',
  },
  {
    id: 'res-eukmppd-app',
    title: 'E-UKMPPD & UKMPPD Pedia (Aplikasi Android)',
    description: {
      id: 'Aplikasi latihan soal mobile di Google Play dengan fitur latihan gratis, statistik nilai, dan bank soal per sistem.',
      en: 'Mobile practice apps on Google Play offering free workout questions, score tracking, and system-based drills.',
    },
    url: 'https://play.google.com/store/search?q=E-UKMPPD&c=apps',
    category: 'tryout',
    sourceType: 'community',
  },

  // Official Exam Portals
  {
    id: 'res-skdi',
    title: 'Konsil Kedokteran Indonesia (KKI)',
    description: {
      id: 'Portal resmi penerbit standar kompetensi dokter Indonesia dan pengumuman regulasi profesi.',
      en: 'Official portal publishing Indonesian medical competency standards and regulatory announcements.',
    },
    url: 'https://kki.go.id',
    category: 'official',
    sourceType: 'official',
  },
  {
    id: 'res-ukmppd-portal',
    title: 'Portal Resmi PNUKMPPD',
    description: {
      id: 'Informasi jadwal nasional, panduan peserta resmi, dan pengumuman panitia ujian UKMPPD.',
      en: 'National exam schedules, official candidate handbooks, and announcements from the exam committee.',
    },
    url: 'https://pnukmppd.kemdikbud.go.id',
    category: 'official',
    sourceType: 'official',
  },
  {
    id: 'res-kemenkes',
    title: 'Kementerian Kesehatan RI (Kemenkes)',
    description: {
      id: 'Pusat kebijakan, pedoman nasional penyakit prioritas (TB, HIV, malaria, KIA), dan pembaruan layanan primer.',
      en: 'National policies, priority disease guidelines (TB, HIV, malaria, maternal-child), and primary-care updates.',
    },
    url: 'https://www.kemkes.go.id',
    category: 'official',
    sourceType: 'official',
  },
];

export const INITIAL_ERROR_LOGS: ErrorLogEntry[] = [
  {
    id: 'err-seed-1',
    topic: 'Syarat Pemberian MgSO4 pada Preeklampsia Berat',
    systemId: 'reproductive',
    mistakeType: 'management',
    takeaway:
      'Sebelum memberi MgSO4, wajib cek: refleks patella (+), laju napas ≥16x/menit, produksi urin ≥30 ml/jam, dan siapkan antidotum Ca glukonas 10% 1 g IV pelan.',
    sourceNote: 'Contoh catatan — silakan ubah atau hapus',
    createdAt: '2026-12-18T08:00:00.000Z',
  },
  {
    id: 'err-seed-2',
    topic: 'Kapan Terapi Urgen vs Emergensi Hipertensi',
    systemId: 'cardiovascular',
    mistakeType: 'concept',
    takeaway:
      'TD ≥180/120 mmHg baru disebut emergensi jika disertai kerusakan organ target akut (edema paru, ACS, stroke, eklampsia). Tanpa itu = urgensi (turunkan bertahap dengan obat oral).',
    sourceNote: 'Contoh catatan — silakan ubah atau hapus',
    createdAt: '2026-12-17T14:30:00.000Z',
  },
];

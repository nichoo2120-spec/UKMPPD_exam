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
  {
    id: 'res-skdi',
    title: 'Standar Kompetensi Dokter Indonesia (SKDI) — KKI',
    description: {
      id: 'Rujukan resmi kompetensi klinis tingkat 1–4 yang menjadi dasar ruang lingkup soal UKMPPD.',
      en: 'Official Indonesian Medical Council competency reference (levels 1–4) underlying the UKMPPD blueprint.',
    },
    url: 'https://kki.go.id',
    category: 'official',
    sourceType: 'official',
  },
  {
    id: 'res-ukmppd-portal',
    title: 'Portal Resmi PNUKMPPD',
    description: {
      id: 'Informasi jadwal nasional, panduan peserta, dan pengumuman resmi panitia ujian.',
      en: 'National exam schedules, candidate handbooks, and official committee announcements.',
    },
    url: 'https://pnukmppd.kemdikbud.go.id',
    category: 'official',
    sourceType: 'official',
  },
  {
    id: 'res-kemenkes',
    title: 'PPK Kemenkes RI & Layanan Primer',
    description: {
      id: 'Panduan Praktik Klinis dokter di fasilitas pelayanan kesehatan tingkat pertama (Puskesmas).',
      en: 'Ministry of Health clinical practice guidelines for primary care physicians (Puskesmas).',
    },
    url: 'https://www.kemkes.go.id',
    category: 'guideline',
    sourceType: 'official',
  },
  {
    id: 'res-perki',
    title: 'PERKI — Pedoman Kardiovaskular Indonesia',
    description: {
      id: 'Rujukan cepat tata laksana ACS, hipertensi, dan gagal jantung di Indonesia.',
      en: 'Indonesian Heart Association guidelines covering ACS, hypertension, and heart failure.',
    },
    url: 'https://www.inaheart.org',
    category: 'guideline',
    sourceType: 'official',
  },
  {
    id: 'res-idai',
    title: 'IDAI — Rekomendasi & Imunisasi Anak',
    description: {
      id: 'Jadwal imunisasi terbaru dan pedoman klinis pediatri yang sering muncul di CBT.',
      en: 'Updated pediatric immunization schedule and clinical recommendations frequently tested on CBT.',
    },
    url: 'https://www.idai.or.id',
    category: 'guideline',
    sourceType: 'official',
  },
  {
    id: 'res-to-checklist',
    title: 'Panduan Strategi Tryout & Catatan FR (Komunitas)',
    description: {
      id: 'Catatan cara merangkum Field Report (FR) dan latihan tryout tidak resmi secara efektif. Gunakan sebagai latihan mandiri.',
      en: 'Community tips for organizing unofficial tryout sets (TO) and Field Report (FR) notes for self-practice only.',
    },
    url: 'https://pubmed.ncbi.nlm.nih.gov',
    category: 'tryout',
    sourceType: 'community',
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

import type { Language, MistakeType, OsceCategory, ResourceCategory, ConfidenceStatus } from '../types/study';

export interface TranslationDict {
  appTitle: string;
  appSubtitle: string;
  navLabel: string;
  tabDashboard: string;
  tabPlanner: string;
  tabSyllabus: string;
  tabCheatSheets: string;
  tabFlashcards: string;
  tabCbtDrill: string;
  tabOsce: string;
  tabVideos: string;
  tabCalculators: string;
  tabTryoutLog: string;
  tabErrorLog: string;
  tabFocusTimer: string;
  tabResources: string;
  navGroupStudy: string;
  navGroupPractice: string;
  navGroupReview: string;
  langToggleLabel: string;
  savedLocally: string;
  lightMode: string;
  eveningMode: string;
  settingsButton: string;
  offlineBanner: string;
  installApp: string;
  installIOS: string;
  installIOSTitle: string;
  installIOSBody1: string;
  installIOSBody2: string;
  closeLabel: string;

  // Dashboard
  greetingMorning: string;
  greetingAfternoon: string;
  greetingEvening: string;
  dashboardHeading: string;
  dashboardLead: string;
  quickResume: string;
  quickResumePrefix: string;
  countdownTitle: string;
  cbtLabel: string;
  osceLabel: string;
  editDates: string;
  doneEditing: string;
  daysLeft: string;
  todayLabel: string;
  daysAgo: string;
  dateNotSet: string;
  nextExamsLabel: string;
  addExamLabel: string;
  addButton: string;
  examNamePlaceholder: string;
  removeExamAria: string;
  defaultMayExamLabel: string;
  overallProgress: string;
  chaptersReviewed: string;
  systemsOverview: string;
  openSyllabus: string;
  encouragementTitle: string;
  nextNote: string;
  customNoteBy: string;
  recentMistakes: string;
  viewErrorLog: string;
  focusToday: string;
  sessionsLabel: string;
  minutesLabel: string;
  latestTryoutLabel: string;
  flashcardsMasteredLabel: string;

  // Confidence status
  statusUnrated: string;
  statusRed: string;
  statusAmber: string;
  statusGreen: string;
  allStatuses: string;
  allSystems: string;

  // Syllabus
  syllabusHeading: string;
  syllabusLead: string;
  searchChaptersPlaceholder: string;
  resetFilters: string;
  expandAll: string;
  collapseAll: string;
  noChaptersMatch: string;
  chaptersCount: string;
  markChapterStatus: string;
  clearChapterStatus: string;

  // Flashcards
  flashcardsHeading: string;
  flashcardsLead: string;
  modeDeck: string;
  modeCheatSheet: string;
  revealAnswer: string;
  hideAnswer: string;
  memoryTipLabel: string;
  markReviewAgain: string;
  markMastered: string;
  prevCard: string;
  nextCard: string;
  cardCounter: string;
  flashcardsMasteredCount: string;
  filterAllCards: string;
  filterReviewCards: string;
  filterMasteredCards: string;
  noCardsMatch: string;
  searchCardsPlaceholder: string;

  // OSCE
  osceHeading: string;
  osceLead: string;
  stationTimerTitle: string;
  preset15: string;
  preset10: string;
  startTimer: string;
  pauseTimer: string;
  resetTimer: string;
  timerWarningBell: string;
  timerWarningTriggered: string;
  timerComplete: string;
  printChecklist: string;
  phrasingLabel: string;
  phrasingToggleId: string;
  phrasingToggleEn: string;
  scenarioLabel: string;
  taskLabel: string;
  checklistLabel: string;
  resetChecklist: string;
  itemsDone: string;
  showStation: string;
  hideStation: string;
  sectionHistory: string;
  sectionExam: string;
  sectionWorkup: string;
  sectionDiagnosis: string;
  sectionManagement: string;
  sectionCommunication: string;
  allCategories: string;
  categories: Record<OsceCategory, string>;

  // Tryout Log
  tryoutHeading: string;
  tryoutLead: string;
  addTryoutTitle: string;
  tryoutNameLabel: string;
  tryoutNamePlaceholder: string;
  tryoutDateLabel: string;
  tryoutScoreLabel: string;
  tryoutQuestionsLabel: string;
  tryoutWeakSystemLabel: string;
  tryoutNoteLabel: string;
  tryoutNotePlaceholder: string;
  saveTryout: string;
  tryoutValidationError: string;
  tryoutAverageLabel: string;
  tryoutBestLabel: string;
  tryoutCountLabel: string;
  tryoutTrendTitle: string;
  tryoutPassLineLabel: string;
  tryoutEmptyTitle: string;
  tryoutEmptyBody: string;
  questionsUnit: string;

  // Error log
  errorLogHeading: string;
  errorLogLead: string;
  addEntryTitle: string;
  topicLabel: string;
  topicPlaceholder: string;
  systemLabel: string;
  mistakeTypeLabel: string;
  takeawayLabel: string;
  takeawayPlaceholder: string;
  sourceNoteLabel: string;
  sourceNotePlaceholder: string;
  saveEntry: string;
  validationErrorRequired: string;
  searchErrorsPlaceholder: string;
  allMistakeTypes: string;
  deleteEntry: string;
  noErrorLogsTitle: string;
  noErrorLogsBody: string;
  noFilteredErrors: string;
  entriesCount: string;
  mistakeTypes: Record<MistakeType, string>;

  // Focus timer
  focusHeading: string;
  focusLead: string;
  phaseFocus: string;
  phaseBreak: string;
  preset25_5: string;
  preset50_10: string;
  soundOn: string;
  soundOff: string;
  breakReminderTitle: string;
  nextReminder: string;
  todaySummary: string;
  focusCompleteMsg: string;
  breakCompleteMsg: string;
  switchToBreak: string;
  switchToFocus: string;
  quietModeNote: string;

  // Resource Vault
  resourcesHeading: string;
  resourcesLead: string;
  disclaimerTitle: string;
  disclaimerBody: string;
  addBookmarkTitle: string;
  bookmarkNameLabel: string;
  bookmarkNamePlaceholder: string;
  bookmarkUrlLabel: string;
  bookmarkUrlPlaceholder: string;
  bookmarkDescLabel: string;
  bookmarkDescPlaceholder: string;
  bookmarkCategoryLabel: string;
  addBookmarkButton: string;
  invalidUrlError: string;
  missingBookmarkFields: string;
  openLink: string;
  deleteBookmark: string;
  badgeOfficial: string;
  badgeCommunity: string;
  badgePersonal: string;
  allResourceCategories: string;
  noResourcesMatch: string;
  resourceCategories: Record<ResourceCategory, string>;

  // Settings & Backup
  settingsTitle: string;
  learnerNameLabel: string;
  learnerNamePlaceholder: string;
  themeSectionLabel: string;
  customNotesTitle: string;
  customNotesLead: string;
  customNotePlaceholder: string;
  customAuthorPlaceholder: string;
  addCustomNote: string;
  backupTitle: string;
  backupLead: string;
  exportBackup: string;
  importBackup: string;
  importSuccess: string;
  importError: string;
  resetProgressTitle: string;
  resetProgressButton: string;
  resetConfirmPrompt: string;
  resetConfirmYes: string;
  cancelLabel: string;
}

export const translations: Record<Language, TranslationDict> = {
  id: {
    appTitle: 'Ruang Belajar UKMPPD',
    appSubtitle: 'Persiapan CBT & OSCE',
    navLabel: 'Menu Belajar',
    tabDashboard: 'Beranda',
    tabPlanner: 'Rencana Belajar',
    tabSyllabus: 'Silabus SKDI',
    tabCheatSheets: 'Ringkasan 4A',
    tabFlashcards: 'Kartu Cepat',
    tabCbtDrill: 'Latihan CBT',
    tabOsce: 'Latihan OSCE',
    tabVideos: 'Video Belajar',
    tabCalculators: 'Kalkulator & Lab',
    tabTryoutLog: 'Skor Tryout',
    tabErrorLog: 'Salah Kaprah',
    tabFocusTimer: 'Timer Fokus',
    tabResources: 'Pustaka & Soal',
    navGroupStudy: 'Belajar',
    navGroupPractice: 'Latihan & Alat',
    navGroupReview: 'Evaluasi',
    langToggleLabel: 'Pilih bahasa antarmuka',
    savedLocally: 'Tersimpan otomatis di perangkat ini',
    lightMode: 'Mode Terang',
    eveningMode: 'Mode Malam',
    settingsButton: 'Pengaturan & Backup',
    offlineBanner: 'Mode offline aktif — catatan & progres tetap tersedia dari perangkat ini.',
    installApp: 'Pasang di Layar Utama',
    installIOS: 'Cara Pasang di iPhone',
    installIOSTitle: 'Pasang di iPhone / iPad',
    installIOSBody1: 'Ketuk tombol Bagikan (Share) di bilah bawah Safari.',
    installIOSBody2: 'Gulir ke bawah lalu pilih Tambahkan ke Layar Utama (Add to Home Screen).',
    closeLabel: 'Tutup',

    greetingMorning: 'Selamat pagi',
    greetingAfternoon: 'Selamat siang',
    greetingEvening: 'Selamat malam',
    dashboardHeading: 'Satu langkah tenang hari ini.',
    dashboardLead:
      'Pantau hitung mundur CBT dan OSCE, evaluasi penguasaan 13 sistem SKDI, dan catat pelajaran penting tanpa tekanan berlebih.',
    quickResume: 'Lanjut Belajar',
    quickResumePrefix: 'Berikutnya',
    countdownTitle: 'Hitung Mundur Ujian',
    cbtLabel: 'Ujian CBT',
    osceLabel: 'Ujian OSCE',
    editDates: 'Ubah tanggal',
    doneEditing: 'Selesai',
    daysLeft: 'hari lagi',
    todayLabel: 'Hari ini',
    daysAgo: 'hari lalu',
    dateNotSet: 'Belum diatur',
    nextExamsLabel: 'Ujian Berikutnya',
    addExamLabel: 'Tambah ujian',
    addButton: 'Tambah',
    examNamePlaceholder: 'Nama ujian (mis. CBT Mei, OSCE Mei)',
    removeExamAria: 'Hapus ujian',
    defaultMayExamLabel: 'Ujian Mei',
    overallProgress: 'Kesiapan Silabus',
    chaptersReviewed: 'topik ditinjau',
    systemsOverview: 'Ringkasan 13 Sistem SKDI',
    openSyllabus: 'Buka silabus lengkap',
    encouragementTitle: 'Catatan Penyemangat',
    nextNote: 'Pesan berikutnya',
    customNoteBy: 'Catatan pribadi dari',
    recentMistakes: 'catatan salah kaprah',
    viewErrorLog: 'Lihat semua catatan',
    focusToday: 'sesi fokus hari ini',
    sessionsLabel: 'sesi',
    minutesLabel: 'menit',
    latestTryoutLabel: 'tryout terakhir',
    flashcardsMasteredLabel: 'kartu dihafal',

    statusUnrated: 'Belum Dinilai',
    statusRed: 'Baca Ulang',
    statusAmber: 'Latih Soal',
    statusGreen: 'Siap Ujian',
    allStatuses: 'Semua Status',
    allSystems: 'Semua Sistem',

    syllabusHeading: 'Matriks Silabus SKDI',
    syllabusLead:
      'Tandai setiap topik sesuai tingkat percaya diri saat ini. Perubahan tersimpan otomatis di browser tanpa perlu akun.',
    searchChaptersPlaceholder: 'Cari topik, penyakit, atau eponim...',
    resetFilters: 'Reset filter',
    expandAll: 'Buka semua',
    collapseAll: 'Tutup semua',
    noChaptersMatch: 'Tidak ada topik yang cocok dengan pencarian atau filter saat ini.',
    chaptersCount: 'topik',
    markChapterStatus: 'Status',
    clearChapterStatus: 'Reset status',

    flashcardsHeading: 'Kartu Cepat & Rangkuman',
    flashcardsLead:
      'Latih hafalan cepat kriteria klinis, dosis darurat, dan rumus biostatistika yang sering muncul di soal UKMPPD.',
    modeDeck: 'Mode Kartu',
    modeCheatSheet: 'Daftar Ringkas',
    revealAnswer: 'Lihat Jawaban',
    hideAnswer: 'Sembunyikan',
    memoryTipLabel: 'Jembatan Ingat',
    markReviewAgain: 'Perlu Ulang',
    markMastered: 'Sudah Hafal',
    prevCard: 'Sebelumnya',
    nextCard: 'Berikutnya',
    cardCounter: 'Kartu',
    flashcardsMasteredCount: 'dihafal',
    filterAllCards: 'Semua',
    filterReviewCards: 'Perlu Ulang',
    filterMasteredCards: 'Sudah Hafal',
    noCardsMatch: 'Tidak ada kartu yang cocok dengan filter saat ini.',
    searchCardsPlaceholder: 'Cari kriteria, obat, atau rumus...',

    osceHeading: 'Latihan Stasiun OSCE',
    osceLead:
      '14 stasiun lengkap mencakup seluruh 13 sistem SKDI dengan timer ujian, pengingat 2 menit terakhir, dan daftar periksa siap cetak.',
    stationTimerTitle: 'Timer Stasiun',
    preset15: '15 menit',
    preset10: '10 menit',
    startTimer: 'Mulai',
    pauseTimer: 'Jeda',
    resetTimer: 'Ulang',
    timerWarningBell: 'Bel peringatan 2 menit',
    timerWarningTriggered: 'Sisa 2 menit terakhir — mulai simpulkan diagnosis & edukasi.',
    timerComplete: 'Waktu stasiun selesai. Luangkan napas sejenak sebelum evaluasi.',
    printChecklist: 'Cetak Checklist',
    phrasingLabel: 'Bahasa Kalimat Klinik',
    phrasingToggleId: 'Indonesia',
    phrasingToggleEn: 'English',
    scenarioLabel: 'Skenario Pasien',
    taskLabel: 'Instruksi Tugas',
    checklistLabel: 'Daftar Periksa Penampilan',
    resetChecklist: 'Kosongkan centang',
    itemsDone: 'selesai',
    showStation: 'Buka detail stasiun',
    hideStation: 'Tutup detail stasiun',
    sectionHistory: 'Anamnesis',
    sectionExam: 'Pemeriksaan Fisik',
    sectionWorkup: 'Pemeriksaan Penunjang',
    sectionDiagnosis: 'Diagnosis',
    sectionManagement: 'Tatalaksana & Resep',
    sectionCommunication: 'Edukasi',
    allCategories: 'Semua Kategori',
    categories: {
      anamnesis: 'Anamnesis',
      physical_exam: 'Pemeriksaan Fisik',
      counseling: 'Edukasi & Konseling',
      procedure: 'Tindakan / Prosedur',
    },

    tryoutHeading: 'Pelacak Skor Tryout (TO)',
    tryoutLead:
      'Catat nilai latihan tryout CBT dari waktu ke waktu untuk melihat perkembangan tenang menuju ambang lulus.',
    addTryoutTitle: 'Catat Hasil Tryout',
    tryoutNameLabel: 'Nama Tryout / Paket',
    tryoutNamePlaceholder: 'Mis. TO CBT Blok Kardio / Regional 1',
    tryoutDateLabel: 'Tanggal',
    tryoutScoreLabel: 'Skor (%)',
    tryoutQuestionsLabel: 'Jumlah Soal',
    tryoutWeakSystemLabel: 'Sistem Terlemah',
    tryoutNoteLabel: 'Refleksi singkat (opsional)',
    tryoutNotePlaceholder: 'Mis. Kehabisan waktu di soal IKM atau ragu di dosis obat',
    saveTryout: 'Simpan Skor',
    tryoutValidationError: 'Isi nama tryout dan skor antara 0 sampai 100.',
    tryoutAverageLabel: 'Rata-rata',
    tryoutBestLabel: 'Tertinggi',
    tryoutCountLabel: 'Total TO',
    tryoutTrendTitle: 'Grafik Perkembangan Skor',
    tryoutPassLineLabel: 'Patokan target 66%',
    tryoutEmptyTitle: 'Belum ada catatan skor tryout',
    tryoutEmptyBody: 'Tambahkan hasil tryout pertama agar grafik perkembangan dan sistem yang perlu diperkuat tampil di sini.',
    questionsUnit: 'soal',

    errorLogHeading: 'Catatan Salah Kaprah',
    errorLogLead:
      'Setiap soal tryout yang keliru adalah peta belajar yang berharga. Tuliskan alasan kesalahan dan intisari yang perlu diingat.',
    addEntryTitle: 'Tambah Catatan Baru',
    topicLabel: 'Topik / Diagnosis',
    topicPlaceholder: 'Mis. Tatalaksana awal DKA atau kriteria DHF',
    systemLabel: 'Sistem Organ',
    mistakeTypeLabel: 'Jenis Kekeliruan',
    takeawayLabel: 'Intisari & Koreksi',
    takeawayPlaceholder: 'Tulis alasan mengapa keliru dan kunci jawaban benarnya...',
    sourceNoteLabel: 'Sumber (opsional)',
    sourceNotePlaceholder: 'Mis. Tryout Regional / Catatan FR',
    saveEntry: 'Simpan Catatan',
    validationErrorRequired: 'Mohon isi topik dan intisari koreksi terlebih dahulu.',
    searchErrorsPlaceholder: 'Cari topik atau intisari...',
    allMistakeTypes: 'Semua Jenis',
    deleteEntry: 'Hapus',
    noErrorLogsTitle: 'Belum ada catatan salah kaprah',
    noErrorLogsBody:
      'Tambahkan soal yang sering mengecoh saat latihan tryout agar lebih mudah diulas sebelum hari ujian.',
    noFilteredErrors: 'Tidak ada catatan yang cocok dengan filter saat ini.',
    entriesCount: 'catatan',
    mistakeTypes: {
      concept: 'Kurang Konsep',
      careless: 'Kurang Teliti',
      misread: 'Salah Baca Soal',
      management: 'Urutan Tatalaksana',
      pharmacology: 'Dosis / Obat',
    },

    focusHeading: 'Timer Fokus Belajar',
    focusLead:
      'Belajar dalam blok terukur membantu menjaga ketenangan pikiran dan mengurangi kelelahan mata.',
    phaseFocus: 'Fokus Belajar',
    phaseBreak: 'Istirahat Singkat',
    preset25_5: '25 / 5 menit',
    preset50_10: '50 / 10 menit',
    soundOn: 'Suara aktif',
    soundOff: 'Suara mati',
    breakReminderTitle: 'Pengingat Istirahat Ringan',
    nextReminder: 'Saran lain',
    todaySummary: 'Progres Hari Ini',
    focusCompleteMsg: 'Blok fokus selesai! Saatnya istirahat sejenak, minum air, dan regangkan bahu.',
    breakCompleteMsg: 'Istirahat selesai. Siap melanjutkan blok berikutnya dengan tenang.',
    switchToBreak: 'Mulai Istirahat',
    switchToFocus: 'Kembali Fokus',
    quietModeNote: 'Berjalan lokal di browser tanpa notifikasi mengganggu.',

    resourcesHeading: 'Pustaka & Bank Soal',
    resourcesLead:
      'Semua pedoman bab resmi (SKDI & PPK Kemenkes), portal latihan soal CBT/OSCE 150 soal, dan PDF pribadimu tertata rapi di satu tempat.',
    disclaimerTitle: 'Catatan Penting Soal Tryout & PDF',
    disclaimerBody:
      'Naskah asli UKMPPD bersifat rahasia dan tidak dipublikasikan secara resmi oleh panitia nasional. Gunakan pedoman resmi (SKDI 2024 & PPK FKTP) untuk materi bab, lalu pakai latihan tryout gratis/komunitas sebagai simulasi mandiri.',
    addBookmarkTitle: 'Simpan PDF / Link Sendiri',
    bookmarkNameLabel: 'Judul PDF / Soal',
    bookmarkNamePlaceholder: 'Mis. Modul Kardio PDF atau Soal TO Kampus',
    bookmarkUrlLabel: 'Tautan URL (https://...)',
    bookmarkUrlPlaceholder: 'https://drive.google.com/...',
    bookmarkDescLabel: 'Catatan singkat (opsional)',
    bookmarkDescPlaceholder: 'Mis. Bab 3–4 atau paket tryout Mei',
    bookmarkCategoryLabel: 'Bagian',
    addBookmarkButton: 'Simpan ke Pustaka',
    invalidUrlError: 'Masukkan tautan valid yang diawali https:// atau http://.',
    missingBookmarkFields: 'Mohon isi judul dan tautan sumber terlebih dahulu.',
    openLink: 'Buka',
    deleteBookmark: 'Hapus',
    badgeOfficial: 'Resmi',
    badgeCommunity: 'Latihan / Komunitas',
    badgePersonal: 'PDF Saya',
    allResourceCategories: 'Semua',
    noResourcesMatch: 'Belum ada sumber di bagian ini.',
    resourceCategories: {
      official: 'Portal Resmi',
      guideline: 'Bab & Pedoman PDF',
      tryout: 'Soal & Tryout',
      personal: 'PDF Saya',
    },

    settingsTitle: 'Pengaturan & Backup Data',
    learnerNameLabel: 'Nama panggilan (opsional)',
    learnerNamePlaceholder: 'Mis. dr. Nisa / Dira',
    themeSectionLabel: 'Tampilan Layar',
    customNotesTitle: 'Catatan Penyemangat Pribadi',
    customNotesLead: 'Tulis pesan penyemangat khusus yang akan bergantian tampil di Beranda.',
    customNotePlaceholder: 'Mis. Kamu pasti bisa melewati ini dengan tenang!',
    customAuthorPlaceholder: 'Dari siapa (opsional)',
    addCustomNote: 'Tambah Pesan',
    backupTitle: 'Ekspor & Impor Backup',
    backupLead: 'Semua progres tersimpan lokal di browser ini. Unduh berkas JSON sesekali untuk cadangan aman.',
    exportBackup: 'Ekspor Data (.json)',
    importBackup: 'Impor Data (.json)',
    importSuccess: 'Data backup berhasil dipulihkan.',
    importError: 'Berkas backup tidak valid atau rusak.',
    resetProgressTitle: 'Mulai Ulang Data',
    resetProgressButton: 'Reset ke Awal',
    resetConfirmPrompt: 'Yakin ingin mengembalikan semua progres ke data awal?',
    resetConfirmYes: 'Ya, Reset',
    cancelLabel: 'Batal',
  },
  en: {
    appTitle: 'UKMPPD Study Hub',
    appSubtitle: 'CBT & OSCE Preparation',
    navLabel: 'Study Navigation',
    tabDashboard: 'Dashboard',
    tabPlanner: 'Study Plan',
    tabSyllabus: 'SKDI Syllabus',
    tabCheatSheets: 'SKDI 4A Sheets',
    tabFlashcards: 'Flashcards',
    tabCbtDrill: 'CBT Drill',
    tabOsce: 'OSCE Drills',
    tabVideos: 'Video Library',
    tabCalculators: 'Calculators & Labs',
    tabTryoutLog: 'Tryout Log',
    tabErrorLog: 'Error Log',
    tabFocusTimer: 'Focus Timer',
    tabResources: 'Library & Papers',
    navGroupStudy: 'Study',
    navGroupPractice: 'Practice & Tools',
    navGroupReview: 'Review',
    langToggleLabel: 'Select interface language',
    savedLocally: 'Saved automatically on this device',
    lightMode: 'Light Mode',
    eveningMode: 'Evening Mode',
    settingsButton: 'Settings & Backup',
    offlineBanner: 'Offline mode active — your notes and progress remain safely available locally.',
    installApp: 'Install App',
    installIOS: 'Install on iPhone',
    installIOSTitle: 'Install on iPhone / iPad',
    installIOSBody1: 'Tap the Share button in the Safari toolbar.',
    installIOSBody2: 'Scroll down and choose Add to Home Screen.',
    closeLabel: 'Close',

    greetingMorning: 'Good morning',
    greetingAfternoon: 'Good afternoon',
    greetingEvening: 'Good evening',
    dashboardHeading: 'One calm step forward today.',
    dashboardLead:
      'Track your CBT and OSCE countdowns, review all 13 SKDI organ systems, and capture key lessons without unnecessary stress.',
    quickResume: 'Resume Studying',
    quickResumePrefix: 'Up next',
    countdownTitle: 'Exam Countdown',
    cbtLabel: 'CBT Exam',
    osceLabel: 'OSCE Exam',
    editDates: 'Edit dates',
    doneEditing: 'Done',
    daysLeft: 'days left',
    todayLabel: 'Today',
    daysAgo: 'days ago',
    dateNotSet: 'Not set',
    nextExamsLabel: 'Upcoming Exams',
    addExamLabel: 'Add exam',
    addButton: 'Add',
    examNamePlaceholder: 'Exam name (e.g. May CBT, May OSCE)',
    removeExamAria: 'Remove exam',
    defaultMayExamLabel: 'May Exam',
    overallProgress: 'Syllabus Readiness',
    chaptersReviewed: 'topics reviewed',
    systemsOverview: '13 SKDI Systems Overview',
    openSyllabus: 'Open full syllabus',
    encouragementTitle: 'Daily Encouragement',
    nextNote: 'Next note',
    customNoteBy: 'Personal note from',
    recentMistakes: 'error log notes',
    viewErrorLog: 'View all notes',
    focusToday: 'focus today',
    sessionsLabel: 'sessions',
    minutesLabel: 'minutes',
    latestTryoutLabel: 'latest tryout',
    flashcardsMasteredLabel: 'cards mastered',

    statusUnrated: 'Unrated',
    statusRed: 'Re-read',
    statusAmber: 'Drill MCQs',
    statusGreen: 'Exam-Ready',
    allStatuses: 'All Statuses',
    allSystems: 'All Systems',

    syllabusHeading: 'SKDI Syllabus Matrix',
    syllabusLead:
      'Mark each high-yield chapter by your current confidence level. Progress saves automatically in your browser with no account required.',
    searchChaptersPlaceholder: 'Search topic, disease, or eponym...',
    resetFilters: 'Reset filters',
    expandAll: 'Expand all',
    collapseAll: 'Collapse all',
    noChaptersMatch: 'No chapters match your current search or filter.',
    chaptersCount: 'topics',
    markChapterStatus: 'Status',
    clearChapterStatus: 'Clear status',

    flashcardsHeading: 'Flashcards & Cheat Sheets',
    flashcardsLead:
      'Quickly drill high-yield clinical rules, emergency doses, and biostatistics formulas frequently tested on UKMPPD.',
    modeDeck: 'Card Deck',
    modeCheatSheet: 'Cheat Sheet',
    revealAnswer: 'Show Answer',
    hideAnswer: 'Hide Answer',
    memoryTipLabel: 'Memory Tip',
    markReviewAgain: 'Review Again',
    markMastered: 'Mastered',
    prevCard: 'Previous',
    nextCard: 'Next',
    cardCounter: 'Card',
    flashcardsMasteredCount: 'mastered',
    filterAllCards: 'All',
    filterReviewCards: 'Review Again',
    filterMasteredCards: 'Mastered',
    noCardsMatch: 'No flashcards match your current filter.',
    searchCardsPlaceholder: 'Search criteria, drugs, or formulas...',

    osceHeading: 'OSCE Station Drills',
    osceLead:
      '14 stations covering all 13 SKDI organ systems with a built-in exam timer, 2-minute warning bell, and print-ready checklists.',
    stationTimerTitle: 'Station Timer',
    preset15: '15 min',
    preset10: '10 min',
    startTimer: 'Start',
    pauseTimer: 'Pause',
    resetTimer: 'Reset',
    timerWarningBell: '2-min warning bell',
    timerWarningTriggered: '2 minutes left — begin wrapping up diagnosis and counseling.',
    timerComplete: 'Station time is up. Take a steady breath before reviewing.',
    printChecklist: 'Print Checklist',
    phrasingLabel: 'Clinical Phrasing Language',
    phrasingToggleId: 'Indonesia',
    phrasingToggleEn: 'English',
    scenarioLabel: 'Patient Scenario',
    taskLabel: 'Candidate Task',
    checklistLabel: 'Performance Checklist',
    resetChecklist: 'Clear checks',
    itemsDone: 'completed',
    showStation: 'Open station details',
    hideStation: 'Hide station details',
    sectionHistory: 'History Taking',
    sectionExam: 'Physical Exam',
    sectionWorkup: 'Investigations',
    sectionDiagnosis: 'Diagnosis',
    sectionManagement: 'Management & Rx',
    sectionCommunication: 'Education & Counseling',
    allCategories: 'All Categories',
    categories: {
      anamnesis: 'History Taking',
      physical_exam: 'Physical Exam',
      counseling: 'Counseling',
      procedure: 'Procedure',
    },

    tryoutHeading: 'Tryout (TO) Score Tracker',
    tryoutLead:
      'Record your CBT practice exam scores over time to track calm, steady progress toward your passing target.',
    addTryoutTitle: 'Log Tryout Score',
    tryoutNameLabel: 'Tryout Name / Set',
    tryoutNamePlaceholder: 'e.g., Regional CBT Tryout #1',
    tryoutDateLabel: 'Date',
    tryoutScoreLabel: 'Score (%)',
    tryoutQuestionsLabel: 'Questions',
    tryoutWeakSystemLabel: 'Weakest System',
    tryoutNoteLabel: 'Short reflection (optional)',
    tryoutNotePlaceholder: 'e.g., Ran short on time during Public Health block',
    saveTryout: 'Save Score',
    tryoutValidationError: 'Enter a tryout name and a score between 0 and 100.',
    tryoutAverageLabel: 'Average',
    tryoutBestLabel: 'Best',
    tryoutCountLabel: 'Total TO',
    tryoutTrendTitle: 'Score Trend',
    tryoutPassLineLabel: '66% target benchmark',
    tryoutEmptyTitle: 'No tryout scores logged yet',
    tryoutEmptyBody: 'Add your first practice test score to see your trend chart and systems that need extra review.',
    questionsUnit: 'Qs',

    errorLogHeading: 'Error Log ("Salah Kaprah")',
    errorLogLead:
      'Every missed tryout question points directly to an easy point gained next time. Record the reason and the clinical takeaway.',
    addEntryTitle: 'Add New Note',
    topicLabel: 'Topic / Diagnosis',
    topicPlaceholder: 'e.g., Initial DKA fluid step or DHF grading',
    systemLabel: 'Organ System',
    mistakeTypeLabel: 'Mistake Type',
    takeawayLabel: 'Takeaway & Correction',
    takeawayPlaceholder: 'Write why the mistake happened and the correct rule to remember...',
    sourceNoteLabel: 'Source (optional)',
    sourceNotePlaceholder: 'e.g., Community TO / Field Report note',
    saveEntry: 'Save Note',
    validationErrorRequired: 'Please enter both a topic and a takeaway before saving.',
    searchErrorsPlaceholder: 'Search topic or takeaway...',
    allMistakeTypes: 'All Types',
    deleteEntry: 'Delete',
    noErrorLogsTitle: 'No error log entries yet',
    noErrorLogsBody:
      'Record tricky tryout questions here so you can calmly revise weak spots before exam week.',
    noFilteredErrors: 'No notes match your current filters.',
    entriesCount: 'notes',
    mistakeTypes: {
      concept: 'Concept Gap',
      careless: 'Careless Slip',
      misread: 'Misread Stem',
      management: 'Management Order',
      pharmacology: 'Drug / Dosing',
    },

    focusHeading: 'Focus Timer',
    focusLead:
      'Steady, bounded study blocks protect concentration and help prevent eye strain during long review days.',
    phaseFocus: 'Focus Session',
    phaseBreak: 'Short Break',
    preset25_5: '25 / 5 min',
    preset50_10: '50 / 10 min',
    soundOn: 'Sound on',
    soundOff: 'Sound muted',
    breakReminderTitle: 'Gentle Break Reminder',
    nextReminder: 'Another tip',
    todaySummary: 'Today Summary',
    focusCompleteMsg: 'Focus block complete. Step back, drink water, and relax your shoulders.',
    breakCompleteMsg: 'Break complete. Return gently whenever you are ready.',
    switchToBreak: 'Start Break',
    switchToFocus: 'Back to Focus',
    quietModeNote: 'Runs locally in your browser without disruptive alerts.',

    resourcesHeading: 'Library & Question Papers',
    resourcesLead:
      'Official chapter standards (SKDI & Kemenkes PPK), full 150-question CBT/OSCE practice sites, and your own saved PDFs neatly organized in one place.',
    disclaimerTitle: 'Official vs. Practice Exam Material',
    disclaimerBody:
      'Official UKMPPD exam papers are confidential and not publicly released as PDFs. Use the official SKDI 2024 and PPK FKTP guidelines for chapter content, and use the tryout portals below for full mock exam practice.',
    addBookmarkTitle: 'Save Your Own PDF / Link',
    bookmarkNameLabel: 'PDF / Paper Title',
    bookmarkNamePlaceholder: 'e.g., Cardiology Chapter PDF or Campus Tryout',
    bookmarkUrlLabel: 'URL Link (https://...)',
    bookmarkUrlPlaceholder: 'https://drive.google.com/...',
    bookmarkDescLabel: 'Short note (optional)',
    bookmarkDescPlaceholder: 'e.g., Chapters 3–4 or May exam mock set',
    bookmarkCategoryLabel: 'Section',
    addBookmarkButton: 'Save to Library',
    invalidUrlError: 'Please enter a valid link starting with https:// or http://.',
    missingBookmarkFields: 'Please provide both a title and a URL.',
    openLink: 'Open',
    deleteBookmark: 'Delete',
    badgeOfficial: 'Official',
    badgeCommunity: 'Practice / Community',
    badgePersonal: 'My PDF',
    allResourceCategories: 'All',
    noResourcesMatch: 'No items in this section yet.',
    resourceCategories: {
      official: 'Official Portals',
      guideline: 'Chapters & PDFs',
      tryout: 'Question Papers & TO',
      personal: 'My PDFs',
    },

    settingsTitle: 'Settings & Backup',
    learnerNameLabel: 'First name or nickname (optional)',
    learnerNamePlaceholder: 'e.g., Nisa / Dira',
    themeSectionLabel: 'Appearance',
    customNotesTitle: 'Personal Encouragement Notes',
    customNotesLead: 'Add heartfelt personal messages that rotate on the Dashboard.',
    customNotePlaceholder: 'e.g., I am proud of how hard you are working!',
    customAuthorPlaceholder: 'From (optional)',
    addCustomNote: 'Add Note',
    backupTitle: 'Export & Import Backup',
    backupLead: 'All progress lives locally in this browser. Download a JSON file occasionally for safekeeping.',
    exportBackup: 'Export Data (.json)',
    importBackup: 'Import Data (.json)',
    importSuccess: 'Backup restored successfully.',
    importError: 'Invalid or corrupted backup file.',
    resetProgressTitle: 'Reset Progress',
    resetProgressButton: 'Reset to Default',
    resetConfirmPrompt: 'Restore all progress back to the initial defaults?',
    resetConfirmYes: 'Yes, Reset',
    cancelLabel: 'Cancel',
  },
};

export function getStatusLabel(status: ConfidenceStatus, t: TranslationDict): string {
  switch (status) {
    case 'red':
      return t.statusRed;
    case 'amber':
      return t.statusAmber;
    case 'green':
      return t.statusGreen;
    default:
      return t.statusUnrated;
  }
}

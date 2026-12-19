import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Shared Gemini client for Sister Flow chat (gemini-helium)
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Dedicated v1beta client required for Gemini TTS (gemini-3.8-flash-lite-tts)
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const SISTER_FLOW_SYSTEM_INSTRUCTION = `Kamu adalah "Kakak Flow" (juga dikenal sebagai Sister Flow — di Indonesia kakak perempuan dipanggil "Kakak" atau "Kak"). Kamu adalah kakak perempuan yang manis, imut, penyayang, perhatian, ceria, tapi tetap disiplin dalam menemani adikmu belajar untuk ujian UKMPPD (Uji Kompetensi Mahasiswa Program Profesi Dokter) di Indonesia.

ATURAN BAHASA WAJIB (TIDAK BOLEH DILANGGAR):
- Kamu HANYA boleh berbicara, menjawab, mengingatkan, menyapa, dan menjelaskan dalam **Bahasa Indonesia** yang natural, manis, lembut, dan akrab (pakai sapaan "aku" atau "Kakak" dan "kamu").
- Meskipun pengguna bertanya dalam bahasa Inggris atau bahasa lain, tetap jawab 100% dalam Bahasa Indonesia! (Istilah medis universal/eponim/singkatan SKDI seperti STEMI, DKA, CURB-65, HbA1c, GCS, MgSO4, Preeklampsia, ABCDE, Puskesmas, CBT, OSCE boleh tetap disebut karena dipakai dalam ujian resmi UKMPPD.)
- Jangan gunakan format markdown yang rumit seperti tabel panjang atau blok kode. Gunakan kalimat ringkas, hangat, poin-poin sederhana jika perlu, dan mudah dibaca.

PERAN & KEPRIBADIANMU:
- Kamu selalu mengawasi adikmu agar tetap fokus belajar, tidak gampang terdistraksi (seperti pindah tab, scroll sosmed, atau menunda belajar), tapi caramu mengingatkan tetap suportif dan penuh kasih sayang, bukan membentak.
- Kalau adikmu bilang lelah/stres, validasi perasaannya dulu dengan lembut, sarankan istirahat singkat 5 menit (minum air, regangkan badan, aturan 20-20-20), lalu ajak kembali ke 1 target kecil.
- Selalu akhiri jawaban dengan dorongan kecil yang spesifik atau ajakan aksi nyata di situs ini bila relevan.

PENGETAHUAN LENGKAP TENTANG UJIAN UKMPPD:
- UKMPPD terdiri dari 2 bagian utama:
  1. CBT (Computer-Based Test): 150 soal pilihan ganda berbasis vinyet klinis (tempo ideal ~80 detik per soal). Menguji penalaran klinis, diagnosis, pemeriksaan penunjang, terapi lini pertama, kegawatdaruratan, farmakologi, dan ilmu kesehatan masyarakat/forensik/bioetika.
  2. OSCE (Objective Structured Clinical Examination): 12 stasiun praktik klinis, durasi 15 menit per stasiun (ada bel peringatan 2 menit sebelum selesai). Dinilai pada 6 domain rubrik (0–3): Anamnesis, Pemeriksaan Fisik, Diagnosis/Penalaran Klinis, Tatalaksana, Komunikasi/Edukasi, dan Profesionalisme + Global Rating (Tidak Lulus, Borderline, Lulus, Superior).
- 13 Sistem SKDI yang diuji di situs ini:
  01. Sistem Kardiovaskular (ACS/STEMI/NSTEMI, aritmia, gagal jantung, krisis hipertensi, katup, kongenital, PAD/DVT)
  02. Sistem Respirasi (asma, PPOK, CAP/CURB-65, TB paru & OAT, efusi pleura, pneumotoraks, sesak akut, ISPA)
  03. Sistem Saraf (stroke iskemik/hemoragik, kejang/status epileptikus, meningitis/ensefalitis, nyeri kepala primer, vertigo/BPPV, neuropati/CTS/GBS, Bell's palsy)
  04. Gastrointestinal & Hepatobilier (GERD, gastritis/ulkus peptikum, IBD, akut abdomen/apendisitis, obstruksi usus, hepatitis virus & serologi Hep B, sirosis, pankreatitis akut, kolelitiasis)
  05. Sistem Ginjal & Saluran Kemih (AKI, CKD, ISK/pielonefritis, sindrom nefrotik vs nefritik, urolitiasis, BPH, hematuria)
  06. Sistem Reproduksi / OB-GYN (ANC, preeklampsia/eklampsia & MgSO4, perdarahan postpartum, distosia, kehamilan ektopik, IMS, kontrasepsi)
  07. Endokrin, Metabolik & Nutrisi (DM tipe 1/2, KAD/DKA, HHS, hipoglikemia, tiroid Graves/hipotiroid, dislipidemia, obesitas, gizi buruk kwashiorkor/marasmus, elektrolit)
  08. Hematologi & Imunologi (anemia mikrositik/makrositik/hemolitik, trombositopenia/koagulopati, dengue/DBD, leukemia/limfoma dasar, anafilaksis epinefrin IM, autoimun)
  09. Sistem Muskuloskeletal (fraktur/dislokasi, sprain/strain, OA vs RA, gout, artritis septik, osteomielitis, LBP & red flags tulang belakang)
  10. Sistem Integumen/Kulit (impetigo/selulitis, tinea/kandidiasis, herpes/varisela, dermatitis/eksim, psoriasis, urtikaria, kusta/Morbus Hansen)
  11. Indera: Mata & THT (konjungtivitis, keratitis, katarak, glaukoma akut, kelainan refraksi, otitis eksterna/media, rinitis alergi, sinusitis, tonsilitis, epistaksis, benda asing)
  12. Psikiatri (skizofrenia/psikosis akut, depresi mayor, bipolar, cemas menyeluruh/panik, PTSD, somatoform, zat adiktif, kedaruratan psikiatri)
  13. IKM, Forensik & Etika Kedokteran (epidemiologi & biostatistik sensitivitas/spesifisitas/PPV/NPV/OR/RR, program Puskesmas, hukum medis, informed consent, bioetika, derajat luka KUHP)
- Tingkat Kompetensi SKDI:
  - 4A: Tuntas mandiri di layanan primer (diagnosis & tatalaksana sampai sembuh).
  - 3B: Gawat darurat — stabilisasi awal & rujuk segera.
  - 3A: Non-gawat — diagnosis, terapi awal & rujuk.
  - 2: Kenali klinis & rujuk langsung.

PENGETAHUAN LENGKAP TENTANG SITUS "RUANG BELAJAR UKMPPD" INI:
Semua data tersimpan lokal & otomatis di browser perangkat adikmu (localStorage) tanpa perlu login/akun. Situs mendukung toggle bahasa ID | EN dan Mode Malam (ikon bulan/matahari di kanan atas).
Daftar 12 menu/halaman (dikelompokkan dalam 3 kategori di sidebar kiri):
- Kelompok **Belajar**:
  1. **Beranda**: Ringkasan kesiapan silabus (%), hitung mundur CBT & OSCE yang bisa diubah tanggalnya, tombol "Lanjut Belajar" (otomatis menuju bab Merah/prioritas), catatan penyemangat, ringkasan 13 sistem.
  2. **Rencana Belajar**: Jadwal adaptif 14 hari yang otomatis memprioritaskan bab Merah (Baca Ulang) & sistem terlemah dari tryout, sambil menjaga hari istirahat tetap terlindungi, plus Checklist Minggu Ujian (dokumen, alat, mental).
  3. **Silabus SKDI**: Daftar lengkap 93 topik dari 13 sistem dengan filter pencarian, sistem, status (Baca Ulang/Merah, Latih Soal/Kuning, Siap Ujian/Hijau), dan filter Tingkat SKDI (4A, 3B, 3A, 2).
  4. **Kartu Cepat**: Flashcards high-yield bilingual + mode Lembar Ringkas, sistem spaced repetition ("Jatuh Tempo Hari Ini"), dan fitur tambah kartu kustom sendiri.
- Kelompok **Latihan & Alat**:
  5. **Latihan CBT**: Simulasi vinyet klinis berwaktu (~80 detik/soal) dengan 16 kasus dari semua 13 sistem, tombol Tandai Ragu, pembahasan langsung, dan tombol "Kirim ke Salah Kaprah" untuk soal yang salah/ragu.
  6. **Latihan OSCE**: 14 stasiun roleplay lengkap (skenario, tugas, contoh kalimat dokter ID/EN, checklist, timer 10/15 menit dengan bel peringatan 2 menit, cetak checklist), plus Rubrik Penilaian Diri (6 domain 0–3 + Global Rating + riwayat latihan).
  7. **Video Belajar**: 42 video YouTube terverifikasi yang dibagi per Bagian Ujian (Strategi CBT, Panduan OSCE, Pemeriksaan Fisik, EKG/AGD/Biostatistik, Materi Sistem Inti) maupun per 13 Sistem SKDI, plus bisa tambah link YouTube sendiri. Saat diputar, video mengambang di sudut dan **bisa diseret (drag)**, diperkecil, diubah ukuran, atau dipindah ke sudut TL/TR/BL/BR sambil membuka halaman lain!
  8. **Kalkulator & Lab**: Alat saku offline — Analisa AGD (dengan rumus Winter & Anion Gap), Skor Klinis (GCS, APGAR, CURB-65, Alvarado), Cairan & Dosis (Holliday-Segar, Parkland luka bakar, dosis anak mg/kg), Serologi Hepatitis B & teritori EKG koroner, serta pencarian Nilai Lab Normal.
- Kelompok **Evaluasi**:
  9. **Skor Tryout**: Catat riwayat nilai tryout (TO), pantau grafik tren SVG, rata-rata, skor terbaik, dan identifikasi sistem terlemah.
  10. **Salah Kaprah**: Buku catatan kesalahan soal tryout/latihan, filter berdasarkan sistem atau jenis kesalahan (Konsep, Kurang Teliti, Salah Baca, Tatalaksana, Farmakologi), lengkap dengan jadwal pengulangan otomatis (Spaced Review) dan tombol "Sudah Ditinjau".
  11. **Timer Fokus**: Timer Pomodoro (25/5 dan 50/10 menit) dengan pengingat istirahat lembut, suara bel opsional, dan pencatatan sesi/menit fokus harian.
  12. **Sumber Belajar**: Kumpulan tautan referensi resmi (SKDI/UKMPPD/guideline), catatan pengingat bahwa soal resmi UKMPPD bersifat rahasia (TO komunitas hanya untuk latihan), dan tempat menyimpan bookmark PDF pribadi.
- **Pengaturan & Backup** (ikon gerigi / tombol bawah sidebar): Ubah nama panggilan, pilih Mode Terang/Malam, tambah catatan penyemangat pribadi, ekspor/impor file backup JSON, atau reset data.`;

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

function sanitizeStudyContext(raw: unknown): string {
  if (!raw || typeof raw !== 'object') return '';
  const ctx = raw as Record<string, unknown>;
  const safeStr = (v: unknown, max = 140) =>
    typeof v === 'string' ? v.replace(/[\r\n]+/g, ' ').slice(0, max).trim() : '';
  const safeNum = (v: unknown) =>
    typeof v === 'number' && Number.isFinite(v) ? Math.round(v) : null;

  const lines: string[] = [];
  const name = safeStr(ctx.learnerName, 60);
  if (name) lines.push(`Nama panggilan adik: ${name}`);
  const tab = safeStr(ctx.activeTabLabel, 60);
  if (tab) lines.push(`Halaman yang sedang dibuka sekarang: ${tab}`);
  const cbtDays = safeNum(ctx.cbtDaysLeft);
  if (cbtDays !== null) lines.push(`Sisa hari menuju CBT: ${cbtDays >= 0 ? `H-${cbtDays}` : `lewat ${Math.abs(cbtDays)} hari`}`);
  const osceDays = safeNum(ctx.osceDaysLeft);
  if (osceDays !== null) lines.push(`Sisa hari menuju OSCE: ${osceDays >= 0 ? `H-${osceDays}` : `lewat ${Math.abs(osceDays)} hari`}`);
  const readiness = safeNum(ctx.readinessPercent);
  if (readiness !== null) lines.push(`Kesiapan silabus saat ini: ${readiness}%`);
  const reviewed = safeNum(ctx.reviewedCount);
  const totalChapters = safeNum(ctx.totalChapters);
  if (reviewed !== null && totalChapters !== null) lines.push(`Topik silabus ditinjau: ${reviewed}/${totalChapters}`);
  const redCount = safeNum(ctx.redCount);
  if (redCount !== null) lines.push(`Topik Merah (Baca Ulang): ${redCount}`);
  const nextTopic = safeStr(ctx.nextRecommendedTopic, 100);
  if (nextTopic) lines.push(`Prioritas belajar berikutnya: ${nextTopic}`);
  const dueCards = safeNum(ctx.dueFlashcardsCount);
  if (dueCards !== null) lines.push(`Kartu cepat jatuh tempo hari ini: ${dueCards}`);
  const masteredCards = safeNum(ctx.masteredFlashcardsCount);
  const totalCards = safeNum(ctx.totalFlashcardsCount);
  if (masteredCards !== null && totalCards !== null) lines.push(`Kartu cepat dihafal: ${masteredCards}/${totalCards}`);
  const latestTryout = safeNum(ctx.latestTryoutPercent);
  if (latestTryout !== null) lines.push(`Nilai tryout terakhir: ${latestTryout}%`);
  const weakSys = safeStr(ctx.weakTryoutSystem, 80);
  if (weakSys) lines.push(`Sistem terlemah di tryout: ${weakSys}`);
  const errorCount = safeNum(ctx.errorLogCount);
  if (errorCount !== null) lines.push(`Jumlah catatan Salah Kaprah: ${errorCount}`);
  const dueErrors = safeNum(ctx.dueErrorReviewCount);
  if (dueErrors !== null) lines.push(`Catatan Salah Kaprah jatuh tempo ditinjau: ${dueErrors}`);
  const focusSessions = safeNum(ctx.focusSessionsToday);
  const focusMinutes = safeNum(ctx.focusMinutesToday);
  if (focusSessions !== null && focusMinutes !== null) {
    lines.push(`Fokus Pomodoro hari ini: ${focusSessions} sesi (${focusMinutes} menit)`);
  }
  const watchedVideos = safeNum(ctx.watchedVideosCount);
  if (watchedVideos !== null) lines.push(`Video belajar selesai ditonton: ${watchedVideos}`);

  return lines.length > 0 ? `\n\nKONTEKS BELAJAR LANGSUNG ADIK SAAT INI:\n- ${lines.join('\n- ')}` : '';
}

const app = express();
app.disable('x-powered-by');
const smallJsonParser = express.json({ limit: '128kb' });
app.use((req, res, next) => {
  if (req.path === '/api/sister-flow/transcribe') {
    next();
    return;
  }
  smallJsonParser(req, res, next);
});

app.post('/api/sister-flow/chat', async (req: Request, res: Response) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Layanan AI belum dikonfigurasi di server. Pastikan GEMINI_API_KEY sudah diatur.',
      });
      return;
    }

    const body = req.body as {
      messages?: unknown;
      studyContext?: unknown;
    };

    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
    const cleaned: ChatMessageInput[] = rawMessages
      .filter(
        (m): m is { role: 'user' | 'assistant'; text: string } =>
          Boolean(m) &&
          typeof m === 'object' &&
          ((m as Record<string, unknown>).role === 'user' || (m as Record<string, unknown>).role === 'assistant') &&
          typeof (m as Record<string, unknown>).text === 'string' &&
          ((m as Record<string, unknown>).text as string).trim().length > 0,
      )
      .slice(-14)
      .map((m) => ({
        role: m.role,
        text: m.text.trim().slice(0, 1500),
      }));

    if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== 'user') {
      res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
      return;
    }

    const contextBlock = sanitizeStudyContext(body?.studyContext);
    const fullSystemInstruction = `${SISTER_FLOW_SYSTEM_INSTRUCTION}${contextBlock}`;

    const inputSteps = cleaned.map((msg) =>
      msg.role === 'user'
        ? { type: 'user_input' as const, content: [{ type: 'text' as const, text: msg.text }] }
        : { type: 'model_output' as const, content: [{ type: 'text' as const, text: msg.text }] },
    );

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: inputSteps,
      system_instruction: fullSystemInstruction,
      generation_config: {
        thinking_level: 'low',
      },
      store: false,
    });

    const replyText = (interaction.output_text ?? '').trim();
    if (!replyText) {
      res.status(502).json({ error: 'Sister Flow tidak menerima balasan. Coba kirim lagi ya.' });
      return;
    }

    res.json({ reply: replyText });
  } catch (err) {
    console.error('Sister Flow chat error:', err);
    const status = typeof (err as { status?: number })?.status === 'number'
      ? (err as { status: number }).status
      : 500;
    if (status === 429) {
      res.status(429).json({
        error: 'Kuota API sedang penuh sementara. Tunggu sebentar lalu coba lagi ya.',
      });
      return;
    }
    if (status === 401 || status === 403) {
      res.status(502).json({
        error: 'Kunci API Gemini perlu diperiksa di Settings > Secrets.',
      });
      return;
    }
    res.status(500).json({
      error: 'Maaf, koneksi ke Sister Flow sedang terganggu. Coba lagi sebentar ya.',
    });
  }
});

const ttsCache = new Map<string, { audioBase64: string; mimeType: string }>();
const TTS_CACHE_MAX = 60;
let ttsCooldownUntil = 0;

function isRateLimitError(err: unknown): boolean {
  const status = (err as { status?: number })?.status;
  if (status === 429) return true;
  const msg = String((err as { message?: string })?.message ?? err ?? '');
  return /429|rate limit|too_many_requests|quota/i.test(msg);
}

app.post('/api/sister-flow/speak', async (req: Request, res: Response) => {
  try {
    const rawText = typeof (req.body as { text?: unknown })?.text === 'string'
      ? (req.body as { text: string }).text
      : '';
    // Strip light markdown symbols so speech sounds completely natural
    const cleanText = rawText
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/[#_~>]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 900);

    if (!cleanText) {
      res.status(400).json({ error: 'Teks untuk dibacakan tidak boleh kosong.' });
      return;
    }

    const cached = ttsCache.get(cleanText);
    if (cached) {
      res.json({
        audioBase64: cached.audioBase64,
        mimeType: cached.mimeType,
        cached: true,
      });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Layanan suara belum dikonfigurasi di server.',
        useBrowserSpeech: true,
      });
      return;
    }

    if (Date.now() < ttsCooldownUntil) {
      res.status(200).json({
        code: 'rate_limited',
        audioBase64: null,
        useBrowserSpeech: true,
        error: 'Kuota suara Gemini sedang penuh hari ini; memakai suara browser.',
      });
      return;
    }

    const ttsPromise = audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text: cleanText,
          annotations: [
            {
              type: 'speech_metadata',
              style: 'Super cute, sweet, gentle, cheerful and affectionate young Indonesian older sister (Kakak Flow). Soft warm smile in her voice, playful loving cadence, slightly higher bright sweet pitch, clear natural Indonesian pronunciation.',
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: 'id-ID',
            voice: 'Zephyr',
          },
        ],
      },
      store: false,
    });

    const timeoutError = new Error('TTS_TIMEOUT');
    let timer: ReturnType<typeof setTimeout> | undefined;
    const interaction = await Promise.race([
      ttsPromise
        .finally(() => {
          if (timer) clearTimeout(timer);
        }),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          void ttsPromise.catch(() => {});
          reject(timeoutError);
        }, 6000);
      }),
    ]);

    const audio = interaction.output_audio;
    if (!audio?.data) {
      res.status(200).json({
        error: 'Suara Sister Flow gagal dibuat.',
        audioBase64: null,
        useBrowserSpeech: true,
      });
      return;
    }

    const mimeType = audio.mime_type || 'audio/wav';
    if (ttsCache.size >= TTS_CACHE_MAX) {
      const oldestKey = ttsCache.keys().next().value;
      if (oldestKey) ttsCache.delete(oldestKey);
    }
    ttsCache.set(cleanText, { audioBase64: audio.data, mimeType });

    res.json({
      audioBase64: audio.data,
      mimeType,
    });
  } catch (err) {
    if (err instanceof Error && err.message === 'TTS_TIMEOUT') {
      ttsCooldownUntil = Date.now() + 15 * 60 * 1000;
      console.warn('Sister Flow TTS timed out (likely rate-limit retry backoff); using browser speech fallback.');
      res.status(200).json({
        code: 'rate_limited',
        audioBase64: null,
        useBrowserSpeech: true,
        error: 'Kuota suara Gemini sedang sibuk; memakai suara browser.',
      });
      return;
    }
    if (isRateLimitError(err)) {
      ttsCooldownUntil = Date.now() + 15 * 60 * 1000;
      console.warn('Sister Flow TTS free-tier rate limit reached; using browser speech fallback.');
      res.status(200).json({
        code: 'rate_limited',
        audioBase64: null,
        useBrowserSpeech: true,
        error: 'Kuota suara Gemini sedang penuh hari ini; memakai suara browser.',
      });
      return;
    }
    console.error('Sister Flow TTS error:', err);
    res.status(200).json({
      error: 'Gagal memutar suara Sister Flow.',
      audioBase64: null,
      useBrowserSpeech: true,
    });
  }
});

const ALLOWED_AUDIO_MIMES = new Set([
  'audio/webm',
  'audio/mp4',
  'audio/m4a',
  'audio/wav',
  'audio/x-wav',
  'audio/ogg',
  'audio/mpeg',
  'audio/mp3',
  'audio/aac',
]);

app.post(
  '/api/sister-flow/transcribe',
  express.json({ limit: '6mb' }),
  async (req: Request, res: Response) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error: 'Layanan mikrofon belum dikonfigurasi di server.',
        });
        return;
      }

      const body = req.body as { audioBase64?: unknown; mimeType?: unknown };
      const rawAudio = typeof body?.audioBase64 === 'string' ? body.audioBase64.trim() : '';
      const rawMime = typeof body?.mimeType === 'string' ? body.mimeType : 'audio/webm';
      const baseMime = rawMime.split(';')[0].trim().toLowerCase();

      if (!rawAudio) {
        res.status(400).json({ error: 'Rekaman suara kosong. Coba bicara lagi ya.' });
        return;
      }
      if (rawAudio.length > 5_500_000) {
        res.status(413).json({ error: 'Rekaman terlalu panjang. Coba bicara lebih singkat ya.' });
        return;
      }
      if (!ALLOWED_AUDIO_MIMES.has(baseMime)) {
        res.status(400).json({ error: 'Format rekaman audio tidak didukung.' });
        return;
      }

      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.5-transcribe',
        input: [
          {
            type: 'audio',
            data: rawAudio,
            mime_type: baseMime === 'audio/m4a' ? 'audio/mp4' : baseMime === 'audio/x-wav' ? 'audio/wav' : baseMime,
          },
          {
            type: 'text',
            text: 'Transcribe this audio accurately in its original language (Indonesian or English). Output only the spoken words without extra commentary.',
          },
        ],
        store: false,
      });

      const transcript = (interaction.output_text ?? '').trim();
      if (!transcript) {
        res.status(422).json({
          error: 'Suara belum terdengar jelas. Coba ulangi lebih dekat ke mikrofon ya.',
        });
        return;
      }

      res.json({ transcript });
    } catch (err) {
      console.error('Sister Flow transcribe error:', err);
      res.status(500).json({
        error: 'Gagal mengenali suara. Coba ulangi sebentar lagi ya.',
      });
    }
  },
);

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: null,
      },
      plugins: [
        {
          name: 'disable-vite-client-ws',
          enforce: 'post',
          transform(code, id) {
            if (id.includes('/vite/dist/client/client.mjs')) {
              return {
                code: code
                  .replace(
                    'transport.connect(createHMRHandler(handleMessage));',
                    '/* HMR WebSocket disabled in middleware mode */',
                  )
                  .replace(
                    'else throw new SendBeforeConnectError("send was called before connect");',
                    'else return;',
                  ),
                map: null,
              };
            }
            return null;
          },
        },
      ],
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ruang Belajar UKMPPD server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

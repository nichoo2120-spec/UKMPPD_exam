import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Loader2,
  Mic,
  RotateCcw,
  Send,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import type { StudyState, TabId } from '../types/study';
import { SisterFlowAvatar } from './SisterFlowAvatar';
import {
  SISTER_FLOW_QUICK_PROMPTS,
  filterSisterFlowHistory,
  buildSisterFlowContext,
  parseSimpleBold,
} from '../utils/sisterFlowLogic';

interface SisterFlowWidgetProps {
  studyState: StudyState;
  activeTab: TabId;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  isReminder?: boolean;
}

const CHAT_STORAGE_KEY = 'sister_flow_state_v1';

interface PersistedFlowState {
  messages: ChatMessage[];
}

function loadPersistedFlow(): PersistedFlowState {
  try {
    const raw = window.localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return { messages: [] };
    const parsed = JSON.parse(raw) as Partial<PersistedFlowState>;
    const validMessages = Array.isArray(parsed.messages)
      ? parsed.messages.filter(
          (m): m is ChatMessage =>
            Boolean(m) &&
            typeof m.id === 'string' &&
            (m.role === 'user' || m.role === 'assistant') &&
            typeof m.text === 'string',
        )
      : [];
    return { messages: filterSisterFlowHistory(validMessages) };
  } catch {
    return { messages: [] };
  }
}

export function SisterFlowWidget({ studyState, activeTab }: SisterFlowWidgetProps) {
  const [persisted, setPersisted] = useState<PersistedFlowState>(() => loadPersistedFlow());
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [sending, setSending] = useState(false);
  const [chatError, setChatError] = useState('');
  const [speechError, setSpeechError] = useState('');
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [loadingVoiceId, setLoadingVoiceId] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [micError, setMicError] = useState('');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCacheRef = useRef<Map<string, string>>(new Map());
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordTimeoutRef = useRef<number | null>(null);
  const listEndRef = useRef<HTMLDivElement>(null);

  const ctx = buildSisterFlowContext(studyState, activeTab);
  const ctxRef = useRef(ctx);
  ctxRef.current = ctx;

  useEffect(() => {
    try {
      window.localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors
    }
  }, [persisted]);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, persisted.messages.length]);

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingMsgId(null);
  }, []);

  // Preload browser speech voices so Indonesian female voice is ready immediately on visit
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.getVoices();
    const onVoicesChanged = () => {
      window.speechSynthesis.getVoices();
    };
    window.speechSynthesis.addEventListener?.('voiceschanged', onVoicesChanged);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', onVoicesChanged);
    };
  }, []);

  const speakWithBrowserFallback = useCallback(
    (
      msgId: string,
      text: string,
      opts?: { onBlocked?: () => void; onStarted?: () => void },
    ): boolean => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        opts?.onBlocked?.();
        return false;
      }
      const clean = text
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1')
        .replace(/`([^`]+)`/g, '$1')
        .replace(/[#_~>]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (!clean) return false;

      try {
        window.speechSynthesis.cancel();
        window.speechSynthesis.resume();
        const utterance = new SpeechSynthesisUtterance(clean);
        utterance.lang = 'id-ID';
        utterance.rate = 0.96;
        utterance.pitch = 1.22;
        const voices = window.speechSynthesis.getVoices();
        const idVoice =
          voices.find((v) => v.lang.toLowerCase().startsWith('id') && /female|gadis|damayanti|google/i.test(v.name)) ||
          voices.find((v) => v.lang.toLowerCase().startsWith('id'));
        if (idVoice) {
          utterance.voice = idVoice;
        }
        setSpeakingMsgId(msgId);
        utterance.onstart = () => {
          setSpeakingMsgId(msgId);
          opts?.onStarted?.();
        };
        utterance.onend = () => {
          setSpeakingMsgId((prev) => (prev === msgId ? null : prev));
        };
        utterance.onerror = (event) => {
          setSpeakingMsgId((prev) => (prev === msgId ? null : prev));
          const errCode = (event as SpeechSynthesisErrorEvent)?.error;
          if (errCode === 'not-allowed' || errCode === 'audio-busy' || errCode === 'synthesis-failed') {
            opts?.onBlocked?.();
          }
        };
        window.speechSynthesis.speak(utterance);
        return true;
      } catch {
        setSpeakingMsgId(null);
        opts?.onBlocked?.();
        return false;
      }
    },
    [],
  );

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [stopAudio]);

  const speakMessage = useCallback(
    async (msgId: string, text: string) => {
      if (speakingMsgId === msgId) {
        stopAudio();
        return;
      }

      stopAudio();
      setSpeechError('');

      const cacheKey = text.trim();
      const cached = audioCacheRef.current.get(cacheKey) || audioCacheRef.current.get(msgId);
      const playDataUrl = async (url: string) => {
        const audio = new Audio(url);
        audioRef.current = audio;
        setSpeakingMsgId(msgId);
        audio.onended = () => {
          setSpeakingMsgId(null);
          audioRef.current = null;
        };
        audio.onerror = () => {
          setSpeakingMsgId(null);
          audioRef.current = null;
          setSpeechError('Audio tidak bisa diputar di perangkat ini.');
        };
        await audio.play();
      };

      if (cached) {
        try {
          await playDataUrl(cached);
        } catch {
          setSpeakingMsgId(null);
          speakWithBrowserFallback(msgId, text);
        }
        return;
      }

      setLoadingVoiceId(msgId);
      try {
        const res = await fetch('/api/sister-flow/speak', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text }),
        });
        const data = (await res.json()) as {
          audioBase64?: string;
          mimeType?: string;
          useBrowserSpeech?: boolean;
          error?: string;
        };
        if (!res.ok || !data.audioBase64) {
          if (res.status === 429 || data.useBrowserSpeech) {
            const ok = speakWithBrowserFallback(msgId, text);
            if (ok) return;
          }
          setSpeechError(data.error || 'Suara Sister Flow belum berhasil dibuat.');
          return;
        }
        const mime = data.mimeType || 'audio/wav';
        const dataUrl = `data:${mime};base64,${data.audioBase64}`;
        audioCacheRef.current.set(cacheKey, dataUrl);
        audioCacheRef.current.set(msgId, dataUrl);
        await playDataUrl(dataUrl);
      } catch {
        const ok = speakWithBrowserFallback(msgId, text);
        if (!ok) {
          setSpeechError('Tidak dapat terhubung ke layanan suara Sister Flow.');
        }
      } finally {
        setLoadingVoiceId(null);
      }
    },
    [speakingMsgId, stopAudio, speakWithBrowserFallback],
  );

  const sendMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || sending) return;

      setChatError('');
      setSpeechError('');
      setMicError('');
      setInputText('');

      const userMsg: ChatMessage = {
        id: `sf-user-${Date.now()}`,
        role: 'user',
        text,
        timestamp: new Date().toISOString(),
      };

      const nextHistory = [...persisted.messages, userMsg];
      setPersisted((prev) => ({
        ...prev,
        messages: nextHistory.slice(-40),
      }));
      setSending(true);

      try {
        const res = await fetch('/api/sister-flow/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: nextHistory.slice(-14).map((m) => ({
              role: m.role,
              text: m.text,
            })),
            studyContext: ctxRef.current,
          }),
        });
        const data = (await res.json()) as { reply?: string; error?: string };
        if (!res.ok || !data.reply) {
          setChatError(data.error || 'Maaf, Sister Flow belum bisa membalas sekarang. Coba lagi ya.');
          return;
        }

        const replyMsg: ChatMessage = {
          id: `sf-bot-${Date.now()}`,
          role: 'assistant',
          text: data.reply,
          timestamp: new Date().toISOString(),
        };
        setPersisted((prev) => ({
          ...prev,
          messages: [...prev.messages.slice(-40), replyMsg],
        }));
      } catch {
        setChatError('Koneksi ke server Sister Flow terputus. Periksa jaringan lalu coba lagi.');
      } finally {
        setSending(false);
      }
    },
    [persisted.messages, sending],
  );

  const releaseMicResources = useCallback(() => {
    if (recordTimeoutRef.current !== null) {
      window.clearTimeout(recordTimeoutRef.current);
      recordTimeoutRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    mediaRecorderRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      releaseMicResources();
    };
  }, [releaseMicResources]);

  const blobToBase64 = (blob: Blob): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const res = typeof reader.result === 'string' ? reader.result : '';
        const commaIdx = res.indexOf(',');
        resolve(commaIdx >= 0 ? res.slice(commaIdx + 1) : res);
      };
      reader.onerror = () => reject(new Error('read_failed'));
      reader.readAsDataURL(blob);
    });

  const transcribeAndAsk = useCallback(
    async (blob: Blob, mimeType: string) => {
      if (blob.size < 400) {
        setMicError('Rekaman terlalu singkat. Coba tekan mikrofon dan bicara lebih lama ya.');
        return;
      }
      setIsTranscribing(true);
      setMicError('');
      try {
        const audioBase64 = await blobToBase64(blob);
        const res = await fetch('/api/sister-flow/transcribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            audioBase64,
            mimeType: mimeType || 'audio/webm',
          }),
        });
        const data = (await res.json()) as { transcript?: string; error?: string };
        if (!res.ok || !data.transcript) {
          setMicError(data.error || 'Suara belum terdengar jelas. Coba ulangi lagi ya.');
          return;
        }
        await sendMessage(data.transcript);
      } catch {
        setMicError('Gagal mengirim suara ke Sister Flow. Periksa koneksi lalu coba lagi.');
      } finally {
        setIsTranscribing(false);
      }
    },
    [sendMessage],
  );

  const toggleMicrophone = async () => {
    if (isTranscribing || sending) return;

    if (isRecording && mediaRecorderRef.current) {
      if (mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
      setIsRecording(false);
      return;
    }

    setMicError('');
    setChatError('');
    setSpeechError('');
    stopAudio();

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setMicError('Browser ini belum mendukung rekaman mikrofon.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const candidateTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
      const chosenType = candidateTypes.find((t) => MediaRecorder.isTypeSupported(t)) || '';
      const recorder = chosenType
        ? new MediaRecorder(stream, { mimeType: chosenType })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;
      audioChunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const mimeType = recorder.mimeType || chosenType || 'audio/webm';
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        audioChunksRef.current = [];
        releaseMicResources();
        setIsRecording(false);
        void transcribeAndAsk(blob, mimeType);
      };

      recorder.start();
      setIsRecording(true);
      recordTimeoutRef.current = window.setTimeout(() => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
          mediaRecorderRef.current.stop();
        }
      }, 25_000);
    } catch {
      releaseMicResources();
      setIsRecording(false);
      setMicError('Izin mikrofon belum aktif. Izinkan akses mikrofon di browser atau ketik pertanyaanmu.');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(inputText);
  };

  const handleResetChat = () => {
    stopAudio();
    audioCacheRef.current.clear();
    setChatError('');
    setSpeechError('');
    setPersisted((prev) => ({
      ...prev,
      messages: [],
    }));
  };

  const openPanel = () => setIsOpen(true);

  const avatarMood: 'idle' | 'speaking' | 'thinking' = speakingMsgId
    ? 'speaking'
    : isRecording || isTranscribing || sending || loadingVoiceId
      ? 'thinking'
      : 'idle';

  return (
    <div className="print:hidden">
      {/* Companion Chat Drawer */}
      {isOpen && (
        <section
          data-testid="sister-flow-panel"
          role="dialog"
          aria-modal="false"
          aria-label="Sister Flow - Asisten Belajar UKMPPD"
          className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 w-[min(400px,calc(100vw-2rem))] h-[min(600px,calc(100vh-5.5rem))] rounded-2xl border border-border-strong bg-surface shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-border-hairline flex items-center justify-between gap-2 bg-surface">
            <div className="flex items-center gap-2.5 min-w-0">
              <SisterFlowAvatar mood={avatarMood} size="md" />
              <div className="min-w-0">
                <h2 translate="no" className="notranslate text-sm font-semibold text-ink truncate">Sister Flow</h2>
                <p className="text-[11px] text-ink-muted truncate">
                  {speakingMsgId
                    ? 'Sedang berbicara · Bahasa Indonesia'
                    : sending
                      ? 'Sedang berpikir...'
                      : 'Asisten belajar · Bahasa Indonesia'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleResetChat}
                aria-label="Ulangi percakapan dari awal"
                title="Ulangi chat"
                className="p-2 rounded-lg text-ink-muted hover:text-ink hover:bg-canvas transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup Sister Flow"
                className="p-2 rounded-lg text-ink-muted hover:text-ink hover:bg-canvas transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-canvas/40">
            {persisted.messages.length === 0 && !sending && !isRecording && !isTranscribing && (
              <p className="text-xs sm:text-sm text-ink-muted text-center px-4 py-8">
                Ketik atau ucapkan pertanyaan untuk mulai.
              </p>
            )}
            {persisted.messages.map((msg) => {
              const isUser = msg.role === 'user';
              const isSpeaking = speakingMsgId === msg.id;
              const isLoadingAudio = loadingVoiceId === msg.id;

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div className={`flex items-end gap-1.5 ${isUser ? 'flex-row-reverse max-w-[88%]' : 'max-w-[92%]'}`}>
                    {!isUser && (
                      <SisterFlowAvatar
                        mood={isSpeaking ? 'speaking' : isLoadingAudio ? 'thinking' : 'idle'}
                        size="xs"
                        className="mb-0.5"
                      />
                    )}
                    {isUser ? (
                      <div className="rounded-2xl rounded-br-sm bg-teal-primary text-white px-3.5 py-2.5 text-xs sm:text-[13px]">
                        <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                      </div>
                    ) : (
                      <div
                        data-testid="sister-flow-text-bubble"
                        className="rounded-2xl rounded-bl-sm border px-3.5 py-2.5 text-xs sm:text-[13px] space-y-2 bg-surface border-border-hairline text-ink"
                      >
                        <div className="leading-relaxed space-y-1">
                          {msg.text.split('\n').map((line, lineIdx) => {
                            if (!line.trim()) {
                              return <div key={lineIdx} className="h-1" />;
                            }
                            const segments = parseSimpleBold(line);
                            return (
                              <p key={lineIdx} className="whitespace-pre-wrap">
                                {segments.map((seg, segIdx) =>
                                  seg.bold ? (
                                    <strong key={segIdx} className="font-semibold text-ink">
                                      {seg.text}
                                    </strong>
                                  ) : (
                                    <span key={segIdx}>{seg.text}</span>
                                  ),
                                )}
                              </p>
                            );
                          })}
                        </div>
                        <div className="flex items-center pt-1 border-t border-border-hairline/70">
                          <button
                            type="button"
                            data-testid="sister-flow-voice-btn"
                            onClick={() => void speakMessage(msg.id, msg.text)}
                            aria-label={isSpeaking ? 'Hentikan suara jawaban' : 'Putar suara jawaban'}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                              isSpeaking
                                ? 'bg-teal-primary text-white'
                                : 'text-teal-primary hover:bg-teal-soft'
                            }`}
                          >
                            {isLoadingAudio ? (
                              <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                            ) : isSpeaking ? (
                              <Square className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                            <span>
                              {isLoadingAudio
                                ? 'Menyiapkan...'
                                : isSpeaking
                                  ? 'Hentikan suara'
                                  : 'Putar suara'}
                            </span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isRecording && (
              <div className="flex items-start gap-1.5">
                <SisterFlowAvatar mood="thinking" size="xs" className="mb-0.5" />
                <div className="rounded-2xl rounded-bl-sm bg-status-red-soft border border-status-red/30 px-3.5 py-2.5 text-xs text-status-red inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-status-red animate-pulse" aria-hidden="true" />
                  <span>Mendengarkan... tekan stop untuk mengirim</span>
                </div>
              </div>
            )}

            {isTranscribing && (
              <div className="flex items-start gap-1.5">
                <SisterFlowAvatar mood="thinking" size="xs" className="mb-0.5" />
                <div className="rounded-2xl rounded-bl-sm bg-surface border border-border-hairline px-3.5 py-2.5 text-xs text-ink-muted inline-flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-primary" aria-hidden="true" />
                  <span>Mengenali suaramu...</span>
                </div>
              </div>
            )}

            {sending && (
              <div className="flex items-start gap-1.5">
                <SisterFlowAvatar mood="thinking" size="xs" className="mb-0.5" />
                <div className="rounded-2xl rounded-bl-sm bg-surface border border-border-hairline px-3.5 py-2.5 text-xs text-ink-muted inline-flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-primary" aria-hidden="true" />
                  <span>Menyiapkan jawaban...</span>
                </div>
              </div>
            )}

            {chatError && (
              <div className="rounded-lg border border-status-red/30 bg-status-red-soft px-3 py-2 text-xs text-status-red">
                {chatError}
              </div>
            )}

            {(speechError || micError) && (
              <div className="rounded-lg border border-status-red/30 bg-status-red-soft px-3 py-2 text-xs text-status-red">
                {micError || speechError}
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 border-t border-border-hairline bg-surface flex flex-wrap items-center gap-1.5">
            {SISTER_FLOW_QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={sending || isRecording || isTranscribing}
                onClick={() => void sendMessage(prompt)}
                className="rounded-lg border border-border-hairline bg-canvas hover:border-teal-primary hover:text-teal-primary px-2.5 py-1 text-[11px] font-medium text-ink-secondary transition-colors cursor-pointer disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input + Microphone */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-border-hairline bg-surface flex items-center gap-2">
            <button
              type="button"
              data-testid="sister-flow-mic-button"
              onClick={() => void toggleMicrophone()}
              disabled={sending || isTranscribing}
              aria-label={isRecording ? 'Hentikan rekaman dan kirim ke Sister Flow' : 'Tanya Sister Flow dengan mikrofon'}
              title={isRecording ? 'Berhenti & kirim' : 'Bicara ke Sister Flow'}
              className={`inline-flex items-center justify-center rounded-lg p-2.5 transition-colors cursor-pointer shrink-0 disabled:opacity-50 disabled:cursor-not-allowed ${
                isRecording
                  ? 'bg-status-red text-white animate-pulse'
                  : 'bg-teal-soft text-teal-primary hover:bg-teal-primary hover:text-white border border-teal-primary/30'
              }`}
            >
              {isTranscribing ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : isRecording ? (
                <Square className="w-4 h-4 fill-current" aria-hidden="true" />
              ) : (
                <Mic className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={isRecording ? 'Sedang merekam suaramu...' : 'Tanya pakai mikrofon atau ketik...'}
              aria-label="Pesan untuk Sister Flow"
              disabled={sending || isRecording || isTranscribing}
              className="flex-1 min-w-0 rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-xs sm:text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-teal-primary"
            />
            <button
              type="submit"
              disabled={sending || isRecording || isTranscribing || !inputText.trim()}
              aria-label="Kirim pesan ke Sister Flow"
              className="inline-flex items-center justify-center rounded-lg bg-teal-primary hover:bg-teal-hover text-white p-2.5 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={openPanel}
          data-testid="sister-flow-launcher"
          aria-label="Buka Sister Flow, asisten belajar"
          className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 rounded-full border border-teal-primary/35 bg-surface hover:border-teal-primary text-ink pl-1.5 pr-4 py-1.5 text-xs sm:text-sm font-semibold shadow-lg transition-all cursor-pointer"
        >
          <SisterFlowAvatar mood={avatarMood} size="sm" />
          <span translate="no" className="notranslate">Sister Flow</span>
        </button>
      )}
    </div>
  );
}

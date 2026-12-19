import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Bell,
  BellOff,
  Loader2,
  Mic,
  RotateCcw,
  Send,
  Square,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { StudyState, TabId } from '../types/study';
import { SisterFlowAvatar } from './SisterFlowAvatar';
import {
  SISTER_FLOW_GREETING,
  SISTER_FLOW_QUICK_PROMPTS,
  SISTER_FLOW_REMINDER_MESSAGES,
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
  watchMode: boolean;
  voiceEnabled: boolean;
  intervalMinutes: 15 | 30 | 45;
  greetingDismissed: boolean;
}

function makeInitialMessages(): ChatMessage[] {
  return [
    {
      id: 'sf-greeting',
      role: 'assistant',
      text: SISTER_FLOW_GREETING,
      timestamp: new Date().toISOString(),
    },
  ];
}

function loadPersistedFlow(): PersistedFlowState {
  try {
    const raw = window.localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) {
      return {
        messages: makeInitialMessages(),
        watchMode: true,
        voiceEnabled: true,
        intervalMinutes: 30,
        greetingDismissed: false,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedFlowState>;
    const validMessages =
      Array.isArray(parsed.messages) && parsed.messages.length > 0
        ? parsed.messages.filter(
            (m): m is ChatMessage =>
              Boolean(m) &&
              typeof m.id === 'string' &&
              (m.role === 'user' || m.role === 'assistant') &&
              typeof m.text === 'string',
          )
        : makeInitialMessages();
    const interval =
      parsed.intervalMinutes === 15 || parsed.intervalMinutes === 30 || parsed.intervalMinutes === 45
        ? parsed.intervalMinutes
        : 30;
    return {
      messages: validMessages.length > 0 ? validMessages : makeInitialMessages(),
      watchMode: typeof parsed.watchMode === 'boolean' ? parsed.watchMode : true,
      voiceEnabled: typeof parsed.voiceEnabled === 'boolean' ? parsed.voiceEnabled : true,
      intervalMinutes: interval,
      greetingDismissed: Boolean(parsed.greetingDismissed),
    };
  } catch {
    return {
      messages: makeInitialMessages(),
      watchMode: true,
      voiceEnabled: true,
      intervalMinutes: 30,
      greetingDismissed: false,
    };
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
  const [reminderBanner, setReminderBanner] = useState<string | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showVisitCallout, setShowVisitCallout] = useState(true);
  const [pendingAutoGreet, setPendingAutoGreet] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [micError, setMicError] = useState('');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCacheRef = useRef<Map<string, string>>(new Map());
  const greetingAttemptedRef = useRef(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordTimeoutRef = useRef<number | null>(null);
  const listEndRef = useRef<HTMLDivElement>(null);
  const hiddenAtRef = useRef<number | null>(null);
  const lastActivityRef = useRef<number>(Date.now());
  const lastIdleReminderRef = useRef<number>(0);

  const ctx = buildSisterFlowContext(studyState, activeTab);
  const ctxRef = useRef(ctx);
  ctxRef.current = ctx;

  const watchRef = useRef(persisted.watchMode);
  watchRef.current = persisted.watchMode;
  const voiceRef = useRef(persisted.voiceEnabled);
  voiceRef.current = persisted.voiceEnabled;
  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;

  useEffect(() => {
    try {
      window.localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors
    }
  }, [persisted]);

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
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

  // Always greet aloud whenever someone visits the site:
  // 1) Try immediately on load (Gemini cached Zephyr WAV -> Indonesian browser voice).
  // 2) If browser autoplay blocks unprompted audio/speechSynthesis ('not-allowed'),
  //    keep greeting armed so the very first tap/click/keypress anywhere plays it synchronously.
  useEffect(() => {
    if (greetingAttemptedRef.current) return;
    greetingAttemptedRef.current = true;

    let cancelled = false;
    let greetActuallyStarted = false;

    const markStarted = () => {
      greetActuallyStarted = true;
      if (!cancelled) {
        setPendingAutoGreet(false);
      }
    };

    const markBlocked = () => {
      if (!cancelled && !greetActuallyStarted) {
        setPendingAutoGreet(true);
      }
    };

    const tryPlayGreetingUrl = async (dataUrl: string) => {
      if (cancelled || greetActuallyStarted) return;
      const audio = new Audio(dataUrl);
      audioRef.current = audio;
      setSpeakingMsgId('sf-greeting');
      audio.onended = () => {
        setSpeakingMsgId(null);
        audioRef.current = null;
      };
      audio.onerror = () => {
        setSpeakingMsgId(null);
        audioRef.current = null;
        markBlocked();
      };
      try {
        await audio.play();
        markStarted();
      } catch {
        audioRef.current = null;
        if (!cancelled) {
          setSpeakingMsgId(null);
        }
        // Fallback immediately to browser speech; if that is also autoplay-blocked,
        // onBlocked sets pendingAutoGreet so the first user gesture speaks aloud.
        speakWithBrowserFallback('sf-greeting', SISTER_FLOW_GREETING, {
          onStarted: markStarted,
          onBlocked: markBlocked,
        });
      }
    };

    let activeAbort: AbortController | null = null;

    const loadAndSpeakGreeting = async () => {
      const cached = audioCacheRef.current.get(SISTER_FLOW_GREETING);
      if (cached) {
        await tryPlayGreetingUrl(cached);
        return;
      }
      setLoadingVoiceId('sf-greeting');
      const controller = new AbortController();
      activeAbort = controller;
      const timeoutId = window.setTimeout(() => controller.abort(), 3500);
      try {
        const res = await fetch('/api/sister-flow/speak', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: SISTER_FLOW_GREETING }),
          signal: controller.signal,
        });
        window.clearTimeout(timeoutId);
        const data = (await res.json()) as {
          audioBase64?: string | null;
          mimeType?: string;
          useBrowserSpeech?: boolean;
        };
        if (!res.ok || !data.audioBase64) {
          if (!cancelled) {
            const ok = speakWithBrowserFallback('sf-greeting', SISTER_FLOW_GREETING, {
              onStarted: markStarted,
              onBlocked: markBlocked,
            });
            if (!ok) markBlocked();
            if (!greetActuallyStarted) {
              window.setTimeout(() => {
                if (
                  !cancelled &&
                  !greetActuallyStarted &&
                  typeof window !== 'undefined' &&
                  'speechSynthesis' in window &&
                  !window.speechSynthesis.speaking
                ) {
                  setSpeakingMsgId((prev) => (prev === 'sf-greeting' ? null : prev));
                  setPendingAutoGreet(true);
                }
              }, 300);
            }
          }
          return;
        }
        if (cancelled) return;
        const mime = data.mimeType || 'audio/wav';
        const dataUrl = `data:${mime};base64,${data.audioBase64}`;
        audioCacheRef.current.set(SISTER_FLOW_GREETING, dataUrl);
        audioCacheRef.current.set('sf-greeting', dataUrl);
        await tryPlayGreetingUrl(dataUrl);
      } catch {
        window.clearTimeout(timeoutId);
        if (!cancelled) {
          const ok = speakWithBrowserFallback('sf-greeting', SISTER_FLOW_GREETING, {
            onStarted: markStarted,
            onBlocked: markBlocked,
          });
          if (!ok || (typeof window !== 'undefined' && 'speechSynthesis' in window && !window.speechSynthesis.speaking)) {
            setPendingAutoGreet(true);
          }
        }
      } finally {
        window.clearTimeout(timeoutId);
        if (!cancelled) {
          setLoadingVoiceId((prev) => (prev === 'sf-greeting' ? null : prev));
        }
      }
    };

    // Arm early gesture right away so clicking anywhere while TTS is fetching speaks instantaneously
    const onVeryFirstGesture = (ev: Event) => {
      if (greetActuallyStarted || cancelled) return;
      const target = ev.target as HTMLElement | null;
      if (target?.closest?.('[data-testid="sister-flow-listen-btn"]')) return;
      const cached = audioCacheRef.current.get(SISTER_FLOW_GREETING) || audioCacheRef.current.get('sf-greeting');
      if (cached) {
        void tryPlayGreetingUrl(cached);
      } else {
        activeAbort?.abort();
        speakWithBrowserFallback('sf-greeting', SISTER_FLOW_GREETING, {
          onStarted: markStarted,
          onBlocked: markBlocked,
        });
      }
    };
    window.addEventListener('pointerdown', onVeryFirstGesture, { once: true, passive: true });
    window.addEventListener('keydown', onVeryFirstGesture, { once: true, passive: true });

    void loadAndSpeakGreeting();

    return () => {
      cancelled = true;
      activeAbort?.abort();
      window.removeEventListener('pointerdown', onVeryFirstGesture);
      window.removeEventListener('keydown', onVeryFirstGesture);
    };
  }, [speakWithBrowserFallback]);

  useEffect(() => {
    if (!pendingAutoGreet) return;

    const unlockAndSpeak = (ev: Event) => {
      const target = ev.target as HTMLElement | null;
      if (target?.closest?.('[data-testid="sister-flow-listen-btn"]')) {
        setPendingAutoGreet(false);
        return;
      }
      setPendingAutoGreet(false);
      if (audioRef.current) return;
      const cached = audioCacheRef.current.get(SISTER_FLOW_GREETING) || audioCacheRef.current.get('sf-greeting');
      if (!cached) {
        // Call speechSynthesis synchronously INSIDE the user gesture so browser guarantees audible playback!
        speakWithBrowserFallback('sf-greeting', SISTER_FLOW_GREETING);
        return;
      }
      const audio = new Audio(cached);
      audioRef.current = audio;
      setSpeakingMsgId('sf-greeting');
      audio.onended = () => {
        setSpeakingMsgId(null);
        audioRef.current = null;
      };
      audio.onerror = () => {
        setSpeakingMsgId(null);
        audioRef.current = null;
      };
      void audio.play().catch(() => {
        audioRef.current = null;
        setSpeakingMsgId(null);
        speakWithBrowserFallback('sf-greeting', SISTER_FLOW_GREETING);
      });
    };

    window.addEventListener('pointerdown', unlockAndSpeak, { once: true, passive: true });
    window.addEventListener('click', unlockAndSpeak, { once: true, passive: true });
    window.addEventListener('keydown', unlockAndSpeak, { once: true, passive: true });
    window.addEventListener('touchstart', unlockAndSpeak, { once: true, passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockAndSpeak);
      window.removeEventListener('click', unlockAndSpeak);
      window.removeEventListener('keydown', unlockAndSpeak);
      window.removeEventListener('touchstart', unlockAndSpeak);
    };
  }, [pendingAutoGreet, speakWithBrowserFallback]);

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

  const pushReminder = useCallback(
    (text: string, trySpeak = false) => {
      const msg: ChatMessage = {
        id: `sf-rem-${Date.now()}`,
        role: 'assistant',
        text,
        timestamp: new Date().toISOString(),
        isReminder: true,
      };
      setPersisted((prev) => ({
        ...prev,
        messages: [...prev.messages.slice(-40), msg],
      }));
      if (!isOpenRef.current) {
        setReminderBanner(text);
        setUnreadCount((prev) => prev + 1);
      }
      if (trySpeak && voiceRef.current) {
        void speakMessage(msg.id, text);
      }
    },
    [speakMessage],
  );

  // Tab-switch distraction detector
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        hiddenAtRef.current = Date.now();
        return;
      }
      if (hiddenAtRef.current && watchRef.current) {
        const awaySec = Math.round((Date.now() - hiddenAtRef.current) / 1000);
        hiddenAtRef.current = null;
        if (awaySec >= 30) {
          const text = SISTER_FLOW_REMINDER_MESSAGES.tabReturn(awaySec, ctxRef.current.cbtDaysLeft);
          pushReminder(text, false);
        }
      } else {
        hiddenAtRef.current = null;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [pushReminder]);

  // Idle inactivity reminder (checks every 60s, nudges after 5 minutes idle)
  useEffect(() => {
    const touch = () => {
      lastActivityRef.current = Date.now();
    };
    window.addEventListener('pointerdown', touch, { passive: true });
    window.addEventListener('keydown', touch, { passive: true });
    window.addEventListener('scroll', touch, { passive: true });

    const interval = window.setInterval(() => {
      if (!watchRef.current || document.hidden) return;
      const now = Date.now();
      const idleMs = now - lastActivityRef.current;
      const sinceLast = now - lastIdleReminderRef.current;
      if (idleMs >= 5 * 60_000 && sinceLast >= 10 * 60_000) {
        lastIdleReminderRef.current = now;
        pushReminder(SISTER_FLOW_REMINDER_MESSAGES.idle(ctxRef.current.activeTabLabel), false);
      }
    }, 60_000);

    return () => {
      window.removeEventListener('pointerdown', touch);
      window.removeEventListener('keydown', touch);
      window.removeEventListener('scroll', touch);
      window.clearInterval(interval);
    };
  }, [pushReminder]);

  // Periodic study check-in
  useEffect(() => {
    if (!persisted.watchMode) return;
    const ms = persisted.intervalMinutes * 60_000;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      pushReminder(
        SISTER_FLOW_REMINDER_MESSAGES.periodic(
          ctxRef.current.focusMinutesToday,
          ctxRef.current.redCount,
        ),
        false,
      );
    }, ms);
    return () => window.clearInterval(timer);
  }, [persisted.watchMode, persisted.intervalMinutes, pushReminder]);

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
        greetingDismissed: true,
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

  const toggleMicrophone = async (openDrawerFirst = false) => {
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
    setPendingAutoGreet(false);
    stopAudio();

    if (openDrawerFirst) {
      setIsOpen(true);
      setReminderBanner(null);
      setShowVisitCallout(false);
      setUnreadCount(0);
    }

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
      messages: makeInitialMessages(),
    }));
  };

  const openPanel = () => {
    setIsOpen(true);
    setReminderBanner(null);
    setShowVisitCallout(false);
    setUnreadCount(0);
    setPersisted((prev) => ({ ...prev, greetingDismissed: true }));
  };

  const triggerTestReminder = () => {
    pushReminder(
      SISTER_FLOW_REMINDER_MESSAGES.periodic(ctx.focusMinutesToday, ctx.redCount),
      false,
    );
  };

  const avatarMood: 'idle' | 'speaking' | 'thinking' | 'ready' = speakingMsgId
    ? 'speaking'
    : isRecording || isTranscribing || sending || loadingVoiceId
      ? 'thinking'
      : pendingAutoGreet
        ? 'ready'
        : 'idle';

  return (
    <div className="print:hidden">
      {/* Greeting Callout / Active Distraction Reminder (shown when panel is closed) */}
      {!isOpen && (showVisitCallout || reminderBanner) && (
        <div
          data-testid="sister-flow-callout"
          className="fixed bottom-20 right-4 sm:right-5 z-40 w-[min(324px,calc(100vw-2rem))] rounded-xl border border-border-strong bg-surface shadow-xl p-4 space-y-3"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <SisterFlowAvatar mood={avatarMood} size="md" />
              <div>
                <p translate="no" className="notranslate text-xs font-semibold text-ink leading-tight">Sister Flow</p>
                <p className="text-[11px] text-ink-muted leading-tight">
                  {reminderBanner
                    ? 'Pengingat fokus'
                    : speakingMsgId
                      ? 'Sedang menyapamu...'
                      : pendingAutoGreet
                        ? 'Ketuk di mana saja untuk mendengar'
                        : 'Teman pengawas belajar'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setReminderBanner(null);
                setShowVisitCallout(false);
                setPendingAutoGreet(false);
                setPersisted((prev) => ({ ...prev, greetingDismissed: true }));
              }}
              aria-label="Tutup sapaan Sister Flow"
              className="p-1 rounded-md text-ink-muted hover:text-ink hover:bg-canvas cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-2 pt-0.5">
            <button
              type="button"
              data-testid="sister-flow-listen-btn"
              onClick={() => {
                setPendingAutoGreet(false);
                const msgText = reminderBanner || SISTER_FLOW_GREETING;
                const targetId = reminderBanner ? 'sf-banner' : 'sf-greeting';
                void speakMessage(targetId, msgText);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-primary hover:bg-teal-hover text-white px-3 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer"
            >
              {loadingVoiceId === 'sf-greeting' || loadingVoiceId === 'sf-banner' ? (
                <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
              ) : speakingMsgId === 'sf-greeting' || speakingMsgId === 'sf-banner' ? (
                <Square className="w-3 h-3 fill-current" aria-hidden="true" />
              ) : (
                <Volume2 className="w-3 h-3" aria-hidden="true" />
              )}
              <span>
                {loadingVoiceId === 'sf-greeting' || loadingVoiceId === 'sf-banner'
                  ? 'Memuat...'
                  : speakingMsgId === 'sf-greeting' || speakingMsgId === 'sf-banner'
                    ? 'Hentikan'
                    : 'Dengarkan'}
              </span>
            </button>

            <button
              type="button"
              data-testid="sister-flow-callout-mic"
              onClick={() => void toggleMicrophone(true)}
              aria-label="Tanya Sister Flow dengan mikrofon"
              title="Tanya pakai suara"
              className="inline-flex items-center gap-1 rounded-lg border border-teal-primary/35 bg-teal-soft hover:border-teal-primary text-teal-primary px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer"
            >
              <Mic className="w-3 h-3" aria-hidden="true" />
              <span>Bicara</span>
            </button>

            <button
              type="button"
              onClick={openPanel}
              className="inline-flex items-center gap-1 rounded-lg border border-border-hairline bg-canvas hover:border-teal-primary text-ink px-2.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer"
            >
              Ngobrol
            </button>
          </div>

          {(speechError || micError) && (
            <p className="text-[11px] text-status-red">{micError || speechError}</p>
          )}
        </div>
      )}

      {/* Companion Chat Drawer */}
      {isOpen && (
        <section
          data-testid="sister-flow-panel"
          role="dialog"
          aria-modal="false"
          aria-label="Sister Flow - Asisten Pengawas Belajar UKMPPD"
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
                      : 'Teman belajar · Bahasa Indonesia'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => {
                  if (persisted.voiceEnabled) {
                    stopAudio();
                    setPendingAutoGreet(false);
                  }
                  setPersisted((prev) => ({ ...prev, voiceEnabled: !prev.voiceEnabled }));
                }}
                aria-label={persisted.voiceEnabled ? 'Matikan suara otomatis' : 'Nyalakan suara otomatis'}
                aria-pressed={persisted.voiceEnabled}
                title={persisted.voiceEnabled ? 'Suara aktif' : 'Suara nonaktif'}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  persisted.voiceEnabled
                    ? 'text-teal-primary bg-teal-soft'
                    : 'text-ink-muted hover:text-ink hover:bg-canvas'
                }`}
              >
                {persisted.voiceEnabled ? (
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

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

          {/* Live Study Awareness & Anti-Distraction Controls */}
          <div className="px-4 py-2.5 bg-canvas border-b border-border-hairline flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="text-ink-secondary tabular-nums">
              {ctx.cbtDaysLeft !== null ? `CBT H-${ctx.cbtDaysLeft}` : 'CBT —'} · {ctx.activeTabLabel} · {ctx.focusMinutesToday} mnt
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPersisted((prev) => ({ ...prev, watchMode: !prev.watchMode }))}
                aria-pressed={persisted.watchMode}
                className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 font-medium transition-colors cursor-pointer ${
                  persisted.watchMode
                    ? 'border-teal-primary/40 bg-teal-soft text-teal-primary'
                    : 'border-border-hairline bg-surface text-ink-muted'
                }`}
              >
                {persisted.watchMode ? (
                  <Bell className="w-3 h-3" aria-hidden="true" />
                ) : (
                  <BellOff className="w-3 h-3" aria-hidden="true" />
                )}
                <span>{persisted.watchMode ? 'Mode Awasi Aktif' : 'Mode Awasi Mati'}</span>
              </button>

              <select
                aria-label="Interval pengingat belajar"
                value={persisted.intervalMinutes}
                onChange={(e) => {
                  const val = Number(e.target.value) as 15 | 30 | 45;
                  setPersisted((prev) => ({ ...prev, intervalMinutes: val }));
                }}
                className="rounded-md border border-border-hairline bg-surface px-1.5 py-1 text-[11px] text-ink"
              >
                <option value={15}>15 mnt</option>
                <option value={30}>30 mnt</option>
                <option value={45}>45 mnt</option>
              </select>

              <button
                type="button"
                onClick={triggerTestReminder}
                className="text-teal-primary hover:text-teal-hover font-medium cursor-pointer"
                title="Coba bunyikan pengingat belajar sekarang"
              >
                Tes
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-canvas/40">
            {persisted.messages.map((msg) => {
              const isUser = msg.role === 'user';
              const isGreeting = msg.id === 'sf-greeting';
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
                    ) : isGreeting ? (
                      <button
                        type="button"
                        data-testid="sister-flow-voice-bubble"
                        onClick={() => void speakMessage(msg.id, msg.text)}
                        aria-label={isSpeaking ? 'Hentikan suara Sister Flow' : 'Putar suara sapaan Sister Flow'}
                        className="inline-flex items-center gap-2.5 rounded-2xl rounded-bl-sm border px-3.5 py-2.5 transition-colors cursor-pointer bg-surface border-border-hairline hover:border-teal-primary/60 text-ink"
                      >
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full shrink-0 bg-teal-soft text-teal-primary">
                          {isLoadingAudio ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                          ) : isSpeaking ? (
                            <Square className="w-3 h-3 fill-current" aria-hidden="true" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </span>
                        <span className="flex items-center gap-0.5 h-4" aria-hidden="true">
                          {[0.45, 0.9, 0.65, 1, 0.55, 0.8, 0.4].map((h, idx) => (
                            <span
                              key={idx}
                              className={`w-0.5 rounded-full bg-teal-primary ${isSpeaking ? 'sf-wave-bar' : ''}`}
                              style={{
                                height: `${Math.round(h * 14)}px`,
                                animationDelay: isSpeaking ? `${idx * 90}ms` : undefined,
                              }}
                            />
                          ))}
                        </span>
                        <span className="text-[11px] font-medium text-ink-secondary">
                          {isLoadingAudio
                            ? 'Menyiapkan...'
                            : isSpeaking
                              ? 'Hentikan'
                              : 'Putar suara'}
                        </span>
                      </button>
                    ) : (
                      <div
                        data-testid="sister-flow-text-bubble"
                        className={`rounded-2xl rounded-bl-sm border px-3.5 py-2.5 text-xs sm:text-[13px] space-y-2 ${
                          msg.isReminder
                            ? 'bg-status-amber-soft border-status-amber/30 text-ink'
                            : 'bg-surface border-border-hairline text-ink'
                        }`}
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
                                : msg.isReminder
                                  ? 'text-status-amber hover:bg-status-amber/15'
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
              onClick={() => void toggleMicrophone(false)}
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
          aria-label="Buka Sister Flow, teman pengawas belajar"
          className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 rounded-full border border-teal-primary/35 bg-surface hover:border-teal-primary text-ink pl-1.5 pr-4 py-1.5 text-xs sm:text-sm font-semibold shadow-lg transition-all cursor-pointer"
        >
          <SisterFlowAvatar mood={avatarMood} size="sm" />
          <span translate="no" className="notranslate">Sister Flow</span>
          {unreadCount > 0 && (
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-status-amber text-white px-1 text-[10px] font-bold tabular-nums">
              {unreadCount}
            </span>
          )}
        </button>
      )}
    </div>
  );
}

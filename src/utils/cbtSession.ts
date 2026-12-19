import type { CbtQuestion } from '../types/study';
export const CBT_SESSION_KEY = 'ukmppd_cbt_session_v1';
export interface CbtSession {
  phase: 'running' | 'summary';
  ids: string[];
  idx: number;
  answers: Record<string, number>;
  flagged: Record<string, boolean>;
  sentToLog: Record<string, boolean>;
  timed: boolean;
  deadline: number;
  saved: boolean;
}
export function parseCbtSession(raw: string | null, bank: CbtQuestion[]): CbtSession | null {
  try {
    const s = JSON.parse(raw ?? 'null') as CbtSession | null;
    if (!s || !['running', 'summary'].includes(s.phase) || !Array.isArray(s.ids) || !s.ids.length || new Set(s.ids).size !== s.ids.length || !s.ids.every(id => bank.some(q => q.id === id)) || !Number.isInteger(s.idx) || s.idx < 0 || s.idx >= s.ids.length || typeof s.timed !== 'boolean' || !Number.isFinite(s.deadline) || typeof s.saved !== 'boolean') return null;
    s.answers = Object.fromEntries(Object.entries(s.answers ?? {}).filter(([id, n]) => s.ids.includes(id) && Number.isInteger(n) && n >= 0 && n < 5));
    s.flagged = Object.fromEntries(Object.entries(s.flagged ?? {}).filter(([id, val]) => s.ids.includes(id) && val === true));
    s.sentToLog = Object.fromEntries(Object.entries(s.sentToLog ?? {}).filter(([id, val]) => s.ids.includes(id) && val === true));
    if (s.phase === 'running' && s.timed && s.deadline <= Date.now()) s.phase = 'summary';
    return s;
  } catch { return null; }
}
export function readCbtSession(bank: CbtQuestion[]) {
  try { return parseCbtSession(localStorage.getItem(CBT_SESSION_KEY), bank); } catch { return null; }
}
export function writeCbtSession(session: CbtSession | null) {
  try { if (session) localStorage.setItem(CBT_SESSION_KEY, JSON.stringify(session)); else localStorage.removeItem(CBT_SESSION_KEY); } catch { /* storage unavailable */ }
}

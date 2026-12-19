import type { SpacedReviewMeta, SyllabusSystem, ConfidenceStatus, TryoutScoreEntry } from '../types/study';

export function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^[A-Za-z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = url.pathname.replace('/', '').slice(0, 11);
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const v = url.searchParams.get('v');
      if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
      const parts = url.pathname.split('/').filter(Boolean);
      const embedIdx = parts.findIndex((p) => p === 'embed' || p === 'shorts' || p === 'live');
      if (embedIdx >= 0 && parts[embedIdx + 1]) {
        const id = parts[embedIdx + 1].slice(0, 11);
        return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export interface AbgResult {
  primary: 'normal' | 'metabolic_acidosis' | 'metabolic_alkalosis' | 'respiratory_acidosis' | 'respiratory_alkalosis' | 'mixed';
  compensation: 'none' | 'partial' | 'full';
  anionGap: number | null;
  highGap: boolean | null;
  detailId: string;
  detailEn: string;
}

export function interpretAbg(ph: number, paco2: number, hco3: number, na?: number, cl?: number): AbgResult {
  const anionGap =
    na !== undefined && cl !== undefined && Number.isFinite(na) && Number.isFinite(cl)
      ? Math.round((na - (cl + hco3)) * 10) / 10
      : null;
  const highGap = anionGap !== null ? anionGap > 12 : null;

  const phLow = ph < 7.35;
  const phHigh = ph > 7.45;
  const co2High = paco2 > 45;
  const co2Low = paco2 < 35;
  const hco3Low = hco3 < 22;
  const hco3High = hco3 > 26;

  if (!phLow && !phHigh && !co2High && !co2Low && !hco3Low && !hco3High) {
    return {
      primary: 'normal',
      compensation: 'none',
      anionGap,
      highGap,
      detailId: 'Nilai pH, PaCO₂, dan HCO₃⁻ dalam batas normal.',
      detailEn: 'pH, PaCO₂, and HCO₃⁻ are all within normal limits.',
    };
  }

  let primary: AbgResult['primary'] = 'mixed';
  let compensation: AbgResult['compensation'] = 'none';

  if (phLow || (ph < 7.4 && (hco3Low || co2High))) {
    if (hco3Low && !co2High) {
      primary = 'metabolic_acidosis';
      const winterLow = 1.5 * hco3 + 6;
      const winterHigh = 1.5 * hco3 + 10;
      compensation = !phLow ? 'full' : paco2 <= winterHigh && paco2 >= winterLow ? 'partial' : 'none';
      if (paco2 < winterLow) primary = 'mixed';
    } else if (co2High && !hco3Low) {
      primary = 'respiratory_acidosis';
      compensation = !phLow ? 'full' : hco3High ? 'partial' : 'none';
    } else if (co2High && hco3Low) {
      primary = 'mixed';
    }
  } else if (phHigh || (ph > 7.4 && (hco3High || co2Low))) {
    if (hco3High && !co2Low) {
      primary = 'metabolic_alkalosis';
      compensation = !phHigh ? 'full' : co2High ? 'partial' : 'none';
    } else if (co2Low && !hco3High) {
      primary = 'respiratory_alkalosis';
      compensation = !phHigh ? 'full' : hco3Low ? 'partial' : 'none';
    } else if (co2Low && hco3High) {
      primary = 'mixed';
    }
  }

  const gapNoteId =
    primary === 'metabolic_acidosis' && anionGap !== null
      ? highGap
        ? ` Anion Gap tinggi (${anionGap} mEq/L) — pikirkan MUDPILES (DKA, laktat, uremia, toksin).`
        : ` Anion Gap normal (${anionGap} mEq/L) — pikirkan diare atau RTA.`
      : '';
  const gapNoteEn =
    primary === 'metabolic_acidosis' && anionGap !== null
      ? highGap
        ? ` High Anion Gap (${anionGap} mEq/L) — consider MUDPILES (DKA, lactate, uremia, toxins).`
        : ` Normal Anion Gap (${anionGap} mEq/L) — consider diarrhea or RTA.`
      : '';

  const labels: Record<AbgResult['primary'], [string, string]> = {
    normal: ['Normal', 'Normal'],
    metabolic_acidosis: ['Asidosis Metabolik', 'Metabolic Acidosis'],
    metabolic_alkalosis: ['Alkalosis Metabolik', 'Metabolic Alkalosis'],
    respiratory_acidosis: ['Asidosis Respiratorik', 'Respiratory Acidosis'],
    respiratory_alkalosis: ['Alkalosis Respiratorik', 'Respiratory Alkalosis'],
    mixed: ['Gangguan Asam-Basa Campuran', 'Mixed Acid-Base Disorder'],
  };

  const compTextId =
    compensation === 'full' ? ' (terkompensasi penuh)' : compensation === 'partial' ? ' (terkompensasi parsial)' : '';
  const compTextEn =
    compensation === 'full' ? ' (fully compensated)' : compensation === 'partial' ? ' (partially compensated)' : '';

  return {
    primary,
    compensation,
    anionGap,
    highGap,
    detailId: `${labels[primary][0]}${compTextId}.${gapNoteId}`,
    detailEn: `${labels[primary][1]}${compTextEn}.${gapNoteEn}`,
  };
}

export function calcHollidaySegar(weightKg: number): { dailyMl: number; hourlyMl: number } {
  const w = Math.max(0, weightKg);
  let dailyMl = 0;
  if (w <= 10) {
    dailyMl = w * 100;
  } else if (w <= 20) {
    dailyMl = 1000 + (w - 10) * 50;
  } else {
    dailyMl = 1500 + (w - 20) * 20;
  }
  return {
    dailyMl: Math.round(dailyMl),
    hourlyMl: Math.round((dailyMl / 24) * 10) / 10,
  };
}

export function calcParkland(weightKg: number, tbsaPercent: number): { totalMl: number; first8hMl: number; next16hMl: number; first8hRate: number; next16hRate: number } {
  const totalMl = Math.round(4 * Math.max(0, weightKg) * Math.min(100, Math.max(0, tbsaPercent)));
  const first8hMl = Math.round(totalMl / 2);
  const next16hMl = totalMl - first8hMl;
  return {
    totalMl,
    first8hMl,
    next16hMl,
    first8hRate: Math.round(first8hMl / 8),
    next16hRate: Math.round(next16hMl / 16),
  };
}

export function interpretHepBSerology(hbsAg: boolean, antiHbs: boolean, antiHbcIgM: boolean, antiHbcIgG: boolean): { id: string; en: string } {
  if (hbsAg && antiHbcIgM) return { id: 'Infeksi Hepatitis B Akut', en: 'Acute Hepatitis B Infection' };
  if (hbsAg && !antiHbcIgM && antiHbcIgG) return { id: 'Infeksi Hepatitis B Kronis', en: 'Chronic Hepatitis B Infection' };
  if (!hbsAg && antiHbs && !antiHbcIgM && !antiHbcIgG) return { id: 'Kebal karena Vaksinasi', en: 'Immune due to Vaccination' };
  if (!hbsAg && antiHbs && antiHbcIgG) return { id: 'Sembuh dari Infeksi Alami Lampau', en: 'Resolved Past Natural Infection' };
  if (!hbsAg && !antiHbs && antiHbcIgM) return { id: 'Periode Jendela (Window Period)', en: 'Acute Window Period' };
  if (!hbsAg && !antiHbs && !antiHbcIgM && !antiHbcIgG) return { id: 'Rentan / Belum Pernah Terpapar (Pertimbangkan Vaksin)', en: 'Susceptible (Consider Vaccination)' };
  if (!hbsAg && !antiHbs && antiHbcIgG) return { id: 'Anti-HBc Terisolasi (infeksi lampau jauh / resolusi / positif palsu)', en: 'Isolated Anti-HBc (distant infection / low-level / false positive)' };
  return { id: 'Pola tidak lazim — ulangi pemeriksaan laboratorium', en: 'Unusual pattern — repeat serologic panel' };
}

export function computeNextSpacedReview(
  current: SpacedReviewMeta | undefined,
  rating: 'review' | 'mastered',
  todayIso: string,
): SpacedReviewMeta {
  const prevInterval = current?.intervalDays ?? 0;
  const prevReps = current?.reps ?? 0;

  let intervalDays = 1;
  let reps = 0;

  if (rating === 'review') {
    intervalDays = 1;
    reps = 0;
  } else {
    reps = prevReps + 1;
    if (prevReps === 0 || prevInterval <= 0) intervalDays = 3;
    else if (prevReps === 1) intervalDays = 7;
    else if (prevReps === 2) intervalDays = 14;
    else intervalDays = Math.min(30, Math.round(prevInterval * 2));
  }

  const base = new Date(`${todayIso}T00:00:00`);
  base.setDate(base.getDate() + intervalDays);
  const y = base.getFullYear();
  const m = String(base.getMonth() + 1).padStart(2, '0');
  const d = String(base.getDate()).padStart(2, '0');

  return {
    intervalDays,
    dueDate: `${y}-${m}-${d}`,
    reps,
  };
}

export function isDueTodayOrOverdue(meta: SpacedReviewMeta | undefined, todayIso: string): boolean {
  if (!meta) return false;
  return meta.dueDate <= todayIso;
}

export interface StudyPlanDay {
  dateIso: string;
  dayOfWeek: number;
  isRestDay: boolean;
  systemId?: string;
  focusLabel?: string;
  hours: number;
  priority: 'red' | 'weak_to' | 'review' | 'rest';
}

export function generateAdaptiveStudyPlan(
  systems: SyllabusSystem[],
  chapterStatuses: Record<string, ConfidenceStatus>,
  tryoutLogs: TryoutScoreEntry[],
  cbtDateIso: string,
  hoursPerDay: number,
  restDayOfWeek: number,
  todayIso: string,
  maxDays = 14,
): StudyPlanDay[] {
  const start = new Date(`${todayIso}T00:00:00`);
  const end = cbtDateIso ? new Date(`${cbtDateIso}T00:00:00`) : null;
  const diffDays = end && !Number.isNaN(end.getTime())
    ? Math.max(7, Math.min(maxDays, Math.ceil((end.getTime() - start.getTime()) / 86_400_000)))
    : maxDays;

  const weakFromTryout = new Set<string>(
    tryoutLogs.filter((t) => t.scorePercent < 70).map((t) => t.weakSystemId),
  );

  // Score priority for each system: red chapters + weak tryout + unrated chapters
  const rankedSystems = systems
    .map((sys) => {
      const redCount = sys.chapters.filter((c) => chapterStatuses[c.id] === 'red').length;
      const amberCount = sys.chapters.filter((c) => chapterStatuses[c.id] === 'amber').length;
      const unratedCount = sys.chapters.filter((c) => !chapterStatuses[c.id] || chapterStatuses[c.id] === 'unrated').length;
      const weakBonus = weakFromTryout.has(sys.id) ? 5 : 0;
      const score = redCount * 4 + weakBonus + amberCount * 2 + unratedCount * 0.5;
      const priority: StudyPlanDay['priority'] =
        redCount > 0 ? 'red' : weakFromTryout.has(sys.id) ? 'weak_to' : 'review';
      return { sys, score, priority };
    })
    .sort((a, b) => b.score - a.score);

  const plan: StudyPlanDay[] = [];
  let cursor = 0;

  for (let i = 0; i < diffDays; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dateIso = `${y}-${m}-${day}`;
    const dow = d.getDay();

    if (dow === restDayOfWeek) {
      plan.push({
        dateIso,
        dayOfWeek: dow,
        isRestDay: true,
        hours: 0,
        priority: 'rest',
      });
    } else {
      const pick = rankedSystems[cursor % rankedSystems.length];
      cursor += 1;
      plan.push({
        dateIso,
        dayOfWeek: dow,
        isRestDay: false,
        systemId: pick.sys.id,
        focusLabel: pick.sys.title.id,
        hours: Math.max(0.5, Math.min(10, hoursPerDay)),
        priority: pick.priority,
      });
    }
  }

  return plan;
}

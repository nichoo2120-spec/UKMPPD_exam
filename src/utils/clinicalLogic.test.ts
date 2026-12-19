import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calcHollidaySegar,
  calcParkland,
  computeNextSpacedReview,
  extractYouTubeId,
  generateAdaptiveStudyPlan,
  interpretAbg,
  interpretHepBSerology,
  isDueTodayOrOverdue,
} from './clinicalLogic';
import type { SyllabusSystem, TryoutScoreEntry } from '../types/study';
import { SYLLABUS_SYSTEMS } from '../data/syllabus';
import { CURATED_VIDEOS } from '../data/videos';
import { CBT_QUESTION_BANK } from '../data/cbtQuestions';
import { SKDI_4A_CHEAT_SHEETS } from '../data/skdi4aCheatSheets';
import { HIGH_YIELD_FLASHCARDS } from '../data/flashcards';

test('extractYouTubeId parses watch, short, embed, shorts, live, and raw IDs', () => {
  assert.equal(extractYouTubeId('dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYouTubeId('https://www.youtube.com/watch?v=abcDEF12345&t=30'), 'abcDEF12345');
  assert.equal(extractYouTubeId('https://youtu.be/abcDEF12345?si=xyz'), 'abcDEF12345');
  assert.equal(extractYouTubeId('https://www.youtube.com/embed/abcDEF12345'), 'abcDEF12345');
  assert.equal(extractYouTubeId('https://www.youtube.com/shorts/abcDEF12345'), 'abcDEF12345');
  assert.equal(extractYouTubeId('https://www.youtube.com/live/abcDEF12345'), 'abcDEF12345');
  assert.equal(extractYouTubeId('https://example.com/not-youtube'), null);
  assert.equal(extractYouTubeId(''), null);
});

test('interpretAbg detects normal, high-gap metabolic acidosis, and respiratory disorders', () => {
  const normal = interpretAbg(7.4, 40, 24);
  assert.equal(normal.primary, 'normal');

  const dka = interpretAbg(7.24, 27, 13, 138, 100);
  assert.equal(dka.primary, 'metabolic_acidosis');
  assert.equal(dka.compensation, 'partial');
  assert.equal(dka.anionGap, 25);
  assert.equal(dka.highGap, true);

  const nonGap = interpretAbg(7.28, 28, 13, 140, 118);
  assert.equal(nonGap.primary, 'metabolic_acidosis');
  assert.equal(nonGap.anionGap, 9);
  assert.equal(nonGap.highGap, false);

  const respAcid = interpretAbg(7.29, 58, 28);
  assert.equal(respAcid.primary, 'respiratory_acidosis');
  assert.equal(respAcid.compensation, 'partial');

  const respAlk = interpretAbg(7.52, 26, 23);
  assert.equal(respAlk.primary, 'respiratory_alkalosis');
});

test('calcHollidaySegar follows 100/50/20 rule', () => {
  assert.deepEqual(calcHollidaySegar(8), { dailyMl: 800, hourlyMl: 33.3 });
  assert.deepEqual(calcHollidaySegar(15), { dailyMl: 1250, hourlyMl: 52.1 });
  assert.deepEqual(calcHollidaySegar(25), { dailyMl: 1600, hourlyMl: 66.7 });
});

test('calcParkland splits total evenly between first 8h and next 16h', () => {
  const res = calcParkland(70, 20);
  assert.equal(res.totalMl, 5600);
  assert.equal(res.first8hMl, 2800);
  assert.equal(res.next16hMl, 2800);
  assert.equal(res.first8hRate, 350);
  assert.equal(res.next16hRate, 175);
});

test('interpretHepBSerology classifies key UKMPPD patterns', () => {
  assert.match(interpretHepBSerology(true, false, true, false).en, /Acute Hepatitis B/);
  assert.match(interpretHepBSerology(true, false, false, true).en, /Chronic Hepatitis B/);
  assert.match(interpretHepBSerology(false, true, false, false).en, /Vaccination/);
  assert.match(interpretHepBSerology(false, true, false, true).en, /Resolved Past/);
  assert.match(interpretHepBSerology(false, false, true, false).en, /Window Period/);
  assert.match(interpretHepBSerology(false, false, false, false).en, /Susceptible/);
});

test('computeNextSpacedReview schedules escalating intervals and resets on review', () => {
  const first = computeNextSpacedReview(undefined, 'mastered', '2026-05-01');
  assert.equal(first.intervalDays, 3);
  assert.equal(first.dueDate, '2026-05-04');
  assert.equal(first.reps, 1);

  const second = computeNextSpacedReview(first, 'mastered', '2026-05-04');
  assert.equal(second.intervalDays, 7);
  assert.equal(second.dueDate, '2026-05-11');
  assert.equal(second.reps, 2);

  const reset = computeNextSpacedReview(second, 'review', '2026-05-11');
  assert.equal(reset.intervalDays, 1);
  assert.equal(reset.dueDate, '2026-05-12');
  assert.equal(reset.reps, 0);

  assert.equal(isDueTodayOrOverdue(first, '2026-05-03'), false);
  assert.equal(isDueTodayOrOverdue(first, '2026-05-04'), true);
  assert.equal(isDueTodayOrOverdue(first, '2026-05-10'), true);
});

test('generateAdaptiveStudyPlan prioritizes red systems and respects rest day', () => {
  const systems: SyllabusSystem[] = [
    {
      id: 'cardio',
      number: 1,
      title: { id: 'Kardiovaskular', en: 'Cardiovascular' },
      subtitle: 'CV',
      chapters: [
        { id: 'c1', systemId: 'cardio', title: { id: 'ACS', en: 'ACS' }, highYieldNote: { id: '', en: '' } },
      ],
    },
    {
      id: 'resp',
      number: 2,
      title: { id: 'Respirasi', en: 'Respiratory' },
      subtitle: 'Resp',
      chapters: [
        { id: 'r1', systemId: 'resp', title: { id: 'TB', en: 'TB' }, highYieldNote: { id: '', en: '' } },
      ],
    },
  ];
  const tryouts: TryoutScoreEntry[] = [
    { id: 't1', name: 'TO 1', date: '2026-05-01', scorePercent: 60, totalQuestions: 150, weakSystemId: 'resp', note: '' },
  ];
  const plan = generateAdaptiveStudyPlan(
    systems,
    { c1: 'green', r1: 'red' },
    tryouts,
    '2026-05-20',
    4,
    0, // Sunday rest day
    '2026-05-02', // Saturday
    7,
  );

  assert.equal(plan.length, 7);
  assert.equal(plan[0].isRestDay, false);
  assert.equal(plan[0].systemId, 'resp');
  assert.equal(plan[0].priority, 'red');
  assert.equal(plan[1].isRestDay, true);
  assert.equal(plan[1].hours, 0);
});

test('curated videos and CBT questions use canonical SYLLABUS_SYSTEMS IDs', () => {
  const validSystemIds = new Set(SYLLABUS_SYSTEMS.map((s) => s.id));
  for (const vid of CURATED_VIDEOS) {
    assert.ok(
      vid.systemId === 'general' || validSystemIds.has(vid.systemId),
      `Video ${vid.id} has unknown systemId: ${vid.systemId}`,
    );
  }
  for (const q of CBT_QUESTION_BANK) {
    assert.ok(
      validSystemIds.has(q.systemId),
      `CBT question ${q.id} has unknown systemId: ${q.systemId}`,
    );
  }
  for (const sheet of SKDI_4A_CHEAT_SHEETS) {
    assert.ok(
      validSystemIds.has(sheet.systemId),
      `Cheat sheet ${sheet.id} has unknown systemId: ${sheet.systemId}`,
    );
  }
  for (const card of HIGH_YIELD_FLASHCARDS) {
    assert.ok(
      validSystemIds.has(card.systemId),
      `Flashcard ${card.id} has unknown systemId: ${card.systemId}`,
    );
  }
  assert.equal(new Set(CBT_QUESTION_BANK.map((q) => q.id)).size, CBT_QUESTION_BANK.length);
  assert.equal(new Set(HIGH_YIELD_FLASHCARDS.map((c) => c.id)).size, HIGH_YIELD_FLASHCARDS.length);
  assert.equal(new Set(SKDI_4A_CHEAT_SHEETS.map((s) => s.id)).size, SKDI_4A_CHEAT_SHEETS.length);
  assert.equal(CURATED_VIDEOS.length, 42);
  assert.equal(CBT_QUESTION_BANK.length, 102);
  assert.equal(HIGH_YIELD_FLASHCARDS.length, 46);
  assert.equal(SKDI_4A_CHEAT_SHEETS.length, 35);
});

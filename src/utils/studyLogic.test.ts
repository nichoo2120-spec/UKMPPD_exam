import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCountdown,
  computeProgressStats,
  computeTryoutStats,
  filterChapters,
  filterErrorLogs,
  filterFlashcards,
  filterResources,
  findQuickResumeTarget,
  formatTimerSeconds,
  getDefaultExtraExams,
  getGreetingKey,
  getTodayIsoDate,
  hydrateStudyState,
  isSafeHttpUrl,
  validateBackupJson,
} from './studyLogic';
import { SYLLABUS_SYSTEMS, ALL_CHAPTERS } from '../data/syllabus';
import { CURATED_RESOURCES } from '../data/seedData';
import { HIGH_YIELD_FLASHCARDS } from '../data/flashcards';
import { OSCE_STATIONS } from '../data/osceStations';

test('calculateCountdown handles future, today, past, and invalid dates', () => {
  const now = new Date(2026, 11, 19);
  assert.deepEqual(calculateCountdown('2026-12-29', now), { valid: true, daysDiff: 10 });
  assert.deepEqual(calculateCountdown('2026-12-19', now), { valid: true, daysDiff: 0 });
  assert.deepEqual(calculateCountdown('2026-12-15', now), { valid: true, daysDiff: -4 });
  assert.deepEqual(calculateCountdown('not-a-date', now), { valid: false, daysDiff: 0 });
  assert.deepEqual(calculateCountdown('2026-02-31', now), { valid: false, daysDiff: 0 });
});

test('syllabus covers 13 domains and OSCE stations cover all 13 systems', () => {
  assert.equal(SYLLABUS_SYSTEMS.length, 13);
  assert.ok(ALL_CHAPTERS.length >= 80);
  const coveredSystems = new Set(OSCE_STATIONS.map((s) => s.systemId));
  for (const sys of SYLLABUS_SYSTEMS) {
    assert.ok(coveredSystems.has(sys.id), `Missing OSCE station for system ${sys.id}`);
  }
  const requiredSections = ['history', 'exam', 'workup', 'diagnosis', 'management', 'communication'] as const;
  for (const st of OSCE_STATIONS) {
    const sections = new Set(st.checklist.map((c) => c.section));
    for (const sec of requiredSections) {
      assert.ok(sections.has(sec), `OSCE station ${st.id} missing domain ${sec}`);
    }
  }
});

test('computeProgressStats calculates counts and weighted readiness accurately', () => {
  const sample = ALL_CHAPTERS.slice(0, 4);
  const stats = computeProgressStats(sample, {
    [sample[0].id]: 'green',
    [sample[1].id]: 'amber',
    [sample[2].id]: 'red',
  });
  assert.equal(stats.total, 4);
  assert.equal(stats.green, 1);
  assert.equal(stats.amber, 1);
  assert.equal(stats.red, 1);
  assert.equal(stats.unrated, 1);
  assert.equal(stats.reviewed, 3);
  assert.equal(stats.coveragePercent, 75);
  assert.equal(stats.readinessPercent, Math.round(((1 + 0.55 + 0.2) / 4) * 100));
});

test('computeTryoutStats computes count, average, best, and latest chronologically', () => {
  assert.deepEqual(computeTryoutStats([]), { count: 0, average: 0, best: 0, latest: null });
  const stats = computeTryoutStats([
    { id: '2', name: 'TO 2', date: '2026-12-10', scorePercent: 72, totalQuestions: 150, weakSystemId: 'gi', note: '' },
    { id: '1', name: 'TO 1', date: '2026-12-01', scorePercent: 58, totalQuestions: 150, weakSystemId: 'renal', note: '' },
    { id: '3', name: 'TO 3', date: '2026-12-18', scorePercent: 68, totalQuestions: 150, weakSystemId: 'sense', note: '' },
  ]);
  assert.equal(stats.count, 3);
  assert.equal(stats.best, 72);
  assert.equal(stats.latest, 68);
  assert.equal(stats.average, 66);
});

test('filterFlashcards filters by mastery state and bilingual query', () => {
  const mastery = { 'fc-light': 'mastered' as const, 'fc-mgso4': 'review' as const };
  assert.equal(filterFlashcards(HIGH_YIELD_FLASHCARDS, mastery, { query: '', filter: 'mastered' }).length, 1);
  assert.equal(filterFlashcards(HIGH_YIELD_FLASHCARDS, mastery, { query: '', filter: 'review' }).length, 1);
  assert.ok(filterFlashcards(HIGH_YIELD_FLASHCARDS, mastery, { query: 'mgso4', filter: 'all' }).length >= 1);
});

test('findQuickResumeTarget prioritizes red chapters before unrated and amber', () => {
  const redTarget = findQuickResumeTarget(SYLLABUS_SYSTEMS, {
    'ob-pe': 'red',
    'cv-acs': 'green',
  });
  assert.equal(redTarget?.chapter.id, 'ob-pe');

  const unratedTarget = findQuickResumeTarget(SYLLABUS_SYSTEMS, {
    'cv-acs': 'green',
  });
  assert.equal(unratedTarget?.chapter.id, 'cv-arrhythmia');
});

test('formatTimerSeconds formats mm:ss and clamps negative values', () => {
  assert.equal(formatTimerSeconds(900), '15:00');
  assert.equal(formatTimerSeconds(65), '01:05');
  assert.equal(formatTimerSeconds(0), '00:00');
  assert.equal(formatTimerSeconds(-12), '00:00');
});

test('filterChapters, filterErrorLogs, filterResources, and isSafeHttpUrl work', () => {
  assert.equal(
    filterChapters(SYLLABUS_SYSTEMS, { 'derm-leprosy': 'red' }, { query: '', systemId: 'integumentary', statusFilter: 'red' })[0]?.chapters[0].id,
    'derm-leprosy',
  );
  assert.equal(
    filterErrorLogs(
      [{ id: '1', topic: 'DKA', systemId: 'endocrine', mistakeType: 'management', takeaway: 'Fluids first', sourceNote: '', createdAt: '' }],
      { query: 'fluids', systemId: 'endocrine', mistakeType: 'management' },
    ).length,
    1,
  );
  assert.ok(filterResources(CURATED_RESOURCES, 'official').every((r) => r.category === 'official'));
  assert.equal(isSafeHttpUrl('https://kki.go.id'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
});

test('hydrateStudyState and validateBackupJson handle valid and invalid payloads safely', () => {
  const now = new Date(2026, 11, 19);
  const def = hydrateStudyState(null, now);
  assert.equal(def.language, 'id');
  assert.equal(def.theme, 'light');

  assert.equal(validateBackupJson('not json'), null);
  assert.equal(validateBackupJson('{"foo":"bar"}'), null);

  const valid = validateBackupJson(
    JSON.stringify({
      language: 'en',
      theme: 'dark',
      learnerName: 'Nisa',
      customNotes: [{ id: 'n1', text: 'You got this!', author: 'Friend' }],
      tryoutLogs: [
        { id: 't1', name: 'TO 1', date: '2026-12-12', scorePercent: 74, totalQuestions: 150, weakSystemId: 'nervous', note: '' },
        { id: 'bad', name: 'Bad', date: '2026-12-12', scorePercent: 140, totalQuestions: 150, weakSystemId: 'nervous', note: '' },
      ],
      chapterStatuses: { 'cv-acs': 'green' },
    }),
  );
  assert.ok(valid);
  assert.equal(valid.language, 'en');
  assert.equal(valid.theme, 'dark');
  assert.equal(valid.learnerName, 'Nisa');
  assert.equal(valid.customNotes.length, 1);
  assert.equal(valid.tryoutLogs.length, 1);
  assert.equal(getGreetingKey(8), 'greetingMorning');

  const todayIso = getTodayIsoDate();
  const fullBackup = validateBackupJson(
    JSON.stringify({
      language: 'id',
      chapterStatuses: { 'ob-pe': 'red', 'cv-htn': 'green' },
      flashcardStatuses: { 'fc-light': 'mastered' },
      osceChecks: { 'acs-1': true, 'acs-wu': true },
      errorLogs: [
        { id: 'e1', topic: 'BPPV', systemId: 'nervous', mistakeType: 'management', takeaway: 'Epley maneuver', sourceNote: 'Mini CBT', createdAt: todayIso },
      ],
      dailyPlan: {
        date: todayIso,
        topicIds: ['ob-pe', 'resp-tb'],
        completedIds: { 'ob-pe': true },
        rotationOffset: 1,
      },
      streak: {
        activeDates: [todayIso],
        longestStreak: 5,
        lastCelebratedMilestone: 3,
        lastCelebratedDate: todayIso,
      },
    }),
  );
  assert.ok(fullBackup);
  assert.equal(fullBackup.chapterStatuses['ob-pe'], 'red');
  assert.equal(fullBackup.flashcardStatuses['fc-light'], 'mastered');
  assert.equal(fullBackup.osceChecks['acs-1'], true);
  assert.equal(fullBackup.osceChecks['acs-wu'], true);
  assert.equal(fullBackup.errorLogs.length, 1);
  assert.equal(fullBackup.streak?.longestStreak, 5);
  assert.deepEqual(fullBackup.dailyPlan?.completedIds, { 'ob-pe': true });

  // Default state includes May exam countdown after Feb
  const defaultExtras = getDefaultExtraExams(new Date(2026, 11, 19));
  assert.equal(defaultExtras.length, 1);
  assert.equal(defaultExtras[0].date, '2027-05-15');
  assert.equal(def.extraExams?.[0].date, '2027-05-15');

  // Legacy backups without extraExams migrate cleanly to include May exam
  assert.equal(valid.extraExams?.[0].date, '2027-05-15');

  // Explicit empty array stays empty (user deleted all extra exams)
  const emptied = hydrateStudyState(JSON.stringify({ language: 'id', extraExams: [] }), now);
  assert.deepEqual(emptied.extraExams, []);

  // Custom extra exams round-trip through backup validation
  const withExtras = validateBackupJson(
    JSON.stringify({
      language: 'id',
      chapterStatuses: {},
      extraExams: [
        { id: 'exam-may', label: 'CBT Mei', date: '2027-05-15' },
        { id: 'exam-aug', label: 'OSCE Agustus', date: '2027-08-10' },
      ],
    }),
  );
  assert.ok(withExtras);
  assert.equal(withExtras.extraExams?.length, 2);
  assert.equal(withExtras.extraExams?.[1].label, 'OSCE Agustus');
});

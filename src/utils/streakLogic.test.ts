import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeStreakMetrics,
  createDefaultStreakState,
  mergePomodoroDailyDates,
  normalizeActiveDates,
  recordStudyDate,
} from './streakLogic';

test('computeStreakMetrics returns zero state for empty dates and 7-day strip ending today', () => {
  const metrics = computeStreakMetrics([], '2026-12-19', 0);
  assert.equal(metrics.currentStreak, 0);
  assert.equal(metrics.longestStreak, 0);
  assert.equal(metrics.studiedToday, false);
  assert.equal(metrics.streakAtRisk, false);
  assert.equal(metrics.nextMilestone, 1);
  assert.equal(metrics.last7Days.length, 7);
  assert.equal(metrics.last7Days[6].date, '2026-12-19');
  assert.equal(metrics.last7Days[6].isToday, true);
  assert.equal(metrics.last7Days[0].date, '2026-12-13');
});

test('computeStreakMetrics keeps streak alive when yesterday is active and marks streakAtRisk', () => {
  const metrics = computeStreakMetrics(
    ['2026-12-16', '2026-12-17', '2026-12-18'],
    '2026-12-19',
    0,
  );
  assert.equal(metrics.currentStreak, 3);
  assert.equal(metrics.longestStreak, 3);
  assert.equal(metrics.studiedToday, false);
  assert.equal(metrics.streakAtRisk, true);
  assert.equal(metrics.nextMilestone, 7);
  assert.equal(metrics.activeMilestone, 3);
});

test('computeStreakMetrics resets currentStreak after a missed day while preserving longestStreak', () => {
  const metrics = computeStreakMetrics(
    ['2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13', '2026-12-17'],
    '2026-12-19',
    2,
  );
  assert.equal(metrics.currentStreak, 0);
  assert.equal(metrics.longestStreak, 4);
  assert.equal(metrics.studiedToday, false);
  assert.equal(metrics.streakAtRisk, false);
  assert.deepEqual(metrics.achievedMilestones, [1, 3]);
});

test('recordStudyDate adds today idempotently and detects milestones accurately', () => {
  let state = createDefaultStreakState();
  const day1 = recordStudyDate(state, '2026-12-17');
  assert.equal(day1.isFirstToday, true);
  assert.equal(day1.currentStreak, 1);
  assert.equal(day1.hitMilestone, 1);
  state = day1.nextStreak;

  const day1Repeat = recordStudyDate(state, '2026-12-17');
  assert.equal(day1Repeat.isFirstToday, false);
  assert.equal(day1Repeat.hitMilestone, null);
  assert.equal(day1Repeat.nextStreak.activeDates.length, 1);

  const day2 = recordStudyDate(state, '2026-12-18');
  assert.equal(day2.currentStreak, 2);
  assert.equal(day2.hitMilestone, null);
  state = day2.nextStreak;

  const day3 = recordStudyDate(state, '2026-12-19');
  assert.equal(day3.currentStreak, 3);
  assert.equal(day3.hitMilestone, 3);
  assert.equal(day3.nextStreak.longestStreak, 3);
  assert.equal(day3.nextStreak.lastCelebratedMilestone, 3);
});

test('normalizeActiveDates and mergePomodoroDailyDates deduplicate, validate, and sort', () => {
  assert.deepEqual(
    normalizeActiveDates(['2026-12-03', 'invalid', '2026-12-01', '2026-12-03', '2026-02-31']),
    ['2026-12-01', '2026-12-03'],
  );
  assert.deepEqual(
    mergePomodoroDailyDates(['2026-12-18'], { '2026-12-17': 25, '2026-12-19': 0, 'bad': 50 }),
    ['2026-12-17', '2026-12-18'],
  );
});

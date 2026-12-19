import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { ConfidenceStatus, SyllabusSystem } from '../types/study';
import {
  getRecommendedPlanCount,
  hydrateDailyPlanState,
  pickDailyPlanTopics,
} from './dailyPlanLogic';

const mockSystems: SyllabusSystem[] = [
  {
    id: 'sys-strong',
    number: 1,
    title: { id: 'Kardio', en: 'Cardio' },
    subtitle: 'CV',
    chapters: [
      { id: 'c-1', systemId: 'sys-strong', title: { id: 'HTN', en: 'HTN' }, highYieldNote: { id: '', en: '' }, skdiLevel: '4A' },
      { id: 'c-2', systemId: 'sys-strong', title: { id: 'CHF', en: 'CHF' }, highYieldNote: { id: '', en: '' }, skdiLevel: '3A' },
    ],
  },
  {
    id: 'sys-weak',
    number: 2,
    title: { id: 'Respirasi', en: 'Resp' },
    subtitle: 'Resp',
    chapters: [
      { id: 'r-1', systemId: 'sys-weak', title: { id: 'TB Paru', en: 'TB' }, highYieldNote: { id: '', en: '' }, skdiLevel: '4A' },
      { id: 'r-2', systemId: 'sys-weak', title: { id: 'Asma', en: 'Asthma' }, highYieldNote: { id: '', en: '' }, skdiLevel: '4A' },
    ],
  },
  {
    id: 'sys-mid',
    number: 3,
    title: { id: 'Neurologi', en: 'Neuro' },
    subtitle: 'Neuro',
    chapters: [
      { id: 'n-1', systemId: 'sys-mid', title: { id: 'BPPV', en: 'BPPV' }, highYieldNote: { id: '', en: '' }, skdiLevel: '4A' },
      { id: 'n-2', systemId: 'sys-mid', title: { id: 'Stroke', en: 'Stroke' }, highYieldNote: { id: '', en: '' }, skdiLevel: '3B' },
    ],
  },
  {
    id: 'sys-ob',
    number: 4,
    title: { id: 'Obgyn', en: 'Obgyn' },
    subtitle: 'OB',
    chapters: [
      { id: 'o-1', systemId: 'sys-ob', title: { id: 'Preeklampsia', en: 'Preeclampsia' }, highYieldNote: { id: '', en: '' }, skdiLevel: '3B' },
      { id: 'o-2', systemId: 'sys-ob', title: { id: 'ANC', en: 'ANC' }, highYieldNote: { id: '', en: '' }, skdiLevel: '4A' },
    ],
  },
];

describe('dailyPlanLogic', () => {
  it('picks 3 topics when CBT is close (<=60 days) and 2 when further away', () => {
    assert.equal(getRecommendedPlanCount(14), 3);
    assert.equal(getRecommendedPlanCount(45), 3);
    assert.equal(getRecommendedPlanCount(60), 3);
    assert.equal(getRecommendedPlanCount(90), 2);
    assert.equal(getRecommendedPlanCount(null), 2);
  });

  it('prioritizes red (Baca Ulang) and weakest systems first', () => {
    const statuses: Record<string, ConfidenceStatus> = {
      'c-1': 'green',
      'c-2': 'green',
      'o-1': 'red',
      'r-1': 'amber',
    };
    const picked = pickDailyPlanTopics(mockSystems, statuses, 30, 0);
    assert.equal(picked.length, 3);
    assert.equal(picked[0].chapter.id, 'o-1');
    assert.equal(picked[0].reasonTag, 'red');
    // Distinct systems preserved
    assert.equal(new Set(picked.map((p) => p.system.id)).size, 3);
  });

  it('rotates recommendations when rotationOffset increments', () => {
    const statuses: Record<string, ConfidenceStatus> = {
      'c-1': 'green',
      'o-1': 'red',
    };
    const first = pickDailyPlanTopics(mockSystems, statuses, 30, 0).map((p) => p.chapter.id);
    const second = pickDailyPlanTopics(mockSystems, statuses, 30, 1).map((p) => p.chapter.id);
    assert.notDeepEqual(first, second);
  });

  it('hydrates same-day state and resets completed checks on a new date', () => {
    const same = hydrateDailyPlanState(
      { date: '2026-12-19', topicIds: ['o-1', 'r-1'], completedIds: { 'o-1': true }, rotationOffset: 2 },
      '2026-12-19',
    );
    assert.deepEqual(same.topicIds, ['o-1', 'r-1']);
    assert.equal(same.completedIds['o-1'], true);
    assert.equal(same.rotationOffset, 2);

    const nextDay = hydrateDailyPlanState(
      { date: '2026-12-18', topicIds: ['o-1'], completedIds: { 'o-1': true }, rotationOffset: 2 },
      '2026-12-19',
    );
    assert.equal(nextDay.date, '2026-12-19');
    assert.deepEqual(nextDay.topicIds, []);
    assert.deepEqual(nextDay.completedIds, {});
    assert.equal(nextDay.rotationOffset, 0);
  });
});

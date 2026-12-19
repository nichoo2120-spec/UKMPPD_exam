import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SISTER_FLOW_GREETING,
  SISTER_FLOW_REMINDER_MESSAGES,
  buildSisterFlowContext,
  parseSimpleBold,
} from './sisterFlowLogic';
import { createDefaultState } from './studyLogic';

test('SISTER_FLOW_GREETING introduces Kakak Flow (Sister Flow) warmly in Indonesian only', () => {
  assert.match(SISTER_FLOW_GREETING, /Kakak Flow/);
  assert.match(SISTER_FLOW_GREETING, /Sister Flow/);
  assert.match(SISTER_FLOW_GREETING, /mengawasi/i);
  assert.match(SISTER_FLOW_GREETING, /belajar/i);
  assert.match(SISTER_FLOW_GREETING, /terdistraksi/i);
});

test('reminder messages stay in Indonesian and interpolate context cleanly', () => {
  const tabShort = SISTER_FLOW_REMINDER_MESSAGES.tabReturn(45, 30);
  assert.match(tabShort, /pindah tab/i);
  assert.match(tabShort, /H-30/);

  const tabLong = SISTER_FLOW_REMINDER_MESSAGES.tabReturn(180, 12);
  assert.match(tabLong, /3 menit/);
  assert.match(tabLong, /H-12/);

  const idle = SISTER_FLOW_REMINDER_MESSAGES.idle('Latihan CBT');
  assert.match(idle, /Latihan CBT/);

  const periodicZero = SISTER_FLOW_REMINDER_MESSAGES.periodic(0, 2);
  assert.match(periodicZero, /belum ada sesi fokus/i);

  const periodicActive = SISTER_FLOW_REMINDER_MESSAGES.periodic(50, 1);
  assert.match(periodicActive, /50 menit/);
  assert.match(periodicActive, /1 topik Merah/);
});

test('buildSisterFlowContext captures live active tab, progress, and counts', () => {
  const state = createDefaultState();
  state.learnerName = 'Alya';
  const freshCtx = buildSisterFlowContext(state, 'videos');
  assert.equal(freshCtx.readinessPercent, 0);
  assert.equal(freshCtx.redCount, 0);

  state.chapterStatuses = { 'ob-pe': 'red' };
  const ctx = buildSisterFlowContext(state, 'videos');
  assert.equal(ctx.learnerName, 'Alya');
  assert.equal(ctx.activeTabLabel, 'Video Belajar');
  assert.equal(ctx.totalChapters, 107);
  assert.equal(ctx.redCount, 1);
  assert.equal(ctx.errorLogCount, 2);
  assert.equal(ctx.watchedVideosCount, 0);
});

test('parseSimpleBold safely splits inline bold segments', () => {
  assert.deepEqual(parseSimpleBold('Fokus **STEMI** dan **MgSO4** hari ini'), [
    { text: 'Fokus ', bold: false },
    { text: 'STEMI', bold: true },
    { text: ' dan ', bold: false },
    { text: 'MgSO4', bold: true },
    { text: ' hari ini', bold: false },
  ]);
});

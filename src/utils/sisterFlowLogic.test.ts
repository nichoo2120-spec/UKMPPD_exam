import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterSisterFlowHistory,
  buildSisterFlowContext,
  parseSimpleBold,
} from './sisterFlowLogic';
import { createDefaultState } from './studyLogic';

test('a new chat is empty and legacy unsolicited messages are removed without losing user chats', () => {
  assert.deepEqual(filterSisterFlowHistory([]), []);
  const messages = [
    { id: 'sf-greeting', role: 'assistant' as const, text: 'Sapaan lama' },
    { id: 'sf-rem-1', role: 'assistant' as const, text: 'Pengingat lama' },
    { id: 'old-reminder', role: 'assistant' as const, text: 'Pengingat', isReminder: true },
    { id: 'sf-user-1', role: 'user' as const, text: 'Apa itu CBT?' },
    { id: 'sf-bot-1', role: 'assistant' as const, text: 'CBT adalah ujian berbasis komputer.' },
  ];
  assert.deepEqual(filterSisterFlowHistory(messages), messages.slice(3));
  assert.equal(messages.length, 5);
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

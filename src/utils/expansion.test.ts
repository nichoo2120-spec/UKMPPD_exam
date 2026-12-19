import test from 'node:test';
import assert from 'node:assert/strict';
import { CBT_QUESTION_BANK } from '../data/cbtQuestions';
import { ADDITIONAL_CBT } from '../data/cbtExpansion';
import { OSCE_STATIONS } from '../data/osceStations';
import { ALL_CHAPTERS } from '../data/syllabus';
import { getChapterSkdiLevel } from '../data/clinicalRef';

test('new questions have unique IDs, bilingual options, valid keys and sources', () => {
  assert.equal(new Set(CBT_QUESTION_BANK.map(q => q.id)).size, CBT_QUESTION_BANK.length);
  assert.equal(new Set(CBT_QUESTION_BANK.map(q => q.vignette.id)).size, CBT_QUESTION_BANK.length);
  for (const q of ADDITIONAL_CBT) {
    assert.equal(q.options.length, 5);
    assert.ok(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < 5);
    assert.equal(new Set(q.options.map(o => o.id)).size, 5);
    assert.ok(q.source?.url.startsWith('https://'));
    for (const v of [q.vignette, q.rationale, ...q.options]) assert.ok(v.id.trim() && v.en.trim());
  }
});
test('new OSCE stations and syllabus retain unique IDs and source links', () => {
  assert.equal(new Set(ALL_CHAPTERS.map(c => c.id)).size, ALL_CHAPTERS.length);
  assert.equal(new Set(OSCE_STATIONS.map(s => s.id)).size, OSCE_STATIONS.length);
  const items = OSCE_STATIONS.flatMap(s => s.checklist);
  assert.equal(new Set(items.map(i => i.id)).size, items.length);
  for (const s of OSCE_STATIONS.filter(s => s.id.startsWith('osce-exp-'))) assert.ok(s.source?.url.startsWith('https://'));
});
test('verified disease labels are not inferred from prefixes or mixed topics', () => {
  assert.equal(getChapterSkdiLevel('end-dm'), '4A');
  assert.equal(getChapterSkdiLevel('end-dka'), '3B');
  assert.equal(getChapterSkdiLevel('hem-dengue'), '4A');
  assert.equal(getChapterSkdiLevel('hem-dss'), '3B');
  assert.equal(getChapterSkdiLevel('ren-aki'), '2');
  assert.equal(getChapterSkdiLevel('ob-pe'), '3B');
  assert.equal(getChapterSkdiLevel('cv-arrhythmia'), 'mixed');
  assert.equal(getChapterSkdiLevel('cv-htn-unknown'), 'mixed');
});

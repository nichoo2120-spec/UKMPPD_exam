import test from 'node:test';
import assert from 'node:assert/strict';
import { CBT_QUESTION_BANK } from '../data/cbtQuestions';
import { OSCE_STATIONS } from '../data/osceStations';
import { CLINICAL_LIBRARY } from '../data/clinicalLibrary';
import { CLINICAL_QUESTIONS } from '../data/clinicalQuestions';
import { HIGH_YIELD_FLASHCARDS } from '../data/flashcards';
import { SYLLABUS_SYSTEMS } from '../data/syllabus';
import { parseCbtSession } from './cbtSession';
test('clinical library, expanded bank, OSCE and flashcards have valid IDs and references',()=>{
 assert.equal(CLINICAL_LIBRARY.length,14);
 assert.equal(CLINICAL_QUESTIONS.length,42);
 assert.equal(CBT_QUESTION_BANK.length,102);
 assert.equal(OSCE_STATIONS.length,26);
 assert.equal(new Set(OSCE_STATIONS.map(s=>s.code)).size,26);
 assert.equal(new Set(HIGH_YIELD_FLASHCARDS.map(c=>c.id)).size,HIGH_YIELD_FLASHCARDS.length);
 for(const q of CBT_QUESTION_BANK) {
  assert.ok(SYLLABUS_SYSTEMS.some(s=>s.id===q.systemId));
  assert.equal(q.options.length,5);
  assert.equal(new Set(q.options.map(o=>o.id)).size,5);
  assert.ok(q.correctIndex>=0&&q.correctIndex<5);
 }
 for(const ch of CLINICAL_LIBRARY){assert.ok(ch.source.url.startsWith('https://'));assert.equal(ch.checks.length,3);}
 for(const q of CLINICAL_QUESTIONS)assert.ok(q.source?.url.startsWith('https://'));
});
test('CBT resume preserves deck, current index, answers, flags and saved state',()=>{
 const ids=CBT_QUESTION_BANK.slice(0,5).map(q=>q.id);
 const session={phase:'running',ids,idx:2,answers:{[ids[0]]:4},flagged:{[ids[2]]:true},sentToLog:{},timed:true,deadline:Date.now()+10000,saved:false};
 assert.deepEqual(parseCbtSession(JSON.stringify(session),CBT_QUESTION_BANK),session);
 assert.equal(parseCbtSession(JSON.stringify({...session,deadline:Date.now()-1}),CBT_QUESTION_BANK)?.phase,'summary');
 assert.equal(parseCbtSession(JSON.stringify({...session,timed:false,deadline:0}),CBT_QUESTION_BANK)?.phase,'running');
 assert.equal(parseCbtSession(JSON.stringify({...session,ids:['bogus']}),CBT_QUESTION_BANK),null);
 assert.equal(parseCbtSession(JSON.stringify({...session,idx:99}),CBT_QUESTION_BANK),null);
});

import type { CbtQuestion } from '../types/study';
import { CLINICAL_LIBRARY } from './clinicalLibrary';
const b = (id: string) => ({ id, en: id });
// Stable deterministic choice ordering, with each answer in a different position.
export const CLINICAL_QUESTIONS: CbtQuestion[] = CLINICAL_LIBRARY.flatMap((chapter, ci) => chapter.checks.map((check, qi) => {
  const [prompt, correct, a, c, d, e, rationale] = check;
  const correctIndex = (ci + qi * 2) % 5;
  const options = [a,c,d,e]; options.splice(correctIndex,0,correct);
  return {
    id: 'q-clinical-' + chapter.id + '-' + (qi + 1), systemId: chapter.systemId,
    vignette: b(prompt), options: options.map(b) as CbtQuestion['options'],
    correctIndex, rationale: b(rationale), source: chapter.source, mistakeHint: 'concept',
  };
}));

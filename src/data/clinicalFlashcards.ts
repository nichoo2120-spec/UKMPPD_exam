import type { FlashcardItem } from '../types/study';
import { CLINICAL_LIBRARY } from './clinicalLibrary';
const b=(id:string)=>({id,en:id});
export const CLINICAL_FLASHCARDS:FlashcardItem[]=CLINICAL_LIBRARY.map(ch=>({
 id:'fc-clinical-'+ch.id,systemId:ch.systemId,title:b(ch.title),
 prompt:b('Apa jebakan klinis penting pada topik ini?'),answer:b(ch.trap),
 memoryTip:b(ch.source.label+' — Baca bab Perpustakaan klinis untuk sumber lengkap.'),
}));

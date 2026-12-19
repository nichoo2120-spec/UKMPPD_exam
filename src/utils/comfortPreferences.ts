export interface ReadingPreferences { warm: boolean; large: boolean }
export const PREFERENCES_KEY='ukmppd_reading_preferences_v1';
export function loadReadingPreferences():ReadingPreferences {
 try{const p=JSON.parse(localStorage.getItem(PREFERENCES_KEY)??'null');return {warm:p?.warm===true,large:p?.large===true};}catch{return {warm:false,large:false};}
}

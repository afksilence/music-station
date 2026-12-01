import type { Activity, Mood } from '../types';

export const MOOD_LABELS: Record<Mood | 'any', string> = {
  any: 'любое настроение',
  happy: 'весёлое',
  energetic: 'энергичное',
  chill: 'спокойное',
  sad: 'грустное',
  focus: 'сосредоточенное',
  romantic: 'романтичное',
  dark: 'мрачное',
};

export const ACTIVITY_LABELS: Record<Activity | 'any', string> = {
  any: 'любое занятие',
  workout: 'тренировка',
  study: 'учёба / работа',
  drive: 'в дороге',
  party: 'вечеринка',
  relax: 'отдых',
  night: 'ночная прогулка',
};

export const GENRE_LABELS: Record<string, string> = {
  pop: 'Pop', rock: 'Rock', electronic: 'Electronic', hiphop: 'Hip-hop', indie: 'Indie',
  rnb: 'R&B', alternative: 'Alternative', metal: 'Metal', punk: 'Punk', jazz: 'Jazz',
  classical: 'Classical', blues: 'Blues', soul: 'Soul', funk: 'Funk', disco: 'Disco',
  house: 'House', techno: 'Techno', ambient: 'Ambient', reggae: 'Reggae', country: 'Country',
  folk: 'Folk', latin: 'Latin', kpop: 'K-Pop', soundtrack: 'Soundtrack', chanson: 'Шансон',
};

export const MOOD_OPTIONS: Array<Mood | 'any'> = ['any', 'happy', 'energetic', 'chill', 'sad', 'focus', 'romantic', 'dark'];
export const ACTIVITY_OPTIONS: Array<Activity | 'any'> = ['any', 'workout', 'study', 'drive', 'party', 'relax', 'night'];

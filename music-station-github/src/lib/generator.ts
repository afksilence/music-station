import { TRACKS } from '../data/tracks';
import { ACTIVITY_LABELS, GENRE_LABELS, MOOD_LABELS } from './constants';
import { enrichTrack } from './itunes';
import type { EnrichedTrack, Filters, Language, Track, VibeAnalysis } from '../types';

interface VibeKeyword {
  re: RegExp;
  moods: VibeAnalysis['moods'];
  activities: VibeAnalysis['activities'];
  genres: string[];
  label: string;
}

const VIBE_KEYWORDS: VibeKeyword[] = [
  { re: /дожд|rain|пасмур|уют/i, moods: ['chill', 'sad'], activities: ['relax', 'night'], genres: ['indie', 'rnb', 'jazz', 'ambient'], label: 'дождливый уют' },
  { re: /ноч|night|поздн/i, moods: ['dark', 'chill'], activities: ['night', 'drive'], genres: ['electronic', 'rnb', 'ambient', 'techno'], label: 'ночной вайб' },
  { re: /дорог|машин|drive/i, moods: ['energetic', 'chill'], activities: ['drive'], genres: ['rock', 'pop', 'electronic', 'chanson'], label: 'в дорогу' },
  { re: /спорт|зал|трен|бег/i, moods: ['energetic'], activities: ['workout'], genres: ['hiphop', 'rock', 'electronic', 'metal', 'techno'], label: 'энергия для движения' },
  { re: /учеб|работ|фокус|концент/i, moods: ['focus', 'chill'], activities: ['study'], genres: ['electronic', 'indie', 'ambient', 'classical', 'jazz'], label: 'фокус' },
  { re: /вечерин|party|танц/i, moods: ['happy', 'energetic'], activities: ['party'], genres: ['pop', 'electronic', 'hiphop', 'house', 'disco', 'latin', 'kpop'], label: 'вечеринка' },
  { re: /роман|любов|date/i, moods: ['romantic', 'chill'], activities: ['relax', 'night'], genres: ['rnb', 'pop', 'indie', 'soul', 'jazz'], label: 'романтика' },
  { re: /груст|печал|sad/i, moods: ['sad', 'chill'], activities: ['relax', 'night'], genres: ['indie', 'pop', 'rnb', 'blues', 'chanson'], label: 'грустное настроение' },
  { re: /зл|агрес|жестк/i, moods: ['dark', 'energetic'], activities: ['workout'], genres: ['rock', 'hiphop', 'metal', 'punk'], label: 'жёсткий драйв' },
  { re: /спокой|тих|расслаб/i, moods: ['chill', 'focus'], activities: ['relax', 'study'], genres: ['electronic', 'indie', 'rnb', 'ambient', 'classical', 'folk'], label: 'спокойствие' },
];

export function analyzeVibe(text: string): VibeAnalysis {
  const query = text.trim();
  if (!query) return { text: '', moods: [], activities: [], genres: [], labels: [] };
  const moods = new Set<VibeAnalysis['moods'][number]>();
  const activities = new Set<VibeAnalysis['activities'][number]>();
  const genres = new Set<string>();
  const labels: string[] = [];
  VIBE_KEYWORDS.forEach((keyword) => {
    if (!keyword.re.test(query)) return;
    keyword.moods.forEach((mood) => moods.add(mood));
    keyword.activities.forEach((activity) => activities.add(activity));
    keyword.genres.forEach((genre) => genres.add(genre));
    labels.push(keyword.label);
  });
  return { text: query, moods: [...moods], activities: [...activities], genres: [...genres], labels: [...new Set(labels)] };
}

export function mulberry32(seed: number): () => number {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function trackKey(track: Track): string {
  return `${track.artist}|${track.title}`;
}

export function langOf(track: Track): Language {
  return /[\u0400-\u04FF]/.test(`${track.title} ${track.artist}`) ? 'ru' : 'foreign';
}

export function matchesDecade(year: number, decade: Filters['decade']): boolean {
  if (decade === 'any') return true;
  if (!year) return false;
  if (decade === 'old') return year < 2000;
  return year >= Number(decade) && year < Number(decade) + 10;
}

export function scoreTrack(track: Track, filters: Filters, vibe: VibeAnalysis): number {
  let score = 0;
  if (filters.genres.includes(track.genre)) score += 3;
  if (filters.mood !== 'any' && track.moods.includes(filters.mood)) score += 4;
  if (filters.activity !== 'any' && track.activities.includes(filters.activity)) score += 4;
  if (filters.mood === 'focus' && track.energy <= 5) score += 1;
  if (filters.mood === 'energetic' && track.energy >= 7) score += 1;
  if (filters.mood === 'chill' && track.energy <= 5) score += 1;
  if (vibe.moods.some((mood) => track.moods.includes(mood))) score += 2;
  if (vibe.activities.some((activity) => track.activities.includes(activity))) score += 2;
  if (vibe.genres.includes(track.genre)) score += 1.5;
  return score;
}

export function reasonFor(track: Track, filters: Filters, vibe: VibeAnalysis): string {
  const parts: string[] = [];
  if (filters.mood !== 'any' && track.moods.includes(filters.mood)) parts.push(`настроение «${MOOD_LABELS[filters.mood]}»`);
  if (filters.activity !== 'any' && track.activities.includes(filters.activity)) parts.push(`сценарий «${ACTIVITY_LABELS[filters.activity]}»`);
  if (vibe.labels.length) parts.push(`откликается на вайб: ${vibe.labels.join(', ')}`);
  if (!parts.length) parts.push(`вписывается в выбранный микс жанров (${GENRE_LABELS[track.genre] ?? track.genre})`);
  const first = parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
  return `${first}${parts.length > 1 ? '; ' + parts.slice(1).join('; ') : ''}. ${track.why}`;
}

export function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) hash = (hash * 31 + value.charCodeAt(i)) | 0;
  return Math.abs(hash);
}

export function coverOf(track: Track): string {
  const hash = hashString(`${track.title}${track.artist}`);
  const a = 190 + (hash % 50);
  const b = (a + 24 + (hash % 20)) % 360;
  const c = (b + 18) % 360;
  return `linear-gradient(${135 + (hash % 30)}deg, hsl(${a} 32% 50%), hsl(${b} 28% 40%) 55%, hsl(${c} 24% 32%))`;
}

export function initials(track: Track): string {
  return (track.title || '?').slice(0, 1).toUpperCase();
}

interface GenerateOptions {
  cancelled?: () => boolean;
  onProgress?: (tracks: EnrichedTrack[]) => void;
}

export async function buildPlaylist(filters: Filters, seed: number, options: GenerateOptions = {}): Promise<EnrichedTrack[]> {
  const vibe = analyzeVibe(filters.vibe);
  const rng = mulberry32(seed);
  const pool = TRACKS
    .filter((track) => filters.genres.includes(track.genre) && (filters.lang === 'any' || langOf(track) === filters.lang))
    .map((track) => ({ track, score: scoreTrack(track, filters, vibe) + rng() * 0.4 }))
    .sort((a, b) => b.score - a.score);

  const picked: EnrichedTrack[] = [];
  const used = new Set<string>();
  const artistCount: Record<string, number> = {};
  const scanLimit = filters.decade === 'any' ? filters.length * 5 : Math.min(pool.length, filters.length * 20);
  const batchSize = 4;
  let index = 0;

  while (picked.length < filters.length && index < pool.length && index < scanLimit) {
    if (options.cancelled?.()) return picked;
    const batch = pool.slice(index, index + batchSize);
    index += batchSize;
    const infos = await Promise.all(batch.map(async ({ track }) => ({ track, info: await enrichTrack(track) })));
    if (options.cancelled?.()) return picked;

    for (const { track, info } of infos) {
      if (picked.length >= filters.length) break;
      if (used.has(track.title) || !info.found || !info.previewUrl) continue;
      if (!matchesDecade(info.year, filters.decade)) continue;
      if ((artistCount[track.artist] ?? 0) >= 2) continue;
      picked.push({
        ...track,
        lang: langOf(track),
        year: info.year,
        artworkUrl: info.artworkUrl,
        previewUrl: info.previewUrl,
        itunesUrl: info.itunesUrl,
      });
      used.add(track.title);
      artistCount[track.artist] = (artistCount[track.artist] ?? 0) + 1;
    }
    options.onProgress?.([...picked]);
  }
  return picked;
}

export async function findContrastTrack(current: EnrichedTrack[], filters: Filters): Promise<EnrichedTrack | null> {
  if (!current.length) return null;
  const avg = current.reduce((sum, track) => sum + track.energy, 0) / current.length;
  const wantHigh = avg < 6;
  const existing = new Set(current.map(trackKey));

  // Сначала ищем внутри текущих фильтров, затем постепенно их ослабляем —
  // иначе при узком жанре контрастного трека просто не находится.
  const passes = [
    { genres: filters.genres, lang: filters.lang, decade: filters.decade },
    { genres: filters.genres, lang: 'any' as const, decade: 'any' as const },
    { genres: Object.keys(GENRE_LABELS), lang: 'any' as const, decade: 'any' as const },
  ];

  for (const pass of passes) {
    const candidates = TRACKS.filter((track) =>
      pass.genres.includes(track.genre)
      && (pass.lang === 'any' || langOf(track) === pass.lang)
      && !existing.has(trackKey(track))
      && (wantHigh ? track.energy >= 8 : track.energy <= 4));
    const shuffled = [...candidates].sort(() => Math.random() - 0.5).slice(0, 24);
    for (const track of shuffled) {
      const info = await enrichTrack(track);
      if (!info.previewUrl || !matchesDecade(info.year, pass.decade)) continue;
      return {
        ...track,
        lang: langOf(track),
        year: info.year,
        artworkUrl: info.artworkUrl,
        previewUrl: info.previewUrl,
        itunesUrl: info.itunesUrl,
      };
    }
  }
  return null;
}

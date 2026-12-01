export type Mood = 'happy' | 'energetic' | 'chill' | 'sad' | 'focus' | 'romantic' | 'dark';
export type Activity = 'workout' | 'study' | 'drive' | 'party' | 'relax' | 'night';
export type Language = 'ru' | 'foreign';

export interface Track {
  title: string;
  artist: string;
  genre: string;
  moods: Mood[];
  activities: Activity[];
  energy: number;
  why: string;
}

export interface EnrichedTrack extends Track {
  lang: Language;
  year: number;
  artworkUrl: string;
  previewUrl: string;
  itunesUrl: string;
}

export interface ItunesInfo {
  artworkUrl: string;
  previewUrl: string;
  itunesUrl: string;
  year: number;
  found: boolean;
}

export interface Filters {
  mood: Mood | 'any';
  activity: Activity | 'any';
  lang: Language | 'any';
  decade: 'any' | 'old' | '2000' | '2010' | '2020';
  genres: string[];
  vibe: string;
  length: number;
}

export interface VibeAnalysis {
  text: string;
  moods: Mood[];
  activities: Activity[];
  genres: string[];
  labels: string[];
}

export interface StreamStation {
  id: string;
  name: string;
  description: string;
  genre: string;
  url: string;
}

export type PlayerMode = 'idle' | 'preview' | 'stream';

export interface PlayerState {
  mode: PlayerMode;
  playing: boolean;
  title: string;
  artist: string;
  cover: string;
  progress: number;
  duration: number;
  volume: number;
  buffering: boolean;
}

export interface PlaylistMetrics {
  energies: number[];
  avg: number;
  min: number;
  max: number;
  jumps: Array<{ i: number; d: number }>;
  moodCount: Record<string, number>;
  genreCount: Record<string, number>;
  variety: number;
  flow: number;
}

export type SuggestionAction = 'balance' | 'contrast';

export interface Suggestion {
  id: string;
  icon: string;
  text: string;
  action: SuggestionAction;
}

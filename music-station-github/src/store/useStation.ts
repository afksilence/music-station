import { create } from 'zustand';
import { balanceOrder } from '../lib/analyzer';
import { buildPlaylist, findContrastTrack } from '../lib/generator';
import { player } from '../lib/player';
import type { EnrichedTrack, Filters, PlayerState, StreamStation } from '../types';

const FILTERS_KEY = 'ms_filters_v1';

const defaultFilters: Filters = {
  mood: 'any',
  activity: 'any',
  lang: 'any',
  decade: 'any',
  genres: ['pop', 'rock', 'electronic', 'hiphop', 'indie', 'rnb', 'alternative', 'metal', 'punk', 'jazz', 'classical', 'blues', 'soul', 'funk', 'disco', 'house', 'techno', 'ambient', 'reggae', 'country', 'folk', 'latin', 'kpop', 'soundtrack', 'chanson'],
  vibe: '',
  length: 8,
};

function loadFilters(): Filters {
  try {
    const raw = localStorage.getItem(FILTERS_KEY);
    if (!raw) return defaultFilters;
    return { ...defaultFilters, ...(JSON.parse(raw) as Partial<Filters>) };
  } catch {
    return defaultFilters;
  }
}

function saveFilters(filters: Filters): void {
  try {
    localStorage.setItem(FILTERS_KEY, JSON.stringify(filters));
  } catch {
    /* храним в памяти */
  }
}

interface StationStore {
  filters: Filters;
  tracks: EnrichedTrack[];
  spotlight: number;
  loading: boolean;
  status: string;
  seed: number;
  player: PlayerState;
  activeStream: string | null;
  setFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  toggleGenre: (genre: string) => void;
  onlyGenre: (genre: string) => void;
  allGenres: () => void;
  clearGenres: () => void;
  generate: (newSeed?: boolean) => Promise<void>;
  balance: () => void;
  contrast: () => Promise<void>;
  setSpotlight: (index: number) => void;
  playTrack: (index: number) => void;
  playStream: (station: StreamStation) => void;
  togglePlayer: () => void;
  seek: (percent: number) => void;
  setVolume: (value: number) => void;
  stopPlayer: () => void;
}

let generation = 0;

export const useStation = create<StationStore>((set, get) => ({
  filters: loadFilters(),
  tracks: [],
  spotlight: 0,
  loading: false,
  status: '',
  seed: Date.now(),
  player: { ...player.state },
  activeStream: null,

  setFilter: (key, value) => {
    const filters = { ...get().filters, [key]: value };
    saveFilters(filters);
    set({ filters });
  },

  toggleGenre: (genre) => {
    const current = get().filters.genres;
    const genres = current.includes(genre) ? current.filter((item) => item !== genre) : [...current, genre];
    get().setFilter('genres', genres);
  },

  onlyGenre: (genre) => get().setFilter('genres', [genre]),
  allGenres: () => get().setFilter('genres', [...defaultFilters.genres]),
  clearGenres: () => get().setFilter('genres', []),

  generate: async (newSeed = false) => {
    const filters = get().filters;
    if (!filters.genres.length) {
      generation += 1;
      set({ tracks: [], status: 'Выбери хотя бы один жанр, чтобы собрать плейлист.', loading: false });
      return;
    }
    const token = ++generation;
    const seed = newSeed ? get().seed + 1 : Date.now();
    set({ loading: true, tracks: [], spotlight: 0, seed, status: 'Подбираю треки и проверяю превью…' });
    const tracks = await buildPlaylist(filters, seed, {
      cancelled: () => generation !== token,
      onProgress: (partial) => {
        if (generation === token) set({ tracks: partial });
      },
    });
    if (generation !== token) return;
    set({
      tracks,
      loading: false,
      status: tracks.length ? '' : 'Не нашлось треков с превью для этих фильтров — попробуй другие настройки.',
    });
  },

  balance: () => {
    set((state) => ({ tracks: balanceOrder(state.tracks), spotlight: 0, status: 'Порядок выровнен по энергии.' }));
  },

  contrast: async () => {
    const { tracks, filters } = get();
    if (!tracks.length) return;
    const token = generation;
    set({ status: 'Ищу контрастный трек…' });
    const found = await findContrastTrack(tracks, filters);
    if (token !== generation || !found) {
      if (token === generation) set({ status: 'Не нашёл трек с превью для контраста.' });
      return;
    }
    const next = tracks.length >= 12 ? [...tracks.slice(1), found] : [...tracks, found];
    set({ tracks: next, spotlight: next.length - 1, status: 'Добавил контрастный трек.' });
  },

  setSpotlight: (index) => set({ spotlight: index }),

  playTrack: (index) => {
    const track = get().tracks[index];
    if (!track?.previewUrl) return;
    set({ spotlight: index, activeStream: null });
    player.playTrack(track);
  },

  playStream: (station) => {
    set({ activeStream: station.id });
    player.playStream(station);
  },

  togglePlayer: () => player.toggle(),
  seek: (percent) => player.seek(percent),
  setVolume: (value) => player.setVolume(value),
  stopPlayer: () => {
    player.stop();
    set({ activeStream: null });
  },
}));

import type { ItunesInfo, Track } from '../types';

const CACHE_KEY = 'ms_itunes_cache_v1';
type Cache = Record<string, ItunesInfo>;

function loadCache(): Cache {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as Cache) : {};
  } catch {
    return {};
  }
}

const cache: Cache = loadCache();
const inflight = new Map<string, Promise<ItunesInfo>>();

function saveCache(): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    /* приватный режим или переполнение — работаем без постоянного кэша */
  }
}

function artUrl(url: string | undefined, size = 300): string {
  return url ? url.replace(/\/\d+x\d+bb\./, `/${size}x${size}bb.`) : '';
}

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
}

export async function enrichTrack(track: Track): Promise<ItunesInfo> {
  const key = `${track.artist}|${track.title}`;
  const cached = cache[key];
  if (cached) return cached;
  const pending = inflight.get(key);
  if (pending) return pending;

  const request = (async (): Promise<ItunesInfo> => {
    const term = encodeURIComponent(`${track.artist} ${track.title}`);
    try {
      const response = await fetch(`https://itunes.apple.com/search?term=${term}&media=music&entity=song&limit=5`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = (await response.json()) as { results?: Array<Record<string, unknown>> };
      const items = data.results ?? [];
      const wantedTitle = normalize(track.title);
      const wantedArtist = normalize(track.artist).split(/\s+/)[0];
      const hit =
        items.find((item) => normalize(String(item.trackName ?? '')).includes(wantedTitle)
          && normalize(String(item.artistName ?? '')).includes(wantedArtist))
        ?? items.find((item) => normalize(String(item.trackName ?? '')).includes(wantedTitle))
        ?? items[0];

      if (!hit) {
        const empty: ItunesInfo = { artworkUrl: '', previewUrl: '', itunesUrl: '', year: 0, found: false };
        cache[key] = empty;
        saveCache();
        return empty;
      }

      const info: ItunesInfo = {
        artworkUrl: artUrl(typeof hit.artworkUrl100 === 'string' ? hit.artworkUrl100 : ''),
        previewUrl: typeof hit.previewUrl === 'string' ? hit.previewUrl : '',
        itunesUrl: typeof hit.trackViewUrl === 'string' ? hit.trackViewUrl : '',
        year: hit.releaseDate ? Number(String(hit.releaseDate).slice(0, 4)) || 0 : 0,
        found: true,
      };
      cache[key] = info;
      saveCache();
      return info;
    } catch {
      const empty: ItunesInfo = { artworkUrl: '', previewUrl: '', itunesUrl: '', year: 0, found: false };
      cache[key] = empty;
      saveCache();
      return empty;
    }
  })();

  inflight.set(key, request);
  try {
    return await request;
  } finally {
    inflight.delete(key);
  }
}

export function cacheSize(): number {
  return Object.keys(cache).length;
}

export function clearCache(): void {
  Object.keys(cache).forEach((key) => delete cache[key]);
  saveCache();
}

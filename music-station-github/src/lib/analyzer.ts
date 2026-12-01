import type { EnrichedTrack, PlaylistMetrics, Suggestion } from '../types';

export function analyzePlaylist(tracks: EnrichedTrack[]): PlaylistMetrics | null {
  if (!tracks.length) return null;
  const energies = tracks.map((track) => Number(track.energy) || 5);
  const avg = energies.reduce((sum, value) => sum + value, 0) / energies.length;
  const min = Math.min(...energies);
  const max = Math.max(...energies);
  const jumps: Array<{ i: number; d: number }> = [];
  for (let i = 0; i < energies.length - 1; i += 1) {
    const delta = Math.abs(energies[i + 1] - energies[i]);
    if (delta >= 4) jumps.push({ i, d: delta });
  }

  const moodCount: Record<string, number> = {};
  const genreCount: Record<string, number> = {};
  tracks.forEach((track) => {
    const mood = track.moods[0] ?? 'any';
    moodCount[mood] = (moodCount[mood] ?? 0) + 1;
    genreCount[track.genre] = (genreCount[track.genre] ?? 0) + 1;
  });

  const variety = Object.keys(genreCount).length;
  let flow = 100 - jumps.reduce((sum, jump) => sum + Math.min(jump.d * 3, 18), 0);
  if (avg >= 6 && energies[energies.length - 1] < 6) flow -= 12;
  if (variety <= 2) flow -= 10;
  flow = Math.max(0, Math.min(100, Math.round(flow)));

  return { energies, avg, min, max, jumps, moodCount, genreCount, variety, flow };
}

export function topEntries(counts: Record<string, number>): Array<[string, number]> {
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
}

export function suggestionsFor(metrics: PlaylistMetrics, tracks: EnrichedTrack[]): Suggestion[] {
  const tips: Suggestion[] = [];
  if (metrics.jumps.length) {
    const jump = metrics.jumps[0];
    tips.push({
      id: 'jump',
      icon: '↯',
      text: `Резкий перепад между треками ${jump.i + 1} и ${jump.i + 2} — разница ${jump.d} уровня.`,
      action: 'balance',
    });
  }
  if (metrics.avg >= 6 && metrics.energies[metrics.energies.length - 1] < 6) {
    tips.push({
      id: 'ending',
      icon: '↗',
      text: 'Финал проседает после энергичного начала — лучше закончить на подъёме.',
      action: 'balance',
    });
  }
  if (metrics.max - metrics.min < 3) {
    tips.push({ id: 'flat', icon: '◐', text: 'Энергия почти не меняется — плейлисту не хватает контраста.', action: 'contrast' });
  }
  const topGenre = topEntries(metrics.genreCount)[0];
  if (topGenre && topGenre[1] / tracks.length >= 0.5 && metrics.variety > 1) {
    tips.push({
      id: 'genre',
      icon: '♪',
      text: `Больше половины плейлиста — один жанр. Разбавим другим звучанием.`,
      action: 'contrast',
    });
  }
  return tips;
}

export function balanceOrder(tracks: EnrichedTrack[]): EnrichedTrack[] {
  return [...tracks].sort((a, b) => a.energy - b.energy);
}

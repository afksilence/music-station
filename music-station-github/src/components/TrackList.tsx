import { GENRE_LABELS } from '../lib/constants';
import { coverOf, initials } from '../lib/generator';
import { useStation } from '../store/useStation';
import type { EnrichedTrack } from '../types';

function TrackRow({ track, index }: { track: EnrichedTrack; index: number }) {
  const spotlight = useStation((state) => state.spotlight);
  const setSpotlight = useStation((state) => state.setSpotlight);
  const playTrack = useStation((state) => state.playTrack);
  const playerState = useStation((state) => state.player);
  const isPlaying = playerState.mode === 'preview' && playerState.title === track.title && playerState.artist === track.artist;

  return (
    <div className={`track-row ${spotlight === index ? 'focused' : ''}`} onClick={() => setSpotlight(index)}>
      <span className="track-index">{String(index + 1).padStart(2, '0')}</span>
      <div className="track-thumb" style={{ background: track.artworkUrl ? `url("${track.artworkUrl}") center/cover no-repeat` : coverOf(track) }}>
        {!track.artworkUrl && initials(track)}
      </div>
      <div className="track-info">
        <div className="track-title">{track.title}</div>
        <div className="track-meta">{track.artist} · {GENRE_LABELS[track.genre] ?? track.genre} · {track.energy}/10{track.year ? ` · ${track.year}` : ''}</div>
      </div>
      <button type="button" className={`play-small ${isPlaying ? 'active' : ''}`} title="Слушать превью"
        onClick={(event) => { event.stopPropagation(); playTrack(index); }}>
        {isPlaying && playerState.playing ? '⏸' : '▶'}
      </button>
    </div>
  );
}

export function TrackList() {
  const tracks = useStation((state) => state.tracks);
  const loading = useStation((state) => state.loading);

  return (
    <section className="card tracklist">
      <div className="section-head">
        <div><h2>Треки</h2><p className="hint">Клик — поставить в центр, кнопка ▶ — послушать 30 секунд.</p></div>
        <span className="pill soft">{tracks.length}</span>
      </div>
      {tracks.length ? (
        <div className="track-rows">
          {tracks.map((track, index) => <TrackRow key={`${track.artist}|${track.title}`} track={track} index={index} />)}
        </div>
      ) : (
        <div className="empty">
          {loading ? 'Подбираю треки с рабочими превью…' : 'Пока пусто. Нажми «Собрать плейлист» выше.'}
        </div>
      )}
    </section>
  );
}

import { GENRE_LABELS } from '../lib/constants';
import { coverOf, initials } from '../lib/generator';
import { useStation } from '../store/useStation';

export function Spotlight() {
  const tracks = useStation((state) => state.tracks);
  const index = useStation((state) => state.spotlight);
  const setSpotlight = useStation((state) => state.setSpotlight);
  const playTrack = useStation((state) => state.playTrack);
  const loading = useStation((state) => state.loading);

  const track = tracks[index];

  if (!track) {
    return (
      <section className="card spotlight empty-spotlight">
        <div className="empty-mark">♪</div>
        <h2>Здесь появится «Сейчас в центре»</h2>
        <p className="hint">Нажми «Собрать плейлист» — и первая найденная песня будет показана крупно.</p>
      </section>
    );
  }

  return (
    <section className="card spotlight">
      <div className="spotlight-cover" style={{ background: track.artworkUrl ? `url("${track.artworkUrl}") center/cover no-repeat` : coverOf(track) }}>
        {!track.artworkUrl && <span>{initials(track)}</span>}
        <button type="button" className="cover-play" onClick={() => playTrack(index)} title="Слушать превью">▶</button>
      </div>
      <div className="spotlight-body">
        <span className="eyebrow"><span className="dot" />Сейчас в центре</span>
        <h2 title={track.title}>{track.title}</h2>
        <p className="spotlight-artist">{track.artist}</p>
        <div className="tags">
          <span className="tag">{GENRE_LABELS[track.genre] ?? track.genre}</span>
          <span className="tag">энергия {track.energy}/10</span>
          <span className="tag">{track.lang === 'ru' ? 'русский' : 'иностранный'}</span>
          {track.year > 0 && <span className="tag">{track.year}</span>}
        </div>
        <p className="why"><strong>Почему:</strong> {track.why}</p>
        <div className="spotlight-links">
          <a className="link" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${track.artist} ${track.title}`)}`} target="_blank" rel="noopener noreferrer">YouTube</a>
          <a className="link" href={`https://open.spotify.com/search/${encodeURIComponent(`${track.artist} ${track.title}`)}`} target="_blank" rel="noopener noreferrer">Spotify</a>
          {track.itunesUrl && <a className="link" href={track.itunesUrl} target="_blank" rel="noopener noreferrer">Apple Music</a>}
        </div>
      </div>
      <div className="spotlight-nav">
        <button type="button" className="icon-btn" disabled={index === 0} onClick={() => setSpotlight(index - 1)} title="Предыдущий трек">‹</button>
        <span className="counter">{tracks.length ? index + 1 : 0} / {tracks.length}</span>
        <button type="button" className="icon-btn" disabled={index >= tracks.length - 1} onClick={() => setSpotlight(index + 1)} title="Следующий трек">›</button>
        {loading && <span className="pill soft">обновляю…</span>}
      </div>
    </section>
  );
}

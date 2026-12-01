import { useMemo, useState } from 'react';
import { STREAMS } from '../data/streams';
import { useStation } from '../store/useStation';

export function Streams() {
  const activeStream = useStation((state) => state.activeStream);
  const playStream = useStation((state) => state.playStream);
  const playerState = useStation((state) => state.player);
  const [query, setQuery] = useState('');

  const stations = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return STREAMS;
    return STREAMS.filter((station) =>
      `${station.name} ${station.description} ${station.genre}`.toLowerCase().includes(needle));
  }, [query]);

  return (
    <section className="card streams">
      <div className="section-head">
        <div><h2>Интернет-потоки</h2><p className="hint">Непрерывный эфир, не 30-секундные превью. Нужна сеть.</p></div>
        <span className="pill soft">{STREAMS.length} станций</span>
      </div>
      <div className="stream-search">
        <input type="text" value={query} placeholder="Найти станцию или жанр" onChange={(event) => setQuery(event.target.value)} />
      </div>
      <div className="stream-grid">
        {stations.map((station) => {
          const active = activeStream === station.id;
          return (
            <button type="button" className={`stream-card ${active ? 'active' : ''}`} key={station.id}
              onClick={() => playStream(station)}>
              <span className="stream-icon">{active && playerState.playing ? '◉' : '▶'}</span>
              <span className="stream-body">
                <strong>{station.name}</strong>
                <small>{station.description}</small>
                <span className="tag">{station.genre}</span>
              </span>
            </button>
          );
        })}
      </div>
      {!stations.length && <div className="empty">Ничего не нашлось — попробуй другой запрос.</div>}
    </section>
  );
}

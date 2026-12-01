import { useEffect } from 'react';
import { Analyzer } from './components/Analyzer';
import { FilterPanel } from './components/FilterPanel';
import { MiniPlayer } from './components/MiniPlayer';
import { Spotlight } from './components/Spotlight';
import { Streams } from './components/Streams';
import { TrackList } from './components/TrackList';
import { useStation } from './store/useStation';

export default function App() {
  const generate = useStation((state) => state.generate);
  const loading = useStation((state) => state.loading);
  const status = useStation((state) => state.status);
  const tracks = useStation((state) => state.tracks);

  useEffect(() => {
    void generate();
  }, [generate]);

  return (
    <div className="app">
      <div className="glow glow-one" />
      <div className="glow glow-two" />
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">♫</span>
          <div>
            <h1>Музыкальная станция</h1>
            <p>Генератор плейлистов, анализатор и эфир — в одном месте</p>
          </div>
        </div>
        <div className="top-actions">
          {status && <span className="status-line">{status}</span>}
          <span className="pill soft">{tracks.length} треков</span>
          <button type="button" className="btn primary" disabled={loading} onClick={() => void generate(true)}>
            {loading ? 'Собираю…' : 'Собрать плейлист'}
          </button>
        </div>
      </header>

      <main>
        <div className="hero-grid">
          <Spotlight />
          <FilterPanel />
        </div>
        <Analyzer />
        <div className="lower-grid">
          <TrackList />
          <Streams />
        </div>
      </main>
      <footer>
        <span>Превью — iTunes Search API · потоки — SomaFM · без ключей и регистрации</span>
      </footer>
      <MiniPlayer />
    </div>
  );
}

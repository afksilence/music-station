import { formatTime } from '../lib/player';
import { useStation } from '../store/useStation';

export function MiniPlayer() {
  const state = useStation((store) => store.player);
  const togglePlayer = useStation((store) => store.togglePlayer);
  const seek = useStation((store) => store.seek);
  const setVolume = useStation((store) => store.setVolume);
  const stopPlayer = useStation((store) => store.stopPlayer);

  if (state.mode === 'idle') return null;

  return (
    <div className="mini-player" role="region" aria-label="Плеер">
      <div className="mp-cover" style={state.cover ? { background: `url("${state.cover}") center/cover no-repeat` } : undefined}>
        {!state.cover && '♪'}
      </div>
      <div className="mp-info">
        <strong title={state.title}>{state.title}</strong>
        <span title={state.artist}>{state.artist}</span>
      </div>
      <div className="mp-controls">
        <button type="button" className="mp-btn main" onClick={togglePlayer} title={state.playing ? 'Пауза' : 'Играть'}>
          {state.playing ? '⏸' : '▶'}
        </button>
      </div>
      <div className="mp-progress-wrap">
        {state.mode === 'preview' ? (
          <>
            <span className="mp-time">{formatTime((state.progress / 100) * state.duration)}</span>
            <input className="mp-progress" type="range" min={0} max={100} step={0.1} value={state.progress}
              onChange={(event) => seek(Number(event.target.value))} title="Перемотка" />
            <span className="mp-time">{formatTime(state.duration)}</span>
          </>
        ) : (
          <span className="mp-live"><span className="dot" />В прямом эфире · поток</span>
        )}
      </div>
      <div className="mp-volume-wrap">
        <span title="Громкость">🔊</span>
        <input className="mp-volume" type="range" min={0} max={1} step={0.01} value={state.volume}
          onChange={(event) => setVolume(Number(event.target.value))} title="Громкость" />
      </div>
      <button type="button" className="mp-btn close" onClick={stopPlayer} title="Закрыть плеер">✕</button>
      {state.buffering && <span className="mp-buffer">буфер…</span>}
    </div>
  );
}

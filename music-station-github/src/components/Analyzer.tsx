import { useMemo } from 'react';
import { analyzePlaylist, suggestionsFor, topEntries } from '../lib/analyzer';
import { GENRE_LABELS, MOOD_LABELS } from '../lib/constants';
import { useStation } from '../store/useStation';

export function Analyzer() {
  const tracks = useStation((state) => state.tracks);
  const balance = useStation((state) => state.balance);
  const contrast = useStation((state) => state.contrast);
  const loading = useStation((state) => state.loading);

  const metrics = useMemo(() => analyzePlaylist(tracks), [tracks]);
  const suggestions = useMemo(() => (metrics ? suggestionsFor(metrics, tracks) : []), [metrics, tracks]);

  if (!metrics) {
    return (
      <section className="card analyzer">
        <div className="section-head"><div><h2>Анализатор</h2><p className="hint">Метрики появятся после генерации плейлиста.</p></div></div>
      </section>
    );
  }

  const maxEnergy = Math.max(...metrics.energies);
  const topMoods = topEntries(metrics.moodCount).slice(0, 5);
  const topGenres = topEntries(metrics.genreCount).slice(0, 5);

  return (
    <section className="card analyzer">
      <div className="section-head">
        <div>
          <h2>Анализатор плейлиста</h2>
          <p className="hint">Энергия, настроение и жанровое разнообразие текущей подборки.</p>
        </div>
        <span className="pill accent">плавность {metrics.flow}%</span>
      </div>

      <div className="metrics">
        <div className="metric"><span>Средняя энергия</span><strong>{metrics.avg.toFixed(1)}</strong><small>/ 10</small></div>
        <div className="metric"><span>Диапазон</span><strong>{metrics.min}–{metrics.max}</strong><small>уровней</small></div>
        <div className="metric"><span>Разнообразие</span><strong>{metrics.variety}</strong><small>жанров</small></div>
        <div className="metric"><span>Резких переходов</span><strong>{metrics.jumps.length}</strong><small>за плейлист</small></div>
      </div>

      <div className="curve-wrap">
        <div className="curve-title">Кривая энергии</div>
        <div className="curve" aria-label="График энергии по трекам">
          {metrics.energies.map((energy, index) => (
            <div className="curve-col" key={index} title={`Трек ${index + 1}: энергия ${energy}/10`}>
              <div className="curve-bar" style={{ height: `${Math.max(8, (energy / 10) * 100)}%` }} />
              <span>{index + 1}</span>
            </div>
          ))}
        </div>
        <div className="curve-axis"><span>начало</span><span>финал</span></div>
        <span className="visually-hidden">Максимум энергии: {maxEnergy}</span>
      </div>

      <div className="distributions">
        <div>
          <div className="curve-title">Настроения</div>
          <div className="bars">
            {topMoods.map(([mood, count]) => (
              <div className="bar-row" key={mood}>
                <span className="bar-label">{MOOD_LABELS[mood as keyof typeof MOOD_LABELS] ?? mood}</span>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${(count / tracks.length) * 100}%` }} /></div>
                <span className="bar-value">{count}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="curve-title">Жанры</div>
          <div className="bars">
            {topGenres.map(([genre, count]) => (
              <div className="bar-row" key={genre}>
                <span className="bar-label">{GENRE_LABELS[genre] ?? genre}</span>
                <div className="bar-track"><div className="bar-fill alt" style={{ width: `${(count / tracks.length) * 100}%` }} /></div>
                <span className="bar-value">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="suggestions">
        <div className="curve-title">Что можно улучшить</div>
        {suggestions.length ? (
          <div className="suggestion-list">
            {suggestions.map((suggestion) => (
              <div className="suggestion" key={suggestion.id}>
                <span className="suggestion-icon">{suggestion.icon}</span>
                <span className="suggestion-text">{suggestion.text}</span>
                <button type="button" className="mini-btn" disabled={loading}
                  onClick={() => (suggestion.action === 'balance' ? balance() : void contrast())}>
                  {suggestion.action === 'balance' ? 'Выровнять' : 'Добавить контраст'}
                </button>
              </div>
            ))}
          </div>
        ) : <p className="hint">Всё хорошо: перепады умеренные, жанры перемешаны.</p>}
      </div>
    </section>
  );
}

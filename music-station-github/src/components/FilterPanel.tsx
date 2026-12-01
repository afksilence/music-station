import { ACTIVITY_LABELS, ACTIVITY_OPTIONS, GENRE_LABELS, MOOD_LABELS, MOOD_OPTIONS } from '../lib/constants';
import { useStation } from '../store/useStation';
import type { Activity, Filters, Mood } from '../types';

const VIBE_PRESETS = [
  { label: 'Дождь', value: 'тихий дождь late вечер уют' },
  { label: 'Тренировка', value: 'энергия для тренировки зал' },
  { label: 'Ночь', value: 'ночная прогулка поздний вечер' },
  { label: 'Дорога', value: 'в дороге машин' },
  { label: 'Фокус', value: 'фокус для учёбы работа' },
  { label: 'Вечеринка', value: 'вечеринка танцы' },
];

export function FilterPanel() {
  const filters = useStation((state) => state.filters);
  const setFilter = useStation((state) => state.setFilter);
  const toggleGenre = useStation((state) => state.toggleGenre);
  const onlyGenre = useStation((state) => state.onlyGenre);
  const allGenres = useStation((state) => state.allGenres);
  const clearGenres = useStation((state) => state.clearGenres);

  const setMood = (value: Mood | 'any') => setFilter('mood', value);
  const setActivity = (value: Activity | 'any') => setFilter('activity', value);

  return (
    <section className="card filters">
      <div className="section-head">
        <div>
          <h2>Настройка подборки</h2>
          <p className="hint">Эти параметры влияют и на плейлист, и на подбор треков.</p>
        </div>
        <span className="pill soft">{filters.genres.length} жанров</span>
      </div>

      <div className="controls-grid">
        <div className="field">
          <label htmlFor="mood">Настроение</label>
          <select id="mood" value={filters.mood} onChange={(event) => setMood(event.target.value as Filters['mood'])}>
            {MOOD_OPTIONS.map((mood) => <option key={mood} value={mood}>{MOOD_LABELS[mood]}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="activity">Занятие</label>
          <select id="activity" value={filters.activity} onChange={(event) => setActivity(event.target.value as Filters['activity'])}>
            {ACTIVITY_OPTIONS.map((activity) => <option key={activity} value={activity}>{ACTIVITY_LABELS[activity]}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="vibe">Вайб своими словами</label>
          <input id="vibe" type="text" value={filters.vibe} placeholder="Например: тихий дождь, дорога, ночь"
            onChange={(event) => setFilter('vibe', event.target.value)} />
          <div className="chips compact">
            {VIBE_PRESETS.map((preset) => (
              <button type="button" key={preset.label}
                className={`chip ${filters.vibe === preset.value ? 'active' : ''}`}
                onClick={() => setFilter('vibe', filters.vibe === preset.value ? '' : preset.value)}>
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="controls-grid two">
        <div className="field">
          <label htmlFor="lang">Язык</label>
          <select id="lang" value={filters.lang} onChange={(event) => setFilter('lang', event.target.value as Filters['lang'])}>
            <option value="any">Любой</option>
            <option value="ru">Русский</option>
            <option value="foreign">Иностранный</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="decade">Декада (по iTunes)</label>
          <select id="decade" value={filters.decade} onChange={(event) => setFilter('decade', event.target.value as Filters['decade'])}>
            <option value="any">Любая</option>
            <option value="old">До 2000-х</option>
            <option value="2000">2000-е</option>
            <option value="2010">2010-е</option>
            <option value="2020">2020-е</option>
          </select>
        </div>
        <div className="field">
          <div className="section-head compact-head">
            <label>Длина плейлиста</label>
            <strong>{filters.length} треков</strong>
          </div>
          <input id="length" type="range" min={4} max={12} value={filters.length}
            onChange={(event) => setFilter('length', Number(event.target.value))} />
        </div>
      </div>

      <div className="genres-head">
        <label>Жанры <span className="hint">— клик вкл/выкл, двойной клик только этот</span></label>
        <div className="mini-actions">
          <button type="button" className="mini-btn" onClick={allGenres}>Все</button>
          <button type="button" className="mini-btn" onClick={clearGenres}>Снять все</button>
        </div>
      </div>
      <div className="chips">
        {Object.entries(GENRE_LABELS).map(([genre, label]) => (
          <button type="button" key={genre}
            className={`chip ${filters.genres.includes(genre) ? 'active' : ''}`}
            onClick={() => toggleGenre(genre)}
            onDoubleClick={() => onlyGenre(genre)}>
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}

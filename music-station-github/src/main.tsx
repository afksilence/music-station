import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { player } from './lib/player';
import { useStation } from './store/useStation';
import './styles.css';

player.onChange = (state) => useStation.setState({ player: state });

if (import.meta.env.DEV) {
  const debug = window as unknown as { __station: typeof useStation; __player: typeof player };
  debug.__station = useStation;
  debug.__player = player;
}

player.audio.addEventListener('ended', () => {
  const store = useStation.getState();
  if (store.player.mode !== 'preview') return;
  const index = store.tracks.findIndex((track) => track.title === store.player.title && track.artist === store.player.artist);
  if (index >= 0 && index < store.tracks.length - 1) store.playTrack(index + 1);
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

import { coverOf } from './generator';
import type { EnrichedTrack, PlayerState, StreamStation } from '../types';

const emptyState: PlayerState = {
  mode: 'idle',
  playing: false,
  title: '',
  artist: '',
  cover: '',
  progress: 0,
  duration: 0,
  volume: 0.8,
  buffering: false,
};

class PlayerController {
  readonly audio = new Audio();
  state: PlayerState = { ...emptyState };
  onChange: (state: PlayerState) => void = () => undefined;

  constructor() {
    this.audio.volume = this.state.volume;
    this.audio.addEventListener('timeupdate', () => this.updateProgress());
    this.audio.addEventListener('loadedmetadata', () => this.updateProgress());
    this.audio.addEventListener('durationchange', () => this.updateProgress());
    this.audio.addEventListener('play', () => {
      this.state.playing = true;
      this.state.buffering = false;
      this.emit();
    });
    this.audio.addEventListener('pause', () => {
      this.state.playing = false;
      this.emit();
    });
    this.audio.addEventListener('waiting', () => {
      this.state.buffering = true;
      this.emit();
    });
    this.audio.addEventListener('playing', () => {
      this.state.buffering = false;
      this.emit();
    });
    this.audio.addEventListener('error', () => {
      this.state.buffering = false;
      this.emit();
    });
  }

  private emit(): void {
    this.onChange({ ...this.state });
  }

  private updateProgress(): void {
    if (this.state.mode === 'stream') {
      this.state.duration = 0;
      this.state.progress = 0;
    } else {
      const duration = Number.isFinite(this.audio.duration) && this.audio.duration > 0 ? this.audio.duration : 30;
      this.state.duration = duration;
      this.state.progress = (this.audio.currentTime / duration) * 100;
    }
    this.emit();
  }

  playTrack(track: EnrichedTrack): void {
    if (!track.previewUrl) return;
    this.audio.pause();
    this.state = {
      ...this.state,
      mode: 'preview',
      playing: false,
      title: track.title,
      artist: track.artist,
      cover: track.artworkUrl || coverOf(track),
      progress: 0,
      duration: 30,
      buffering: true,
    };
    this.audio.src = track.previewUrl;
    this.audio.currentTime = 0;
    void this.audio.play().catch(() => {
      this.state.playing = false;
      this.state.buffering = false;
      this.emit();
    });
    this.emit();
  }

  playStream(station: StreamStation): void {
    this.audio.pause();
    this.state = {
      ...this.state,
      mode: 'stream',
      playing: false,
      title: station.name,
      artist: `${station.genre} · ${station.description}`,
      cover: '',
      progress: 0,
      duration: 0,
      buffering: true,
    };
    this.audio.src = station.url;
    void this.audio.play().catch(() => {
      this.state.playing = false;
      this.state.buffering = false;
      this.emit();
    });
    this.emit();
  }

  toggle(): void {
    if (this.state.mode === 'idle') return;
    if (this.audio.paused) {
      void this.audio.play().catch(() => this.emit());
    } else {
      this.audio.pause();
    }
  }

  seek(percent: number): void {
    if (this.state.mode !== 'preview') return;
    const duration = Number.isFinite(this.audio.duration) && this.audio.duration > 0 ? this.audio.duration : 30;
    this.audio.currentTime = (percent / 100) * duration;
    this.updateProgress();
  }

  setVolume(value: number): void {
    this.state.volume = value;
    this.audio.volume = value;
    this.emit();
  }

  stop(): void {
    this.audio.pause();
    this.audio.removeAttribute('src');
    this.audio.load();
    this.state = { ...emptyState, volume: this.state.volume };
    this.emit();
  }
}

export const player = new PlayerController();

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

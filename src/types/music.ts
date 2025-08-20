export interface Song {
  id: string;
  title: string;
  artist: string;
  duration: number;
  uri: string;
  albumArt?: string;
}

export interface Playlist {
  id: string;
  name: string;
  songs: Song[];
  createdAt: Date;
  userId: string;
}

export interface PlaybackState {
  currentSong: Song | null;
  isPlaying: boolean;
  position: number;
  duration: number;
  volume: number;
  currentPlaylist: Playlist | null;
  currentIndex: number;
}

export interface AudioPlayerContextType extends PlaybackState {
  loadSong: (song: Song) => Promise<void>;
  play: () => Promise<void>;
  pause: () => Promise<void>;
  stop: () => Promise<void>;
  seekTo: (position: number) => Promise<void>;
  setVolume: (volume: number) => Promise<void>;
  nextSong: () => Promise<void>;
  previousSong: () => Promise<void>;
  loadPlaylist: (playlist: Playlist) => void;
  addToPlaylist: (playlistId: string, song: Song) => Promise<void>;
  createPlaylist: (name: string) => Promise<Playlist>;
  deletePlaylist: (playlistId: string) => Promise<void>;
}
import { Song, Playlist } from '../types';

// Sample songs - In a real app, these would be loaded from the device or a server
export const sampleSongs: Song[] = [
  {
    id: '1',
    title: 'Sample Song 1',
    artist: 'Sample Artist 1',
    duration: 180000, // 3 minutes in milliseconds
    uri: 'https://www.soundjay.com/misc/sounds/click-1.mp3', // Placeholder URL
    albumArt: undefined,
  },
  {
    id: '2',
    title: 'Sample Song 2',
    artist: 'Sample Artist 2',
    duration: 210000, // 3.5 minutes in milliseconds
    uri: 'https://www.soundjay.com/misc/sounds/click-2.mp3', // Placeholder URL
    albumArt: undefined,
  },
  {
    id: '3',
    title: 'Sample Song 3',
    artist: 'Sample Artist 3',
    duration: 195000, // 3.25 minutes in milliseconds
    uri: 'https://www.soundjay.com/misc/sounds/click-3.mp3', // Placeholder URL
    albumArt: undefined,
  },
];

export const createSamplePlaylist = (userId: string): Playlist => ({
  id: 'sample-playlist',
  name: 'My Playlist',
  songs: sampleSongs,
  createdAt: new Date(),
  userId,
});

// Utility function to format duration
export const formatDuration = (milliseconds: number): string => {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};
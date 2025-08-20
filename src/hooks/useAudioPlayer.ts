import { useState, useEffect, useRef, useCallback } from 'react';
import { Audio, AVPlaybackStatus } from 'expo-av';
import { Song, PlaybackState, Playlist } from '../types';

export const useAudioPlayer = () => {
  const [state, setState] = useState<PlaybackState>({
    currentSong: null,
    isPlaying: false,
    position: 0,
    duration: 0,
    volume: 1.0,
    currentPlaylist: null,
    currentIndex: -1,
  });

  const soundRef = useRef<Audio.Sound | null>(null);
  const positionUpdateRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize audio session
  useEffect(() => {
    const initializeAudio = async () => {
      try {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          interruptionModeIOS: Audio.INTERRUPTION_MODE_IOS_DO_NOT_MIX,
          playsInSilentModeIOS: true,
          staysActiveInBackground: true,
          interruptionModeAndroid: Audio.INTERRUPTION_MODE_ANDROID_DO_NOT_MIX,
          shouldDuckAndroid: true,
          playThroughEarpieceAndroid: false,
        });
      } catch (error) {
        console.error('Failed to initialize audio:', error);
      }
    };

    initializeAudio();

    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
      if (positionUpdateRef.current) {
        clearInterval(positionUpdateRef.current);
      }
    };
  }, []);

  const updatePosition = useCallback(async () => {
    if (soundRef.current && state.isPlaying) {
      try {
        const status = await soundRef.current.getStatusAsync();
        if (status.isLoaded && status.positionMillis !== undefined && status.durationMillis) {
          setState(prev => ({
            ...prev,
            position: status.positionMillis || 0,
            duration: status.durationMillis || 0,
          }));
        }
      } catch (error) {
        console.error('Error updating position:', error);
      }
    }
  }, [state.isPlaying]);

  useEffect(() => {
    if (state.isPlaying) {
      positionUpdateRef.current = setInterval(updatePosition, 1000);
    } else if (positionUpdateRef.current) {
      clearInterval(positionUpdateRef.current);
    }

    return () => {
      if (positionUpdateRef.current) {
        clearInterval(positionUpdateRef.current);
      }
    };
  }, [state.isPlaying, updatePosition]);

  const loadSong = useCallback(async (song: Song): Promise<void> => {
    try {
      // Unload previous sound
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      }

      // Load new sound
      const { sound } = await Audio.Sound.createAsync(
        { uri: song.uri },
        {
          shouldPlay: false,
          isLooping: false,
          volume: state.volume,
        }
      );

      soundRef.current = sound;

      // Get duration
      const status = await sound.getStatusAsync();
      const duration = status.isLoaded ? status.durationMillis || 0 : 0;

      setState(prev => ({
        ...prev,
        currentSong: song,
        position: 0,
        duration,
        isPlaying: false,
      }));

      // Set up playback status update
      sound.setOnPlaybackStatusUpdate((status: AVPlaybackStatus) => {
        if (status.isLoaded && status.didJustFinish) {
          nextSong();
        }
      });

    } catch (error) {
      console.error('Error loading song:', error);
      throw new Error('Failed to load song');
    }
  }, [state.volume]);

  const play = useCallback(async (): Promise<void> => {
    try {
      if (!soundRef.current) {
        throw new Error('No song loaded');
      }

      await soundRef.current.playAsync();
      setState(prev => ({ ...prev, isPlaying: true }));
    } catch (error) {
      console.error('Error playing song:', error);
      throw new Error('Failed to play song');
    }
  }, []);

  const pause = useCallback(async (): Promise<void> => {
    try {
      if (!soundRef.current) {
        throw new Error('No song loaded');
      }

      await soundRef.current.pauseAsync();
      setState(prev => ({ ...prev, isPlaying: false }));
    } catch (error) {
      console.error('Error pausing song:', error);
      throw new Error('Failed to pause song');
    }
  }, []);

  const stop = useCallback(async (): Promise<void> => {
    try {
      if (!soundRef.current) {
        return;
      }

      await soundRef.current.stopAsync();
      setState(prev => ({
        ...prev,
        isPlaying: false,
        position: 0,
      }));
    } catch (error) {
      console.error('Error stopping song:', error);
      throw new Error('Failed to stop song');
    }
  }, []);

  const seekTo = useCallback(async (position: number): Promise<void> => {
    try {
      if (!soundRef.current) {
        throw new Error('No song loaded');
      }

      await soundRef.current.setPositionAsync(position);
      setState(prev => ({ ...prev, position }));
    } catch (error) {
      console.error('Error seeking:', error);
      throw new Error('Failed to seek');
    }
  }, []);

  const setVolume = useCallback(async (volume: number): Promise<void> => {
    try {
      const clampedVolume = Math.max(0, Math.min(1, volume));
      
      if (soundRef.current) {
        await soundRef.current.setVolumeAsync(clampedVolume);
      }

      setState(prev => ({ ...prev, volume: clampedVolume }));
    } catch (error) {
      console.error('Error setting volume:', error);
      throw new Error('Failed to set volume');
    }
  }, []);

  const loadPlaylist = useCallback((playlist: Playlist): void => {
    setState(prev => ({
      ...prev,
      currentPlaylist: playlist,
      currentIndex: 0,
    }));

    if (playlist.songs.length > 0) {
      loadSong(playlist.songs[0]);
    }
  }, [loadSong]);

  const nextSong = useCallback(async (): Promise<void> => {
    if (!state.currentPlaylist || state.currentPlaylist.songs.length === 0) {
      return;
    }

    const nextIndex = (state.currentIndex + 1) % state.currentPlaylist.songs.length;
    const nextSong = state.currentPlaylist.songs[nextIndex];

    setState(prev => ({ ...prev, currentIndex: nextIndex }));
    await loadSong(nextSong);
  }, [state.currentPlaylist, state.currentIndex, loadSong]);

  const previousSong = useCallback(async (): Promise<void> => {
    if (!state.currentPlaylist || state.currentPlaylist.songs.length === 0) {
      return;
    }

    const prevIndex = 
      state.currentIndex === 0 
        ? state.currentPlaylist.songs.length - 1 
        : state.currentIndex - 1;
    
    const prevSong = state.currentPlaylist.songs[prevIndex];

    setState(prev => ({ ...prev, currentIndex: prevIndex }));
    await loadSong(prevSong);
  }, [state.currentPlaylist, state.currentIndex, loadSong]);

  // Placeholder functions for playlist management (to be implemented with backend)
  const addToPlaylist = useCallback(async (playlistId: string, song: Song): Promise<void> => {
    // TODO: Implement with backend/local storage
    console.log('Adding song to playlist:', playlistId, song.title);
  }, []);

  const createPlaylist = useCallback(async (name: string): Promise<Playlist> => {
    // TODO: Implement with backend/local storage
    const newPlaylist: Playlist = {
      id: Date.now().toString(),
      name,
      songs: [],
      createdAt: new Date(),
      userId: 'current-user', // Get from auth context
    };
    return newPlaylist;
  }, []);

  const deletePlaylist = useCallback(async (playlistId: string): Promise<void> => {
    // TODO: Implement with backend/local storage
    console.log('Deleting playlist:', playlistId);
  }, []);

  return {
    ...state,
    loadSong,
    play,
    pause,
    stop,
    seekTo,
    setVolume,
    nextSong,
    previousSong,
    loadPlaylist,
    addToPlaylist,
    createPlaylist,
    deletePlaylist,
  };
};
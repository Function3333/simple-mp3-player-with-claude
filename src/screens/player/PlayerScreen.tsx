import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PlayerControls } from '../../components/player/PlayerControls';
import { ProgressSlider } from '../../components/player/ProgressSlider';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { useAuth } from '../../hooks/useAuth';
import { sampleSongs, createSamplePlaylist } from '../../assets/sampleSongs';

interface PlayerScreenProps {
  navigation?: any;
}

export const PlayerScreen: React.FC<PlayerScreenProps> = ({ navigation }) => {
  const audioPlayer = useAudioPlayer();
  const { user } = useAuth();
  const [volume, setVolume] = useState(1.0);

  // Initialize with sample playlist
  useEffect(() => {
    if (user && sampleSongs.length > 0) {
      const playlist = createSamplePlaylist(user.uid);
      audioPlayer.loadPlaylist(playlist);
    }
  }, [user]);

  const handlePlayPause = async () => {
    try {
      if (audioPlayer.isPlaying) {
        await audioPlayer.pause();
      } else {
        if (!audioPlayer.currentSong && audioPlayer.currentPlaylist) {
          // Load first song if none is loaded
          await audioPlayer.loadSong(audioPlayer.currentPlaylist.songs[0]);
        }
        await audioPlayer.play();
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to play/pause audio');
    }
  };

  const handlePrevious = async () => {
    try {
      await audioPlayer.previousSong();
    } catch (error) {
      Alert.alert('Error', 'Failed to go to previous song');
    }
  };

  const handleNext = async () => {
    try {
      await audioPlayer.nextSong();
    } catch (error) {
      Alert.alert('Error', 'Failed to go to next song');
    }
  };

  const handleSeek = async (position: number) => {
    try {
      await audioPlayer.seekTo(position);
    } catch (error) {
      Alert.alert('Error', 'Failed to seek');
    }
  };

  const handleVolumeChange = async (newVolume: number) => {
    try {
      setVolume(newVolume);
      await audioPlayer.setVolume(newVolume);
    } catch (error) {
      Alert.alert('Error', 'Failed to change volume');
    }
  };

  const canGoPrevious = audioPlayer.currentPlaylist && audioPlayer.currentPlaylist.songs.length > 1;
  const canGoNext = audioPlayer.currentPlaylist && audioPlayer.currentPlaylist.songs.length > 1;

  return (
    <SafeAreaView style={styles.container}>
      {navigation && (
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-down" size={24} color="#007AFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Now Playing</Text>
          <TouchableOpacity>
            <Ionicons name="ellipsis-horizontal" size={24} color="#007AFF" />
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.albumArtContainer}>
          <View style={styles.albumArt}>
            <Ionicons name="musical-notes" size={64} color="#8E8E93" />
          </View>
        </View>

        <View style={styles.songInfo}>
          <Text style={styles.songTitle} numberOfLines={1}>
            {audioPlayer.currentSong?.title || 'No song selected'}
          </Text>
          <Text style={styles.artistName} numberOfLines={1}>
            {audioPlayer.currentSong?.artist || 'Unknown artist'}
          </Text>
        </View>

        <ProgressSlider
          position={audioPlayer.position}
          duration={audioPlayer.duration}
          onSeek={handleSeek}
          disabled={!audioPlayer.currentSong}
        />

        <PlayerControls
          isPlaying={audioPlayer.isPlaying}
          position={audioPlayer.position}
          duration={audioPlayer.duration}
          onPlayPause={handlePlayPause}
          onPrevious={handlePrevious}
          onNext={handleNext}
          canGoPrevious={canGoPrevious}
          canGoNext={canGoNext}
        />

        <View style={styles.volumeContainer}>
          <Ionicons name="volume-low" size={20} color="#8E8E93" />
          <View style={styles.volumeSlider}>
            <View style={styles.volumeTrack}>
              <View 
                style={[styles.volumeProgress, { width: `${volume * 100}%` }]} 
              />
            </View>
          </View>
          <Ionicons name="volume-high" size={20} color="#8E8E93" />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000000',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'space-around',
  },
  albumArtContainer: {
    alignItems: 'center',
    marginVertical: 40,
  },
  albumArt: {
    width: 280,
    height: 280,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  songInfo: {
    alignItems: 'center',
    marginBottom: 20,
  },
  songTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 8,
  },
  artistName: {
    fontSize: 18,
    color: '#8E8E93',
    textAlign: 'center',
  },
  volumeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  volumeSlider: {
    flex: 1,
    marginHorizontal: 16,
  },
  volumeTrack: {
    height: 4,
    backgroundColor: '#E5E5EA',
    borderRadius: 2,
    overflow: 'hidden',
  },
  volumeProgress: {
    height: 4,
    backgroundColor: '#007AFF',
    borderRadius: 2,
  },
});
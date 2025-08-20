import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Song } from '../../types';
import { formatDuration } from '../../assets/sampleSongs';

interface PlaylistItemProps {
  song: Song;
  isPlaying?: boolean;
  onPress: (song: Song) => void;
  onOptionsPress?: (song: Song) => void;
}

export const PlaylistItem: React.FC<PlaylistItemProps> = ({
  song,
  isPlaying = false,
  onPress,
  onOptionsPress,
}) => {
  return (
    <TouchableOpacity
      style={[styles.container, isPlaying && styles.playingContainer]}
      onPress={() => onPress(song)}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <View style={styles.albumArt}>
          {isPlaying ? (
            <Ionicons name="volume-high" size={24} color="#007AFF" />
          ) : (
            <Ionicons name="musical-notes" size={24} color="#8E8E93" />
          )}
        </View>

        <View style={styles.info}>
          <Text
            style={[styles.title, isPlaying && styles.playingTitle]}
            numberOfLines={1}
          >
            {song.title}
          </Text>
          <Text
            style={[styles.artist, isPlaying && styles.playingArtist]}
            numberOfLines={1}
          >
            {song.artist}
          </Text>
        </View>

        <View style={styles.rightSection}>
          <Text style={styles.duration}>
            {formatDuration(song.duration)}
          </Text>

          {onOptionsPress && (
            <TouchableOpacity
              style={styles.optionsButton}
              onPress={() => onOptionsPress(song)}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="ellipsis-horizontal" size={20} color="#8E8E93" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  playingContainer: {
    backgroundColor: '#E8F4FD',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  albumArt: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  info: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  playingTitle: {
    color: '#007AFF',
  },
  artist: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '400',
  },
  playingArtist: {
    color: '#5AC8FA',
  },
  rightSection: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 48,
  },
  duration: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '500',
  },
  optionsButton: {
    padding: 4,
  },
});
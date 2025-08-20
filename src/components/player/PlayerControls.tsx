import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatDuration } from '../../assets/sampleSongs';

interface PlayerControlsProps {
  isPlaying: boolean;
  position: number;
  duration: number;
  onPlayPause: () => void;
  onPrevious: () => void;
  onNext: () => void;
  canGoPrevious?: boolean;
  canGoNext?: boolean;
}

export const PlayerControls: React.FC<PlayerControlsProps> = ({
  isPlaying,
  position,
  duration,
  onPlayPause,
  onPrevious,
  onNext,
  canGoPrevious = true,
  canGoNext = true,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>{formatDuration(position)}</Text>
        <Text style={styles.timeText}>{formatDuration(duration)}</Text>
      </View>

      <View style={styles.controlsContainer}>
        <TouchableOpacity
          style={[styles.controlButton, !canGoPrevious && styles.disabled]}
          onPress={onPrevious}
          disabled={!canGoPrevious}
        >
          <Ionicons name="play-skip-back" size={32} color={canGoPrevious ? '#007AFF' : '#8E8E93'} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.playButton, styles.controlButton]}
          onPress={onPlayPause}
        >
          <Ionicons
            name={isPlaying ? 'pause' : 'play'}
            size={48}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, !canGoNext && styles.disabled]}
          onPress={onNext}
          disabled={!canGoNext}
        >
          <Ionicons name="play-skip-forward" size={32} color={canGoNext ? '#007AFF' : '#8E8E93'} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  timeText: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '500',
  },
  controlsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingHorizontal: 40,
  },
  controlButton: {
    padding: 12,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    backgroundColor: '#007AFF',
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  disabled: {
    opacity: 0.3,
  },
});
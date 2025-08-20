import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  PanResponder,
  Dimensions,
} from 'react-native';

interface ProgressSliderProps {
  position: number;
  duration: number;
  onSeek: (position: number) => void;
  disabled?: boolean;
}

export const ProgressSlider: React.FC<ProgressSliderProps> = ({
  position,
  duration,
  onSeek,
  disabled = false,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const sliderWidth = Dimensions.get('window').width - 40; // Account for padding

  const progress = duration > 0 ? position / duration : 0;
  const knobPosition = progress * sliderWidth;

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: () => !disabled,
    onPanResponderGrant: () => {
      setIsDragging(true);
    },
    onPanResponderMove: (evt) => {
      const locationX = evt.nativeEvent.locationX;
      const clampedX = Math.max(0, Math.min(sliderWidth, locationX));
      const newProgress = clampedX / sliderWidth;
      const newPosition = newProgress * duration;
      onSeek(newPosition);
    },
    onPanResponderRelease: () => {
      setIsDragging(false);
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.track} {...panResponder.panHandlers}>
        <View style={[styles.progress, { width: knobPosition }]} />
        <View style={[styles.knob, { left: knobPosition - 10 }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    alignItems: 'center',
  },
  track: {
    height: 40,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    position: 'relative',
  },
  progress: {
    height: 4,
    backgroundColor: '#007AFF',
    borderRadius: 2,
    position: 'absolute',
    top: 18,
    left: 0,
  },
  knob: {
    width: 20,
    height: 20,
    backgroundColor: '#007AFF',
    borderRadius: 10,
    position: 'absolute',
    top: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
});
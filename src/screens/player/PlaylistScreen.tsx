import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PlaylistItem } from '../../components/player/PlaylistItem';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { useAuth } from '../../hooks/useAuth';
import { Song } from '../../types';
import { sampleSongs, createSamplePlaylist } from '../../assets/sampleSongs';

interface PlaylistScreenProps {
  navigation?: any;
}

export const PlaylistScreen: React.FC<PlaylistScreenProps> = ({ navigation }) => {
  const [refreshing, setRefreshing] = useState(false);
  const audioPlayer = useAudioPlayer();
  const { user } = useAuth();

  // Initialize with sample playlist
  useEffect(() => {
    if (user && sampleSongs.length > 0) {
      const playlist = createSamplePlaylist(user.id);
      audioPlayer.loadPlaylist(playlist);
    }
  }, [user]);

  const handleSongPress = async (song: Song) => {
    try {
      await audioPlayer.loadSong(song);
      await audioPlayer.play();
      
      // Navigate to player if navigation is available
      if (navigation) {
        navigation.navigate('PlayerTab');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to play song');
    }
  };

  const handleSongOptions = (song: Song) => {
    Alert.alert(
      song.title,
      'Choose an action',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Add to Playlist', onPress: () => handleAddToPlaylist(song) },
        { text: 'Remove from Playlist', onPress: () => handleRemoveFromPlaylist(song) },
      ]
    );
  };

  const handleAddToPlaylist = (song: Song) => {
    // TODO: Implement add to playlist functionality
    Alert.alert('Info', 'Add to playlist functionality coming soon!');
  };

  const handleRemoveFromPlaylist = (song: Song) => {
    // TODO: Implement remove from playlist functionality
    Alert.alert('Info', 'Remove from playlist functionality coming soon!');
  };


  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // TODO: Refresh playlists from server
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const renderSongItem = ({ item }: { item: Song }) => (
    <PlaylistItem
      song={item}
      isPlaying={audioPlayer.currentSong?.id === item.id && audioPlayer.isPlaying}
      onPress={handleSongPress}
      onOptionsPress={handleSongOptions}
    />
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.playlistTitle}>
        {audioPlayer.currentPlaylist?.name || 'My Playlist'}
      </Text>
      <Text style={styles.songCount}>
        {audioPlayer.currentPlaylist?.songs.length || 0} songs
      </Text>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="musical-notes-outline" size={64} color="#8E8E93" />
      <Text style={styles.emptyTitle}>No Songs</Text>
      <Text style={styles.emptySubtitle}>
        Your playlist is empty. Add some songs to get started!
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={audioPlayer.currentPlaylist?.songs || []}
        renderItem={renderSongItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={audioPlayer.currentPlaylist?.songs.length ? renderHeader : null}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  listContainer: {
    paddingTop: 16,
    paddingBottom: 100, // Space for tab bar
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  playlistTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 4,
  },
  songCount: {
    fontSize: 16,
    color: '#8E8E93',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    marginTop: 60,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 22,
  },
});
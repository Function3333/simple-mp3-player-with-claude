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
      const playlist = createSamplePlaylist(user.uid);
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

  const handleCreatePlaylist = () => {
    Alert.prompt(
      'Create Playlist',
      'Enter playlist name:',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Create',
          onPress: async (name) => {
            if (name && name.trim()) {
              try {
                await audioPlayer.createPlaylist(name.trim());
                Alert.alert('Success', 'Playlist created!');
              } catch (error) {
                Alert.alert('Error', 'Failed to create playlist');
              }
            }
          },
        },
      ],
      'plain-text'
    );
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
      <View style={styles.playlistInfo}>
        <Text style={styles.playlistTitle}>
          {audioPlayer.currentPlaylist?.name || 'My Playlist'}
        </Text>
        <Text style={styles.songCount}>
          {audioPlayer.currentPlaylist?.songs.length || 0} songs
        </Text>
      </View>
      
      <TouchableOpacity style={styles.shuffleButton} onPress={() => {}}>
        <Ionicons name="shuffle" size={20} color="#007AFF" />
        <Text style={styles.shuffleText}>Shuffle</Text>
      </TouchableOpacity>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="musical-notes-outline" size={64} color="#8E8E93" />
      <Text style={styles.emptyTitle}>No Songs</Text>
      <Text style={styles.emptySubtitle}>
        Add some songs to your playlist to get started
      </Text>
      <TouchableOpacity style={styles.addButton} onPress={handleCreatePlaylist}>
        <Ionicons name="add" size={24} color="#FFFFFF" />
        <Text style={styles.addButtonText}>Create Playlist</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topHeader}>
        <Text style={styles.screenTitle}>Library</Text>
        <TouchableOpacity onPress={handleCreatePlaylist}>
          <Ionicons name="add" size={24} color="#007AFF" />
        </TouchableOpacity>
      </View>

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
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
  },
  listContainer: {
    paddingTop: 16,
    paddingBottom: 100, // Space for tab bar
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  playlistInfo: {
    marginBottom: 20,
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
  shuffleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F4FD',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    alignSelf: 'flex-start',
  },
  shuffleText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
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
    marginBottom: 32,
    lineHeight: 22,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  addButtonText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
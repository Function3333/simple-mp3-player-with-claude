import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  ScrollView,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/common/Button';

interface ProfileScreenProps {
  navigation?: any;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const { user, signOut, isLoading } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);
  const [highQuality, setHighQuality] = useState(false);

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut();
            } catch (error) {
              Alert.alert('Error', 'Failed to sign out');
            }
          },
        },
      ]
    );
  };

  const handleEditProfile = () => {
    Alert.alert('Info', 'Edit profile functionality coming soon!');
  };

  const handleChangePassword = () => {
    Alert.alert('Info', 'Change password functionality coming soon!');
  };

  const handlePrivacyPolicy = () => {
    Alert.alert('Info', 'Privacy policy functionality coming soon!');
  };

  const handleTermsOfService = () => {
    Alert.alert('Info', 'Terms of service functionality coming soon!');
  };

  const handleContactSupport = () => {
    Alert.alert('Info', 'Contact support functionality coming soon!');
  };

  const ProfileItem = ({ icon, title, subtitle, onPress, hasSwitch, switchValue, onSwitchChange }: {
    icon: string;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    hasSwitch?: boolean;
    switchValue?: boolean;
    onSwitchChange?: (value: boolean) => void;
  }) => (
    <TouchableOpacity
      style={styles.profileItem}
      onPress={onPress}
      disabled={hasSwitch}
      activeOpacity={hasSwitch ? 1 : 0.7}
    >
      <View style={styles.itemLeft}>
        <View style={styles.iconContainer}>
          <Ionicons name={icon as any} size={20} color="#007AFF" />
        </View>
        <View>
          <Text style={styles.itemTitle}>{title}</Text>
          {subtitle && <Text style={styles.itemSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      
      {hasSwitch ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitchChange}
          trackColor={{ false: '#D1D1D6', true: '#007AFF' }}
          thumbColor="#FFFFFF"
        />
      ) : (
        <Ionicons name="chevron-forward" size={16} color="#8E8E93" />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* User Info Section */}
        <View style={styles.userSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.displayName?.charAt(0).toUpperCase() || 'U'}
            </Text>
          </View>
          <Text style={styles.userName}>{user?.displayName || 'User'}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
          
          <View style={styles.verificationBadge}>
            <Ionicons 
              name={user?.emailVerified ? 'checkmark-circle' : 'alert-circle'} 
              size={16} 
              color={user?.emailVerified ? '#34C759' : '#FF9500'} 
            />
            <Text style={[
              styles.verificationText,
              { color: user?.emailVerified ? '#34C759' : '#FF9500' }
            ]}>
              {user?.emailVerified ? 'Verified' : 'Not Verified'}
            </Text>
          </View>

          <Button
            title="Edit Profile"
            variant="outline"
            size="small"
            onPress={handleEditProfile}
            style={styles.editButton}
          />
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          
          <ProfileItem
            icon="notifications"
            title="Push Notifications"
            subtitle="Get notified about new features"
            hasSwitch
            switchValue={notifications}
            onSwitchChange={setNotifications}
          />
          
          <ProfileItem
            icon="play"
            title="Auto Play"
            subtitle="Automatically play next song"
            hasSwitch
            switchValue={autoPlay}
            onSwitchChange={setAutoPlay}
          />
          
          <ProfileItem
            icon="musical-note"
            title="High Quality Audio"
            subtitle="Stream at higher bitrate"
            hasSwitch
            switchValue={highQuality}
            onSwitchChange={setHighQuality}
          />
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          
          <ProfileItem
            icon="key"
            title="Change Password"
            onPress={handleChangePassword}
          />
          
          <ProfileItem
            icon="shield-checkmark"
            title="Privacy Policy"
            onPress={handlePrivacyPolicy}
          />
          
          <ProfileItem
            icon="document-text"
            title="Terms of Service"
            onPress={handleTermsOfService}
          />
          
          <ProfileItem
            icon="help-circle"
            title="Contact Support"
            onPress={handleContactSupport}
          />
        </View>

        {/* Sign Out Button */}
        <Button
          title="Sign Out"
          variant="outline"
          onPress={handleSignOut}
          loading={isLoading}
          style={styles.signOutButton}
          textStyle={styles.signOutText}
        />

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>MP3 Player v1.0.0</Text>
          <Text style={styles.appInfoText}>Made with ❤️ using React Native</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
  },
  content: {
    paddingBottom: 100, // Space for tab bar
  },
  userSection: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingVertical: 32,
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 12,
  },
  verificationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  verificationText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
  editButton: {
    paddingHorizontal: 24,
  },
  section: {
    backgroundColor: '#FFFFFF',
    marginBottom: 20,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  profileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#E8F4FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
  },
  itemSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  signOutButton: {
    marginHorizontal: 20,
    marginVertical: 20,
    borderColor: '#FF3B30',
  },
  signOutText: {
    color: '#FF3B30',
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  appInfoText: {
    fontSize: 12,
    color: '#8E8E93',
    textAlign: 'center',
    marginBottom: 4,
  },
});
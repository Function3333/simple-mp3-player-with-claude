
# MP3 Player - React Native App

A feature-rich MP3 player app built with React Native, Expo, and Firebase Authentication.

## Features

### 🔐 Authentication System (Priority Feature)
- **User Registration & Login**: Email/password authentication
- **Email Verification**: Required before accessing the app
- **Session Management**: Persistent login state using AsyncStorage
- **Password Reset**: Email-based password recovery
- **Secure Sign Out**: Complete session cleanup

### 🎵 Music Player Features  
- **Audio Playback**: Play, pause, stop, skip functionality
- **Progress Control**: Seekable progress bar with real-time updates
- **Volume Control**: Adjustable volume slider
- **Playlist Management**: Create and manage custom playlists
- **Song Navigation**: Next/previous song controls

### 📱 User Interface
- **Modern Design**: Clean, iOS-style interface
- **Responsive Layout**: Supports various iPhone screen sizes
- **Dark/Light Theme**: Automatic theme based on system preference
- **Intuitive Navigation**: Tab-based navigation with auth flow
- **Loading States**: Proper loading indicators and error handling

## Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Authentication**: Firebase Auth with email verification
- **Audio**: Expo AV library
- **Navigation**: React Navigation v6
- **Storage**: AsyncStorage for persistent data
- **State Management**: React hooks and Context API
- **Icons**: Expo Vector Icons

## Prerequisites

Before running this app, make sure you have:

- Node.js (v16 or later)
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS testing) or Android Studio (for Android testing)
- A Firebase project with Authentication enabled

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd MP3Player
npm install
```

### 2. Firebase Configuration

1. **Create a Firebase Project**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Authentication service
   - Enable Email/Password sign-in method
   - Enable Email verification in Authentication settings

2. **Get Firebase Config**:
   - In Project Settings, add an iOS app
   - Download the configuration
   - Copy the config object values

3. **Update Firebase Configuration**:
   - Open `src/services/firebase.ts`
   - Replace the placeholder config with your actual Firebase configuration:

```typescript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com", 
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

### 3. Run the Application

```bash
# Start the development server
npx expo start

# Run on iOS simulator  
npx expo start --ios

# Run on Android emulator
npx expo start --android
```

## Project Structure

```
MP3Player/
├── App.tsx                 # Root component with providers
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── auth/          # Authentication forms
│   │   ├── player/        # Music player components  
│   │   └── common/        # Shared components
│   ├── screens/           # Screen components
│   │   ├── auth/          # Login, signup, verification screens
│   │   ├── player/        # Player and playlist screens
│   │   └── profile/       # User profile screen
│   ├── navigation/        # Navigation configuration
│   ├── context/           # React Context providers
│   ├── hooks/             # Custom React hooks
│   ├── services/          # External service integrations
│   ├── types/             # TypeScript type definitions
│   └── assets/            # Sample songs and utilities
└── package.json
```

## App Flow

1. **App Launch** → Check authentication status
2. **Unauthenticated** → Show login screen
3. **Login Screen** → Access to signup via button
4. **Signup Process** → Redirect to email verification
5. **Email Verification** → Verify email before accessing app
6. **Authenticated + Verified** → Access to main app features
7. **Persistent Session** → Auto-login on app restart

## Authentication Screens

### Login Screen
- Email and password input fields
- Form validation with error display
- "Forgot Password" functionality
- Link to signup screen
- Loading states during authentication

### Signup Screen  
- Display name, email, password, confirm password fields
- Real-time password strength indicator
- Terms of service agreement checkbox
- Comprehensive form validation
- Navigation back to login

### Email Verification Screen
- Verification email sent confirmation
- Resend email functionality with cooldown
- Manual verification check
- Navigation back to login
- Clear instructions for users

## Key Features Implementation

### Firebase Authentication Integration
- Secure user registration and login
- Email verification enforcement
- Password reset functionality
- Persistent session management
- Real-time auth state monitoring

### Audio Player Capabilities
- **Expo AV Integration**: Professional audio playback
- **Playback Controls**: Play/pause, skip, volume control
- **Progress Tracking**: Real-time position updates
- **Playlist Support**: Queue management and navigation
- **Background Audio**: Configured for background playback

### State Management
- **Auth Context**: Centralized authentication state
- **Custom Hooks**: Reusable logic for auth and audio
- **Error Handling**: Comprehensive error management
- **Loading States**: User-friendly loading indicators

## Customization

### Adding Your Own Music
1. Replace sample songs in `src/assets/sampleSongs.ts`
2. Update URIs to point to your MP3 files
3. Add proper metadata (title, artist, duration)

### Styling Modifications
- All styles follow iOS design guidelines
- Color scheme defined consistently across components
- Responsive design for different screen sizes
- Easy theme customization through style constants

## Testing

### iOS Simulator Testing
```bash
npx expo start --ios
```

### Authentication Testing Flow
1. Test user registration with email verification
2. Verify login/logout functionality  
3. Test password reset flow
4. Validate session persistence
5. Test error handling scenarios

### Audio Testing
1. Test playbook controls (play/pause/skip)
2. Verify progress bar functionality
3. Test volume controls
4. Validate playlist navigation
5. Test background audio capabilities

## Troubleshooting

### Common Issues

**Firebase Connection Issues**:
- Verify Firebase configuration is correct
- Check internet connectivity
- Ensure Firebase project has Authentication enabled

**Audio Playback Problems**:
- Verify MP3 file URLs are accessible
- Check iOS/Android audio permissions
- Test with different audio file formats

**Navigation Issues**:
- Clear Metro bundler cache: `npx expo start --clear`
- Restart development server
- Check for TypeScript compilation errors

### Development Tips

1. **Hot Reloading**: Enabled by default in Expo
2. **Debugging**: Use React Developer Tools and Flipper
3. **Testing**: Test on real devices for best audio performance
4. **Performance**: Monitor memory usage during audio playback

## License

This project is licensed under the MIT License.

## Support

For questions or issues:
1. Check the troubleshooting section above
2. Review Firebase and Expo documentation  
3. Check React Native community resources

---

**Built with ❤️ using React Native, Expo, and Firebase**

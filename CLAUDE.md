# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

This is a React Native Expo MP3 player application. Key commands:

```bash
# Build the project
npm run build

# Run tests
npm run test

# Lint the code
npm run lint

# Format code
npm run format

# Clean build artifacts
npm run clean
```

Note: This project uses `hereby` as the build system rather than standard npm scripts. The package.json contains TypeScript compiler-related scripts, but the actual React Native development commands would typically be:

```bash
# Start development server (standard Expo commands)
npx expo start
npx expo run:ios
npx expo run:android
```

## Architecture Overview

### Core Structure
- **React Native + Expo**: Mobile app framework with Expo for simplified development
- **Firebase Authentication**: User authentication with email verification
- **TypeScript**: Strongly typed throughout the codebase
- **React Navigation**: Navigation system with tab and stack navigators

### Key Components

**Authentication Flow** (`src/context/AuthContext.tsx`):
- Context-based authentication state management using useReducer
- Firebase auth integration with automatic state persistence via AsyncStorage
- Email verification requirement before app access

**Audio Player** (`src/hooks/useAudioPlayer.ts`):
- Custom hook managing audio playback using Expo AV
- Each user has one personal playlist (no library or shuffle functionality)
- Handles sequential track progression, volume control, and song playback
- Audio session configuration for background playback
- Position tracking with 1-second intervals

**Navigation Structure**:
- `RootNavigator`: Conditionally renders auth or main app based on authentication state
- `AuthNavigator`: Login, signup, and email verification screens
- `AppNavigator`: Main app with bottom tabs (Player, Playlist, Profile)

### File Organization
```
src/
├── components/          # Reusable UI components
│   ├── auth/           # Authentication-specific components
│   ├── common/         # Generic UI components (Button, Input, Loading)
│   └── player/         # Music player components
├── context/            # React contexts (AuthContext)
├── hooks/              # Custom hooks (useAudioPlayer, useAuth, etc.)
├── navigation/         # Navigation configuration
├── screens/            # Screen components organized by feature
├── services/           # External service integrations (Firebase, auth)
├── types/              # TypeScript type definitions
└── assets/             # Static assets and sample data
```

### Firebase Configuration
Firebase config is in `src/services/firebase.ts` with placeholder values. Real Firebase credentials need to be configured for authentication to work.

### State Management
- Authentication: Context + useReducer pattern
- Audio playback: Custom hook with internal useState
- No external state management library (Redux, Zustand) used

### Audio Implementation
Uses Expo AV with audio session configured for:
- Background playback capability
- iOS silent mode support
- Android audio ducking
- Automatic track progression on completion

### Sample Data
Sample songs are defined in `src/assets/sampleSongs.ts` with placeholder URLs. Real implementation would need actual audio file URLs or local file access.

### Playlist Model
- Each user has one personal playlist
- No library, multiple playlists, shuffle, or add-to-playlist functionality
- Sequential playback with next/previous track controls
- Only function available: `removeSongFromPlaylist(songId)` - to remove songs from the playlist
- To be implemented with backend API endpoint

## Git Commit Message Convention

This project follows a structured commit message format to maintain clear project history and enable automated tooling.

### Format
```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

### Types
- **feat**: New feature or functionality
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, missing semicolons, etc.)
- **refactor**: Code refactoring without changing functionality
- **perf**: Performance improvements
- **test**: Adding or updating tests
- **build**: Changes to build system or external dependencies
- **ci**: Changes to CI/CD configuration
- **chore**: Maintenance tasks, dependency updates

### Scopes (Optional)
- **auth**: Authentication related changes
- **player**: Audio player functionality
- **ui**: User interface components
- **nav**: Navigation changes
- **firebase**: Firebase configuration or integration
- **deps**: Dependency updates

### Examples
```
feat(player): add volume control slider
fix(auth): resolve email verification redirect loop
docs: update installation instructions
refactor(ui): extract common button component
style(player): improve progress bar styling
test(auth): add unit tests for login flow
build(deps): update expo to v53
chore: update Firebase configuration
```

### Rules
1. Use present tense ("add" not "added")
2. Use imperative mood ("fix" not "fixes")
3. Keep the first line under 72 characters
4. Reference issues/PRs in the footer when applicable
5. Break down large changes into smaller, focused commits
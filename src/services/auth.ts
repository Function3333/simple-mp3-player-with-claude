import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiClient } from './api';
import { AuthCredentials, SignUpCredentials, User, LoginResponse, SignUpResponse, DisplayNameVerificationResponse, EmailVerificationResponse, EmailVerificationCodeSentResponse, BackendResponse, LoginData } from '../types';

const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';
const USER_KEY = 'user_data';

export const createUser = async (credentials: SignUpCredentials): Promise<SignUpResponse> => {
  if (credentials.password !== credentials.confirmPassword) {
    throw new Error('Passwords do not match');
  }

  if (credentials.password.length < 6) {
    throw new Error('Password should be at least 6 characters long');
  }

  const response = await apiClient.post<SignUpResponse>('/auth/signup', {
    email: credentials.email,
    password: credentials.password,
    displayName: credentials.displayName,
  });

  return response;
};

export const signInUser = async (credentials: AuthCredentials): Promise<{ user: User; token: string }> => {
  const response = await apiClient.post<BackendResponse<string>>('/auth/login', {
    email: credentials.email,
    password: credentials.password,
  });

  // Check response status
  if (response.status !== 'OK' || !response.data) {
    throw new Error('Login failed: Invalid credentials');
  }

  // Parse the data string which contains the actual login data
  const loginData: LoginData = JSON.parse(response.data);

  // Create user object from login data
  const user: User = {
    id: loginData.email, // Using email as ID since backend doesn't provide separate ID
    email: loginData.email,
    displayName: loginData.name,
    emailVerified: true, // Assuming verified if login is successful
  };

  // Store access token and user data
  await Promise.all([
    AsyncStorage.setItem(ACCESS_TOKEN_KEY, loginData.access_token),
    AsyncStorage.setItem(REFRESH_TOKEN_KEY, loginData.refresh_token),
    AsyncStorage.setItem(USER_KEY, JSON.stringify(user)),
  ]);

  const storageUser = await AsyncStorage.getItem(USER_KEY);
  const storageAccessToken = await AsyncStorage.getItem(ACCESS_TOKEN_KEY);
  const storageRefreshToken = await AsyncStorage.getItem(REFRESH_TOKEN_KEY);
  
  console.log(`Storage User : ${storageUser}`);
  console.log(`Storage Access Token : ${storageAccessToken}`);
  console.log(`Storage Refresh Token : ${storageRefreshToken}`);

  return {
    user,
    token: loginData.access_token,
  };
};

export const signOutUser = async (): Promise<void> => {
  const token = await AsyncStorage.getItem(ACCESS_TOKEN_KEY);
  
  if (token) {
    try {
      // Notify backend about logout
      await apiClient.post('/auth/logout', {}, token);
    } catch (error) {
      // Continue with local logout even if backend call fails
      console.warn('Failed to notify backend about logout:', error);
    }
  }

  // Clear stored data
  await Promise.all([
    AsyncStorage.removeItem(ACCESS_TOKEN_KEY),
    AsyncStorage.removeItem(REFRESH_TOKEN_KEY),
    AsyncStorage.removeItem(USER_KEY),
  ]);
};

export const sendEmailVerification = async (): Promise<void> => {
  const token = await AsyncStorage.getItem(ACCESS_TOKEN_KEY);
  
  if (!token) {
    throw new Error('No user is currently signed in');
  }

  await apiClient.post('/auth/send-verification', {}, token);
};

export const resetPassword = async (email: string): Promise<void> => {
  await apiClient.post('/auth/reset-password', { email });
};

export const getCurrentUser = async (): Promise<{ user: User; token: string } | null> => {
  try {
    const [token, userData] = await Promise.all([
      AsyncStorage.getItem(ACCESS_TOKEN_KEY),
      AsyncStorage.getItem(USER_KEY),
    ]);

    if (!token || !userData) {
      return null;
    }

    const user = JSON.parse(userData);
    
    // Verify token is still valid
    try {
      await apiClient.get('/auth/verify', token);
      return { user, token };
    } catch (error) {
      // Token is invalid, clear storage
      await Promise.all([
        AsyncStorage.removeItem(ACCESS_TOKEN_KEY),
        AsyncStorage.removeItem(USER_KEY),
      ]);
      return null;
    }
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

export const updateUserProfile = async (updates: Partial<User>): Promise<User> => {
  const token = await AsyncStorage.getItem(ACCESS_TOKEN_KEY);

  if (!token) {
    throw new Error('No user is currently signed in');
  }

  const response = await apiClient.put<{ user: User }>('/auth/profile', updates, token);

  // Update stored user data
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(response.user));

  return response.user;
};

export const verifyDisplayName = async (displayName: string): Promise<DisplayNameVerificationResponse> => {
  if (!displayName || displayName.trim().length === 0) {
    throw new Error('Display name cannot be empty');
  }

  const response = await apiClient.post<DisplayNameVerificationResponse>('/auth/verify-displayname', {
    displayName: displayName.trim(),
  });

  return response;
};

export const sendEmailVerificationCode = async (email: string): Promise<EmailVerificationCodeSentResponse> => {
  if (!email || email.trim().length === 0) {
    throw new Error('Email cannot be empty');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    throw new Error('Invalid email format');
  }

  const response = await apiClient.post<EmailVerificationCodeSentResponse>('/auth/send-email-code', {
    email: email.trim(),
  });

  return response;
};

export const verifyEmailWithCode = async (email: string, code: string): Promise<EmailVerificationResponse> => {
  if (!email || email.trim().length === 0) {
    throw new Error('Email cannot be empty');
  }

  if (!code || code.trim().length === 0) {
    throw new Error('Verification code cannot be empty');
  }

  const response = await apiClient.post<EmailVerificationResponse>('/auth/verify-email', {
    email: email.trim(),
    code: code.trim(),
  });

  return response;
};
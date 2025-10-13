export interface User {
  id: string;
  email: string;
  displayName?: string;
  emailVerified: boolean;
  photoURL?: string;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface SignUpCredentials extends AuthCredentials {
  displayName: string;
  confirmPassword: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

export interface AuthContextType extends AuthState {
  signIn: (credentials: AuthCredentials) => Promise<void>;
  signUp: (credentials: SignUpCredentials) => Promise<SignUpResponse>;
  signOut: () => Promise<void>;
  sendEmailVerification: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  clearError: () => void;
}

// Backend API response types
export interface LoginResponse {
  user: User;
  token: string;
  message?: string;
}

export interface SignUpResponse {
  status: string;
  user?: User;
  token?: string;
  message?: string;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: any;
}

export interface DisplayNameVerificationResponse {
  status: string;
  result: string;
  data?: string;
}

export interface EmailVerificationCodeSentResponse {
  status: string;
  result: string;
  data?: string;
}

export interface EmailVerificationResponse {
  status: string;
  result: string;
  data?: string;
}

// API configuration
export interface ApiConfig {
  baseURL: string;
  timeout?: number;
}
import React, { createContext, useContext, useEffect, useReducer, ReactNode } from 'react';
import { AuthContextType, AuthState, AuthCredentials, SignUpCredentials, User, SignUpResponse } from '../types';
import {
  createUser,
  signInUser,
  signOutUser,
  sendEmailVerification,
  resetPassword,
  getCurrentUser,
} from '../services/auth';

type AuthAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_USER_AND_TOKEN'; payload: { user: User | null; token: string | null } }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'CLEAR_ERROR' };

const initialState: AuthState = {
  user: null,
  token: null,
  isLoading: true,
  isAuthenticated: false,
  error: null,
};

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_USER_AND_TOKEN':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: !!action.payload.user && !!action.payload.token,
        isLoading: false,
        error: null,
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const currentUser = await getCurrentUser();
        if (currentUser) {
          dispatch({ 
            type: 'SET_USER_AND_TOKEN', 
            payload: { user: currentUser.user, token: currentUser.token } 
          });
        } else {
          dispatch({ 
            type: 'SET_USER_AND_TOKEN', 
            payload: { user: null, token: null } 
          });
        }
      } catch (error) {
        console.error('Failed to initialize auth:', error);
        dispatch({ 
          type: 'SET_USER_AND_TOKEN', 
          payload: { user: null, token: null } 
        });
      }
    };

    initializeAuth();
  }, []);

  const signIn = async (credentials: AuthCredentials): Promise<void> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'CLEAR_ERROR' });
      const response = await signInUser(credentials);
      dispatch({ 
        type: 'SET_USER_AND_TOKEN', 
        payload: { user: response.user, token: response.token } 
      });
    } catch (error) {
      const message = error.message;
      
      switch (message) {
        case "UNAUTHORIZED":
          dispatch({ type: 'SET_ERROR', payload: 'Incorrect username or password.'}); 
          break;
        default:
          dispatch({ type: 'SET_ERROR', payload: 'Login failed Please try later'}); 
          break;
      }
    }
  };

  const signUp = async (credentials: SignUpCredentials): Promise<SignUpResponse> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'CLEAR_ERROR' });
      const response = await createUser(credentials);

      if (response.status === 'OK') {
        dispatch({ type: 'SET_LOADING', payload: false });
        return { status: 'OK', message: response.message };
      } else {
        dispatch({ type: 'SET_ERROR', payload: response.message || 'Sign up failed' });
        dispatch({ type: 'SET_LOADING', payload: false });
        return { status: response.status, message: response.message || 'Sign up failed' };
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Sign up failed';
      dispatch({ type: 'SET_ERROR', payload: message });
      dispatch({ type: 'SET_LOADING', payload: false });
      return { status: 'INTERNAL_SERVER_ERROR', message };
    }
  };

  const signOut = async (): Promise<void> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      await signOutUser();
      dispatch({ 
        type: 'SET_USER_AND_TOKEN', 
        payload: { user: null, token: null } 
      });
    } catch (error) {
      const message = "Sign out failed";
      dispatch({ type: 'SET_ERROR', payload: message });
    }
  };

  const handleSendEmailVerification = async (): Promise<void> => {
    try {
      await sendEmailVerification();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to send verification email';
      dispatch({ type: 'SET_ERROR', payload: message });
    }
  };

  const handleResetPassword = async (email: string): Promise<void> => {
    try {
      await resetPassword(email);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to send reset email';
      dispatch({ type: 'SET_ERROR', payload: message });
    }
  };

  const clearError = (): void => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const contextValue: AuthContextType = {
    ...state,
    signIn,
    signUp,
    signOut,
    sendEmailVerification: handleSendEmailVerification,
    resetPassword: handleResetPassword,
    clearError,
  };

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
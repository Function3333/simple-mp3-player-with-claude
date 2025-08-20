import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthNavigator } from './AuthNavigator';
import { AppNavigator } from './AppNavigator';
import { useAuth } from '../hooks/useAuth';
import { Loading } from '../components/common/Loading';

export const RootNavigator: React.FC = () => {
  const { user, isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return <Loading text="Loading..." overlay />;
  }

  // Check if user is authenticated and email is verified
  const shouldShowApp = isAuthenticated && user?.emailVerified;

  return (
    <NavigationContainer>
      {shouldShowApp ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};
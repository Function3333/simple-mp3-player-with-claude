import React, { useEffect } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { LoginForm } from '../../components/auth/LoginForm';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { AuthStackParamList } from '../../navigation/AuthNavigator';

interface LoginScreenProps {
  navigation: any;
  route: RouteProp<AuthStackParamList, 'Login'>;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation, route }) => {
  const handleNavigateToSignup = () => {
    // Clear the error message when navigating to signup
    navigation.setParams({ errorMessage: undefined });
    navigation.navigate('Signup');
  };

  const handleForgotPassword = () => {
    // Clear the error message when navigating to forgot password
    navigation.setParams({ errorMessage: undefined });
    // TODO: Navigate to forgot password screen or handle inline
    navigation.navigate('ForgotPassword');
  };

  // Clear error message when screen loses focus (user navigates away)
  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      navigation.setParams({ errorMessage: undefined });
    });

    return unsubscribe;
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <LoginForm
        onNavigateToSignup={handleNavigateToSignup}
        onForgotPassword={handleForgotPassword}
        signupErrorMessage={route.params?.errorMessage}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
});
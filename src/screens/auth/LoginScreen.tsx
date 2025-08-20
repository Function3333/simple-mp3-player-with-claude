import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { LoginForm } from '../../components/auth/LoginForm';

interface LoginScreenProps {
  navigation: any;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const handleNavigateToSignup = () => {
    navigation.navigate('Signup');
  };

  const handleForgotPassword = () => {
    // TODO: Navigate to forgot password screen or handle inline
    navigation.navigate('ForgotPassword');
  };

  return (
    <SafeAreaView style={styles.container}>
      <LoginForm
        onNavigateToSignup={handleNavigateToSignup}
        onForgotPassword={handleForgotPassword}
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
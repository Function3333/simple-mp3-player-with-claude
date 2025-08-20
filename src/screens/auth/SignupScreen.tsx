import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { SignupForm } from '../../components/auth/SignupForm';

interface SignupScreenProps {
  navigation: any;
}

export const SignupScreen: React.FC<SignupScreenProps> = ({ navigation }) => {
  const handleNavigateToLogin = () => {
    navigation.navigate('Login');
  };

  const handleSignupSuccess = () => {
    navigation.navigate('EmailVerification');
  };

  return (
    <SafeAreaView style={styles.container}>
      <SignupForm
        onNavigateToLogin={handleNavigateToLogin}
        onSignupSuccess={handleSignupSuccess}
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
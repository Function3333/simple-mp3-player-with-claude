import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { EmailVerification } from '../../components/auth/EmailVerification';

interface EmailVerificationScreenProps {
  navigation: any;
}

export const EmailVerificationScreen: React.FC<EmailVerificationScreenProps> = ({
  navigation,
}) => {
  const handleVerificationComplete = () => {
    // Navigation will be handled by the auth state change in RootNavigator
    // The user will automatically be redirected to the app content
  };

  const handleBackToLogin = () => {
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <EmailVerification
        onVerificationComplete={handleVerificationComplete}
        onBackToLogin={handleBackToLogin}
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
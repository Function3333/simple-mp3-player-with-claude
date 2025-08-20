import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../common/Button';
import { useAuth } from '../../context/AuthContext';

interface EmailVerificationProps {
  onVerificationComplete: () => void;
  onBackToLogin: () => void;
}

export const EmailVerification: React.FC<EmailVerificationProps> = ({
  onVerificationComplete,
  onBackToLogin,
}) => {
  const [isResending, setIsResending] = useState(false);
  const [canResend, setCanResend] = useState(true);
  const [countdown, setCountdown] = useState(0);

  const { user, sendEmailVerification, signOut } = useAuth();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (countdown > 0) {
      interval = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [countdown]);

  const handleResendEmail = async () => {
    try {
      setIsResending(true);
      await sendEmailVerification();
      setCanResend(false);
      setCountdown(60); // 1 minute cooldown
      Alert.alert(
        'Email Sent',
        'Verification email has been sent to your email address.'
      );
    } catch (error) {
      Alert.alert(
        'Error',
        'Failed to send verification email. Please try again.'
      );
    } finally {
      setIsResending(false);
    }
  };

  const handleCheckVerification = () => {
    // In a real app, you'd reload the user to check verification status
    // For now, we'll simulate the check
    if (user?.emailVerified) {
      onVerificationComplete();
    } else {
      Alert.alert(
        'Not Verified',
        'Please check your email and click the verification link before continuing.',
        [
          { text: 'OK' },
          { text: 'Resend Email', onPress: handleResendEmail },
        ]
      );
    }
  };

  const handleBackToLogin = async () => {
    try {
      await signOut();
      onBackToLogin();
    } catch (error) {
      onBackToLogin();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Ionicons name="mail" size={64} color="#007AFF" />
        </View>
        
        <Text style={styles.title}>Verify Your Email</Text>
        
        <Text style={styles.description}>
          We've sent a verification email to:
        </Text>
        
        <Text style={styles.email}>{user?.email}</Text>
        
        <Text style={styles.instructions}>
          Please check your email and click the verification link to complete your account setup.
        </Text>

        <View style={styles.buttonContainer}>
          <Button
            title="I've Verified My Email"
            onPress={handleCheckVerification}
            style={styles.primaryButton}
          />

          <Button
            title={
              canResend
                ? 'Resend Verification Email'
                : `Resend in ${countdown}s`
            }
            variant="outline"
            onPress={handleResendEmail}
            disabled={!canResend}
            loading={isResending}
            style={styles.secondaryButton}
          />

          <Button
            title="Back to Login"
            variant="secondary"
            size="small"
            onPress={handleBackToLogin}
            style={styles.backButton}
          />
        </View>

        <View style={styles.helpContainer}>
          <Text style={styles.helpText}>
            Didn't receive the email? Check your spam folder or try resending.
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    padding: 20,
  },
  content: {
    backgroundColor: '#FFFFFF',
    padding: 32,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    marginBottom: 24,
    padding: 20,
    backgroundColor: '#E8F4FD',
    borderRadius: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
    textAlign: 'center',
    marginBottom: 16,
  },
  instructions: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  primaryButton: {
    marginBottom: 4,
  },
  secondaryButton: {
    marginBottom: 4,
  },
  backButton: {
    marginTop: 8,
  },
  helpContainer: {
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  helpText: {
    fontSize: 12,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 16,
  },
});
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Switch,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { useAuth } from '../../context/AuthContext';
import { verifyDisplayName, sendEmailVerificationCode, verifyEmailWithCode } from '../../services/auth';

interface SignupFormProps {
  onNavigateToLogin: () => void;
  onNavigateToLoginWithError: (errorMessage: string) => void;
  onSignupSuccess: () => void;
}

export const SignupForm: React.FC<SignupFormProps> = ({
  onNavigateToLogin,
  onNavigateToLoginWithError,
  onSignupSuccess,
}) => {
  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [displayNameVerification, setDisplayNameVerification] = useState<{
    status: 'idle' | 'checking' | 'success' | 'error';
    message: string;
  }>({ status: 'idle', message: '' });
  const [emailVerification, setEmailVerification] = useState<{
    status: 'idle' | 'code-sent' | 'checking' | 'success' | 'error';
    message: string;
  }>({ status: 'idle', message: '' });
  const [verificationCode, setVerificationCode] = useState('');

  const { signUp, isLoading, error, clearError } = useAuth();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const getPasswordStrength = (password: string) => {
    if (password.length < 6) return 'weak';
    if (password.length >= 8 && /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      return 'strong';
    }
    return 'medium';
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
    clearError();

    // Reset display name verification when display name changes
    if (field === 'displayName') {
      setDisplayNameVerification({ status: 'idle', message: '' });
    }
    // Reset email verification when email changes
    if (field === 'email') {
      setEmailVerification({ status: 'idle', message: '' });
      setVerificationCode('');
    }
  };

  const handleVerifyDisplayName = async () => {
    if (!formData.displayName.trim()) {
      setErrors(prev => ({ ...prev, displayName: 'Display name is required' }));
      return;
    }

    if (formData.displayName.trim().length < 2) {
      setErrors(prev => ({ ...prev, displayName: 'Display name must be at least 2 characters' }));
      return;
    }

    setDisplayNameVerification({ status: 'checking', message: '' });

    try {
      const result = await verifyDisplayName(formData.displayName.trim());

      if (result.status == "OK") {
        setDisplayNameVerification({
          status: 'success',
          message: 'Display name is available',
        });
      } else {
        setDisplayNameVerification({
          status: 'error',
          message: 'Display name is already taken',
        });
      }
    } catch (err) {
      setDisplayNameVerification({
        status: 'error',
        message: 'Verify failed, Please try later',
      });
    }
  };

  const handleSendEmailCode = async () => {
    if (!formData.email.trim()) {
      setErrors(prev => ({ ...prev, email: 'Email is required' }));
      return;
    }

    if (!validateEmail(formData.email)) {
      setErrors(prev => ({ ...prev, email: 'Please enter a valid email address' }));
      return;
    }

    setEmailVerification({ status: 'checking', message: '' });

    try {
      const result = await sendEmailVerificationCode(formData.email.trim());

      if (result.status == "OK") {
        setEmailVerification({
          status: 'code-sent',
          message: 'Verification code sent to your email',
        });
      } else {
        setEmailVerification({
          status: 'error',
          message: 'Failed to send verification code',
        });
      }
    } catch (err) {
      setEmailVerification({
        status: 'error',
        message: 'Failed to send verification code, Please try later',
      });
    }
  };

  const handleSubmitVerificationCode = async () => {
    if (!verificationCode.trim()) {
      setEmailVerification({
        status: 'code-sent',
        message: 'Please enter the verification code',
      });
      return;
    }

    setEmailVerification({ status: 'checking', message: '' });

    try {
      const result = await verifyEmailWithCode(formData.email.trim(), verificationCode.trim());
      
      switch (result.status) {
        case 'OK':
          setEmailVerification({
            status: 'success',
            message: 'Email verified successfully',
          });
          break;

        case 'CONFLICT':
          setEmailVerification({
            status: 'code-sent',
            message: 'This email is already registered',
          });          
          break;

        case 'NOT_FOUND':
          setEmailVerification({
            status: 'code-sent',
            message: 'Invalid verification code',
          });
          break;
      
        default:
          setEmailVerification({
            status: 'code-sent',
            message: 'Failed to verify code, Please try later',
          });
          break;
      }
    } catch (err) {
      setEmailVerification({
        status: 'code-sent',
        message: 'Failed to verify code, Please try later',
      });
    }
  };

  const validateForm = () => {
    const newErrors = {
      displayName: '',
      email: '',
      password: '',
      confirmPassword: '',
    };
    let isValid = true;

    if (!formData.displayName.trim()) {
      newErrors.displayName = 'Display name is required';
      isValid = false;
    } else if (formData.displayName.trim().length < 2) {
      newErrors.displayName = 'Display name must be at least 2 characters';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
      isValid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
      isValid = false;
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSignup = async () => {
    if (!validateForm()) return;

    if (!agreeToTerms) {
      // Handle terms agreement error
      return;
    }

    try {
      const result = await signUp({
        displayName: formData.displayName.trim(),
        email: formData.email.trim(),
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      });
      
      if(result.status != 'OK') {
        onSignupSuccess();
      } else {
        onNavigateToLoginWithError('Sign up failed. Please try later');
      }
      
    } catch (err) {
      onNavigateToLoginWithError('Sign up failed. Please try later');
    }
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthColor = {
    weak: '#FF3B30',
    medium: '#FF9500',
    strong: '#34C759',
  }[passwordStrength];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.form}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Sign up to get started</Text>

          {error && <Text style={styles.error}>{error}</Text>}

          <View>
            <View style={styles.displayNameContainer}>
              <View style={styles.displayNameInput}>
                <Input
                  label="Display Name"
                  placeholder="Enter your name"
                  value={formData.displayName}
                  onChangeText={(value) => handleInputChange('displayName', value)}
                  leftIcon="person"
                  error={errors.displayName}
                />
              </View>
              <TouchableOpacity
                style={styles.verifyButton}
                onPress={handleVerifyDisplayName}
                disabled={displayNameVerification.status === 'checking' || !formData.displayName.trim()}
              >
                {displayNameVerification.status === 'checking' ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  <Text style={styles.verifyButtonText}>Verify</Text>
                )}
              </TouchableOpacity>
            </View>
            {displayNameVerification.status !== 'idle' && displayNameVerification.message && (
              <Text
                style={[
                  styles.verificationMessage,
                  displayNameVerification.status === 'success' ? styles.successMessage : styles.errorMessage,
                ]}
              >
                {displayNameVerification.message}
              </Text>
            )}
          </View>

          <View>
            <View style={styles.displayNameContainer}>
              <View style={styles.displayNameInput}>
                <Input
                  label="Email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChangeText={(value) => handleInputChange('email', value)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  leftIcon="mail"
                  error={errors.email}
                />
              </View>
              <TouchableOpacity
                style={styles.verifyButton}
                onPress={handleSendEmailCode}
                disabled={emailVerification.status === 'checking' || emailVerification.status === 'code-sent' || emailVerification.status === 'success' || !formData.email.trim()}
              >
                {emailVerification.status === 'checking' ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  <Text style={styles.verifyButtonText}>Verify</Text>
                )}
              </TouchableOpacity>
            </View>

            {(emailVerification.status === 'code-sent' || emailVerification.status === 'checking') && (
              <View style={styles.codeContainer}>
                <View style={styles.codeInput}>
                  <Input
                    label="Verification Code"
                    placeholder="Enter code from email"
                    value={verificationCode}
                    onChangeText={setVerificationCode}
                    keyboardType="number-pad"
                    leftIcon="key"
                  />
                </View>
                <TouchableOpacity
                  style={styles.submitButton}
                  onPress={handleSubmitVerificationCode}
                  disabled={emailVerification.status === 'checking' || !verificationCode.trim()}
                >
                  {emailVerification.status === 'checking' ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <Text style={styles.submitButtonText}>Submit</Text>
                  )}
                </TouchableOpacity>
              </View>
            )}

            {emailVerification.status !== 'idle' && emailVerification.message && (
              <Text
                style={[
                  styles.verificationMessage,
                  emailVerification.status === 'success' ? styles.successMessage : styles.errorMessage,
                ]}
              >
                {emailVerification.message}
              </Text>
            )}
          </View>

          <Input
            label="Password"
            placeholder="Enter your password"
            value={formData.password}
            onChangeText={(value) => handleInputChange('password', value)}
            isPassword
            leftIcon="lock-closed"
            error={errors.password}
          />

          {formData.password.length > 0 && (
            <View style={styles.passwordStrength}>
              <Text style={styles.strengthLabel}>Password strength: </Text>
              <Text style={[styles.strengthValue, { color: strengthColor }]}>
                {passwordStrength.toUpperCase()}
              </Text>
            </View>
          )}

          <Input
            label="Confirm Password"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChangeText={(value) => handleInputChange('confirmPassword', value)}
            isPassword
            leftIcon="lock-closed"
            error={errors.confirmPassword}
          />

          <View style={styles.termsContainer}>
            <Switch
              value={agreeToTerms}
              onValueChange={setAgreeToTerms}
              trackColor={{ false: '#D1D1D6', true: '#007AFF' }}
              thumbColor="#FFFFFF"
            />
            <Text style={styles.termsText}>
              I agree to the Terms of Service and Privacy Policy
            </Text>
          </View>

          <Button
            title="Sign Up"
            onPress={handleSignup}
            loading={isLoading}
            disabled={!agreeToTerms || displayNameVerification.status !== 'success' || emailVerification.status !== 'success'}
            style={styles.signupButton}
          />

          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <Button
              title="Sign In"
              variant="secondary"
              size="small"
              onPress={onNavigateToLogin}
              style={styles.loginButton}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  form: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    marginBottom: 32,
  },
  error: {
    fontSize: 14,
    color: '#FF3B30',
    textAlign: 'center',
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#FFF5F5',
    borderRadius: 8,
  },
  passwordStrength: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: -12,
    marginBottom: 16,
  },
  strengthLabel: {
    fontSize: 14,
    color: '#8E8E93',
  },
  strengthValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    paddingVertical: 8,
  },
  termsText: {
    flex: 1,
    fontSize: 14,
    color: '#8E8E93',
    marginLeft: 12,
  },
  signupButton: {
    marginBottom: 16,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  loginText: {
    fontSize: 16,
    color: '#8E8E93',
  },
  loginButton: {
    paddingHorizontal: 0,
    backgroundColor: 'transparent',
  },
  displayNameContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  displayNameInput: {
    flex: 1,
  },
  verifyButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 80,
    height: 48,
    marginTop: 24,
  },
  verifyButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  verificationMessage: {
    fontSize: 12,
    marginTop: 4,
    marginBottom: 12,
  },
  successMessage: {
    color: '#34C759',
  },
  errorMessage: {
    color: '#FF3B30',
  },
  codeContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 8,
  },
  codeInput: {
    flex: 1,
  },
  submitButton: {
    backgroundColor: '#34C759',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 80,
    height: 48,
    marginTop: 24,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
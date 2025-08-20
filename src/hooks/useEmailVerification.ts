import { useState, useCallback } from 'react';
import { useAuth } from './useAuth';

export const useEmailVerification = () => {
  const [isResending, setIsResending] = useState(false);
  const [canResend, setCanResend] = useState(true);
  const [countdown, setCountdown] = useState(0);
  
  const { sendEmailVerification, user } = useAuth();

  const startCountdown = useCallback((seconds: number = 60) => {
    setCanResend(false);
    setCountdown(seconds);
    
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  const resendVerificationEmail = useCallback(async () => {
    if (!canResend || !user) {
      throw new Error('Cannot resend email at this time');
    }

    try {
      setIsResending(true);
      await sendEmailVerification();
      startCountdown(60);
      return { success: true, message: 'Verification email sent successfully' };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to send verification email';
      throw new Error(message);
    } finally {
      setIsResending(false);
    }
  }, [canResend, user, sendEmailVerification, startCountdown]);

  const checkVerificationStatus = useCallback(() => {
    // In a real app, you'd reload the user to check verification status
    // For now, we return the current user's verification status
    return user?.emailVerified || false;
  }, [user]);

  return {
    isResending,
    canResend,
    countdown,
    resendVerificationEmail,
    checkVerificationStatus,
    user,
  };
};
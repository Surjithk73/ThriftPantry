import React, { useState } from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import Button from './Button';
import Input from './Input';
import { auth } from '../config/firebase';
import { useAuth } from '../contexts/AuthContext';
import { authAPI } from '../api/auth';

interface PhoneSignInButtonProps {
  mode: 'signin' | 'signup';
}

const PhoneSignInButton: React.FC<PhoneSignInButtonProps> = ({ mode }) => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const setupRecaptcha = () => {
    if (!(window as any).recaptchaVerifier) {
      (window as any).recaptchaVerifier = new RecaptchaVerifier(
        auth,
        'recaptcha-container',
        {
          size: 'invisible',
          callback: () => {
            // reCAPTCHA solved
          },
        }
      );
    }
  };

  const handleSendCode = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }

    setIsLoading(true);
    try {
      setupRecaptcha();
      const appVerifier = (window as any).recaptchaVerifier;
      
      // Format phone number (assuming US format, adjust as needed)
      const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+1${phoneNumber.replace(/\D/g, '')}`;
      
      const result = await signInWithPhoneNumber(auth, formattedPhone, appVerifier);
      setConfirmationResult(result);
      setStep('code');
      toast.success('Verification code sent to your phone!');
    } catch (error: any) {
      console.error('Phone authentication error:', error);
      toast.error(`Failed to send code: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyCode = async () => {
    if (!verificationCode || verificationCode.length !== 6) {
      toast.error('Please enter the 6-digit code');
      return;
    }

    if (!confirmationResult) {
      toast.error('Please request a code first');
      return;
    }

    setIsLoading(true);
    try {
      const result = await confirmationResult.confirm(verificationCode);
      const idToken = await result.user.getIdToken();

      // Send the ID token to your backend
      const response = await authAPI.phoneAuth(idToken, phoneNumber);
      login(response);
      toast.success(`Successfully ${mode === 'signin' ? 'signed in' : 'signed up'}!`);
      
      // Redirect based on role
      if (response.user.role === 'business') {
        navigate('/dashboard');
      } else {
        navigate('/home');
      }
    } catch (error: any) {
      console.error('Verification error:', error);
      toast.error('Invalid verification code');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    setStep('phone');
    setVerificationCode('');
  };

  return (
    <div>
      <div id="recaptcha-container"></div>
      
      {step === 'phone' ? (
        <div className="space-y-3">
          <Input
            label="Phone Number"
            type="tel"
            placeholder="+1 (555) 123-4567"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            leftIcon={<Phone className="h-5 w-5 text-gray-400" />}
            helperText="Enter your phone number with country code"
          />
          <Button
            onClick={handleSendCode}
            variant="primary"
            fullWidth
            isLoading={isLoading}
            className="flex items-center justify-center space-x-2"
          >
            <span>Send Verification Code</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-sm text-gray-600 mb-3">
            We sent a 6-digit code to <strong>{phoneNumber}</strong>
          </div>
          <Input
            label="Verification Code"
            type="text"
            placeholder="000000"
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            maxLength={6}
            helperText="Enter the 6-digit code sent to your phone"
          />
          <div className="flex space-x-2">
            <Button
              onClick={handleBack}
              variant="outline"
              className="flex-1"
            >
              Back
            </Button>
            <Button
              onClick={handleVerifyCode}
              variant="primary"
              className="flex-1"
              isLoading={isLoading}
            >
              Verify & Continue
            </Button>
          </div>
          <button
            onClick={handleSendCode}
            className="text-sm text-primary-600 hover:text-primary-700 w-full text-center"
            disabled={isLoading}
          >
            Resend code
          </button>
        </div>
      )}
    </div>
  );
};

export default PhoneSignInButton;


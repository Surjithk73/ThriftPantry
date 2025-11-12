import React, { useState } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext';
import { FcGoogle } from 'react-icons/fc';
import { Loader2 } from 'lucide-react';

interface GoogleSignInButtonProps {
  mode?: 'signin' | 'signup';
}

const GoogleSignInButton: React.FC<GoogleSignInButtonProps> = ({ mode = 'signin' }) => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Create user object for context
      const authResponse = {
        token: await user.getIdToken(),
        user: {
          id: user.uid,
          email: user.email || '',
          name: user.displayName || '',
          role: 'user' as 'user' | 'business', // Default to user, can be updated later
          createdAt: user.metadata.creationTime || new Date().toISOString(),
        },
      };

      // Save to context
      login(authResponse);

      toast.success(`Welcome ${user.displayName || 'back'}!`);
      
      // Redirect based on role (defaulting to user home)
      if (authResponse.user.role === 'business') {
        navigate('/dashboard');
      } else {
        navigate('/home');
      }
    } catch (error: any) {
      console.error('Google Sign-In Error:', error);
      
      if (error.code === 'auth/popup-closed-by-user') {
        toast.info('Sign-in cancelled');
      } else if (error.code === 'auth/popup-blocked') {
        toast.error('Pop-up blocked. Please enable pop-ups for this site.');
      } else {
        toast.error('Failed to sign in with Google. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleGoogleSignIn}
      disabled={isLoading}
      className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-colors duration-200 font-medium text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <>
          <Loader2 className="h-5 w-5 mr-2 animate-spin" />
          Signing in...
        </>
      ) : (
        <>
          <FcGoogle className="h-5 w-5 mr-2" />
          {mode === 'signin' ? 'Sign in with Google' : 'Sign up with Google'}
        </>
      )}
    </button>
  );
};

export default GoogleSignInButton;


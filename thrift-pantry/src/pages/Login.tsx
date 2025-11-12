import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ShoppingBag, Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext';
import { loginWithEmail, registerWithEmail, loginWithGoogle } from '../services/auth';
import { FcGoogle } from 'react-icons/fc';
import { FaApple, FaGithub } from 'react-icons/fa';

const NewLogin: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  const handleDemoLogin = async (email: string, password: string, role: 'user' | 'business', brandName?: string) => {
    setIsLoading(true);
    try {
      // Try to login first
      const response = await loginWithEmail(email, password);
      login(response);
      toast.success('Login successful!');
      
      if (response.user.role === 'business') {
        navigate('/dashboard');
      } else {
        navigate('/home');
      }
    } catch (error: any) {
      // If login fails, it means the demo account doesn't exist yet
      // Create it automatically
      if (error.message.includes('user-not-found') || error.message.includes('invalid-credential')) {
        try {
          const restaurantName = brandName || (role === 'business' ? 'Demo Restaurant' : undefined);
          const registerResponse = await registerWithEmail(
            email,
            password,
            restaurantName || 'Demo User',
            role,
            restaurantName,
            role === 'business' ? {
              description: brandName ? `${brandName} - Multi-branch restaurant chain` : 'A demo restaurant for testing',
              address: brandName ? 'Multiple locations in Chennai' : '123 Demo Street, Demo City',
              phone: '+91 44 1234 5678',
              cuisine: brandName === 'Buhari Hotel' ? ['Biryani', 'North Indian', 'Mughlai'] : brandName === 'Saravana Bhavan' ? ['South Indian', 'Vegetarian'] : ['Mixed']
            } : undefined
          );
          
          login(registerResponse);
          toast.success(`${brandName || 'Demo'} account created and logged in!`);
          
          if (registerResponse.user.role === 'business') {
            navigate('/dashboard');
          } else {
            navigate('/home');
          }
        } catch (createError: any) {
          console.error('Failed to create demo account:', createError);
          toast.error('Failed to login with demo credentials');
        }
      } else {
        throw error;
      }
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      const response = await loginWithGoogle();
      login(response);
      toast.success('Signed in with Google successfully!');
      
      if (response.user.role === 'business') {
        navigate('/dashboard');
      } else {
        navigate('/home');
      }
    } catch (error: any) {
      console.error('Google sign-in error:', error);
      toast.error(error.message || 'Google sign-in failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    try {
      // Check if it's a demo login
      if (formData.email === 'user@example.com' && formData.password === 'password123') {
        await handleDemoLogin('user@example.com', 'password123', 'user');
      } else if (formData.email === 'business@example.com' && formData.password === 'password123') {
        await handleDemoLogin('business@example.com', 'password123', 'business');
      } else if (formData.email === 'test2@gmail.com' && formData.password === 'password123') {
        // Buhari Hotel brand login
        await handleDemoLogin('test2@gmail.com', 'password123', 'business', 'Buhari Hotel');
      } else if (formData.email === 'test3@gmail.com' && formData.password === 'password123') {
        // Saravana Bhavan brand login
        await handleDemoLogin('test3@gmail.com', 'password123', 'business', 'Saravana Bhavan');
      } else {
        // Regular login
        const response = await loginWithEmail(formData.email, formData.password);
        login(response);
        toast.success('Login successful!');
        
        if (response.user.role === 'business') {
          navigate('/dashboard');
        } else {
          navigate('/home');
        }
      }
    } catch (error: any) {
      console.error('Login error:', error);
      toast.error(error.message || 'Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 py-6 overflow-auto">
      {/* Food-themed Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80')`,
          }}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/70" />
        {/* Animated Food Icons Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-6xl animate-float">🍕</div>
          <div className="absolute top-32 right-20 text-5xl animate-float-delayed">🍔</div>
          <div className="absolute bottom-20 left-32 text-6xl animate-float">🍜</div>
          <div className="absolute bottom-40 right-10 text-5xl animate-float-delayed">🍱</div>
          <div className="absolute top-1/2 left-1/4 text-4xl animate-float">🥗</div>
          <div className="absolute top-1/3 right-1/3 text-5xl animate-float-delayed">🍛</div>
        </div>
      </div>

      <div className="w-full max-w-sm relative z-10">
        {/* Logo */}
        <div className="text-center mb-5">
          <div className="flex items-center justify-center mb-3">
            <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-3 rounded-xl shadow-2xl">
              <ShoppingBag className="h-9 w-9 text-white" />
            </div>
          </div>
          <h1 className="text-xl font-bold text-white drop-shadow-lg">
            Welcome to <span className="text-primary-400">ThriftPantry</span>
          </h1>
          <p className="text-gray-300 mt-1 text-sm">Save food, save money, save the planet</p>
        </div>

        {/* Login Card */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-5 border border-white/20">
          {/* Title */}
          <h2 className="text-lg font-bold text-gray-900 mb-3 text-center">Sign In</h2>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="block w-full pl-10 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded cursor-pointer"
                />
                <span className="ml-2 text-gray-600">Remember me</span>
              </label>
              <Link 
                to="/forgot-password" 
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Forgot password?
              </Link>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gray-900 text-white py-2.5 px-4 rounded-lg font-medium hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500 font-medium">OR</span>
            </div>
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              className="w-full flex items-center justify-center px-4 py-2.5 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors font-medium text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FcGoogle className="h-5 w-5 mr-3" />
              Continue with Google
            </button>

            <button
              type="button"
              className="w-full flex items-center justify-center px-4 py-2.5 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors font-medium text-gray-700"
            >
              <FaApple className="h-5 w-5 mr-3" />
              Continue with Apple
            </button>

            <button
              type="button"
              className="w-full flex items-center justify-center px-4 py-2.5 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors font-medium text-gray-700"
            >
              <FaGithub className="h-5 w-5 mr-3" />
              Continue with GitHub
            </button>
          </div>

          {/* Sign Up Link */}
          <div className="mt-4 text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link 
              to="/register" 
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              Sign Up
            </Link>
          </div>
        </div>

        {/* Demo Credentials */}
        <div className="mt-5 text-center text-xs text-gray-300">
          <p className="font-medium mb-1">🔐 Demo Credentials</p>
          <p>User: user@example.com / password123</p>
          <p>Business: business@example.com / password123</p>
        </div>
      </div>
    </div>
  );
};

export default NewLogin;


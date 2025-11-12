import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ShoppingBag, Phone, Chrome } from 'lucide-react';
import { toast } from 'react-toastify';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';
import GoogleSignInButton from '../components/GoogleSignInButton';
import PhoneSignInButton from '../components/PhoneSignInButton';
import { useAuth } from '../contexts/AuthContext';
import { authAPI } from '../api/auth';
import { validateEmail, validateRequired } from '../utils/validation';

type AuthMethod = 'email' | 'phone' | 'google';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [authMethod, setAuthMethod] = useState<AuthMethod>('email');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = (): boolean => {
    const newErrors = {
      email: '',
      password: '',
    };

    if (!validateRequired(formData.email)) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!validateRequired(formData.password)) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return !newErrors.email && !newErrors.password;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await authAPI.login(formData);
      login(response);
      toast.success('Login successful!');
      
      if (response.user.role === 'business') {
        navigate('/dashboard');
      } else {
        navigate('/home');
      }
    } catch (error: any) {
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const authMethods = [
    { id: 'email', label: 'Email', icon: Mail },
    { id: 'phone', label: 'Phone', icon: Phone },
    { id: 'google', label: 'Google', icon: Chrome },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-primary-600 p-3 rounded-2xl shadow-lg">
              <ShoppingBag className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back to <span className="text-primary-600">ThriftPantry</span>
          </h1>
          <p className="text-gray-600">Sign in to continue saving food and money</p>
        </div>

        {/* Login Form */}
        <Card variant="elevated" padding="none" className="overflow-hidden">
          {/* Auth Method Tabs */}
          <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-200">
            {authMethods.map((method) => {
              const Icon = method.icon;
              return (
                <button
                  key={method.id}
                  onClick={() => setAuthMethod(method.id as AuthMethod)}
                  className={`py-4 px-4 flex flex-col items-center justify-center space-y-1 transition-all ${
                    authMethod === method.id
                      ? 'bg-white text-primary-600 border-b-2 border-primary-600 font-medium'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-sm">{method.label}</span>
                </button>
              );
            })}
          </div>

          {/* Auth Content */}
          <div className="p-6">
            {authMethod === 'email' && (
              <form onSubmit={handleSubmit} className="space-y-5">
                <Input
                  label="Email Address"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  leftIcon={<Mail className="h-5 w-5 text-gray-400" />}
                  required
                />

                <Input
                  label="Password"
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  error={errors.password}
                  leftIcon={<Lock className="h-5 w-5 text-gray-400" />}
                  required
                />

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded cursor-pointer"
                    />
                    <span className="ml-2 text-gray-600">Remember me</span>
                  </label>
                  <Link to="/forgot-password" className="text-primary-600 hover:text-primary-700 font-medium">
                    Forgot password?
                  </Link>
                </div>

                <Button type="submit" variant="primary" size="lg" fullWidth isLoading={isLoading}>
                  Sign In with Email
                </Button>
              </form>
            )}

            {authMethod === 'phone' && (
              <div className="space-y-4">
                <div className="text-center mb-4">
                  <Phone className="h-12 w-12 text-primary-600 mx-auto mb-2" />
                  <h3 className="text-lg font-semibold text-gray-900">Sign In with Phone</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    We'll send you a verification code
                  </p>
                </div>
                <PhoneSignInButton mode="signin" />
              </div>
            )}

            {authMethod === 'google' && (
              <div className="space-y-4">
                <div className="text-center mb-4">
                  <Chrome className="h-12 w-12 text-primary-600 mx-auto mb-2" />
                  <h3 className="text-lg font-semibold text-gray-900">Sign In with Google</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Quick and secure authentication
                  </p>
                </div>
                <GoogleSignInButton mode="signin" />
                
                <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start space-x-2">
                    <div className="text-blue-600 mt-0.5">ℹ️</div>
                    <div className="text-sm text-blue-700">
                      <strong>Why use Google Sign-In?</strong>
                      <ul className="mt-2 space-y-1 list-disc list-inside">
                        <li>No need to remember another password</li>
                        <li>Enhanced security with 2FA</li>
                        <li>Faster authentication</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Links */}
          <div className="px-6 pb-6">
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <Link to="/register" className="text-primary-600 hover:text-primary-700 font-semibold">
                  Sign up for free
                </Link>
              </p>
            </div>
          </div>
        </Card>

        {/* Demo Credentials */}
        <Card variant="outlined" padding="md" className="mt-4 bg-gray-50">
          <div className="text-center">
            <p className="text-xs text-gray-500 font-medium mb-2">🔐 Demo Credentials (Email Method)</p>
            <div className="text-xs text-gray-600 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-medium">Customer:</span>
                <span className="font-mono">user@example.com / password123</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium">Business:</span>
                <span className="font-mono">business@example.com / password123</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Security Badge */}
        <div className="mt-6 flex items-center justify-center space-x-2 text-xs text-gray-500">
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <span>Secure SSL Encrypted Connection</span>
        </div>
      </div>
    </div>
  );
};

export default Login;

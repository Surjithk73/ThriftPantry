import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ShoppingBag, Phone, Chrome } from 'lucide-react';
import { toast } from 'react-toastify';
import Input from '../components/Input';
import Select from '../components/Select';
import Button from '../components/Button';
import Card from '../components/Card';
import GoogleSignInButton from '../components/GoogleSignInButton';
import PhoneSignInButton from '../components/PhoneSignInButton';
import { useAuth } from '../contexts/AuthContext';
import { registerWithEmail } from '../services/auth';
import {
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateRequired,
} from '../utils/validation';

type AuthMethod = 'email' | 'phone' | 'google';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [authMethod, setAuthMethod] = useState<AuthMethod>('email');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    password: '',
    confirmPassword: '',
    role: 'user' as 'user' | 'business',
    restaurantName: '',
    restaurantPhone: '',
    restaurantAddress: '',
    restaurantDescription: '',
  });
  const [errors, setErrors] = useState({
    email: '',
    name: '',
    password: '',
    confirmPassword: '',
    restaurantName: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = (): boolean => {
    const newErrors = {
      email: '',
      name: '',
      password: '',
      confirmPassword: '',
      restaurantName: '',
    };

    if (!validateRequired(formData.email)) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!validateRequired(formData.name)) {
      newErrors.name = 'Name is required';
    }

    const passwordError = validatePassword(formData.password);
    if (passwordError) {
      newErrors.password = passwordError;
    }

    if (!validateConfirmPassword(formData.password, formData.confirmPassword)) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (formData.role === 'business' && !validateRequired(formData.restaurantName)) {
      newErrors.restaurantName = 'Restaurant name is required';
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await registerWithEmail(
        formData.email,
        formData.password,
        formData.name,
        formData.role,
        formData.restaurantName || undefined,
        formData.role === 'business' ? {
          phone: formData.restaurantPhone,
          address: formData.restaurantAddress,
          description: formData.restaurantDescription,
          cuisine: []
        } : undefined
      );
      
      login(response);
      toast.success('Registration successful! Welcome to ThriftPantry! 🎉');
      
      if (response.user.role === 'business') {
        navigate('/dashboard');
      } else {
        navigate('/home');
      }
    } catch (error: any) {
      console.error('Registration error:', error);
      toast.error(error.message || 'Registration failed');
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
            Join <span className="text-primary-600">ThriftPantry</span>
          </h1>
          <p className="text-gray-600">Start your journey to save food and money</p>
        </div>

        {/* Register Form */}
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
                  label="Full Name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                  leftIcon={<User className="h-5 w-5 text-gray-400" />}
                  required
                />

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
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  error={errors.password}
                  leftIcon={<Lock className="h-5 w-5 text-gray-400" />}
                  helperText="Must be 8+ characters with uppercase, lowercase, and number"
                  required
                />

                <Input
                  label="Confirm Password"
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  error={errors.confirmPassword}
                  leftIcon={<Lock className="h-5 w-5 text-gray-400" />}
                  required
                />

                <Select
                  label="Account Type"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  options={[
                    { value: 'user', label: '👤 Customer - I want to buy surplus food' },
                    { value: 'business', label: '🏪 Business - I want to sell surplus food' },
                  ]}
                  required
                />

                {formData.role === 'business' && (
                  <>
                    <Input
                      label="Restaurant Name"
                      type="text"
                      name="restaurantName"
                      placeholder="Enter your restaurant name"
                      value={formData.restaurantName}
                      onChange={handleChange}
                      error={errors.restaurantName}
                      leftIcon={<ShoppingBag className="h-5 w-5 text-gray-400" />}
                      required
                    />

                    <Input
                      label="Restaurant Phone"
                      type="tel"
                      name="restaurantPhone"
                      placeholder="Enter contact number"
                      value={formData.restaurantPhone}
                      onChange={handleChange}
                      leftIcon={<Mail className="h-5 w-5 text-gray-400" />}
                    />

                    <Input
                      label="Restaurant Address"
                      type="text"
                      name="restaurantAddress"
                      placeholder="Enter restaurant address"
                      value={formData.restaurantAddress}
                      onChange={handleChange}
                      leftIcon={<Mail className="h-5 w-5 text-gray-400" />}
                    />

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Restaurant Description
                      </label>
                      <textarea
                        name="restaurantDescription"
                        placeholder="Tell us about your restaurant..."
                        value={formData.restaurantDescription}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                  </>
                )}

                <div className="flex items-start">
                  <input
                    type="checkbox"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-1 cursor-pointer"
                    required
                  />
                  <label className="ml-2 text-sm text-gray-600">
                    I agree to the{' '}
                    <Link to="/terms" className="text-primary-600 hover:text-primary-700 font-medium">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy" className="text-primary-600 hover:text-primary-700 font-medium">
                      Privacy Policy
                    </Link>
                  </label>
                </div>

                <Button type="submit" variant="primary" size="lg" fullWidth isLoading={isLoading}>
                  Create Account
                </Button>
              </form>
            )}

            {authMethod === 'phone' && (
              <div className="space-y-4">
                <div className="text-center mb-4">
                  <Phone className="h-12 w-12 text-primary-600 mx-auto mb-2" />
                  <h3 className="text-lg font-semibold text-gray-900">Sign Up with Phone</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Quick registration with your phone number
                  </p>
                </div>
                <PhoneSignInButton mode="signup" />
                
                <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
                  <p className="text-xs text-amber-800">
                    ⚠️ You'll be able to complete your profile after phone verification
                  </p>
                </div>
              </div>
            )}

            {authMethod === 'google' && (
              <div className="space-y-4">
                <div className="text-center mb-4">
                  <Chrome className="h-12 w-12 text-primary-600 mx-auto mb-2" />
                  <h3 className="text-lg font-semibold text-gray-900">Sign Up with Google</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    The fastest way to get started
                  </p>
                </div>
                <GoogleSignInButton mode="signup" />
                
                <div className="mt-4 space-y-3">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-start space-x-2">
                      <div className="text-green-600 mt-0.5">✓</div>
                      <div className="text-sm text-green-700">
                        <strong>Benefits of Google Sign-Up:</strong>
                        <ul className="mt-2 space-y-1 list-disc list-inside">
                          <li>Register in seconds</li>
                          <li>No password to remember</li>
                          <li>Auto-filled profile information</li>
                          <li>Enhanced security</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-gray-500 text-center">
                    By signing up, you agree to our Terms of Service and Privacy Policy
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Links */}
          <div className="px-6 pb-6">
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="text-primary-600 hover:text-primary-700 font-semibold">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </Card>

        {/* Trust Badges */}
        <div className="mt-6 grid grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mb-1">
              <svg className="h-5 w-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-xs text-gray-600">Free Forever</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-1">
              <svg className="h-5 w-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-xs text-gray-600">SSL Secured</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mb-1">
              <svg className="h-5 w-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
              </svg>
            </div>
            <span className="text-xs text-gray-600">25K+ Users</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

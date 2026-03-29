'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth-context';
import Image from 'next/image';

export default function SignupPage() {
  const router = useRouter();
  const { register, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('jobseeker');
  const [error, setError] = useState('');
  const [showLogin, setShowLogin] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      await register(email, password, fullName, role);
      router.push('/');
    } catch (err: any) {
      setError(err.message || 'Signup failed. Please try again.');
    }
  };

  const handleGoogleSignup = () => {
    window.open(`https://idd-job-backend.onrender.com/api/v1/auth/google`, '_self');
  };

  if (showLogin) {
    return <LoginView onShowSignup={() => setShowLogin(false)} />;
  }

  return (
    <div className="min-h-screen bg-blue-50 flex">
      {/* Left Sidebar */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-50 to-blue-100 flex-col items-center justify-center p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full opacity-20 -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-300 rounded-full opacity-10 -ml-40 -mb-40" />
        
        <div className="relative z-10 text-center max-w-md">
          {/* Stats Card */}
          <div className="bg-white rounded-lg p-4 mb-8 shadow-lg inline-block">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-1">
                <div className="w-1 h-6 bg-blue-600 rounded-full" />
                <div className="w-1 h-8 bg-blue-600 rounded-full" />
                <div className="w-1 h-7 bg-blue-600 rounded-full" />
              </div>
              <span className="font-bold text-lg text-gray-900">100K+</span>
            </div>
            <p className="text-sm text-gray-600">People got hired</p>
          </div>

          {/* Professional Image */}
          <div className="mb-8">
            <Image
              src="/placeholder-user.jpg"
              alt="Professional"
              width={200}
              height={300}
              className="rounded-lg shadow-lg mx-auto"
            />
          </div>

          {/* Testimonial Card */}
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/placeholder-user.jpg"
                alt="Adam Sandler"
                width={40}
                height={40}
                className="rounded-full"
              />
              <div className="text-left">
                <p className="font-semibold text-gray-900 text-sm">Adam Sandler</p>
                <p className="text-xs text-gray-600">Lead Engineer at Canva</p>
              </div>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed italic">
              {"\"Great platform for the job seeker that searching for new career heights.\""}
            </p>
          </div>
        </div>
      </div>

      {/* Right Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-8 overflow-y-auto">
        <div className="w-full max-w-md py-8">
          {/* Tabs */}
          <div className="flex gap-8 mb-8 justify-center">
            <button className="text-blue-600 font-semibold border-b-2 border-blue-600 pb-2">
              Job Seeker
            </button>
            <button className="text-gray-600 pb-2 hover:text-gray-900">
              Company
            </button>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2 text-center">
            Create Your Profile
          </h1>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Google Signup */}
          <Button
            onClick={handleGoogleSignup}
            variant="outline"
            className="w-full border-gray-300 py-3 mb-6 text-base font-semibold"
          >
            <span className="mr-2">🔵</span>
            Sign up with Google
          </Button>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-gray-500 text-sm">Or sign up with email</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Signup Form */}
          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a strong password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Account Type
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="jobseeker">Job Seeker</option>
                <option value="employer">Employer</option>
              </select>
            </div>

            {/* Signup Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold text-base mt-6"
            >
              {isLoading ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>

          {/* Login Link */}
          <p className="text-center text-gray-700 mt-6 text-sm">
            Already have an account?{' '}
            <button
              onClick={() => setShowLogin(true)}
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              Sign in
            </button>
          </p>

          {/* Terms */}
          <p className="text-center text-gray-600 text-xs mt-6 leading-relaxed">
            By clicking Create Account, you acknowledge that you have read and accept the{' '}
            <Link href="#" className="text-blue-600 hover:text-blue-700">
              Terms of Service
            </Link>
            {' '}and{' '}
            <Link href="#" className="text-blue-600 hover:text-blue-700">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function LoginView({ onShowSignup }: { onShowSignup: () => void }) {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      await login(email, password);
      router.push('/');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.');
    }
  };

  const handleGoogleLogin = () => {
    window.open(`https://idd-job-backend.onrender.com/api/v1/auth/google`, '_self');
  };

  return (
    <div className="min-h-screen bg-blue-50 flex">
      {/* Left Sidebar */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-50 to-blue-100 flex-col items-center justify-center p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full opacity-20 -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-300 rounded-full opacity-10 -ml-40 -mb-40" />
        
        <div className="relative z-10 text-center max-w-md">
          {/* Stats Card */}
          <div className="bg-white rounded-lg p-4 mb-8 shadow-lg inline-block">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-1">
                <div className="w-1 h-6 bg-blue-600 rounded-full" />
                <div className="w-1 h-8 bg-blue-600 rounded-full" />
                <div className="w-1 h-7 bg-blue-600 rounded-full" />
              </div>
              <span className="font-bold text-lg text-gray-900">100K+</span>
            </div>
            <p className="text-sm text-gray-600">People got hired</p>
          </div>

          {/* Professional Image */}
          <div className="mb-8">
            <Image
              src="/placeholder-user.jpg"
              alt="Professional"
              width={200}
              height={300}
              className="rounded-lg shadow-lg mx-auto"
            />
          </div>

          {/* Testimonial Card */}
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/placeholder-user.jpg"
                alt="Adam Sandler"
                width={40}
                height={40}
                className="rounded-full"
              />
              <div className="text-left">
                <p className="font-semibold text-gray-900 text-sm">Adam Sandler</p>
                <p className="text-xs text-gray-600">Lead Engineer at Canva</p>
              </div>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed italic">
              {"\"Great platform for the job seeker that searching for new career heights.\""}
            </p>
          </div>
        </div>
      </div>

      {/* Right Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-8">
        <div className="w-full max-w-md">
          {/* Tabs */}
          <div className="flex gap-8 mb-8 justify-center">
            <button className="text-blue-600 font-semibold border-b-2 border-blue-600 pb-2">
              Job Seeker
            </button>
            <button className="text-gray-600 pb-2 hover:text-gray-900">
              Company
            </button>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2 text-center">
            Get more opportunities
          </h1>
          <p className="text-gray-600 text-center mb-8">Sign in to your account</p>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Google Login */}
          <Button
            onClick={handleGoogleLogin}
            variant="outline"
            className="w-full border-gray-300 py-3 mb-6 text-base font-semibold"
          >
            <span className="mr-2">🔵</span>
            Sign in with Google
          </Button>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-gray-500 text-sm">Or sign in with email</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Email Field */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold text-base mt-6"
            >
              {isLoading ? 'Signing in...' : 'Continue'}
            </Button>
          </form>

          {/* Sign Up Link */}
          <p className="text-center text-gray-700 mt-6 text-sm">
            Don't have an account?{' '}
            <button
              onClick={onShowSignup}
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              Sign up
            </button>
          </p>

          {/* Terms */}
          <p className="text-center text-gray-600 text-xs mt-6 leading-relaxed">
            By clicking Continue, you acknowledge that you have read and accept the{' '}
            <Link href="#" className="text-blue-600 hover:text-blue-700">
              Terms of Service
            </Link>
            {' '}and{' '}
            <Link href="#" className="text-blue-600 hover:text-blue-700">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

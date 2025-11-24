import React, { useState } from 'react';
import { Button } from './hearth/Button';
import { Input } from './hearth/Input';
import { Heart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { HearthLogo } from './HearthLogo';

interface LoginPageProps {
  onNavigateToSignUp: () => void;
  onLoginSuccess?: () => void;
  onGuestBrowse?: () => void;
}

export function LoginPage({ onNavigateToSignUp, onLoginSuccess, onGuestBrowse }: LoginPageProps) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState('');
  
  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!email.includes('@')) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError('');
    
    if (validate()) {
      setLoading(true);
      try {
        await signIn(email, password);
        // Success - auth context will handle navigation
        if (onLoginSuccess) {
          onLoginSuccess();
        }
      } catch (error: any) {
        console.error('Login error:', error);
        setGeneralError(error.message || 'Failed to log in. Please check your credentials.');
      } finally {
        setLoading(false);
      }
    }
  };
  
  return (
    <div className="min-h-screen bg-[var(--background-cream)] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="mb-4">
            <HearthLogo size={64} />
          </div>
          <h1 className="text-3xl mb-2">Welcome Back</h1>
        </div>
        
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="your.email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />
          
          <div>
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />
            <div className="mt-2 text-right">
              <button 
                type="button"
                className="text-caption text-[var(--primary-terracotta)] hover:underline"
              >
                Forgot password?
              </button>
            </div>
          </div>
          
          <div className="pt-4">
            <Button type="submit" variant="primary" size="large" loading={loading}>
              Log In
            </Button>
          </div>
          {generalError && (
            <div className="text-sm text-red-500 mt-2 text-center">
              {generalError}
            </div>
          )}
          
          {/* Guest Browse Option */}
          <div className="mt-4">
            <Button 
              type="button" 
              variant="secondary" 
              size="large" 
              onClick={onGuestBrowse}
            >
              Browse as Guest
            </Button>
          </div>
        </form>
        
        {/* Sign Up Link */}
        <div className="mt-6 text-center">
          <p className="text-[var(--text-secondary)]">
            Don't have an account?{' '}
            <button 
              onClick={onNavigateToSignUp}
              className="text-[var(--primary-terracotta)] hover:underline"
            >
              Sign up
            </button>
          </p>
        </div>

        {/* Demo Instructions */}
        <div className="mt-6 p-4 bg-[#FFF9F5] rounded-2xl border border-[var(--border)]">
          <p className="text-caption text-[var(--text-secondary)] text-center">
            💡 <strong>New here?</strong> Click "Browse as Guest" to explore the app with 100 sample profiles, or create an account to get personalized matches.
          </p>
        </div>
      </div>
    </div>
  );
}
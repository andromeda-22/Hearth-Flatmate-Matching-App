import React, { useState } from 'react';
import { Button } from './hearth/Button';
import { Input } from './hearth/Input';
import { Heart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { HearthLogo } from './HearthLogo';

interface SignUpPageProps {
  onNavigateToLogin: () => void;
  onSignUpSuccess?: () => void;
  onGuestBrowse?: () => void;
}

export function SignUpPage({ onNavigateToLogin, onSignUpSuccess, onGuestBrowse }: SignUpPageProps) {
  const { signUp } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    password: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState('');
  
  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.age || Number(formData.age) < 18) {
      newErrors.age = 'Must be 18 or older';
    }
    
    if (!formData.email.includes('@')) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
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
        await signUp(formData.email, formData.password, formData.name);
        // Success - auth context will handle state
        if (onSignUpSuccess) {
          onSignUpSuccess();
        }
      } catch (error: any) {
        console.error('Sign up error:', error);
        setGeneralError(error.message || 'Failed to create account. Please try again.');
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
          <h1 className="text-3xl mb-2">Join Hearth</h1>
          <p className="text-[var(--text-secondary)] text-center">
            Find flatmates who feel like home
          </p>
        </div>
        
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name"
            type="text"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={errors.name}
          />
          
          <Input
            label="Age"
            type="number"
            placeholder="Enter your age"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            error={errors.age}
          />
          
          <Input
            label="Email"
            type="email"
            placeholder="your.email@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            error={errors.email}
          />
          
          <Input
            label="Password"
            type="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            error={errors.password}
            helperText="Minimum 6 characters"
          />
          
          <div className="pt-4">
            <Button type="submit" variant="primary" size="large" loading={loading}>
              Create Account
            </Button>
          </div>
          {generalError && (
            <div className="text-red-500 text-sm mt-2 text-center">
              {generalError}
            </div>
          )}
        </form>
        
        {/* Login Link */}
        <div className="mt-6 text-center">
          <p className="text-[var(--text-secondary)]">
            Already have an account?{' '}
            <button 
              onClick={onNavigateToLogin}
              className="text-[var(--primary-terracotta)] hover:underline"
            >
              Log in
            </button>
          </p>
        </div>
        
        {/* Guest Browse Link */}
        <div className="mt-2 text-center">
          <p className="text-[var(--text-secondary)]">
            Browse as a guest{' '}
            <button 
              onClick={onGuestBrowse}
              className="text-[var(--primary-terracotta)] hover:underline"
            >
              Browse
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
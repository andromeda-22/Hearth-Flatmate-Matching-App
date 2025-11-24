import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
}

export function Input({ 
  label, 
  error, 
  helperText,
  icon,
  type = 'text',
  className = '', 
  ...props 
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;
  
  return (
    <div className="w-full">
      {label && (
        <label className="block mb-2 text-[var(--text-primary)]">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]">
            {icon}
          </div>
        )}
        <input
          type={inputType}
          className={`w-full h-[52px] px-4 ${icon ? 'pl-12' : ''} ${isPassword ? 'pr-12' : ''} 
            bg-[var(--input-background)] border border-[var(--input-border)] rounded-xl
            focus:outline-none focus:border-[var(--primary-terracotta)] focus:ring-2 focus:ring-[var(--primary-terracotta)]/20
            transition-all duration-200 ${error ? 'border-red-500' : ''} ${className}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      {helperText && !error && (
        <p className="mt-1 text-caption text-[var(--text-secondary)]">{helperText}</p>
      )}
      {error && (
        <p className="mt-1 text-caption text-red-500">{error}</p>
      )}
    </div>
  );
}

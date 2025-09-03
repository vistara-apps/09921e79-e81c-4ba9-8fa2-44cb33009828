'use client';

import { clsx } from 'clsx';

interface TagProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline';
  color?: 'default' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md';
}

export function Tag({ 
  children, 
  variant = 'default', 
  color = 'default', 
  size = 'sm' 
}: TagProps) {
  const baseClasses = 'inline-flex items-center font-medium rounded-full';
  
  const variantClasses = {
    default: 'bg-opacity-20 text-current',
    outline: 'border bg-transparent',
  };

  const colorClasses = {
    default: 'bg-muted text-muted',
    success: 'bg-green-500 text-green-400',
    warning: 'bg-yellow-500 text-yellow-400',
    danger: 'bg-red-500 text-red-400',
  };

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
  };

  const outlineColorClasses = {
    default: 'border-muted text-muted',
    success: 'border-green-500 text-green-400',
    warning: 'border-yellow-500 text-yellow-400',
    danger: 'border-red-500 text-red-400',
  };

  return (
    <span
      className={clsx(
        baseClasses,
        variant === 'outline' ? outlineColorClasses[color] : colorClasses[color],
        variantClasses[variant],
        sizeClasses[size]
      )}
    >
      {children}
    </span>
  );
}

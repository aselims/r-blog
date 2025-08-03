import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  color = 'border-indigo-500' 
}) => {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-12 w-12',
    lg: 'h-16 w-16'
  };

  return (
    <div className="flex flex-col justify-center items-center h-80">
      <div 
        className={`animate-spin rounded-full border-2 border-slate-200 border-t-blue-600 ${sizeClasses[size]}`}
      />
      <p className="mt-6 text-slate-500 text-lg font-medium">Loading articles...</p>
    </div>
  );
};
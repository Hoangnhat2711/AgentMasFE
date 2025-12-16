import React from 'react';
import { componentStyles } from '../../constants/design';

interface LoadingProps {
  text?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Loading: React.FC<LoadingProps> = ({ text = 'Loading...', size = 'md' }) => {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-12 w-12',
    lg: 'h-16 w-16',
  };

  return (
    <div className={componentStyles.loading.container}>
      <div className="text-center">
        <div className={`animate-spin rounded-full ${sizeClasses[size]} border-b-2 border-brand-blue mx-auto mb-4`}></div>
        <p className={componentStyles.loading.text}>{text}</p>
      </div>
    </div>
  );
};

export default Loading;

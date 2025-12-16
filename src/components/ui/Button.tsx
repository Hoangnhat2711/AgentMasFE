import React from 'react';
import { LucideIcon } from 'lucide-react';
import { componentStyles } from '../../constants/design';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  children?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  title?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  children, 
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  title
}) => {
  const variantClasses = {
    primary: componentStyles.button.primary,
    secondary: componentStyles.button.secondary,
    ghost: componentStyles.button.ghost,
    danger: componentStyles.button.danger,
    icon: componentStyles.button.icon,
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3',
    lg: 'px-8 py-4 text-lg',
  };

  const buttonClasses = [
    variantClasses[variant],
    sizeClasses[size],
    disabled ? 'opacity-50 cursor-not-allowed' : '',
    className
  ].filter(Boolean).join(' ');

  const renderIcon = () => {
    if (!Icon) return null;
    return <Icon size={size === 'sm' ? 16 : size === 'lg' ? 24 : 18} />;
  };

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      title={title}
    >
      {iconPosition === 'left' && renderIcon()}
      {children && <span>{children}</span>}
      {iconPosition === 'right' && renderIcon()}
    </button>
  );
};

export default Button;

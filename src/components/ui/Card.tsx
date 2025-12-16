import React from 'react';
import { LucideIcon } from 'lucide-react';
import { componentStyles } from '../../constants/design';

interface CardProps {
  title?: string;
  content?: string;
  badge?: string;
  badgeColor?: 'blue' | 'purple' | 'emerald' | 'red' | 'yellow' | 'gray';
  icon?: LucideIcon;
  iconColor?: string;
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
}

const Card: React.FC<CardProps> = ({ 
  title, 
  content, 
  badge, 
  badgeColor = 'blue',
  icon: Icon,
  iconColor = 'text-brand-blue',
  children,
  className = '',
  onClick,
  hover = true
}) => {
  const badgeColorMap = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    red: 'bg-red-50 text-red-600 border-red-100',
    yellow: 'bg-yellow-50 text-yellow-600 border-yellow-100',
    gray: 'bg-gray-50 text-gray-600 border-gray-100',
  };

  const cardClasses = [
    componentStyles.card.base,
    componentStyles.card.background,
    hover ? 'cursor-pointer' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClasses} onClick={onClick}>
      {title && (
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            {badge && (
              <div className="flex items-center gap-2 mb-2">
                <span className={`${componentStyles.card.badge} ${badgeColorMap[badgeColor]}`}>
                  {badge}
                </span>
              </div>
            )}
            <h3 className={componentStyles.card.title}>
              {Icon && <Icon size={20} className={`inline mr-2 ${iconColor}`} />}
              {title}
            </h3>
          </div>
        </div>
      )}
      
      {content && <p className={componentStyles.card.content}>{content}</p>}
      
      {children}
    </div>
  );
};

export default Card;

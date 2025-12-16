import React from 'react';
import { LucideIcon } from 'lucide-react';
import { componentStyles } from '../../constants/design';

interface HeaderProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  iconColor?: string;
  statusText?: string;
  statusColor?: 'blue' | 'purple' | 'emerald' | 'red' | 'yellow';
  children?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({ 
  title, 
  subtitle, 
  icon: Icon, 
  iconColor = 'text-brand-blue',
  statusText,
  statusColor = 'blue',
  children 
}) => {
  const statusColorMap = {
    blue: 'bg-blue-400',
    purple: 'bg-purple-400',
    emerald: 'bg-emerald-400',
    red: 'bg-red-400',
    yellow: 'bg-yellow-400',
  };

  const statusTextColorMap = {
    blue: 'text-blue-700',
    purple: 'text-purple-700',
    emerald: 'text-emerald-700',
    red: 'text-red-700',
    yellow: 'text-yellow-700',
  };

  return (
    <div className={`${componentStyles.header.base} ${componentStyles.header.background}`}>
      {/* Decorative gradient circles */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 flex items-center justify-between">
        <div>
          <h1 className={`${componentStyles.header.title} flex items-center gap-4`}>
            {Icon && (
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-white to-purple-50/50 shadow-lg shadow-purple-900/5 ring-1 ring-white/60">
                <Icon size={28} className={`${iconColor} drop-shadow-sm`} />
              </div>
            )}
            {title}
          </h1>
          {subtitle && <p className={componentStyles.header.subtitle}>{subtitle}</p>}
        </div>
        
        {statusText && (
          <div className="hidden lg:block">
            <div className={componentStyles.header.statusBadge}>
              <span className={componentStyles.header.statusDot}>
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-opacity-75" 
                  style={{ backgroundColor: statusColorMap[statusColor].replace('bg-', '').replace('-400', '') }}></span>
                <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${statusColorMap[statusColor]}`}></span>
              </span>
              <span className={`${componentStyles.header.statusText} ${statusTextColorMap[statusColor]}`}>
                {statusText}
              </span>
            </div>
          </div>
        )}
        
        {children}
      </div>
    </div>
  );
};

export default Header;

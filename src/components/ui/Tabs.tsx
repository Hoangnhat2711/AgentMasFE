import React from 'react';
import { LucideIcon } from 'lucide-react';
import { componentStyles } from '../../constants/design';

interface TabItem {
  id: string;
  label: string;
  icon?: LucideIcon;
  iconColor?: string;
  indicatorColor?: string;
}

interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  title?: string;
}

const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onTabChange, title = "Options" }) => {
  return (
    <div className={`${componentStyles.tabs.container} ${componentStyles.tabs.background}`}>
      {/* Decorative gradient circles */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="relative z-10">
        <div className={componentStyles.tabs.header}>
          <div className={componentStyles.tabs.headerLine}></div>
          <p className={componentStyles.tabs.headerTitle}>{title}</p>
          <div className="h-px flex-1 bg-slate-200"></div>
        </div>
        
        <div className="flex gap-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const TabIcon = tab.icon;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`${componentStyles.tabs.tabButton} ${
                  isActive 
                    ? componentStyles.tabs.activeTab 
                    : componentStyles.tabs.inactiveTab
                }`}
              >
                <div className="flex items-center gap-3">
                  {TabIcon && (
                    <TabIcon 
                      size={18} 
                      className={isActive ? 'text-blue-400' : (tab.iconColor || componentStyles.tabs.tabIcon)} 
                    />
                  )}
                  <span>{tab.label}</span>
                </div>
                {isActive && (
                  <div 
                    className={componentStyles.tabs.activeIndicator}
                    style={{ backgroundColor: tab.indicatorColor || '#60a5fa' }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Tabs;

import React from 'react';
import * as Icons from 'lucide-react';
import { Agent } from '../types';
import { Card } from '../src/components/ui';

interface AgentGridProps {
  agents: Agent[];
  onSelectAgent: (agent: Agent) => void;
  selectedAgentId: string | null;
}

const AgentGrid: React.FC<AgentGridProps> = ({ agents, onSelectAgent, selectedAgentId }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {agents.map((agent) => {
        // Dynamically resolve the icon component
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const IconComponent = (Icons as any)[agent.iconName] || Icons.HelpCircle;

        const isSelected = selectedAgentId === agent.id;

        return (
          <button
            key={agent.id}
            onClick={() => onSelectAgent(agent)}
            className={`group relative flex items-center gap-4 rounded-lg px-4 py-3 text-left transition-all duration-300 overflow-hidden border
              ${isSelected 
                ? 'bg-white border-brand-blue/20 shadow-lg shadow-brand-blue/5 ring-1 ring-brand-blue/5 translate-x-1' 
                : 'bg-white/60 border-white/60 hover:bg-white hover:border-white hover:shadow-md hover:translate-x-1'}
            `}
          >
            {/* Colorful Left Border Strip (Always visible) */}
            <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 ${
              isSelected ? 'bg-brand-blue' : `${agent.color.replace('bg-', 'bg-').replace('text-', 'bg-').split(' ')[0]} opacity-40 group-hover:opacity-100`
            }`}></div>

            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
              isSelected 
                ? 'bg-brand-blue/10 text-brand-blue scale-110' 
                : `${agent.color} bg-opacity-10 group-hover:bg-opacity-20 group-hover:scale-110`
            }`}>
              <IconComponent size={20} />
            </div>
            
            <div className="min-w-0 flex-1 py-1">
              <h3 className={`text-sm font-bold truncate transition-colors ${isSelected ? 'text-brand-navy' : 'text-slate-600 group-hover:text-brand-navy'}`}>
                {agent.name}
              </h3>
              <p className="text-[11px] truncate text-slate-400 group-hover:text-slate-500">
                {agent.description}
              </p>
            </div>

            {/* Action Indicator */}
            <div className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 ${
              isSelected 
                ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/20' 
                : 'bg-white/50 text-slate-400 group-hover:bg-brand-blue/10 group-hover:text-brand-blue'
            }`}>
              {isSelected ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default AgentGrid;
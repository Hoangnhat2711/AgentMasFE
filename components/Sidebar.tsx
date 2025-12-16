import React from 'react';
import { MessageSquare, Database, Plus, Settings, LogOut, ChevronRight, Brain, Bot } from 'lucide-react';
import { ViewMode } from '../types';
import { Button } from '../src/components/ui';

interface SidebarProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  onNewChat: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, onNewChat }) => {
  return (
    <div className="relative flex h-full w-72 shrink-0 flex-col justify-between border-r border-cyan-500/10 p-5 shadow-2xl transition-all duration-300 overflow-hidden">
      {/* High-tech background with gradient and pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
      
      {/* Tech grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(cyan 1px, transparent 1px),
            linear-gradient(90deg, cyan 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }}
      ></div>
      
      {/* Animated scan lines */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-pulse"></div>
      
      {/* Glowing edges */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
      
      {/* Corner tech accents */}
      <div className="absolute top-0 left-0 w-20 h-20 border-t border-l border-cyan-500/20"></div>
      <div className="absolute bottom-0 right-0 w-20 h-20 border-b border-r border-blue-500/20"></div>
      
      {/* Content wrapper */}
      <div className="relative z-10 flex flex-col h-full justify-between">
      <div className="flex flex-col gap-8">
        {/* Logo Area */}
        <div className="flex items-center gap-3 px-2 pt-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-indigo-500/20 ring-1 ring-white/10">
             <span className="font-heading font-extrabold text-white text-xl">R</span>
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-lg text-white tracking-wide leading-none">Rainscales</span>
            <span className="text-[10px] text-slate-400 font-nav uppercase tracking-widest mt-1">Agent Platform</span>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3 px-3 mb-2">
             <div className="h-px w-4 bg-slate-500/50"></div>
             <p className="text-[10px] font-nav font-bold uppercase tracking-[0.2em] text-slate-200">
               Menu
          </p>
             <div className="h-px flex-1 bg-slate-500/20"></div>
          </div>
          
          <button
            onClick={() => onViewChange('chat')}
            className={`group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-nav font-bold transition-all duration-200 ${
              currentView === 'chat'
                ? 'bg-[#334155] text-white shadow-lg shadow-black/20 ring-1 ring-white/20'
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <MessageSquare size={18} className="text-blue-400" />
              <span>Chat Assistant</span>
            </div>
            {currentView === 'chat' && <div className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse shadow-sm shadow-blue-400/50" />}
          </button>

          <button
            onClick={() => onViewChange('kb')}
            className={`group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-nav font-bold transition-all duration-200 ${
              currentView === 'kb'
                ? 'bg-[#334155] text-white shadow-lg shadow-black/20 ring-1 ring-white/20'
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Database size={18} className="text-emerald-400" />
              <span>Knowledge Base</span>
            </div>
          </button>

          <button
            onClick={() => onViewChange('memories')}
            className={`group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-nav font-bold transition-all duration-200 ${
              currentView === 'memories'
                ? 'bg-[#334155] text-white shadow-lg shadow-black/20 ring-1 ring-white/20'
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Brain size={18} className="text-red-400" />
              <span>Create Memories</span>
            </div>
          </button>

          <button
            onClick={() => onViewChange('create-agent')}
            className={`group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-nav font-bold transition-all duration-200 ${
              currentView === 'create-agent'
                ? 'bg-[#334155] text-white shadow-lg shadow-black/20 ring-1 ring-white/20'
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Bot size={18} className="text-orange-400" />
              <span>Create Agent</span>
            </div>
          </button>
        </div>

        {/* Workspace / Recent */}
        <div className="mt-2 flex flex-col gap-2 pt-4">
          <div className="flex items-center gap-3 px-3 mb-2">
             <div className="h-px w-4 bg-slate-500/50"></div>
             <p className="text-[10px] font-nav font-bold uppercase tracking-[0.2em] text-slate-200">
               Recent
             </p>
             <div className="h-px flex-1 bg-slate-500/20"></div>
          </div>
          <div className="flex flex-col gap-1">
            {['Safety Protocol Analysis', 'Q3 Performance Report', 'Drafting Email Response'].map((item, i) => (
              <button key={i} className="group flex items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-white/5 hover:text-white transition-all text-left">
                <span className="truncate">{item}</span>
                <ChevronRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-500" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-cyan-500/10 pt-6">
        {/* New Chat CTA */}
        <button
          onClick={onNewChat}
          className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-lg border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 px-4 py-3.5 transition-all duration-300 hover:border-cyan-400/50 hover:from-cyan-500/20 hover:to-blue-500/20 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] active:scale-[0.98]"
        >
          {/* Scanning line effect */}
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
          
          <Plus size={16} strokeWidth={3} className="relative z-10 text-cyan-500 transition-all duration-300 group-hover:rotate-90 group-hover:text-cyan-300" />
          
          <span className="relative z-10 font-mono text-xs font-bold uppercase tracking-widest text-cyan-100 transition-all duration-300 group-hover:tracking-[0.25em] group-hover:text-white">
            New Session
          </span>
          
          {/* Tech decorative corners - Always visible but dimmer */}
          <div className="absolute bottom-0 right-0 h-1.5 w-1.5 border-b border-r border-cyan-500/30 transition-all duration-300 group-hover:border-cyan-400 group-hover:w-2.5 group-hover:h-2.5" />
          <div className="absolute left-0 top-0 h-1.5 w-1.5 border-l border-t border-cyan-500/30 transition-all duration-300 group-hover:border-cyan-400 group-hover:w-2.5 group-hover:h-2.5" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 rounded-xl p-3 transition-all hover:bg-white/5 cursor-pointer border border-transparent hover:border-white/10">
          <div className="relative">
            <img
              src="https://picsum.photos/100/100"
              alt="User Avatar"
              className="h-10 w-10 rounded-full object-cover ring-2 ring-slate-800"
            />
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-[#0f172a] shadow-sm shadow-emerald-900/20"></span>
          </div>
          <div className="flex flex-col min-w-0">
            <p className="text-sm font-bold text-white truncate">Danny Cagen</p>
            <p className="text-xs text-slate-400 truncate">Admin Workspace</p>
          </div>
          <Button 
            variant="ghost"
            icon={Settings}
            className="ml-auto text-slate-500 hover:text-white transition-colors p-1.5"
          />
        </div>
      </div>
      </div>
    </div>
  );
};

export default Sidebar;
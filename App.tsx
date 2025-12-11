import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import KnowledgeBase from './components/KnowledgeBase';
import CreateMemories from './components/CreateMemories';
import CreateAgent from './components/CreateAgent';
import { ViewMode, Agent, Message } from './types';
import { MOCK_AGENTS, MOCK_DOCUMENTS, INITIAL_WELCOME_MESSAGE } from './constants';
import { ArrowRight, Info, Sparkles } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('chat');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [hasStartedChat, setHasStartedChat] = useState(false);
  
  // State for messages per agent to persist history during session
  const [messages, setMessages] = useState<Record<string, Message[]>>({});
  const [isTyping, setIsTyping] = useState(false);
  const [homeInputValue, setHomeInputValue] = useState('');
  const [showSelectionPrompt, setShowSelectionPrompt] = useState(false);

  // Helper to get current agent's messages or default
  const currentMessages = selectedAgent 
    ? (messages[selectedAgent.id] || []) 
    : [INITIAL_WELCOME_MESSAGE];

  const handleAgentSelect = (agent: Agent) => {
    setSelectedAgent(agent);
    setShowSelectionPrompt(false);
    // Không tự động gửi tin nhắn, user phải nhập và gửi sau khi chọn agent
  };

  // Centralized message processing logic
  const processMessage = (text: string, agent: Agent) => {
    // Generate unique ID using timestamp and random string
    const generateId = () => Date.now().toString() + Math.random().toString(36).substring(2, 9);

    const newMessage: Message = {
      id: generateId(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => ({
      ...prev,
      [agent.id]: [...(prev[agent.id] || []), newMessage]
    }));

    setIsTyping(true);

    // Mock AI Response
    setTimeout(() => {
      const responseContent = currentView === 'training' 
        ? `Thanks! I've updated the knowledge base for ${agent.name} with this new information.`
        : `This is a simulated response from ${agent.name} regarding "${text}". In a real app, this would be connected to the Gemini API.`;

      const aiMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: responseContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => ({
        ...prev,
        [agent.id]: [...(prev[agent.id] || []), aiMessage]
      }));
      setIsTyping(false);
    }, 1500);
  };

  const handleSendMessage = (text: string) => {
    if (!selectedAgent) return;
    processMessage(text, selectedAgent);
  };

  const handleHomeInputSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!homeInputValue.trim()) return;

    // Nếu đã chọn agent, gửi tin nhắn ngay và bắt đầu chat
    if (selectedAgent) {
      setHasStartedChat(true); // Chuyển sang màn hình chat
      processMessage(homeInputValue, selectedAgent);
      setHomeInputValue('');
    } else {
      // Nếu chưa chọn agent, yêu cầu chọn agent trước
    setShowSelectionPrompt(true);
    }
  };

  const handleNewChat = () => {
    setSelectedAgent(null);
    setHasStartedChat(false);
    setCurrentView('chat');
    setHomeInputValue('');
    // Reset messages để tạo phiên chat mới hoàn toàn
    setMessages({}); 
  };

  const handleSaveDocument = (docId: string, content: string) => {
    alert(`Document ${docId} saved! (Mock action)`);
  };

  const handleUpdateKnowledge = (content: string) => {
    // Mock update knowledge base
    console.log("Updating knowledge base with:", content);
    alert(`Successfully updated knowledge base for ${selectedAgent?.name}!\n\nContent Summary:\n${content.substring(0, 100)}...`);
  };

  const renderContent = () => {
    // 1. Create Agent View
    if (currentView === 'create-agent') {
      return <CreateAgent />;
    }

    // 2. Create Memories View
    if (currentView === 'memories') {
      return <CreateMemories />;
    }

    // 2. Knowledge Base View
    if (currentView === 'kb') {
      return (
        <KnowledgeBase 
          agent={selectedAgent}
          agents={MOCK_AGENTS}
          documents={selectedAgent ? (MOCK_DOCUMENTS[selectedAgent.id] || []) : []}
          onSave={handleSaveDocument}
          onSelectAgent={handleAgentSelect}
          onGoBack={() => setSelectedAgent(null)}
        />
      );
    }

    // 2. Chat or Training View - If Agent Selected AND Chat Started
    if (selectedAgent && hasStartedChat) {
      return (
        <ChatInterface
          agent={selectedAgent}
          messages={currentMessages}
          onSendMessage={handleSendMessage}
          onUpdateKnowledge={handleUpdateKnowledge}
          isTyping={isTyping}
          isTrainingMode={currentView === 'training'}
          placeholder={currentView === 'training' ? "Enter text to train the model..." : "Ask me anything..."}
        />
      );
    }

    // 3. Dashboard / Quick Start (Default state or when chat not started)
    return (
      <div className="flex h-full flex-col items-center justify-center overflow-y-auto bg-transparent p-6">
        <div className="w-full max-w-5xl space-y-12 animate-in fade-in zoom-in duration-300">
          
          <div className="text-center space-y-4">
             <div className="inline-flex items-center justify-center gap-2 mb-2 bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100">
                <Sparkles size={14} className="text-brand-blue" />
                <span className="text-brand-blue text-xs font-bold uppercase tracking-widest">Intelligent Process Automation</span>
             </div>
             
             <h1 className="text-5xl md:text-6xl font-heading font-bold tracking-tight text-brand-navy flex items-center justify-center gap-3 flex-wrap">
               Agent Mas
               <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-gradient-to-r from-brand-blue/10 to-brand-purple/10 border border-brand-blue/20 text-lg md:text-xl font-semibold text-brand-blue">
                 Platform
               </span>
             </h1>
             <p className="text-slate-500 text-lg max-w-2xl mx-auto font-sans">
               Harness AI Agents with human oversight to drive operational safety, productivity, and compliance across your organization.
             </p>
          </div>

          {/* Large Input Area */}
          <div className="relative w-full max-w-2xl mx-auto">
            <form onSubmit={handleHomeInputSubmit} className="relative flex items-center group">
              {/* Darker Glow Effect for Depth & Reduced Glare */}
              <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-r from-slate-400/20 to-gray-400/20 blur-xl transition-opacity duration-500 ${homeInputValue ? 'opacity-100' : 'opacity-50'}`}></div>
              
              <div className="relative w-full bg-white/90 backdrop-blur-xl rounded-xl p-0.5 shadow-2xl shadow-gray-900/5 ring-1 ring-gray-900/5">
                  <input
                    type="text"
                  className="w-full rounded-lg bg-transparent py-3 pl-4 pr-12 text-base text-brand-navy placeholder:text-slate-400 focus:outline-none disabled:cursor-not-allowed disabled:text-gray-400"
                  placeholder={selectedAgent ? "Describe your task to Agent Mas..." : "Please select an agent first..."}
                    value={homeInputValue}
                    onChange={(e) => {
                    if (selectedAgent) {
                      setHomeInputValue(e.target.value);
                      if (showSelectionPrompt) setShowSelectionPrompt(false);
                    }
                    }}
                  disabled={!selectedAgent}
                  autoFocus={selectedAgent ? true : false}
                  />
                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                     <button 
                      type="submit"
                    className={`rounded-lg p-2 transition-all duration-300 flex items-center justify-center ${homeInputValue.trim() && selectedAgent ? 'bg-brand-blue text-white shadow-lg scale-100' : 'bg-gray-100 text-gray-400 scale-95 cursor-default'}`}
                    disabled={!homeInputValue.trim() || !selectedAgent}
                    >
                    <ArrowRight size={18} />
                    </button>
                </div>
              </div>
            </form>
            
            {/* Validation Prompt */}
            {showSelectionPrompt && (
              <div className="absolute -bottom-12 left-0 right-0 flex justify-center animate-bounce">
                <div className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-bold text-red-600 border border-red-100 shadow-sm">
                  <Info size={16} />
                  Please select an agent below to start
                </div>
              </div>
            )}
          </div>

          {/* Quick Agent Selection Grid */}
          <div className="pt-6">
            <div className="flex items-center justify-center gap-4 mb-8">
               <div className="h-[1px] w-12 bg-gray-200"></div>
               <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Select an Agent to Begin</h3>
               <div className="h-[1px] w-12 bg-gray-200"></div>
            </div>
            
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MOCK_AGENTS.map((agent) => {
                const hasInput = homeInputValue.trim().length > 0;
                const isSelected = selectedAgent?.id === agent.id;
                // Parse color for strip
                const colorClass = agent.color.replace('bg-', 'bg-').replace('text-', 'bg-').split(' ')[0];
                
                return (
                  <button
                    key={agent.id}
                    onClick={() => handleAgentSelect(agent)}
                    className={`group relative flex items-center gap-4 rounded-lg px-4 py-3 text-left transition-all duration-300 overflow-hidden border
                      ${isSelected 
                        ? 'bg-white border-brand-blue/20 shadow-lg shadow-brand-blue/5 ring-1 ring-brand-blue/5 translate-y-[-2px]' 
                        : 'bg-white/60 border-white/60 hover:bg-white hover:border-white hover:shadow-md hover:translate-y-[-2px]'}
                      shadow-sm
                    `}
                  >
                    {/* Colorful Left Border Strip */}
                    <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 ${
                      isSelected ? 'bg-brand-blue' : `${colorClass} opacity-40 group-hover:opacity-100`
                    }`}></div>

                    <div className="w-full flex items-center gap-3">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
                        isSelected 
                          ? 'bg-brand-blue/10 text-brand-blue scale-110' 
                          : `${agent.color} bg-opacity-10 group-hover:bg-opacity-20 group-hover:scale-110`
                      }`}>
                         <div className="h-2 w-2 rounded-full bg-current"></div>
                    </div>
                    
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-sm font-bold transition-colors truncate ${isSelected ? 'text-brand-blue' : 'text-brand-navy group-hover:text-brand-blue'}`}>
                          {agent.name}
                        </h3>
                        <p className="text-[11px] leading-relaxed text-slate-500 truncate group-hover:text-slate-600">
                          {agent.description}
                        </p>
                        </div>

                      {/* Action Indicator */}
                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isSelected 
                          ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/20' 
                          : 'bg-white/50 text-slate-400 group-hover:bg-brand-blue/10 group-hover:text-brand-blue'
                      }`}>
                        {isSelected ? (
                           hasInput ? <span className="text-[10px] font-bold">GO</span> : <div className="h-2 w-2 bg-white rounded-full"></div>
                        ) : (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5">
                            <path d="m9 18 6-6-6-6"/>
                          </svg>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-scientific">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        onNewChat={handleNewChat}
      />
      <main className="flex-1 flex flex-col h-full overflow-hidden relative shadow-2xl z-10 rounded-l-[0px]">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
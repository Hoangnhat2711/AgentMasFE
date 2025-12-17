import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import KnowledgeBase from './components/KnowledgeBase';
import CreateMemories from './components/CreateMemories';
import CreateAgent from './components/CreateAgent';
import { ViewMode, Agent, Message } from './types';
import { agentService, messageService } from './src/services';
import { ArrowRight, Info, Sparkles } from 'lucide-react';
import { Button, Loading } from './src/components/ui';

function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('chat');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [hasStartedChat, setHasStartedChat] = useState(false);
  
  // State for messages per agent to persist history during session
  const [messages, setMessages] = useState<Record<string, Message[]>>({});
  const [isTyping, setIsTyping] = useState(false);
  const [homeInputValue, setHomeInputValue] = useState('');
  const [showSelectionPrompt, setShowSelectionPrompt] = useState(false);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);

  // Load agents on component mount
  useEffect(() => {
    const loadAgents = async () => {
      try {
        const response = await agentService.getAgents();
        if (response.success) {
          setAgents(response.data);
        }
      } catch (error) {
        console.error('Failed to load agents:', error);
      } finally {
        setLoading(false);
      }
    };

    loadAgents();
  }, []);

  // Helper to get current agent's messages or default
  const currentMessages = selectedAgent 
    ? (messages[selectedAgent.id] || []) 
    : [{ id: 'msg-init', role: 'assistant' as const, content: 'Hello! I am Agent Mas. Select a project (Agent) to begin chatting, or manage its knowledge base.', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }];

  const handleAgentSelect = (agent: Agent) => {
    setSelectedAgent(agent);
    setShowSelectionPrompt(false);
    // Load messages for selected agent
    const loadMessages = async () => {
      try {
        const response = await messageService.getMessages(agent.id);
        if (response.success) {
          setMessages(prev => ({
            ...prev,
            [agent.id]: response.data,
          }));
        }
      } catch (error) {
        console.error('Failed to load messages:', error);
      }
    };

    loadMessages();
  };

  // Centralized message processing logic
  const processMessage = async (text: string, agent: Agent) => {
    try {
      setIsTyping(true);
      
      // Add user message immediately to the UI
      const userMessage = {
        id: `msg-${Date.now()}`,
        role: 'user' as const,
        content: text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => ({
        ...prev,
        [agent.id]: [...(prev[agent.id] || []), userMessage]
      }));
      
      const response = await messageService.sendMessage({
        agentId: agent.id,
        content: text,
        isTrainingMode: currentView === 'training',
      });

      if (response.success) {
        // Refresh messages for this agent to get the AI response
        const messagesResponse = await messageService.getMessages(agent.id);
        if (messagesResponse.success) {
          setMessages(prev => ({
            ...prev,
            [agent.id]: messagesResponse.data,
          }));
        }
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setIsTyping(false);
    }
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

  const handleSaveDocument = async (docId: string, content: string) => {
    try {
      // This would be implemented with documentService
      console.log(`Document ${docId} saved with content:`, content);
      alert(`Document ${docId} saved! (Mock action)`);
    } catch (error) {
      console.error('Failed to save document:', error);
      alert('Failed to save document');
    }
  };

  const handleUpdateKnowledge = async (content: string) => {
    try {
      console.log("Updating knowledge base with:", content);
      alert(`Successfully updated knowledge base for ${selectedAgent?.name}!\n\nContent Summary:\n${content.substring(0, 100)}...`);
    } catch (error) {
      console.error('Failed to update knowledge base:', error);
      alert('Failed to update knowledge base');
    }
  };

  const renderContent = () => {
    // Show loading state
    if (loading) {
      return <Loading text="Loading agents..." />;
    }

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
          agents={agents}
          documents={[]} // Will be loaded from API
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
             <div className="inline-flex items-center justify-center gap-2 mb-2 bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-2.5 rounded-full border border-blue-100 shadow-sm shadow-blue-100/50 transition-all duration-300 hover:shadow-md hover:shadow-blue-200/50">
                <Sparkles size={16} className="text-brand-blue animate-pulse" />
                <span className="text-brand-blue text-xs font-bold uppercase tracking-widest">Intelligent Process Automation</span>
             </div>
             
             <div className="flex items-center justify-center gap-3 flex-wrap">
               <h1 className="text-5xl md:text-6xl font-heading font-bold tracking-tight leading-none">
                 <span className="bg-gradient-to-r from-brand-navy via-blue-700 to-indigo-700 bg-clip-text text-transparent">Agent Mas</span>
               </h1>
               <span className="inline-flex items-center px-3 py-1.5 rounded-xl bg-gradient-to-r from-brand-blue/20 via-blue-500/20 to-brand-purple/20 border border-brand-blue/30 text-lg md:text-xl font-semibold text-brand-blue shadow-md shadow-blue-500/10 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 hover:scale-105">
                 Platform
               </span>
             </div>
             <p className="text-slate-500 text-lg max-w-2xl mx-auto font-sans leading-relaxed">
               Harness AI Agents with human oversight to drive operational safety, productivity, and compliance across your organization.
             </p>
          </div>

          {/* Large Input Area */}
          <div className="relative w-full max-w-2xl mx-auto -mb-4">
            <form onSubmit={handleHomeInputSubmit} className="relative flex items-center group">
              {/* Enhanced Glow Effect with Gradient */}
              <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-400/20 via-indigo-400/20 to-purple-400/20 blur-xl transition-all duration-500 ${homeInputValue ? 'opacity-100 scale-105' : 'opacity-50 scale-100'}`}></div>
              
              <div className="relative w-full bg-white/95 backdrop-blur-xl rounded-xl p-0.5 shadow-2xl shadow-gray-900/5 ring-1 ring-gray-900/5 transition-all duration-300 hover:shadow-blue-500/10">
                  <input
                    type="text"
                  className="w-full rounded-lg bg-transparent py-3.5 pl-5 pr-12 text-base text-brand-navy placeholder:text-slate-400 focus:outline-none disabled:cursor-not-allowed disabled:text-gray-400 transition-all duration-300"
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
                     <Button 
                      type="submit"
                      icon={ArrowRight}
                      disabled={!homeInputValue.trim() || !selectedAgent}
                      className={`rounded-lg p-2.5 transition-all duration-300 flex items-center justify-center ${homeInputValue.trim() && selectedAgent ? 'bg-gradient-to-r from-brand-blue to-blue-600 text-white shadow-lg shadow-blue-500/25 scale-100 hover:scale-105' : 'bg-gray-100 text-gray-400 scale-95 cursor-default'}`}
                    />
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
          <div className="pt-0">
            <div className="flex items-center justify-center gap-4 mb-0">
               <div className="h-[1px] w-12 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
               <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Select an Agent to Begin</h3>
               <div className="h-[1px] w-12 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3">
              {agents.map((agent) => {
                const hasInput = homeInputValue.trim().length > 0;
                const isSelected = selectedAgent?.id === agent.id;
                
                return (
                  <button
                    key={agent.id}
                    onClick={() => handleAgentSelect(agent)}
                    className={`group relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border transform
                      ${isSelected 
                        ? 'bg-gradient-to-r from-brand-blue/90 to-blue-600 text-white shadow-lg shadow-brand-blue/25 border-brand-blue/50 scale-105' 
                        : 'bg-white/70 text-slate-700 border-slate-300/50 hover:bg-white/90 hover:border-slate-400/60 hover:text-slate-800 hover:shadow-md hover:scale-105'}
                    `}
                  >
                    {agent.name}
                    {isSelected && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full animate-pulse"></span>
                    )}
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
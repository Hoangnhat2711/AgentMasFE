import React, { useRef, useEffect, useState } from 'react';
import { Send, Bot, User, RefreshCcw, Database, X, Check } from 'lucide-react';
import { Agent, Message } from '../types';

interface ChatInterfaceProps {
  agent: Agent | null;
  messages: Message[];
  onSendMessage: (text: string) => void;
  onUpdateKnowledge?: (content: string) => void;
  isTyping: boolean;
  placeholder?: string;
  isTrainingMode?: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ 
  agent, 
  messages, 
  onSendMessage, 
  onUpdateKnowledge,
  isTyping, 
  placeholder = "Type your message...",
  isTrainingMode = false
}) => {
  const [inputValue, setInputValue] = useState('');
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [summaryContent, setSummaryContent] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (isTyping) return;
    if (inputValue.trim()) {
      onSendMessage(inputValue);
      setInputValue('');
    }
  };

  const handleUpdateClick = () => {
    // Giả lập tóm tắt nội dung hội thoại
    const conversation = messages.map(m => `${m.role === 'user' ? 'User' : 'Agent'}: ${m.content}`).join('\n\n');
    const mockSummary = `Conversation Summary (${new Date().toLocaleDateString()}):\n\n${conversation}\n\n[Auto-generated summary of key points would appear here in a real integration]`;
    setSummaryContent(mockSummary);
    setShowUpdateModal(true);
  };

  const confirmUpdate = () => {
    if (onUpdateKnowledge) {
      onUpdateKnowledge(summaryContent);
    }
    setShowUpdateModal(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isTyping) return;
    if (e.key === 'Enter' && !e.shiftKey) {
      if (e.nativeEvent.isComposing) {
        return;
      }
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-transparent relative">
      {/* Header - Transparent Floating Style */}
      <div className="px-8 py-5 relative z-20 bg-gradient-to-b from-white/80 to-transparent backdrop-blur-sm flex items-center justify-between">
        <div className="flex items-center gap-5">
          {agent && (
            <div className={`relative flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg shadow-blue-500/10 ${agent.color} bg-opacity-20 ring-1 ring-white/50`}>
              <Bot size={28} className="text-brand-navy drop-shadow-sm" />
              <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white shadow-sm" title="Online"></div>
            </div>
          )}
          <div>
            <h2 className="text-2xl font-heading font-bold text-brand-navy tracking-tight flex items-center gap-2">
              {agent ? (isTrainingMode ? `Training: ${agent.name}` : agent.name) : 'Welcome'}
              {agent && <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider border border-blue-100">Pro</span>}
            </h2>
            <p className="text-sm font-medium text-slate-500 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
              {agent ? (isTrainingMode ? 'Learning from your inputs...' : 'Always active & ready to help') : 'Select an agent to start'}
            </p>
          </div>
        </div>
        
        {/* Header Actions */}
        <div className="flex items-center gap-2">
           <button className="p-2.5 rounded-xl text-slate-400 hover:text-brand-blue hover:bg-white/50 transition-all" title="View Details">
             <div className="w-5 h-5 border-2 border-current rounded-full flex items-center justify-center text-[10px] font-bold">i</div>
           </button>
           <button className="p-2.5 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all" title="Clear History">
             <RefreshCcw size={18} />
           </button>
        </div>
      </div>

      {/* Messages Area - Transparent background to show global pattern */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 scroll-smooth relative z-10">
        <div className="mx-auto max-w-4xl space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border shadow-sm ${
                  msg.role === 'user' ? 'bg-white/70 backdrop-blur-sm border-slate-300/50' : 'bg-brand-blue border-brand-blue text-white'
                }`}
              >
                {msg.role === 'user' ? (
                  <User size={18} className="text-gray-700" />
                ) : (
                  <Bot size={18} className="text-white" />
                )}
              </div>
              
              <div className={`flex flex-col max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                {msg.role === 'user' ? (
                  <div className="relative rounded-xl px-4 py-2.5 text-[15px] leading-relaxed shadow-xl bg-white/30 backdrop-blur-lg border border-white/40 text-slate-900 rounded-tr-sm hover:bg-white/40 transition-all ring-1 ring-white/20">
                    {msg.content}
                  </div>
                ) : (
                  <div className="relative rounded-xl px-4 py-2.5 text-[15px] leading-relaxed shadow-sm bg-white/60 backdrop-blur-sm text-brand-navy rounded-tl-sm border border-slate-300/40">
                    {msg.content}
                  </div>
                )}
                <span className="mt-1.5 text-xs text-gray-400 px-1 font-sans">{msg.timestamp}</span>
              </div>
            </div>
          ))}

          {isTyping && (
             <div className="flex gap-5">
               <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white shadow-sm">
                  <RefreshCcw size={16} className="animate-spin" />
               </div>
               <div className="bg-white/60 backdrop-blur-sm border border-slate-300/40 rounded-xl rounded-tl-sm px-4 py-2.5 shadow-sm">
                  <div className="flex gap-1.5 items-center h-5">
                    <span className="h-2 w-2 rounded-full bg-brand-blue animate-bounce [animation-delay:0ms]"></span>
                    <span className="h-2 w-2 rounded-full bg-brand-blue animate-bounce [animation-delay:200ms]"></span>
                    <span className="h-2 w-2 rounded-full bg-brand-blue animate-bounce [animation-delay:400ms]"></span>
                  </div>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="px-4 py-6 sm:px-8 relative z-20 bg-transparent">
        <div className="mx-auto max-w-4xl">
          <div className="relative flex items-center rounded-2xl bg-white/80 backdrop-blur-xl border border-white/40 shadow-lg hover:shadow-xl transition-all overflow-hidden ring-1 ring-white/50">
            <input
              type="text"
              className="flex-1 bg-transparent px-6 py-4 text-base text-brand-navy placeholder-gray-400 focus:outline-none font-sans"
              placeholder={agent ? (isTyping ? "Processing..." : placeholder) : "Please select an agent first..."}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={!agent || isTyping}
              autoFocus
            />
            
            <div className="flex items-center gap-2 mr-3">
              {/* Update Knowledge Button */}
              {onUpdateKnowledge && messages.length > 0 && (
                <button
                  onClick={handleUpdateClick}
                  className="inline-flex items-center justify-center rounded-xl px-3 py-2 text-slate-500 hover:text-brand-blue hover:bg-blue-50 transition-all border border-transparent hover:border-blue-100"
                  title="Update Knowledge Base"
                >
                  <Database size={18} />
                  <span className="ml-2 text-sm font-bold hidden sm:inline">Update</span>
                </button>
              )}

            <button
              onClick={() => handleSubmit()}
              disabled={!inputValue.trim() || !agent || isTyping}
                className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 bg-brand-blue text-white hover:bg-blue-700 transition-all disabled:opacity-50 disabled:hover:bg-brand-blue shadow-md shadow-blue-500/20"
            >
              <Send size={18} strokeWidth={2.5} />
            </button>
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-gray-400 font-sans">
            AI can make mistakes. Please verify important information.
          </p>
        </div>
      </div>

      {/* Update Knowledge Modal */}
      {showUpdateModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/20 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col max-h-[80vh]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-lg font-heading font-bold text-brand-navy flex items-center gap-2">
                <Database size={20} className="text-brand-blue" />
                Update Knowledge Base
              </h3>
              <button 
                onClick={() => setShowUpdateModal(false)}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 flex-1 overflow-y-auto">
              <p className="text-sm text-slate-500 mb-4">
                Review and edit the summarized information below before adding it to the agent's knowledge base.
              </p>
              <textarea 
                className="w-full h-64 p-4 rounded-xl border border-gray-200 bg-slate-50 text-sm font-mono text-slate-700 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 resize-none"
                value={summaryContent}
                onChange={(e) => setSummaryContent(e.target.value)}
              />
            </div>

            <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50/50 rounded-b-2xl">
              <button 
                onClick={() => setShowUpdateModal(false)}
                className="px-4 py-2 text-sm font-bold text-slate-500 hover:text-slate-700 hover:bg-gray-100 rounded-lg transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={confirmUpdate}
                className="flex items-center gap-2 px-6 py-2 bg-brand-blue text-white text-sm font-bold rounded-lg hover:bg-blue-600 shadow-lg shadow-blue-500/30 transition-all"
              >
                <Check size={16} />
                Confirm Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatInterface;
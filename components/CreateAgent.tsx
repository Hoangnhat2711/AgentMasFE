import React, { useState } from 'react';
import { Bot, Check, Palette, Sparkles } from 'lucide-react';

const CreateAgent: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    role: 'General Assistant',
    color: 'blue-500',
  });

  // Bảng màu phong phú với ~55 màu
  const colors = [
    // Blues
    { name: 'blue-400', bg: 'bg-blue-400' },
    { name: 'blue-500', bg: 'bg-blue-500' },
    { name: 'blue-600', bg: 'bg-blue-600' },
    { name: 'blue-700', bg: 'bg-blue-700' },
    { name: 'sky-400', bg: 'bg-sky-400' },
    { name: 'sky-500', bg: 'bg-sky-500' },
    { name: 'sky-600', bg: 'bg-sky-600' },
    { name: 'cyan-400', bg: 'bg-cyan-400' },
    { name: 'cyan-500', bg: 'bg-cyan-500' },
    { name: 'cyan-600', bg: 'bg-cyan-600' },
    
    // Purples & Indigos
    { name: 'indigo-400', bg: 'bg-indigo-400' },
    { name: 'indigo-500', bg: 'bg-indigo-500' },
    { name: 'indigo-600', bg: 'bg-indigo-600' },
    { name: 'purple-400', bg: 'bg-purple-400' },
    { name: 'purple-500', bg: 'bg-purple-500' },
    { name: 'purple-600', bg: 'bg-purple-600' },
    { name: 'violet-400', bg: 'bg-violet-400' },
    { name: 'violet-500', bg: 'bg-violet-500' },
    { name: 'violet-600', bg: 'bg-violet-600' },
    { name: 'fuchsia-400', bg: 'bg-fuchsia-400' },
    { name: 'fuchsia-500', bg: 'bg-fuchsia-500' },
    { name: 'fuchsia-600', bg: 'bg-fuchsia-600' },
    
    // Pinks & Roses
    { name: 'pink-400', bg: 'bg-pink-400' },
    { name: 'pink-500', bg: 'bg-pink-500' },
    { name: 'pink-600', bg: 'bg-pink-600' },
    { name: 'rose-400', bg: 'bg-rose-400' },
    { name: 'rose-500', bg: 'bg-rose-500' },
    { name: 'rose-600', bg: 'bg-rose-600' },
    
    // Reds
    { name: 'red-400', bg: 'bg-red-400' },
    { name: 'red-500', bg: 'bg-red-500' },
    { name: 'red-600', bg: 'bg-red-600' },
    
    // Oranges & Ambers
    { name: 'orange-400', bg: 'bg-orange-400' },
    { name: 'orange-500', bg: 'bg-orange-500' },
    { name: 'orange-600', bg: 'bg-orange-600' },
    { name: 'amber-400', bg: 'bg-amber-400' },
    { name: 'amber-500', bg: 'bg-amber-500' },
    { name: 'amber-600', bg: 'bg-amber-600' },
    
    // Yellows
    { name: 'yellow-400', bg: 'bg-yellow-400' },
    { name: 'yellow-500', bg: 'bg-yellow-500' },
    { name: 'yellow-600', bg: 'bg-yellow-600' },
    
    // Greens & Emeralds
    { name: 'lime-400', bg: 'bg-lime-400' },
    { name: 'lime-500', bg: 'bg-lime-500' },
    { name: 'green-400', bg: 'bg-green-400' },
    { name: 'green-500', bg: 'bg-green-500' },
    { name: 'green-600', bg: 'bg-green-600' },
    { name: 'emerald-400', bg: 'bg-emerald-400' },
    { name: 'emerald-500', bg: 'bg-emerald-500' },
    { name: 'emerald-600', bg: 'bg-emerald-600' },
    { name: 'teal-400', bg: 'bg-teal-400' },
    { name: 'teal-500', bg: 'bg-teal-500' },
    { name: 'teal-600', bg: 'bg-teal-600' },
    
    // Grays & Slates
    { name: 'slate-400', bg: 'bg-slate-400' },
    { name: 'slate-500', bg: 'bg-slate-500' },
    { name: 'slate-600', bg: 'bg-slate-600' },
    { name: 'gray-400', bg: 'bg-gray-400' },
    { name: 'gray-500', bg: 'bg-gray-500' },
    { name: 'gray-600', bg: 'bg-gray-600' },
    { name: 'zinc-400', bg: 'bg-zinc-400' },
    { name: 'zinc-500', bg: 'bg-zinc-500' },
    { name: 'neutral-400', bg: 'bg-neutral-400' },
    { name: 'neutral-500', bg: 'bg-neutral-500' },
    { name: 'stone-400', bg: 'bg-stone-400' },
    { name: 'stone-500', bg: 'bg-stone-500' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Agent "${formData.name}" created successfully! (Mock action)`);
    // In real app, call API to create agent
    setFormData({ name: '', description: '', role: 'General Assistant', color: 'blue-500' });
  };

  return (
    <div className="flex h-full flex-col bg-transparent overflow-hidden">
      {/* Header */}
      <div className="px-8 py-6 bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm">
        <h1 className="text-3xl font-heading font-bold text-brand-navy flex items-center gap-3">
          <Bot size={32} className="text-brand-blue" />
          Create New Agent
        </h1>
        <p className="text-slate-500 mt-2 text-lg">Define a new AI assistant with specific roles and capabilities.</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 shadow-xl p-8 space-y-8 ring-1 ring-white/50">
            
            {/* Agent Identity */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-brand-navy border-b border-gray-100 pb-2">Identity</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600 uppercase tracking-wide">Agent Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., CodeWizard"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/50 focus:bg-white focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all text-brand-navy outline-none font-medium"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600 uppercase tracking-wide">Role / Persona</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/50 focus:bg-white focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all text-brand-navy outline-none font-medium appearance-none cursor-pointer"
                  >
                    <option>General Assistant</option>
                    <option>Data Analyst</option>
                    <option>Coding Expert</option>
                    <option>Creative Writer</option>
                    <option>Customer Support</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 uppercase tracking-wide">Description & Instructions</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe what this agent does and how it should behave..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/50 focus:bg-white focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all text-brand-navy outline-none font-medium resize-none"
                  required
                />
              </div>
            </div>

            {/* Visual Customization */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-brand-navy border-b border-gray-100 pb-2 flex items-center gap-2">
                <Palette size={20} className="text-purple-500" />
                Appearance
              </h2>
              
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-600 uppercase tracking-wide flex items-center gap-2">
                  <Palette size={16} className="text-purple-500" />
                  Theme Color
                </label>
                <div className="grid grid-cols-8 sm:grid-cols-10 md:grid-cols-11 gap-2.5 p-4 bg-slate-50/50 rounded-xl border border-slate-200/50 max-h-96 overflow-y-auto">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setFormData({ ...formData, color: c.name })}
                      className={`group relative h-9 w-9 rounded-lg ${c.bg} transition-all duration-300 hover:scale-110 hover:shadow-lg ${
                        formData.color === c.name 
                          ? 'ring-2 ring-offset-2 ring-offset-slate-50 ring-brand-navy scale-110 shadow-md' 
                          : 'hover:ring-2 hover:ring-offset-2 hover:ring-offset-slate-50 hover:ring-slate-300'
                      }`}
                      title={c.name.charAt(0).toUpperCase() + c.name.slice(1)}
                    >
                      {formData.color === c.name && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Check size={16} strokeWidth={3} className="text-white drop-shadow-md" />
                        </div>
                      )}
                      <div className="absolute inset-0 rounded-lg bg-white/0 group-hover:bg-white/20 transition-all duration-300"></div>
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-500 italic">Selected: <span className="font-bold capitalize">{formData.color}</span></p>
              </div>
            </div>

            {/* Preview Card */}
            <div className="mt-8 p-6 bg-slate-50/50 rounded-xl border border-gray-100 border-dashed">
              <p className="text-xs font-bold text-slate-400 uppercase mb-4 text-center">Preview Card</p>
              <div className="w-full max-w-sm mx-auto bg-white rounded-xl p-4 shadow-md border border-gray-100 flex items-center gap-4">
                <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${colors.find(c => c.name === formData.color)?.bg || 'bg-blue-500'} text-white`}>
                  <Bot size={24} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-brand-navy">{formData.name || 'Agent Name'}</h3>
                  <p className="text-xs text-slate-500 line-clamp-1">{formData.description || 'Agent description will appear here...'}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 flex justify-end gap-4">
              <button type="button" className="px-6 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-100 transition-all">
                Cancel
              </button>
              <button 
                type="submit"
                className="flex items-center gap-2 px-8 py-3 bg-brand-blue text-white rounded-xl font-bold hover:bg-blue-600 shadow-lg shadow-blue-500/30 hover:shadow-blue-600/40 hover:-translate-y-0.5 transition-all"
              >
                <Sparkles size={18} />
                Create Agent
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateAgent;





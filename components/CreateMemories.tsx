import React, { useState } from 'react';
import { Brain, Plus, FileText, X } from 'lucide-react';

interface Memory {
  id: string;
  title: string;
  category: string;
  content: string;
  createdAt: string;
}

const CreateMemories: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'view' | 'create'>('view');
  const [memories, setMemories] = useState<Memory[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    category: 'General',
    content: '',
  });

  const categories = ['General', 'Personal', 'Work', 'Technical', 'Other'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) return;

    const newMemory: Memory = {
      id: Date.now().toString(),
      title: formData.title,
      category: formData.category,
      content: formData.content,
      createdAt: new Date().toLocaleDateString('vi-VN'),
    };

    setMemories([...memories, newMemory]);
    setFormData({ title: '', category: 'General', content: '' });
    setActiveTab('view');
  };

  const handleDelete = (id: string) => {
    setMemories(memories.filter(m => m.id !== id));
  };

  return (
    <div className="flex h-full flex-col bg-transparent overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm">
        <h1 className="text-3xl font-heading font-bold text-brand-navy">Create AI Memories</h1>
      </div>

      {/* Tabs */}
      <div className="px-6 pt-4 bg-white/60 backdrop-blur-md border-b border-gray-200/50">
        <div className="flex gap-1">
          <button
            onClick={() => setActiveTab('view')}
            className={`px-4 py-2 text-sm font-bold transition-all ${
              activeTab === 'view'
                ? 'text-brand-blue border-b-2 border-brand-blue'
                : 'text-slate-600 hover:text-brand-blue'
            }`}
          >
            Xem Bộ Nhớ
          </button>
          <button
            onClick={() => setActiveTab('create')}
            className={`px-4 py-2 text-sm font-bold transition-all ${
              activeTab === 'create'
                ? 'text-brand-blue border-b-2 border-brand-blue'
                : 'text-slate-600 hover:text-brand-blue'
            }`}
          >
            Tạo Bộ Nhớ Mới
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'view' ? (
          <div className="max-w-4xl mx-auto">
            {memories.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                <div className="mb-6">
                  <Brain size={64} className="text-gray-300 mx-auto" />
                </div>
                <p className="text-lg text-slate-600 mb-6">Chưa có bộ nhớ nào được tạo</p>
                <button
                  onClick={() => setActiveTab('create')}
                  className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-300 rounded-lg text-brand-navy font-bold hover:bg-slate-50 hover:border-brand-blue transition-all shadow-sm"
                >
                  <Plus size={20} />
                  Tạo Bộ Nhớ Đầu Tiên
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {memories.map((memory) => (
                  <div
                    key={memory.id}
                    className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200/50 p-5 shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-0.5 text-xs font-bold text-brand-blue bg-blue-50 rounded-md border border-blue-100">
                            {memory.category}
                          </span>
                          <span className="text-xs text-gray-400">{memory.createdAt}</span>
                        </div>
                        <h3 className="text-lg font-heading font-bold text-brand-navy mb-2">
                          {memory.title}
                        </h3>
                      </div>
                      <button
                        onClick={() => handleDelete(memory.id)}
                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {memory.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200/50 p-6 shadow-sm">
              <div className="space-y-5">
                {/* Memory Title */}
                <div>
                  <label className="block text-sm font-bold text-brand-navy mb-2">
                    Tiêu Đề Bộ Nhớ
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Nhập tiêu đề..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all text-brand-navy"
                    required
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-bold text-brand-navy mb-2">
                    Danh Mục
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all text-brand-navy appearance-none cursor-pointer"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Memory Content */}
                <div>
                  <label className="block text-sm font-bold text-brand-navy mb-2">
                    Nội Dung Bộ Nhớ
                  </label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="Nhập nội dung bộ nhớ..."
                    rows={8}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all text-brand-navy resize-none"
                    required
                  />
                </div>

                {/* Submit Button */}
                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-3 bg-brand-blue text-white rounded-lg font-bold hover:bg-blue-700 shadow-md hover:shadow-lg transition-all"
                  >
                    <Plus size={18} />
                    Tạo Bộ Nhớ
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateMemories;


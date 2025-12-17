import React, { useState, useEffect } from 'react';
import { Brain, Plus, FileText, X } from 'lucide-react';
import { memoryService } from '../src/services';
import { Header, Tabs, Card, Button, Form, FormField, Loading } from '../src/components/ui';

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
  const [loading, setLoading] = useState(false);

  // Load memories on component mount
  useEffect(() => {
    const loadMemories = async () => {
      setLoading(true);
      try {
        const response = await memoryService.getMemories();
        if (response.success) {
          setMemories(response.data);
        }
      } catch (error) {
        console.error('Failed to load memories:', error);
      } finally {
        setLoading(false);
      }
    };

    loadMemories();
  }, []);

  const categories = ['General', 'Personal', 'Work', 'Technical', 'Other'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) return;

    try {
      const response = await memoryService.createMemory({
        title: formData.title,
        category: formData.category,
        content: formData.content,
      });

      if (response.success) {
        // Refresh memories list
        const memoriesResponse = await memoryService.getMemories();
        if (memoriesResponse.success) {
          setMemories(memoriesResponse.data);
        }
        
        setFormData({ title: '', category: 'General', content: '' });
        setActiveTab('view');
      } else {
        alert(`Failed to create memory: ${response.error}`);
      }
    } catch (error) {
      console.error('Failed to create memory:', error);
      alert('Failed to create memory');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await memoryService.deleteMemory(id);
      if (response.success) {
        // Refresh memories list
        const memoriesResponse = await memoryService.getMemories();
        if (memoriesResponse.success) {
          setMemories(memoriesResponse.data);
        }
      } else {
        alert(`Failed to delete memory: ${response.error}`);
      }
    } catch (error) {
      console.error('Failed to delete memory:', error);
      alert('Failed to delete memory');
    }
  };

  return (
    <div className="flex h-full flex-col bg-transparent overflow-hidden">
      {/* Header */}
      <Header 
        title="Create AI Memories"
        subtitle="Store and manage important information for your AI agents to reference in future conversations."
        icon={Brain}
        iconColor="text-purple-500"
        statusText="Memory Active"
        statusColor="purple"
      />

      {/* Tabs */}
      <Tabs
        tabs={[
          { 
            id: 'view', 
            label: 'View Memories', 
            icon: FileText,
            iconColor: 'text-blue-400',
            indicatorColor: '#60a5fa'
          },
          { 
            id: 'create', 
            label: 'Create Memory', 
            icon: Plus,
            iconColor: 'text-emerald-400',
            indicatorColor: '#34d399'
          }
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Show loading state */}
      {loading ? (
        <Loading text="Loading memories..." />
      ) : (
        <>
          {/* Content */}
          <div className="flex-1 overflow-y-auto p-8">
            {activeTab === 'view' ? (
              <div className="max-w-5xl mx-auto">
                {memories.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                    <div className="mb-6">
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-purple-50/50 shadow-lg shadow-purple-900/5 ring-1 ring-white/60">
                        <Brain size={40} className="text-purple-500 drop-shadow-sm" />
                      </div>
                    </div>
                    <p className="text-xl text-slate-600 mb-6 font-medium">Chưa có bộ nhớ nào được tạo</p>
                    <Button
                      variant="secondary"
                      onClick={() => setActiveTab('create')}
                      icon={Plus}
                    >
                      Tạo Bộ Nhớ Đầu Tiên
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {memories.map((memory) => (
                      <Card
                        key={memory.id}
                        title={memory.title}
                        content={memory.content}
                        badge={memory.category}
                        badgeColor="purple"
                        hover={false}
                        className="relative"
                      >
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-gray-400">{memory.createdAt}</span>
                          <Button
                            variant="danger"
                            onClick={() => handleDelete(memory.id)}
                            icon={X}
                            title="Delete memory"
                          />
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="max-w-3xl mx-auto">
                <div className="bg-white/70 backdrop-blur-lg rounded-2xl border border-white/60 shadow-xl p-8 ring-1 ring-white/50">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Memory Title */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">
                        Tiêu Đề Bộ Nhớ
                        <span className="text-red-500 ml-1">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="Nhập tiêu đề..."
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white/90 focus:bg-white focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/20 transition-all text-brand-navy outline-none"
                      />
                    </div>

                    {/* Category */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">
                        Danh Mục
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white/90 focus:bg-white focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/20 transition-all text-brand-navy outline-none appearance-none cursor-pointer"
                      >
                        {categories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Memory Content */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">
                        Nội Dung Bộ Nhớ
                        <span className="text-red-500 ml-1">*</span>
                      </label>
                      <textarea
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        placeholder="Nhập nội dung bộ nhớ..."
                        rows={8}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white/90 focus:bg-white focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/20 transition-all text-brand-navy outline-none resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end pt-4">
                      <button
                        type="submit"
                        className="flex items-center gap-2 px-6 py-3 bg-slate-600 text-white rounded-lg font-medium hover:bg-slate-500 shadow-sm hover:shadow-md transition-all border border-slate-500/30"
                      >
                        <Plus size={16} />
                        Tạo Bộ Nhớ
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default CreateMemories;

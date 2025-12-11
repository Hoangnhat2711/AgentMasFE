import React, { useState, useEffect, useRef } from 'react';
import { Agent, Document } from '../types';
import { FileText, FileJson, FileCode, Search, Save, Trash2, FilePlus, ArrowLeft, Bold, Italic, List, Link as LinkIcon, MoreHorizontal, FileImage, Database, X } from 'lucide-react';
import AgentGrid from './AgentGrid';

interface KnowledgeBaseProps {
  agent: Agent | null;
  agents: Agent[];
  documents: Document[];
  onSave: (docId: string, content: string) => void;
  onSelectAgent: (agent: Agent) => void;
  onGoBack: () => void;
}

const KnowledgeBase: React.FC<KnowledgeBaseProps> = ({ agent, agents, documents, onSave, onSelectAgent, onGoBack }) => {
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [editorContent, setEditorContent] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'document' | 'image'>('document');
  const [showNewFileModal, setShowNewFileModal] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [newFileDesc, setNewFileDesc] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newImageCaption, setNewImageCaption] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const docFileInputRef = useRef<HTMLInputElement>(null);
  const [localDocs, setLocalDocs] = useState<Document[]>(documents);

  // Update editor content when selection changes
  useEffect(() => {
    setLocalDocs(documents);
    setSelectedDocId(documents[0]?.id ?? null);
  }, [agent?.id, documents]);

  useEffect(() => {
    if (selectedDocId) {
      const doc = localDocs.find(d => d.id === selectedDocId);
      if (doc) setEditorContent(doc.content);
    } else {
      setEditorContent('');
    }
  }, [selectedDocId, localDocs]);

  const isImageType = (type: string) => ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp', 'tiff'].includes(type.toLowerCase());

  const filteredDocs = localDocs.filter(doc =>
    selectedCategory === 'image' ? isImageType(doc.fileType) : !isImageType(doc.fileType)
  );

  const selectedDoc = filteredDocs.find(d => d.id === selectedDocId) || filteredDocs[0];

  useEffect(() => {
    if (filteredDocs.length === 0) {
      setSelectedDocId(null);
    } else {
      setSelectedDocId(filteredDocs[0]?.id ?? null);
    }
  }, [selectedCategory, agent?.id, localDocs]);

  const handleCreateFile = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `temp-${Date.now()}`;
    const ext = newFileName.split('.').pop() || (selectedCategory === 'image' ? 'png' : 'md');
    const today = new Date().toISOString().split('T')[0];
    const newDoc: Document = {
      id,
      filename: newFileName || `untitled.${ext}`,
      fileType: ext,
      size: (newFileDesc?.length || 0) + (newImageCaption?.length || 0),
      content: selectedCategory === 'image'
        ? `${newImageCaption}\n${newFileDesc}\n${newImageUrl}`
        : newFileDesc,
      lastModified: today,
      imageUrl: selectedCategory === 'image' ? newImageUrl : undefined,
      caption: selectedCategory === 'image' ? newImageCaption : undefined,
      description: newFileDesc,
    };

    setLocalDocs(prev => [...prev, newDoc]);
    setSelectedDocId(id);
    onSave(id, newDoc.content);

    setShowNewFileModal(false);
    setNewFileName('');
    setNewFileDesc('');
    setNewImageUrl('');
    setNewImageCaption('');
  };

  // View: No Agent Selected (Dashboard Mode)
  if (!agent) {
    return (
      <div className="flex h-full flex-col bg-transparent overflow-hidden">
        {/* Header - Enhanced Design */}
        <div className="px-8 py-8 bg-gradient-to-b from-slate-50/80 to-white/40 backdrop-blur-xl border-b border-white/60 shadow-sm relative overflow-hidden">
           <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
           <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-heading font-extrabold text-brand-navy flex items-center gap-4 tracking-tight">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-white to-emerald-50/50 shadow-lg shadow-emerald-900/5 ring-1 ring-white/60">
                  <Database size={28} className="text-emerald-500 drop-shadow-sm" />
                </div>
                Knowledge Base Manager
              </h1>
              <p className="text-slate-500 mt-4 text-lg font-medium leading-relaxed max-w-2xl">
                Select a project below to view, edit, and manage its training documents and configuration.
              </p>
            </div>
            
            <div className="hidden lg:block">
               <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-white/60 shadow-sm backdrop-blur-sm">
                 <span className="relative flex h-2.5 w-2.5">
                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                   <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                 </span>
                 <span className="text-xs font-bold text-emerald-700 tracking-wide uppercase">System Ready</span>
               </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="mx-auto w-full max-w-7xl">

          {/* Stats Row - Unified Control Panel Style */}
          <div className="mb-10 rounded-2xl bg-white/40 backdrop-blur-xl border border-white/60 shadow-lg ring-1 ring-white/40 flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-white/20 overflow-hidden">
            <div className="flex-1 flex items-center gap-4 px-6 py-4 hover:bg-white/30 transition-all cursor-default group">
               <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-600/5 text-blue-600 ring-1 ring-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                 <FileText size={20} strokeWidth={1.5} />
               </div>
               <div>
                 <p className="text-2xl font-heading font-light text-brand-navy leading-none tracking-tight">1,248</p>
                 <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1 group-hover:text-blue-600 transition-colors">Documents</p>
               </div>
            </div>
            
            <div className="flex-1 flex items-center gap-4 px-6 py-4 hover:bg-white/30 transition-all cursor-default group">
               <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-600/5 text-purple-600 ring-1 ring-purple-500/20 group-hover:scale-110 transition-transform duration-300">
                 <Save size={20} strokeWidth={1.5} />
               </div>
               <div>
                 <p className="text-2xl font-heading font-light text-brand-navy leading-none tracking-tight">4.2 <span className="text-base font-bold text-slate-400">GB</span></p>
                 <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1 group-hover:text-purple-600 transition-colors">Storage</p>
               </div>
            </div>

            <div className="flex-1 flex items-center gap-4 px-6 py-4 hover:bg-white/30 transition-all cursor-default group">
               <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/10 to-indigo-600/5 text-indigo-600 ring-1 ring-indigo-500/20 group-hover:scale-110 transition-transform duration-300">
                 <FileCode size={20} strokeWidth={1.5} />
               </div>
               <div>
                 <p className="text-2xl font-heading font-light text-brand-navy leading-none tracking-tight">2<span className="text-base font-bold text-slate-400">h ago</span></p>
                 <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1 group-hover:text-indigo-600 transition-colors">Last Sync</p>
               </div>
            </div>

            <div className="flex-1 flex items-center gap-4 px-6 py-4 hover:bg-white/30 transition-all cursor-default group">
               <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500/10 to-rose-600/5 text-rose-600 ring-1 ring-pink-500/20 group-hover:scale-110 transition-transform duration-300">
                 <FileImage size={20} strokeWidth={1.5} />
               </div>
               <div>
                 <p className="text-2xl font-heading font-light text-brand-navy leading-none tracking-tight">342</p>
                 <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1 group-hover:text-rose-600 transition-colors">Images</p>
               </div>
            </div>
          </div>

            <div className="mb-6 flex items-center gap-4">
               <div className="h-px w-4 bg-slate-300"></div>
               <h2 className="text-lg font-heading font-bold text-brand-navy">Available Projects</h2>
               <div className="h-px flex-1 bg-slate-200"></div>
            </div>
            
            <AgentGrid 
              agents={agents} 
              onSelectAgent={onSelectAgent} 
              selectedAgentId={null} 
            />
          </div>
        </div>
      </div>
    );
  }

  // View: Agent Selected (Editor Mode)
  const getFileIcon = (type: string) => {
    if (type === 'json') return <FileJson size={16} className="text-yellow-600" />;
    if (type === 'js' || type === 'ts') return <FileCode size={16} className="text-blue-600" />;
    return <FileText size={16} className="text-gray-500" />;
  };

  return (
    <div className="flex h-full flex-col bg-transparent">
      {/* Header - Transparent Floating Style (like ChatInterface) */}
      <div className="px-8 py-5 relative z-20 bg-gradient-to-b from-slate-50/90 to-transparent backdrop-blur-sm flex items-center justify-between">
        <div className="flex items-center gap-5">
          <button 
            onClick={onGoBack}
            className="rounded-xl p-2.5 text-slate-500 hover:bg-white/50 hover:text-brand-blue transition-all"
            title="Back to Projects"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-4">
            <div className={`relative flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg shadow-blue-500/10 ${agent.color} bg-opacity-20 ring-1 ring-white/50`}>
              <Database size={28} className="text-brand-navy drop-shadow-sm" />
              <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white shadow-sm" title="Active"></div>
            </div>
            <div>
              <h2 className="text-2xl font-heading font-bold text-brand-navy tracking-tight flex items-center gap-2">
                {agent.name}
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-wider border border-emerald-100">
                  Active
                </span>
              </h2>
              <p className="text-sm font-medium text-slate-500 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Knowledge Base Management
              </p>
            </div>
          </div>
        </div>
        
        {/* Header Actions */}
        <div className="flex items-center gap-2">
           <button className="p-2.5 rounded-xl text-slate-400 hover:text-brand-blue hover:bg-white/50 transition-all" title="Settings">
             <MoreHorizontal size={18} />
           </button>
           <button 
             className="flex items-center gap-2 rounded-xl bg-brand-blue px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-600 hover:shadow-blue-600/30 transition-all"
             onClick={() => setShowNewFileModal(true)}
           >
              <FilePlus size={16} />
              <span className="hidden sm:inline">New File</span>
           </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar List - Modern Glass Style */}
        <div className="w-80 border-r border-slate-200/50 bg-slate-50/60 backdrop-blur-xl flex flex-col shrink-0 shadow-lg">
          <div className="p-3 border-b border-slate-200/50">
             <div className="relative mb-3">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search files..." 
                  className="w-full rounded-xl border-2 border-slate-300/50 bg-white/50 backdrop-blur-sm py-2 pl-9 pr-4 text-sm focus:border-brand-blue focus:bg-white/80 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all text-brand-navy placeholder:text-slate-400 shadow-sm"
                />
             </div>
             <div className="flex p-1 bg-slate-200/40 backdrop-blur-sm rounded-xl border-2 border-slate-300/40 shadow-sm">
               <button 
                 onClick={() => setSelectedCategory('document')}
                 className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition-all ${
                   selectedCategory === 'document'
                     ? 'bg-white/60 text-brand-blue shadow-sm ring-1 ring-black/5'
                     : 'text-slate-500 hover:text-slate-700 hover:bg-white/30'
                 }`}
               >
                 Documents
               </button>
               <button 
                 onClick={() => setSelectedCategory('image')}
                 className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition-all ${
                   selectedCategory === 'image'
                     ? 'bg-white/60 text-brand-blue shadow-sm ring-1 ring-black/5'
                     : 'text-slate-500 hover:text-slate-700 hover:bg-white/30'
                 }`}
               >
                 Images
               </button>
             </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredDocs.length > 0 ? (
              filteredDocs.map(doc => (
                <button
                  key={doc.id}
                  onClick={() => setSelectedDocId(doc.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-all border ${
                    selectedDocId === doc.id
                      ? 'bg-white/60 backdrop-blur-sm border-brand-blue/30 shadow-md ring-1 ring-brand-blue/20'
                      : 'bg-white/20 border-transparent hover:bg-white/40 hover:border-slate-200/50'
                  }`}
                >
                  <div className="flex-shrink-0">
                    {getFileIcon(doc.fileType)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`truncate text-sm font-bold ${selectedDocId === doc.id ? 'text-brand-blue' : 'text-brand-navy'}`}>
                      {doc.filename}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {doc.size} bytes • {doc.lastModified}
                    </p>
                  </div>
                </button>
              ))
            ) : (
               <div className="flex flex-col items-center justify-center p-12 text-center text-slate-400 mt-10">
                  <FilePlus size={32} className="mb-2 text-slate-300" />
                  <p className="text-sm font-semibold">No files found</p>
               </div>
            )}
          </div>
        </div>

        {/* Editor Area - Modern Glass Style */}
        <div className="flex flex-1 flex-col bg-transparent min-w-0 relative">
           {selectedDoc ? (
             <>
               {/* Editor Toolbar - Modern Glass */}
               <div className="flex items-center justify-between border-2 border-slate-300/50 px-6 py-3 bg-gradient-to-r from-slate-100/80 via-white/60 to-slate-100/80 backdrop-blur-sm shadow-sm rounded-xl">
                  <div className="flex items-center gap-1">
                     <button className="p-2 rounded-xl hover:bg-white/80 text-slate-600 hover:text-brand-blue transition-all" title="Bold"><Bold size={16}/></button>
                     <button className="p-2 rounded-xl hover:bg-white/80 text-slate-600 hover:text-brand-blue transition-all" title="Italic"><Italic size={16}/></button>
                     <button className="p-2 rounded-xl hover:bg-white/80 text-slate-600 hover:text-brand-blue transition-all" title="List"><List size={16}/></button>
                     <button className="p-2 rounded-xl hover:bg-white/80 text-slate-600 hover:text-brand-blue transition-all" title="Link"><LinkIcon size={16}/></button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400 font-mono hidden sm:inline bg-white/40 backdrop-blur-sm px-2 py-1 rounded-lg border border-white/40">{selectedDoc.id}</span>
                    <div className="h-4 w-px bg-white/30 mx-2"></div>
                    <button 
                      className="text-xs font-bold text-red-500 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                    <button 
                      onClick={() => onSave(selectedDoc.id, editorContent)}
                      className="flex items-center gap-2 rounded-xl bg-brand-blue px-4 py-2 text-xs font-bold text-white hover:bg-blue-600 shadow-md shadow-blue-500/20 transition-all"
                    >
                      <Save size={14} />
                      Save Changes
                    </button>
                  </div>
               </div>
               
               {/* Editor Content */}
               <div className="flex-1 relative bg-slate-50/30 backdrop-blur-sm p-2">
                 {isImageType(selectedDoc.fileType) ? (
                   <div className="absolute inset-0 w-full h-full overflow-auto p-8 space-y-6">
                     {selectedDoc.imageUrl ? (
                       <div className="w-full rounded-2xl border border-slate-200/60 overflow-hidden bg-white/40 backdrop-blur-sm shadow-lg">
                         <img src={selectedDoc.imageUrl} alt={selectedDoc.caption || selectedDoc.filename} className="w-full max-h-[600px] object-contain" />
                       </div>
                     ) : (
                       <div className="w-full h-96 rounded-2xl border-2 border-dashed border-slate-300/50 bg-white/30 backdrop-blur-sm flex items-center justify-center text-slate-400">
                         <div className="text-center">
                           <FileImage size={40} className="mx-auto mb-2 text-slate-300" />
                           <p className="text-sm font-semibold">No preview available</p>
                         </div>
                       </div>
                     )}
                     <div className="space-y-2">
                       <div className="text-lg font-bold text-brand-navy">{selectedDoc.filename}</div>
                       {selectedDoc.caption && <div className="text-sm font-medium text-slate-700">{selectedDoc.caption}</div>}
                       {selectedDoc.description && <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">{selectedDoc.description}</p>}
                     </div>
                   </div>
                 ) : (
                 <textarea
                   className="absolute top-2 left-2 right-2 bottom-2 w-[calc(100%-1rem)] h-[calc(100%-1rem)] resize-none p-8 font-mono text-sm leading-relaxed text-slate-800 bg-blue-50/30 backdrop-blur-sm focus:outline-none border-2 border-slate-300/50 focus:border-brand-blue focus:bg-blue-50/50 transition-all rounded-lg"
                   value={editorContent}
                   onChange={(e) => setEditorContent(e.target.value)}
                   spellCheck={false}
                 />
                 )}
               </div>
             </>
           ) : (
             <div className="flex flex-1 flex-col items-center justify-center text-slate-400 bg-transparent">
               <FileText size={48} className="text-slate-300 mb-4" />
               <h3 className="text-lg font-bold text-slate-700 mb-1">
                 No Document Selected
               </h3>
               <p className="text-sm text-slate-500">
                 Select a file from the sidebar to edit.
               </p>
             </div>
           )}

           {/* New File Modal - Modern Glass Style */}
           {showNewFileModal && (
             <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
               <div className="w-full max-w-lg rounded-2xl bg-white/90 backdrop-blur-xl shadow-2xl border border-white/60 ring-1 ring-white/50 overflow-hidden">
                 <div className="bg-white/60 backdrop-blur-sm border-b border-white/30 px-6 py-4 flex justify-between items-center">
                   <h3 className="text-lg font-heading font-bold text-brand-navy flex items-center gap-2">
                     <FilePlus size={20} className="text-brand-blue" />
                     New {selectedCategory === 'image' ? 'Image Asset' : 'Document'}
                   </h3>
                   <button onClick={() => setShowNewFileModal(false)} className="p-1.5 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all">
                     <X size={20} />
                   </button>
                 </div>
                 <form className="p-6 space-y-5 bg-white/40" onSubmit={handleCreateFile}>
                   <div className="space-y-2">
                     <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">File Name</label>
                     <div className="flex gap-2">
                       <input
                         value={newFileName}
                         onChange={(e) => setNewFileName(e.target.value)}
                         className="flex-1 rounded-xl border border-white/60 bg-white/60 backdrop-blur-sm px-4 py-2.5 text-sm focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all text-brand-navy"
                         placeholder={selectedCategory === 'image' ? 'image.png' : 'notes.md'}
                         required
                       />
                       <input
                         ref={docFileInputRef}
                         type="file"
                         className="hidden"
                         onChange={(e) => {
                           const file = e.target.files?.[0];
                           if (file) {
                             setNewFileName(file.name);
                           }
                         }}
                       />
                       <button
                         type="button"
                         onClick={() => docFileInputRef.current?.click()}
                         className="px-4 py-2.5 bg-white/80 backdrop-blur-sm hover:bg-white border border-white/60 rounded-xl text-xs font-bold text-slate-700 transition-all"
                       >
                         Upload
                       </button>
                     </div>
                   </div>
                   {selectedCategory === 'image' && (
                     <>
                       <div className="space-y-2">
                         <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Source Image</label>
                         <div className="flex items-center gap-3">
                           <input
                             ref={fileInputRef}
                             type="file"
                             accept="image/*"
                             className="hidden"
                             onChange={(e) => {
                               const file = e.target.files?.[0];
                               if (file) {
                                 const url = URL.createObjectURL(file);
                                 setNewImageUrl(url);
                                 setNewFileName(file.name);
                                 if (!newImageCaption) setNewImageCaption(file.name);
                               }
                             }}
                           />
                           <button
                             type="button"
                             onClick={() => fileInputRef.current?.click()}
                             className="rounded-xl bg-white/80 backdrop-blur-sm px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-white border border-white/60 transition-all"
                           >
                             Choose File
                           </button>
                           <span className="text-sm text-slate-500 truncate max-w-[200px]">
                             {newFileName || 'No file chosen'}
                           </span>
                         </div>
                         {newImageUrl && (
                           <div className="mt-2 rounded-xl border border-white/60 overflow-hidden h-32 w-full bg-white/40 backdrop-blur-sm">
                             <img src={newImageUrl} alt="Preview" className="w-full h-full object-contain" />
                           </div>
                         )}
                       </div>
                       <div className="space-y-2">
                         <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Caption</label>
                         <input
                           value={newImageCaption}
                           onChange={(e) => setNewImageCaption(e.target.value)}
                           className="w-full rounded-xl border border-white/60 bg-white/60 backdrop-blur-sm px-4 py-2.5 text-sm focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all text-brand-navy"
                           placeholder="Short caption for the image"
                         />
                       </div>
                     </>
                   )}
                   <div className="space-y-2">
                     <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                       {selectedCategory === 'image' ? 'Description' : 'Content Summary'}
                     </label>
                     <textarea
                       value={newFileDesc}
                       onChange={(e) => setNewFileDesc(e.target.value)}
                       className="w-full rounded-xl border border-white/60 bg-white/60 backdrop-blur-sm px-4 py-2.5 text-sm focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all text-brand-navy resize-none"
                       rows={selectedCategory === 'image' ? 3 : 5}
                       placeholder={selectedCategory === 'image' ? 'Detailed description of the image content...' : 'Brief summary of the document...'}
                     />
                   </div>
                   <div className="flex justify-end gap-3 pt-2">
                     <button
                       type="button"
                       onClick={() => setShowNewFileModal(false)}
                       className="rounded-xl px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-white/80 hover:text-slate-700 transition-all"
                     >
                       Cancel
                     </button>
                     <button
                       type="submit"
                       className="rounded-xl bg-brand-blue px-6 py-2.5 text-sm font-bold text-white hover:bg-blue-600 shadow-lg shadow-blue-500/30 transition-all"
                     >
                       Create File
                     </button>
                   </div>
                 </form>
               </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBase;
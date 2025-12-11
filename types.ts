export type ViewMode = 'chat' | 'kb' | 'training' | 'memories' | 'create-agent';

export interface Agent {
  id: string;
  name: string;
  description: string;
  iconName: string;
  color: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface Document {
  id: string;
  filename: string;
  fileType: string;
  size: number;
  content: string;
  lastModified: string;
  imageUrl?: string;
  caption?: string;
  description?: string;
}

export interface KnowledgeBase {
  agentId: string;
  documents: Document[];
}
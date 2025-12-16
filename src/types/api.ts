import { Agent, Document, Message } from '../../types';

// API Response wrappers
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Agent API types
export interface AgentListResponse extends ApiResponse<Agent[]> {}
export interface AgentResponse extends ApiResponse<Agent> {}
export interface CreateAgentRequest {
  name: string;
  description: string;
  role: string;
  color: string;
}

// Message API types
export interface MessageListResponse extends ApiResponse<Message[]> {}
export interface MessageResponse extends ApiResponse<Message> {}
export interface SendMessageRequest {
  agentId: string;
  content: string;
  isTrainingMode?: boolean;
}

// Document API types
export interface DocumentListResponse extends ApiResponse<Document[]> {}
export interface DocumentResponse extends ApiResponse<Document> {}
export interface CreateDocumentRequest {
  agentId: string;
  filename: string;
  fileType: string;
  content: string;
  description?: string;
  imageUrl?: string;
  caption?: string;
}
export interface UpdateDocumentRequest {
  content: string;
  description?: string;
  imageUrl?: string;
  caption?: string;
}

// Knowledge Base API types
export interface KnowledgeBaseResponse extends ApiResponse<{
  agentId: string;
  documents: Document[];
}> {}

export interface UpdateKnowledgeRequest {
  agentId: string;
  content: string;
}

// Memory API types
export interface Memory {
  id: string;
  title: string;
  category: string;
  content: string;
  createdAt: string;
}

export interface MemoryListResponse extends ApiResponse<Memory[]> {}
export interface MemoryResponse extends ApiResponse<Memory> {}
export interface CreateMemoryRequest {
  title: string;
  category: string;
  content: string;
}
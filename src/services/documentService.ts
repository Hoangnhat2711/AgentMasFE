import { DocumentListResponse, DocumentResponse, CreateDocumentRequest, UpdateDocumentRequest } from '../types/api';
import { Document } from '../../types';
import { API_CONFIG } from '../config/api';

// Import mock data
import documentsData from '../data/documents.json';

// Mock API functions
const mockDocuments = documentsData as Record<string, Document[]>;

// Generate unique ID
const generateId = () => Date.now().toString() + Math.random().toString(36).substring(2, 9);

export const documentService = {
  // Get all documents for an agent
  async getDocuments(agentId: string): Promise<DocumentListResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const documents = mockDocuments[agentId] || [];
    
    return {
      success: true,
      data: documents,
    };
  },

  // Get a specific document
  async getDocument(agentId: string, documentId: string): Promise<DocumentResponse> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const documents = mockDocuments[agentId] || [];
    const document = documents.find(d => d.id === documentId);
    
    if (!document) {
      return {
        success: false,
        data: null as any,
        error: 'Document not found',
      };
    }
    
    return {
      success: true,
      data: document,
    };
  },

  // Create a new document
  async createDocument(request: CreateDocumentRequest): Promise<DocumentResponse> {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const newDocument: Document = {
      id: generateId(),
      filename: request.filename,
      fileType: request.fileType,
      size: request.content.length,
      content: request.content,
      lastModified: new Date().toISOString().split('T')[0],
      description: request.description,
      imageUrl: request.imageUrl,
      caption: request.caption,
    };
    
    // Initialize agent documents array if it doesn't exist
    if (!mockDocuments[request.agentId]) {
      mockDocuments[request.agentId] = [];
    }
    
    // Add the new document
    mockDocuments[request.agentId].push(newDocument);
    
    return {
      success: true,
      data: newDocument,
      message: 'Document created successfully',
    };
  },

  // Update a document
  async updateDocument(agentId: string, documentId: string, request: UpdateDocumentRequest): Promise<DocumentResponse> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const documents = mockDocuments[agentId] || [];
    const index = documents.findIndex(d => d.id === documentId);
    
    if (index === -1) {
      return {
        success: false,
        data: null as any,
        error: 'Document not found',
      };
    }
    
    // Update the document
    documents[index] = {
      ...documents[index],
      ...request,
      size: request.content.length,
      lastModified: new Date().toISOString().split('T')[0],
    };
    
    return {
      success: true,
      data: documents[index],
      message: 'Document updated successfully',
    };
  },

  // Delete a document
  async deleteDocument(agentId: string, documentId: string): Promise<{ success: boolean; message?: string; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const documents = mockDocuments[agentId] || [];
    const index = documents.findIndex(d => d.id === documentId);
    
    if (index === -1) {
      return {
        success: false,
        error: 'Document not found',
      };
    }
    
    // Remove the document
    documents.splice(index, 1);
    
    return {
      success: true,
      message: 'Document deleted successfully',
    };
  },
};
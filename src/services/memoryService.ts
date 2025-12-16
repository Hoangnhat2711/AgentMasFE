import { Memory, MemoryListResponse, MemoryResponse, CreateMemoryRequest } from '../types/api';
import { API_CONFIG } from '../config/api';

// In-memory storage for memories (in real app, this would be handled by backend)
const memoryStorage: Memory[] = [];

// Generate unique ID
const generateId = () => Date.now().toString();

export const memoryService = {
  // Get all memories
  async getMemories(): Promise<MemoryListResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      success: true,
      data: memoryStorage,
    };
  },

  // Get a specific memory
  async getMemory(id: string): Promise<MemoryResponse> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const memory = memoryStorage.find(m => m.id === id);
    
    if (!memory) {
      return {
        success: false,
        data: null as any,
        error: 'Memory not found',
      };
    }
    
    return {
      success: true,
      data: memory,
    };
  },

  // Create a new memory
  async createMemory(request: CreateMemoryRequest): Promise<MemoryResponse> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newMemory: Memory = {
      id: generateId(),
      ...request,
      createdAt: new Date().toLocaleDateString('vi-VN'),
    };
    
    // Add to storage
    memoryStorage.push(newMemory);
    
    return {
      success: true,
      data: newMemory,
      message: 'Memory created successfully',
    };
  },

  // Update a memory
  async updateMemory(id: string, request: Partial<CreateMemoryRequest>): Promise<MemoryResponse> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const index = memoryStorage.findIndex(m => m.id === id);
    
    if (index === -1) {
      return {
        success: false,
        data: null as any,
        error: 'Memory not found',
      };
    }
    
    // Update memory
    memoryStorage[index] = {
      ...memoryStorage[index],
      ...request,
    };
    
    return {
      success: true,
      data: memoryStorage[index],
      message: 'Memory updated successfully',
    };
  },

  // Delete a memory
  async deleteMemory(id: string): Promise<{ success: boolean; message?: string; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const index = memoryStorage.findIndex(m => m.id === id);
    
    if (index === -1) {
      return {
        success: false,
        error: 'Memory not found',
      };
    }
    
    // Remove memory
    memoryStorage.splice(index, 1);
    
    return {
      success: true,
      message: 'Memory deleted successfully',
    };
  },
};
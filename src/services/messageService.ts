import { MessageListResponse, MessageResponse, SendMessageRequest } from '../types/api';
import { Message } from '../../types';
import { API_CONFIG } from '../config/api';

// In-memory storage for messages (in real app, this would be handled by backend)
const messageStorage: Record<string, Message[]> = {};

// Generate unique ID
const generateId = () => Date.now().toString() + Math.random().toString(36).substring(2, 9);

export const messageService = {
  // Get messages for an agent
  async getMessages(agentId: string): Promise<MessageListResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const messages = messageStorage[agentId] || [];
    
    return {
      success: true,
      data: messages,
    };
  },

  // Send a message
  async sendMessage(request: SendMessageRequest): Promise<MessageResponse> {
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate AI thinking time
    
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: request.content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    // Add user message
    if (!messageStorage[request.agentId]) {
      messageStorage[request.agentId] = [];
    }
    messageStorage[request.agentId].push(userMessage);

    // Generate AI response
    const responseContent = request.isTrainingMode 
      ? `Thanks! I've updated the knowledge base for this agent with this new information.`
      : `This is a simulated response regarding "${request.content}". In a real app, this would be connected to the Gemini API.`;

    const aiMessage: Message = {
      id: generateId(),
      role: 'assistant',
      content: responseContent,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    // Add AI message
    messageStorage[request.agentId].push(aiMessage);

    return {
      success: true,
      data: aiMessage,
      message: 'Message sent successfully',
    };
  },

  // Clear messages for an agent
  async clearMessages(agentId: string): Promise<{ success: boolean; message?: string; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    if (messageStorage[agentId]) {
      messageStorage[agentId] = [];
    }
    
    return {
      success: true,
      message: 'Messages cleared successfully',
    };
  },

  // Delete a specific message
  async deleteMessage(agentId: string, messageId: string): Promise<{ success: boolean; message?: string; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    if (messageStorage[agentId]) {
      const index = messageStorage[agentId].findIndex(m => m.id === messageId);
      if (index !== -1) {
        messageStorage[agentId].splice(index, 1);
        return {
          success: true,
          message: 'Message deleted successfully',
        };
      }
    }
    
    return {
      success: false,
      error: 'Message not found',
    };
  },
};
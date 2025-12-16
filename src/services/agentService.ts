import { AgentListResponse, AgentResponse, CreateAgentRequest } from '../types/api';
import { Agent } from '../../types';
import { API_CONFIG } from '../config/api';

// Import mock data
import agentsData from '../data/agents.json';

// Mock API functions
const mockAgents = agentsData as Agent[];

export const agentService = {
  // Get all agents
  async getAgents(): Promise<AgentListResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      success: true,
      data: mockAgents,
    };
  },

  // Get agent by ID
  async getAgent(id: string): Promise<AgentResponse> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const agent = mockAgents.find(a => a.id === id);
    
    if (!agent) {
      return {
        success: false,
        data: null as any,
        error: 'Agent not found',
      };
    }
    
    return {
      success: true,
      data: agent,
    };
  },

  // Create new agent
  async createAgent(agentData: CreateAgentRequest): Promise<AgentResponse> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const newAgent: Agent = {
      id: `agent-${Date.now()}`,
      iconName: 'Bot', // Default icon
      ...agentData,
    };
    
    // In a real app, this would be sent to the server
    mockAgents.push(newAgent);
    
    return {
      success: true,
      data: newAgent,
      message: 'Agent created successfully',
    };
  },

  // Update agent
  async updateAgent(id: string, agentData: Partial<CreateAgentRequest>): Promise<AgentResponse> {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const index = mockAgents.findIndex(a => a.id === id);
    
    if (index === -1) {
      return {
        success: false,
        data: null as any,
        error: 'Agent not found',
      };
    }
    
    mockAgents[index] = { ...mockAgents[index], ...agentData };
    
    return {
      success: true,
      data: mockAgents[index],
      message: 'Agent updated successfully',
    };
  },

  // Delete agent
  async deleteAgent(id: string): Promise<{ success: boolean; message?: string; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const index = mockAgents.findIndex(a => a.id === id);
    
    if (index === -1) {
      return {
        success: false,
        error: 'Agent not found',
      };
    }
    
    mockAgents.splice(index, 1);
    
    return {
      success: true,
      message: 'Agent deleted successfully',
    };
  },
};
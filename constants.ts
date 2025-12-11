import { Agent, Document, Message } from './types';

export const MOCK_AGENTS: Agent[] = [
  {
    id: 'agent-1',
    name: 'HandWash',
    description: 'Computer vision model for detecting proper hand washing techniques.',
    iconName: 'Droplets',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: 'agent-2',
    name: 'UsePhone',
    description: 'Detects mobile phone usage duration to prevent distraction.',
    iconName: 'Smartphone',
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    id: 'agent-3',
    name: 'Sit5Minute',
    description: 'Health monitor ensuring breaks are taken every hour.',
    iconName: 'Armchair',
    color: 'bg-green-100 text-green-600',
  },
  {
    id: 'agent-4',
    name: 'AI Slides',
    description: 'Generates presentation decks from text prompts.',
    iconName: 'Presentation',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    id: 'agent-5',
    name: 'Full-Stack',
    description: 'Code assistant for React and Node.js projects.',
    iconName: 'Layers',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    id: 'agent-6',
    name: 'Magic Design',
    description: 'UI/UX generation assistant.',
    iconName: 'Wand2',
    color: 'bg-pink-100 text-pink-600',
  },
];

export const MOCK_DOCUMENTS: Record<string, Document[]> = {
  'agent-1': [
    {
      id: 'doc-1',
      filename: 'handwash-detection-guide.md',
      fileType: 'md',
      size: 512,
      content: '# Hand Wash Detection Guide\n\n## Overview\nThis model identifies 7 steps of hand washing.\n\n1. Wet Hands\n2. Apply Soap\n3. Rub Palms...',
      lastModified: '2023-10-25',
    },
    {
      id: 'doc-1b',
      filename: 'dataset-specs.json',
      fileType: 'json',
      size: 1024,
      content: '{\n  "resolution": "1920x1080",\n  "fps": 30,\n  "labels": ["soap", "water", "hands"]\n}',
      lastModified: '2023-10-26',
    }
  ],
  'agent-2': [
    {
      id: 'doc-2',
      filename: 'phone-usage-policy.txt',
      fileType: 'txt',
      size: 456,
      content: 'Policy: Employees should not use phones for more than 5 minutes per hour during focus time.',
      lastModified: '2023-11-01',
    }
  ],
};

export const INITIAL_WELCOME_MESSAGE: Message = {
  id: 'msg-init',
  role: 'assistant',
  content: 'Hello! I am Agent Mas. Select a project (Agent) to begin chatting, or manage its knowledge base.',
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
};
import { create } from 'zustand';
import type { DecisionNode } from '../core/ArchitectEngine';
import { generateNextNodes } from '../core/ArchitectEngine';

interface ProjectState {
  prompt: string;
  nodes: DecisionNode[];
  isGenerating: boolean;
  setPrompt: (prompt: string) => void;
  startPlanning: () => Promise<void>;
  selectOption: (nodeId: string, optionId: string) => Promise<void>;
  reset: () => void;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  prompt: '',
  nodes: [],
  isGenerating: false,

  setPrompt: (prompt) => set({ prompt }),

  startPlanning: async () => {
    const { prompt } = get();
    if (!prompt) return;

    set({ isGenerating: true, nodes: [] });
    
    // Initial root expansion
    try {
      const initialNodes = await generateNextNodes('root', '', { prompt });
      set({ nodes: initialNodes, isGenerating: false });
    } catch (e) {
      console.error(e);
      set({ isGenerating: false });
    }
  },

  selectOption: async (nodeId, optionId) => {
    set({ isGenerating: true });
    const { nodes, prompt } = get();

    // 1. Mark selection
    const updatedNodes = nodes.map(node => 
      node.id === nodeId ? { ...node, selectedOptionId: optionId, isExpanded: false } : node
    );
    
    // 2. Generate next steps based on this choice
    const history = updatedNodes
      .filter(n => n.selectedOptionId) // Only decisions made
      .map(n => ({
        question: n.title,
        selectedOption: n.options.find(o => o.id === n.selectedOptionId)?.title || "Unknown"
      }));

    const nextNodes = await generateNextNodes(nodeId, optionId, { prompt, history });
    
    // 3. Append new nodes
    set({ nodes: [...updatedNodes, ...nextNodes], isGenerating: false });
  },

  reset: () => set({ prompt: '', nodes: [], isGenerating: false })
}));

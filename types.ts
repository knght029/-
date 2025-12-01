export interface Item {
  id: string;
  name: string;
  type: 'equipment' | 'chemical';
  description: string;
  icon?: string; // Emoji or SVG path identifier
}

export interface Step {
  stepNumber: number;
  instruction: string;
  explanation: string;
  visualCue: string; // e.g., "bubble", "color-change-red", "smoke"
  requiredItemIds: string[]; // IDs of items needed for this step
}

export interface ExperimentResult {
  mainEquation: string;
  description: string;
  relatedEquations: string[];
}

export interface ExperimentData {
  id: string;
  title: string;
  items: Item[]; // Correct items
  distractorItems: Item[]; // Wrong/Unused items for difficulty
  steps: Step[];
  result: ExperimentResult;
}

export enum AppView {
  LIST = 'LIST',
  LOADING = 'LOADING',
  SETUP = 'SETUP',
  GUIDE = 'GUIDE',
  RESULT = 'RESULT',
}

// Pre-defined list for the selection menu
export interface ExperimentOption {
  id: string;
  title: string;
  difficulty: '简单' | '中等' | '困难';
  color: string;
}
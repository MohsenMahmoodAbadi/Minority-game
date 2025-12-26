
export type GamePhase = 'onboarding' | 'intro' | 'playing' | 'loading' | 'results' | 'error';

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
  tailwindClass: string;
}

export interface SimulationResult {
  distribution: {
    name: string;
    count: number;
    percentage: number;
    hex: string;
  }[];
  leastChosen: string; // The name of the color
  userResult: 'won' | 'lost'; // Won if user choice == leastChosen
  commentary: string;
  totalParticipants: number;
}

export interface GameHistory {
  id: string;
  timestamp: number;
  userName: string;
  userChoiceId: string;
  userChoiceName: string;
  leastChosen: string;
  result: 'won' | 'lost';
}

export const COLORS: ColorOption[] = [
  { id: 'red', name: 'قرمز', hex: '#ef4444', tailwindClass: 'bg-red-500' },
  { id: 'blue', name: 'آبی', hex: '#3b82f6', tailwindClass: 'bg-blue-500' },
  { id: 'green', name: 'سبز', hex: '#22c55e', tailwindClass: 'bg-green-500' },
  { id: 'yellow', name: 'زرد', hex: '#eab308', tailwindClass: 'bg-yellow-500' },
];
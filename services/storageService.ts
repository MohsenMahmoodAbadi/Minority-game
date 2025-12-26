
import { GameHistory } from '../types';

const STORAGE_KEY = 'minority_game_history';

export const getHistory = (): GameHistory[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Failed to parse history from local storage", e);
    return [];
  }
};

export const saveGame = (game: GameHistory): GameHistory[] => {
  try {
    const history = getHistory();
    // Add new game to the beginning of the array
    const updated = [game, ...history];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error("Failed to save game to local storage", e);
    return [];
  }
};

export const clearHistory = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

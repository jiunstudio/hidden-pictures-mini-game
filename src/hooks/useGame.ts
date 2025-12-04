import { useContext } from 'react';
import { GameContext } from '../contexts/gameContextValue';
import type { GameContextValue } from '../types/game.types';

export function useGame(): GameContextValue {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}

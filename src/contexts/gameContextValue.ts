import { createContext } from 'react';
import type { GameContextValue } from '../types/game.types';

// Context 생성 (별도 파일로 분리 - react-refresh 규칙 준수)
export const GameContext = createContext<GameContextValue | null>(null);

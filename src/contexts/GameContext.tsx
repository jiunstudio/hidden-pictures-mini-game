import {
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import type {
  GameState,
  GameConfig,
  GameContextValue,
  PlayerInfo,
  CharacterPosition,
} from '../types/game.types';
import { GAME_CONFIG, generateRandomPositions } from '../config/gameConfig';
import { useGameTimer } from '../hooks/useGameTimer';
import { saveParticipant } from '../utils/storage';
import { GameContext } from './gameContextValue';

// 초기 게임 상태 생성
function createInitialState(config: GameConfig): GameState {
  return {
    phase: 'idle',
    timeRemaining: config.totalTime,
    characters: config.characters.map((c) => ({ ...c, found: false })),
    foundCount: 0,
    totalCount: config.characterCount,
  };
}

// Provider Props
interface GameProviderProps {
  children: ReactNode;
  config?: GameConfig;
}

// Provider 컴포넌트
export function GameProvider({
  children,
  config = GAME_CONFIG,
}: GameProviderProps) {
  const [state, setState] = useState<GameState>(() =>
    createInitialState(config)
  );

  // 시간 만료 처리
  const handleTimeExpire = useCallback(() => {
    setState((prev) => ({
      ...prev,
      phase: 'failure',
      timeRemaining: 0,
    }));
  }, []);

  // 타이머 훅
  const timer = useGameTimer({
    duration: config.totalTime,
    onExpire: handleTimeExpire,
    onTick: (remaining) => {
      setState((prev) => ({
        ...prev,
        timeRemaining: remaining,
      }));
    },
  });

  // 게임 시작
  const startGame = useCallback(() => {
    // 매 게임마다 새로운 랜덤 위치 생성
    const randomCharacters = generateRandomPositions(config.characterCount);

    setState((prev) => ({
      ...prev,
      phase: 'playing',
      timeRemaining: config.totalTime,
      characters: randomCharacters,
      foundCount: 0,
    }));
    timer.reset();
    timer.start();
  }, [config, timer]);

  // 게임 리셋
  const resetGame = useCallback(() => {
    timer.reset();
    setState(createInitialState(config));
  }, [config, timer]);

  // 캐릭터 찾기
  const findCharacter = useCallback(
    (id: string) => {
      setState((prev) => {
        // 이미 찾은 캐릭터면 무시
        const character = prev.characters.find((c) => c.id === id);
        if (!character || character.found) return prev;

        // 캐릭터 찾음 표시
        const updatedCharacters: CharacterPosition[] = prev.characters.map(
          (c) => (c.id === id ? { ...c, found: true } : c)
        );
        const newFoundCount = prev.foundCount + 1;

        // 모두 찾았는지 확인
        const allFound = newFoundCount >= prev.totalCount;

        if (allFound) {
          timer.stop();
        }

        return {
          ...prev,
          characters: updatedCharacters,
          foundCount: newFoundCount,
          phase: allFound ? 'success' : prev.phase,
        };
      });
    },
    [timer]
  );

  // 개인정보 입력 화면으로 이동
  const goToCollecting = useCallback(() => {
    setState((prev) => ({
      ...prev,
      phase: 'collecting',
    }));
  }, []);

  // 참여자 정보 제출
  const submitPlayerInfo = useCallback(
    (info: Omit<PlayerInfo, 'completedAt' | 'timeRemaining'>) => {
      const playerInfo: PlayerInfo = {
        ...info,
        completedAt: new Date().toISOString(),
        timeRemaining: state.timeRemaining,
      };

      // LocalStorage에 저장
      saveParticipant(playerInfo);

      // 완료 페이지로 이동
      setState((prev) => ({
        ...prev,
        phase: 'complete',
      }));
    },
    [state.timeRemaining]
  );

  const value: GameContextValue = {
    state,
    config,
    startGame,
    resetGame,
    findCharacter,
    goToCollecting,
    submitPlayerInfo,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

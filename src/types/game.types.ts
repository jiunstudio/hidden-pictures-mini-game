// 캐릭터 위치 정보 (퍼센트 기반 - 반응형)
export interface CharacterPosition {
  id: string;
  x: number;      // 0-100% (왼쪽 기준)
  y: number;      // 0-100% (상단 기준)
  width: number;  // hitbox 너비 (%)
  height: number; // hitbox 높이 (%)
  found: boolean;
}

// 게임 단계
export type GamePhase =
  | 'idle'       // 대기 상태 (시작 전)
  | 'playing'    // 게임 진행 중
  | 'success'    // 모두 찾음 (성공)
  | 'failure'    // 시간 초과 (실패)
  | 'collecting' // 개인정보 입력 중
  | 'complete';  // 참여 완료

// 게임 상태
export interface GameState {
  phase: GamePhase;
  timeRemaining: number;  // 남은 시간 (ms)
  characters: CharacterPosition[];
  foundCount: number;
  totalCount: number;
}

// 게임 설정
export interface GameConfig {
  totalTime: number;              // 제한 시간 (ms)
  characterCount: number;         // 찾아야 할 캐릭터 수
  characters: CharacterPosition[]; // 캐릭터 위치 목록
}

// 참여자 정보
export interface PlayerInfo {
  name: string;
  phone: string;
  completedAt: string;    // ISO timestamp
  timeRemaining: number;  // 완료 시 남은 시간 (ms)
}

// 게임 Context 값
export interface GameContextValue {
  state: GameState;
  config: GameConfig;

  // 액션
  startGame: () => void;
  resetGame: () => void;
  findCharacter: (id: string) => void;
  goToCollecting: () => void;
  submitPlayerInfo: (info: Omit<PlayerInfo, 'completedAt' | 'timeRemaining'>) => void;
}

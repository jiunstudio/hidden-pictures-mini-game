import type { GameConfig, CharacterPosition } from '../types/game.types';

// 캐릭터 크기 설정
const CHARACTER_WIDTH = 10;  // 너비 10%
const CHARACTER_HEIGHT = 12; // 높이 12%

// 랜덤 위치 생성 범위
const POSITION_BOUNDS = {
  minX: 5,
  maxX: 85,  // 100 - width - margin
  minY: 10,
  maxY: 78,  // 100 - height - margin
};

// 캐릭터 간 최소 거리 (%)
const MIN_DISTANCE = 20;

// 두 위치 사이의 거리 계산
function getDistance(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

// 위치가 기존 위치들과 충분히 떨어져 있는지 확인
function isValidPosition(
  x: number,
  y: number,
  existingPositions: { x: number; y: number }[]
): boolean {
  return existingPositions.every(
    (pos) => getDistance(x, y, pos.x, pos.y) >= MIN_DISTANCE
  );
}

// 랜덤 위치 생성 함수
export function generateRandomPositions(count: number): CharacterPosition[] {
  const positions: CharacterPosition[] = [];
  const usedPositions: { x: number; y: number }[] = [];

  for (let i = 0; i < count; i++) {
    let x: number;
    let y: number;
    let attempts = 0;
    const maxAttempts = 100;

    // 겹치지 않는 위치를 찾을 때까지 시도
    do {
      x = Math.random() * (POSITION_BOUNDS.maxX - POSITION_BOUNDS.minX) + POSITION_BOUNDS.minX;
      y = Math.random() * (POSITION_BOUNDS.maxY - POSITION_BOUNDS.minY) + POSITION_BOUNDS.minY;
      attempts++;
    } while (!isValidPosition(x, y, usedPositions) && attempts < maxAttempts);

    usedPositions.push({ x, y });

    positions.push({
      id: `hamgu-${i + 1}`,
      x: Math.round(x),
      y: Math.round(y),
      width: CHARACTER_WIDTH,
      height: CHARACTER_HEIGHT,
      found: false,
    });
  }

  return positions;
}

// 게임 설정 - 이 파일에서 쉽게 조정 가능
export const GAME_CONFIG: GameConfig = {
  totalTime: 30000, // 30초
  characterCount: 3,
  characters: generateRandomPositions(3), // 초기 위치 (게임 시작 시 재생성됨)
};

// 플레이스홀더 이미지 (클라이언트 에셋 도착 시 교체)
export const GAME_ASSETS = {
  backgroundImage: '/placeholder-background.svg',
  characterImage: '/placeholder-hamgu.svg',
};

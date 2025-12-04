import type { PlayerInfo } from '../types/game.types';

const STORAGE_KEY = 'hidden-picture-participants';

// 참여자 저장
export function saveParticipant(info: PlayerInfo): void {
  const existing = getParticipants();
  existing.push(info);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
}

// 모든 참여자 조회
export function getParticipants(): PlayerInfo[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

// 참여자 목록 초기화
export function clearParticipants(): void {
  localStorage.removeItem(STORAGE_KEY);
}

// 참여자 수 조회
export function getParticipantCount(): number {
  return getParticipants().length;
}

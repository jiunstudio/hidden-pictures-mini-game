import type { CharacterPosition } from '../../types/game.types';
import { HiddenCharacter } from './HiddenCharacter';
import { GAME_ASSETS } from '../../config/gameConfig';

interface GameBoardProps {
  characters: CharacterPosition[];
  onCharacterClick: (id: string) => void;
  showDebug?: boolean;
}

export function GameBoard({
  characters,
  onCharacterClick,
  showDebug = false,
}: GameBoardProps) {
  return (
    <div className="relative w-full aspect-4/3 max-h-[70vh] mx-auto overflow-hidden rounded-xl shadow-lg bg-gray-100">
      {/* 배경 이미지 */}
      <img
        src={GAME_ASSETS.backgroundImage}
        alt="숨은 그림 찾기 배경"
        className="absolute inset-0 w-full h-full object-cover select-none"
        draggable={false}
      />

      {/* 히든 캐릭터들 */}
      {characters.map((character) => (
        <HiddenCharacter
          key={character.id}
          character={character}
          onClick={onCharacterClick}
          showDebug={showDebug}
        />
      ))}

      {/* 디버그 모드 표시 */}
      {showDebug && (
        <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
          디버그 모드 (히트박스 표시)
        </div>
      )}
    </div>
  );
}

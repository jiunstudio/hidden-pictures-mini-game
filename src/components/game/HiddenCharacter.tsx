import type { CharacterPosition } from '../../types/game.types';
import { SuccessMark } from './SuccessMark';

interface HiddenCharacterProps {
  character: CharacterPosition;
  onClick: (id: string) => void;
  showDebug?: boolean; // 개발 시 히트박스 표시
}

export function HiddenCharacter({
  character,
  onClick,
  showDebug = false,
}: HiddenCharacterProps) {
  const { id, x, y, width, height, found } = character;

  const handleClick = () => {
    if (!found) {
      onClick(id);
    }
  };

  return (
    <>
      {/* 햄구 이미지 + 클릭 영역 */}
      <button
        type="button"
        className={`absolute cursor-pointer transition-all duration-200 ${
          found ? 'pointer-events-none opacity-0 scale-0' : 'hover:scale-110'
        } ${showDebug ? 'ring-2 ring-red-500' : ''}`}
        style={{
          left: `${x}%`,
          top: `${y}%`,
          width: `${width}%`,
          height: `${height}%`,
        }}
        onClick={handleClick}
        aria-label={`숨겨진 햄구 ${id}`}
        disabled={found}
      >
        {/* 햄구 이미지 */}
        <img
          src="/hamgu.svg"
          alt="햄구"
          className="w-full h-full object-contain drop-shadow-md"
          draggable={false}
        />
      </button>

      {/* 찾은 경우 성공 마크 표시 */}
      {found && (
        <SuccessMark x={x} y={y} width={width} height={height} />
      )}
    </>
  );
}

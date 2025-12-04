interface SuccessMarkProps {
  x: number;      // 위치 x (%)
  y: number;      // 위치 y (%)
  width: number;  // 너비 (%)
  height: number; // 높이 (%)
}

export function SuccessMark({ x, y, width, height }: SuccessMarkProps) {
  return (
    <div
      className="absolute pointer-events-none animate-success-pop"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${width}%`,
        height: `${height}%`,
      }}
    >
      {/* 원형 테두리 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full h-full border-4 border-green-500 rounded-full bg-green-500/20" />
      </div>

      {/* 체크 마크 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          className="w-1/2 h-1/2 text-green-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={4}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
    </div>
  );
}

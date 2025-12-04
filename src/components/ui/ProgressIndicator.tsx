interface ProgressIndicatorProps {
  found: number;
  total: number;
  className?: string;
}

export function ProgressIndicator({
  found,
  total,
  className = '',
}: ProgressIndicatorProps) {
  const isComplete = found >= total;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* 아이콘 */}
      <span className="text-2xl" role="img" aria-label="햄구">
        🐹
      </span>

      {/* 진행 상태 */}
      <div className="flex items-center gap-1">
        <span
          className={`text-xl font-bold ${isComplete ? 'text-green-500' : 'text-orange-500'}`}
        >
          {found}
        </span>
        <span className="text-gray-400">/</span>
        <span className="text-xl font-bold text-gray-800">{total}</span>
      </div>

      {/* 상태 텍스트 */}
      <span className="text-sm text-gray-500">
        {isComplete ? '완료!' : '찾는 중...'}
      </span>
    </div>
  );
}

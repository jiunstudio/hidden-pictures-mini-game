interface TimerBarProps {
  remaining: number;  // 남은 시간 (ms)
  total: number;      // 총 시간 (ms)
  className?: string;
}

export function TimerBar({ remaining, total, className = '' }: TimerBarProps) {
  const percentage = Math.max(0, Math.min(100, (remaining / total) * 100));
  const seconds = Math.ceil(remaining / 1000);

  // 시간에 따른 색상 변화
  const getBarColor = () => {
    if (percentage > 50) return 'bg-green-500';
    if (percentage > 25) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // 위험 상태에서 펄스 애니메이션
  const pulseClass = percentage <= 25 ? 'animate-pulse' : '';

  return (
    <div className={`w-full ${className}`}>
      {/* 시간 표시 */}
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-gray-600">남은 시간</span>
        <span
          className={`text-lg font-bold ${percentage <= 25 ? 'text-red-500' : 'text-gray-800'}`}
        >
          {seconds}초
        </span>
      </div>

      {/* 타이머 바 */}
      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-100 ${getBarColor()} ${pulseClass}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

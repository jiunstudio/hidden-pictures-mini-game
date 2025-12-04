import { useState, useRef, useEffect } from 'react';

interface UseGameTimerOptions {
  duration: number;      // 총 시간 (ms)
  onExpire: () => void;  // 시간 만료 시 콜백
  onTick?: (remaining: number) => void; // 매 틱마다 콜백 (선택)
}

interface UseGameTimerReturn {
  remaining: number;     // 남은 시간 (ms)
  isRunning: boolean;    // 타이머 실행 중 여부
  start: () => void;     // 타이머 시작
  stop: () => void;      // 타이머 중지
  reset: () => void;     // 타이머 리셋
}

export function useGameTimer({
  duration,
  onExpire,
  onTick,
}: UseGameTimerOptions): UseGameTimerReturn {
  const [remaining, setRemaining] = useState(duration);
  const [isRunning, setIsRunning] = useState(false);

  const startTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const onExpireRef = useRef(onExpire);
  const onTickRef = useRef(onTick);

  // 콜백 참조 업데이트
  useEffect(() => {
    onExpireRef.current = onExpire;
    onTickRef.current = onTick;
  }, [onExpire, onTick]);

  // 타이머 루프
  useEffect(() => {
    if (!isRunning) return;

    const tick = () => {
      if (!startTimeRef.current) return;

      const elapsed = Date.now() - startTimeRef.current;
      const newRemaining = Math.max(0, duration - elapsed);

      setRemaining(newRemaining);
      onTickRef.current?.(newRemaining);

      if (newRemaining <= 0) {
        setIsRunning(false);
        startTimeRef.current = null;
        onExpireRef.current();
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isRunning, duration]);

  const start = () => {
    if (isRunning) return;
    startTimeRef.current = Date.now();
    setIsRunning(true);
  };

  const stop = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsRunning(false);
    startTimeRef.current = null;
  };

  const reset = () => {
    stop();
    setRemaining(duration);
  };

  return {
    remaining,
    isRunning,
    start,
    stop,
    reset,
  };
}

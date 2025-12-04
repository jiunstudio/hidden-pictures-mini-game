import { useGame } from '../../hooks/useGame';
import { GameBoard } from './GameBoard';
import { TimerBar } from '../ui/TimerBar';
import { ProgressIndicator } from '../ui/ProgressIndicator';
import { StartScreen } from '../modals/StartScreen';
import { SuccessModal } from '../modals/SuccessModal';
import { FailureModal } from '../modals/FailureModal';
import { PersonalInfoModal } from '../modals/PersonalInfoModal';
import { CompletePage } from '../modals/CompletePage';

interface HiddenPictureGameProps {
  showDebug?: boolean;
}

export function HiddenPictureGame({ showDebug = false }: HiddenPictureGameProps) {
  const { state, config, findCharacter, startGame, resetGame, goToCollecting, submitPlayerInfo } =
    useGame();

  const { phase, timeRemaining, characters, foundCount, totalCount } = state;

  // 완료 페이지 표시
  if (phase === 'complete') {
    return <CompletePage onPlayAgain={resetGame} />;
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-orange-50 to-orange-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* 헤더 - 게임 진행 중에만 표시 */}
        {phase === 'playing' && (
          <div className="mb-4 space-y-3">
            {/* 타이머 바 */}
            <TimerBar
              remaining={timeRemaining}
              total={config.totalTime}
            />

            {/* 진행 상태 */}
            <div className="flex justify-center">
              <ProgressIndicator found={foundCount} total={totalCount} />
            </div>
          </div>
        )}

        {/* 게임 타이틀 - 게임 전에만 표시 */}
        {phase === 'idle' && (
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-orange-600 mb-2">
              🐹 햄구를 찾아라!
            </h1>
            <p className="text-gray-600">
              숨어있는 햄구 {totalCount}마리를 {config.totalTime / 1000}초 안에 찾아보세요
            </p>
          </div>
        )}

        {/* 게임 보드 */}
        <GameBoard
          characters={characters}
          onCharacterClick={findCharacter}
          showDebug={showDebug}
        />

        {/* 모달들 */}
        <StartScreen
          isOpen={phase === 'idle'}
          onStart={startGame}
          totalCount={totalCount}
          timeLimit={config.totalTime / 1000}
        />

        <SuccessModal
          isOpen={phase === 'success'}
          timeRemaining={timeRemaining}
          onContinue={goToCollecting}
        />

        <FailureModal
          isOpen={phase === 'failure'}
          onRetry={resetGame}
        />

        <PersonalInfoModal
          isOpen={phase === 'collecting'}
          onSubmit={submitPlayerInfo}
          onCancel={resetGame}
        />
      </div>
    </div>
  );
}

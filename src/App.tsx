import { GameProvider } from './contexts/GameContext';
import { HiddenPictureGame } from './components/game/HiddenPictureGame';

function App() {
  // 개발 모드에서 디버그 표시 (히트박스 확인용)
  const showDebug = import.meta.env.DEV && false; // true로 변경하면 히트박스 표시

  return (
    <GameProvider>
      <HiddenPictureGame showDebug={showDebug} />
    </GameProvider>
  );
}

export default App;

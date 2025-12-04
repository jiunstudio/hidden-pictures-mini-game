import { Modal, ModalHeader, ModalBody, ModalFooter } from '../ui/Modal';
import { Button } from '../ui/Button';

interface StartScreenProps {
  isOpen: boolean;
  onStart: () => void;
  totalCount: number;
  timeLimit: number;
}

export function StartScreen({
  isOpen,
  onStart,
  totalCount,
  timeLimit,
}: StartScreenProps) {
  return (
    <Modal isOpen={isOpen} showOverlay={true}>
      <ModalHeader>
        <div className="text-6xl mb-4">🐹</div>
        <h2 className="text-2xl font-bold text-gray-800">햄구를 찾아라!</h2>
      </ModalHeader>

      <ModalBody>
        <div className="space-y-4 text-center">
          <p className="text-gray-600">
            숨어있는 <span className="font-bold text-orange-500">햄구 {totalCount}마리</span>를
            <br />
            <span className="font-bold text-orange-500">{timeLimit}초</span> 안에 모두 찾아보세요!
          </p>

          <div className="bg-orange-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-700 mb-2">게임 방법</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• 그림 속에 숨어있는 햄구를 터치/클릭하세요</li>
              <li>• 찾으면 ✓ 표시가 나타납니다</li>
              <li>• 모두 찾으면 이벤트에 참여할 수 있어요!</li>
            </ul>
          </div>
        </div>
      </ModalBody>

      <ModalFooter>
        <Button onClick={onStart} size="lg" fullWidth>
          게임 시작하기
        </Button>
      </ModalFooter>
    </Modal>
  );
}

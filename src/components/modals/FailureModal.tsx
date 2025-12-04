import { Modal, ModalHeader, ModalBody, ModalFooter } from '../ui/Modal';
import { Button } from '../ui/Button';

interface FailureModalProps {
  isOpen: boolean;
  onRetry: () => void;
}

export function FailureModal({ isOpen, onRetry }: FailureModalProps) {
  return (
    <Modal isOpen={isOpen} showOverlay={true}>
      <ModalHeader>
        <div className="text-6xl mb-4">⏰</div>
        <h2 className="text-2xl font-bold text-red-500">시간 초과!</h2>
      </ModalHeader>

      <ModalBody>
        <div className="text-center space-y-4">
          <p className="text-gray-600">
            아쉽게도 시간이 다 되었어요.
            <br />
            다시 도전해보세요!
          </p>

          <div className="bg-red-50 rounded-lg p-4">
            <p className="text-sm text-gray-600">
              💡 팁: 구석구석 꼼꼼히 살펴보세요!
            </p>
          </div>
        </div>
      </ModalBody>

      <ModalFooter>
        <Button onClick={onRetry} size="lg" fullWidth>
          다시 도전하기
        </Button>
      </ModalFooter>
    </Modal>
  );
}

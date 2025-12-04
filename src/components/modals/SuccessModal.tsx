import { Modal, ModalHeader, ModalBody, ModalFooter } from '../ui/Modal';
import { Button } from '../ui/Button';

interface SuccessModalProps {
  isOpen: boolean;
  timeRemaining: number;
  onContinue: () => void;
}

export function SuccessModal({
  isOpen,
  timeRemaining,
  onContinue,
}: SuccessModalProps) {
  const secondsLeft = Math.ceil(timeRemaining / 1000);

  return (
    <Modal isOpen={isOpen} showOverlay={true}>
      <ModalHeader>
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-green-600">축하합니다!</h2>
      </ModalHeader>

      <ModalBody>
        <div className="text-center space-y-4">
          <p className="text-gray-600">
            모든 햄구를 찾았습니다!
          </p>

          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">남은 시간</p>
            <p className="text-3xl font-bold text-green-600">{secondsLeft}초</p>
          </div>

          <p className="text-sm text-gray-500">
            이벤트에 참여하려면 아래 버튼을 눌러주세요
          </p>
        </div>
      </ModalBody>

      <ModalFooter>
        <Button onClick={onContinue} size="lg" fullWidth>
          이벤트 참여하기
        </Button>
      </ModalFooter>
    </Modal>
  );
}

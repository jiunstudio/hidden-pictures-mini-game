import { useState, type FormEvent } from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter } from '../ui/Modal';
import { Button } from '../ui/Button';

interface PersonalInfoModalProps {
  isOpen: boolean;
  onSubmit: (info: { name: string; phone: string }) => void;
  onCancel: () => void;
}

export function PersonalInfoModal({
  isOpen,
  onSubmit,
  onCancel,
}: PersonalInfoModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  // 전화번호 포맷팅 (010-1234-5678)
  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 7) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(formatPhone(e.target.value));
  };

  const validate = () => {
    const newErrors: { name?: string; phone?: string } = {};

    if (!name.trim()) {
      newErrors.name = '이름을 입력해주세요';
    } else if (name.trim().length < 2) {
      newErrors.name = '이름은 2글자 이상 입력해주세요';
    }

    const phoneNumbers = phone.replace(/\D/g, '');
    if (!phoneNumbers) {
      newErrors.phone = '연락처를 입력해주세요';
    } else if (phoneNumbers.length < 10 || phoneNumbers.length > 11) {
      newErrors.phone = '올바른 연락처를 입력해주세요';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (validate()) {
      onSubmit({ name: name.trim(), phone });
      // 폼 리셋
      setName('');
      setPhone('');
      setErrors({});
    }
  };

  const handleCancel = () => {
    setName('');
    setPhone('');
    setErrors({});
    onCancel();
  };

  return (
    <Modal isOpen={isOpen} showOverlay={true}>
      <ModalHeader>
        <div className="text-4xl mb-2">📝</div>
        <h2 className="text-xl font-bold text-gray-800">이벤트 참여 정보</h2>
        <p className="text-sm text-gray-500 mt-1">
          당첨 시 연락을 위해 정보를 입력해주세요
        </p>
      </ModalHeader>

      <form onSubmit={handleSubmit}>
        <ModalBody>
          <div className="space-y-4">
            {/* 이름 입력 */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                이름
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="홍길동"
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                  errors.name
                    ? 'border-red-500 focus:ring-red-200'
                    : 'border-gray-300 focus:ring-orange-200 focus:border-orange-500'
                }`}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* 연락처 입력 */}
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                연락처
              </label>
              <input
                type="tel"
                id="phone"
                value={phone}
                onChange={handlePhoneChange}
                placeholder="010-1234-5678"
                maxLength={13}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                  errors.phone
                    ? 'border-red-500 focus:ring-red-200'
                    : 'border-gray-300 focus:ring-orange-200 focus:border-orange-500'
                }`}
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
              )}
            </div>

            {/* 개인정보 동의 안내 */}
            <p className="text-xs text-gray-400 text-center">
              입력하신 정보는 이벤트 당첨 안내 목적으로만 사용됩니다.
            </p>
          </div>
        </ModalBody>

        <ModalFooter>
          <Button type="submit" size="lg" fullWidth>
            참여 완료
          </Button>
          <Button
            type="button"
            variant="outline"
            size="md"
            fullWidth
            onClick={handleCancel}
          >
            다음에 할게요
          </Button>
        </ModalFooter>
      </form>
    </Modal>
  );
}

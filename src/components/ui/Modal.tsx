import type { ReactNode } from 'react';

interface ModalProps {
  children: ReactNode;
  isOpen: boolean;
  onClose?: () => void;
  showOverlay?: boolean;
  className?: string;
}

export function Modal({
  children,
  isOpen,
  onClose,
  showOverlay = true,
  className = '',
}: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* 오버레이 */}
      {showOverlay && (
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* 모달 컨텐츠 */}
      <div
        className={`relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl animate-modal-in ${className}`}
        role="dialog"
        aria-modal="true"
      >
        {children}
      </div>
    </div>
  );
}

// 모달 헤더
interface ModalHeaderProps {
  children: ReactNode;
  className?: string;
}

export function ModalHeader({ children, className = '' }: ModalHeaderProps) {
  return (
    <div className={`px-6 pt-6 pb-2 text-center ${className}`}>{children}</div>
  );
}

// 모달 바디
interface ModalBodyProps {
  children: ReactNode;
  className?: string;
}

export function ModalBody({ children, className = '' }: ModalBodyProps) {
  return <div className={`px-6 py-4 ${className}`}>{children}</div>;
}

// 모달 푸터
interface ModalFooterProps {
  children: ReactNode;
  className?: string;
}

export function ModalFooter({ children, className = '' }: ModalFooterProps) {
  return (
    <div className={`px-6 pb-6 pt-2 flex flex-col gap-2 ${className}`}>
      {children}
    </div>
  );
}

import React from 'react';
import { X } from 'lucide-react';
import { useAppStore } from '../../store';

interface ModalProps {
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showClose?: boolean;
}

export const Modal: React.FC<ModalProps> = ({ title, children, size = 'md', showClose = true }) => {
  const closeModal = useAppStore((state) => state.closeModal);

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={closeModal} />
      <div className={`relative w-full ${sizeClasses[size]} bg-primary-800 rounded-2xl border border-accent-500/30 shadow-2xl animate-slide-up overflow-hidden`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-accent-500/20">
          <h3 className="text-xl font-display font-semibold text-accent-400">{title}</h3>
          {showClose && (
            <button
              onClick={closeModal}
              className="p-2 rounded-lg hover:bg-accent-500/10 text-stable-400 hover:text-accent-400 transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>
        <div className="p-6 max-h-[75vh] overflow-y-auto scrollbar-thin">{children}</div>
      </div>
    </div>
  );
};

export default Modal;

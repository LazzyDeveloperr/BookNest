import { X } from 'lucide-react';
import React, { useEffect } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-nest-text/30 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-nest-surface w-full max-w-md rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-4 bg-nest-bg border-b border-nest-surface/50">
          <h2 className="font-serif text-lg font-semibold text-nest-text">{title}</h2>
          <button 
            onClick={onClose} 
            className="p-1 text-nest-text-light hover:text-nest-text hover:bg-nest-surface rounded-full transition-colors"
          >
            <X className="w-5 h-5"/>
          </button>
        </div>
        <div className="p-6 bg-nest-bg">
          {children}
        </div>
      </div>
    </div>
  );
}

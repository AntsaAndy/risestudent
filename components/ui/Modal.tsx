// src/components/ui/Modal.tsx
"use client";

import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay avec effet de flou bleu très léger */}
      <div 
        className="absolute inset-0 bg-blue-900/30 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      
      {/* Fenêtre de la Modal */}
      <div className="relative bg-white rounded-[2.5rem] shadow-2xl overflow-hidden w-full max-w-4xl min-h-[550px] animate-in fade-in zoom-in duration-300 flex">
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 z-50 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition text-gray-500"
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </div>
  );
}
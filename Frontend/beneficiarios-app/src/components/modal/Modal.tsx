import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { ReactNode } from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export const Modal = ({ isOpen, onClose, title, children }: Props) => {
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      {/* Overlay con blur profundo */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden animate-scaleIn border border-white/20">
        {/* Header con diseño modernista */}
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-gradient-to-b from-gray-50 to-white">
          <div>
            <h3 className="text-xl font-black text-gray-900 tracking-tight">
              {title}
            </h3>
            <div className="h-1 w-12 bg-blue-600 rounded-full mt-1"></div>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-200"
          >
            <X size={20} strokeWidth={3} />
          </button>
        </div>
        
        {/* Content con scroll sutil */}
        <div className="p-8 max-h-[80vh] overflow-y-auto custom-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};
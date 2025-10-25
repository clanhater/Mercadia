import React from 'react';
import { CloseIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { TranslationKey } from '../lib/translations';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  titleKey: TranslationKey;
  children: React.ReactNode;
}

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose, titleKey, children }) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 animate-fade-in p-4">
      <div className="bg-brand-brown border-2 border-brand-gold/30 rounded-lg w-full max-w-lg shadow-2xl flex flex-col">
        <header className="flex justify-between items-center p-4 border-b border-brand-gold/20 flex-shrink-0">
          <h2 className="text-2xl font-cinzel text-brand-gold">{t(titleKey)}</h2>
          <button onClick={onClose} className="text-brand-parchment/70 hover:text-brand-gold">
            <CloseIcon className="w-6 h-6" />
          </button>
        </header>
        
        <main className="p-6 text-brand-parchment/90">
            {children}
        </main>
        
        <footer className="flex justify-end p-4 border-t border-brand-gold/20">
            <button onClick={onClose} className="px-8 py-2 bg-brand-gold text-brand-dark font-bold rounded-md hover:bg-brand-parchment transition-colors">
                {t('credits_close')}
            </button>
        </footer>
      </div>
    </div>
  );
};

export default InfoModal;

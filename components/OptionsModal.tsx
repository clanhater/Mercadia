import React, { useState } from 'react';
import { CloseIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';

interface OptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabKey = 'options_tab_graphics' | 'options_tab_sound' | 'options_tab_interface' | 'options_tab_controls';

const OptionsModal: React.FC<OptionsModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const tabs: TabKey[] = ['options_tab_graphics', 'options_tab_sound', 'options_tab_interface', 'options_tab_controls'];
  const [activeTabKey, setActiveTabKey] = useState<TabKey>(tabs[0]);

  if (!isOpen) return null;

  const renderContent = () => {
    switch (activeTabKey) {
      case 'options_tab_graphics':
        return (
          <div className="space-y-6">
            <OptionItem label={t('options_graphics_quality')}>
              <Select options={['Baja', 'Media', 'Alta', 'Ultra']} />
            </OptionItem>
            <OptionItem label={t('options_graphics_resolution')}>
              <Select options={['1920x1080', '2560x1440', '3840x2160']} />
            </OptionItem>
            <OptionItem label={t('options_graphics_display_mode')}>
              <Select options={['Ventana', 'Pantalla Completa', 'Ventana sin Bordes']} />
            </OptionItem>
            <OptionItem label={t('options_graphics_texture_quality')}>
              <Select options={['Baja', 'Media', 'Alta']} />
            </OptionItem>
            <OptionItem label={t('options_graphics_shadow_quality')}>
              <Select options={['Baja', 'Media', 'Alta']} />
            </OptionItem>
            <OptionItem label={t('options_graphics_vsync')}>
              <input type="checkbox" className="w-5 h-5 rounded bg-brand-dark/50 border-brand-gold/50 text-brand-gold focus:ring-brand-gold" />
            </OptionItem>
          </div>
        );
      case 'options_tab_sound':
        return (
            <div className="space-y-6">
                <OptionItem label={t('options_sound_master_volume')}>
                    <Slider />
                </OptionItem>
                <OptionItem label={t('options_sound_music_volume')}>
                    <Slider />
                </OptionItem>
                <OptionItem label={t('options_sound_sfx_volume')}>
                    <Slider />
                </OptionItem>
                <OptionItem label={t('options_sound_ambience_volume')}>
                    <Slider />
                </OptionItem>
            </div>
        );
      default:
        return <p className="text-brand-parchment/70">{t('options_unimplemented', {tab: t(activeTabKey)})}</p>;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 animate-fade-in p-4">
      <div className="bg-brand-brown border-2 border-brand-gold/30 rounded-lg w-full max-w-4xl h-auto max-h-[90vh] shadow-2xl flex flex-col">
        <header className="flex justify-between items-center p-4 border-b border-brand-gold/20 flex-shrink-0">
          <h2 className="text-2xl font-cinzel text-brand-gold">{t('options_title')}</h2>
          <button onClick={onClose} className="text-brand-parchment/70 hover:text-brand-gold">
            <CloseIcon className="w-6 h-6" />
          </button>
        </header>
        
        <div className="flex flex-col md:flex-row flex-grow overflow-hidden">
          {/* Tabs */}
          <nav className="flex-shrink-0 md:w-1/4 border-b md:border-b-0 md:border-r border-brand-gold/20 p-2 md:p-4 md:space-y-2">
            <div className="flex flex-row md:flex-col gap-2 overflow-x-auto">
              {tabs.map(tabKey => (
                <button
                  key={tabKey}
                  onClick={() => setActiveTabKey(tabKey)}
                  className={`w-full text-center md:text-left px-4 py-2 rounded-md transition-colors flex-shrink-0 ${
                    activeTabKey === tabKey
                    ? 'bg-brand-gold/20 text-brand-gold font-bold' 
                    : 'text-brand-parchment/80 hover:bg-black/30'
                  }`}
                >
                  {t(tabKey)}
                </button>
              ))}
            </div>
          </nav>
          
          {/* Content */}
          <main className="w-full md:w-3/4 p-6 overflow-y-auto">
            {renderContent()}
          </main>
        </div>
        
        <footer className="flex-shrink-0 flex flex-col sm:flex-row justify-end items-center p-4 border-t border-brand-gold/20 gap-4">
            <button onClick={onClose} className="w-full sm:w-auto px-6 py-2 bg-black/50 border border-brand-parchment/50 rounded-md hover:bg-brand-parchment/20 transition-colors">
                {t('options_cancel')}
            </button>
            <button onClick={() => console.log('Applying settings...')} className="w-full sm:w-auto px-6 py-2 bg-black/50 border border-brand-parchment/50 rounded-md hover:bg-brand-gold/20 transition-colors">
                {t('options_apply')}
            </button>
            <button onClick={onClose} className="w-full sm:w-auto px-8 py-2 bg-brand-gold text-brand-dark font-bold rounded-md hover:bg-brand-parchment transition-colors">
                {t('options_save_exit')}
            </button>
        </footer>
      </div>
    </div>
  );
};

// Helper components for options
const OptionItem: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <label className="text-brand-parchment flex-shrink-0">{label}</label>
      <div className="w-full sm:w-1/2">{children}</div>
    </div>
);

const Select: React.FC<{ options: string[] }> = ({ options }) => (
    <select className="w-full px-3 py-2 bg-brand-dark/50 border border-brand-gold/50 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all text-brand-parchment">
        {options.map(opt => <option key={opt} className="bg-brand-dark">{opt}</option>)}
    </select>
);

const Slider: React.FC = () => (
    <input
      type="range"
      min="0"
      max="100"
      defaultValue="80"
      className="w-full h-2 bg-brand-dark/50 rounded-lg appearance-none cursor-pointer"
      style={{
          accentColor: '#c0a062',
      }}
    />
);


export default OptionsModal;

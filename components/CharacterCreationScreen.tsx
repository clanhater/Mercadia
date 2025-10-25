import React, { useState } from 'react';
import { Character } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface CharacterCreationScreenProps {
  onCharacterCreated: (character: Character) => void;
  onBack: () => void;
}

const origins = [
    { name: 'Familia de Mineros', description: 'Comienzas con un ligero bonus a la durabilidad de tu primer pico.' },
    { name: 'Ayudante de Cocina', description: 'Comienzas con 2 recetas de cocina básicas ya aprendidas.' },
    { name: 'Aprendiz de Leñador', description: 'Obtienes un 5% más de experiencia en Carpintería durante los primeros 10 niveles.' },
    { name: 'Escriba Erudito', description: 'Tienes una pequeña probabilidad de identificar materiales raros al recolectar.' },
];

const CharacterCreationScreen: React.FC<CharacterCreationScreenProps> = ({ onCharacterCreated, onBack }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [selectedOrigin, setSelectedOrigin] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useLanguage();

  const handleNext = () => {
    if (step === 2 && !selectedOrigin) {
        setError(t('error_select_origin'));
        return;
    }
    setError(null);
    setStep(prev => prev + 1);
  };
  
  const handleBack = () => {
    setError(null);
    if (step === 1) {
        onBack();
    } else {
        setStep(prev => prev - 1);
    }
  };

  const handleFinalize = () => {
    setError(null);
    if (name.length < 3 || name.length > 15) {
        setError(t('error_name_length'));
        return;
    }
    if (!/^[a-zA-Z]+$/.test(name)) {
        setError(t('error_name_format'));
        return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
        const random = Math.random();
        if (name.toLowerCase() === 'kaelen') { // Simulate name conflict
            setError(t('error_name_taken'));
            setIsLoading(false);
        } else if (random < 0.1) { // Simulate server error
            setError(t('error_creation_failed'));
            setIsLoading(false);
        } else { // Success
            const newCharacter: Character = {
                id: Date.now(),
                name: name,
                reputation: { name: 'Novato', value: 0, max: 500 },
                mainProfession: 'Aprendiz',
                playTime: '0h 1m',
                guild: null,
                avatarUrl: `https://picsum.photos/seed/${name}-portrait/200/200`,
                portraitUrl: `https://picsum.photos/seed/${name}-full/400/600`,
                workshopBgUrl: 'https://picsum.photos/seed/newworkshop/1920/1080',
                professions: [{ name: 'Recolección', level: 5 }],
                business: { activeOrders: 0, activeAuctions: 0 },
                lastLocation: 'Plaza de Mercadia',
            };
            onCharacterCreated(newCharacter);
        }
    }, 2000);
  };
  
  const stepTitles = {
      1: t('char_create_step1_title'),
      2: t('char_create_step2_title'),
      3: t('char_create_step3_title'),
  }

  const renderStepContent = () => {
    switch(step) {
        case 1: // Appearance
            return (
                <div>
                    <h3 className="text-xl font-cinzel text-brand-gold mb-4 text-center">{t('char_create_step1_title')}</h3>
                    <p className="text-center text-brand-parchment/70 mb-6">{t('char_create_step1_subtitle')}</p>
                    <div className="grid grid-cols-2 gap-4 text-brand-parchment">
                        <div className="bg-black/30 p-3 rounded text-center">{t('char_create_body_type')} <strong>{t('char_create_body_type_value')}</strong></div>
                        <div className="bg-black/30 p-3 rounded text-center">{t('char_create_skin_tone')} <strong>{t('char_create_skin_tone_value')}</strong></div>
                        <div className="bg-black/30 p-3 rounded text-center">{t('char_create_hairstyle')} <strong>{t('char_create_hairstyle_value')}</strong></div>
                        <div className="bg-black/30 p-3 rounded text-center">{t('char_create_hair_color')} <strong>{t('char_create_hair_color_value')}</strong></div>
                    </div>
                     <p className="text-center text-sm text-brand-parchment/50 mt-8">{t('char_create_more_options')}</p>
                </div>
            )
        case 2: // Background
             return (
                <div>
                    <h3 className="text-xl font-cinzel text-brand-gold mb-4 text-center">{t('char_create_step2_title')}</h3>
                    <p className="text-center text-brand-parchment/70 mb-6">{t('char_create_step2_subtitle')}</p>
                    <div className="space-y-3">
                        {origins.map(origin => (
                            <div key={origin.name} 
                                onClick={() => setSelectedOrigin(origin.name)}
                                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${selectedOrigin === origin.name ? 'border-brand-gold bg-brand-gold/20' : 'border-brand-parchment/30 hover:bg-black/30'}`}
                            >
                                <h4 className="font-bold text-brand-parchment">{origin.name}</h4>
                                <p className="text-sm text-brand-parchment/80">{origin.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )
        case 3: // Naming
            return (
                <div>
                    <h3 className="text-xl font-cinzel text-brand-gold mb-4 text-center">{t('char_create_step3_title')}</h3>
                    <p className="text-center text-brand-parchment/70 mb-6">{t('char_create_step3_subtitle')}</p>
                    <input 
                        type="text"
                        placeholder={t('char_create_name_placeholder')}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full text-center text-2xl px-4 py-3 bg-brand-dark/50 border border-brand-gold/50 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all"
                    />
                    <p className="text-center text-sm text-brand-parchment/50 mt-2">{t('char_create_name_rules')}</p>
                </div>
            )
    }
  }

  return (
    <div className="relative w-screen h-screen overflow-y-auto font-lato text-brand-parchment bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/cleanslate/1920/1080')" }}>
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-6xl flex flex-col lg:flex-row items-center lg:items-start gap-8 my-16">
            
            {/* Center Panel: Character Display (Placeholder) */}
            <div className="w-full lg:w-1/2 flex justify-center order-1 lg:order-2">
                <div className="w-56 h-80 sm:w-64 sm:h-96 bg-black/20 border-2 border-brand-gold/20 rounded-lg flex items-center justify-center">
                    <p className="text-brand-parchment/40">{t('char_create_character_preview')}</p>
                </div>
            </div>

            {/* Left Panel: Step indicator */}
            <div className="w-full max-w-sm lg:max-w-none lg:w-1/4 order-2 lg:order-1 text-center lg:text-left">
                 <h2 className={`font-cinzel text-3xl transition-all ${step >= 1 ? 'text-brand-gold' : 'text-brand-parchment/40'}`}>
                    {t('char_create_step')} {step}: 
                    <span className="animate-subtle-glow ml-2">
                        {stepTitles[step as keyof typeof stepTitles]}
                    </span>
                 </h2>
            </div>


            {/* Right Panel: Options */}
            <div className="w-full max-w-sm lg:max-w-none lg:w-1/4 order-3 lg:order-3">
                 <div className="bg-brand-brown/70 backdrop-blur-sm p-6 rounded-lg border border-white/10 min-h-[350px]">
                    {renderStepContent()}
                 </div>
            </div>
        </div>

        {error && <p className="mt-6 text-center text-red-400 bg-red-900/50 px-4 py-2 rounded">{error}</p>}

        {/* Bottom Buttons */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent z-20">
         <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
            <button onClick={handleBack} disabled={isLoading} className="w-full sm:w-auto px-10 py-3 bg-brand-parchment/80 text-brand-dark font-bold rounded-md hover:bg-brand-parchment transition-transform hover:scale-105 disabled:opacity-50">
                {step === 1 ? t('char_create_return') : t('char_create_back')}
            </button>
            
            {step < 3 ? (
                <button onClick={handleNext} className="w-full sm:w-auto px-16 py-4 bg-brand-gold text-brand-dark font-bold text-lg rounded-md hover:bg-brand-parchment transition-all hover:scale-105">
                    {t('char_create_next')}
                </button>
            ) : (
                <button onClick={handleFinalize} disabled={isLoading} className="w-full sm:w-auto px-16 py-4 bg-brand-gold text-brand-dark font-bold text-lg rounded-md hover:bg-brand-parchment transition-all hover:scale-105 hover:shadow-2xl hover:shadow-brand-gold/40 disabled:opacity-50">
                    {isLoading ? t('char_create_forging') : t('char_create_finalize')}
                </button>
            )}
        </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterCreationScreen;

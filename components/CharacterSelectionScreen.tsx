import React, { useState, useMemo, useEffect } from 'react';
import { Character } from '../types';
import { SettingsIcon, AuctionsIcon, OrdersIcon, ArrowLeftIcon } from './icons';
import OptionsModal from './OptionsModal';
import { useLanguage } from '../contexts/LanguageContext';

interface CharacterSelectionScreenProps {
  characters: Character[] | null;
  setCharacters: React.Dispatch<React.SetStateAction<Character[] | null>>;
  newlyCreatedCharId: number | null;
  resetNewlyCreatedCharId: () => void;
  onEnterWorld: () => void;
  onBack: () => void;
  onNavigateToCreate: () => void;
}

const CharacterSelectionScreen: React.FC<CharacterSelectionScreenProps> = ({ 
    characters, 
    setCharacters,
    newlyCreatedCharId,
    resetNewlyCreatedCharId,
    onEnterWorld, 
    onBack, 
    onNavigateToCreate 
}) => {
  const [selectedCharacterId, setSelectedCharacterId] = useState<number | null>(null);
  const [characterToDelete, setCharacterToDelete] = useState<Character | null>(null);
  const [deleteConfirmName, setDeleteConfirmName] = useState('');
  const [isEnteringWorld, setIsEnteringWorld] = useState(false);
  const [isOptionsOpen, setIsOptionsOpen] = useState(false);
  const [isMobileDetailView, setIsMobileDetailView] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    if (characters && characters.length > 0 && selectedCharacterId === null) {
        setSelectedCharacterId(characters[0].id);
    }
    if (newlyCreatedCharId) {
        setSelectedCharacterId(newlyCreatedCharId);
        setIsMobileDetailView(true); // Show detail of new char on mobile
        resetNewlyCreatedCharId();
    }
  }, [characters, newlyCreatedCharId, resetNewlyCreatedCharId, selectedCharacterId]);

  const selectedCharacter = useMemo(
    () => characters?.find((c) => c.id === selectedCharacterId),
    [selectedCharacterId, characters]
  );
  
  const handleConfirmDelete = () => {
    if (!characterToDelete || deleteConfirmName !== characterToDelete.name) return;
    
    const updatedCharacters = characters?.filter(c => c.id !== characterToDelete.id) || [];
    setCharacters(updatedCharacters);
    
    if(selectedCharacterId === characterToDelete.id) {
        const newSelectionId = updatedCharacters.length > 0 ? updatedCharacters[0].id : null;
        setSelectedCharacterId(newSelectionId);
        if (newSelectionId === null) {
            setIsMobileDetailView(false); // No character to show details for
        }
    }
    
    setCharacterToDelete(null);
    setDeleteConfirmName('');
  };

  const handleEnterWorld = () => {
    if (!selectedCharacter) return;
    setIsEnteringWorld(true);
    setTimeout(() => {
        onEnterWorld();
        setIsEnteringWorld(false);
    }, 2500);
  };
  
  const handleSelectCharacter = (id: number) => {
    setSelectedCharacterId(id);
    setIsMobileDetailView(true);
  };


  if (characters === null) {
      return (
        <div className="flex items-center justify-center w-screen h-screen bg-brand-dark text-brand-parchment">
            <div className="flex flex-col items-center gap-4 animate-pulse">
                <h2 className="text-2xl font-cinzel">{t('char_select_loading')}</h2>
            </div>
        </div>
      )
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden font-lato text-brand-parchment bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/guild-office/1920/1080')" }}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      
      {/* Main Layout Container */}
      <div className="relative z-10 flex flex-col lg:flex-row h-full">

        {/* --- ARTISAN LIST --- */}
        {/* Shown on all screens, but hidden on mobile when detail is active */}
        <div className={`
          ${isMobileDetailView ? 'hidden' : 'flex'} 
          lg:flex flex-col p-4 sm:p-6 lg:p-8
          w-full lg:w-1/3 xl:w-1/4 h-full
        `}>
            <h1 className="text-3xl md:text-4xl font-cinzel text-brand-gold mb-6 text-center lg:text-left animate-subtle-glow">{t('char_select_title')}</h1>
            {/* List for Mobile */}
            <div className="space-y-4 overflow-y-auto lg:hidden flex-grow">
                 {characters.map((char) => (
                    <div key={char.id} onClick={() => handleSelectCharacter(char.id)}
                        className="flex items-center p-4 rounded-lg border-2 bg-black/40 border-transparent hover:border-brand-gold/50 cursor-pointer transition-all">
                        <img src={char.avatarUrl} alt={char.name} className="w-16 h-16 rounded-full object-cover border-2 border-brand-parchment/50" />
                        <div className="ml-4">
                            <h3 className="text-xl font-bold font-cinzel">{char.name}</h3>
                            <p className="text-sm text-brand-parchment/80">{t('char_select_reputation')} {char.reputation.name}</p>
                        </div>
                    </div>
                ))}
            </div>
             {/* Dossiers for Desktop */}
            <div className="hidden lg:block space-y-4 overflow-y-auto flex-grow pr-4">
              {characters.map((char) => (
                <div
                  key={char.id}
                  onClick={() => setSelectedCharacterId(char.id)}
                  className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                    selectedCharacterId === char.id
                      ? 'bg-brand-gold/20 border-brand-gold shadow-lg'
                      : 'bg-black/40 border-transparent hover:border-brand-gold/50'
                  }`}
                >
                  <img src={char.avatarUrl} alt={char.name} className="w-12 h-12 rounded-full object-cover" />
                  <div className="ml-4">
                    <h3 className="text-lg font-bold font-cinzel">{char.name}</h3>
                    <p className="text-xs text-brand-parchment/80">{t('char_select_reputation_level', {name: char.reputation.name, value: String(char.reputation.value), max: String(char.reputation.max)})}</p>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={onNavigateToCreate} className="mt-4 w-full flex-shrink-0 text-center p-3 rounded-lg border-2 border-dashed border-brand-parchment/40 cursor-pointer bg-black/30 hover:bg-brand-gold/10 hover:border-brand-gold transition-all">
                <span className="text-xl">+ {t('char_select_create_new')}</span>
            </button>
        </div>

        {/* --- ARTISAN DETAIL VIEW --- */}
        {/* Hidden on mobile unless active, always visible on desktop */}
        <div className={`
            ${!isMobileDetailView ? 'hidden' : 'flex'}
            lg:flex flex-col lg:flex-row flex-grow h-full w-full lg:w-2/3 xl:w-3/4
        `}>
            {/* Mobile Back Button */}
            <button onClick={() => setIsMobileDetailView(false)} className="absolute top-4 left-4 z-30 lg:hidden p-2 bg-black/50 rounded-full">
                <ArrowLeftIcon className="w-6 h-6 text-brand-parchment" />
            </button>

            {/* Center Column: Character Model */}
            <div className="w-full lg:w-[45%] h-1/2 lg:h-full flex items-center justify-center p-4">
                 {selectedCharacter ? (
                    <div className="flex flex-col items-center animate-fade-in text-center">
                        <img src={selectedCharacter.portraitUrl} alt={selectedCharacter.name} className="w-auto h-64 md:h-96 object-contain drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]" />
                        <h2 className="text-4xl md:text-5xl font-cinzel text-brand-parchment mt-4">{selectedCharacter.name}</h2>
                        <p className="text-md md:text-lg text-brand-gold mt-1">{selectedCharacter.guild || t('char_select_no_guild')}</p>
                    </div>
                ) : (
                    <div className="text-center text-brand-parchment/60 animate-fade-in p-8">
                        <h2 className="text-2xl md:text-4xl font-cinzel">{t('char_select_forge_legend')}</h2>
                        <p>{t('char_select_create_first')}</p>
                    </div>
                )}
            </div>

            {/* Right Column: Info Panel */}
            <div className="w-full lg:w-[55%] h-1/2 lg:h-full flex items-center justify-center p-4 lg:p-8">
                 {selectedCharacter && (
                    <div className="w-full max-w-md h-full bg-brand-brown/60 backdrop-blur-sm rounded-lg border border-white/10 shadow-2xl p-6 flex flex-col animate-fade-in">
                        <h3 className="font-cinzel text-2xl text-center text-brand-gold border-b border-brand-gold/20 pb-2 mb-4">{t('char_select_panel_title', {name: selectedCharacter.name})}</h3>
                        
                        <div className="overflow-y-auto flex-grow pr-2 space-y-6">
                            {/* Mastery */}
                            <div>
                                <h4 className="font-bold text-lg text-brand-parchment mb-3">{t('char_select_mastery')}</h4>
                                <div className="space-y-3">
                                    {selectedCharacter.professions.slice(0, 3).map(prof => (
                                        <div key={prof.name} className="text-sm">
                                            <div className="flex justify-between mb-1">
                                                <span>{prof.name}</span>
                                                <span>{prof.level}</span>
                                            </div>
                                            <div className="w-full bg-brand-dark/50 rounded-full h-2">
                                                <div className="bg-brand-gold h-2 rounded-full" style={{ width: `${prof.level}%` }}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {/* Business */}
                            <div>
                                <h4 className="font-bold text-lg text-brand-parchment mb-3">{t('char_select_business')}</h4>
                                <div className="grid grid-cols-2 gap-4 text-center">
                                    <div className="bg-black/30 p-3 rounded">
                                        <OrdersIcon className="w-8 h-8 mx-auto text-brand-gold/80 mb-1" />
                                        <p className="font-bold text-2xl">{selectedCharacter.business.activeOrders}</p>
                                        <p className="text-xs">{t('char_select_active_orders')}</p>
                                    </div>
                                    <div className="bg-black/30 p-3 rounded">
                                        <AuctionsIcon className="w-8 h-8 mx-auto text-brand-gold/80 mb-1" />
                                        <p className="font-bold text-2xl">{selectedCharacter.business.activeAuctions}</p>
                                        <p className="text-xs">{t('char_select_active_auctions')}</p>
                                    </div>
                                </div>
                            </div>
                            {/* Location */}
                             <div>
                                <h4 className="font-bold text-lg text-brand-parchment mb-2">{t('char_select_location')}</h4>
                                <p className="text-sm text-brand-parchment/80">{t('char_select_last_location', {location: selectedCharacter.lastLocation})}</p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-6 flex-shrink-0">
                            <button onClick={handleEnterWorld} disabled={!selectedCharacter || isEnteringWorld} className="w-full py-4 bg-brand-gold text-brand-dark font-bold text-lg rounded-md hover:bg-brand-parchment transition-all hover:scale-105 hover:shadow-2xl hover:shadow-brand-gold/40 disabled:opacity-50 disabled:cursor-not-allowed">
                                {isEnteringWorld ? t('char_select_loading_world') : t('char_select_enter_world')}
                            </button>
                            <div className="grid grid-cols-3 gap-2 mt-2 text-xs">
                                <button onClick={() => setIsOptionsOpen(true)} className="py-2 bg-black/40 rounded hover:bg-black/60 transition-colors">{t('char_select_options')}</button>
                                <button onClick={() => setCharacterToDelete(selectedCharacter || null)} disabled={!selectedCharacter} className="py-2 bg-black/40 rounded hover:bg-red-800/50 transition-colors disabled:opacity-50">{t('char_select_delete')}</button>
                                <button onClick={onBack} className="py-2 bg-black/40 rounded hover:bg-black/60 transition-colors">{t('char_select_back_to_title')}</button>
                            </div>
                        </div>
                    </div>
                 )}
            </div>
        </div>
      </div>

       <OptionsModal isOpen={isOptionsOpen} onClose={() => setIsOptionsOpen(false)} />

       {/* Delete Confirmation Modal */}
       {characterToDelete && (
        <div className="absolute inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 animate-fade-in p-4">
            <div className="bg-brand-brown border-2 border-red-500/50 rounded-lg p-8 max-w-lg text-center shadow-2xl">
                <h2 className="text-2xl font-cinzel text-red-400 mb-2">{t('delete_warning_title')}</h2>
                <p className="text-brand-parchment/80 mb-4">{t('delete_warning_text_1')} <strong className="text-brand-parchment">{characterToDelete.name}</strong>{t('delete_warning_text_2')}</p>
                <p className="text-sm mb-6">{t('delete_warning_prompt')}</p>
                <input 
                    type="text"
                    value={deleteConfirmName}
                    onChange={(e) => setDeleteConfirmName(e.target.value)}
                    className="w-full text-center px-4 py-2 bg-brand-dark/50 border border-brand-gold/50 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all mb-6"
                />
                <div className="flex justify-center gap-4">
                    <button onClick={() => { setCharacterToDelete(null); setDeleteConfirmName(''); }} className="px-8 py-2 bg-brand-parchment/80 text-brand-dark font-bold rounded-md hover:bg-brand-parchment">
                        {t('delete_cancel')}
                    </button>
                    <button 
                        onClick={handleConfirmDelete}
                        disabled={deleteConfirmName !== characterToDelete.name}
                        className="px-8 py-2 bg-red-800 text-white font-bold rounded-md transition-colors hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed">
                        {t('delete_confirm')}
                    </button>
                </div>
            </div>
        </div>
       )}

       {/* Enter World Loading Screen */}
       {isEnteringWorld && (
           <div className="absolute inset-0 bg-brand-dark flex flex-col items-center justify-center z-50 animate-fade-in p-4 text-center">
               <h1 className="text-3xl md:text-5xl font-cinzel text-brand-gold mb-4">{t('char_select_entering_mercadia')}</h1>
               <p className="text-brand-parchment">{t('char_select_loading_workshop', {name: selectedCharacter?.name || ''})}</p>
                <div className="w-full max-w-md bg-brand-dark/50 rounded-full h-2.5 mt-8 overflow-hidden">
                    <div className="bg-brand-gold h-2.5 rounded-full animate-pulse" style={{ width: `100%` }}></div>
                </div>
           </div>
       )}
    </div>
  );
};

export default CharacterSelectionScreen;

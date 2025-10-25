
import React, { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import TitleScreen from './components/TitleScreen';
import CharacterSelectionScreen from './components/CharacterSelectionScreen';
import CharacterCreationScreen from './components/CharacterCreationScreen';
import { Character } from './types';
import { LanguageProvider } from './contexts/LanguageContext';

enum GameScreen {
  Splash,
  Title,
  CharacterSelect,
  CharacterCreate,
  InGame, // Placeholder for future state
}

const initialMockCharacters: Character[] = [
  {
    id: 1,
    name: 'Kaelen',
    reputation: { name: 'Respetado', value: 1250, max: 3000 },
    mainProfession: 'Herrero',
    playTime: '127h 45m',
    guild: 'The Iron Fellowship',
    avatarUrl: 'https://picsum.photos/seed/kaelen-portrait/200/200',
    portraitUrl: 'https://picsum.photos/seed/kaelen-full/400/600',
    workshopBgUrl: 'https://picsum.photos/seed/forge/1920/1080',
    professions: [
      { name: 'Herrería', level: 85 },
      { name: 'Minería', level: 90 },
      { name: 'Joyería', level: 32 },
    ],
    business: { activeOrders: 5, activeAuctions: 12 },
    lastLocation: 'Taller del Gremio',
  },
  {
    id: 2,
    name: 'Lyra',
    reputation: { name: 'Conocida', value: 800, max: 1500 },
    mainProfession: 'Alquimista',
    playTime: '88h 12m',
    guild: null,
    avatarUrl: 'https://picsum.photos/seed/lyra-portrait/200/200',
    portraitUrl: 'https://picsum.photos/seed/lyra-full/400/600',
    workshopBgUrl: 'https://picsum.photos/seed/alchemy/1920/1080',
    professions: [
      { name: 'Alquimia', level: 72 },
      { name: 'Herboristería', level: 75 },
      { name: 'Encantamiento', level: 45 },
    ],
    business: { activeOrders: 2, activeAuctions: 7 },
    lastLocation: 'Claro del Alquimista',
  },
];

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<GameScreen>(GameScreen.Splash);
  const [characters, setCharacters] = useState<Character[] | null>(null);
  const [newlyCreatedCharId, setNewlyCreatedCharId] = useState<number | null>(null);
  const [fadeOut, setFadeOut] = useState(false);
  const [serverStatus, setServerStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  useEffect(() => {
    // Simulate fetching characters from an API
    setTimeout(() => {
      setCharacters(initialMockCharacters);
    }, 1500);

    // Simulate API call to check server status once for the whole app session
    const statusCheck = setTimeout(() => {
      setServerStatus(Math.random() > 0.1 ? 'online' : 'offline'); // 90% chance of being online
    }, 1500);
    
    return () => clearTimeout(statusCheck);
  }, []);

  const switchScreen = (screen: GameScreen) => {
    setFadeOut(true);
    setTimeout(() => {
      setCurrentScreen(screen);
      setFadeOut(false);
    }, 500); // match fade duration
  };
  
  const handleCharacterCreated = (newCharacter: Character) => {
      setCharacters(prev => (prev ? [...prev, newCharacter] : [newCharacter]));
      setNewlyCreatedCharId(newCharacter.id);
      switchScreen(GameScreen.CharacterSelect);
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case GameScreen.Splash:
        return <SplashScreen onFinished={() => switchScreen(GameScreen.Title)} />;
      case GameScreen.Title:
        return <TitleScreen onLoginSuccess={() => switchScreen(GameScreen.CharacterSelect)} serverStatus={serverStatus} />;
      case GameScreen.CharacterSelect:
        return (
            <CharacterSelectionScreen 
                characters={characters}
                setCharacters={setCharacters}
                newlyCreatedCharId={newlyCreatedCharId}
                resetNewlyCreatedCharId={() => setNewlyCreatedCharId(null)}
                onEnterWorld={() => alert("Entering Mercadia...")} 
                onBack={() => switchScreen(GameScreen.Title)} 
                onNavigateToCreate={() => switchScreen(GameScreen.CharacterCreate)}
            />
        );
      case GameScreen.CharacterCreate:
          return (
            <CharacterCreationScreen
                onCharacterCreated={handleCharacterCreated}
                onBack={() => switchScreen(GameScreen.CharacterSelect)}
            />
          );
      default:
        // FIX: The name '_Title' was not found. It should be 'GameScreen.Title' from the enum.
        return <SplashScreen onFinished={() => switchScreen(GameScreen.Title)} />;
    }
  };

  return (
    <LanguageProvider>
        <div className={`transition-opacity duration-500 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
        {renderScreen()}
        </div>
    </LanguageProvider>
  );
};

export default App;

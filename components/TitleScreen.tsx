import React, { useState, useEffect } from 'react';
import { DiscordIcon, SupportIcon, CreditsIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../lib/translations';
import InfoModal from './InfoModal';

interface TitleScreenProps {
  onLoginSuccess: () => void;
  serverStatus: 'checking' | 'online' | 'offline';
}

const TitleScreen: React.FC<TitleScreenProps> = ({ onLoginSuccess, serverStatus }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberUser, setRememberUser] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCreditsOpen, setIsCreditsOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  
  const { t, setLanguage, language } = useLanguage();

  useEffect(() => {
    // Check for remembered user on initial load
    const rememberedUsername = localStorage.getItem('rememberedUsername');
    if (rememberedUsername) {
      setUsername(rememberedUsername);
      setRememberUser(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setError(t('error_fill_fields'));
      return;
    }
    setIsLoading(true);
    setError(null);
    
    // Simulate API call for authentication
    setTimeout(() => {
      if (username.toLowerCase() === 'clanhater' && password === '1234') {
        if (rememberUser) {
          localStorage.setItem('rememberedUsername', username);
        } else {
          localStorage.removeItem('rememberedUsername');
        }
        onLoginSuccess();
      } else {
        setError(t('error_wrong_credentials'));
        setIsLoading(false);
      }
    }, 2000);
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value as Language);
  };

  const isFormDisabled = serverStatus !== 'online' || isLoading;

  const ServerStatusIndicator = () => {
    if (serverStatus === 'checking') {
      return <span className="text-yellow-400">{t('server_status_checking')}</span>;
    }
    if (serverStatus === 'online') {
      return <span className="text-green-400">{t('server_status_online')}</span>;
    }
    return <span className="text-red-500">{t('server_status_offline')}</span>;
  };

  return (
    <>
      <div className="relative w-screen h-screen overflow-hidden font-lato text-brand-parchment">
        {/* Dynamic Background */}
        <div
          className="absolute inset-0 bg-cover bg-no-repeat animate-slow-pan"
          style={{ backgroundImage: "url('https://picsum.photos/seed/mercadia/1920/1080')" }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full p-4">
          {/* Game Logo */}
          <div className="flex flex-col items-center text-center">
            <h1 className="text-6xl sm:text-7xl md:text-8xl font-cinzel text-brand-parchment tracking-widest" style={{ textShadow: '0 4px 8px rgba(0,0,0,0.6)' }}>
              MERCADIA
            </h1>
            <p className="text-md sm:text-lg md:text-xl font-lato text-brand-gold tracking-wider">{t('title_subtitle')}</p>
          </div>

          {/* Login Form */}
          <div className="w-full max-w-sm mt-8 md:mt-12">
            <form
              onSubmit={handleLogin}
              className="w-full bg-brand-brown/80 backdrop-blur-sm p-6 md:p-8 rounded-lg shadow-2xl border border-white/10"
            >
              <div className="space-y-6">
                <input
                  type="text"
                  placeholder={t('login_username_placeholder')}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={isFormDisabled}
                  className="w-full px-4 py-3 bg-brand-dark/50 border border-brand-gold/50 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <input
                  type="password"
                  placeholder={t('login_password_placeholder')}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !isFormDisabled && handleLogin(e)}
                  disabled={isFormDisabled}
                  className="w-full px-4 py-3 bg-brand-dark/50 border border-brand-gold/50 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
              {error && <p className="mt-4 text-sm text-center text-red-400">{error}</p>}
              <div className="flex flex-col sm:flex-row items-center justify-between mt-6 text-sm gap-2">
                <label className={`flex items-center gap-2 ${isFormDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}>
                  <input
                    type="checkbox"
                    checked={rememberUser}
                    onChange={(e) => setRememberUser(e.target.checked)}
                    disabled={isFormDisabled}
                    className="w-4 h-4 rounded bg-brand-dark/50 border-brand-gold/50 text-brand-gold focus:ring-brand-gold"
                  />
                  {t('login_remember_user')}
                </label>
                <a href="#" className="hover:text-brand-gold transition-colors">{t('login_forgot_password')}</a>
              </div>
              <button
                type="submit"
                disabled={isFormDisabled}
                className="w-full py-3 mt-8 font-bold tracking-wider text-center uppercase transition-all duration-300 bg-brand-gold text-brand-brown rounded-md hover:bg-brand-parchment hover:shadow-lg hover:shadow-brand-gold/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? t('login_button_connecting') : t('login_button_enter')}
              </button>
            </form>
          </div>
        </div>
        
        {/* Footer and Header elements */}
        <div className="absolute top-4 right-4 z-10 text-sm flex items-center gap-2 sm:gap-4">
          <ServerStatusIndicator />
          <select value={language} onChange={handleLanguageChange} className="bg-transparent border-none text-brand-parchment focus:outline-none cursor-pointer">
            <option value="es" className="bg-brand-dark">Español</option>
            <option value="en" className="bg-brand-dark">English</option>
          </select>
        </div>
        <div className="absolute bottom-4 left-4 z-10 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 text-sm">
          <button onClick={() => setIsCreditsOpen(true)} className="flex items-center gap-2 text-brand-parchment/70 hover:text-brand-gold transition-colors"><CreditsIcon className="w-5 h-5" /> {t('footer_credits')}</button>
          <button onClick={() => setIsSupportOpen(true)} className="flex items-center gap-2 text-brand-parchment/70 hover:text-brand-gold transition-colors"><SupportIcon className="w-5 h-5" /> {t('footer_support')}</button>
          <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-brand-parchment/70 hover:text-brand-gold transition-colors"><DiscordIcon className="w-5 h-5" /> {t('footer_community')}</a>
        </div>
        <div className="absolute bottom-4 right-4 z-10 text-xs text-brand-parchment/50">
          v1.0.1
        </div>
      </div>
      
      <InfoModal isOpen={isCreditsOpen} onClose={() => setIsCreditsOpen(false)} titleKey="credits_title">
        <div className="space-y-4">
            <div>
                <h3 className="font-bold text-brand-gold">{t('credits_dev_team')}</h3>
                <p>{t('credits_dev_team_name')}</p>
            </div>
            <div>
                <h3 className="font-bold text-brand-gold">{t('credits_engine')}</h3>
                <p>{t('credits_engine_name')}</p>
            </div>
            <div>
                <h3 className="font-bold text-brand-gold">{t('credits_special_thanks')}</h3>
                <p>{t('credits_special_thanks_name')}</p>
            </div>
        </div>
      </InfoModal>

      <InfoModal isOpen={isSupportOpen} onClose={() => setIsSupportOpen(false)} titleKey="support_title">
        <div className="space-y-6 text-center">
            <p>{t('support_text')}</p>
            <div className="flex justify-center gap-4">
                 <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-brand-gold/80 text-brand-dark font-bold rounded-md hover:bg-brand-gold transition-colors">{t('support_join_discord')}</a>
                 <button onClick={() => alert('Forums not available yet')} className="px-6 py-2 bg-brand-parchment/80 text-brand-dark font-bold rounded-md hover:bg-brand-parchment transition-colors">{t('support_visit_forums')}</button>
            </div>
        </div>
      </InfoModal>
    </>
  );
};

export default TitleScreen;
import React, { useState, useEffect } from 'react';
import { HammerIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';

interface SplashScreenProps {
  onFinished: () => void;
}

const FADE_DURATION = 1500;
const DISPLAY_DURATION = 2000;

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinished }) => {
  const [stage, setStage] = useState(0); // 0: studio, 1: engine, 2: finished
  const [visible, setVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const sequence = async () => {
      // Stage 0: Show Studio Logo
      setVisible(true);
      await new Promise(resolve => setTimeout(resolve, DISPLAY_DURATION));
      setVisible(false);
      await new Promise(resolve => setTimeout(resolve, FADE_DURATION));
      setStage(1);

      // Stage 1: Show Engine Logo
      setVisible(true);
      await new Promise(resolve => setTimeout(resolve, DISPLAY_DURATION));
      setVisible(false);
      await new Promise(resolve => setTimeout(resolve, FADE_DURATION));
      setStage(2);
      
      // Stage 2: Finish
      onFinished();
    };

    sequence();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const content = [
    (
      <div className="flex flex-col items-center gap-4 text-brand-parchment">
        <HammerIcon className="w-20 h-20 text-brand-gold" />
        <h2 className="text-2xl font-cinzel tracking-widest">{t('splash_studio')}</h2>
      </div>
    ),
    (
      <div className="flex flex-col items-center gap-4 text-brand-parchment">
        <svg className="w-20 h-20 text-[#61DAFB]" xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -10.23174 23 20.46348" fill="currentColor">
            <title>React Logo</title>
            <circle cx="0" cy="0" r="2.05" />
            <g stroke="currentColor" strokeWidth="1" fill="none">
                <ellipse rx="11" ry="4.2"/>
                <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
            </g>
        </svg>
        <h2 className="text-2xl font-cinzel tracking-widest">{t('splash_engine')}</h2>
      </div>
    ),
  ];

  return (
    <div className="flex items-center justify-center w-screen h-screen bg-brand-dark font-lato">
      <div className={`transition-opacity duration-[${FADE_DURATION}ms] ${visible ? 'opacity-100' : 'opacity-0'}`}>
        {content[stage]}
      </div>
    </div>
  );
};

export default SplashScreen;

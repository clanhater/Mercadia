import React from 'react';

export const HammerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M14.54 9.46L12 12l-2.54-2.54a5.5 5.5 0 017.78 0l-2.7 2.7zM19 2l-5 5-4-4L2 11l4 4 5-5 4 4 4-8z" />
  </svg>
);

export const DiscordIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.2,2.2A21.1,21.1,0,0,0,14.8.3,23.3,23.3,0,0,0,12,0,23.3,23.3,0,0,0,9.2.3,21.1,21.1,0,0,0,3.8,2.2a21.6,21.6,0,0,0-3,14.9,18.7,18.7,0,0,0,6,4.6,15,15,0,0,0,1.4.6,13.3,13.3,0,0,0,2.1.8,11.5,11.5,0,0,0,2.5.3h.1a11.5,11.5,0,0,0,2.5-.3,13.3,13.3,0,0,0,2.1-.8,15,15,0,0,0,1.4-.6,18.7,18.7,0,0,0,6-4.6A21.6,21.6,0,0,0,20.2,2.2ZM8.2,15.2a2.6,2.6,0,0,1-2.2-1.2,2.6,2.6,0,0,1,1.2-3.4,2.6,2.6,0,0,1,3.4,1.2,2.6,2.6,0,0,1-1.2,3.4A2.6,2.6,0,0,1,8.2,15.2Zm7.6,0a2.6,2.6,0,0,1-3.4-1.2,2.6,2.6,0,0,1,1.2-3.4,2.6,2.6,0,0,1,3.4,1.2,2.6,2.6,0,0,1-1.2,3.4Z" />
  </svg>
);

export const SupportIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const CreditsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

export const SettingsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export const OrdersIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
  </svg>
);

export const AuctionsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M1 21h12v2H1zM3.47 18.26L2.06 16.85l7.07-7.07 1.41 1.41-7.07 7.07zM12.28 7.5l-2.12-2.12 6.36-6.36 2.12 2.12-6.36 6.36zm.71 5.66l-1.41-1.41 4.24-4.24 1.41 1.41-4.24 4.24zM11.5 19.5H8.5V11h3v8.5zM22 10l-6 6-1.41-1.41L20.59 9 18 6.41 19.41 5 22 7.59V10z"/>
  </svg>
);

export const ArrowLeftIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
);

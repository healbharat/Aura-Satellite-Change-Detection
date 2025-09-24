
import React from 'react';

const LogoIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-8 h-8 text-highlight"
  >
    <path
      fillRule="evenodd"
      d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z"
      clipRule="evenodd"
    />
    <path d="M12 2.25a.75.75 0 01.75.75v11.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75z" opacity="0.5"/>
  </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="bg-secondary/50 backdrop-blur-sm sticky top-0 z-50 animate-fade-in">
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LogoIcon />
          <h1 className="text-xl md:text-2xl font-bold text-light tracking-wider">
            Aura <span className="font-light text-accent">Change Detection</span>
          </h1>
        </div>
        <div className="flex items-center gap-4">
            <span className="text-sm text-accent hidden md:block">Monitoring the pulse of our planet</span>
        </div>
      </div>
    </header>
  );
};

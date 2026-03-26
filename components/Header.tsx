import React from 'react';
import { FileText, Moon } from 'lucide-react';
import { Language } from '../types';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  resetApp: () => void;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage, resetApp }) => {
  return (
    <header className="bg-pakGreen-900 text-white shadow-md print:hidden sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div 
          className="flex items-center space-x-3 cursor-pointer" 
          onClick={resetApp}
        >
          <div className="bg-white p-1.5 rounded-full">
            <Moon className="w-5 h-5 text-pakGreen-900 fill-pakGreen-900" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Paras Docs AI</h1>
            <p className="text-[10px] text-pakGreen-100 hidden sm:block uppercase tracking-widest">by Paras Photo State</p>
          </div>
        </div>

        <div className="flex items-center bg-pakGreen-800 rounded-lg p-1">
          <button
            onClick={() => setLanguage('en')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              language === 'en' 
                ? 'bg-white text-pakGreen-900 shadow-sm' 
                : 'text-pakGreen-100 hover:text-white'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage('ur')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              language === 'ur' 
                ? 'bg-white text-pakGreen-900 shadow-sm' 
                : 'text-pakGreen-100 hover:text-white'
            }`}
          >
            اردو
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
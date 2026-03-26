import React from 'react';
import { Language } from '../types';
import { Shield, Zap, FileCheck, Star } from 'lucide-react';

interface HeroProps {
  language: Language;
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ language, onStart }) => {
  return (
    <div className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/20">
              <span className="font-semibold text-pakGreen-600">Pro Version</span> is coming soon.{' '}
              <a href="#" className="font-semibold text-pakGreen-600">
                <span className="absolute inset-0" aria-hidden="true" />
                Waitlist <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
          <h1 className={`text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl ${language === 'ur' ? 'font-urdu' : ''}`}>
            {language === 'en' 
              ? 'Professional Documents in Minutes' 
              : 'منٹوں میں پیشہ ورانہ دستاویزات تیار کریں'}
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            {language === 'en'
              ? 'The AI-powered assistant for all your Pakistani legal, government, and municipal paperwork. Powered by Paras Photo State.'
              : 'آپ کے تمام پاکستانی قانونی، سرکاری اور بلدیاتی کاغذات کے لیے AI سے چلنے والا معاون۔ پارس فوٹو سٹیٹ کی طرف سے پیش کردہ۔'}
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <button
              onClick={onStart}
              className="rounded-md bg-pakGreen-600 px-6 py-3 text-lg font-semibold text-white shadow-sm hover:bg-pakGreen-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pakGreen-600 transition-all"
            >
              {language === 'en' ? 'Get Started' : 'شروع کریں'}
            </button>
            <a href="#features" className="text-sm font-semibold leading-6 text-gray-900">
              {language === 'en' ? 'Learn more' : 'مزید جانیں'} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div id="features" className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-gray-50">
            <div className="mb-4 rounded-lg bg-pakGreen-100 p-3">
              <Shield className="h-6 w-6 text-pakGreen-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Legally Formatted</h3>
            <p className="mt-2 text-sm text-gray-600">Documents designed to meet official Pakistani standards.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-gray-50">
            <div className="mb-4 rounded-lg bg-pakGreen-100 p-3">
              <Zap className="h-6 w-6 text-pakGreen-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Instant Generation</h3>
            <p className="mt-2 text-sm text-gray-600">Save hours of manual typing and formatting.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-gray-50">
            <div className="mb-4 rounded-lg bg-pakGreen-100 p-3">
              <FileCheck className="h-6 w-6 text-pakGreen-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Bilingual Support</h3>
            <p className="mt-2 text-sm text-gray-600">Generate documents in both English and Urdu seamlessly.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

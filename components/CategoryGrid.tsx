import React from 'react';
import { CATEGORIES } from '../constants';
import { DocumentCategory, Language } from '../types';
import * as Icons from 'lucide-react';

interface CategoryGridProps {
  onSelect: (category: DocumentCategory) => void;
  language: Language;
}

const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelect, language }) => {
  return (
    <div className="py-8 animate-fade-in">
      <h2 className={`text-2xl font-bold text-center text-gray-800 mb-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
        {language === 'en' ? 'Select a Sector' : 'شعبہ کا انتخاب کریں'}
      </h2>
      <p className="text-center text-gray-500 mb-8 max-w-2xl mx-auto px-4">
        {language === 'en' 
          ? 'Choose the relevant government or private sector for your document.'
          : 'اپنے دستاویز کے لیے متعلقہ سرکاری یا نجی شعبے کا انتخاب کریں۔'}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {CATEGORIES.map((cat) => {
          // Dynamic Icon loading
          const IconComponent = (Icons as any)[cat.icon] || Icons.FileText;

          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat)}
              className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 hover:border-pakGreen-200 transition-all duration-200 group text-center"
            >
              <div className="w-14 h-14 bg-pakGreen-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-pakGreen-100 transition-colors">
                <IconComponent className="w-7 h-7 text-pakGreen-600" />
              </div>
              <h3 className={`text-lg font-semibold text-gray-900 mb-2 ${language === 'ur' ? 'font-urdu text-xl' : ''}`}>
                {language === 'en' ? cat.title : cat.urduTitle}
              </h3>
              <p className="text-sm text-gray-500">
                {cat.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryGrid;
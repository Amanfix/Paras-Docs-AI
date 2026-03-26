import React from 'react';
import { DOCUMENTS } from '../constants';
import { DocumentCategory, DocumentType, Language } from '../types';
import { ArrowLeft, FileText, ChevronRight } from 'lucide-react';

interface DocumentSelectorProps {
  category: DocumentCategory;
  onSelect: (doc: DocumentType) => void;
  onBack: () => void;
  language: Language;
}

const DocumentSelector: React.FC<DocumentSelectorProps> = ({ category, onSelect, onBack, language }) => {
  const docs = DOCUMENTS.filter(d => d.categoryId === category.id);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button 
        onClick={onBack}
        className="flex items-center text-gray-500 hover:text-pakGreen-700 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        {language === 'en' ? 'Back to Categories' : 'واپس جائیں'}
      </button>

      <h2 className={`text-2xl font-bold text-gray-900 mb-6 flex items-center ${language === 'ur' ? 'flex-row-reverse font-urdu' : ''}`}>
        <span className="mx-2">{language === 'en' ? category.title : category.urduTitle}</span>
      </h2>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {docs.map((doc, index) => (
          <button
            key={doc.id}
            onClick={() => onSelect(doc)}
            className={`w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors text-left ${
              index !== docs.length - 1 ? 'border-b border-gray-100' : ''
            }`}
          >
            <div className={`flex items-start space-x-4 ${language === 'ur' ? 'flex-row-reverse space-x-reverse text-right w-full' : ''}`}>
              <div className="flex-shrink-0 mt-1">
                <FileText className="w-5 h-5 text-pakGreen-500" />
              </div>
              <div>
                <h3 className={`font-semibold text-gray-900 ${language === 'ur' ? 'font-urdu text-lg' : ''}`}>
                  {language === 'en' ? doc.title : doc.urduTitle}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {doc.description}
                </p>
              </div>
            </div>
            <ChevronRight className={`w-5 h-5 text-gray-300 ${language === 'ur' ? 'rotate-180' : ''}`} />
          </button>
        ))}
        {docs.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            No documents found for this category yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentSelector;
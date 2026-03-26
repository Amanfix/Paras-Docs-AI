import React, { useState } from 'react';
import { X, Send, MessageSquare } from 'lucide-react';
import { Language } from '../types';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose, language }) => {
  const [text, setText] = useState('');
  const [isSent, setIsSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call or processing
    setTimeout(() => {
      setIsSent(true);
      setTimeout(() => {
        setIsSent(false);
        setText('');
        onClose();
      }, 2500);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden relative transform transition-all scale-100">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="p-6">
          <div className="flex items-center mb-5">
            <div className="w-10 h-10 bg-pakGreen-100 rounded-full flex items-center justify-center mr-3">
              <MessageSquare className="w-5 h-5 text-pakGreen-600" />
            </div>
            <div>
              <h3 className={`text-lg font-bold text-gray-900 ${language === 'ur' ? 'font-urdu' : ''}`}>
                {language === 'en' ? 'Feedback & Suggestions' : 'رائے اور تجاویز'}
              </h3>
              <p className="text-xs text-gray-500">
                {language === 'en' ? 'Help us improve PakDocs AI' : 'پاک ڈاکس اے آئی کو بہتر بنانے میں مدد کریں'}
              </p>
            </div>
          </div>

          {isSent ? (
            <div className="text-center py-8 text-green-600 flex flex-col items-center animate-pulse">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <Send className="w-6 h-6 text-green-600" />
              </div>
              <p className={`font-medium text-lg ${language === 'ur' ? 'font-urdu' : ''}`}>
                {language === 'en' ? 'Thank you! Feedback sent.' : 'شکریہ! آپ کی رائے موصول ہو گئی ہے۔'}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className={`block text-sm font-medium text-gray-700 mb-1 ${language === 'ur' ? 'text-right font-urdu' : ''}`}>
                  {language === 'en' ? 'Message' : 'پیغام'}
                </label>
                <textarea
                  required
                  className={`w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pakGreen-500 focus:border-transparent outline-none min-h-[120px] resize-none ${language === 'ur' ? 'text-right font-urdu' : ''}`}
                  placeholder={language === 'en' ? 'Tell us about an issue or feature request...' : 'ہمیں کسی مسئلے یا نئی خصوصیت کے بارے میں بتائیں۔۔۔'}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-pakGreen-600 text-white font-medium py-2.5 rounded-lg hover:bg-pakGreen-700 transition-colors flex items-center justify-center shadow-md active:scale-[0.98]"
              >
                {language === 'en' ? 'Submit Feedback' : 'رائے جمع کروائیں'}
                <Send className={`w-4 h-4 ${language === 'ur' ? 'mr-2 rotate-180' : 'ml-2'}`} />
              </button>
              
              <p className="text-xs text-center text-gray-400 mt-4">
                {language === 'en' ? 'For urgent issues, please contact support.' : 'ہنگامی مسائل کے لیے سپورٹ سے رابطہ کریں۔'}
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;
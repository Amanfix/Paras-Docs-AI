import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import DocumentSelector from './components/DocumentSelector';
import SmartForm from './components/SmartForm';
import DocumentPreview from './components/DocumentPreview';
import FeedbackModal from './components/FeedbackModal';
import { DocumentCategory, DocumentType, Language, UserInputData } from './types';
import { generateDocument } from './services/geminiService';
import { MessageSquare, Phone } from 'lucide-react';

// App States: 'HOME' | 'CATEGORY_SELECT' | 'DOC_SELECT' | 'FORM' | 'PREVIEW'
type AppState = 'HOME' | 'CATEGORY_SELECT' | 'DOC_SELECT' | 'FORM' | 'PREVIEW';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [appState, setAppState] = useState<AppState>('HOME');
  
  const [selectedCategory, setSelectedCategory] = useState<DocumentCategory | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<DocumentType | null>(null);
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [showFeedback, setShowFeedback] = useState<boolean>(false);

  const resetApp = () => {
    setAppState('HOME');
    setSelectedCategory(null);
    setSelectedDoc(null);
    setGeneratedContent('');
  };

  const handleCategorySelect = (category: DocumentCategory) => {
    setSelectedCategory(category);
    setAppState('DOC_SELECT');
  };

  const handleDocSelect = (doc: DocumentType) => {
    setSelectedDoc(doc);
    setAppState('FORM');
  };

  const handleFormSubmit = async (data: UserInputData) => {
    if (!selectedDoc) return;
    
    setIsGenerating(true);
    try {
      const content = await generateDocument(selectedDoc, data, language);
      setGeneratedContent(content);
      setAppState('PREVIEW');
    } catch (error) {
      alert("Error generating document. Please ensure your API Key is valid and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header 
        language={language} 
        setLanguage={setLanguage} 
        resetApp={resetApp} 
      />

      <main className="flex-grow">
        {appState === 'HOME' && (
          <Hero 
            language={language} 
            onStart={() => setAppState('CATEGORY_SELECT')} 
          />
        )}

        {appState === 'CATEGORY_SELECT' && (
          <CategoryGrid 
            onSelect={handleCategorySelect} 
            language={language} 
          />
        )}

        {appState === 'DOC_SELECT' && selectedCategory && (
          <DocumentSelector 
            category={selectedCategory}
            onSelect={handleDocSelect}
            onBack={() => setAppState('CATEGORY_SELECT')}
            language={language}
          />
        )}

        {appState === 'FORM' && selectedDoc && (
          <SmartForm 
            documentType={selectedDoc}
            onSubmit={handleFormSubmit}
            onBack={() => setAppState('DOC_SELECT')}
            language={language}
            isGenerating={isGenerating}
          />
        )}

        {appState === 'PREVIEW' && (
          <DocumentPreview 
            content={generatedContent}
            onBack={() => setAppState('FORM')}
            language={language}
          />
        )}
      </main>

      <footer className="bg-gray-100 py-6 border-t border-gray-200 print:hidden mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Paras Docs AI. Powered by Paras Photo State. Not legal advice.
          </p>
          
          <button
            onClick={() => setShowFeedback(true)}
            className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-pakGreen-700 hover:text-pakGreen-800 hover:bg-gray-50 hover:border-pakGreen-200 font-medium transition-all shadow-sm"
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            {language === 'en' ? 'Report Issue / Feedback' : 'مسئلہ رپورٹ کریں / رائے دیں'}
          </button>
        </div>
      </footer>

      <FeedbackModal 
        isOpen={showFeedback} 
        onClose={() => setShowFeedback(false)} 
        language={language} 
      />

      {/* Floating WhatsApp Icon */}
      <a
        href="https://wa.me/923000000000" // Placeholder, user can update with real number
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center"
        title="Contact on WhatsApp"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
};

export default App;
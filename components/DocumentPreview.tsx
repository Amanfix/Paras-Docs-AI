
import React from 'react';
import { ArrowLeft, Printer, Copy, Check, Download } from 'lucide-react';
import { Language } from '../types';

interface DocumentPreviewProps {
  content: string; // HTML string
  onBack: () => void;
  language: Language;
}

const DocumentPreview: React.FC<DocumentPreviewProps> = ({ content, onBack, language }) => {
  const [copied, setCopied] = React.useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = () => {
    // We need to copy the text content, not the HTML structure for most users, 
    // but preserving format is tricky in clipboard.
    // Let's try to copy the innerText of the print area.
    const printArea = document.getElementById('print-area');
    if (printArea) {
      navigator.clipboard.writeText(printArea.innerText).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4 print:hidden">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-500 hover:text-pakGreen-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          {language === 'en' ? 'Create Another' : 'نیا مسودہ'}
        </button>

        <div className="flex flex-wrap justify-center sm:justify-end gap-3">
          <button
            onClick={handleCopy}
            className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium shadow-sm transition-colors"
          >
            {copied ? <Check className="w-4 h-4 mr-2 text-green-600" /> : <Copy className="w-4 h-4 mr-2" />}
            {language === 'en' ? (copied ? 'Copied' : 'Copy Text') : (copied ? 'کاپی کر لیا' : 'کاپی')}
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium shadow-sm transition-colors"
          >
            <Printer className="w-4 h-4 mr-2" />
            {language === 'en' ? 'Print' : 'پرنٹ'}
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center px-4 py-2 bg-pakGreen-600 rounded-lg text-white hover:bg-pakGreen-700 font-medium shadow-md transition-colors"
          >
            <Download className="w-4 h-4 mr-2" />
            {language === 'en' ? 'Download PDF' : 'پی ڈی ایف ڈاؤنلوڈ'}
          </button>
        </div>
      </div>

      {/* A4 Preview Container */}
      <div className="overflow-x-auto pb-10 bg-gray-100/50 p-4 rounded-xl print:p-0 print:bg-white print:overflow-visible">
        <div 
          id="print-area"
          className="bg-white shadow-xl mx-auto p-[20mm] min-h-[297mm] w-[210mm] text-black print:shadow-none print:w-full print:h-auto"
          style={{ 
            fontFamily: language === 'ur' ? '"Noto Nastaliq Urdu", serif' : 'serif',
            fontSize: language === 'ur' ? '14pt' : '12pt',
            lineHeight: language === 'ur' ? '2.2' : '1.6'
          }}
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </div>
  );
};

export default DocumentPreview;

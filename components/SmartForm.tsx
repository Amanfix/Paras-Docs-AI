
import React, { useState } from 'react';
import { FORM_FIELDS_REGISTRY } from '../constants';
import { DocumentType, Language, UserInputData } from '../types';
import { ArrowLeft, Loader2, Sparkles, AlertCircle } from 'lucide-react';

interface SmartFormProps {
  documentType: DocumentType;
  onSubmit: (data: UserInputData) => void;
  onBack: () => void;
  language: Language;
  isGenerating: boolean;
}

const SmartForm: React.FC<SmartFormProps> = ({ documentType, onSubmit, onBack, language, isGenerating }) => {
  const [formData, setFormData] = useState<UserInputData>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Helper to format CNIC as 00000-0000000-0
  const formatCNIC = (value: string) => {
    // Remove non-digits and limit to 13 digits
    const digits = value.replace(/\D/g, '').slice(0, 13);
    
    if (digits.length <= 5) return digits;
    if (digits.length <= 12) return `${digits.slice(0, 5)}-${digits.slice(5)}`;
    return `${digits.slice(0, 5)}-${digits.slice(5, 12)}-${digits.slice(12)}`;
  };

  const handleChange = (key: string, value: string, type: string) => {
    let newValue = value;

    // Auto-format CNIC fields
    if (key.toLowerCase().includes('cnic')) {
      newValue = formatCNIC(value);
    }

    setFormData(prev => ({ ...prev, [key]: newValue }));

    // Clear error when user types
    if (errors[key]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[key];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    const cnicRegex = /^\d{5}-\d{7}-\d{1}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Updated Phone Regex to support landlines (e.g. 0423...) and mobiles (0300...)
    // Length: 10 to 11 digits, starting with 0
    const phoneRegex = /^0\d{9,10}$/; 
    const yearRegex = /^(19|20)\d{2}$/; // 1900-2099

    documentType.requiredFields.forEach(fieldKey => {
      const value = formData[fieldKey]?.trim();
      const fieldDef = FORM_FIELDS_REGISTRY[fieldKey];
      
      // 1. Required Check
      if (!value) {
        newErrors[fieldKey] = language === 'en' 
          ? 'This field is required.' 
          : 'یہ خانہ پُر کرنا ضروری ہے۔';
        return;
      }

      // 2. Strict CNIC Validation
      if (fieldKey.toLowerCase().includes('cnic')) {
        if (!cnicRegex.test(value)) {
          newErrors[fieldKey] = language === 'en' 
            ? 'Invalid format. Use 35202-1234567-1' 
            : 'غلط فارمیٹ (35202-1234567-1)';
        }
      }

      // 3. Name Length Validation (min 3 chars)
      if (fieldKey.toLowerCase().endsWith('name') && !fieldKey.toLowerCase().includes('department')) {
        if (value.length < 3) {
           newErrors[fieldKey] = language === 'en' 
             ? 'Name must be at least 3 characters.' 
             : 'نام کم از کم 3 حروف پر مشتمل ہونا چاہیے۔';
        }
      }

      // 4. Address/Details Length
      if (fieldKey === 'address') {
         if (value.length < 5) {
            newErrors[fieldKey] = language === 'en' ? 'Address is too short.' : 'پتہ بہت مختصر ہے۔';
         }
      }
      if (fieldKey === 'details' || fieldKey === 'propertyDetails') {
         if (value.length < 10) {
            newErrors[fieldKey] = language === 'en' ? 'Please provide more details (min 10 chars).' : 'براہ کرم مزید تفصیلات فراہم کریں (کم از کم 10 حروف)۔';
         }
      }

      // 5. IMEI Validation
      if (fieldKey === 'imei') {
          const cleanImei = value.replace(/[-\s]/g, '');
          if (!/^\d{15}$/.test(cleanImei)) {
              newErrors[fieldKey] = language === 'en' ? 'IMEI must be 15 digits.' : 'آئی ایم ای آئی 15 ہندسوں کا ہونا چاہیے۔';
          }
      }

      // 6. Email Validation
      if (fieldKey.toLowerCase().includes('email')) {
        if (!emailRegex.test(value)) {
           newErrors[fieldKey] = language === 'en' 
            ? 'Invalid email address.' 
            : 'غلط ای میل ایڈریس۔';
        }
      }

      // 7. Phone/Mobile Validation
      if (fieldKey.toLowerCase().includes('phone') || fieldKey.toLowerCase().includes('mobile') || fieldKey.toLowerCase().includes('contact')) {
         const cleanPhone = value.replace(/-/g, '').replace(/\s/g, '');
         if (!phoneRegex.test(cleanPhone)) {
            newErrors[fieldKey] = language === 'en'
              ? 'Invalid phone number (e.g., 03001234567)'
              : 'غلط فون نمبر (مثلاً 03001234567)';
         }
      }

      // 8. Year Validation
      if (fieldKey === 'passingYear') {
          if (!yearRegex.test(value)) {
              newErrors[fieldKey] = language === 'en' ? 'Enter a valid year (e.g., 2023)' : 'درست سال درج کریں (مثلاً 2023)';
          }
      }
      
      // 9. Numeric checks for Salary/Amount/Reading
      if (fieldDef?.type === 'number') {
          if (isNaN(Number(value))) {
             newErrors[fieldKey] = language === 'en' ? 'Must be a number' : 'نمبر ہونا چاہیے';
          } else if (Number(value) < 0) {
             newErrors[fieldKey] = language === 'en' ? 'Cannot be negative' : 'منفی نہیں ہو سکتا';
          }
      }

      // 10. Date Logical Validation
      if (fieldDef?.type === 'date') {
        const dateVal = new Date(value);
        const now = new Date();
        now.setHours(0,0,0,0);
        
        if (isNaN(dateVal.getTime())) {
             newErrors[fieldKey] = language === 'en' ? 'Invalid date.' : 'غلط تاریخ۔';
        } else {
             // Past dates required for specific events
             if (['birthDate', 'deathDate', 'incidentDate', 'marriageDate', 'passingYear'].includes(fieldKey)) {
                if (dateVal > now) {
                    newErrors[fieldKey] = language === 'en' ? 'Date cannot be in the future.' : 'تاریخ مستقبل کی نہیں ہو سکتی۔';
                }
             }
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  // Get specific fields for this doc
  const fields = documentType.requiredFields.map(key => FORM_FIELDS_REGISTRY[key]).filter(Boolean);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <button 
        onClick={onBack}
        className="flex items-center text-gray-500 hover:text-pakGreen-700 mb-6 transition-colors"
        disabled={isGenerating}
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        {language === 'en' ? 'Back' : 'واپس'}
      </button>

      <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
        <div className="bg-pakGreen-50 p-6 border-b border-pakGreen-100">
          <h2 className={`text-xl font-bold text-pakGreen-900 ${language === 'ur' ? 'font-urdu text-right' : ''}`}>
            {language === 'en' ? `Drafting: ${documentType.title}` : `مسودہ: ${documentType.urduTitle}`}
          </h2>
          <p className={`text-sm text-pakGreen-700 mt-2 ${language === 'ur' ? 'text-right' : ''}`}>
            {language === 'en' 
              ? 'Fill in the details below. Our AI will handle the official formatting and tone.'
              : 'نیچے دی گئی تفصیلات پُر کریں۔ ہمارا اے آئی خودکار طور پر سرکاری فارمیٹنگ کرے گا۔'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6" noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fields.map((field) => {
              const isTextArea = field.type === 'textarea';
              const isFullWidth = isTextArea || field.key === 'address' || field.key === 'details' || field.key === 'propertyDetails';
              const hasError = !!errors[field.key];
              
              return (
                <div key={field.key} className={isFullWidth ? 'md:col-span-2' : ''}>
                  <label 
                    className={`block text-sm font-medium mb-1 ${
                      hasError ? 'text-red-600' : 'text-gray-700'
                    } ${language === 'ur' ? 'text-right font-urdu text-base' : ''}`}
                  >
                    {language === 'en' ? field.label : field.urduLabel} <span className="text-red-500">*</span>
                  </label>
                  
                  {field.type === 'select' && field.options ? (
                    <select
                      className={`w-full rounded-md border p-2 h-10 ${
                        hasError 
                          ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
                          : 'border-gray-300 focus:border-pakGreen-500 focus:ring-pakGreen-500'
                      } ${language === 'ur' ? 'text-right font-urdu' : ''}`}
                      value={formData[field.key] || ''}
                      onChange={(e) => handleChange(field.key, e.target.value, field.type)}
                    >
                      <option value="">{language === 'en' ? 'Select an option' : 'منتخب کریں'}</option>
                      {field.options.map(opt => (
                        <option key={opt.value} value={opt.value}>
                          {language === 'en' ? opt.label : opt.urduLabel}
                        </option>
                      ))}
                    </select>
                  ) : isTextArea ? (
                    <textarea
                      rows={4}
                      className={`w-full rounded-md border p-2 ${
                        hasError 
                          ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
                          : 'border-gray-300 focus:border-pakGreen-500 focus:ring-pakGreen-500'
                      } ${language === 'ur' ? 'text-right font-urdu' : ''}`}
                      placeholder={language === 'en' ? field.placeholder : field.urduPlaceholder}
                      value={formData[field.key] || ''}
                      onChange={(e) => handleChange(field.key, e.target.value, field.type)}
                    />
                  ) : (
                    <input
                      type={field.type}
                      className={`w-full rounded-md border p-2 h-10 ${
                        hasError 
                          ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
                          : 'border-gray-300 focus:border-pakGreen-500 focus:ring-pakGreen-500'
                      } ${language === 'ur' ? 'text-right font-urdu' : ''}`}
                      placeholder={language === 'en' ? field.placeholder : field.urduPlaceholder}
                      value={formData[field.key] || ''}
                      onChange={(e) => handleChange(field.key, e.target.value, field.type)}
                      maxLength={field.key.toLowerCase().includes('cnic') ? 15 : undefined}
                    />
                  )}
                  
                  {hasError && (
                    <div className={`mt-1 text-xs text-red-600 flex items-center ${language === 'ur' ? 'flex-row-reverse' : ''}`}>
                      <AlertCircle className="w-3 h-3 mr-1 ml-0.5" />
                      <span>{errors[field.key]}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <button
              type="submit"
              disabled={isGenerating}
              className={`
                flex items-center justify-center px-6 py-3 rounded-lg text-white font-medium shadow-md transition-all
                ${isGenerating ? 'bg-pakGreen-400 cursor-not-allowed' : 'bg-pakGreen-600 hover:bg-pakGreen-700 active:scale-95'}
              `}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  {language === 'en' ? 'Generating...' : 'تیار ہو رہا ہے...'}
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  {language === 'en' ? 'Generate Document' : 'دستاویز تیار کریں'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SmartForm;

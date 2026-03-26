
export interface DocumentCategory {
  id: string;
  title: string;
  urduTitle: string;
  icon: string;
  description: string;
}

export interface DocumentType {
  id: string;
  categoryId: string;
  title: string;
  urduTitle: string;
  description: string;
  requiredFields: string[]; // List of field keys
  promptContext: string; // Specific instruction for the AI about this doc
}

export interface FormField {
  key: string;
  label: string;
  urduLabel: string;
  placeholder: string;
  urduPlaceholder: string;
  type: 'text' | 'date' | 'textarea' | 'number' | 'select';
  options?: { value: string; label: string; urduLabel: string }[];
}

export interface UserInputData {
  [key: string]: string;
}

export type Language = 'en' | 'ur';

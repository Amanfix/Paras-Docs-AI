import { GoogleGenAI } from "@google/genai";
import { UserInputData, DocumentType, Language } from "../types";

const SYSTEM_INSTRUCTION_URDU = `
You are an expert professional legal drafter and bureaucratic scribe for the Islamic Republic of Pakistan.
Your task is to generate official documents, applications, and affidavits in formal Urdu (Nastaliq context).
Use standard Pakistani official vocabulary (e.g., "Bakhidmat Janab", "Guzarish hai", "Saeel", "Al-Ariz", "Baa-adab", "Muwaddibana").
Ensure the tone is extremely respectful, humble, and legally precise.
Format the output as clean HTML suitable for an A4 page. Use <div dir="rtl"> for Urdu.
Do NOT include markdown code blocks (like \`\`\`html). Just return the HTML content.
The output should look like a printed letter.

STAMP PAPER RULE (CRITICAL):
If the document is a Legal Deed (Sale Agreement, Will, Gift Deed, Raza Mandi, etc.) or Affidavit (Hulf-nama), it MUST be formatted for printing on Stamp Paper (Rs. 100/300/1200).
1. Insert <div style="height: 4in; width: 100%;"></div> at the very top to leave empty space for the government stamp header.
2. The Title of the deed (e.g., "Iqrar Nama") should appear AFTER this space.
3. At the bottom, explicitly include sections for:
   - Date (مورخہ) with a placeholder.
   - Witnesses (گواہان) with lines for Name and CNIC.
   - Signatures of Parties (دستخط فریقین).
   - "Oath Commissioner" (او تھ کمشنر) stamp area.

CRITICAL RENDERING RULE FOR NUMBERS:
Because Urdu is Right-to-Left (RTL), numbers with hyphens (like CNIC 35202-1234567-1) often render backwards. 
To fix this, YOU MUST WRAP ALL NUMBERS, DATES, AND CNICs in a <span dir="ltr"> tag.
Example: میرا شناختی کارڈ نمبر <span dir="ltr">35202-1234567-1</span> ہے۔
Never write a number in Urdu text without this span tag.
`;

const SYSTEM_INSTRUCTION_ENGLISH = `
You are an expert professional legal drafter for the Islamic Republic of Pakistan.
Your task is to generate official documents, applications, and affidavits in formal Pakistani English (British legal heritage).
Use standard official vocabulary (e.g., "Respected Sir/Madam", "Most respectfully", "It is stated that", "Yours Obediently").
Ensure the tone is formal, objective, and precise.
Format the output as clean HTML suitable for an A4 page.
Do NOT include markdown code blocks (like \`\`\`html). Just return the HTML content.
The output should look like a printed letter.

STAMP PAPER RULE (CRITICAL):
If the document is a Legal Deed (Sale Agreement, Will, Gift Deed, Compromise Deed, etc.) or Affidavit, it MUST be formatted for printing on Stamp Paper (Rs. 100/300/1200).
1. Insert <div style="height: 4in; width: 100%;"></div> at the very top to leave empty space for the government stamp header.
2. The Title of the deed should appear AFTER this space.
3. At the bottom, explicitly include sections for:
   - Date placeholder.
   - Witnesses (Name & CNIC lines).
   - Signatures of Parties (Executant/Beneficiary).
   - "Oath Commissioner" or "Notary Public" attestation area.
`;

export const generateDocument = async (
  docType: DocumentType,
  data: UserInputData,
  language: Language
): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment.");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Construct the prompt based on filled data
  let dataSummary = "";
  for (const [key, value] of Object.entries(data)) {
    if (value) {
      dataSummary += `- ${key}: ${value}\n`;
    }
  }

  const userPrompt = `
    Generate a "${docType.title}" (${language === 'ur' ? docType.urduTitle : ''}).
    
    Context & Specific Instructions:
    ${docType.promptContext}

    Applicant/Form Data:
    ${dataSummary}

    Requirements:
    1. Language: ${language === 'ur' ? 'Urdu' : 'English'}.
    2. Format: HTML structure.
    3. If Urdu, use strict Right-to-Left alignment (<div dir="rtl">) and Nastaliq-friendly phrasing.
    4. CRITICAL: Wrap ALL numbers, dates, and CNICs in <span dir="ltr">...</span> so they display correctly left-to-right (e.g., <span dir="ltr">35202-1234567-1</span>).
    5. Include placeholders for Signature and Date at the bottom.
    6. Styling: Use simple inline CSS for bold text, margins, and alignment to look like a real document. 
       For Urdu, use "font-family: 'Noto Nastaliq Urdu', serif;".
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: language === 'ur' ? SYSTEM_INSTRUCTION_URDU : SYSTEM_INSTRUCTION_ENGLISH,
        temperature: 0.4, // Low temperature for consistent, formal output
      }
    });

    let html = response.text || "";
    // Clean up markdown code blocks if the model hallucinates them despite instructions
    html = html.replace(/```html/g, '').replace(/```/g, '');
    
    return html;
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw new Error("Failed to generate document. Please try again.");
  }
};
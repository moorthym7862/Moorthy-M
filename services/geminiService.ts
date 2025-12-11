import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

const processFileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      let result = reader.result as string;
      // Remove the Data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const analyzeMedicalReport = async (file: File): Promise<AnalysisResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const base64Data = await processFileToBase64(file);

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      summary: {
        type: Type.STRING,
        description: "A simple 3-4 sentence summary of the report in plain English, suitable for a 6th grader.",
      },
      terms: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            term: { type: Type.STRING },
            definition: { type: Type.STRING, description: "Simple explanation of the term." }
          },
          required: ["term", "definition"]
        }
      },
      findings: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING },
            status: { 
                type: Type.STRING, 
                enum: ["normal", "warning", "critical"],
                description: "Classify the finding based on medical norms."
            }
          },
          required: ["description", "status"]
        }
      },
      questions: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "List 5-7 questions the patient should ask their doctor."
      },
      isEmergency: {
        type: Type.BOOLEAN,
        description: "True if there are critical life-threatening values."
      },
      isInfectious: {
        type: Type.BOOLEAN,
        description: "True if contagious diseases like COVID, TB, or Flu are detected."
      }
    },
    required: ["summary", "terms", "findings", "questions", "isEmergency", "isInfectious"]
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash', // Using flash for speed, 3-pro-preview is also valid for deeper reasoning
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: file.type,
              data: base64Data
            }
          },
          {
            text: `Analyze this medical report image. Identify all medical terms, findings, and values. 
            Act as a compassionate medical assistant. 
            Simplify everything into plain English. 
            Highlight critical values immediately.`
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        systemInstruction: "You are MediClear, an empathetic medical AI assistant helping patients understand their reports. Be precise but very simple in language."
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AnalysisResult;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};

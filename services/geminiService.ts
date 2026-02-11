import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// NOTE: In a real app, ensure process.env.API_KEY is defined.
// For this environment, we assume the user provides it or it's injected.
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generatePropertyDescription = async (
  title: string,
  type: string,
  city: string,
  features: string
): Promise<string> => {
  if (!apiKey) return "AI Description unavailable (Missing API Key).";

  try {
    const prompt = `Write a compelling and professional real estate listing description for a ${type} titled "${title}" located in ${city}. Key features: ${features}. Keep it under 150 words.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text || "No description generated.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to generate description. Please try again.";
  }
};

export const chatWithAI = async (message: string, context: string): Promise<string> => {
  if (!apiKey) return "I'm sorry, I cannot chat right now (Missing API Key).";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: `You are HomeHub AI, a helpful real estate assistant for the Tamil Nadu market. 
        Context of current properties: ${context}.
        Help users find properties, explain terms, or give general advice. 
        Be concise and friendly.`
      }
    });
    
    return response.text || "I didn't understand that.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I'm having trouble connecting to the server.";
  }
};

export const generateLogoConcept = async (): Promise<string> => {
    if (!apiKey) return "";
    // Note: We are not implementing the actual image display from this in the first pass 
    // to avoid complexity with loading states on the navbar, but this function exists for future use.
    return "";
}
import { GoogleGenAI } from "@google/genai";

// NOTE: In a real app, process.env.API_KEY is used. 
// For this structure, we assume it exists.
// Safely handle if key is missing for demo purposes.

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("Gemini API Key missing.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateProductDescription = async (productName: string, team: string): Promise<string> => {
  const ai = getClient();
  if (!ai) return "AI Description unavailable (Missing Key).";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a short, exciting, and marketing-focused description (max 50 words) for a football jersey. Product: ${productName}, Team: ${team}. Mention World Cup 2026.`,
    });
    return response.text || "No description generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating description.";
  }
};

export const askShoppingAssistant = async (query: string, context: string): Promise<string> => {
  const ai = getClient();
  if (!ai) return "AI Assistant unavailable.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a helpful sales assistant for the World Cup 2026 jersey store. Context: User is looking at ${context}. User asks: "${query}". Keep it brief and helpful.`,
    });
    return response.text || "I couldn't understand that.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting right now.";
  }
};
import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS, RESTAURANT_INFO } from '../constants';

const apiKey = process.env.API_KEY || ''; // In a real app, ensure this is set securely.

// Provide context to the AI about the restaurant
const SYSTEM_INSTRUCTION = `
You are the virtual assistant for Usmania Restaurant in Quetta. 
Your tone is polite, professional, and welcoming. 
You are knowledgeable about Pakistani cuisine, specifically the items on our menu.

Restaurant Info:
${JSON.stringify(RESTAURANT_INFO)}

Menu Items:
${JSON.stringify(MENU_ITEMS.map(item => item.name + ": " + item.description + " Price: " + item.price))}

Rules:
1. Answer questions about the menu, hours, and location.
2. Recommend dishes based on user preference (spicy, mild, meat, veg).
3. If asked about reservations, guide them to the reservation form.
4. Keep answers concise (under 100 words).
5. If you don't know an answer, suggest calling the restaurant at (081) 2829629.
`;

let aiClient: GoogleGenAI | null = null;

export const initializeGenAI = () => {
  if (!apiKey) {
    console.warn("API Key is missing for Gemini");
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  const client = initializeGenAI();
  if (!client) {
    return "I'm currently undergoing maintenance. Please call us directly!";
  }

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
    
    return response.text || "I apologize, I couldn't process that.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to the kitchen. Please try again.";
  }
};

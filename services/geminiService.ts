
import { GoogleGenAI } from "@google/genai";
import { FoodItem } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const getMealSuggestion = async (prompt: string, menu: FoodItem[]): Promise<string> => {
  try {
    const menuString = menu.map(item => `${item.name}: ${item.description}`).join('\n');
    
    const fullPrompt = `You are a helpful food recommender for a restaurant. A customer asks: "${prompt}".
Based on the following menu, suggest ONE single dish that best fits their request. 
Respond with only the exact name of the dish from the menu and nothing else.

MENU:
${menuString}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
    });
    
    const suggestedDishName = response.text.trim();

    // Verify the suggestion is actually on the menu
    const isValidSuggestion = menu.some(item => item.name.toLowerCase() === suggestedDishName.toLowerCase());

    if (isValidSuggestion) {
      return suggestedDishName;
    } else {
        // Fallback if Gemini hallucinates a dish not on the menu
        return "I'm not sure, but our Butter Chicken is always a popular choice!";
    }

  } catch (error) {
    console.error("Error getting meal suggestion from Gemini:", error);
    return "Sorry, I couldn't come up with a suggestion right now. Please browse our menu!";
  }
};

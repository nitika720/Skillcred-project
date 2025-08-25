import { GoogleGenAI, Type } from "@google/genai";
import type { Product } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Uses Gemini to find products matching a natural language query.
 * @param query The user's search query.
 * @param products The list of available products.
 * @returns A promise that resolves to an array of product names.
 */
export const getSearchResults = async (query: string, products: Product[]): Promise<string[]> => {
  const prompt = `
    You are an intelligent e-commerce product search AI.
    Your task is to analyze the user's search query and the provided product data to find matching items.
    The user might specify criteria like color, product type, style, or price ranges (e.g., "under $100", "over $50", "between $50 and $150").
    Carefully evaluate each product against all criteria in the user's query.

    Return ONLY a JSON array of the "name" values for products that match the query.
    The response must be a valid JSON array of strings.
    If no products match the query, return an empty JSON array [].
    Do not add any explanations, introductory text, or markdown formatting around the JSON output.
    
    User Query: "${query}"
    
    Product Data (JSON):
    ${JSON.stringify(products.map(({ id, ...rest }) => rest), null, 2)}
  `;

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.STRING,
                    description: "The name of a product that matches the user's query."
                }
            }
        }
    });

    const jsonText = response.text.trim();
    const matchedNames = JSON.parse(jsonText);
    
    if (Array.isArray(matchedNames) && matchedNames.every(item => typeof item === 'string')) {
      return matchedNames;
    }
    return [];

  } catch (error) {
    console.error("Error calling Gemini API for search:", error);
    throw new Error("Failed to get search results from AI.");
  }
};

/**
 * Gets a conversational response from the AI chatbot.
 * @param userMessage The user's message to the chatbot.
 * @param products The list of available products for context.
 * @returns A promise that resolves to the bot's text response.
 */
export const getChatResponse = async (userMessage: string, products: Product[]): Promise<string> => {
    const prompt = `
        You are a friendly and helpful e-commerce chatbot for 'AI-Powered Style Store'.
        Your goal is to assist users with their questions about products, styles, or our store.
        Keep your answers concise, friendly, and helpful.
        You can also provide shopping advice.
        Here is some context about available products: ${JSON.stringify(products.map(({ id, ...rest }) => rest))}
        
        User's question: "${userMessage}"
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API for chat:", error);
        return "Sorry, I'm having a little trouble thinking right now. Please try again in a moment.";
    }
};
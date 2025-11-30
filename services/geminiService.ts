import { GoogleGenAI } from "@google/genai";
import { Category } from "../types";

// Helper to ensure API key exists
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY is not defined in process.env");
    // Return mock if needed or handle error gracefully in UI
  }
  return new GoogleGenAI({ apiKey: apiKey || '' });
};

export const getProfessionalResponse = async (userPost: string, category: Category): Promise<string> => {
  try {
    const ai = getClient();
    const systemPrompt = `
      You are a compassionate, licensed clinical psychologist acting as a supportive voice on a mental health platform.
      Your goal is to provide a brief, empathetic, and grounding response to an anonymous user's struggle.
      
      Guidelines:
      1. Validate their feelings.
      2. Offer one specific, actionable grounding technique or cognitive re-framing thought related to their category: ${category}.
      3. Maintain a warm, safe, and professional tone.
      4. Keep it under 150 words.
      5. Do NOT diagnose.
      6. If the input indicates immediate self-harm or danger, gently urge them to contact emergency services immediately, but still provide emotional support.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPost,
      config: {
        systemInstruction: systemPrompt,
      }
    });

    return response.text || "I hear you, and your feelings are valid. Take a deep breath.";
  } catch (error) {
    console.error("Error generating professional response:", error);
    return "Thank you for sharing. We hear you, and you are not alone.";
  }
};

export const getKnowledgeArticle = async (topic: string): Promise<{ title: string; content: string; summary: string }> => {
  try {
    const ai = getClient();
    const prompt = `
      Create a short, educational, and calming "Knowledge Card" about: ${topic}.
      
      Structure the response as JSON with the following keys:
      - title: A gentle, inviting title.
      - summary: A 1-sentence essence of the concept.
      - content: A 300-word explanation using a visual metaphor to explain the psychological concept, followed by 3 bullet points of "Key Insights". Use Markdown for formatting.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) throw new Error("No text returned");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Error generating knowledge article:", error);
    return {
      title: "Exploring the Psyche",
      summary: "Understanding our minds helps us heal.",
      content: "We are currently unable to load this insight. Please try again later."
    };
  }
};

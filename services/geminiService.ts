
import { GoogleGenAI, Type } from "@google/genai";
import { Flashcard } from '../types';

// Initialize the client with the environment variable
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateFlashcards = async (topic: string): Promise<Flashcard[]> => {
    const model = 'gemini-2.5-flash';
    
    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: `Generate 5-10 high-quality flashcards for the topic: "${topic}". Each flashcard should have a clear question and a concise answer.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        flashcards: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    question: { type: Type.STRING },
                                    answer: { type: Type.STRING }
                                },
                                required: ["question", "answer"]
                            }
                        }
                    },
                    required: ["flashcards"]
                }
            }
        });

        if (response.text) {
             const jsonResponse = JSON.parse(response.text);
             return jsonResponse.flashcards || [];
        }
        return [];

    } catch (error) {
        console.error("Error generating flashcards:", error);
        throw new Error("Failed to generate flashcards. Please check the system configuration.");
    }
};

export const generateNotes = async (content: string): Promise<string> => {
    const model = 'gemini-2.5-flash';

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: `Summarize the following content into clear, concise, well-structured notes. Use markdown for formatting, including headings, bullet points, and bold text for key terms:\n\n${content}`
        });
        return response.text || "No notes generated.";
    } catch (error) {
        console.error("Error generating notes:", error);
        throw new Error("Failed to generate notes. Please check the system configuration.");
    }
};

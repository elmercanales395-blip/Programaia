import { GoogleGenAI, Type } from "@google/genai";
import { Task, Note } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const getDailyFlowSuggestion = async (tasks: Task[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Analyze these tasks and suggest the best one to start with for a "Deep Work" session. 
              Consider priority, deadlines, and complexity.
              
              Tasks: ${JSON.stringify(tasks)}
              
              Return a concise, motivating suggestion (max 2 sentences).`
            }
          ]
        }
      ],
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text || "Focus on your most urgent task to build momentum.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Stay focused and prioritize your most impactful work.";
  }
};

export const summarizeNote = async (note: Note) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Summarize this note into 3 key bullet points:
              
              Title: ${note.title}
              Content: ${note.content}`
            }
          ]
        }
      ]
    });

    return response.text || "No summary available.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to generate summary.";
  }
};

export const categorizeNote = async (content: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Suggest 3 relevant tags for this note content:
              
              Content: ${content}`
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    return JSON.parse(response.text || "[]") as string[];
  } catch (error) {
    console.error("Gemini Error:", error);
    return [];
  }
};

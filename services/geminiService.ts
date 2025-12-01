import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ExperimentData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const experimentSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING },
    title: { type: Type.STRING },
    items: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          name: { type: Type.STRING },
          type: { type: Type.STRING, enum: ['equipment', 'chemical'] },
          description: { type: Type.STRING, description: "Detailed explanation in Chinese." },
          icon: { type: Type.STRING, description: "A single emoji representing this item." }
        },
        required: ["id", "name", "type", "description", "icon"]
      }
    },
    distractorItems: {
      type: Type.ARRAY,
      description: "Items that are NOT needed for this experiment but look similar, to test the student.",
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          name: { type: Type.STRING },
          type: { type: Type.STRING, enum: ['equipment', 'chemical'] },
          description: { type: Type.STRING, description: "Description in Chinese." },
          icon: { type: Type.STRING }
        },
        required: ["id", "name", "type", "description", "icon"]
      }
    },
    steps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          stepNumber: { type: Type.INTEGER },
          instruction: { type: Type.STRING, description: "Instruction in Chinese." },
          explanation: { type: Type.STRING, description: "Scientific explanation in Chinese." },
          visualCue: { type: Type.STRING, description: "A keyword: 'bubble', 'heat', 'pour', 'explode', 'smoke', 'color-change', 'solid-add' or 'none'." },
          requiredItemIds: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Array of item IDs (from items list) required to perform this specific step." 
          }
        },
        required: ["stepNumber", "instruction", "explanation", "visualCue", "requiredItemIds"]
      }
    },
    result: {
      type: Type.OBJECT,
      properties: {
        mainEquation: { type: Type.STRING },
        description: { type: Type.STRING, description: "Summary in Chinese." },
        relatedEquations: { 
          type: Type.ARRAY, 
          items: { type: Type.STRING }
        }
      },
      required: ["mainEquation", "description", "relatedEquations"]
    }
  },
  required: ["id", "title", "items", "distractorItems", "steps", "result"]
};

export const fetchExperimentData = async (experimentTitle: string): Promise<ExperimentData> => {
  const prompt = `
    Create a detailed, interactive chemistry experiment guide for a Chinese junior high school student.
    The experiment is: "${experimentTitle}".
    
    Language Requirement: ALL text (names, descriptions, instructions) MUST be in Simplified Chinese (简体中文).
    
    CRITICAL DATA INTEGRITY RULES:
    1. Define the 'items' list FIRST.
    2. When defining 'steps', ONLY use IDs that are explicitly defined in the 'items' list.
    3. DO NOT hallucinate IDs in 'requiredItemIds'. If a step needs an item, ensure that item is in the 'items' array.
    
    Provide:
    1. A list of necessary apparatus and chemicals ('items').
    2. A list of 3-4 "distractor" items ('distractorItems'). These should be items that look similar or are commonly mistaken.
    3. Step-by-step instructions. For each step, specify the exact IDs of the items the student needs to select to perform the action.
    4. The final chemical equation and related equations.
    
    Ensure the tone is educational, strict on safety, but encouraging.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: experimentSchema,
        systemInstruction: "You are an expert Chinese middle school chemistry teacher. You generate data for a virtual lab app. You are extremely precise with data consistency.",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as ExperimentData;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
import { GoogleGenAI, Type } from "@google/genai";
import { BrandingIdea } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBrandingSlogans = async (industry: string): Promise<BrandingIdea[]> => {
  if (!industry) return [];

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Create 3 catchy, professional, and inspiring branding slogans for a content creator in the "${industry}" industry.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              slogan: {
                type: Type.STRING,
                description: "The catchy slogan text in Korean.",
              },
              reasoning: {
                type: Type.STRING,
                description: "Brief explanation of why this slogan works.",
              },
            },
            required: ["slogan", "reasoning"],
          },
        },
      },
    });

    const jsonStr = response.text;
    if (!jsonStr) return [];
    
    return JSON.parse(jsonStr) as BrandingIdea[];
  } catch (error) {
    console.error("Error generating slogans:", error);
    return [
      { slogan: "AI 서비스 연결 오류", reasoning: "잠시 후 다시 시도해주세요." }
    ];
  }
};
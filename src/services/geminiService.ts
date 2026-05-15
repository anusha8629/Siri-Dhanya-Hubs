import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface GeneratedRecipe {
  title: string;
  milletType: string;
  ingredients: string[];
  instructions: string[];
  prepTime: string;
  servings: number;
  imageUrl?: string;
}

export const generateMilletRecipe = async (milletType: string, lang: 'en' | 'kn'): Promise<GeneratedRecipe> => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `You are a culinary expert specializing in Karnataka cuisine and millets (Siri-Dhanya). 
  Generate a healthy, traditional or modern recipe using ${milletType}. 
  The recipe should be in ${lang === 'kn' ? 'Kannada' : 'English'}.
  Return the result as a JSON object with properties: title, milletType, ingredients (array), instructions (array), prepTime, servings (number).`;

  const response = await ai.models.generateContent({
    model,
    contents: `Give me a unique recipe using ${milletType}.`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          milletType: { type: Type.STRING },
          ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
          instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
          prepTime: { type: Type.STRING },
          servings: { type: Type.NUMBER },
        },
        required: ["title", "milletType", "ingredients", "instructions", "prepTime", "servings"],
      },
    },
  });

  const text = response.text || "{}";
  return JSON.parse(text);
};

export const generateRecipeImage = async (recipeTitle: string, milletType: string): Promise<string | null> => {
  const model = "gemini-2.5-flash-image";
  const prompt = `A professional food photography shot of ${recipeTitle}, a dish made with ${milletType} millet. Traditional Karnataka style plating, warm lighting, earthy background, high resolution, appetizing.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Image generation failed:", error);
  }
  return null;
};

export const getFarmingTips = async (milletType: string, lang: 'en' | 'kn'): Promise<string> => {
  const model = "gemini-3-flash-preview";
  const prompt = `Provide 3 short, actionable farming tips for ${milletType} specific to the Karnataka region. Language: ${lang === 'kn' ? 'Kannada' : 'English'}.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
  });

  return response.text || "";
};

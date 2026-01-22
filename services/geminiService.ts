import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedRecipe } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateRecipe = async (ingredients: string[]): Promise<GeneratedRecipe> => {
  if (!ingredients || ingredients.length === 0) {
    throw new Error("请至少选择一种食材");
  }

  const prompt = `
    你是一位崇尚自然与美学的顶级烹饪艺术家。请使用以下食材：${ingredients.join(', ')}。
    
    请构思一道既美味又极具艺术感的菜肴。
    - 菜名：应当像艺术品一样优雅、富有诗意。
    - 描述：用优美的文字描绘菜品的风味与意境。
    - 步骤：清晰但具有仪式感。
    - 如果食材搭配不常见，请将其转化为一道创意的融合料理。
    
    返回 JSON 格式数据。
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "富有艺术感的菜谱名称" },
          description: { type: Type.STRING, description: "20-30字，优美、诱人的菜品意境描述" },
          ingredientsList: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "详细食材清单，带大致用量" 
          },
          steps: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "烹饪步骤" 
          },
          nutrition: {
            type: Type.OBJECT,
            properties: {
              calories: { type: Type.STRING, description: "预估卡路里" },
              protein: { type: Type.STRING, description: "蛋白质含量" },
              fat: { type: Type.STRING, description: "脂肪含量" },
              carbs: { type: Type.STRING, description: "碳水化合物含量" }
            }
          },
          unsuitableFor: { type: Type.STRING, description: "不适合食用的人群及原因" },
          tips: { type: Type.STRING, description: "提升菜品格调的烹饪秘诀" }
        },
        required: ["title", "description", "ingredientsList", "steps", "nutrition", "unsuitableFor", "tips"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("API Returned empty response");

  try {
    return JSON.parse(text) as GeneratedRecipe;
  } catch (e) {
    console.error("Failed to parse JSON", e);
    throw new Error("生成菜谱失败，请重试");
  }
};
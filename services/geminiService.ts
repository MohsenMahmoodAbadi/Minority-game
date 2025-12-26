import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface DistributionItem {
  name: string;
  count: number;
  percentage: number;
}

export const getGameCommentary = async (
  userName: string,
  userChoiceName: string,
  distribution: DistributionItem[],
  result: 'won' | 'lost'
): Promise<string> => {
  
  const prompt = `
    Context: A game called "The Minority Game". 
    Goal: Choose the color that is LEAST chosen by the group of players.
    Language: Persian (Farsi).
    
    Current Player: "${userName}"
    Choice: ${userChoiceName}
    Outcome: ${result.toUpperCase()}
    
    Current Stats (Real User Data):
    ${JSON.stringify(distribution)}

    Task:
    Provide a short, witty, psychological commentary (2 sentences max) in Persian (Farsi) on this result.
    - If they won, praise their unique thinking or timing.
    - If they lost, explain why (e.g., "You followed the herd," or "You created a new majority").
    - If this is the very first game (total votes = 1), humorously point out that they are the entire population and thus the majority.
  `;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      commentary: {
        type: Type.STRING,
      },
    },
    required: ["commentary"],
  };

  try {
    const aiResult = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 1.0, 
      },
    });

    const jsonText = aiResult.text;
    if (!jsonText) return "جمعیت ساکت مانده است...";

    const parsed = JSON.parse(jsonText);
    return parsed.commentary;

  } catch (error) {
    console.error("Gemini Commentary Error:", error);
    return "پیشگو در دسترس نیست، اما اعداد خودشان سخن می‌گویند.";
  }
};
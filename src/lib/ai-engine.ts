// ============================================================
// BRAHMO India Clinical AI - AI Engine Abstraction Layer
// Powered by Google Gemini
// ============================================================

import { GoogleGenerativeAI } from "@google/generative-ai";

let client: GoogleGenerativeAI | null = null;

const getClient = (): GoogleGenerativeAI => {
  if (!client) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error(
        "GEMINI_API_KEY not set. Add it to .env.local and restart the server."
      );
    }
    client = new GoogleGenerativeAI(apiKey);
  }
  return client;
};

export interface BrahmoCallOptions {
  system: string;
  prompt: string;
  maxTokens?: number;
}

// Keep old interface name as alias so other files don't break


export interface BrahmoResponse {
  content: string;
  model: string;
  usage: {
    input_tokens: number;
    output_tokens: number;
  };
}



export async function callAI(options: BrahmoCallOptions): Promise<BrahmoResponse> {
  const genAI = getClient();
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: options.system,
  });

await new Promise((resolve) => setTimeout(resolve, 2000));
  const result = await model.generateContent(options.prompt);
  const text = result.response.text();

  return {
    content: text,
    model: "gemini-2.0-flash",
    usage: { input_tokens: 0, output_tokens: 0 },
  };
}

// Alias so existing imports don't break


export async function callAIJSON<T>(options: BrahmoCallOptions): Promise<T> {
  const response = await callAI({
    ...options,
    system:
      options.system +
      "\n\nOUTPUT RULES: You MUST respond with ONLY a JSON object. Start immediately with { and end with }. No text before. No text after. No markdown. No ``` code fences. No explanation. JUST the raw JSON object.",
  });

  // Aggressively clean the response
  let cleaned = response.content
    .replace(/```json\s*/gi, "")
    .replace(/```\s*/g, "")
    .trim();

  // Remove any text before first {
  const firstBrace = cleaned.indexOf("{");
  if (firstBrace > 0) {
    cleaned = cleaned.substring(firstBrace);
  }

  // Remove any text after last }
  const lastBrace = cleaned.lastIndexOf("}");
  if (lastBrace !== -1 && lastBrace < cleaned.length - 1) {
    cleaned = cleaned.substring(0, lastBrace + 1);
  }

  try {
    return JSON.parse(cleaned) as T;
  } catch {
    // Last resort: try to find JSON with regex
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return JSON.parse(match[0]) as T;
      } catch {
        throw new Error(
          `Failed to parse AI JSON response: ${cleaned.substring(0, 300)}`
        );
      }
    }
    throw new Error(
      `No valid JSON found in AI response: ${cleaned.substring(0, 300)}`
    );
  }
}

// Alias so existing imports don't break


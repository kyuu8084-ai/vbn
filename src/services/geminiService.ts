import { GoogleGenAI } from "@google/genai";

import { GradeLevel } from "../types";

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY || "";
    if (!apiKey || apiKey === "undefined") {
      throw new Error("GEMINI_API_KEY is not configured.");
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

export async function askBiologyQuestion(question: string, grade?: GradeLevel) {
  const gradeText = typeof grade === 'number' ? `lớp ${grade}` : grade === 'HSG' ? 'thi Học sinh giỏi' : 'thi Tốt nghiệp THPT';
  const systemInstruction = `Bạn là một chuyên gia giảng dạy Sinh học tại Việt Nam. 
  Hãy trả lời các câu hỏi của học sinh một cách dễ hiểu, chính xác và khoa học.
  Nếu câu hỏi liên quan đến chương trình ${gradeText}, hãy nhấn mạnh vào các kiến thức trọng tâm của phần đó.
  Sử dụng tiếng Việt chuẩn và có thể dùng các ví dụ minh họa sinh động.`;

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: question,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Rất tiếc, đã có lỗi xảy ra khi kết nối với trợ lý AI. Vui lòng thử lại sau.";
  }
}

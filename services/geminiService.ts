
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";


export const analyzeResume = async (
  fileBase64: string,
  mimeType: string,
  targetRole: string,
  jobDescription: string
): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          {
            inlineData: {
              data: fileBase64,
              mimeType: mimeType,
            },
          },
          {
            text: `Analyze this resume for the target role: "${targetRole}". 
            Additional Context/Job Description: "${jobDescription}".
            
            Evaluate strictly as an expert ATS (Applicant Tracking System) and technical recruiter.
            Scoring Rubric (Total 100):
            - Keyword match with target role: 30 points
            - Resume structure and sections: 20 points
            - Skills relevance: 20 points
            - Formatting and readability: 15 points
            - Experience clarity and impact: 15 points
            
            Be fair. Typical student resumes should score 55-75. 
            Provide specific, actionable, and concise feedback.`,
          },
        ],
      },
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          breakdown: {
            type: Type.OBJECT,
            properties: {
              keywords: { type: Type.NUMBER },
              structure: { type: Type.NUMBER },
              skills: { type: Type.NUMBER },
              formatting: { type: Type.NUMBER },
              impact: { type: Type.NUMBER },
            },
            required: ["keywords", "structure", "skills", "formatting", "impact"],
          },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          formattingIssues: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
          verdict: { type: Type.STRING, description: "Shortlisted or Needs Improvement" },
          summary: { type: Type.STRING },
        },
        required: ["score", "breakdown", "strengths", "missingSkills", "formattingIssues", "suggestions", "verdict", "summary"],
      },
    },
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text) as AnalysisResult;
};

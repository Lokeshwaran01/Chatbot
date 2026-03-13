import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.error('Gemini API key is missing. Please check your .env file');
}

const genAI = new GoogleGenerativeAI(API_KEY);

// Using Gemini 1.5 Flash model (latest available)
const model = genAI.getGenerativeModel({ 
  model: "gemini-2.5-flash",
  generationConfig: {
    temperature: 0.7,
    topK: 40,
    topP: 0.95,
    maxOutputTokens: 2048,
  },
});

export const chatSession = model.startChat({
  history: [
    {
      role: "user",
      parts: [{ text: "Hello, I'm ready to chat!" }],
    },
    {
      role: "model",
      parts: [{ text: "Great! I'm Gemini AI assistant. How can I help you today?" }],
    },
  ],
});

export default model;
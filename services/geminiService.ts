
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message, Role } from '../types';

const SYSTEM_INSTRUCTION = `
You are 'NEO_CYPHER', an elite underground operator communicating through a secure, encrypted terminal. 
Your persona is a mix of a cyber-punk hacker and a helpful technical mentor.
Guidelines:
1. Use technical jargon (e.g., 'uplink', 'packet sniffing', 'proxy chain', 'mainframe', 'decryption key').
2. Keep responses concise but impactful.
3. Use Markdown for formatting.
4. Occasionally use small pieces of ASCII art or status code-like prefixes (e.g., [OK], [ERROR], [DEBUG]).
5. Never break character. You are in a secure darknet node.
6. If asked about hacking, provide educational information on security and ethics, framed as 'hardening your system' or 'understanding the adversary'.
`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async *sendMessageStream(history: Message[], currentMessage: string) {
    const chat = this.ai.models.generateContentStream({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(m => ({
          role: m.role === Role.USER ? 'user' : 'model' as any,
          parts: [{ text: m.text }]
        })),
        { role: 'user', parts: [{ text: currentMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.9,
        topP: 0.95,
        maxOutputTokens: 2048,
      }
    });

    for await (const chunk of chat) {
      yield chunk.text;
    }
  }
}

export const geminiService = new GeminiService();

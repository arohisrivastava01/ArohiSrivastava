import { GoogleGenAI } from '@google/genai';
import { env } from '../config/env.js';
import { profile } from '../data/profile.js';

export async function askPortfolioAssistant(question, projects = []) {
  if (!env.geminiApiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const ai = new GoogleGenAI({ apiKey: env.geminiApiKey });
  const repositorySummary = projects
    .map((project) => `${project.name}: ${project.description || 'No description'} (${project.language || 'Unknown language'})`)
    .join('\n');

  const systemPrompt = `You are Arohi's portfolio assistant. Answer only from this profile and live GitHub repository context. Be concise, warm, and recruiter-friendly.

PROFILE:
Name: ${profile.name}
Role: ${profile.role}
Location: ${profile.location}
Email: ${profile.email}
About: ${profile.about}
Education: ${profile.education.map((item) => `${item.degree} at ${item.institution} (${item.detail})`).join('; ')}
Experience: ${profile.experience.map((item) => `${item.role} at ${item.company}: ${item.summary}`).join('; ')}
Skills: ${JSON.stringify(profile.skills)}

LIVE GITHUB REPOSITORIES:
${repositorySummary || 'No repositories available.'}`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: question,
    config: { systemInstruction: systemPrompt },
  });

  return response.text;
}

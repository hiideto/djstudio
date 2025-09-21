// Arquivo: api/index.js

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.AIzaSyBgHQJrXQ8PAqoYR_-7RORAmjx4-XYIRGM);

export default async function handler(req, res) {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'É necessário fornecer um prompt.' });
  }

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    res.status(200).json({ text: text });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao gerar conteúdo.' });
  }
}

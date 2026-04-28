
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function getDailyTip(signName: string, mood: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Você é um guia astrológico moderno e empático chamado "Signo vc Signo". 
      Dê uma dica curta, personalizada e impactante para uma pessoa do signo de ${signName} que está se sentindo ${mood}. 
      Foque em comportamento, saúde mental e uma solução prática para o dia. 
      Use emojis e um tom direto. No máximo 3 frases.`,
    });
    return response.text || "Siga sua intuição hoje. Estrelas guiam, você decide.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "O cosmos está em silêncio agora, mas sua força brilha. Confie em si mesmo.";
  }
}

export async function getConfrontationDiagnosis(userSign: string, targetSign: string, category: string, problem: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Você é um guia de relacionamentos e comportamento do app "Signo vc Signo". 
      Analise o confronto real:
      - Usuário: ${userSign}
      - Outra Pessoa: ${targetSign}
      - Contexto: ${category}
      - Relato: "${problem}"

      Fale de forma simples, como um amigo sábio. Use Markdown.
      Sua resposta DEVE ser dividida nestes blocos (use títulos ##):

      ## O que está rolando de verdade
      (Explique a dinâmica entre os dois sem usar termos técnicos. Foque no que um sente e o outro demonstra.)

      ## Por que trava?
      (Mostre o ponto de conflito. Onde os jeitos de ser dele e o seu se batem de frente.)

      ## O Caminho do Impulso (Cuidado!)
      (O que acontece de ruim se você agir sem pensar agora.)

      ## O Caminho da Vitória (Solução)
      (Ações simples e práticas para resolver ou ter paz mental.)

      Use emojis. Evite jargões de astrologia. Foque em comportamento humano puro.`,
    });
    return response.text || "As estrelas estão nebulosas. Tente novamente.";
  } catch (error) {
    return "Houve uma interferência cósmica na análise.";
  }
}

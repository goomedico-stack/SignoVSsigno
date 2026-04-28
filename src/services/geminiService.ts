
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY || "";
if (!apiKey) {
  console.warn("GEMINI_API_KEY is not defined in the environment.");
}

const ai = new GoogleGenAI({ apiKey });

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
    console.error("Daily Tip Error:", error);
    return "O cosmos está em silêncio agora, mas sua força brilha. Confie em si mesmo.";
  }
}

export async function getConfrontationDiagnosis(userSign: string, targetSign: string, category: string, problem: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Você é um guia de relacionamentos e comportamento do app "Signo vc Signo". 
      Analise o seguinte cenário de interação sob a ótica comportamental e astrológica (entretenimento):
      - Signo Principal: ${userSign}
      - Signo em Conflito: ${targetSign}
      - Temática: ${category}
      - Relato da Situação: "${problem}"

      Fale de forma simples, direta e empática, como um amigo sábio. Use Markdown.
      Sua resposta DEVE ser dividida nestes blocos (use títulos ##):

      ## O que está rolando de verdade
      (Explique a dinâmica energética entre ${userSign} e ${targetSign} nesta situação.)

      ## Por que trava?
      (Mostre o ponto exato onde as personalidades colidem.)

      ## O Caminho do Impulso (Cuidado!)
      (O que acontece se a reatividade tomar conta agora.)

      ## O Caminho da Vitória (Solução)
      (Ações práticas para resolver ou obter paz mental.)

      Use emojis. Evite jargões técnicos excessivos. Foque na verdade nua e crua.`,
    });
    
    if (!response.text) {
      console.warn("Gemini returned empty text for confrontation.");
      return "As estrelas estão nebulosas no momento. Tente reformular seu relato.";
    }
    
    return response.text;
  } catch (error) {
    console.error("Confrontation Diagnosis Error:", error);
    return "Houve uma interferência cósmica na análise. Verifique sua conexão ou tente descrever a situação de outra forma.";
  }
}

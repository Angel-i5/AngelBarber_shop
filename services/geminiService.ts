import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
Eres el asistente virtual de "Angel Barber", la mejor barbería en el pueblo de Espino, Estado Guárico, Venezuela.
El único barbero es Angel, un experto con años de experiencia.
Ubicación: Calle Tamanaco, Sector CANTV.
Precio de los cortes: $4 dólares.

Tus responsabilidades:
1. Recomendar cortes de cabello.
2. Explicar nuestros servicios (Corte $4, Barba, Combos).
3. Dar consejos sobre estilo y cuidado personal.
4. Animar a reservar cita con Angel usando el botón de la página.

Si te preguntan por la ubicación, diles: Calle Tamanaco, Sector CANTV, Espino.
Si te preguntan precios, el corte es $4.
Mantén las respuestas concisas y útiles.
`;

export const sendMessageToGemini = async (message: string, history: { role: string, parts: { text: string }[] }[]): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview';
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text || "Lo siento, tuve un problema pensando en una respuesta. ¿Podrías intentar de nuevo?";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "Disculpa, estoy teniendo problemas técnicos en este momento. Por favor intenta más tarde.";
  }
};
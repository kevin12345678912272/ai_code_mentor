import { GoogleGenAI, Type } from "@google/genai";
import type { Lesson, CodeEvaluation } from '../types.ts';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const parseJsonResponse = <T,>(jsonString: string, context: string): T | null => {
  try {
    const cleanJsonString = jsonString.replace(/^```json\s*|```\s*$/g, '');
    return JSON.parse(cleanJsonString);
  } catch (error) {
    console.error(`Error parsing JSON for ${context}:`, error, "Raw string:", jsonString);
    return null;
  }
};

const lessonSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Der Titel der Lektion." },
    explanation: { type: Type.STRING, description: "Eine einfache Erklärung des Konzepts für einen Anfänger." },
    goal: { 
      type: Type.STRING,
      description: "Eine sehr klare, prägnante und leicht verständliche Aufgabe für den Schüler, formuliert als direkte Aufforderung in einem einzigen Satz. Beispiel: 'Gib den Text \"Hallo Welt\" in der Konsole aus.'"
    },
    example: { type: Type.STRING, description: "Ein kurzes, klares Code-Beispiel, das das Konzept demonstriert." },
  },
};

const evaluationSchema = {
  type: Type.OBJECT,
  properties: {
    isCorrect: { type: Type.BOOLEAN },
    feedback: { type: Type.STRING },
    consoleOutput: { type: Type.STRING },
  },
};

const hintSchema = {
  type: Type.OBJECT,
  properties: {
    hint: { type: Type.STRING, description: "Ein kurzer, hilfreicher Tipp in einem Satz." },
  },
};

const solutionSchema = {
  type: Type.OBJECT,
  properties: {
    solution: { type: Type.STRING, description: "Der exakte Code, der die Aufgabe löst." },
  },
};


export const generateInitialLesson = async (): Promise<Lesson | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generiere die allererste Lektion für einen JavaScript-Anfängerkurs. Das Thema sollte 'Hallo Welt' mit console.log sein. Gib die Antwort im JSON-Format.",
      config: {
        systemInstruction: "Du bist ein Lehrplan-Designer für einen JavaScript-Programmierkurs für absolute Anfänger. Deine Aufgabe ist es, Lektionen zu erstellen, die leicht verständlich und motivierend sind. Jede Lektion konzentriert sich auf ein einziges, kleines Konzept. Antworte immer auf Deutsch.",
        responseMimeType: "application/json",
        responseSchema: lessonSchema,
      },
    });
    
    return parseJsonResponse<Lesson>(response.text, 'initial lesson');
  } catch (error) {
    console.error("Error generating initial lesson:", error);
    return null;
  }
};

export const generateNextLesson = async (lessonHistory: Lesson[]): Promise<Lesson | null> => {
    const historyTitles = lessonHistory.map(l => l.title).join(' -> ');
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Der bisherige Lernpfad des Schülers war: "${historyTitles}". Generiere die nächste logische Lektion, die auf diesem Pfad aufbaut und kein vorheriges Thema wiederholt.`,
            config: {
                systemInstruction: "Du bist ein Lehrplan-Designer für einen JavaScript-Programmierkurs für absolute Anfänger. Deine Aufgabe ist es, Lektionen zu erstellen, die leicht verständlich und motivierend sind. Jede Lektion konzentriert sich auf ein einziges, kleines Konzept. Antworte immer auf Deutsch.",
                responseMimeType: "application/json",
                responseSchema: lessonSchema,
            },
        });

        return parseJsonResponse<Lesson>(response.text, 'next lesson');
    } catch (error) {
        console.error("Error generating next lesson:", error);
        return null;
    }
};

export const evaluateCode = async (code: string, lesson: Lesson): Promise<CodeEvaluation | null> => {
  const prompt = `
    Das Ziel der aktuellen Lektion ist: "${lesson.goal}"
    Der Code des Schülers lautet: \`${code}\`

    Analysiere den Code des Schülers.
    1. Ist der Code gemäß dem Lektionsziel korrekt?
    2. Wenn er falsch ist, gib einen einfachen, ermutigenden Hinweis in einem Satz, was falsch ist. Gib nicht die vollständige Antwort.
    3. Wenn er richtig ist, gib eine lobende Nachricht und erkläre kurz, was der Code tut.
  `;
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Du bist ein freundlicher und ermutigender Programmier-Tutor für absolute Anfänger. Du unterrichtest grundlegende JavaScript-Konzepte. Antworte immer auf Deutsch und gib deine Antwort im JSON-Format.",
        responseMimeType: "application/json",
        responseSchema: evaluationSchema,
      },
    });

    return parseJsonResponse<CodeEvaluation>(response.text, 'code evaluation');
  } catch (error) {
    console.error("Error evaluating code:", error);
    return null;
  }
};

export const generateHint = async (lesson: Lesson): Promise<{ hint: string } | null> => {
  const prompt = `
    Die aktuelle Lektion ist "${lesson.title}".
    Das Ziel ist: "${lesson.goal}"
    Der Schüler braucht einen Tipp.
    Gib einen kurzen, hilfreichen Tipp in einem Satz, der den Schüler in die richtige Richtung lenkt, ohne die Lösung direkt zu verraten.
  `;
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Du bist ein freundlicher Programmier-Tutor. Deine Antworten sind kurz, ermutigend und immer auf Deutsch. Gib deine Antwort im JSON-Format.",
        responseMimeType: "application/json",
        responseSchema: hintSchema,
      },
    });
    return parseJsonResponse<{ hint: string }>(response.text, 'hint');
  } catch (error) {
    console.error("Error generating hint:", error);
    return null;
  }
};

export const generateSolution = async (lesson: Lesson): Promise<{ solution: string } | null> => {
  const prompt = `
    Die aktuelle Lektion ist "${lesson.title}".
    Erklärung: "${lesson.explanation}"
    Das Ziel ist: "${lesson.goal}"

    Gib den exakten JavaScript-Code an, der dieses Ziel erfüllt. Gib nur den Code an.
  `;
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Du bist ein Code-Generator. Du gibst nur den exakten Code als Antwort, ohne zusätzliche Erklärungen. Gib deine Antwort im JSON-Format.",
        responseMimeType: "application/json",
        responseSchema: solutionSchema,
      },
    });
    return parseJsonResponse<{ solution: string }>(response.text, 'solution');
  } catch (error) {
    console.error("Error generating solution:", error);
    return null;
  }
};

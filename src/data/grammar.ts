import { GrammarExercise, GrammarTopic } from '../types';
import { GoogleGenAI, Type } from '@google/genai';

const REAL_GRAMMAR_EXERCISES: GrammarExercise[] = [
  // Passiv
  {
    id: 'p1',
    topic: 'Passiv',
    question: 'Wandle in das Passiv um: "Der Mechaniker repariert das Auto."',
    options: [
      'Das Auto wird vom Mechaniker repariert.',
      'Das Auto ist vom Mechaniker repariert.',
      'Das Auto wurde vom Mechaniker repariert.',
      'Der Mechaniker wird das Auto reparieren.'
    ],
    correctAnswer: 'Das Auto wird vom Mechaniker repariert.',
    explanation: 'Präsens Passiv: werden + Partizip II.'
  },
  // Konjunktiv I
  {
    id: 'k1_1',
    topic: 'Konjunktiv I',
    question: 'Indirekte Rede: Er sagt: "Ich habe keine Zeit."',
    options: [
      'Er sagt, er habe keine Zeit.',
      'Er sagt, er hätte keine Zeit.',
      'Er sagt, er hat keine Zeit.',
      'Er sagt, er würde keine Zeit haben.'
    ],
    correctAnswer: 'Er sagt, er habe keine Zeit.',
    explanation: 'Konjunktiv I wird oft für die indirekte Rede verwendet. "habe" ist die 3. Person Singular.'
  },
  // Konjunktiv II
  {
    id: 'k2_1',
    topic: 'Konjunktiv II',
    question: 'Wunschsatz: "Ich bin nicht reich."',
    options: [
      'Wenn ich doch reich wäre!',
      'Wenn ich doch reich sei!',
      'Wenn ich doch reich bin!',
      'Ich würde reich sein.'
    ],
    correctAnswer: 'Wenn ich doch reich wäre!',
    explanation: 'Konjunktiv II drückt Irreales oder Wünsche aus. "wäre" ist die Form von "sein".'
  },
  // Partizip I
  {
    id: 'part1_1',
    topic: 'Partizip I',
    question: 'Welches Wort ist ein Partizip I?',
    options: [
      'lachend',
      'gelacht',
      'lachen',
      'lachst'
    ],
    correctAnswer: 'lachend',
    explanation: 'Partizip I (Präsens): Infinitiv + "d". Es drückt Gleichzeitigkeit aus.'
  },
  // Partizip II
  {
    id: 'part2_1',
    topic: 'Partizip II',
    question: 'Welches Wort ist ein Partizip II?',
    options: [
      'geschrieben',
      'schreibend',
      'schreiben',
      'schrieb'
    ],
    correctAnswer: 'geschrieben',
    explanation: 'Partizip II (Perfekt): Meist ge- + Stamm + -(e)t/en.'
  },
  // Nominalisierung
  {
    id: 'nom1',
    topic: 'Nominalisierung',
    question: 'Nominalisiere: "Wenn man regelmäßig lernt, verbessert man sich."',
    options: [
      'Durch regelmäßiges Lernen verbessert man sich.',
      'Das regelmäßige Lernen ist gut.',
      'Man lernt regelmäßig und verbessert sich.',
      'Lernen macht Spaß.'
    ],
    correctAnswer: 'Durch regelmäßiges Lernen verbessert man sich.',
    explanation: 'Verben können zu Nomen werden (das Lernen). Oft mit Präpositionen wie "durch".'
  },
  // Verbalisierung
  {
    id: 'verb1',
    topic: 'Verbalisierung',
    question: 'Verbalisiere: "Trotz des Regens gingen wir spazieren."',
    options: [
      'Obwohl es regnete, gingen wir spazieren.',
      'Es regnete, aber wir gingen spazieren.',
      'Trotz Regen gingen wir.',
      'Wir gingen spazieren, weil es regnete.'
    ],
    correctAnswer: 'Obwohl es regnete, gingen wir spazieren.',
    explanation: 'Nomen-Präposition-Gefüge werden zu Nebensätzen mit Konjunktionen.'
  },
  // Pronominaladverbien
  {
    id: 'pron1',
    topic: 'Pronominaladverbien',
    question: 'Er wartet auf den Bus. Er wartet ______.',
    options: [
      'darauf',
      'worauf',
      'dafür',
      'damit'
    ],
    correctAnswer: 'darauf',
    explanation: 'Präpositionalobjekte mit Sachen werden durch da(r) + Präposition ersetzt.'
  },
  // Nomen-Verb-Verbindungen
  {
    id: 'nvv1',
    topic: 'Nomen-Verb-Verbindungen',
    question: 'Welche Verbindung bedeutet "entscheiden"?',
    options: [
      'eine Entscheidung treffen',
      'eine Entscheidung machen',
      'eine Entscheidung geben',
      'eine Entscheidung führen'
    ],
    correctAnswer: 'eine Entscheidung treffen',
    explanation: 'Funktionsverbgefüge: Nomen + festes Verb.'
  }
];

export const GRAMMAR_EXERCISES: GrammarExercise[] = [...REAL_GRAMMAR_EXERCISES];

export const fetchRealGrammarExercises = async (topic: GrammarTopic, count: number): Promise<GrammarExercise[]> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate ${count} real, distinct German B2 level grammar multiple-choice exercises for the topic: "${topic}". Provide the output as a JSON array.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: "The grammar question or sentence to transform/complete" },
              options: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "Exactly 4 options, one of which is the correct answer"
              },
              correctAnswer: { type: Type.STRING, description: "The correct option (must exactly match one of the options)" },
              explanation: { type: Type.STRING, description: "A brief explanation of why the answer is correct according to B2 grammar rules" }
            },
            required: ["question", "options", "correctAnswer", "explanation"]
          }
        }
      }
    });

    const jsonStr = response.text?.trim();
    if (jsonStr) {
      const newExercises = JSON.parse(jsonStr);
      return newExercises.map((e: any, index: number) => ({
        ...e,
        id: `gen_grammar_${topic.replace(/\s/g, '')}_${Date.now()}_${index}`,
        topic
      }));
    }
  } catch (error) {
    console.error("Failed to fetch grammar exercises from Gemini:", error);
  }
  return [];
};


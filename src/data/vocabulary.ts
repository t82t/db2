import { VocabularyWord } from '../types';
import { GoogleGenAI, Type } from '@google/genai';

export const REAL_B2_VOCABULARY: VocabularyWord[] = [
  { id: '1', word: 'die Herausforderung', translation: 'challenge', example: 'Das Projekt ist eine große Herausforderung.', category: 'Arbeit', level: 'B2' },
  { id: '2', word: 'die Verantwortung', translation: 'responsibility', example: 'Er übernimmt viel Verantwortung in der Firma.', category: 'Arbeit', level: 'B2' },
  { id: '3', word: 'nachhaltig', translation: 'sustainable', example: 'Wir müssen nachhaltiger leben.', category: 'Umwelt', level: 'B2' },
  { id: '4', word: 'die Voraussetzung', translation: 'requirement / prerequisite', example: 'Gute Deutschkenntnisse sind eine Voraussetzung.', category: 'Bildung', level: 'B2' },
  { id: '5', word: 'begeistert', translation: 'enthusiastic', example: 'Ich bin von der Idee begeistert.', category: 'Gefühle', level: 'B2' },
  { id: '6', word: 'die Verhandlung', translation: 'negotiation', example: 'Die Verhandlungen waren schwierig.', category: 'Wirtschaft', level: 'B2' },
  { id: '7', word: 'der Zusammenhang', translation: 'context / connection', example: 'In diesem Zusammenhang ist das wichtig.', category: 'Allgemein', level: 'B2' },
  { id: '8', word: 'die Auswirkung', translation: 'impact / effect', example: 'Der Klimawandel hat globale Auswirkungen.', category: 'Umwelt', level: 'B2' },
  { id: '9', word: 'erforderlich', translation: 'required', example: 'Eine Anmeldung ist erforderlich.', category: 'Bürokratie', level: 'B2' },
  { id: '10', word: 'die Vielfalt', translation: 'diversity', example: 'Die kulturelle Vielfalt ist bereichernd.', category: 'Gesellschaft', level: 'B2' },
  { id: '11', word: 'beurteilen', translation: 'to judge / assess', example: 'Es ist schwer, die Situation zu beurteilen.', category: 'Denken', level: 'B2' },
  { id: '12', word: 'die Überzeugung', translation: 'conviction', example: 'Das ist meine feste Überzeugung.', category: 'Glaube', level: 'B2' },
  { id: '13', word: 'berücksichtigen', translation: 'to take into account', example: 'Wir müssen alle Faktoren berücksichtigen.', category: 'Planung', level: 'B2' },
  { id: '14', word: 'die Alternative', translation: 'alternative', example: 'Gibt es eine bessere Alternative?', category: 'Allgemein', level: 'B2' },
  { id: '15', word: 'der Fortschritt', translation: 'progress', example: 'Wir machen gute Fortschritte.', category: 'Wissenschaft', level: 'B2' },
  { id: '16', word: 'die Kompetenz', translation: 'competence', example: 'Sie verfügt über hohe soziale Kompetenz.', category: 'Arbeit', level: 'B2' },
  { id: '17', word: 'die Maßnahme', translation: 'measure', example: 'Die Regierung plant neue Maßnahmen.', category: 'Politik', level: 'B2' },
  { id: '18', word: 'der Verzicht', translation: 'renunciation / waiver', example: 'Der Verzicht auf Plastik ist wichtig.', category: 'Umwelt', level: 'B2' },
  { id: '19', word: 'die Anforderung', translation: 'requirement', example: 'Die Anforderungen an den Job sind hoch.', category: 'Arbeit', level: 'B2' },
  { id: '20', word: 'der Beitrag', translation: 'contribution', example: 'Jeder kann einen Beitrag leisten.', category: 'Gesellschaft', level: 'B2' },
  { id: '21', word: 'die Auswirkung', translation: 'impact', example: 'Die Krise hat globale Auswirkungen.', category: 'Wirtschaft', level: 'B2' },
  { id: '22', word: 'der Bereich', translation: 'area / field', example: 'In diesem Bereich gibt es viele Jobs.', category: 'Arbeit', level: 'B2' },
  { id: '23', word: 'die Beziehung', translation: 'relationship', example: 'Wir haben eine gute Beziehung.', category: 'Gesellschaft', level: 'B2' },
  { id: '24', word: 'das Bewusstsein', translation: 'awareness', example: 'Das Umweltbewusstsein wächst.', category: 'Umwelt', level: 'B2' },
  { id: '25', word: 'der Durchschnitt', translation: 'average', example: 'Im Durchschnitt arbeiten wir 40 Stunden.', category: 'Statistik', level: 'B2' },
  { id: '26', word: 'der Einfluss', translation: 'influence', example: 'Er hat einen großen Einfluss auf mich.', category: 'Gesellschaft', level: 'B2' },
  { id: '27', word: 'die Entscheidung', translation: 'decision', example: 'Das war eine schwere Entscheidung.', category: 'Allgemein', level: 'B2' },
  { id: '28', word: 'die Erfahrung', translation: 'experience', example: 'Ich habe viel Erfahrung gesammelt.', category: 'Leben', level: 'B2' },
  { id: '29', word: 'das Ergebnis', translation: 'result', example: 'Das Ergebnis war überraschend.', category: 'Wissenschaft', level: 'B2' },
  { id: '30', word: 'die Erwartung', translation: 'expectation', example: 'Meine Erwartungen wurden erfüllt.', category: 'Gefühle', level: 'B2' },
  { id: '31', word: 'die Voraussetzung', translation: 'requirement', example: 'Gute Noten sind eine Voraussetzung.', category: 'Bildung', level: 'B2' },
  { id: '32', word: 'die Herausforderung', translation: 'challenge', example: 'Das ist eine große Herausforderung.', category: 'Arbeit', level: 'B2' },
  { id: '33', word: 'die Verantwortung', translation: 'responsibility', example: 'Er trägt viel Verantwortung.', category: 'Arbeit', level: 'B2' },
  { id: '34', word: 'nachhaltig', translation: 'sustainable', example: 'Wir brauchen nachhaltige Lösungen.', category: 'Umwelt', level: 'B2' },
  { id: '35', word: 'begeistert', translation: 'enthusiastic', example: 'Ich bin begeistert von dir.', category: 'Gefühle', level: 'B2' },
  { id: '36', word: 'die Verhandlung', translation: 'negotiation', example: 'Die Verhandlungen laufen.', category: 'Wirtschaft', level: 'B2' },
  { id: '37', word: 'der Zusammenhang', translation: 'context', example: 'Der Zusammenhang ist klar.', category: 'Allgemein', level: 'B2' },
  { id: '38', word: 'die Auswirkung', translation: 'impact', example: 'Das hat globale Auswirkungen.', category: 'Umwelt', level: 'B2' },
  { id: '39', word: 'erforderlich', translation: 'required', example: 'Hilfe ist erforderlich.', category: 'Allgemein', level: 'B2' },
  { id: '40', word: 'die Vielfalt', translation: 'diversity', example: 'Vielfalt ist wichtig.', category: 'Gesellschaft', level: 'B2' },
  { id: '41', word: 'die Unterstützung', translation: 'support', example: 'Danke für deine Unterstützung.', category: 'Gesellschaft', level: 'B2' },
  { id: '42', word: 'die Entwicklung', translation: 'development', example: 'Die Entwicklung geht schnell.', category: 'Wissenschaft', level: 'B2' },
  { id: '43', word: 'die Erfahrung', translation: 'experience', example: 'Erfahrung ist wertvoll.', category: 'Arbeit', level: 'B2' },
  { id: '44', word: 'die Beziehung', translation: 'relationship', example: 'Beziehungen brauchen Pflege.', category: 'Gesellschaft', level: 'B2' },
  { id: '45', word: 'die Entscheidung', translation: 'decision', example: 'Triff eine Entscheidung.', category: 'Allgemein', level: 'B2' },
  { id: '46', word: 'die Möglichkeit', translation: 'possibility', example: 'Es gibt viele Möglichkeiten.', category: 'Allgemein', level: 'B2' },
  { id: '47', word: 'die Bedeutung', translation: 'meaning / importance', example: 'Das ist von großer Bedeutung.', category: 'Allgemein', level: 'B2' },
  { id: '48', word: 'die Verbindung', translation: 'connection', example: 'Die Verbindung ist unterbrochen.', category: 'Technik', level: 'B2' },
  { id: '49', word: 'die Grundlage', translation: 'basis', example: 'Das ist die Grundlage für Erfolg.', category: 'Wissenschaft', level: 'B2' },
  { id: '50', word: 'die Forderung', translation: 'demand', example: 'Die Forderungen sind hoch.', category: 'Politik', level: 'B2' },
];

export const B2_VOCABULARY: VocabularyWord[] = [...REAL_B2_VOCABULARY];

export const fetchRealVocab = async (count: number): Promise<VocabularyWord[]> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate ${count} real, distinct German B2 level vocabulary words. Do not repeat words from this list: ${REAL_B2_VOCABULARY.map(v => v.word).join(', ')}. Provide the output as a JSON array.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              word: { type: Type.STRING, description: "The German word with its article if it's a noun (e.g., 'der Baum')" },
              translation: { type: Type.STRING, description: "The English translation" },
              example: { type: Type.STRING, description: "A natural B2-level German example sentence using the word" },
              category: { type: Type.STRING, description: "A category like 'Arbeit', 'Umwelt', 'Gesellschaft', 'Wissenschaft', 'Technik', 'Gefühle', 'Allgemein'" }
            },
            required: ["word", "translation", "example", "category"]
          }
        }
      }
    });

    const jsonStr = response.text?.trim();
    if (jsonStr) {
      const newWords = JSON.parse(jsonStr);
      return newWords.map((w: any, index: number) => ({
        ...w,
        id: `gen_vocab_${Date.now()}_${index}`,
        level: 'B2'
      }));
    }
  } catch (error) {
    console.error("Failed to fetch vocabulary from Gemini:", error);
  }
  return [];
};

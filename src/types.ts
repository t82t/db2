export type Level = 'B2';

export interface VocabularyWord {
  id: string;
  word: string;
  translation: string;
  example: string;
  category: string;
  level: Level;
}

export type GrammarTopic = 
  | 'Passiv' 
  | 'Konjunktiv I' 
  | 'Konjunktiv II' 
  | 'Partizip I' 
  | 'Partizip II' 
  | 'Nominalisierung' 
  | 'Verbalisierung' 
  | 'Pronominaladverbien' 
  | 'Nomen-Verb-Verbindungen';

export interface GrammarExercise {
  id: string;
  topic: GrammarTopic;
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export interface UserProgress {
  masteredVocab: string[]; // IDs
  grammarScores: Record<GrammarTopic, number>;
}

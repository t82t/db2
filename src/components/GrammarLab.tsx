import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BrainCircuit, ChevronRight, CheckCircle2, AlertCircle, ArrowLeft, Trophy, ChevronLeft, Loader2 } from 'lucide-react';
import { GRAMMAR_EXERCISES, fetchRealGrammarExercises } from '../data/grammar';
import { UserProgress, GrammarTopic, GrammarExercise } from '../types';

interface GrammarLabProps {
  progress: UserProgress;
  onUpdateScore: (topic: GrammarTopic, score: number) => void;
}

export default function GrammarLab({ progress, onUpdateScore }: GrammarLabProps) {
  const [selectedTopic, setSelectedTopic] = useState<GrammarTopic | null>(null);
  const [exercises, setExercises] = useState<GrammarExercise[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [quizState, setQuizState] = useState<{
    currentIndex: number;
    score: number;
    showResult: boolean;
    selectedAnswer: string | null;
    isCorrect: boolean | null;
  } | null>(null);

  const topics: GrammarTopic[] = [
    'Passiv', 'Konjunktiv I', 'Konjunktiv II', 'Partizip I', 'Partizip II',
    'Nominalisierung', 'Verbalisierung', 'Pronominaladverbien', 'Nomen-Verb-Verbindungen'
  ];

  const startQuiz = async (topic: GrammarTopic) => {
    setSelectedTopic(topic);
    setIsLoading(true);
    
    // Get initial hardcoded exercises
    const initialExercises = GRAMMAR_EXERCISES.filter(e => e.topic === topic);
    
    // Fetch 10 more real exercises from Gemini
    const newExercises = await fetchRealGrammarExercises(topic, 10);
    
    // Combine and shuffle
    const combined = [...initialExercises, ...newExercises].sort(() => Math.random() - 0.5);
    
    setExercises(combined);
    setIsLoading(false);

    setQuizState({
      currentIndex: 0,
      score: 0,
      showResult: false,
      selectedAnswer: null,
      isCorrect: null
    });
  };

  const handleAnswer = (answer: string) => {
    if (!quizState || quizState.selectedAnswer) return;

    const currentExercise = exercises[quizState.currentIndex];
    const isCorrect = answer === currentExercise.correctAnswer;

    setQuizState(prev => prev ? ({
      ...prev,
      selectedAnswer: answer,
      isCorrect,
      score: isCorrect ? prev.score + 1 : prev.score
    }) : null);
  };

  const handleNext = () => {
    if (!quizState) return;
    
    if (quizState.currentIndex + 1 < exercises.length) {
      setQuizState(prev => prev ? ({
        ...prev,
        currentIndex: prev.currentIndex + 1,
        selectedAnswer: null,
        isCorrect: null
      }) : null);
    } else {
      const finalScore = Math.round((quizState.score / exercises.length) * 100);
      onUpdateScore(selectedTopic!, finalScore);
      setQuizState(prev => prev ? ({ ...prev, showResult: true }) : null);
    }
  };

  const handlePrev = () => {
    if (!quizState || quizState.currentIndex === 0) return;
    
    setQuizState(prev => prev ? ({
      ...prev,
      currentIndex: prev.currentIndex - 1,
      selectedAnswer: null,
      isCorrect: null
    }) : null);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="animate-spin text-primary mb-4" size={48} />
        <p className="text-text-muted">Generiere echte B2-Übungen für {selectedTopic}...</p>
      </div>
    );
  }

  if (quizState?.showResult) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-bg-card p-12 rounded-[3rem] shadow-xl border border-border-theme"
        >
          <div className="w-24 h-24 bg-primary-light rounded-full flex items-center justify-center text-primary mx-auto mb-8">
            <Trophy size={48} />
          </div>
          <h2 className="text-3xl font-bold mb-2 text-text-main">Großartige Arbeit!</h2>
          <p className="text-text-muted mb-8">Du hast das Thema <span className="font-bold text-text-main">{selectedTopic}</span> abgeschlossen.</p>
          
          <div className="text-6xl font-black text-primary mb-12">
            {Math.round((quizState.score / exercises.length) * 100)}%
          </div>

          <button 
            onClick={() => {
              setSelectedTopic(null);
              setQuizState(null);
            }}
            className="w-full py-4 bg-primary text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
          >
            Zurück zur Übersicht
          </button>
        </motion.div>
      </div>
    );
  }

  if (selectedTopic && quizState && exercises.length > 0) {
    const currentExercise = exercises[quizState.currentIndex];
    return (
      <div className="max-w-3xl mx-auto">
        <button 
          onClick={() => {
            setSelectedTopic(null);
            setQuizState(null);
          }}
          className="flex items-center gap-2 text-text-muted hover:text-text-main font-bold mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Abbrechen</span>
        </button>

        <div className="mb-8">
          <div className="flex justify-between items-end mb-4">
            <div>
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{selectedTopic}</span>
              <h2 className="text-2xl font-bold mt-1 text-text-main">Übung {quizState.currentIndex + 1} von {exercises.length}</h2>
            </div>
            <span className="text-sm font-bold text-text-muted">Score: {quizState.score}</span>
          </div>
          <div className="h-2 bg-bg-page rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${((quizState.currentIndex) / exercises.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-bg-card p-10 rounded-[2.5rem] shadow-sm border border-border-theme mb-8">
          <h3 className="text-xl font-medium leading-relaxed mb-10 text-text-main">
            {currentExercise.question}
          </h3>

          <div className="space-y-4">
            {currentExercise.options?.map((option) => {
              const isSelected = quizState.selectedAnswer === option;
              const isCorrect = option === currentExercise.correctAnswer;
              
              let bgColor = 'bg-bg-page border-border-theme hover:border-primary hover:bg-primary-light';
              if (quizState.selectedAnswer) {
                if (isCorrect) bgColor = 'bg-green-50 border-green-200 text-green-700';
                else if (isSelected) bgColor = 'bg-red-50 border-red-200 text-red-700';
                else bgColor = 'bg-bg-page border-border-theme opacity-50';
              }

              return (
                <button
                  key={option}
                  disabled={!!quizState.selectedAnswer}
                  onClick={() => handleAnswer(option)}
                  className={`w-full p-6 text-left rounded-2xl border-2 font-bold transition-all flex items-center justify-between group ${bgColor}`}
                >
                  <span>{option}</span>
                  {quizState.selectedAnswer && isCorrect && <CheckCircle2 size={20} />}
                  {quizState.selectedAnswer && isSelected && !isCorrect && <AlertCircle size={20} />}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence>
          {quizState.selectedAnswer && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-6 rounded-2xl flex gap-4 mb-8 ${quizState.isCorrect ? 'bg-green-50 text-green-800' : 'bg-blue-50 text-blue-800'}`}
            >
              <div className="mt-1">
                {quizState.isCorrect ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
              </div>
              <div>
                <p className="font-bold mb-1">{quizState.isCorrect ? 'Richtig!' : 'Nicht ganz...'}</p>
                <p className="text-sm opacity-90">{currentExercise.explanation}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-between items-center">
          <button 
            onClick={handlePrev}
            disabled={quizState.currentIndex === 0}
            className="flex items-center gap-2 px-6 py-3 bg-bg-card rounded-xl border border-border-theme text-text-muted hover:text-text-main disabled:opacity-50 disabled:cursor-not-allowed transition-all font-bold"
          >
            <ChevronLeft size={20} />
            <span>Zurück</span>
          </button>
          
          {quizState.selectedAnswer && (
            <button 
              onClick={handleNext}
              className="flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-xl hover:bg-blue-700 transition-all font-bold shadow-lg shadow-blue-100"
            >
              <span>{quizState.currentIndex + 1 === exercises.length ? 'Ergebnis anzeigen' : 'Weiter'}</span>
              <ChevronRight size={20} />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-text-main">Grammatik-Labor</h2>
          <p className="text-text-muted">Meistere die komplexen Strukturen des B2-Niveaus.</p>
        </div>
        <div className="bg-bg-card px-6 py-3 rounded-2xl border border-border-theme shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-light rounded-xl flex items-center justify-center text-primary">
            <BrainCircuit size={20} />
          </div>
          <div>
            <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Gesamtfortschritt</div>
            <div className="font-bold text-text-main">B2 Experte</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topics.map((topic) => {
          const score = progress.grammarScores[topic] || 0;
          return (
            <button
              key={topic}
              onClick={() => startQuiz(topic)}
              className="bg-bg-card p-8 rounded-[2rem] border border-border-theme shadow-sm hover:shadow-md hover:border-primary transition-all text-left group relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 rounded-xl ${score > 80 ? 'bg-green-50 text-green-600' : 'bg-bg-page text-text-muted group-hover:text-primary group-hover:bg-primary-light'} transition-colors`}>
                    <BrainCircuit size={24} />
                  </div>
                  {score > 0 && (
                    <div className="text-sm font-black text-primary bg-primary-light px-3 py-1 rounded-full">
                      {score}%
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-2 pr-8 text-text-main">{topic}</h3>
                <div className="flex items-center gap-2 text-sm font-bold text-text-muted group-hover:text-primary transition-colors">
                  <span>Übungen starten</span>
                  <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
              
              {/* Progress background */}
              <div 
                className="absolute bottom-0 left-0 h-1 bg-primary transition-all duration-1000" 
                style={{ width: `${score}%` }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}


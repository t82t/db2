import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Check, X, Volume2, Loader2 } from 'lucide-react';
import { B2_VOCABULARY, fetchRealVocab } from '../data/vocabulary';
import { UserProgress, VocabularyWord } from '../types';

interface VocabTrainerProps {
  progress: UserProgress;
  onMastered: (id: string) => void;
}

export default function VocabTrainer({ progress, onMastered }: VocabTrainerProps) {
  const [vocabList, setVocabList] = useState<VocabularyWord[]>(() => [...B2_VOCABULARY].sort(() => Math.random() - 0.5));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [direction, setDirection] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const fetchMoreWords = async () => {
    setIsLoading(true);
    const newWords = await fetchRealVocab(10);
    if (newWords.length > 0) {
      setVocabList(prev => [...prev, ...newWords]);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    // Fetch more words if we are getting close to the end
    if (currentIndex >= vocabList.length - 5 && !isLoading) {
      fetchMoreWords();
    }
  }, [currentIndex, vocabList.length, isLoading]);

  const currentWord = vocabList[currentIndex];

  const handleNext = () => {
    setDirection(1);
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % vocabList.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + vocabList.length) % vocabList.length);
  };

  const handleMastered = () => {
    onMastered(currentWord.id);
    handleNext();
  };

  if (!currentWord) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="animate-spin text-primary mb-4" size={48} />
        <p className="text-text-muted">Lade Vokabeln...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-text-main">Vokabeltrainer</h2>
        <div className="flex items-center gap-4">
          {isLoading && <Loader2 className="animate-spin text-primary" size={16} />}
          <div className="text-sm font-bold text-text-muted bg-bg-card px-4 py-2 rounded-full border border-border-theme shadow-sm">
            {currentIndex + 1} / {vocabList.length}
          </div>
        </div>
      </div>

      <div className="relative h-[400px] perspective-1000">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            initial={{ opacity: 0, x: direction * 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -100 }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            className="w-full h-full"
          >
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
              className="w-full h-full relative preserve-3d cursor-pointer"
              onClick={() => setIsFlipped(!isFlipped)}
            >
              {/* Front */}
              <div className={`absolute inset-0 bg-bg-card rounded-[2rem] p-12 shadow-xl border border-border-theme flex flex-col items-center justify-center backface-hidden ${isFlipped ? 'pointer-events-none' : ''}`}>
                <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-4">{currentWord.category}</span>
                <h3 className="text-4xl font-bold text-center mb-6 text-text-main">{currentWord.word}</h3>
                <button className="p-3 bg-bg-page rounded-full text-text-muted hover:text-primary transition-colors">
                  <Volume2 size={24} />
                </button>
                <p className="mt-auto text-text-muted text-sm font-medium">Klicke zum Umdrehen</p>
              </div>

              {/* Back */}
              <div className={`absolute inset-0 bg-primary text-white rounded-[2rem] p-12 shadow-xl flex flex-col items-center justify-center backface-hidden rotate-y-180 ${!isFlipped ? 'pointer-events-none' : ''}`}>
                <span className="text-[10px] font-bold text-blue-200 uppercase tracking-[0.2em] mb-4">Übersetzung</span>
                <h3 className="text-4xl font-bold text-center mb-8">{currentWord.translation}</h3>
                <div className="bg-white/10 p-6 rounded-2xl w-full">
                  <p className="text-[10px] text-blue-200 font-bold mb-2 uppercase tracking-wider">Beispiel</p>
                  <p className="text-lg italic leading-relaxed">"{currentWord.example}"</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-12 flex justify-center items-center gap-6">
        <button 
          onClick={handlePrev}
          className="p-4 bg-bg-card rounded-2xl shadow-sm border border-border-theme text-text-muted hover:text-text-main hover:shadow-md transition-all"
        >
          <ChevronLeft size={28} />
        </button>
        
        <button 
          onClick={handleNext}
          className="flex-1 max-w-[200px] py-4 bg-bg-page text-text-muted font-bold rounded-2xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
        >
          <X size={20} />
          <span>Noch nicht</span>
        </button>

        <button 
          onClick={handleMastered}
          className="flex-1 max-w-[200px] py-4 bg-primary text-white font-bold rounded-2xl hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all flex items-center justify-center gap-2"
        >
          <Check size={20} />
          <span>Gelernt!</span>
        </button>

        <button 
          onClick={handleNext}
          className="p-4 bg-bg-card rounded-2xl shadow-sm border border-border-theme text-text-muted hover:text-text-main hover:shadow-md transition-all"
        >
          <ChevronRight size={28} />
        </button>
      </div>

      <div className="mt-12 bg-bg-card p-6 rounded-3xl border border-border-theme shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-bold text-text-main">Dein Fortschritt</h4>
          <span className="text-primary font-bold">{progress.masteredVocab.length} Wörter gelernt</span>
        </div>
        <div className="h-2 bg-bg-page rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500" 
            style={{ width: `${(progress.masteredVocab.length / 5000) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}


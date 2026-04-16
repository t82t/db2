import { motion } from 'motion/react';
import { BookOpen, BrainCircuit, ChevronRight, CheckCircle2, TrendingUp, Star } from 'lucide-react';
import { UserProgress } from '../types';

interface DashboardProps {
  progress: UserProgress;
  setActiveTab: (tab: 'dashboard' | 'vocab' | 'grammar') => void;
}

export default function Dashboard({ progress, setActiveTab }: DashboardProps) {
  const totalGrammarScore = Object.values(progress.grammarScores).reduce((a, b) => a + b, 0);
  const avgGrammarScore = Math.round(totalGrammarScore / Object.keys(progress.grammarScores).length);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Column: Modules */}
      <div className="lg:col-span-2 space-y-8">
        <section>
          <h2 className="text-lg font-bold mb-6 text-text-main">Lerneinheiten Grammatik</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(progress.grammarScores).map(([topic, score]) => (
              <div key={topic} className="bg-bg-card p-6 rounded-2xl border border-border-theme shadow-sm flex flex-col gap-4 transition-transform hover:scale-[1.02]">
                <h3 className="font-semibold text-text-main">{topic}</h3>
                <div className="space-y-2">
                  <div className="h-2 bg-border-theme rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${score}%` }}
                      className="h-full bg-primary rounded-full"
                    />
                  </div>
                  <div className="flex justify-between text-xs font-medium text-text-muted">
                    <span>{score > 0 ? 'Fortgeschritten' : 'Startbereit'}</span>
                    <span>{score}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Right Column: Widgets */}
      <div className="space-y-6">
        {/* Vocab Trainer Card */}
        <section className="bg-primary text-white p-8 rounded-3xl shadow-lg shadow-blue-100 text-center flex flex-col gap-4">
          <p className="uppercase text-[10px] font-bold tracking-widest opacity-80">Wortschatz-Ziel</p>
          <div className="text-3xl font-extrabold">{progress.masteredVocab.length} / 5000</div>
          <p className="text-sm opacity-90">Du hast bereits {progress.masteredVocab.length} Wörter auf B2-Niveau gemeistert!</p>
          <button 
            onClick={() => setActiveTab('vocab')}
            className="bg-white text-primary py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors"
          >
            Vokabeln pauken
          </button>
        </section>

        {/* Daily Challenge */}
        <section className="bg-[#fffbeb] border border-[#fde68a] p-6 rounded-2xl">
          <span className="text-[#92400e] font-bold text-sm block mb-2">💡 Tägliche Herausforderung</span>
          <p className="text-[#b45309] text-sm leading-relaxed">
            Forme 5 Sätze von der Verbalisierung in die Nominalisierung um.
          </p>
          <div className="grid grid-cols-10 gap-1.5 mt-4">
            {[...Array(10)].map((_, i) => (
              <div key={i} className={`h-2 rounded-sm ${i < 2 ? 'bg-success-theme' : 'bg-black/5'}`} />
            ))}
          </div>
        </section>

        {/* Recently Learned */}
        <section className="bg-bg-card border border-border-theme p-6 rounded-2xl shadow-sm">
          <h4 className="text-sm font-bold mb-4">Zuletzt gelernt</h4>
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex justify-between py-2 border-b border-bg-page">
              <span className="text-text-main">Verfügung stehen</span>
              <span className="text-success-theme font-medium">Richtig</span>
            </div>
            <div className="flex justify-between py-2 border-b border-bg-page">
              <span className="text-text-main">In Erwägung ziehen</span>
              <span className="text-success-theme font-medium">Richtig</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-text-main">Auskunft geben</span>
              <span className="text-secondary font-medium">Wiederholen</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}


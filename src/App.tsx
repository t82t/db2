/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, GraduationCap, LayoutDashboard, Settings, ChevronRight, CheckCircle2, Trophy, BrainCircuit, TrendingUp } from 'lucide-react';
import { UserProgress, GrammarTopic } from './types';
import Dashboard from './components/Dashboard';
import VocabTrainer from './components/VocabTrainer';
import GrammarLab from './components/GrammarLab';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'vocab' | 'grammar'>('dashboard');
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('deutschmeister_progress');
    return saved ? JSON.parse(saved) : {
      masteredVocab: [],
      grammarScores: {
        'Passiv': 0,
        'Konjunktiv I': 0,
        'Konjunktiv II': 0,
        'Partizip I': 0,
        'Partizip II': 0,
        'Nominalisierung': 0,
        'Verbalisierung': 0,
        'Pronominaladverbien': 0,
        'Nomen-Verb-Verbindungen': 0
      }
    };
  });

  useEffect(() => {
    localStorage.setItem('deutschmeister_progress', JSON.stringify(progress));
  }, [progress]);

  const updateGrammarScore = (topic: GrammarTopic, score: number) => {
    setProgress(prev => ({
      ...prev,
      grammarScores: {
        ...prev.grammarScores,
        [topic]: Math.max(prev.grammarScores[topic], score)
      }
    }));
  };

  const markVocabMastered = (id: string) => {
    if (!progress.masteredVocab.includes(id)) {
      setProgress(prev => ({
        ...prev,
        masteredVocab: [...prev.masteredVocab, id]
      }));
    }
  };

  return (
    <div className="min-h-screen bg-bg-page text-text-main font-sans flex">
      {/* Sidebar Navigation */}
      <aside className="fixed inset-y-0 left-0 w-60 bg-bg-card border-r border-border-theme p-8 flex flex-col gap-10 z-50 hidden md:flex">
        <div className="text-2xl font-extrabold text-primary tracking-tight">
          DeutschPro B2
        </div>
        
        <nav>
          <ul className="flex flex-col gap-3">
            <SidebarNavButton 
              active={activeTab === 'dashboard'} 
              onClick={() => setActiveTab('dashboard')}
              icon={<LayoutDashboard size={20} />}
              label="Dashboard"
            />
            <SidebarNavButton 
              active={activeTab === 'vocab'} 
              onClick={() => setActiveTab('vocab')}
              icon={<BookOpen size={20} />}
              label="Vokabeltrainer"
            />
            <SidebarNavButton 
              active={activeTab === 'grammar'} 
              onClick={() => setActiveTab('grammar')}
              icon={<BrainCircuit size={20} />}
              label="Grammatik"
            />
            <SidebarNavButton 
              active={false} 
              onClick={() => {}}
              icon={<TrendingUp size={20} />}
              label="Fortschritt"
            />
          </ul>
        </nav>

        <div className="mt-auto flex items-center gap-3 text-text-muted hover:text-text-main cursor-pointer transition-colors p-3 rounded-lg hover:bg-gray-50">
          <Settings size={20} />
          <span className="font-medium">Einstellungen</span>
        </div>
      </aside>

      {/* Mobile Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-bg-card border-t border-border-theme px-6 py-3 flex justify-around items-center z-50 md:hidden">
        <NavButton 
          active={activeTab === 'dashboard'} 
          onClick={() => setActiveTab('dashboard')}
          icon={<LayoutDashboard size={24} />}
          label="Home"
        />
        <NavButton 
          active={activeTab === 'vocab'} 
          onClick={() => setActiveTab('vocab')}
          icon={<BookOpen size={24} />}
          label="Vokabeln"
        />
        <NavButton 
          active={activeTab === 'grammar'} 
          onClick={() => setActiveTab('grammar')}
          icon={<BrainCircuit size={24} />}
          label="Grammatik"
        />
      </nav>

      {/* Main Content */}
      <main className="flex-1 md:ml-60 p-6 md:p-10 min-h-screen">
        <header className="mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-text-main">Willkommen zurück!</h1>
            <p className="text-text-muted mt-1">Dein Weg zum B2 Zertifikat: {Math.round((progress.masteredVocab.length / 5000) * 100)}% abgeschlossen</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-bg-card px-5 py-3 rounded-xl border border-border-theme shadow-sm flex flex-col min-w-[120px]">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">🔥 Streak</span>
              <span className="text-lg font-bold">12 Tage</span>
            </div>
            <div className="bg-bg-card px-5 py-3 rounded-xl border border-border-theme shadow-sm flex flex-col min-w-[120px]">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">💎 XP</span>
              <span className="text-lg font-bold">{progress.masteredVocab.length * 10}</span>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'dashboard' && <Dashboard progress={progress} setActiveTab={setActiveTab} />}
            {activeTab === 'vocab' && <VocabTrainer progress={progress} onMastered={markVocabMastered} />}
            {activeTab === 'grammar' && <GrammarLab progress={progress} onUpdateScore={updateGrammarScore} />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

function SidebarNavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <li>
      <button 
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${active ? 'bg-primary-light text-primary' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
      >
        {icon}
        <span>{label}</span>
      </button>
    </li>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all duration-200 ${active ? 'text-primary' : 'text-text-muted hover:text-text-main'}`}
    >
      <div className={`p-2 rounded-xl transition-colors ${active ? 'bg-primary-light' : ''}`}>
        {icon}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
    </button>
  );
}



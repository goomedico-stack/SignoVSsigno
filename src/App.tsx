import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Heart, 
  Users, 
  Zap, 
  Briefcase, 
  AlertTriangle, 
  Moon, 
  ChevronRight, 
  ChevronLeft,
  Brain,
  Activity,
  Lightbulb,
  BarChart3,
  RefreshCw,
  Home,
  MessageCircle,
  LayoutDashboard,
  Swords,
  Send,
  Share2
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Markdown from 'react-markdown';
import { SIGNS, type SignID, type SignData } from './constants';
import { getDailyTip, getConfrontationDiagnosis } from './services/geminiService';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const SituationIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'amor': return <Heart className="w-5 h-5 text-pink-400" />;
    case 'familia': return <Users className="w-5 h-5 text-blue-400" />;
    case 'brigas': return <Zap className="w-5 h-5 text-orange-400" />;
    case 'projetos': return <Briefcase className="w-5 h-5 text-purple-400" />;
    case 'traicoes': return <AlertTriangle className="w-5 h-5 text-red-400" />;
    case 'sonhos': return <Moon className="w-5 h-5 text-indigo-400" />;
    default: return <Sparkles className="w-5 h-5" />;
  }
};

const Card = ({ children, className, id, hover = false }: { children: React.ReactNode; className?: string; id?: string, hover?: boolean }) => (
  <motion.div 
    id={id} 
    whileHover={hover ? { y: -2, scale: 1.005 } : undefined}
    transition={{ duration: 0.3, ease: "easeOut" }}
    className={cn("glass rounded-3xl p-8", className)}
  >
    {children}
  </motion.div>
);

// --- App Internal Views ---

type View = 'selector' | 'explorer' | 'quiz' | 'feed' | 'vs';

export default function App() {
  const [view, setView] = useState<View>('selector');
  const [selectedSign, setSelectedSign] = useState<SignData | null>(null);
  const [dailyTip, setDailyTip] = useState<string>('');
  const [loadingTip, setLoadingTip] = useState(false);
  const [moodHistory] = useState([
    { day: 'Seg', energy: 65, emotional: 80, focus: 45 },
    { day: 'Ter', energy: 75, emotional: 70, focus: 60 },
    { day: 'Qua', energy: 60, emotional: 85, focus: 55 },
    { day: 'Qui', energy: 85, emotional: 60, focus: 80 },
    { day: 'Sex', energy: 90, emotional: 50, focus: 75 },
  ]);

  const handleSignSelect = (sign: SignData) => {
    setSelectedSign(sign);
    setView('explorer');
    fetchTip(sign.name, "curioso");
  };

  const fetchTip = async (name: string, mood: string) => {
    setLoadingTip(true);
    const tip = await getDailyTip(name, mood);
    setDailyTip(tip);
    setLoadingTip(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0b1e] text-white font-sans selection:bg-purple-500/30 overflow-x-hidden">
      {/* Background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      <header className="relative z-10 px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-4 group cursor-pointer" onClick={() => setView('selector')}>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold/80 to-gold flex items-center justify-center shadow-2xl shadow-gold/20 transform group-hover:rotate-12 transition-transform">
            <Sparkles className="w-7 h-7 text-deep" />
          </div>
          <div>
            <h1 className="text-3xl font-serif font-bold tracking-tight text-white">
              Signo <span className="text-gold italic font-light">vc</span> Signo
            </h1>
            <p className="text-[10px] uppercase tracking-[0.3em] font-display text-white/30">Behavioral Intelligence</p>
          </div>
        </div>
        
        {selectedSign && (
          <nav className="flex gap-1 glass p-1.5 rounded-full backdrop-blur-2xl">
            {[
              { id: 'explorer', icon: LayoutDashboard, label: 'Painel' },
              { id: 'vs', icon: Swords, label: 'Confronto' },
              { id: 'feed', icon: MessageCircle, label: 'Dicas' },
              { id: 'quiz', icon: RefreshCw, label: 'Fases' }
            ].map((n) => (
              <button
                key={n.id}
                id={`nav-${n.id}`}
                onClick={() => setView(n.id as View)}
                className={cn(
                  "flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-500",
                  view === n.id ? "bg-white text-deep shadow-xl" : "text-white/40 hover:text-white/70"
                )}
              >
                <n.icon className={cn("w-3.5 h-3.5", view === n.id ? "text-deep" : "text-current")} />
                <span className="hidden lg:inline">{n.label}</span>
              </button>
            ))}
          </nav>
        )}
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-6 pb-20">
        <AnimatePresence mode="wait">
          {view === 'selector' && (
            <motion.div
              key="selector"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-6 max-w-2xl mx-auto mb-20">
                <h2 className="text-6xl sm:text-8xl font-serif font-bold leading-[0.9] tracking-tighter">
                  A verdade <br/> <span className="text-gold italic font-light">nas estrelas.</span>
                </h2>
                <p className="text-white/40 text-xl font-light tracking-wide max-w-lg mx-auto">
                  Análise comportamental baseada no seu signo. Clean, direto e profundo.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {Object.values(SIGNS).map((sign) => (
                  <motion.button
                    key={sign.id}
                    id={`sign-${sign.id}`}
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSignSelect(sign)}
                    className="flex flex-col items-center gap-4 p-8 rounded-[2rem] glass hover:bg-white/[0.08] hover:border-gold/30 transition-all group relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-2 opacity-5 scale-150 rotate-12 group-hover:rotate-45 transition-transform">
                       <Sparkles className="w-12 h-12" />
                    </div>
                    <span className="text-5xl transform group-hover:scale-110 transition-transform duration-500">{sign.emoji}</span>
                    <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/40 group-hover:text-gold transition-colors">
                      {sign.name}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {view === 'explorer' && selectedSign && (
            <motion.div
              key="explorer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6"
            >
              <Card className="md:col-span-12 flex flex-col md:flex-row items-center gap-12 glass hover:bg-white/[0.05] transition-all border-gold/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform">
                   <Sparkles className="w-24 h-24" />
                </div>
                <div className="w-44 h-44 rounded-full glass flex items-center justify-center text-8xl shadow-2xl relative z-10">
                  <div className="absolute inset-0 rounded-full bg-gold/10 animate-pulse" />
                  <span className="relative z-10">{selectedSign.emoji}</span>
                </div>
                <div className="flex-1 text-center md:text-left space-y-4 relative z-10">
                  <div className="flex flex-wrap justify-center md:justify-start gap-4">
                    <span className="px-5 py-2 rounded-full glass-dark text-gold text-[10px] uppercase font-bold tracking-[0.3em] border-gold/20">
                      Elemento {selectedSign.element}
                    </span>
                  </div>
                  <h3 className="text-6xl font-serif font-bold tracking-tight text-white mb-2">{selectedSign.name}</h3>
                  <div className="flex flex-wrap justify-center md:justify-start gap-6 pt-2">
                    {selectedSign.traits.map(t => (
                      <span key={t} className="text-white/30 text-sm font-light tracking-widest uppercase italic">/{t}</span>
                    ))}
                  </div>
                </div>
                <div className="h-full items-center hidden md:flex relative z-10">
                  <button 
                    onClick={() => setView('selector')}
                    className="p-5 rounded-full glass hover:bg-white/10 transition-all border-white/5 group/btn"
                    title="Mudar Signo"
                  >
                    <RefreshCw className="w-6 h-6 text-gold/40 group-hover/btn:rotate-180 transition-transform duration-700" />
                  </button>
                </div>
              </Card>

              {/* Behavior Grid */}
              <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {Object.entries(selectedSign.situations).map(([key, value]) => (
                  <Card key={key} id={`behavior-${key}`} hover className="hover:bg-white/[0.08] transition-all duration-500 group relative">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 rounded-2xl glass-dark group-hover:scale-110 transition-transform">
                        <SituationIcon type={key} />
                      </div>
                      <h4 className="font-serif text-xl font-bold capitalize tracking-tight">{key}</h4>
                    </div>
                    <p className="text-base text-white/50 leading-relaxed group-hover:text-white/80 transition-colors font-light">
                      {value}
                    </p>
                  </Card>
                ))}
              </div>

              {/* Sidebar/Insights */}
              <div className="md:col-span-4 space-y-6">
                <Card className="glass group">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold/60 mb-8 flex items-center gap-3">
                    <BarChart3 className="w-4 h-4" />
                    Perfil Energético
                  </h4>
                  <div className="h-64 w-full relative" id="radar-container">
                    <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={[
                        { subject: 'Amor', A: 80 },
                        { subject: 'Foco', A: 90 },
                        { subject: 'Lógica', A: 65 },
                        { subject: 'Ego', A: 70 },
                        { subject: 'Social', A: 85 },
                      ]}>
                        <PolarGrid stroke="rgba(212,175,55,0.05)" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontWeight: 300 }} />
                        <Radar
                          name={selectedSign.name}
                          dataKey="A"
                          stroke="#D4AF37"
                          fill="#D4AF37"
                          fillOpacity={0.15}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                <Card className="space-y-6 relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-4 opacity-5">
                      <Brain className="w-12 h-12" />
                   </div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-rose/60 flex items-center gap-3">
                    <Brain className="w-4 h-4" />
                    Saúde Mental
                  </h4>
                  <p className="text-lg text-white/70 italic font-serif leading-relaxed">
                    "{selectedSign.wellbeing.mental}"
                  </p>
                  <div className="pt-6 border-t border-white/5">
                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold/60 flex items-center gap-3 mb-3">
                      <Activity className="w-4 h-4" />
                      Vitalidade Física
                    </h4>
                    <p className="text-base text-white/50 font-light leading-relaxed">
                      {selectedSign.wellbeing.physical}
                    </p>
                  </div>
                </Card>
              </div>
            </motion.div>
          )}

          {view === 'feed' && selectedSign && (
            <motion.div
              key="feed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl mx-auto space-y-6"
            >
              <div className="flex items-center justify-between mb-12">
                <h3 className="text-3xl font-serif font-bold tracking-tight">Sussurros das Estrelas</h3>
                <button 
                  onClick={() => fetchTip(selectedSign.name, "reflexivo")}
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold hover:text-gold/80 transition-colors group"
                >
                  <RefreshCw className={cn("w-4 h-4", loadingTip && "animate-spin")} />
                  <span>Sincronizar</span>
                </button>
              </div>

              <Card className={cn(
                "relative overflow-hidden transition-all duration-700 glass border-gold/10",
                loadingTip ? "opacity-50 blur-lg" : "opacity-100 blur-0"
              )}>
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <Sparkles className="w-24 h-24 text-gold" />
                </div>
                <div className="relative z-10 space-y-6">
                  <div className="inline-flex px-4 py-1.5 rounded-full glass-dark text-gold text-[10px] font-bold uppercase tracking-[0.2em] border-gold/20">
                    O Insight do Dia
                  </div>
                  <p className="text-2xl leading-[1.6] font-serif italic text-white/90">
                    "{dailyTip || "Aguardando o alinhamento planetário..."}"
                  </p>
                </div>
              </Card>

              <div className="space-y-6 pt-10">
                 <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 px-2">Variação Energética</h4>
                 <Card className="p-4 overflow-hidden shadow-2xl glass border-white/5">
                    <div className="h-48 w-full relative" id="area-container">
                      <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                        <AreaChart data={moodHistory}>
                          <defs>
                            <linearGradient id="colorEn" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <Tooltip 
                            contentStyle={{ background: '#05060F', border: 'none', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)' }}
                            itemStyle={{ color: '#fff', fontSize: '10px', textTransform: 'uppercase' }}
                          />
                          <Area type="monotone" dataKey="energy" stroke="#D4AF37" strokeWidth={2} fillOpacity={1} fill="url(#colorEn)" />
                          <Area type="monotone" dataKey="focus" stroke="#E8A8B8" strokeWidth={1} strokeDasharray="5 5" fillOpacity={0} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>
              </div>
            </motion.div>
          )}

          {view === 'quiz' && selectedSign && (
             <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-2xl mx-auto"
            >
              <Quiz sign={selectedSign} onComplete={() => setView('explorer')} />
            </motion.div>
          )}

          {view === 'vs' && selectedSign && (
            <motion.div
              key="vs"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto"
            >
              <Confronto userSign={selectedSign} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Nav for Mobile */}
      {selectedSign && (
        <div className="fixed bottom-0 left-0 right-0 p-8 z-50 md:hidden bg-gradient-to-t from-deep via-deep/90 to-transparent">
             <div className="flex justify-around items-center glass p-2 rounded-[2.5rem] shadow-2xl">
                 <NavButton active={view === 'explorer'} onClick={() => setView('explorer')} icon={LayoutDashboard} />
                 <NavButton active={view === 'vs'} onClick={() => setView('vs')} icon={Swords} />
                 <NavButton active={view === 'feed'} onClick={() => setView('feed')} icon={MessageCircle} />
                 <NavButton active={view === 'quiz'} onClick={() => setView('quiz')} icon={RefreshCw} />
                 <NavButton active={view === 'selector'} onClick={() => setView('selector')} icon={Home} />
             </div>
        </div>
      )}
    </div>
  );
}

const NavButton = ({ active, onClick, icon: Icon }: { active: boolean, onClick: () => void, icon: any }) => (
  <motion.button 
    onClick={onClick}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className={cn(
      "p-4 rounded-2xl transition-all duration-300",
      active ? "bg-purple-500 text-white shadow-lg shadow-purple-500/40 scale-110" : "text-white/40"
    )}
  >
    <Icon className="w-6 h-6" />
  </motion.button>
);

// --- Quiz Component ---

const Quiz = ({ sign, onComplete }: { sign: SignData; onComplete: () => void }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]); // Using indices for logic
  const [finished, setFinished] = useState(false);

  const questions = [
    {
      q: "Um conflito inesperado acontece com alguém próximo. Qual seu primeiro impulso?",
      options: [
        "Falar tudo o que penso na hora, sem filtros.",
        "Me afastar e analisar friamente cada palavra.",
        "Tentar apaziguar, mesmo que eu saia prejudicado.",
        "Ficar em silêncio, mas planejar minha defesa."
      ]
    },
    {
      q: "Você recebe uma proposta que envolve um grande risco emocional ou financeiro.",
      options: [
        "Mergulho de cabeça se meu coração bater forte.",
        "Faço uma lista de prós e contras exaustiva.",
        "Peço a opinião de todas as pessoas que confio.",
        "Sigo minha intuição, ela nunca falha no escuro."
      ]
    },
    {
      q: "O que mais drena sua energia mental hoje?",
      options: [
        "A sensação de que estou estagnado.",
        "Pessoas que não são claras com suas intenções.",
        "O excesso de responsabilidades que assumi.",
        "O medo de perder o controle sobre meu futuro."
      ]
    }
  ];

  const handleAnswer = (index: number) => {
    const newAnswers = [...answers, index];
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    // Basic logic mapping: 0,3 tend towards impulsive/protective; 1,2 tend towards analytical/conciliatory
    const score = answers.reduce((a, b) => a + b, 0);
    const pathType = score <= 4 ? "Ação & Impulso" : "Reflexão & Estratégia";

    return (
      <Card className="text-center space-y-6 border-purple-500/30 bg-purple-900/10">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center mx-auto mb-4 shadow-xl shadow-purple-500/20">
          <Brain className="w-10 h-10 text-white" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold">Diagnóstico de Comportamento</h3>
          <p className="text-purple-300 font-medium lowercase tracking-widest text-xs">Fase Atual: {pathType}</p>
        </div>
        
        <p className="text-white/80 leading-relaxed">
          Para o signo de {sign.name}, suas escolhas indicam que você está operando em um modo de {pathType === 'Ação & Impulso' ? 'conquista rápida e proteção de território' : 'preservação de energia e busca por clareza'}.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-left">
            <h5 className="text-[10px] font-bold text-red-400 uppercase mb-2 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> Risco de Problemas
            </h5>
            <p className="text-sm text-white/70">
              {pathType === 'Ação & Impulso' ? 'Passar por cima de sentimentos alheios em busca de resultados.' : 'Perder oportunidades por excesso de cautela ou medo do julgamento.'}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-left">
            <h5 className="text-[10px] font-bold text-green-400 uppercase mb-2 flex items-center gap-1">
              <Lightbulb className="w-3 h-3" /> Caminho da Solução
            </h5>
            <p className="text-sm text-white/70">
              {pathType === 'Ação & Impulso' ? 'Pratique o silêncio estratégico por 24h antes de grandes decisões.' : 'Escolha um campo para agir mesmo sem ter todas as respostas.'}
            </p>
          </div>
        </div>

        <button 
          onClick={onComplete}
          className="w-full py-4 bg-white text-[#0a0b1e] rounded-xl font-bold hover:shadow-lg transition-all"
        >
          Integrar ao Painel
        </button>
      </Card>
    );
  }

  return (
    <Card className="space-y-8 border-white/10">
      <div className="flex justify-between items-center mb-4">
        <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Pergunta {step + 1} de {questions.length}</span>
        <div className="flex gap-1">
          {questions.map((_, i) => (
            <div key={i} className={cn("w-8 h-1 rounded-full transition-all duration-500", i <= step ? "bg-purple-500" : "bg-white/5")} />
          ))}
        </div>
      </div>
      <motion.h3 
        key={step}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-bold leading-tight min-h-[4rem]"
      >
        {questions[step].q}
      </motion.h3>
      <div className="grid grid-cols-1 gap-3">
        {questions[step].options.map((opt, idx) => (
          <motion.button
            key={opt}
            whileHover={{ x: 4, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleAnswer(idx)}
            className="text-left p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all duration-300 group"
          >
            <div className="flex items-center gap-4">
              <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-xs font-bold text-white/30 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                {idx + 1}
              </span>
              <span className="flex-1">{opt}</span>
            </div>
          </motion.button>
        ))}
      </div>
    </Card>
  );
};

// --- Confronto (VS) Component ---

const CONFRONT_CATEGORIES = [
  { id: 'amor', label: 'Amor & Paixão', emoji: '❤️' },
  { id: 'brigas', label: 'Brigas & Tretas', emoji: '🔥' },
  { id: 'familia', label: 'Família & Convivência', emoji: '🏠' },
  { id: 'trabalho', label: 'Projetos & Carreira', emoji: '💼' },
  { id: 'sexo', label: 'Desejos & Fetiches', emoji: '🫦' },
  { id: 'traicao', label: 'Traição & Ciúme', emoji: '🕵️' },
  { id: 'odio', label: 'Rancor & Ódio', emoji: '💀' },
  { id: 'amizade', label: 'Amizade & Lealdade', emoji: '🤝' },
];

const Confronto = ({ userSign }: { userSign: SignData }) => {
  const [targetSign, setTargetSign] = useState<SignData | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [problem, setProblem] = useState('');
  const [diagnosis, setDiagnosis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleDiagnose = async () => {
    if (!targetSign || !problem.trim() || !category) return;
    setLoading(true);
    const categoryLabel = CONFRONT_CATEGORIES.find(c => c.id === category)?.label || category;
    const result = await getConfrontationDiagnosis(userSign.name, targetSign.name, categoryLabel, problem);
    setDiagnosis(result);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2 mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-gold text-[10px] font-bold uppercase tracking-[0.2em] border border-gold/20 mb-6">
          <Swords className="w-3.5 h-3.5" /> Clima Comportamental
        </div>
        <h3 className="text-5xl font-serif font-bold tracking-tight mb-4">O Confronto</h3>
        <p className="text-white/30 max-w-sm mx-auto font-light leading-relaxed">Coloque dois comportamentos frente a frente e receba o diagnóstico real sem filtros.</p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-12">
        <div className="relative group">
          <div className="absolute -inset-4 bg-gold/10 rounded-full blur-2xl group-hover:bg-gold/20 transition-all" />
          <div className="relative flex flex-col items-center gap-4">
            <div className="w-28 h-28 rounded-full bg-white/5 flex items-center justify-center text-5xl border border-white/10 shadow-2xl">
              {userSign.emoji}
            </div>
            <span className="font-bold text-xs uppercase tracking-widest text-white/40">{userSign.name}</span>
          </div>
        </div>

        <div className="relative w-16 h-16 flex items-center justify-center hidden md:flex">
          <div className="absolute inset-0 bg-white/5 rounded-full animate-ping opacity-20" />
          <div className="relative z-10 font-serif italic text-3xl text-gold">vs</div>
        </div>

        {targetSign ? (
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative group cursor-pointer"
            onClick={() => { setTargetSign(null); setDiagnosis(null); }}
          >
            <div className="absolute -inset-4 bg-rose/10 rounded-full blur-2xl group-hover:bg-rose/20 transition-all" />
            <div className="relative flex flex-col items-center gap-4">
              <div className="w-28 h-28 rounded-full bg-white/10 flex items-center justify-center text-5xl border border-rose/30 shadow-2xl overflow-hidden group">
                {targetSign.emoji}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <RefreshCw className="w-6 h-6 text-white" />
                </div>
              </div>
              <span className="font-bold text-xs uppercase tracking-widest text-rose">{targetSign.name}</span>
            </div>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <div className="w-28 h-28 rounded-full bg-white/5 border-2 border-dashed border-white/10 flex items-center justify-center text-white/10 animate-pulse">
              <Users className="w-8 h-8" />
            </div>
            <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">Alvo</span>
          </div>
        )}
      </div>

      {!targetSign && (
        <Card className="bg-black/20 border-white/5">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-4 px-2">Com quem você está lidando?</h4>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
            {Object.values(SIGNS).map((s) => (
              <button
                key={s.id}
                disabled={s.id === userSign.id}
                onClick={() => setTargetSign(s)}
                className={cn(
                  "flex flex-col items-center gap-2 p-3 rounded-2xl transition-all duration-300",
                  s.id === userSign.id ? "opacity-20 cursor-not-allowed" : "hover:bg-white/10 active:scale-95"
                )}
              >
                <span className="text-2xl">{s.emoji}</span>
                <span className="text-[9px] font-bold uppercase opacity-60">{s.name}</span>
              </button>
            ))}
          </div>
        </Card>
      )}

      {targetSign && !diagnosis && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 max-w-xl mx-auto">
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 text-center">Foco do Confronto</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CONFRONT_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  className={cn(
                    "flex flex-col items-center gap-1 p-3 rounded-xl border text-[10px] font-bold uppercase tracking-tighter transition-all",
                    category === c.id 
                    ? "bg-white text-[#0a0b1e] border-white shadow-lg shadow-white/10" 
                    : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
                  )}
                >
                  <span className="text-lg">{c.emoji}</span>
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative group">
            <textarea
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="Descreva a situação em detalhes..."
              className="w-full h-40 p-6 bg-white/5 border border-white/10 rounded-3xl focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold/30 resize-none text-white placeholder:text-white/20 transition-all text-base leading-relaxed"
            />
          </div>
          
          <motion.button
            disabled={loading || !problem.trim() || !category}
            onClick={handleDiagnose}
            whileHover={{ scale: 1.02, boxShadow: '0 20px 25px -5px rgba(196, 147, 63, 0.1)' }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-5 bg-gold text-[#0a0b1e] rounded-2xl font-bold flex items-center justify-center gap-3 disabled:opacity-50 transition-all overflow-hidden group"
          >
            {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5 group-hover:scale-125 transition-transform" />}
            <span className="uppercase tracking-widest text-xs font-bold">{loading ? 'Desvendando...' : 'Realizar Diagnóstico'}</span>
          </motion.button>
        </motion.div>
      )}

      {diagnosis && (
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
          <Card className="relative overflow-hidden border-rose-500/20 bg-rose-900/5">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
              <Swords className="w-32 h-32" />
            </div>
            <div className="markdown-body prose prose-invert max-w-none 
              prose-p:text-white/80 prose-p:leading-[1.8] prose-p:text-base prose-p:mb-6
              prose-headings:text-white prose-headings:font-bold prose-headings:text-2xl prose-headings:mt-10 prose-headings:mb-6
              prose-li:text-white/70 prose-li:text-base prose-li:mb-2
              prose-strong:text-gold prose-strong:font-bold">
              <Markdown>{diagnosis}</Markdown>
            </div>
            
            <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    const shareText = `Diagnóstico Signo vc Signo (${userSign.name} vs ${targetSign?.name}):\n\n${diagnosis}`;
                    if (navigator.share) {
                      navigator.share({
                        title: 'Meu Diagnóstico Astrológico',
                        text: shareText,
                        url: window.location.href,
                      }).catch(console.error);
                    } else {
                      navigator.clipboard.writeText(shareText);
                      alert('Copiado para a área de transferência!');
                    }
                  }}
                  className="flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-[#0a0b1e] text-[10px] font-bold uppercase tracking-widest hover:bg-gold/90 transition-all shadow-lg shadow-gold/20"
                >
                  <Share2 className="w-3 h-3" />
                  Compartilhar
                </button>
                <button
                  onClick={() => { setDiagnosis(null); setProblem(''); }}
                  className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/10 transition-all"
                >
                  <RefreshCw className="w-3 h-3" />
                  Novo Confronto
                </button>
              </div>
              <p className="text-[10px] text-white/30 uppercase tracking-[.2em]">O cosmos falou. Você decide o caminho.</p>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

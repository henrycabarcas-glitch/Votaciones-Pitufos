import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, User, BarChart3, ArrowLeft, Trophy, Trash2 } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Types ---
type Candidate = {
  id: string;
  name: string;
  color: string;
  imageUrl: string;
};

type Vote = {
  candidateId: string;
  timestamp: number;
};

// --- Constants ---
const CANDIDATES: Candidate[] = [
  { id: '01', name: 'Candidato #01', color: '#ef4444', imageUrl: '/candidato-01.jpg' },
  { id: '02', name: 'Candidato #02', color: '#3b82f6', imageUrl: '/candidato-02.jpg' },
  { id: '03', name: 'Candidata #03', color: '#10b981', imageUrl: '/candidata-03.jpg' },
  { id: '04', name: 'Candidato #04', color: '#f59e0b', imageUrl: '/candidato-04.jpg' },
  { id: '05', name: 'Candidata #05', color: '#8b5cf6', imageUrl: '/candidata-05.jpg' },
];

export default function App() {
  const [votes, setVotes] = useState<Vote[]>([]);
  const [view, setView] = useState<'voting' | 'success' | 'results'>('voting');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  // --- Handlers ---
  const handleVote = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setVotes((prev) => [...prev, { candidateId: candidate.id, timestamp: Date.now() }]);
    setView('success');
    
    // Trigger confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: [candidate.color, '#ffffff']
    });

    // Auto-return to voting screen after 3 seconds
    setTimeout(() => {
      setView('voting');
      setSelectedCandidate(null);
    }, 3000);
  };

  // --- Calculations ---
  const results = CANDIDATES.map(candidate => ({
    ...candidate,
    votes: votes.filter(v => v.candidateId === candidate.id).length
  })).sort((a, b) => b.votes - a.votes);

  const totalVotes = votes.length;
  const winner = totalVotes > 0 ? results[0] : null;

  return (
    <div className="min-h-screen bg-sky-50 font-sans text-slate-800">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-sky-100 p-4 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="Logo Jardín Infantil Los Pitufos" 
              className="w-12 h-12 sm:w-16 sm:h-16 object-contain drop-shadow-sm"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null; // Prevent infinite loop
                target.src = 'https://ui-avatars.com/api/?name=Los+Pitufos&background=0ea5e9&color=fff&rounded=true&bold=true';
              }}
            />
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-sky-900 leading-tight">Jardín Los Pitufos</h1>
              <p className="text-xs sm:text-sm text-sky-600 font-medium">Elecciones Estudiantiles</p>
            </div>
          </div>
          
          {view === 'voting' ? (
            <button 
              onClick={() => setView('results')}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-sm font-medium transition-colors"
            >
              <BarChart3 size={16} />
              <span className="hidden sm:inline">Ver Resultados</span>
            </button>
          ) : (
            <button 
              onClick={() => setView('voting')}
              className="flex items-center gap-2 px-4 py-2 bg-sky-100 hover:bg-sky-200 text-sky-700 rounded-full text-sm font-medium transition-colors"
            >
              <ArrowLeft size={16} />
              <span className="hidden sm:inline">Volver a Votar</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
        <AnimatePresence mode="wait">
          
          {/* VOTING VIEW */}
          {view === 'voting' && (
            <motion.div
              key="voting"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
                  ¿Quién será nuestro representante?
                </h2>
                <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                  Toca la foto de tu candidato favorito para darle tu voto. ¡Tu participación es muy importante!
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6">
                {CANDIDATES.map((candidate) => (
                  <motion.button
                    key={candidate.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleVote(candidate)}
                    className="group relative flex flex-col items-center bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border-2 border-transparent focus:outline-none focus:ring-4 focus:ring-sky-200"
                    style={{ borderColor: candidate.color + '20' }}
                  >
                    <div 
                      className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-4 border-4 shadow-inner transition-transform duration-300 group-hover:scale-105"
                      style={{ borderColor: candidate.color }}
                    >
                      <img 
                        src={candidate.imageUrl} 
                        alt={candidate.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 text-center leading-tight mb-1">
                      {candidate.name}
                    </h3>
                    <div 
                      className="w-8 h-1 rounded-full mt-2 transition-all duration-300 group-hover:w-16"
                      style={{ backgroundColor: candidate.color }}
                    />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* SUCCESS VIEW */}
          {view === 'success' && selectedCandidate && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6"
            >
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="w-32 h-32 rounded-full flex items-center justify-center mb-4 shadow-2xl"
                style={{ backgroundColor: selectedCandidate.color }}
              >
                <CheckCircle2 size={64} className="text-white" />
              </motion.div>
              
              <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-800">
                ¡Voto Registrado!
              </h2>
              
              <div className="bg-white px-8 py-6 rounded-3xl shadow-sm border border-slate-100">
                <p className="text-xl text-slate-600 mb-2">Has votado por:</p>
                <p className="text-3xl font-bold" style={{ color: selectedCandidate.color }}>
                  {selectedCandidate.name}
                </p>
              </div>
              
              <p className="text-slate-400 animate-pulse mt-8">
                Preparando la siguiente votación...
              </p>
            </motion.div>
          )}

          {/* RESULTS VIEW */}
          {view === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2 relative">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
                  Resultados Actuales
                </h2>
                <p className="text-slate-500 text-lg">
                  Total de votos emitidos: <span className="font-bold text-slate-700">{totalVotes}</span>
                </p>
                {totalVotes > 0 && (
                  <button
                    onClick={() => {
                      if (window.confirm('¿Estás seguro de que deseas eliminar todos los votos? Esta acción no se puede deshacer.')) {
                        setVotes([]);
                      }
                    }}
                    className="absolute top-0 right-0 flex items-center gap-2 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-sm font-medium transition-colors border border-red-100"
                  >
                    <Trash2 size={16} />
                    <span className="hidden sm:inline">Reiniciar Votos</span>
                  </button>
                )}
              </div>

              {totalVotes === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-slate-100">
                  <BarChart3 size={48} className="mx-auto text-slate-300 mb-4" />
                  <h3 className="text-xl font-bold text-slate-700 mb-2">Aún no hay votos</h3>
                  <p className="text-slate-500">Sé el primero en votar por tu candidato favorito.</p>
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 space-y-6">
                  
                  {/* Winner Highlight */}
                  {winner && winner.votes > 0 && (
                    <div className="flex items-center gap-4 p-4 bg-amber-50 rounded-2xl border border-amber-100 mb-8">
                      <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                        <Trophy size={24} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-amber-700 uppercase tracking-wider">Liderando</p>
                        <p className="text-xl font-bold text-slate-800">{winner.name}</p>
                      </div>
                    </div>
                  )}

                  {/* Bars */}
                  <div className="space-y-6">
                    {results.map((candidate, index) => {
                      const percentage = totalVotes > 0 ? Math.round((candidate.votes / totalVotes) * 100) : 0;
                      
                      return (
                        <div key={candidate.id} className="space-y-2">
                          <div className="flex justify-between items-end">
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-bold text-slate-400 w-4">{index + 1}.</span>
                              <div className="w-8 h-8 rounded-full overflow-hidden border-2" style={{ borderColor: candidate.color }}>
                                <img src={candidate.imageUrl} alt={candidate.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              </div>
                              <span className="font-bold text-slate-700">{candidate.name}</span>
                            </div>
                            <div className="text-right">
                              <span className="font-bold text-lg text-slate-800">{candidate.votes}</span>
                              <span className="text-sm text-slate-500 ml-1">votos ({percentage}%)</span>
                            </div>
                          </div>
                          
                          <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${percentage}%` }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className="h-full rounded-full"
                              style={{ backgroundColor: candidate.color }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
}

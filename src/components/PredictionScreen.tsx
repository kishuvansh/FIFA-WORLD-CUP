import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Match } from '../types';
import { Trophy, ArrowRight, XCircle, CheckCircle2, Calendar, MapPin, Sparkles, HelpCircle } from 'lucide-react';
import { playSuccessSound, playFailureSound } from '../utils/audio';

interface PredictionScreenProps {
  key?: string;
  match: Match;
  score: number;
  highScore: number;
  onPrediction: (selected: 'A' | 'B') => void;
  isRevealing: boolean;
  selectedWinner: 'A' | 'B' | null;
  onNextMatch: () => void;
  onGameOver: () => void;
  totalMatches: number;
  currentMatchIndex: number;
}

export default function PredictionScreen({
  match,
  score,
  highScore,
  onPrediction,
  isRevealing,
  selectedWinner,
  onNextMatch,
  onGameOver,
  totalMatches,
  currentMatchIndex,
}: PredictionScreenProps) {
  const [hoveredCard, setHoveredCard] = useState<'A' | 'B' | null>(null);

  const handleCardClick = (team: 'A' | 'B') => {
    if (isRevealing) return;
    onPrediction(team);
  };

  const isCorrect = selectedWinner !== null && selectedWinner === match.winner;
  const isIncorrect = selectedWinner !== null && selectedWinner !== match.winner;

  // FlagCDN image URL helper
  const getFlagUrl = (code: string) => {
    return `https://flagcdn.com/w320/${code.toLowerCase()}.png`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-4xl mx-auto px-4 py-4 md:py-8"
    >
      {/* Stadium HUD Header */}
      <div className="mb-6 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-900/40 border border-slate-800/60 rounded-xl p-4 backdrop-blur-md">
        <div>
          <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest block mb-1">
            {match.stage}
          </span>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-slate-500" />
              {match.date}
            </span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-slate-500" />
              {match.venue}
            </span>
          </div>
        </div>

        {/* Level Counter HUD */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Match Tracker</span>
            <span className="text-sm font-mono font-bold text-white">
              {currentMatchIndex + 1} <span className="text-slate-600">/</span> {totalMatches}
            </span>
          </div>
          <div className="h-8 w-px bg-slate-800"></div>
          <div className="text-right">
            <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Current Streak</span>
            <span className="text-base font-mono font-black text-emerald-400">{score}</span>
          </div>
        </div>
      </div>

      {/* Main Predictor Arena */}
      <div className="grid grid-cols-1 md:grid-cols-11 gap-6 items-center relative">
        
        {/* Team A Card */}
        <div className="md:col-span-5 w-full">
          <motion.div
            whileHover={!isRevealing ? { y: -6, scale: 1.01 } : {}}
            whileTap={!isRevealing ? { scale: 0.99 } : {}}
            onClick={() => handleCardClick('A')}
            onMouseEnter={() => !isRevealing && setHoveredCard('A')}
            onMouseLeave={() => setHoveredCard(null)}
            className={`relative overflow-hidden rounded-2xl border-2 p-6 text-center cursor-pointer transition-all duration-300 flex flex-col items-center h-72 justify-between ${
              isRevealing
                ? match.winner === 'A'
                  ? 'bg-emerald-950/40 border-emerald-500 shadow-xl shadow-emerald-500/10'
                  : selectedWinner === 'A'
                  ? 'bg-rose-950/30 border-rose-600 opacity-60'
                  : 'bg-slate-950/50 border-slate-900 opacity-40 scale-98'
                : hoveredCard === 'A'
                ? 'bg-slate-900/80 border-cyan-400 shadow-xl shadow-cyan-400/10'
                : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
            }`}
            id="card-team-a"
          >
            {/* Flag Frame */}
            <div className="relative w-36 h-24 rounded-xl overflow-hidden shadow-lg border border-slate-800 bg-slate-950/60 flex items-center justify-center">
              <img
                src={getFlagUrl(match.codeA)}
                alt={`${match.teamA} Flag`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  // Fallback to text initials if FlagCDN is blocked or offline
                  (e.target as HTMLImageElement).style.display = 'none';
                  const p = (e.target as HTMLImageElement).parentElement;
                  if (p) {
                    const fallback = document.createElement('div');
                    fallback.className = 'text-3xl font-black font-mono text-slate-500';
                    fallback.innerText = match.teamA.substring(0, 3).toUpperCase();
                    p.appendChild(fallback);
                  }
                }}
              />
              {isRevealing && match.winner === 'A' && (
                <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center animate-pulse"></div>
              )}
            </div>

            {/* Team details */}
            <div className="mt-4">
              <h3 className="text-xl font-display font-black text-white tracking-tight">
                {match.teamA}
              </h3>
              <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 block mt-1">
                TEAM A
              </span>
            </div>

            {/* Prediction HUD overlay */}
            <div className="mt-4 w-full">
              {isRevealing ? (
                match.winner === 'A' ? (
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>WINNER</span>
                  </div>
                ) : selectedWinner === 'A' ? (
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-rose-400 bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/20">
                    <XCircle className="h-3.5 w-3.5" />
                    <span>INCORRECT</span>
                  </div>
                ) : (
                  <div className="text-xs text-slate-600 font-mono">Defeated</div>
                )
              ) : (
                <div className={`text-xs font-semibold py-1 px-3 rounded-full border transition-all ${
                  hoveredCard === 'A'
                    ? 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30'
                    : 'text-slate-400 bg-slate-950/40 border-slate-800'
                }`}>
                  {hoveredCard === 'A' ? 'Click to Predict Winner' : 'Predict Team A'}
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Central VS HUD divider / scoreboard */}
        <div className="md:col-span-1 flex flex-col items-center justify-center h-full min-h-24">
          <AnimatePresence mode="wait">
            {isRevealing ? (
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: 'spring', damping: 12 }}
                className="flex flex-col items-center justify-center bg-slate-950 border-2 border-slate-800 w-20 h-28 md:w-24 md:h-32 rounded-2xl shadow-xl z-10"
              >
                <div className="text-xs font-mono font-bold text-slate-500">FINAL</div>
                <div className="flex items-center justify-center gap-1.5 my-1.5">
                  <span className={`text-2xl md:text-3xl font-mono font-black ${match.winner === 'A' ? 'text-emerald-400' : 'text-slate-400'}`}>
                    {match.scoreA}
                  </span>
                  <span className="text-slate-600 font-bold">:</span>
                  <span className={`text-2xl md:text-3xl font-mono font-black ${match.winner === 'B' ? 'text-emerald-400' : 'text-slate-400'}`}>
                    {match.scoreB}
                  </span>
                </div>
                <span className="text-[9px] uppercase font-mono tracking-wider font-extrabold text-amber-400 bg-amber-950/40 border border-amber-800/30 px-1 py-0.5 rounded">
                  SCORE
                </span>
              </motion.div>
            ) : (
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="relative flex items-center justify-center h-14 w-14 rounded-full bg-slate-950 border border-slate-800 shadow-lg text-slate-400 font-display font-extrabold text-sm z-10"
              >
                <span className="absolute inset-0 rounded-full border border-cyan-400/20 animate-ping opacity-30"></span>
                VS
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Team B Card */}
        <div className="md:col-span-5 w-full">
          <motion.div
            whileHover={!isRevealing ? { y: -6, scale: 1.01 } : {}}
            whileTap={!isRevealing ? { scale: 0.99 } : {}}
            onClick={() => handleCardClick('B')}
            onMouseEnter={() => !isRevealing && setHoveredCard('B')}
            onMouseLeave={() => setHoveredCard(null)}
            className={`relative overflow-hidden rounded-2xl border-2 p-6 text-center cursor-pointer transition-all duration-300 flex flex-col items-center h-72 justify-between ${
              isRevealing
                ? match.winner === 'B'
                  ? 'bg-emerald-950/40 border-emerald-500 shadow-xl shadow-emerald-500/10'
                  : selectedWinner === 'B'
                  ? 'bg-rose-950/30 border-rose-600 opacity-60'
                  : 'bg-slate-950/50 border-slate-900 opacity-40 scale-98'
                : hoveredCard === 'B'
                ? 'bg-slate-900/80 border-cyan-400 shadow-xl shadow-cyan-400/10'
                : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
            }`}
            id="card-team-b"
          >
            {/* Flag Frame */}
            <div className="relative w-36 h-24 rounded-xl overflow-hidden shadow-lg border border-slate-800 bg-slate-950/60 flex items-center justify-center">
              <img
                src={getFlagUrl(match.codeB)}
                alt={`${match.teamB} Flag`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  const p = (e.target as HTMLImageElement).parentElement;
                  if (p) {
                    const fallback = document.createElement('div');
                    fallback.className = 'text-3xl font-black font-mono text-slate-500';
                    fallback.innerText = match.teamB.substring(0, 3).toUpperCase();
                    p.appendChild(fallback);
                  }
                }}
              />
              {isRevealing && match.winner === 'B' && (
                <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center animate-pulse"></div>
              )}
            </div>

            {/* Team details */}
            <div className="mt-4">
              <h3 className="text-xl font-display font-black text-white tracking-tight">
                {match.teamB}
              </h3>
              <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 block mt-1">
                TEAM B
              </span>
            </div>

            {/* Prediction HUD overlay */}
            <div className="mt-4 w-full">
              {isRevealing ? (
                match.winner === 'B' ? (
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>WINNER</span>
                  </div>
                ) : selectedWinner === 'B' ? (
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-rose-400 bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/20">
                    <XCircle className="h-3.5 w-3.5" />
                    <span>INCORRECT</span>
                  </div>
                ) : (
                  <div className="text-xs text-slate-600 font-mono">Defeated</div>
                )
              ) : (
                <div className={`text-xs font-semibold py-1 px-3 rounded-full border transition-all ${
                  hoveredCard === 'B'
                    ? 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30'
                    : 'text-slate-400 bg-slate-950/40 border-slate-800'
                }`}>
                  {hoveredCard === 'B' ? 'Click to Predict Winner' : 'Predict Team B'}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Prediction Feedback & Progress Controls */}
      <div className="mt-8 flex justify-center min-h-[90px]">
        <AnimatePresence mode="wait">
          {!isRevealing ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-center bg-slate-900/30 border border-slate-800/40 rounded-xl px-6 py-4 max-w-sm w-full flex items-center justify-center gap-2.5 font-medium text-xs text-slate-400"
            >
              <HelpCircle className="h-4 w-4 text-cyan-400 animate-bounce" />
              <span>Click on either team's card to lock in your prediction.</span>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md"
            >
              {isCorrect ? (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/40 p-4 text-center shadow-lg shadow-emerald-500/5">
                  <div className="flex items-center justify-center gap-2 text-emerald-400 font-black tracking-wider uppercase text-sm mb-3">
                    <Sparkles className="h-4.5 w-4.5 text-amber-400 animate-spin" />
                    <span>CORRECT PREDICTION (+1 STREAK!)</span>
                  </div>
                  <button
                    onClick={onNextMatch}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black py-3 px-6 text-sm transition-all shadow-md hover:shadow-emerald-400/15 active:scale-[0.98] cursor-pointer"
                    id="btn-next-match"
                  >
                    <span>NEXT MATCH CHALLENGE</span>
                    <ArrowRight className="h-4.5 w-4.5" />
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-rose-500/30 bg-rose-950/40 p-4 text-center shadow-lg shadow-rose-500/5 animate-[shake_0.4s_ease-in-out]">
                  <div className="flex items-center justify-center gap-2 text-rose-400 font-black tracking-wider uppercase text-sm mb-3">
                    <XCircle className="h-4.5 w-4.5" />
                    <span>INCORRECT! ONE MISTAKE ENDS THE RUN</span>
                  </div>
                  <button
                    onClick={onGameOver}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-crimson px-5 py-3 text-sm font-extrabold text-white hover:from-rose-400 hover:to-rose-600 transition-all shadow-md active:scale-[0.98] cursor-pointer"
                    id="btn-view-gameover"
                  >
                    <span>VIEW STADIUM SUMMARY</span>
                    <ArrowRight className="h-4.5 w-4.5 animate-pulse" />
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

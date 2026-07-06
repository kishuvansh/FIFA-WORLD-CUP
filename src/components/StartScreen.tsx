import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Play, User, HelpCircle, Shield, Sparkles } from 'lucide-react';
import { playWhistle } from '../utils/audio';

interface StartScreenProps {
  key?: string;
  highScore: number;
  savedName: string;
  onStartGame: (name: string) => void;
  onOpenLeaderboard: () => void;
}

export default function StartScreen({ highScore, savedName, onStartGame, onOpenLeaderboard }: StartScreenProps) {
  const [name, setName] = useState(savedName || '');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter a username to enter the stadium.');
      return;
    }
    if (name.length > 15) {
      setError('Username must be 15 characters or less.');
      return;
    }
    setError('');
    playWhistle();
    onStartGame(name);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-xl mx-auto px-4 py-8"
    >
      {/* Stadium Card Wrapper */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-md shadow-2xl shadow-cyan-500/5 p-6 md:p-8">
        
        {/* Neon Light Bars in background */}
        <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl"></div>
        <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-amber-500/10 blur-3xl"></div>

        {/* Decorative Badge */}
        <div className="flex justify-center mb-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 px-3.5 py-1 border border-slate-800/80 text-xs font-semibold text-cyan-400">
            <Shield className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
            <span>FIFA 2026 STADIUM ARENA</span>
          </div>
        </div>

        {/* Game Intro Title */}
        <div className="text-center mb-8">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white tracking-tight uppercase">
            World Cup <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300">Predictor</span>
          </h2>
          <p className="mt-2 text-slate-400 text-sm max-w-md mx-auto">
            Test your football knowledge against the real results of the 2026 World Cup. Can you predict the winner of every match without a single mistake?
          </p>
        </div>

        {/* High Score Hero Badge */}
        <div className="mb-8 flex justify-center">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-500/10 to-yellow-500/5 border border-amber-500/30 px-6 py-4 flex items-center gap-4 max-w-xs w-full justify-center">
            <Trophy className="h-8 w-8 text-amber-400 drop-shadow-[0_0_8px_rgba(245,198,60,0.5)]" />
            <div>
              <div className="text-[10px] uppercase font-mono tracking-widest text-amber-400/80 font-bold">Your Personal Best</div>
              <div className="text-2xl font-mono font-black text-white">
                {highScore} <span className="text-xs font-normal text-slate-400">Streak</span>
              </div>
            </div>
            {highScore > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
            )}
          </div>
        </div>

        {/* User Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="player-name" className="block text-xs font-bold font-mono uppercase text-slate-400 mb-2 tracking-wider flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-cyan-400" />
              <span>Enter Player Nickname</span>
            </label>
            
            <div className="relative">
              <input
                type="text"
                id="player-name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (e.target.value.trim()) setError('');
                }}
                placeholder="e.g., MessiFan99"
                className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl px-4 py-3 text-white text-sm font-medium transition-all outline-none"
                autoComplete="off"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] font-mono text-slate-500">
                {name.length}/15
              </span>
            </div>
            {error && (
              <p className="mt-2 text-xs text-rose-400 font-medium flex items-center gap-1">
                <span className="inline-block w-1 h-1 rounded-full bg-rose-400 animate-ping"></span>
                {error}
              </p>
            )}
          </div>

          {/* Gameplay Rules */}
          <div className="rounded-xl bg-slate-950/40 border border-slate-800/50 p-4">
            <h4 className="text-xs font-bold font-mono uppercase text-cyan-400 mb-2.5 flex items-center gap-1.5">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>STADIUM RULES</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-amber-400 font-mono">1.</span>
                <span>Select who you predict won each completed FIFA World Cup 2026 match.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 font-mono">2.</span>
                <span>Make a correct prediction to unlock the real score and advance.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 font-mono">3.</span>
                <span><strong>CRITICAL:</strong> One single wrong prediction ends your tournament run!</span>
              </li>
            </ul>
          </div>

          {/* Start Button */}
          <div className="flex flex-col gap-3">
            <button
              type="submit"
              className="w-full relative overflow-hidden group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3.5 text-sm font-extrabold text-slate-950 hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/20 active:scale-[0.98] transition-all cursor-pointer"
              id="btn-begin-game"
            >
              {/* Button Shine overlay */}
              <span className="absolute inset-0 w-full h-full bg-white/10 transform -skew-x-12 -translate-x-full group-hover:animate-[shine_0.8s_ease-in-out]"></span>
              <Play className="h-4.5 w-4.5 fill-slate-950" />
              <span>ENTER THE TOURNAMENT</span>
              <Sparkles className="h-4 w-4 text-slate-950 animate-bounce" />
            </button>

            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-950/30 px-5 py-3 text-xs font-semibold text-slate-300 hover:bg-slate-900/50 hover:text-white transition-all cursor-pointer"
              id="btn-start-view-leaderboard"
            >
              <span>VIEW GLOBAL LEADERBOARD</span>
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}

import { useState, useEffect } from 'react';
import { Trophy, Volume2, VolumeX, ListOrdered, Clock, Globe } from 'lucide-react';
import { getMuted, setMuted } from '../utils/audio';

interface HeaderProps {
  score: number;
  highScore: number;
  onOpenLeaderboard: () => void;
  gameActive: boolean;
}

export default function Header({ score, highScore, onOpenLeaderboard, gameActive }: HeaderProps) {
  const [muted, setMutedState] = useState(getMuted());
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    // Show current local time in July 2026
    const updateTime = () => {
      const date = new Date();
      // Enforce the 2026 year matching user metadata if it's 2026
      if (date.getFullYear() < 2026) {
        date.setFullYear(2026);
      }
      setTimeStr(
        date.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleToggleMute = () => {
    const nextMute = !muted;
    setMuted(nextMute);
    setMutedState(nextMute);
  };

  return (
    <header className="relative z-10 w-full border-b border-slate-800/80 bg-slate-900/90 backdrop-blur-md px-4 py-3 md:px-8 md:py-4">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-tr from-amber-500 to-amber-300 shadow-lg shadow-amber-500/20">
            <Trophy className="h-6 w-6 text-slate-950" />
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-cyan-400 text-[8px] font-bold text-slate-950 animate-pulse">
              26
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950/50 px-1.5 py-0.5 rounded border border-cyan-800/30">
                Official Predictor
              </span>
            </div>
            <h1 className="font-display text-lg md:text-xl font-extrabold tracking-tight text-white">
              FIFA WORLD CUP <span className="text-amber-400">2026</span>
            </h1>
          </div>
        </div>

        {/* Live game counters or tournament clock */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-6">
          {/* Clock */}
          <div className="flex items-center gap-2 rounded-full bg-slate-950/60 px-3 py-1.5 border border-slate-800/80 text-[11px] text-slate-400 font-mono">
            <Clock className="h-3.5 w-3.5 text-cyan-400" />
            <span>UTC {timeStr || '12:55:00 PM'}</span>
          </div>

          {/* Active game scores */}
          {gameActive && (
            <div className="flex items-center gap-4 bg-slate-950/80 px-4 py-1.5 rounded-full border border-slate-800">
              <div className="text-xs text-slate-400 font-medium">
                Streak: <span className="text-emerald-400 font-mono font-bold text-sm">{score}</span>
              </div>
              <div className="h-3 w-px bg-slate-800"></div>
              <div className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
                <Trophy className="h-3 w-3 text-amber-400" />
                <span>High: <span className="text-amber-400 font-mono font-bold">{highScore}</span></span>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleMute}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/50 text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer"
              title={muted ? 'Unmute Sounds' : 'Mute Sounds'}
              id="btn-mute-toggle"
            >
              {muted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4 text-emerald-400" />}
            </button>
            
            <button
              onClick={onOpenLeaderboard}
              className="flex items-center gap-2 h-9 px-3.5 rounded-lg border border-slate-800 bg-slate-900/50 text-xs font-semibold text-slate-300 hover:text-white hover:border-slate-700 transition-all cursor-pointer"
              id="btn-leaderboard-modal"
            >
              <ListOrdered className="h-4 w-4 text-cyan-400" />
              <span className="hidden xs:inline">Leaderboard</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

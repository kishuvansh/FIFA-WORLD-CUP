import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy, Search, Trash2, Calendar, User, Info, RefreshCw } from 'lucide-react';
import { LeaderboardEntry } from '../types';
import { getLeaderboard, clearLeaderboard } from '../utils/gameStorage';

interface LeaderboardProps {
  isOpen: boolean;
  onClose: () => void;
  currentPlayerName?: string;
}

export default function Leaderboard({ isOpen, onClose, currentPlayerName }: LeaderboardProps) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const loadEntries = () => {
    setEntries(getLeaderboard());
  };

  useEffect(() => {
    if (isOpen) {
      loadEntries();
    }
  }, [isOpen]);

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear the leaderboard records?')) {
      clearLeaderboard();
      loadEntries();
    }
  };

  const filteredEntries = entries.filter((entry) =>
    entry.playerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 20 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl z-10 flex flex-col max-h-[85vh]"
          >
            {/* Header */}
            <div className="relative px-6 py-4 border-b border-slate-800/80 bg-slate-950/40 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Trophy className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-base text-white uppercase tracking-tight">
                    Global Leaderboard
                  </h3>
                  <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">
                    Top Stadium Predictors
                  </p>
                </div>
              </div>
              
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 hover:border-slate-700 hover:bg-slate-950 text-slate-400 hover:text-white transition-all cursor-pointer"
                id="btn-close-leaderboard"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Search Bar HUD */}
            <div className="px-6 py-3 bg-slate-950/20 border-b border-slate-800/40 flex items-center gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search player nickname..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800/80 focus:border-cyan-500 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 outline-none transition-all"
                />
              </div>
              
              <button
                onClick={handleClear}
                title="Reset Records"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 hover:border-rose-500/30 hover:bg-rose-950/20 text-slate-500 hover:text-rose-400 transition-all cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            {/* Leaderboard Entries List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
              {filteredEntries.length > 0 ? (
                filteredEntries.map((entry, index) => {
                  const rank = index + 1;
                  const isCurrent = currentPlayerName && entry.playerName.toLowerCase() === currentPlayerName.toLowerCase();
                  
                  // Stylized rankings for top 3
                  let rankBadge = `${rank}`;
                  let rankStyle = 'bg-slate-950 text-slate-400 border border-slate-800';
                  if (rank === 1) {
                    rankBadge = '🥇';
                    rankStyle = 'bg-amber-500/10 text-amber-400 border border-amber-500/30 font-bold';
                  } else if (rank === 2) {
                    rankBadge = '🥈';
                    rankStyle = 'bg-slate-300/10 text-slate-300 border border-slate-300/20 font-bold';
                  } else if (rank === 3) {
                    rankBadge = '🥉';
                    rankStyle = 'bg-amber-700/10 text-amber-600 border border-amber-700/20 font-bold';
                  }

                  return (
                    <div
                      key={entry.id}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                        isCurrent
                          ? 'bg-cyan-950/30 border-cyan-500/40 shadow-md shadow-cyan-500/5'
                          : 'bg-slate-950/30 border-slate-800/60 hover:bg-slate-950/60'
                      }`}
                    >
                      {/* Left: rank + player details */}
                      <div className="flex items-center gap-3">
                        <div className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-mono ${rankStyle}`}>
                          {rankBadge}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-xs text-white">
                              {entry.playerName}
                            </span>
                            {isCurrent && (
                              <span className="text-[8px] font-mono font-bold uppercase bg-cyan-500/10 text-cyan-400 px-1.5 py-0.5 rounded border border-cyan-500/20">
                                You
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono mt-0.5">
                            <Calendar className="h-3 w-3" />
                            <span>{entry.datePlayed}</span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Score */}
                      <div className="text-right">
                        <span className="text-base font-mono font-black text-emerald-400">
                          {entry.score}
                        </span>
                        <span className="block text-[8px] font-mono uppercase tracking-wider text-slate-500">
                          Streak
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12 text-slate-500 text-xs">
                  <User className="h-8 w-8 text-slate-700 mx-auto mb-2" />
                  <p>No tournament records found matching your search.</p>
                </div>
              )}
            </div>

            {/* Footer Rules Warning */}
            <div className="px-6 py-4 border-t border-slate-800/60 bg-slate-950/40 flex items-start gap-2 text-[10px] text-slate-500 font-mono uppercase tracking-wider">
              <Info className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>Only high scores obtained on complete tournament runs qualify for the stadium listings.</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

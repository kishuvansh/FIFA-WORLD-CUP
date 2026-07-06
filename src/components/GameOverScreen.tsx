import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Trophy, RotateCcw, Share2, Twitter, MessageSquare, Award, CheckCircle2, Copy, Sparkles } from 'lucide-react';
import { playWhistle, playHighScoreFanfare } from '../utils/audio';
import { saveLeaderboardEntry } from '../utils/gameStorage';

interface GameOverScreenProps {
  key?: string;
  score: number;
  highScore: number;
  playerName: string;
  onRestart: () => void;
  onOpenLeaderboard: () => void;
}

export default function GameOverScreen({ score, highScore, playerName, onRestart, onOpenLeaderboard }: GameOverScreenProps) {
  const [copied, setCopied] = useState(false);
  const [hasSaved, setHasSaved] = useState(false);

  const isNewHighScore = score > 0 && score >= highScore;

  useEffect(() => {
    // Save to leaderboard automatically on render
    if (score >= 0 && !hasSaved) {
      saveLeaderboardEntry(playerName, score);
      setHasSaved(true);
    }

    if (isNewHighScore) {
      // Play a special achievement sound
      setTimeout(() => {
        playHighScoreFanfare();
      }, 500);
    }
  }, [score, playerName, hasSaved, isNewHighScore]);

  const getRankBadge = (points: number) => {
    if (points >= 15) return { name: 'FIFA World Cup Legend', color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' };
    if (points >= 10) return { name: 'Elite Strategist', color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30' };
    if (points >= 5) return { name: 'Stadium Veteran', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' };
    return { name: 'Football Amateur', color: 'text-slate-400 bg-slate-500/10 border-slate-500/30' };
  };

  const badge = getRankBadge(score);

  const shareText = `I just scored a streak of ${score} correct predictions in the FIFA World Cup 2026 Predictor! Can you beat my football knowledge? ⚽🏆 Play now!`;
  const shareUrl = window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTwitterShare = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleWhatsAppShare = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md mx-auto px-4 py-8"
    >
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-md shadow-2xl p-6 md:p-8 text-center">
        
        {/* Glow light effect */}
        <div className={`absolute -top-10 -left-10 h-36 w-36 rounded-full blur-3xl ${
          isNewHighScore ? 'bg-amber-500/10' : 'bg-rose-500/10'
        }`}></div>

        {/* Hero Illustration */}
        <div className="flex justify-center mb-6">
          {isNewHighScore ? (
            <div className="relative">
              <motion.div
                animate={{ rotate: [0, 10, -10, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4, repeatType: 'reverse' }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 shadow-lg shadow-amber-500/20"
              >
                <Trophy className="h-10 w-10 text-slate-950" />
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute -top-1 -right-1"
              >
                <Sparkles className="h-6 w-6 text-amber-400" />
              </motion.div>
            </div>
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-950 border border-slate-800 shadow-inner">
              <Award className="h-10 w-10 text-slate-500" />
            </div>
          )}
        </div>

        {/* Dynamic Header Titles */}
        {isNewHighScore ? (
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-950/40 border border-amber-800/30 px-3 py-1 rounded-full">
              NEW PERSONAL BEST!
            </span>
            <h2 className="mt-3 font-display text-2xl font-black text-white uppercase tracking-tight">
              STADIUM LEGEND!
            </h2>
          </div>
        ) : (
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-rose-400 bg-rose-950/40 border border-rose-800/30 px-3 py-1 rounded-full">
              STREAK BROKEN
            </span>
            <h2 className="mt-3 font-display text-2xl font-black text-white uppercase tracking-tight">
              FULL TIME!
            </h2>
          </div>
        )}

        {/* Evaluation text */}
        <p className="mt-3 text-slate-400 text-xs">
          Tournament run completed for <span className="font-bold text-white">{playerName}</span>
        </p>

        {/* Huge scoreboard display */}
        <div className="my-6 grid grid-cols-2 gap-4 bg-slate-950/70 border border-slate-800/80 rounded-xl p-4">
          <div className="border-r border-slate-800/80 pr-2">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-1">Final Streak</div>
            <div className="text-3xl font-mono font-black text-emerald-400">
              {score}
            </div>
            <div className="text-[9px] text-slate-400 font-medium">Matches Correct</div>
          </div>
          <div className="pl-2">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-1">High Score</div>
            <div className="text-3xl font-mono font-black text-amber-400">
              {highScore}
            </div>
            <div className="text-[9px] text-slate-400 font-medium">All-time record</div>
          </div>
        </div>

        {/* Rank badge */}
        <div className="mb-8">
          <div className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-bold ${badge.color}`}>
            <Award className="h-4 w-4" />
            <span>RANK: {badge.name}</span>
          </div>
        </div>

        {/* Social Sharing features */}
        <div className="mb-8 border-t border-slate-800/80 pt-6">
          <h4 className="text-xs font-bold font-mono uppercase text-slate-400 mb-3.5 flex items-center justify-center gap-1.5">
            <Share2 className="h-3.5 w-3.5 text-cyan-400" />
            <span>SHARE YOUR RUN</span>
          </h4>
          <div className="grid grid-cols-3 gap-2">
            {/* Copy clip */}
            <button
              onClick={handleCopyLink}
              className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/30 py-2.5 hover:bg-slate-900/50 hover:text-white transition-all group text-[10px] font-medium text-slate-400 cursor-pointer"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 group-hover:text-cyan-400 transition-colors" />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            {/* Twitter / X */}
            <button
              onClick={handleTwitterShare}
              className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/30 py-2.5 hover:bg-slate-900/50 hover:text-white transition-all text-[10px] font-medium text-slate-400 cursor-pointer"
            >
              <Twitter className="h-4 w-4 text-sky-400" />
              <span>Share to X</span>
            </button>

            {/* WhatsApp */}
            <button
              onClick={handleWhatsAppShare}
              className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/30 py-2.5 hover:bg-slate-900/50 hover:text-white transition-all text-[10px] font-medium text-slate-400 cursor-pointer"
            >
              <MessageSquare className="h-4 w-4 text-emerald-400" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Play Again / Leaderboard actions */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => {
              playWhistle();
              onRestart();
            }}
            className="w-full relative overflow-hidden group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3.5 text-sm font-extrabold text-slate-950 hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/20 active:scale-[0.98] transition-all cursor-pointer"
            id="btn-play-again"
          >
            <span className="absolute inset-0 w-full h-full bg-white/10 transform -skew-x-12 -translate-x-full group-hover:animate-[shine_0.8s_ease-in-out]"></span>
            <RotateCcw className="h-4 w-4 animate-spin-slow" />
            <span>ENTER STADIUM AGAIN</span>
          </button>

          <button
            onClick={onOpenLeaderboard}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-950/30 px-5 py-3 text-xs font-semibold text-slate-300 hover:bg-slate-900/50 hover:text-white transition-all cursor-pointer"
            id="btn-view-leaderboard-end"
          >
            <span>VIEW LEADERBOARD STANDINGS</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

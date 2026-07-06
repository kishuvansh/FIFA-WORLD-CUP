import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import Header from './components/Header';
import StartScreen from './components/StartScreen';
import PredictionScreen from './components/PredictionScreen';
import GameOverScreen from './components/GameOverScreen';
import Leaderboard from './components/Leaderboard';
import { MATCHES } from './data/matches';
import { GameStatus } from './types';
import {
  getHighScore,
  saveHighScore,
  loadActiveGame,
  saveActiveGame,
  clearActiveGame,
} from './utils/gameStorage';

export default function App() {
  // Game states
  const [status, setStatus] = useState<GameStatus>('START');
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [playerName, setPlayerName] = useState('');
  const [selectedWinner, setSelectedWinner] = useState<'A' | 'B' | null>(null);
  
  // Leaderboard modal state
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);

  // Load high score and check for active game on mount
  useEffect(() => {
    const savedHighScore = getHighScore();
    setHighScore(savedHighScore);

    // Restore active game if exists
    const restoredGame = loadActiveGame();
    if (restoredGame) {
      setPlayerName(restoredGame.playerName);
      setScore(restoredGame.score);
      setCurrentMatchIndex(restoredGame.currentMatchIndex);
      setStatus('PLAYING');
    }
  }, []);

  const handleStartGame = (name: string) => {
    setPlayerName(name);
    setScore(0);
    setCurrentMatchIndex(0);
    setSelectedWinner(null);
    setStatus('PLAYING');
    
    // Save starting state
    saveActiveGame(0, 0, name);
  };

  const handlePrediction = (selected: 'A' | 'B') => {
    setSelectedWinner(selected);
    setStatus('RESULT');

    const currentMatch = MATCHES[currentMatchIndex];
    const isCorrect = selected === currentMatch.winner;

    if (isCorrect) {
      const nextScore = score + 1;
      setScore(nextScore);
      
      // Update high score instantly if broken
      if (nextScore > highScore) {
        setHighScore(nextScore);
        saveHighScore(nextScore);
      }
      
      // Save updated active game state for next index
      const nextIndex = currentMatchIndex + 1;
      // If we run out of matches, we don't save anymore
      if (nextIndex < MATCHES.length) {
        saveActiveGame(nextIndex, nextScore, playerName);
      } else {
        clearActiveGame();
      }
    } else {
      // Clear saved game instantly because run is over (cheater prevention)
      clearActiveGame();
    }
  };

  const handleNextMatch = () => {
    const nextIndex = currentMatchIndex + 1;
    if (nextIndex < MATCHES.length) {
      setCurrentMatchIndex(nextIndex);
      setSelectedWinner(null);
      setStatus('PLAYING');
    } else {
      // User beat the whole game!
      setStatus('GAMEOVER');
    }
  };

  const handleGameOverTransition = () => {
    setStatus('GAMEOVER');
  };

  const handleRestart = () => {
    setScore(0);
    setCurrentMatchIndex(0);
    setSelectedWinner(null);
    setStatus('PLAYING');
    saveActiveGame(0, 0, playerName);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      {/* Background Graphic overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-slate-950 to-slate-950 pointer-events-none z-0"></div>

      {/* HeaderHUD */}
      <Header
        score={score}
        highScore={highScore}
        onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
        gameActive={status === 'PLAYING' || status === 'RESULT'}
      />

      {/* Main Game Stage */}
      <main className="flex-1 flex items-center justify-center relative z-10 py-6">
        <AnimatePresence mode="wait">
          {status === 'START' && (
            <StartScreen
              key="start-screen"
              highScore={highScore}
              savedName={playerName}
              onStartGame={handleStartGame}
              onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
            />
          )}

          {(status === 'PLAYING' || status === 'RESULT') && MATCHES[currentMatchIndex] && (
            <PredictionScreen
              key={`match-${currentMatchIndex}`}
              match={MATCHES[currentMatchIndex]}
              score={score}
              highScore={highScore}
              onPrediction={handlePrediction}
              isRevealing={status === 'RESULT'}
              selectedWinner={selectedWinner}
              onNextMatch={handleNextMatch}
              onGameOver={handleGameOverTransition}
              totalMatches={MATCHES.length}
              currentMatchIndex={currentMatchIndex}
            />
          )}

          {status === 'GAMEOVER' && (
            <GameOverScreen
              key="game-over-screen"
              score={score}
              highScore={highScore}
              playerName={playerName}
              onRestart={handleRestart}
              onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Footer credits */}
      <footer className="relative z-10 w-full text-center py-4 border-t border-slate-900 bg-slate-950/60 backdrop-blur-sm text-[10px] text-slate-500 font-mono tracking-wider uppercase">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>FIFA World Cup 2026 Challenge Game</span>
          <span className="text-slate-600">Built for Sports Enthusiasts & Football Fans</span>
        </div>
      </footer>

      {/* Global Leaderboard Panel */}
      <Leaderboard
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        currentPlayerName={playerName}
      />
    </div>
  );
}

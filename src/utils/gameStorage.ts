import { LeaderboardEntry, GameState } from '../types';

const LEADERBOARD_KEY = 'fifa_2026_leaderboard';
const HIGH_SCORE_KEY = 'fifa_2026_high_score';
const ACTIVE_GAME_KEY = 'fifa_2026_active_game';

export function getLeaderboard(): LeaderboardEntry[] {
  try {
    const data = localStorage.getItem(LEADERBOARD_KEY);
    if (!data) {
      // Seed initial mock leaderboard if empty so it looks full and professional immediately!
      const initialSeed: LeaderboardEntry[] = [
        { id: '1', playerName: 'Diego_10', score: 18, datePlayed: 'Jul 4, 2026' },
        { id: '2', playerName: 'KylianMbappe', score: 14, datePlayed: 'Jul 3, 2026' },
        { id: '3', playerName: 'Zizou', score: 12, datePlayed: 'Jun 28, 2026' },
        { id: '4', playerName: 'HarryK', score: 10, datePlayed: 'Jun 25, 2026' },
        { id: '5', playerName: 'SambaStar', score: 8, datePlayed: 'Jun 20, 2026' },
      ];
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(initialSeed));
      return initialSeed;
    }
    return JSON.parse(data);
  } catch (e) {
    console.error('Error reading leaderboard from localStorage', e);
    return [];
  }
}

export function saveLeaderboardEntry(playerName: string, score: number): LeaderboardEntry[] {
  try {
    const leaderboard = getLeaderboard();
    const newEntry: LeaderboardEntry = {
      id: Math.random().toString(36).substr(2, 9),
      playerName: playerName.trim() || 'Anonymous Player',
      score,
      datePlayed: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    
    const updated = [...leaderboard, newEntry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10); // Keep top 10

    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updated));
    
    // Also update high score if necessary
    const currentHighScore = getHighScore();
    if (score > currentHighScore) {
      saveHighScore(score);
    }

    return updated;
  } catch (e) {
    console.error('Error saving leaderboard entry', e);
    return getLeaderboard();
  }
}

export function clearLeaderboard(): void {
  try {
    localStorage.removeItem(LEADERBOARD_KEY);
  } catch (e) {
    console.error('Error clearing leaderboard', e);
  }
}

export function getHighScore(): number {
  try {
    const val = localStorage.getItem(HIGH_SCORE_KEY);
    return val ? parseInt(val, 10) : 0;
  } catch {
    return 0;
  }
}

export function saveHighScore(score: number): void {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, score.toString());
  } catch (e) {
    console.error('Error saving high score', e);
  }
}

interface SavedGameState {
  currentMatchIndex: number;
  score: number;
  playerName: string;
}

export function saveActiveGame(currentMatchIndex: number, score: number, playerName: string): void {
  try {
    const data: SavedGameState = { currentMatchIndex, score, playerName };
    localStorage.setItem(ACTIVE_GAME_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Error saving active game state', e);
  }
}

export function loadActiveGame(): SavedGameState | null {
  try {
    const data = localStorage.getItem(ACTIVE_GAME_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function clearActiveGame(): void {
  try {
    localStorage.removeItem(ACTIVE_GAME_KEY);
  } catch (e) {
    console.error('Error clearing active game state', e);
  }
}

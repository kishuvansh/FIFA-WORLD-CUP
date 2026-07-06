export interface Match {
  id: string;
  teamA: string;
  teamB: string;
  codeA: string; // flagcdn 2-letter code
  codeB: string; // flagcdn 2-letter code
  stage: string;
  date: string;
  venue: string;
  scoreA: number;
  scoreB: number;
  winner: 'A' | 'B'; // "A" or "B" (no draw in our curated set to make predictor clicks clean)
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  datePlayed: string;
}

export type GameStatus = 'START' | 'PLAYING' | 'RESULT' | 'GAMEOVER';

export interface GameState {
  status: GameStatus;
  currentMatchIndex: number;
  score: number;
  highScore: number;
  selectedWinner: 'A' | 'B' | null;
  leaderboard: LeaderboardEntry[];
  playerName: string;
}

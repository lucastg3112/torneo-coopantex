
export type RoundKey = 'round1' | 'round2' | 'round3' | 'round4' | 'final';

export interface Match {
  id: string;
  team1: string | null;
  team2: string | null;
  score1: number | null;
  score2: number | null;
  penalties1?: number | null;
  penalties2?: number | null;
  winner: string | null;
  confirmed: boolean;
}

export interface TournamentState {
  teamCount: 16 | 32;
  teams: string[];
  matches: Record<RoundKey, Match[]>;
  status: 'setup' | 'active' | 'finished';
  champion: string | null;
}

export const ROUND_NAMES: Record<RoundKey, string> = {
  round1: 'Dieciseisavos',
  round2: 'Octavos de Final',
  round3: 'Cuartos de Final',
  round4: 'Semifinales',
  final: 'Gran Final',
};

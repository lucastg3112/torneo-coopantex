
"use client";

import { useState, useEffect } from 'react';
import { TournamentState, Match, RoundKey } from '@/lib/tournament-types';

const STORAGE_KEY = 'coopantex_tournament_v1';

const createInitialMatches = (): Record<RoundKey, Match[]> => ({
  round1: Array.from({ length: 16 }, (_, i) => ({ id: `r1m${i}`, team1: null, team2: null, score1: null, score2: null, winner: null, confirmed: false })),
  round2: Array.from({ length: 8 }, (_, i) => ({ id: `r2m${i}`, team1: null, team2: null, score1: null, score2: null, winner: null, confirmed: false })),
  round3: Array.from({ length: 4 }, (_, i) => ({ id: `r3m${i}`, team1: null, team2: null, score1: null, score2: null, winner: null, confirmed: false })),
  round4: Array.from({ length: 2 }, (_, i) => ({ id: `r4m${i}`, team1: null, team2: null, score1: null, score2: null, winner: null, confirmed: false })),
  final: [{ id: `final`, team1: null, team2: null, score1: null, score2: null, winner: null, confirmed: false }],
});

export function useTournament() {
  const [state, setState] = useState<TournamentState | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Ensure teamCount exists for backward compatibility
      if (!parsed.teamCount) parsed.teamCount = 32;
      setState(parsed);
    } else {
      setState({
        teamCount: 32,
        teams: Array(32).fill(''),
        matches: createInitialMatches(),
        status: 'setup',
        champion: null,
      });
    }
  }, []);

  useEffect(() => {
    if (state) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state]);

  const restartTournament = () => {
    if (confirm('¿Estás seguro de que deseas reiniciar el torneo? Se perderán todos los datos.')) {
      const newState: TournamentState = {
        teamCount: 32,
        teams: Array(32).fill(''),
        matches: createInitialMatches(),
        status: 'setup',
        champion: null,
      };
      setState(newState);
    }
  };

  const startTournament = (teamNames: string[]) => {
    const count = teamNames.length as 16 | 32;
    const matches = createInitialMatches();
    
    // Fill starting round based on count
    if (count === 32) {
      for (let i = 0; i < 16; i++) {
        matches.round1[i].team1 = teamNames[i * 2];
        matches.round1[i].team2 = teamNames[i * 2 + 1];
      }
    } else {
      for (let i = 0; i < 8; i++) {
        matches.round2[i].team1 = teamNames[i * 2];
        matches.round2[i].team2 = teamNames[i * 2 + 1];
      }
    }

    setState({
      teamCount: count,
      teams: teamNames,
      matches,
      status: 'active',
      champion: null,
    });
  };

  const confirmMatch = (roundKey: RoundKey, matchId: string, score1: number, score2: number, pen1?: number, pen2?: number) => {
    if (!state) return;

    const roundMatches = [...state.matches[roundKey]];
    const matchIndex = roundMatches.findIndex(m => m.id === matchId);
    if (matchIndex === -1) return;

    const match = { ...roundMatches[matchIndex] };
    
    // Determine winner
    let winner = null;
    if (score1 > score2) winner = match.team1;
    else if (score2 > score1) winner = match.team2;
    else {
      if (pen1 !== undefined && pen2 !== undefined) {
        winner = pen1 > pen2 ? match.team1 : match.team2;
      } else {
        return;
      }
    }

    match.score1 = score1;
    match.score2 = score2;
    match.penalties1 = pen1;
    match.penalties2 = pen2;
    match.winner = winner;
    match.confirmed = true;
    roundMatches[matchIndex] = match;

    const nextRoundMap: Record<RoundKey, RoundKey | null> = {
      round1: 'round2',
      round2: 'round3',
      round3: 'round4',
      round4: 'final',
      final: null,
    };

    const nextRoundKey = nextRoundMap[roundKey];
    const newMatches = { ...state.matches, [roundKey]: roundMatches };
    let champion = state.champion;
    let status = state.status;

    if (nextRoundKey && winner) {
      const nextRoundMatches = [...newMatches[nextRoundKey]];
      const nextMatchIndex = Math.floor(matchIndex / 2);
      const isTeam1 = matchIndex % 2 === 0;
      
      if (isTeam1) {
        nextRoundMatches[nextMatchIndex].team1 = winner;
      } else {
        nextRoundMatches[nextMatchIndex].team2 = winner;
      }
      newMatches[nextRoundKey] = nextRoundMatches;
    } else if (roundKey === 'final' && winner) {
      champion = winner;
      status = 'finished';
    }

    setState({ ...state, matches: newMatches, champion, status });
  };

  return { state, startTournament, restartTournament, confirmMatch };
}


"use client";

import { TournamentState, RoundKey, ROUND_NAMES } from '@/lib/tournament-types';
import { MatchCard } from './MatchCard';
import { Button } from '@/components/ui/button';
import { RefreshCcw, Trophy, ChevronRight } from 'lucide-react';

interface BracketViewProps {
  state: TournamentState;
  onConfirm: (round: RoundKey, matchId: string, s1: number, s2: number, p1?: number, p2?: number) => void;
  onRestart: () => void;
}

export function BracketView({ state, onConfirm, onRestart }: BracketViewProps) {
  // Filter rounds based on teamCount
  const rounds: RoundKey[] = state.teamCount === 32 
    ? ['round1', 'round2', 'round3', 'round4', 'final'] 
    : ['round2', 'round3', 'round4', 'final'];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-primary text-white p-6 shadow-md sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <Trophy className="w-10 h-10 text-yellow-400" />
            <div>
              <h1 className="text-2xl font-bold uppercase tracking-tight">Mundial Coopantex</h1>
              <p className="text-xs font-medium opacity-80">
                {state.teamCount} EQUIPOS - ELIMINACIÓN DIRECTA
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {state.champion && (
              <div className="bg-yellow-400 text-primary-foreground px-4 py-2 rounded-full font-bold flex items-center gap-2 animate-pulse">
                <Trophy className="w-4 h-4" />
                CAMPEÓN: {state.champion}
              </div>
            )}
            <Button variant="secondary" onClick={onRestart} className="font-bold">
              <RefreshCcw className="w-4 h-4 mr-2" />
              Reiniciar Torneo
            </Button>
          </div>
        </div>
      </header>

      {/* Bracket Body */}
      <main className="flex-1 bracket-scroll bg-gray-50 overflow-auto">
        <div className="bracket-container">
          {rounds.map((roundKey) => (
            <div key={roundKey} className="round-column">
              <div className="text-center pb-4 border-b-2 border-primary/20">
                <h3 className="text-sm font-bold text-primary uppercase tracking-widest">{ROUND_NAMES[roundKey]}</h3>
                <span className="text-[10px] text-muted-foreground font-bold">{state.matches[roundKey].length} PARTIDOS</span>
              </div>
              
              <div className="flex flex-col justify-around flex-1 gap-8 py-4">
                {state.matches[roundKey].map((match) => (
                  <MatchCard 
                    key={match.id} 
                    match={match} 
                    roundKey={roundKey}
                    onConfirm={(s1, s2, p1, p2) => onConfirm(roundKey, match.id, s1, s2, p1, p2)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer / Stats */}
      <footer className="bg-white border-t p-4 px-6 flex justify-between items-center text-sm font-medium">
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span>En Curso</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span>Finalizado</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <span>Campeón</span>
          </div>
        </div>
        <div className="text-muted-foreground flex items-center gap-1">
          <span>Desliza para ver más</span>
          <ChevronRight className="w-4 h-4" />
        </div>
      </footer>
    </div>
  );
}

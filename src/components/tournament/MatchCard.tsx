
"use client";

import { useState } from 'react';
import { Match, RoundKey } from '@/lib/tournament-types';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Check, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MatchCardProps {
  match: Match;
  roundKey: RoundKey;
  onConfirm: (score1: number, score2: number, pen1?: number, pen2?: number) => void;
}

export function MatchCard({ match, onConfirm }: MatchCardProps) {
  const [s1, setS1] = useState<string>(match.score1?.toString() || '');
  const [s2, setS2] = useState<string>(match.score2?.toString() || '');
  const [p1, setP1] = useState<string>(match.penalties1?.toString() || '');
  const [p2, setP2] = useState<string>(match.penalties2?.toString() || '');

  const isDraw = s1 !== '' && s2 !== '' && parseInt(s1) === parseInt(s2);
  const canConfirm = s1 !== '' && s2 !== '' && (!isDraw || (p1 !== '' && p2 !== '' && parseInt(p1) !== parseInt(p2)));

  const handleConfirm = () => {
    if (canConfirm) {
      onConfirm(
        parseInt(s1), 
        parseInt(s2), 
        isDraw ? parseInt(p1) : undefined, 
        isDraw ? parseInt(p2) : undefined
      );
    }
  };

  const isActive = (match.team1 && match.team2) && !match.confirmed;
  const isChampion = match.id === 'final' && match.confirmed;

  return (
    <Card className={cn(
      "match-card overflow-hidden border-2",
      isActive && "active border-primary animate-pulse-slow",
      match.confirmed && "completed bg-gray-50",
      isChampion && "champion-card scale-110 z-10"
    )}>
      <div className="p-3 space-y-2">
        {/* Team 1 */}
        <div className={cn(
          "team-row",
          match.confirmed && match.winner === match.team1 && "winner",
          match.confirmed && match.winner !== match.team1 && "loser"
        )}>
          <span className="truncate text-sm font-medium pr-2">
            {match.team1 || <span className="text-gray-400 italic">Esperando...</span>}
          </span>
          {match.team1 && !match.confirmed ? (
            <Input
              type="number"
              value={s1}
              min="0"
              onChange={(e) => setS1(e.target.value)}
              className="w-12 h-8 p-1 text-center font-bold"
            />
          ) : (
            <span className="font-bold text-lg">{match.score1 !== null ? match.score1 : '-'}</span>
          )}
        </div>

        {/* Penalties Row 1 */}
        {isDraw && !match.confirmed && (
          <div className="flex items-center justify-end gap-2 text-[10px] text-muted-foreground uppercase font-bold">
            <span>Penales:</span>
            <Input
              type="number"
              value={p1}
              min="0"
              onChange={(e) => setP1(e.target.value)}
              className="w-10 h-6 p-1 text-center border-orange-200"
            />
          </div>
        )}
        {match.penalties1 !== undefined && match.penalties1 !== null && (
          <div className="text-right text-[10px] font-bold text-orange-600 -mt-1">
            (Pen: {match.penalties1})
          </div>
        )}

        <div className="h-px bg-gray-100 my-1" />

        {/* Team 2 */}
        <div className={cn(
          "team-row",
          match.confirmed && match.winner === match.team2 && "winner",
          match.confirmed && match.winner !== match.team2 && "loser"
        )}>
          <span className="truncate text-sm font-medium pr-2">
            {match.team2 || <span className="text-gray-400 italic">Esperando...</span>}
          </span>
          {match.team2 && !match.confirmed ? (
            <Input
              type="number"
              value={s2}
              min="0"
              onChange={(e) => setS2(e.target.value)}
              className="w-12 h-8 p-1 text-center font-bold"
            />
          ) : (
            <span className="font-bold text-lg">{match.score2 !== null ? match.score2 : '-'}</span>
          )}
        </div>

        {/* Penalties Row 2 */}
        {isDraw && !match.confirmed && (
          <div className="flex items-center justify-end gap-2 text-[10px] text-muted-foreground uppercase font-bold">
            <span>Penales:</span>
            <Input
              type="number"
              value={p2}
              min="0"
              onChange={(e) => setP2(e.target.value)}
              className="w-10 h-6 p-1 text-center border-orange-200"
            />
          </div>
        )}
        {match.penalties2 !== undefined && match.penalties2 !== null && (
          <div className="text-right text-[10px] font-bold text-orange-600 -mt-1">
            (Pen: {match.penalties2})
          </div>
        )}

        {/* Confirm Action */}
        {isActive && (
          <Button 
            size="sm" 
            className="w-full h-8 mt-2 bg-primary hover:bg-red-700 font-bold"
            disabled={!canConfirm}
            onClick={handleConfirm}
          >
            <Check className="w-4 h-4 mr-2" />
            Confirmar
          </Button>
        )}

        {isChampion && (
          <div className="flex items-center justify-center pt-2 gap-2 text-yellow-600 font-bold animate-bounce">
            <Trophy className="w-5 h-5" />
            <span>¡CAMPEÓN!</span>
          </div>
        )}
      </div>
    </Card>
  );
}

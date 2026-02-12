
"use client";

import { useTournament } from '@/hooks/use-tournament';
import { SetupScreen } from '@/components/tournament/SetupScreen';
import { BracketView } from '@/components/tournament/BracketView';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const { state, startTournament, restartTournament, confirmMatch } = useTournament();

  if (!state) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (state.status === 'setup') {
    return <SetupScreen onStart={startTournament} initialTeams={state.teams} />;
  }

  return (
    <BracketView 
      state={state} 
      onConfirm={confirmMatch} 
      onRestart={restartTournament} 
    />
  );
}

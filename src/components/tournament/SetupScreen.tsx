
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Trophy, AlertCircle, Settings2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface SetupScreenProps {
  onStart: (teams: string[]) => void;
  initialTeams?: string[];
}

export function SetupScreen({ onStart, initialTeams }: SetupScreenProps) {
  const [teamCount, setTeamCount] = useState<16 | 32>(initialTeams?.length === 16 ? 16 : 32);
  const [teams, setTeams] = useState<string[]>(initialTeams || Array(32).fill(''));
  const [error, setError] = useState<string | null>(null);

  const handleTeamChange = (index: number, value: string) => {
    const newTeams = [...teams];
    newTeams[index] = value;
    setTeams(newTeams);
    if (error) setError(null);
  };

  const handleCountChange = (value: string) => {
    const count = parseInt(value) as 16 | 32;
    setTeamCount(count);
    
    // Adjust teams array length
    const newTeams = Array(count).fill('');
    for (let i = 0; i < Math.min(teams.length, count); i++) {
      newTeams[i] = teams[i];
    }
    setTeams(newTeams);
  };

  const handleStart = () => {
    if (teams.some(team => !team.trim())) {
      setError('Por favor, completa todos los nombres de los equipos antes de comenzar.');
      return;
    }
    onStart(teams);
  };

  const fillTestTeams = () => {
    const testTeams = Array.from({ length: teamCount }, (_, i) => `Equipo ${i + 1}`);
    setTeams(testTeams);
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <Card className="shadow-xl border-t-8 border-primary">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Trophy className="w-16 h-16 text-primary" />
          </div>
          <CardTitle className="text-4xl font-bold text-primary uppercase tracking-tighter">
            Mundial Coopantex
          </CardTitle>
          <p className="text-muted-foreground font-medium">Torneo de Eliminación Directa</p>
          
          <div className="flex flex-col items-center gap-3 mt-6">
            <div className="flex items-center gap-2 text-sm font-bold text-muted-foreground uppercase tracking-widest">
              <Settings2 className="w-4 h-4" />
              Selecciona Participantes
            </div>
            <Tabs defaultValue={teamCount.toString()} onValueChange={handleCountChange} className="w-full max-w-xs">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="16" className="font-bold">16 Equipos</TabsTrigger>
                <TabsTrigger value="32" className="font-bold">32 Equipos</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>

        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error de Validación</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {teams.map((team, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="text-sm font-bold text-primary w-6">{index + 1}.</span>
                <Input
                  placeholder={`Equipo ${index + 1}`}
                  value={team}
                  onChange={(e) => handleTeamChange(index, e.target.value)}
                  className="border-gray-300 focus:ring-primary focus:border-primary"
                />
              </div>
            ))}
          </div>
        </CardContent>

        <CardFooter className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Button variant="outline" onClick={fillTestTeams} className="w-full sm:w-auto">
            Autocompletar Prueba
          </Button>
          <Button size="lg" onClick={handleStart} className="w-full sm:w-64 text-lg font-bold bg-primary hover:bg-red-700">
            Comenzar Torneo
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

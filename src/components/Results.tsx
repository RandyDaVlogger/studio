"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, RefreshCw, Sparkles } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Cell } from "recharts";

type ResultsProps = {
  wpm: number;
  accuracy: number;
  errors: number;
  onRestart: () => void;
  onNextChallenge: () => void;
  isNewChallengeLoading: boolean;
};

export function Results({ wpm, accuracy, errors, onRestart, onNextChallenge, isNewChallengeLoading }: ResultsProps) {
  const data = [
    { name: "WPM", value: wpm },
    { name: "Accuracy", value: accuracy },
  ];

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-2xl border-primary/50 bg-card">
      <CardHeader className="items-center text-center">
        <Award className="w-16 h-16 text-primary text-glow-primary mb-4" />
        <CardTitle className="text-3xl font-bold">Challenge Complete!</CardTitle>
        <CardDescription>Here's how you performed.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-8">
        <div className="grid grid-cols-3 gap-4 text-center">
            <div>
                <p className="text-sm text-muted-foreground">WPM</p>
                <p className="text-4xl font-bold text-glow-accent text-accent">{Math.round(wpm)}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Accuracy</p>
                <p className="text-4xl font-bold text-glow-accent text-accent">{Math.round(accuracy)}%</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Mistakes</p>
                <p className="text-4xl font-bold text-destructive">{errors}</p>
            </div>
        </div>
        <div className="h-[120px]">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} domain={[0, 'dataMax + 20']} />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]} fill="hsl(var(--primary))">
                         {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? "hsl(var(--accent))" : "hsl(var(--primary))"} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
      </CardContent>
      <CardFooter className="flex justify-center gap-4">
        <Button variant="outline" onClick={onRestart}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Try Again
        </Button>
        <Button onClick={onNextChallenge} disabled={isNewChallengeLoading}>
            {isNewChallengeLoading ? (
                <>
                    <div className="w-4 h-4 mr-2 border-2 border-border border-t-primary-foreground rounded-full animate-spin"></div>
                    Generating...
                </>
            ) : (
                <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Next Challenge
                </>
            )}
        </Button>
      </CardFooter>
    </Card>
  );
}

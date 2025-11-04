
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/Header";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// Mock data for demonstration
const progressData = [
  { name: 'Day 1', wpm: 35, accuracy: 92 },
  { name: 'Day 2', wpm: 40, accuracy: 94 },
  { name: 'Day 3', wpm: 42, accuracy: 95 },
  { name: 'Day 4', wpm: 48, accuracy: 96 },
  { name: 'Day 5', wpm: 55, accuracy: 97 },
];

const bestScores = {
    wpm: 55,
    accuracy: 97,
    time: "2m 15s"
}

export default function DashboardPage() {
    return (
        <div className="flex flex-col min-h-screen bg-background font-headline">
            <Header />
            <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8 md:py-12">
                <div className="flex items-center mb-8">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/"><ArrowLeft /></Link>
                    </Button>
                    <h2 className="text-3xl font-bold ml-4">Your Progress Dashboard</h2>
                </div>

                <div className="grid gap-6 md:grid-cols-3 mb-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Highest WPM</CardTitle>
                            <CardDescription>Your personal best.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-5xl font-bold text-glow-accent text-accent">{bestScores.wpm}</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Best Accuracy</CardTitle>
                            <CardDescription>Your most precise session.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-5xl font-bold text-glow-accent text-accent">{bestScores.accuracy}%</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Fastest Time</CardTitle>
                            <CardDescription>For a standard test.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-5xl font-bold text-glow-accent text-accent">{bestScores.time}</p>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Performance Over Time</CardTitle>
                        <CardDescription>Tracking your WPM and Accuracy improvement.</CardDescription>
                    </CardHeader>
                    <CardContent className="h-80">
                         <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={progressData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                                <YAxis yAxisId="left" stroke="hsl(var(--primary))" />
                                <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--accent))" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'hsl(var(--background))',
                                        borderColor: 'hsl(var(--border))'
                                    }}
                                />
                                <Legend />
                                <Line yAxisId="left" type="monotone" dataKey="wpm" stroke="hsl(var(--primary))" strokeWidth={2} name="WPM" />
                                <Line yAxisId="right" type="monotone" dataKey="accuracy" stroke="hsl(var(--accent))" strokeWidth={2} name="Accuracy %" />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}

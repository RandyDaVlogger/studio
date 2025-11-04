import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gauge, Timer, Target } from "lucide-react";

type StatsDisplayProps = {
  wpm: number;
  accuracy: number;
  time: number;
};

const StatCard = ({ title, value, icon: Icon }: { title: string, value: string | number, icon: React.ElementType }) => (
  <Card className="bg-card/50 border-border/70">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-4xl font-bold text-glow-accent text-accent">
        {value}
      </div>
    </CardContent>
  </Card>
)

export function StatsDisplay({ wpm, accuracy, time }: StatsDisplayProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <StatCard title="WPM" value={Math.round(wpm)} icon={Gauge} />
      <StatCard title="Accuracy" value={`${Math.round(accuracy)}%`} icon={Target} />
      <StatCard title="Time" value={`${time}s`} icon={Timer} />
    </div>
  );
}

import { Keyboard, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="flex items-center justify-between py-4 px-6 border-b border-border/50">
      <Link href="/" className="flex items-center gap-3">
        <Keyboard className="w-8 h-8 text-primary text-glow-primary" />
        <h1 className="text-3xl md:text-4xl font-bold tracking-tighter text-glow-primary">
          TypeVerse
        </h1>
      </Link>
      <Button asChild variant="ghost">
        <Link href="/dashboard">
          <LayoutDashboard className="w-5 h-5 mr-2" />
          <span className="hidden md:inline">Dashboard</span>
        </Link>
      </Button>
    </header>
  );
}

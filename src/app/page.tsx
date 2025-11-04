import { Header } from "@/components/Header";
import { TypingTutor } from "@/components/TypingTutor";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-headline">
      <Header />
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 md:py-12">
        <TypingTutor />
      </main>
      <footer className="text-center p-4 text-muted-foreground text-sm">
        <p>Built for the modern typist. Powered by GenAI.</p>
      </footer>
    </div>
  );
}

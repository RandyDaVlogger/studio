"use client";

import { cn } from "@/lib/utils";
import React from "react";

type TypingChallengeTextProps = {
  textToType: string;
  userInput: string;
};

const Character = React.memo(({ char, state }: { char: string; state: 'untyped' | 'correct' | 'incorrect' | 'cursor' }) => {
  return (
    <span
      className={cn("text-2xl md:text-3xl transition-colors duration-150", {
        "text-muted-foreground": state === 'untyped',
        "text-foreground": state === 'correct',
        "text-destructive/80 bg-destructive/10 rounded-sm": state === 'incorrect',
        "relative": state === 'cursor',
      })}
    >
      {state === 'cursor' && (
        <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-primary animate-pulse" />
      )}
      {char}
    </span>
  );
});
Character.displayName = 'Character';

export function TypingChallengeText({ textToType, userInput }: TypingChallengeTextProps) {
  const characters = React.useMemo(() => textToType.split(''), [textToType]);

  return (
    <div className="p-6 bg-card rounded-lg shadow-md leading-relaxed tracking-wider font-code select-none">
      {characters.map((char, index) => {
        let state: 'untyped' | 'correct' | 'incorrect' | 'cursor' = 'untyped';

        if (index < userInput.length) {
          state = userInput[index] === char ? 'correct' : 'incorrect';
        } else if (index === userInput.length) {
          state = 'cursor';
        }
        
        const characterToDisplay = char === ' ' && state === 'incorrect' ? '_' : char;
        
        return <Character key={index} char={characterToDisplay} state={state} />;
      })}
    </div>
  );
}

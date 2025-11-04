"use client";

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { TypingChallengeText } from './TypingChallengeText';
import { StatsDisplay } from './StatsDisplay';
import { Results } from './Results';
import { Button } from './ui/button';
import { getAdaptedContent } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Terminal } from 'lucide-react';

const initialContent = "The quick brown fox jumps over the lazy dog. This is a simple sentence to test your typing skills. Let's see how fast and accurate you can be. Good luck, and may the words per minute be with you.";

export function TypingTutor() {
  const [textToType, setTextToType] = useState(initialContent);
  const [userInput, setUserInput] = useState('');
  const [status, setStatus] = useState<'waiting' | 'typing' | 'finished'>('waiting');
  const [timer, setTimer] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [errors, setErrors] = useState(0);
  const [results, setResults] = useState<{ wpm: number; accuracy: number; errors: number } | null>(null);
  const [isNewChallengeLoading, setIsNewChallengeLoading] = useState(false);

  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();

  const startTimer = () => {
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    timerIntervalRef.current = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  };

  const reset = useCallback((newText?: string) => {
    stopTimer();
    setStatus('waiting');
    setTimer(0);
    setUserInput('');
    setWpm(0);
    setAccuracy(100);
    setErrors(0);
    setResults(null);
    if (newText) {
      setTextToType(newText);
    }
    inputRef.current?.focus();
  }, []);

  const handleNextChallenge = useCallback(async () => {
    if (!results) return;
    setIsNewChallengeLoading(true);
    try {
      const performanceScore = results.wpm * (results.accuracy / 100);
      const adaptedContent = await getAdaptedContent({
        userPerformance: performanceScore,
        currentContent: textToType,
      });
      reset(adaptedContent);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not generate a new challenge. Please try again.',
      });
    } finally {
      setIsNewChallengeLoading(false);
    }
  }, [results, textToType, reset, toast]);

  useEffect(() => {
    if (status === 'typing') {
      const timeElapsed = timer / 60; // in minutes
      if (timeElapsed > 0) {
        const correctChars = userInput.length - errors;
        const wordsTyped = correctChars / 5;
        setWpm(wordsTyped / timeElapsed);
      }
      
      const totalTyped = userInput.length;
      if(totalTyped > 0) {
        setAccuracy(((totalTyped - errors) / totalTyped) * 100);
      } else {
        setAccuracy(100);
      }
    }
  }, [userInput, timer, errors, status]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    
    if (status === 'finished') return;

    if (status === 'waiting' && value.length > 0) {
      setStatus('typing');
      startTimer();
    }
    
    let currentErrors = 0;
    for (let i = 0; i < value.length; i++) {
        if (value[i] !== textToType[i]) {
            currentErrors++;
        }
    }
    setErrors(currentErrors);
    setUserInput(value);
    
    if (value.length === textToType.length) {
      stopTimer();
      setStatus('finished');
      const timeInMinutes = (timer || 1) / 60;
      const correctChars = value.length - currentErrors;
      const finalWpm = (correctChars / 5) / timeInMinutes;
      const finalAccuracy = (correctChars / value.length) * 100;
      setResults({ wpm: finalWpm, accuracy: finalAccuracy, errors: currentErrors });
    }
  };
  
  useEffect(() => {
    const focusInput = (e: MouseEvent) => {
        if(inputRef.current && e.target) {
            const targetNode = e.target as Node;
            if(inputRef.current.parentNode?.contains(targetNode)) {
                inputRef.current.focus();
            }
        }
    };
    window.addEventListener('click', focusInput);
    return () => window.removeEventListener('click', focusInput);
  }, []);

  return (
    <div className="space-y-8">
      {status !== 'finished' && <StatsDisplay wpm={wpm} accuracy={accuracy} time={timer} />}
      
      <div className="relative">
        {status !== 'finished' ? (
          <TypingChallengeText textToType={textToType} userInput={userInput} />
        ) : results ? (
          <Results 
            {...results} 
            onRestart={() => reset()}
            onNextChallenge={handleNextChallenge}
            isNewChallengeLoading={isNewChallengeLoading}
          />
        ) : null}
        
        <textarea
          ref={inputRef}
          value={userInput}
          onChange={handleInputChange}
          className="absolute top-0 left-0 w-full h-full p-0 m-0 border-0 bg-transparent outline-none resize-none text-transparent caret-transparent"
          autoFocus
          spellCheck="false"
          autoCorrect="off"
          autoCapitalize="off"
          disabled={status === 'finished'}
        />
      </div>

      {status === 'waiting' && (
        <Alert className="border-primary/30">
          <Terminal className="h-4 w-4" />
          <AlertTitle className="text-primary">Ready to Type?</AlertTitle>
          <AlertDescription>
            Click the text area or start typing to begin the challenge.
          </AlertDescription>
        </Alert>
      )}

      <div className="text-center">
        <Button variant="ghost" onClick={() => reset()} className={cn(status === 'finished' ? 'hidden' : 'inline-flex')}>
          Reset Challenge
        </Button>
      </div>
    </div>
  );
}

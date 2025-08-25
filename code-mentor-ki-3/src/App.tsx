import React, { useState, useEffect, useCallback } from 'react';
import { Console } from './components/Console.tsx';
import { Tutorial } from './components/Tutorial.tsx';
import { ThemeSwitcher } from './components/ThemeSwitcher.tsx';
import { TerminalIcon } from './components/icons.tsx';
import type { Lesson, ConsoleLine, CodeEvaluation } from './types.ts';
import { themes, Theme } from './themes.ts';
import { generateInitialLesson, evaluateCode, generateNextLesson, generateHint, generateSolution } from './services/geminiService.ts';

const TOTAL_LESSONS = 10;

const App: React.FC = () => {
  const [lessonHistory, setLessonHistory] = useState<Lesson[]>([]);
  const [currentLessonIndex, setCurrentLessonIndex] = useState<number>(0);
  const [consoleLines, setConsoleLines] = useState<ConsoleLine[]>([
    { type: 'system', text: 'Willkommen beim Code Mentor! Deine erste Lektion wird geladen...' }
  ]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [commandToRetry, setCommandToRetry] = useState<string | null>(null);
  const [activeTheme, setActiveTheme] = useState<Theme>(themes[0]);

  const lesson = lessonHistory[currentLessonIndex] || null;
  const isReviewMode = currentLessonIndex < lessonHistory.length - 1;
  const maxLessons = Math.max(TOTAL_LESSONS, lessonHistory.length + 1);

  useEffect(() => {
    Object.entries(activeTheme.colors).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value);
    });
  }, [activeTheme]);

  const loadInitialLesson = useCallback(async () => {
    setIsLoading(true);
    try {
      const initialLesson = await generateInitialLesson();
      if (initialLesson) {
        setLessonHistory([initialLesson]);
        setCurrentLessonIndex(0);
        setConsoleLines(prev => [...prev, { type: 'system', text: 'Lektion geladen. Lies die Anweisungen und gib deinen Code ein.' }]);
      } else {
        setConsoleLines(prev => [...prev, { type: 'error', text: 'Fehler: Die erste Lektion konnte nicht geladen werden. Überprüfe die Browser-Konsole für Details.' }]);
      }
    } catch (error) {
      console.error("Critical error loading initial lesson:", error);
      setConsoleLines(prev => [...prev, { type: 'error', text: 'Ein kritischer Fehler ist aufgetreten. Die Lektion konnte nicht geladen werden.' }]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadInitialLesson();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCommandSubmit = async (command: string) => {
    if (!lesson || isReviewMode) return;

    setIsLoading(true);
    setFeedback(null);
    setIsCorrect(null);
    setCommandToRetry(null);
    const newLines: ConsoleLine[] = [...consoleLines, { type: 'input', text: command }];
    setConsoleLines(newLines);

    try {
      const result: CodeEvaluation | null = await evaluateCode(command, lesson);

      if (result) {
        if (result.consoleOutput) {
            setConsoleLines(prev => [...prev, { type: 'output', text: result.consoleOutput }]);
        }
        setFeedback(result.feedback);
        setIsCorrect(result.isCorrect);

        if (result.isCorrect) {
          setConsoleLines(prev => [...prev, { type: 'system', text: 'Super! Lade die nächste Lektion...' }]);
          const nextLesson = await generateNextLesson(lessonHistory);
          if (nextLesson) {
            setLessonHistory(prev => [...prev, nextLesson]);
            setCurrentLessonIndex(prev => prev + 1);
            setConsoleLines(prev => [...prev, { type: 'system', text: 'Nächste Lektion geladen!' }]);
          } else {
             setConsoleLines(prev => [...prev, { type: 'error', text: 'Fehler: Die nächste Lektion konnte nicht geladen werden.' }]);
          }
        } else {
          setCommandToRetry(command);
        }
      } else {
        const errorLine: ConsoleLine = { type: 'error', text: 'Fehler: Die KI konnte den Code nicht auswerten.' };
        setConsoleLines(prev => [...prev, errorLine]);
        setCommandToRetry(command);
      }
    } catch (error) {
      console.error("Critical error during command submission:", error);
      const errorLine: ConsoleLine = { type: 'error', text: 'Ein kritischer Fehler ist aufgetreten. Bitte versuche es erneut.' };
      setConsoleLines(prev => [...prev, errorLine]);
      setCommandToRetry(command);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleLessonNavigate = async (targetIndex: number) => {
    setFeedback(null);
    setIsCorrect(null);
    setCommandToRetry(null);
    
    // Navigate to an already generated lesson
    if (targetIndex < lessonHistory.length) {
      setCurrentLessonIndex(targetIndex);
      return;
    }

    // Generate future lessons
    setIsLoading(true);
    setConsoleLines(prev => [...prev, { type: 'system', text: `Generiere Lektionen bis zu Lektion ${targetIndex + 1}...`}]);
    
    let currentHistory = [...lessonHistory];
    try {
      while (currentHistory.length <= targetIndex) {
        const nextLesson = await generateNextLesson(currentHistory);
        if (nextLesson) {
          currentHistory.push(nextLesson);
        } else {
          setConsoleLines(prev => [...prev, { type: 'error', text: `Fehler: Lektion ${currentHistory.length + 1} konnte nicht erstellt werden.` }]);
          return; // Stop the process
        }
      }
      setLessonHistory(currentHistory);
      setCurrentLessonIndex(targetIndex);
      setConsoleLines(prev => [...prev, { type: 'system', text: `Lektion ${targetIndex + 1} geladen!` }]);
    } catch (error) {
      console.error("Error generating future lessons:", error);
      setConsoleLines(prev => [...prev, { type: 'error', text: 'Ein Fehler ist beim Generieren der Lektionen aufgetreten.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetHint = async () => {
    if (!lesson || isLoading) return;

    setIsLoading(true);
    try {
      setConsoleLines(prev => [...prev, { type: 'system', text: 'Fordere einen Tipp an...' }]);
      const result = await generateHint(lesson);
      if (result && result.hint) {
          setConsoleLines(prev => [...prev, { type: 'system', text: `💡 Tipp: ${result.hint}` }]);
      } else {
          setConsoleLines(prev => [...prev, { type: 'error', text: 'Fehler: Der Tipp konnte nicht geladen werden.' }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetSolution = async () => {
    if (!lesson || isLoading) return;

    setIsLoading(true);
    try {
      setConsoleLines(prev => [...prev, { type: 'system', text: 'Lösung wird angezeigt...' }]);
      const result = await generateSolution(lesson);
      if (result && result.solution) {
          setConsoleLines(prev => [...prev, { type: 'system', text: `✅ Lösung:` }, {type: 'output', text: result.solution}]);
      } else {
          setConsoleLines(prev => [...prev, { type: 'error', text: 'Fehler: Die Lösung konnte nicht geladen werden.' }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary p-4 lg:p-8 flex flex-col transition-colors duration-300">
      <header className="flex items-center justify-between mb-6">
        <div className="flex items-center">
            <TerminalIcon className="w-8 h-8 text-accent-primary" />
            <h1 className="text-3xl font-bold ml-3 text-text-primary">
              Code Mentor KI
            </h1>
        </div>
        <ThemeSwitcher themes={themes} activeTheme={activeTheme} setTheme={setActiveTheme} />
      </header>
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="lg:h-[calc(100vh-120px)]">
            <Tutorial 
                lesson={lesson} 
                isLoading={isLoading && lessonHistory.length === 0}
                onGetHint={handleGetHint}
                onGetSolution={handleGetSolution}
                currentLessonIndex={currentLessonIndex}
                unlockedLessonsCount={lessonHistory.length}
                maxLessons={maxLessons}
                onNavigate={handleLessonNavigate}
            />
        </div>
        <div className="lg:h-[calc(100vh-120px)]">
            <Console 
                lines={consoleLines}
                onSubmit={handleCommandSubmit}
                feedback={feedback}
                isCorrect={isCorrect}
                isLoading={isLoading}
                commandToRetry={commandToRetry}
                isInputDisabled={isReviewMode}
            />
        </div>
      </main>
    </div>
  );
};

export default App;

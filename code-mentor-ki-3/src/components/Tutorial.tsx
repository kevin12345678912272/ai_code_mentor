import React from 'react';
import type { Lesson } from '../types.ts';
import { LightbulbIcon, QuestionMarkCircleIcon } from './icons.tsx';
import { LessonNavigator } from './LessonNavigator.tsx';

interface TutorialProps {
  lesson: Lesson | null;
  isLoading: boolean;
  onGetHint: () => void;
  onGetSolution: () => void;
  currentLessonIndex: number;
  unlockedLessonsCount: number;
  maxLessons: number;
  onNavigate: (index: number) => void;
}

const TutorialSkeleton: React.FC = () => (
    <div className="animate-pulse space-y-6">
        <div className="h-8 bg-bg-tertiary rounded-md w-3/4"></div>
        <div className="space-y-3">
            <div className="h-4 bg-bg-tertiary rounded-md w-full"></div>
            <div className="h-4 bg-bg-tertiary rounded-md w-5/6"></div>
        </div>
        <div className="space-y-3">
            <div className="h-5 bg-bg-tertiary rounded-md w-1/4"></div>
            <div className="h-12 bg-bg-tertiary rounded-md w-full"></div>
        </div>
    </div>
);

export const Tutorial: React.FC<TutorialProps> = ({ lesson, isLoading, onGetHint, onGetSolution, currentLessonIndex, unlockedLessonsCount, maxLessons, onNavigate }) => {
  return (
    <div className="bg-bg-secondary rounded-2xl p-6 h-full flex flex-col backdrop-blur-sm border border-border-primary">
      <LessonNavigator
        currentLessonIndex={currentLessonIndex}
        unlockedLessonsCount={unlockedLessonsCount}
        totalLessons={maxLessons}
        onNavigate={onNavigate}
      />
      <div className="flex-grow overflow-y-auto pr-2">
        {isLoading && !lesson ? (
          <TutorialSkeleton />
        ) : lesson ? (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-text-primary">{lesson.title}</h3>
              <p className="mt-2 text-text-secondary">{lesson.explanation}</p>
            </div>

            <div>
              <h4 className="font-semibold text-lg text-text-primary mb-2">Dein Ziel</h4>
              <p className="bg-bg-tertiary border border-border-primary rounded-xl p-4 text-text-secondary italic">{lesson.goal}</p>
            
              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                  <button
                      onClick={onGetHint}
                      disabled={isLoading || !lesson}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-button-hint-bg hover:bg-button-hint-hover-bg text-button-hint-text font-semibold rounded-xl border border-button-hint-border disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      aria-label="Tipp anfordern"
                  >
                      <QuestionMarkCircleIcon className="w-5 h-5" />
                      <span>Tipp anfordern</span>
                  </button>
                  <button
                      onClick={onGetSolution}
                      disabled={isLoading || !lesson}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-button-solution-bg hover:bg-button-solution-hover-bg text-button-solution-text font-semibold rounded-xl border border-button-solution-border disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      aria-label="Lösung anzeigen"
                  >
                      <LightbulbIcon className="w-5 h-5" />
                      <span>Lösung anzeigen</span>
                  </button>
              </div>
            </div>
          </div>
        ) : (
             <div className="text-text-secondary text-center py-10">
                <p>Fehler beim Laden der Lektion.</p>
                <p>Bitte überprüfe deinen API-Schlüssel und aktualisiere die Seite.</p>
            </div>
        )}
      </div>
    </div>
  );
};

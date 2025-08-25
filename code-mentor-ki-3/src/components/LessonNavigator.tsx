import React from 'react';

interface LessonNavigatorProps {
  currentLessonIndex: number;
  unlockedLessonsCount: number;
  totalLessons: number;
  onNavigate: (index: number) => void;
}

export const LessonNavigator: React.FC<LessonNavigatorProps> = ({ currentLessonIndex, unlockedLessonsCount, totalLessons, onNavigate }) => {

  const getButtonClass = (index: number): string => {
    const baseClass = "w-10 h-10 flex items-center justify-center rounded-full font-bold text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-secondary focus:ring-accent-primary";

    if (index === currentLessonIndex) {
      return `${baseClass} bg-accent-primary text-white shadow-lg scale-110`;
    }
    if (index < unlockedLessonsCount) {
      return `${baseClass} bg-bg-tertiary text-text-secondary hover:bg-border-primary hover:text-text-primary`;
    }
    // Future lessons
    return `${baseClass} bg-bg-tertiary/50 border border-border-primary/50 text-text-secondary/50 hover:bg-border-primary/50 hover:text-text-secondary`;
  };

  return (
    <div className="bg-bg-tertiary/50 p-4 rounded-xl mb-6 border border-border-primary shadow-lg">
      <h2 className="text-lg font-bold text-text-primary mb-3">Lektionsverlauf</h2>
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: totalLessons }, (_, i) => (
          <button
            key={i}
            onClick={() => onNavigate(i)}
            className={getButtonClass(i)}
            aria-label={`Gehe zu Lektion ${i + 1}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

import React from 'react';
import type { Theme } from '../themes.ts';

interface ThemeSwitcherProps {
  themes: Theme[];
  activeTheme: Theme;
  setTheme: (theme: Theme) => void;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ themes, activeTheme, setTheme }) => {
  return (
    <div className="flex items-center space-x-2 p-1 bg-bg-tertiary rounded-full border border-border-primary">
      {themes.map((theme) => (
        <button
          key={theme.name}
          onClick={() => setTheme(theme)}
          className={`w-6 h-6 rounded-full transition-transform duration-200 ease-in-out transform hover:scale-110 focus:outline-none ${activeTheme.name === theme.name ? 'ring-2 ring-offset-2 ring-offset-bg-primary ring-accent-primary' : ''}`}
          style={{ backgroundColor: theme.previewColor }}
          aria-label={`Switch to ${theme.name} theme`}
        />
      ))}
    </div>
  );
};

export interface Theme {
  name: string;
  previewColor: string;
  colors: {
    '--color-bg-primary': string;
    '--color-bg-secondary': string;
    '--color-bg-tertiary': string;
    '--color-text-primary': string;
    '--color-text-secondary': string;
    '--color-border-primary': string;
    '--color-accent-primary': string;
    '--color-accent-secondary': string;
    '--color-error': string;
    '--color-success-bg': string;
    '--color-success-text': string;
    '--color-success-border': string;
    '--color-warning-bg': string;
    '--color-warning-text': string;
    '--color-warning-border': string;
    '--color-button-hint-bg': string;
    '--color-button-hint-hover-bg': string;
    '--color-button-hint-text': string;
    '--color-button-hint-border': string;
    '--color-button-solution-bg': string;
    '--color-button-solution-hover-bg': string;
    '--color-button-solution-text': string;
    '--color-button-solution-border': string;
  };
}

export const themes: Theme[] = [
  {
    name: 'Ozeanblau',
    previewColor: '#3b82f6',
    colors: {
      '--color-bg-primary': '#0f172a',
      '--color-bg-secondary': '#1e293b',
      '--color-bg-tertiary': '#192131',
      '--color-text-primary': '#f8fafc',
      '--color-text-secondary': '#94a3b8',
      '--color-border-primary': '#334155',
      '--color-accent-primary': '#3b82f6',
      '--color-accent-secondary': '#67e8f9',
      '--color-error': '#f43f5e',
      '--color-success-bg': 'rgba(74, 222, 128, 0.1)',
      '--color-success-text': '#4ade80',
      '--color-success-border': 'rgba(74, 222, 128, 0.2)',
      '--color-warning-bg': 'rgba(250, 204, 21, 0.1)',
      '--color-warning-text': '#facc15',
      '--color-warning-border': 'rgba(250, 204, 21, 0.2)',
      '--color-button-hint-bg': 'rgba(250, 204, 21, 0.1)',
      '--color-button-hint-hover-bg': 'rgba(250, 204, 21, 0.2)',
      '--color-button-hint-text': '#facc15',
      '--color-button-hint-border': 'rgba(250, 204, 21, 0.2)',
      '--color-button-solution-bg': 'rgba(59, 130, 246, 0.1)',
      '--color-button-solution-hover-bg': 'rgba(59, 130, 246, 0.2)',
      '--color-button-solution-text': '#3b82f6',
      '--color-button-solution-border': 'rgba(59, 130, 246, 0.2)',
    },
  },
  {
    name: 'Waldgrün',
    previewColor: '#22c55e',
    colors: {
      '--color-bg-primary': '#1a2e29',
      '--color-bg-secondary': '#1c3a32',
      '--color-bg-tertiary': '#213f36',
      '--color-text-primary': '#e6fffa',
      '--color-text-secondary': '#86efac',
      '--color-border-primary': '#2f6555',
      '--color-accent-primary': '#4ade80',
      '--color-accent-secondary': '#a3e635',
      '--color-error': '#f472b6',
      '--color-success-bg': 'rgba(74, 222, 128, 0.1)',
      '--color-success-text': '#4ade80',
      '--color-success-border': 'rgba(74, 222, 128, 0.2)',
      '--color-warning-bg': 'rgba(245, 158, 11, 0.1)',
      '--color-warning-text': '#f59e0b',
      '--color-warning-border': 'rgba(245, 158, 11, 0.2)',
      '--color-button-hint-bg': 'rgba(245, 158, 11, 0.1)',
      '--color-button-hint-hover-bg': 'rgba(245, 158, 11, 0.2)',
      '--color-button-hint-text': '#f59e0b',
      '--color-button-hint-border': 'rgba(245, 158, 11, 0.2)',
      '--color-button-solution-bg': 'rgba(74, 222, 128, 0.1)',
      '--color-button-solution-hover-bg': 'rgba(74, 222, 128, 0.2)',
      '--color-button-solution-text': '#4ade80',
      '--color-button-solution-border': 'rgba(74, 222, 128, 0.2)',
    },
  },
  {
    name: 'Goldgelb',
    previewColor: '#facc15',
    colors: {
      '--color-bg-primary': '#292524',
      '--color-bg-secondary': '#44403c',
      '--color-bg-tertiary': '#3a3633',
      '--color-text-primary': '#fafaf9',
      '--color-text-secondary': '#a8a29e',
      '--color-border-primary': '#57534e',
      '--color-accent-primary': '#facc15',
      '--color-accent-secondary': '#fb923c',
      '--color-error': '#ef4444',
      '--color-success-bg': 'rgba(74, 222, 128, 0.1)',
      '--color-success-text': '#4ade80',
      '--color-success-border': 'rgba(74, 222, 128, 0.2)',
      '--color-warning-bg': 'rgba(251, 191, 36, 0.1)',
      '--color-warning-text': '#fbbf24',
      '--color-warning-border': 'rgba(251, 191, 36, 0.2)',
      '--color-button-hint-bg': 'rgba(251, 191, 36, 0.1)',
      '--color-button-hint-hover-bg': 'rgba(251, 191, 36, 0.2)',
      '--color-button-hint-text': '#fbbf24',
      '--color-button-hint-border': 'rgba(251, 191, 36, 0.2)',
      '--color-button-solution-bg': 'rgba(250, 204, 21, 0.1)',
      '--color-button-solution-hover-bg': 'rgba(250, 204, 21, 0.2)',
      '--color-button-solution-text': '#facc15',
      '--color-button-solution-border': 'rgba(250, 204, 21, 0.2)',
    },
  },
  {
    name: 'Karmesinrot',
    previewColor: '#ef4444',
    colors: {
      '--color-bg-primary': '#2a0f0f',
      '--color-bg-secondary': '#441c1c',
      '--color-bg-tertiary': '#381414',
      '--color-text-primary': '#fee2e2',
      '--color-text-secondary': '#fca5a5',
      '--color-border-primary': '#7f1d1d',
      '--color-accent-primary': '#ef4444',
      '--color-accent-secondary': '#f97316',
      '--color-error': '#fca5a5',
      '--color-success-bg': 'rgba(74, 222, 128, 0.1)',
      '--color-success-text': '#4ade80',
      '--color-success-border': 'rgba(74, 222, 128, 0.2)',
      '--color-warning-bg': 'rgba(250, 204, 21, 0.1)',
      '--color-warning-text': '#facc15',
      '--color-warning-border': 'rgba(250, 204, 21, 0.2)',
      '--color-button-hint-bg': 'rgba(250, 204, 21, 0.1)',
      '--color-button-hint-hover-bg': 'rgba(250, 204, 21, 0.2)',
      '--color-button-hint-text': '#facc15',
      '--color-button-hint-border': 'rgba(250, 204, 21, 0.2)',
      '--color-button-solution-bg': 'rgba(239, 68, 68, 0.1)',
      '--color-button-solution-hover-bg': 'rgba(239, 68, 68, 0.2)',
      '--color-button-solution-text': '#ef4444',
      '--color-button-solution-border': 'rgba(239, 68, 68, 0.2)',
    },
  },
  {
    name: 'Monochrom',
    previewColor: '#a1a1aa',
    colors: {
      '--color-bg-primary': '#18181b',
      '--color-bg-secondary': '#27272a',
      '--color-bg-tertiary': '#222225',
      '--color-text-primary': '#f4f4f5',
      '--color-text-secondary': '#a1a1aa',
      '--color-border-primary': '#3f3f46',
      '--color-accent-primary': '#f4f4f5',
      '--color-accent-secondary': '#d4d4d8',
      '--color-error': '#ef4444',
      '--color-success-bg': 'rgba(74, 222, 128, 0.1)',
      '--color-success-text': '#4ade80',
      '--color-success-border': 'rgba(74, 222, 128, 0.2)',
      '--color-warning-bg': 'rgba(250, 204, 21, 0.1)',
      '--color-warning-text': '#facc15',
      '--color-warning-border': 'rgba(250, 204, 21, 0.2)',
      '--color-button-hint-bg': 'rgba(250, 204, 21, 0.1)',
      '--color-button-hint-hover-bg': 'rgba(250, 204, 21, 0.2)',
      '--color-button-hint-text': '#facc15',
      '--color-button-hint-border': 'rgba(250, 204, 21, 0.2)',
      '--color-button-solution-bg': 'rgba(212, 212, 216, 0.1)',
      '--color-button-solution-hover-bg': 'rgba(212, 212, 216, 0.2)',
      '--color-button-solution-text': '#d4d4d8',
      '--color-button-solution-border': 'rgba(212, 212, 216, 0.2)',
    },
  },
];

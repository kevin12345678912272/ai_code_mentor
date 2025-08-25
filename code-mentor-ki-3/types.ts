
export interface ConsoleLine {
  type: 'input' | 'output' | 'error' | 'system';
  text: string;
}

export interface Lesson {
  title: string;
  explanation: string;
  goal: string;
  example: string;
}

export interface CodeEvaluation {
  isCorrect: boolean;
  feedback: string;
  consoleOutput: string;
}

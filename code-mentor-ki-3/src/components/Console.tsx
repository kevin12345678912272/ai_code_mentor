import React, { useState, useRef, useEffect } from 'react';
import type { ConsoleLine } from '../types.ts';
import { CheckCircleIcon, InfoCircleIcon } from './icons.tsx';

interface ConsoleProps {
  lines: ConsoleLine[];
  onSubmit: (command: string) => void;
  feedback: string | null;
  isCorrect: boolean | null;
  isLoading: boolean;
  commandToRetry: string | null;
  isInputDisabled?: boolean;
}

const renderLine = (line: ConsoleLine, index: number) => {
    switch(line.type) {
        case 'input':
            return <div key={index} className="flex items-start"><span className="text-accent-primary mr-2 shrink-0">{'>'}</span><pre className="flex-1 whitespace-pre-wrap break-all"><code>{line.text}</code></pre></div>;
        case 'output':
            return <div key={index}><pre className="whitespace-pre-wrap break-all"><code>{line.text}</code></pre></div>;
        case 'error':
            return <div key={index} className="text-error"><pre className="whitespace-pre-wrap break-all"><code>{line.text}</code></pre></div>;
        case 'system':
             return <div key={index} className="text-accent-secondary italic"><pre className="whitespace-pre-wrap break-all"><code>{line.text}</code></pre></div>;
        default:
            return null;
    }
}

export const Console: React.FC<ConsoleProps> = ({ lines, onSubmit, feedback, isCorrect, isLoading, commandToRetry, isInputDisabled }) => {
  const [input, setInput] = useState('');
  const endOfMessagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading && !isInputDisabled) {
      onSubmit(input);
      setInput('');
    }
  };

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines, feedback]);

  useEffect(() => {
    if (commandToRetry) {
        setInput(commandToRetry);
        inputRef.current?.focus();
    }
  }, [commandToRetry]);

  return (
    <div className="bg-bg-tertiary rounded-2xl h-full flex flex-col font-mono text-sm border border-border-primary shadow-2xl shadow-cyan-500/5">
      <div className="bg-bg-secondary p-3 flex items-center rounded-t-2xl border-b border-border-primary">
        <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <span className="ml-4 text-text-secondary">Konsole</span>
      </div>

      <div className="flex-grow p-4 overflow-y-auto space-y-2">
        {lines.map(renderLine)}
        {isLoading && <div className="text-text-secondary">KI denkt nach...</div>}
        <div ref={endOfMessagesRef} />
      </div>
      
      {feedback && (
        <div className={`mx-4 p-3 rounded-xl flex items-start space-x-3 text-base ${isCorrect ? 'bg-success-bg text-success-text border border-success-border' : 'bg-warning-bg text-warning-text border border-warning-border'}`}>
          {isCorrect ? <CheckCircleIcon className="w-5 h-5 mt-1 shrink-0" /> : <InfoCircleIcon className="w-5 h-5 mt-1 shrink-0" />}
          <p className="font-sans">{feedback}</p>
        </div>
      )}

      <div className="p-4 border-t border-border-primary/50">
        <form onSubmit={handleSubmit} className="flex items-center">
          <span className="text-accent-primary mr-2 text-base">{'>'}</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading || isInputDisabled}
            className="bg-transparent w-full focus:outline-none text-text-primary text-base placeholder-text-secondary/50 disabled:cursor-not-allowed"
            placeholder={isInputDisabled ? "Navigation im Überprüfungsmodus aktiv..." : "Schreibe deinen Code hier..."}
            autoFocus
          />
        </form>
      </div>
    </div>
  );
};

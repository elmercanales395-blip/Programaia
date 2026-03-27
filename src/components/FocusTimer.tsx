import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Coffee, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface FocusTimerProps {
  onComplete?: () => void;
  defaultFocusDuration?: number; // in minutes
}

export const FocusTimer: React.FC<FocusTimerProps> = ({ onComplete, defaultFocusDuration = 25 }) => {
  const [focusDuration, setFocusDuration] = useState(defaultFocusDuration);
  const [timeLeft, setTimeLeft] = useState(defaultFocusDuration * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isActive) {
      setTimeLeft(mode === 'focus' ? focusDuration * 60 : 5 * 60);
    }
  }, [focusDuration, mode, isActive]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (timerRef.current) clearInterval(timerRef.current);
      if (onComplete) onComplete();
      
      // Toggle mode
      if (mode === 'focus') {
        setMode('break');
        setTimeLeft(5 * 60);
      } else {
        setMode('focus');
        setTimeLeft(focusDuration * 60);
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft, mode, onComplete]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? focusDuration * 60 : 5 * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (timeLeft / (mode === 'focus' ? focusDuration * 60 : 5 * 60)) * 100;

  return (
    <div className="glass rounded-3xl p-8 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Glow */}
      <div 
        className={cn(
          "absolute inset-0 opacity-10 blur-3xl transition-colors duration-1000",
          mode === 'focus' ? "bg-brand-orange" : "bg-blue-500"
        )}
      />

      <div className="relative z-10 flex flex-col items-center">
        <div className="flex items-center gap-2 mb-6">
          {mode === 'focus' ? (
            <Zap className="w-4 h-4 text-brand-orange" />
          ) : (
            <Coffee className="w-4 h-4 text-blue-400" />
          )}
          <span className="text-xs font-mono uppercase tracking-widest opacity-60">
            {mode === 'focus' ? 'Deep Work' : 'Short Break'}
          </span>
        </div>

        <div className="relative w-64 h-64 flex items-center justify-center">
          {/* Progress Ring */}
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="128"
              cy="128"
              r="120"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              className="text-white/5"
            />
            <motion.circle
              cx="128"
              cy="128"
              r="120"
              fill="none"
              stroke={mode === 'focus' ? "var(--color-brand-orange)" : "#3b82f6"}
              strokeWidth="4"
              strokeDasharray="754"
              initial={{ strokeDashoffset: 754 }}
              animate={{ strokeDashoffset: 754 - (754 * (100 - progress)) / 100 }}
              transition={{ duration: 1, ease: "linear" }}
              strokeLinecap="round"
            />
          </svg>

          <div className="text-6xl font-mono font-light tracking-tighter">
            {formatTime(timeLeft)}
          </div>
        </div>

        <div className="flex items-center gap-4 mt-8">
          <div className="flex items-center gap-1 glass rounded-xl p-1 mr-2">
            {[10, 25, 45].map((d) => (
              <button
                key={d}
                onClick={() => {
                  setFocusDuration(d);
                  setIsActive(false);
                }}
                className={cn(
                  "text-[10px] font-mono px-2 py-1 rounded-lg transition-all",
                  focusDuration === d ? "bg-brand-orange text-black" : "text-white/40 hover:text-white"
                )}
              >
                {d}m
              </button>
            ))}
          </div>

          <button
            onClick={resetTimer}
            className="p-4 rounded-full glass-hover glass text-white/60 hover:text-white"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          
          <button
            onClick={toggleTimer}
            className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300",
              isActive 
                ? "bg-white/10 text-white" 
                : "bg-brand-orange text-black hover:scale-105"
            )}
          >
            {isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
          </button>

          <div className="w-12" /> {/* Spacer */}
        </div>
      </div>
    </div>
  );
};

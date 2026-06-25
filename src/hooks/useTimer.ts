import { useState, useEffect, useCallback, useRef } from 'react';

export type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

export interface TimerConfig {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  longBreakInterval: number;
}

export interface TimerState {
  mode: TimerMode;
  timeLeft: number;
  isRunning: boolean;
  pomodoroCount: number;
}

const DEFAULT_CONFIG: TimerConfig = {
  focusDuration: 25 * 60,
  shortBreakDuration: 5 * 60,
  longBreakDuration: 15 * 60,
  longBreakInterval: 4,
};

export function useTimer(onComplete?: (mode: TimerMode) => void) {
  const [config, setConfig] = useState<TimerConfig>(DEFAULT_CONFIG);
  const [state, setState] = useState<TimerState>({
    mode: 'focus',
    timeLeft: DEFAULT_CONFIG.focusDuration,
    isRunning: false,
    pomodoroCount: 0,
  });

  const intervalRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const expectedEndRef = useRef<number>(0);

  const getDuration = useCallback((mode: TimerMode): number => {
    switch (mode) {
      case 'focus':
        return config.focusDuration;
      case 'shortBreak':
        return config.shortBreakDuration;
      case 'longBreak':
        return config.longBreakDuration;
    }
  }, [config]);

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setState(prev => ({ ...prev, isRunning: false }));
  }, []);

  const startTimer = useCallback(() => {
    if (state.isRunning) return;

    startTimeRef.current = Date.now();
    expectedEndRef.current = Date.now() + state.timeLeft * 1000;

    setState(prev => ({ ...prev, isRunning: true }));

    intervalRef.current = window.setInterval(() => {
      const now = Date.now();
      const remaining = Math.max(0, expectedEndRef.current - now);

      if (remaining <= 0) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }

        setState(prev => {
          const completedMode = prev.mode;

          if (prev.mode === 'focus') {
            const newPomodoroCount = prev.pomodoroCount + 1;
            const isLongBreak = newPomodoroCount % config.longBreakInterval === 0;
            const nextMode = isLongBreak ? 'longBreak' : 'shortBreak';
            const nextDuration = isLongBreak ? config.longBreakDuration : config.shortBreakDuration;

            onComplete?.('focus');

            return {
              ...prev,
              mode: nextMode,
              timeLeft: nextDuration,
              pomodoroCount: newPomodoroCount,
              isRunning: false,
            };
          } else {
            onComplete?.(prev.mode);

            return {
              ...prev,
              mode: 'focus',
              timeLeft: config.focusDuration,
              isRunning: false,
            };
          }
        });
      } else {
        setState(prev => ({ ...prev, timeLeft: Math.ceil(remaining / 1000) }));
      }
    }, 50);
  }, [state.isRunning, state.timeLeft, config, onComplete]);

  const toggleTimer = useCallback(() => {
    if (state.isRunning) {
      stopTimer();
    } else {
      startTimer();
    }
  }, [state.isRunning, startTimer, stopTimer]);

  const resetTimer = useCallback(() => {
    stopTimer();
    setState(prev => ({
      ...prev,
      timeLeft: getDuration(prev.mode),
    }));
  }, [stopTimer, getDuration]);

  const skipToNext = useCallback(() => {
    stopTimer();
    setState(prev => {
      if (prev.mode === 'focus') {
        const isLongBreak = (prev.pomodoroCount + 1) % config.longBreakInterval === 0;
        const nextMode = isLongBreak ? 'longBreak' : 'shortBreak';
        const nextDuration = isLongBreak ? config.longBreakDuration : config.shortBreakDuration;
        return {
          ...prev,
          mode: nextMode,
          timeLeft: nextDuration,
          pomodoroCount: prev.pomodoroCount + 1,
        };
      } else {
        return {
          ...prev,
          mode: 'focus',
          timeLeft: config.focusDuration,
        };
      }
    });
  }, [stopTimer, config]);

  const updateConfig = useCallback((newConfig: Partial<TimerConfig>) => {
    setConfig(prev => {
      const updated = { ...prev, ...newConfig };
      setState(state => ({
        ...state,
        timeLeft: getDuration(state.mode),
      }));
      return updated;
    });
  }, [getDuration]);

  const setMode = useCallback((mode: TimerMode) => {
    stopTimer();
    setState(prev => ({
      ...prev,
      mode,
      timeLeft: getDuration(mode),
    }));
  }, [stopTimer, getDuration]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    state,
    config,
    toggleTimer,
    resetTimer,
    skipToNext,
    updateConfig,
    setMode,
  };
}

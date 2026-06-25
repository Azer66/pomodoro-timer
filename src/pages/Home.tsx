import { useCallback } from 'react';
import { useTimer, TimerMode } from '@/hooks/useTimer';
import { audioManager } from '@/lib/audio';
import TimerRing from '@/components/TimerRing';
import Controls from '@/components/Controls';
import PomodoroCounter from '@/components/PomodoroCounter';
import SettingsPanel from '@/components/Settings';
import ModeSelector from '@/components/ModeSelector';

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export default function Home() {
  const handleComplete = useCallback((mode: 'focus' | 'shortBreak' | 'longBreak') => {
    if (mode === 'focus') {
      audioManager.playFocusComplete();
    } else {
      audioManager.playBreakComplete();
    }
  }, []);

  const { state, config, toggleTimer, resetTimer, skipToNext, updateConfig, setMode } = useTimer(handleComplete);

  const handleModeChange = useCallback((mode: TimerMode) => {
    setMode(mode);
  }, [setMode]);

  const totalTime = (() => {
    switch (state.mode) {
      case 'focus':
        return config.focusDuration;
      case 'shortBreak':
        return config.shortBreakDuration;
      case 'longBreak':
        return config.longBreakDuration;
    }
  })();

  const progress = state.timeLeft / totalTime;

  const isBreak = state.mode !== 'focus';

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-500 ${
        isBreak ? 'bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]' : 'bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f0f23]'
      }`}
    >
      <div className="flex flex-col items-center">
        <ModeSelector
          currentMode={state.mode}
          onModeChange={handleModeChange}
        />
        
        <TimerRing
          progress={progress}
          mode={state.mode}
          timeLeft={formatTime(state.timeLeft)}
        />

        <Controls
          isRunning={state.isRunning}
          onToggle={toggleTimer}
          onReset={resetTimer}
          onSkip={skipToNext}
        />

        <PomodoroCounter
          count={state.pomodoroCount}
          interval={config.longBreakInterval}
          currentMode={state.mode}
        />
      </div>

      <SettingsPanel config={config} onUpdate={updateConfig} />
    </div>
  );
}

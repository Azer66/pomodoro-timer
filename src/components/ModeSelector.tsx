import { TimerMode } from '@/hooks/useTimer';

interface ModeSelectorProps {
  currentMode: TimerMode;
  onModeChange: (mode: TimerMode) => void;
}

export default function ModeSelector({ currentMode, onModeChange }: ModeSelectorProps) {
  const modes: { mode: TimerMode; label: string }[] = [
    { mode: 'focus', label: '专注' },
    { mode: 'shortBreak', label: '短休息' },
    { mode: 'longBreak', label: '长休息' },
  ];

  return (
    <div className="flex gap-2 mb-6">
      {modes.map(({ mode, label }) => (
        <button
          key={mode}
          onClick={() => onModeChange(mode)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            currentMode === mode
              ? mode === 'focus'
                ? 'bg-[#FF6347] text-white shadow-lg shadow-[#FF6347]/30'
                : 'bg-[#98D8AA] text-[#0f2027] shadow-lg shadow-[#98D8AA]/30'
              : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

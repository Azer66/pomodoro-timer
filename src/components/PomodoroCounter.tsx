import { TimerMode } from '@/hooks/useTimer';

interface PomodoroCounterProps {
  count: number;
  interval: number;
  currentMode: TimerMode;
}

export default function PomodoroCounter({ count, interval, currentMode }: PomodoroCounterProps) {
  const dots = Array.from({ length: interval }, (_, i) => i < (count % interval));

  return (
    <div className="flex flex-col items-center gap-3 mt-10">
      <div className="flex items-center gap-2">
        {dots.map((filled, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              filled
                ? 'bg-[#FF6347] shadow-lg shadow-[#FF6347]/50'
                : currentMode === 'focus' && i === (count % interval)
                ? 'bg-[#FF6347]/50 animate-pulse'
                : 'bg-white/20'
            }`}
          />
        ))}
      </div>
      <span className="text-white/40 text-xs">
        今日完成 <span className="text-[#FF6347] font-semibold">{count}</span> 个番茄
      </span>
    </div>
  );
}

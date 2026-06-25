import { TimerMode } from '@/hooks/useTimer';

interface TimerRingProps {
  progress: number;
  mode: TimerMode;
  timeLeft: string;
}

export default function TimerRing({ progress, mode, timeLeft }: TimerRingProps) {
  const size = 280;
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress * circumference);

  const isBreak = mode !== 'focus';
  const strokeColor = isBreak ? '#98D8AA' : '#FF6347';
  const gradientId = isBreak ? 'breakGradient' : 'focusGradient';

  return (
    <div className="relative">
      <svg width={size} height={size} className="transform -rotate-90">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="1" />
            <stop offset="100%" stopColor={isBreak ? '#5DBF7D' : '#FF8066'} stopOpacity="1" />
          </linearGradient>
        </defs>

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth={strokeWidth}
        />

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-100"
          style={{
            filter: `drop-shadow(0 0 10px ${strokeColor}50)`,
          }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-6xl font-bold text-white tracking-tight">
          {timeLeft}
        </span>
        <span className="mt-2 text-sm uppercase tracking-widest text-white/60">
          {mode === 'focus' ? '专注' : mode === 'shortBreak' ? '短休息' : '长休息'}
        </span>
      </div>
    </div>
  );
}

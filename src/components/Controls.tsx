import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';

interface ControlsProps {
  isRunning: boolean;
  onToggle: () => void;
  onReset: () => void;
  onSkip: () => void;
}

export default function Controls({ isRunning, onToggle, onReset, onSkip }: ControlsProps) {
  return (
    <div className="flex items-center gap-4 mt-8">
      <button
        onClick={onReset}
        className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-105"
        title="重置"
      >
        <RotateCcw size={20} />
      </button>

      <button
        onClick={onToggle}
        className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FF6347] to-[#FF8066] hover:from-[#FF8066] hover:to-[#FF6347] text-white flex items-center justify-center transition-all duration-300 hover:scale-105 shadow-lg shadow-[#FF6347]/30"
        title={isRunning ? '暂停' : '开始'}
      >
        {isRunning ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
      </button>

      <button
        onClick={onSkip}
        className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-105"
        title="跳过"
      >
        <SkipForward size={20} />
      </button>
    </div>
  );
}

import { useState } from 'react';
import { Settings, X } from 'lucide-react';
import { TimerConfig } from '@/hooks/useTimer';

interface SettingsProps {
  config: TimerConfig;
  onUpdate: (config: Partial<TimerConfig>) => void;
}

export default function SettingsPanel({ config, onUpdate }: SettingsProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white/60 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-105"
        title="设置"
      >
        <Settings size={20} />
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-[#1a1a2e] rounded-2xl p-6 w-80 shadow-2xl border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-white">设置</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white/60 hover:text-white flex items-center justify-center transition-all"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-white/60 text-sm mb-2">专注时长</label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="1"
                    max="60"
                    value={config.focusDuration / 60}
                    onChange={(e) => onUpdate({ focusDuration: Number(e.target.value) * 60 })}
                    className="flex-1 accent-[#FF6347]"
                  />
                  <span className="text-white font-mono w-12 text-right">{config.focusDuration / 60}分钟</span>
                </div>
              </div>

              <div>
                <label className="block text-white/60 text-sm mb-2">短休息时长</label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="1"
                    max="30"
                    value={config.shortBreakDuration / 60}
                    onChange={(e) => onUpdate({ shortBreakDuration: Number(e.target.value) * 60 })}
                    className="flex-1 accent-[#98D8AA]"
                  />
                  <span className="text-white font-mono w-12 text-right">{config.shortBreakDuration / 60}分钟</span>
                </div>
              </div>

              <div>
                <label className="block text-white/60 text-sm mb-2">长休息时长</label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="5"
                    max="60"
                    value={config.longBreakDuration / 60}
                    onChange={(e) => onUpdate({ longBreakDuration: Number(e.target.value) * 60 })}
                    className="flex-1 accent-[#98D8AA]"
                  />
                  <span className="text-white font-mono w-12 text-right">{config.longBreakDuration / 60}分钟</span>
                </div>
              </div>

              <div>
                <label className="block text-white/60 text-sm mb-2">长休息间隔</label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="2"
                    max="8"
                    value={config.longBreakInterval}
                    onChange={(e) => onUpdate({ longBreakInterval: Number(e.target.value) })}
                    className="flex-1 accent-[#FF6347]"
                  />
                  <span className="text-white font-mono w-12 text-right">{config.longBreakInterval}个</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

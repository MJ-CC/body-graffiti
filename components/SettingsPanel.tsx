
import React from 'react';
import { Settings, Play, Pause, RefreshCw, Moon, Sun, Info } from 'lucide-react';

interface SettingsPanelProps {
  isActive: boolean;
  interval: number;
  isDark: boolean;
  onToggleTimer: () => void;
  onIntervalChange: (val: number) => void;
  onToggleTheme: () => void;
  onRefresh: () => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  isActive,
  interval,
  isDark,
  onToggleTimer,
  onIntervalChange,
  onToggleTheme,
  onRefresh
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div 
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4"
      onClick={(e) => e.stopPropagation()} // 阻止面板點擊觸發換字
    >
      {/* Quick Controls */}
      <div className={`flex items-center gap-2 p-2 rounded-full backdrop-blur-md border transition-colors shadow-lg
        ${isDark ? 'bg-stone-800/50 border-stone-700' : 'bg-white/50 border-stone-200'}
      `}>
        <button 
          onClick={(e) => { e.stopPropagation(); onToggleTimer(); }}
          className={`p-3 rounded-full transition-all hover:scale-110
            ${isActive ? 'bg-indigo-500 text-white' : (isDark ? 'bg-stone-700 text-stone-300' : 'bg-stone-100 text-stone-600')}
          `}
          title={isActive ? "Pause Auto-Practice" : "Start Auto-Practice"}
        >
          {isActive ? <Pause size={20} /> : <Play size={20} />}
        </button>

        <button 
          onClick={(e) => { e.stopPropagation(); onRefresh(); }}
          className={`p-3 rounded-full transition-all hover:scale-110
             ${isDark ? 'text-stone-300 hover:bg-stone-700' : 'text-stone-600 hover:bg-stone-100'}
          `}
          title="Random Next"
        >
          <RefreshCw size={20} />
        </button>

        <button 
          onClick={(e) => { e.stopPropagation(); setIsOpen(!isOpen); }}
          className={`p-3 rounded-full transition-all hover:scale-110
            ${isOpen ? 'bg-indigo-500 text-white' : (isDark ? 'text-stone-300 hover:bg-stone-700' : 'text-stone-600 hover:bg-stone-100')}
          `}
          title="Settings"
        >
          <Settings size={20} />
        </button>
      </div>

      {/* Expanded Settings Modal */}
      {isOpen && (
        <div 
          className={`absolute bottom-20 left-1/2 -translate-x-1/2 w-72 p-6 rounded-2xl backdrop-blur-xl border shadow-2xl transition-all animate-in fade-in slide-in-from-bottom-4
            ${isDark ? 'bg-stone-900/90 border-stone-700 text-stone-200' : 'bg-white/90 border-stone-200 text-stone-800'}
          `}
          onClick={(e) => e.stopPropagation()}
        >
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2 font-sans">
            <Info size={18} /> Practice Settings
          </h3>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider opacity-60 flex justify-between font-sans">
                Interval <span>{interval}s</span>
              </label>
              <input 
                type="range" 
                min="3" 
                max="60" 
                value={interval} 
                onChange={(e) => onIntervalChange(parseInt(e.target.value))}
                className="w-full h-1 bg-stone-300 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-[10px] opacity-40 font-mono">
                <span>FAST</span>
                <span>CALM</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-sans">Night Mode</span>
              <button 
                onClick={onToggleTheme}
                className={`p-2 rounded-lg transition-colors
                  ${isDark ? 'bg-stone-700 text-indigo-400' : 'bg-stone-100 text-indigo-600'}
                `}
              >
                {isDark ? <Moon size={18} /> : <Sun size={18} />}
              </button>
            </div>

            <div className="pt-4 border-t border-stone-500/10 text-[10px] opacity-40 leading-relaxed font-sans">
              * Click anywhere to cycle characters.<br/>
              * Every character appears once per cycle.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPanel;

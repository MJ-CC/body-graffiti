
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { CHARACTERS } from './constants';
import CharacterDisplay from './components/CharacterDisplay';
import SettingsPanel from './components/SettingsPanel';

const App: React.FC = () => {
  // 建立一個洗牌後的索引數組
  const generateShuffledIndices = () => {
    const indices = Array.from({ length: CHARACTERS.length }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices;
  };

  const [queue, setQueue] = useState<number[]>(generateShuffledIndices());
  const [queueIndex, setQueueIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [intervalTime, setIntervalTime] = useState(10);
  const [isDark, setIsDark] = useState(false);
  const timerRef = useRef<number | null>(null);

  // 切換到下一個字的邏輯
  const nextChar = useCallback(() => {
    setQueueIndex((prevIdx) => {
      const nextIdx = prevIdx + 1;
      // 如果這輪字用完了，重新洗牌
      if (nextIdx >= CHARACTERS.length) {
        setQueue(generateShuffledIndices());
        return 0;
      }
      return nextIdx;
    });
  }, []);

  // 處理計時器：當 isActive 或 intervalTime 改變，或者手動切換觸發時重置
  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (isActive) {
      timerRef.current = window.setInterval(nextChar, intervalTime * 1000);
    }
  }, [isActive, intervalTime, nextChar]);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  const handleGlobalClick = () => {
    nextChar();
    // 手動點擊後，如果是自動模式，則重置計時器，讓使用者有完整的時間看新字
    if (isActive) {
      startTimer();
    }
  };

  const currentChar = CHARACTERS[queue[queueIndex]];

  return (
    <div 
      className={`relative w-full h-screen overflow-hidden transition-colors duration-1000 cursor-pointer
        ${isDark ? 'bg-[#121215]' : 'bg-[#e5e1d8]'}
      `}
      onClick={handleGlobalClick}
    >
      {/* 背景紋理調整：提升混合效果 */}
      <div className={`absolute inset-0 pointer-events-none transition-all duration-1000
        ${isDark 
          ? 'opacity-[0.15] mix-blend-screen bg-[url("https://www.transparenttextures.com/patterns/stardust.png")]' 
          : 'opacity-[0.08] mix-blend-multiply bg-[url("https://www.transparenttextures.com/patterns/asfalt-dark.png")]'
        }
      `}></div>

      {/* 街頭裝飾元素 */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className={`absolute top-[-5%] left-[-5%] w-[40vw] h-[40vw] border-[1px] opacity-[0.03] rounded-full animate-slow-rotate
          ${isDark ? 'border-white' : 'border-black'}
        `}></div>

        {/* 柔和光暈 */}
        <div className={`absolute top-[-10%] right-[-10%] w-[60vw] h-[60vh] rounded-full blur-[120px] pointer-events-none transition-colors duration-1000
          ${isDark ? 'bg-indigo-900/15' : 'bg-indigo-200/20'}
        `}></div>
        <div className={`absolute bottom-[-10%] left-[-5%] w-[50vw] h-[40vh] rounded-full blur-[100px] pointer-events-none transition-colors duration-1000
          ${isDark ? 'bg-rose-900/5' : 'bg-rose-100/30'}
        `}></div>

        {/* 幾何漂浮物 */}
        <div className={`absolute top-[20%] right-[15%] w-32 h-1.5 opacity-[0.07] rotate-12 transition-colors duration-1000 animate-float
          ${isDark ? 'bg-white' : 'bg-black'}
        `}></div>
        
        <div className={`absolute bottom-[30%] left-[12%] opacity-[0.04] text-4xl font-bold transition-colors duration-1000 animate-slow-rotate
          ${isDark ? 'text-white' : 'text-black'}
        `}>
          ✕
        </div>

        {/* 噴漆粒子 */}
        {[...Array(8)].map((_, i) => (
          <div 
            key={i}
            className={`absolute rounded-full opacity-[0.06] transition-colors duration-1000 animate-drift
              ${isDark ? 'bg-indigo-300' : 'bg-stone-500'}
            `}
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 25}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${Math.random() * 10 + 20}s`
            }}
          />
        ))}

        <div className={`absolute right-16 top-0 h-full w-[1px] opacity-[0.04] transition-colors duration-1000
          ${isDark ? 'bg-white' : 'bg-black'}
        `}></div>
      </div>
      
      {/* 掃描線特效 */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-transparent h-[1px] w-full top-1/2 opacity-20 pointer-events-none"></div>

      {/* 主內容區域 */}
      <main className="relative z-10 w-full h-full flex items-center justify-center p-8">
        <CharacterDisplay 
          charData={currentChar} 
          isDark={isDark} 
        />
      </main>

      {/* 控制面板 */}
      <SettingsPanel 
        isActive={isActive}
        interval={intervalTime}
        isDark={isDark}
        onToggleTimer={() => setIsActive(!isActive)}
        onIntervalChange={setIntervalTime}
        onToggleTheme={() => setIsDark(!isDark)}
        onRefresh={handleGlobalClick}
      />

      {/* 標題與標籤 */}
      <div className={`fixed top-12 left-12 select-none pointer-events-none transition-colors duration-1000
        ${isDark ? 'text-white' : 'text-stone-900'}
      `}>
        <div className="font-tag text-5xl md:text-6xl tracking-tight leading-none opacity-80 -rotate-2 mb-2 drop-shadow-md">
          Body Graffiti
        </div>
        <div className="font-mono text-[10px] opacity-40 tracking-[0.5em] uppercase flex items-center gap-3">
          <span>STREET_FLOW</span>
          <div className="h-[1px] w-6 bg-current opacity-30"></div>
          <span>SESSION_01</span>
        </div>
      </div>

      {/* 狀態列 */}
      <div className={`fixed bottom-12 right-12 flex flex-col items-end gap-2 font-mono text-[10px] opacity-40 select-none
        ${isDark ? 'text-white' : 'text-stone-900'}
      `}>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></div>
          <span>IDX_{String(queueIndex + 1).padStart(2, '0')}/20</span>
        </div>
        <div className="bg-current w-16 h-[1px] opacity-20"></div>
        <div className="italic tracking-tighter uppercase">Shuffle Mode // active</div>
      </div>
    </div>
  );
};

export default App;

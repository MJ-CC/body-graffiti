
import React, { useEffect, useState } from 'react';
import { CalligraphyChar } from '../types';

interface CharacterDisplayProps {
  charData: CalligraphyChar;
  isDark: boolean;
}

const CharacterDisplay: React.FC<CharacterDisplayProps> = ({ charData, isDark }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const timeout = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timeout);
  }, [charData]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full select-none pointer-events-none">
      <div 
        className={`transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] transform 
          ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95 translate-y-12'}
        `}
      >
        <div className={`text-[40vh] md:text-[55vh] leading-none font-round font-extrabold text-center transition-all duration-1000
          ${isDark ? 'text-stone-100' : 'text-stone-900'}
          ${visible ? 'animate-vibe' : 'opacity-0'}
        `}>
          {charData.char}
        </div>
        
        <div className="mt-[-4vh] text-center relative z-20">
          <p className={`text-2xl md:text-3xl font-bold tracking-[0.2em] uppercase mb-4 font-sans transition-colors duration-1000
            ${isDark ? 'text-indigo-400' : 'text-indigo-600'}
          `}>
            {charData.pinyin} <span className="text-xl opacity-20 mx-2 font-light">|</span> {charData.meaning}
          </p>
          
          <div className="flex flex-col items-center">
            <div className={`h-[1px] w-12 mb-6 transition-colors duration-1000 ${isDark ? 'bg-white/20' : 'bg-black/10'}`}></div>
            <p className={`max-w-xs md:max-w-lg mx-auto px-8 text-sm md:text-base font-round font-medium leading-relaxed tracking-wider transition-all duration-1000 delay-500
              ${visible ? 'opacity-50 translate-y-0' : 'opacity-0 translate-y-4'}
              ${isDark ? 'text-stone-300' : 'text-stone-800'}
            `}>
              {charData.instruction}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterDisplay;

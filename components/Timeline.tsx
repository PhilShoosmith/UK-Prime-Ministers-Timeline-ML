
import React, { useState, useRef } from 'react';
import { EraSelection, LastYearGuess } from '../types';
import { TIMELINE_START_YEAR, TIMELINE_END_YEAR, YEAR_TOLERANCE, POLITICAL_ERAS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import { getLocalizedEraName } from '../services/careerLocalizationService';

interface TimelineProps {
  onGuess: (year: number) => void;
  disabled: boolean;
  lastGuess: LastYearGuess | null;
  startYear?: number;
  endYear?: number;
  yearTolerance?: number;
  tickInterval?: number;
  selectedEra?: EraSelection;
}

const Timeline: React.FC<TimelineProps> = ({
  onGuess,
  disabled,
  lastGuess,
  startYear = TIMELINE_START_YEAR,
  endYear = TIMELINE_END_YEAR,
  yearTolerance = YEAR_TOLERANCE,
  tickInterval = 100,
  selectedEra = 'all',
}) => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [hoverYear, setHoverYear] = useState<number | null>(null);
  const { t, language } = useLanguage();

  const totalYears = Math.max(1, endYear - startYear);

  const calculateYearFromX = (x: number) => {
    if (!timelineRef.current) return 0;
    const rect = timelineRef.current.getBoundingClientRect();
    const percentage = Math.max(0, Math.min(1, (x - rect.left) / rect.width));
    return Math.round(startYear + percentage * totalYears);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    setHoverYear(calculateYearFromX(e.clientX));
  };

  const handleMouseLeave = () => {
    setHoverYear(null);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    const year = calculateYearFromX(e.clientX);
    onGuess(year);
  };
  
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (disabled) return;
    setHoverYear(calculateYearFromX(e.touches[0].clientX));
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (disabled) return;
    setHoverYear(calculateYearFromX(e.touches[0].clientX));
  };

  const handleTouchEnd = () => {
    if (disabled || hoverYear === null) return;
    onGuess(hoverYear);
    setHoverYear(null);
  };

  const yearToPercentage = (year: number) => {
    const boundedYear = Math.max(startYear, Math.min(endYear, year));
    return ((boundedYear - startYear) / totalYears) * 100;
  };

  const visibleEras = selectedEra === 'all'
    ? POLITICAL_ERAS
    : POLITICAL_ERAS.filter(era => era.name === selectedEra);

  const tickMarkers: number[] = [];
  const firstTick = Math.ceil(startYear / tickInterval) * tickInterval;
  for (let year = firstTick; year <= endYear; year += tickInterval) {
    tickMarkers.push(year);
  }

  const getTooltipTranslateClass = (year: number) => {
    const pct = yearToPercentage(year);
    if (pct < 12) return 'left-0 translate-x-0';
    if (pct > 88) return 'right-0 translate-x-0';
    return 'left-1/2 -translate-x-1/2';
  };

  const toleranceLeftPct = lastGuess ? yearToPercentage(lastGuess.correctYear - yearTolerance) : 0;
  const toleranceRightPct = lastGuess ? yearToPercentage(lastGuess.correctYear + yearTolerance) : 0;

  return (
    <div className="w-full py-0.5 sm:py-1 px-1 sm:px-2 relative">
      <div className="relative mb-1 sm:mb-2 w-full h-5 sm:h-7 flex items-center rounded overflow-hidden border border-slate-700/80">
        {visibleEras.map(era => {
          const leftPct = selectedEra === 'all' ? yearToPercentage(era.start) : 0;
          const widthPct = selectedEra === 'all' ? yearToPercentage(era.end) - yearToPercentage(era.start) : 100;
          return (
            <div 
                key={era.name}
                className={`h-full flex items-center justify-center px-1 overflow-hidden ${era.color}`}
                style={{
                    position: 'absolute',
                    left: `${leftPct}%`,
                    width: `${widthPct}%`,
                }}
            >
                <span className={`text-[8px] sm:text-[10px] md:text-xs font-semibold opacity-90 select-none truncate ${era.textColor}`}>
                  {getLocalizedEraName(era.name, language)}
                  {selectedEra !== 'all' && ` (${era.start}–${era.end === 2030 ? t('pmCard.present') : era.end})`}
                </span>
            </div>
          );
        })}
      </div>

      <div
        ref={timelineRef}
        className="w-full h-2.5 sm:h-3 bg-slate-700 rounded-full cursor-pointer relative touch-none"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="absolute inset-0 rounded-full overflow-hidden">
            {visibleEras.map(era => {
              const leftPct = selectedEra === 'all' ? yearToPercentage(era.start) : 0;
              const widthPct = selectedEra === 'all' ? yearToPercentage(era.end) - yearToPercentage(era.start) : 100;
              return (
                <div
                    key={era.name}
                    aria-hidden="true"
                    className={`absolute top-0 bottom-0 h-full ${era.timelineColor}`}
                    style={{
                        left: `${leftPct}%`,
                        width: `${widthPct}%`,
                    }}
                />
              );
            })}
        </div>
        
        {hoverYear && !disabled && (
          <div className="absolute top-1/2 -translate-y-1/2 pointer-events-none z-20" style={{ left: `${yearToPercentage(hoverYear)}%` }}>
            <div className="h-5 sm:h-6 w-1 bg-yellow-400 transform -translate-y-1/2 top-1/2 absolute"></div>
            <div className={`absolute -top-6 sm:-top-7 ${getTooltipTranslateClass(hoverYear)} bg-slate-800 px-1.5 py-0.5 rounded text-[10px] sm:text-xs text-yellow-300 whitespace-nowrap shadow font-mono tabular-nums`}>{hoverYear}</div>
          </div>
        )}

        {lastGuess && (
          <>
             <div
                className="absolute top-1/2 -translate-y-1/2 h-3.5 sm:h-4 bg-green-500/30 rounded-full animate-pop-in-marker border border-green-500/50"
                style={{
                    left: `${toleranceLeftPct}%`,
                    width: `${Math.max(1.5, toleranceRightPct - toleranceLeftPct)}%`
                }}
             />

            <div 
              className="absolute top-1/2 -translate-y-1/2 animate-pop-in-marker animation-delay-200" 
              style={{ left: `${yearToPercentage(lastGuess.correctYear)}%` }}
            >
              <div className="h-5 sm:h-7 w-1 bg-green-400 transform -translate-y-1/2 top-1/2 absolute animate-pulse"></div>
              <div className={`absolute -top-6 sm:-top-7 ${getTooltipTranslateClass(lastGuess.correctYear)} bg-green-900/90 border border-green-500 px-1.5 py-0.5 rounded text-[9px] sm:text-[11px] text-green-200 whitespace-nowrap shadow z-20 font-mono tabular-nums`}>
                {t('timeline.correctYear')}: {lastGuess.correctYear}
              </div>
            </div>

            {!lastGuess.isCorrect && !lastGuess.timedOut && (
              <div 
                className="absolute top-1/2 -translate-y-1/2 animate-pop-in-marker animation-delay-400" 
                style={{ left: `${yearToPercentage(lastGuess.guessedYear)}%` }}
              >
                 <div className="h-5 sm:h-7 w-1 bg-red-500 transform -translate-y-1/2 top-1/2 absolute"></div>
                 <div className={`absolute -bottom-6 sm:-bottom-7 ${getTooltipTranslateClass(lastGuess.guessedYear)} bg-red-900/90 border border-red-500 px-1.5 py-0.5 rounded text-[9px] sm:text-[11px] text-red-200 whitespace-nowrap shadow z-20 font-mono tabular-nums`}>
                   {t('timeline.yourGuess')}: {lastGuess.guessedYear}
                 </div>
              </div>
            )}
          </>
        )}
      </div>

      <div className="mt-1 sm:mt-1.5 w-full h-3 sm:h-4 relative">
        {tickMarkers.map(year => {
          const pct = yearToPercentage(year);
          const transform = pct <= 3 ? 'translateX(0)' : pct >= 97 ? 'translateX(-100%)' : 'translateX(-50%)';
          return (
            <div
              key={year}
              className="absolute top-0"
              style={{ left: `${pct}%`, transform }}
            >
              <div className="w-px h-1 bg-slate-600 mx-auto"></div>
              <span className="text-[8px] sm:text-[10px] text-slate-400 select-none font-mono tabular-nums">{year}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;

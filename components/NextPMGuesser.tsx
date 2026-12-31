import React, { useState, useMemo, useRef, useEffect } from 'react';
import { X } from 'lucide-react';
import { PrimeMinister } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { getLocalizedPMName } from '../services/careerLocalizationService';

interface NextPMGuesserProps {
  pms: PrimeMinister[];
  onSubmit: (pmId: number) => void;
  disabled: boolean;
  feedback: { id?: number | string; isCorrect: boolean } | null;
}

const NextPMGuesser: React.FC<NextPMGuesserProps> = ({ pms, onSubmit, disabled, feedback }) => {
  const [selectedId, setSelectedId] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const { t, language } = useLanguage();

  const sortedPMs = useMemo(() => 
    [...pms]
      .map(pm => ({ pm, displayName: getLocalizedPMName(pm.name, language) }))
      .sort((a, b) => a.displayName.localeCompare(b.displayName, language)),
    [pms, language]
  );

  const filteredPMs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return sortedPMs;
    return sortedPMs.filter(
      ({ pm, displayName }) =>
        displayName.toLowerCase().includes(query) ||
        pm.name.toLowerCase().includes(query)
    );
  }, [sortedPMs, searchTerm]);

  const safeActiveIndex = filteredPMs.length > 0
    ? Math.max(0, Math.min(activeIndex, filteredPMs.length - 1))
    : -1;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled || !selectedId || feedback) return;
    onSubmit(parseInt(selectedId, 10));
  };

  const handleSelectPM = (pm: PrimeMinister, displayName: string) => {
    setSelectedId(pm.id.toString());
    setSearchTerm(displayName);
    setIsOpen(false);
  };

  const handleClear = () => {
    setSearchTerm('');
    setSelectedId('');
    setActiveIndex(0);
    setIsOpen(true);
    inputRef.current?.focus();
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled || feedback) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setActiveIndex(0);
      } else if (filteredPMs.length > 0) {
        setActiveIndex(prev => (prev + 1) % filteredPMs.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setActiveIndex(Math.max(0, filteredPMs.length - 1));
      } else if (filteredPMs.length > 0) {
        setActiveIndex(prev => (prev - 1 + filteredPMs.length) % filteredPMs.length);
      }
    } else if (e.key === 'Enter' && isOpen && !selectedId && safeActiveIndex >= 0) {
      e.preventDefault();
      const target = filteredPMs[safeActiveIndex];
      if (target) {
        handleSelectPM(target.pm, target.displayName);
      }
    } else if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      setIsOpen(false);
    }
  };

  const feedbackClass = feedback
    ? feedback.isCorrect 
      ? 'bg-green-600 hover:bg-green-700 focus:ring-green-500/50' 
      : 'bg-red-600 hover:bg-red-700 focus:ring-red-500/50'
    : 'bg-purple-600 hover:bg-purple-700 focus:ring-purple-500/50';

  return (
    <div className="w-full flex flex-col items-center gap-2 sm:gap-2.5">
      <p className="text-xs sm:text-sm font-semibold text-slate-200 tracking-wide text-center">
        {t('next.title')}
      </p>
      <form onSubmit={handleSubmit} className="flex flex-row items-center gap-2 sm:gap-3 w-full relative">
        <div className="w-full relative flex-grow" ref={dropdownRef}>
          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={isOpen && !disabled && !feedback}
              aria-controls="next-pm-listbox"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setIsOpen(true);
                setActiveIndex(0);
                setSelectedId('');
              }}
              onFocus={() => setIsOpen(true)}
              onKeyDown={handleInputKeyDown}
              placeholder={t('next.inputPlaceholder')}
              disabled={disabled || !!feedback}
              className="bg-slate-700/60 border border-slate-600 rounded-lg pl-3 pr-8 py-2 sm:py-2.5 text-white text-sm sm:text-base w-full focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all disabled:opacity-50"
              aria-label={t('next.inputPlaceholder')}
            />
            {searchTerm && !disabled && !feedback && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-0.5 rounded transition-colors"
                aria-label={t('search.clear')}
              >
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            )}
          </div>
          
          {isOpen && !disabled && !feedback && (
            <div className="absolute z-50 w-full mt-1.5 bg-slate-800 border border-slate-600 rounded-lg shadow-2xl max-h-52 sm:max-h-60 overflow-y-auto overflow-x-hidden">
              {filteredPMs.length > 0 ? (
                <ul id="next-pm-listbox" role="listbox" className="py-1">
                  {filteredPMs.map(({ pm, displayName }, idx) => (
                    <li 
                      key={pm.id}
                      role="option"
                      aria-selected={idx === safeActiveIndex}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelectPM(pm, displayName)}
                      className={`px-3 py-1.5 sm:py-2 cursor-pointer text-white truncate text-xs sm:text-sm transition-colors ${
                        idx === safeActiveIndex ? 'bg-purple-600/60' : 'hover:bg-slate-700'
                      }`}
                    >
                      {displayName}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-3 py-2 text-slate-400 text-xs sm:text-sm">
                  {t('review.noPMs')}
                </div>
              )}
            </div>
          )}
        </div>
        
        <button
          type="submit"
          disabled={disabled || !selectedId || !!feedback}
          className={`w-auto px-4 sm:px-5 py-2 sm:py-2.5 text-white font-bold rounded-lg transition-all shadow disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 whitespace-nowrap text-xs sm:text-sm ${feedbackClass}`}
        >
          {t('timeline.submit')}
        </button>
      </form>
    </div>
  );
};

export default NextPMGuesser;
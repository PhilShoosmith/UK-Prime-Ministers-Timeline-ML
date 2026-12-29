import React from 'react';
import { PrimeMinister } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { getLocalizedPMName } from '../services/careerLocalizationService';
import { Crown, BookOpen } from 'lucide-react';

interface ReviewCardProps {
  primeMinister: PrimeMinister;
  onLearnMore: (pm: PrimeMinister) => void;
  onShowCareerTree?: (pm: PrimeMinister) => void;
}

const getPartyStyles = (party: string): { hoverBorder: string } => {
  const lowerCaseParty = party.toLowerCase();
  if (lowerCaseParty.includes('conservative')) return { hoverBorder: 'hover:border-blue-500' };
  if (lowerCaseParty.includes('labour')) return { hoverBorder: 'hover:border-red-500' };
  if (lowerCaseParty.includes('liberal') || lowerCaseParty.includes('whig')) return { hoverBorder: 'hover:border-amber-500' };
  if (lowerCaseParty.includes('tory') || lowerCaseParty.includes('peelite')) return { hoverBorder: 'hover:border-sky-500' };
  return { hoverBorder: 'hover:border-slate-600' };
};

const ReviewCard: React.FC<ReviewCardProps> = ({ primeMinister, onLearnMore, onShowCareerTree }) => {
  const { name, party, termStart, termEnd, context, contextFr, contextJa, contextEs, contextZh, contextAr, contextHi, imageUrl } = primeMinister;
  const styles = getPartyStyles(party);
  const { t, language } = useLanguage();
  const localizedName = getLocalizedPMName(name, language);
  const termEndDisplay = termEnd ?? t('reviewCard.present');
  const displayContext = language === 'hi' && contextHi ? contextHi : (language === 'ar' && contextAr ? contextAr : (language === 'zh' && contextZh ? contextZh : (language === 'es' && contextEs ? contextEs : (language === 'ja' && contextJa ? contextJa : (language === 'fr' && contextFr ? contextFr : context)))));

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onLearnMore(primeMinister);
    }
  };

  return (
    <div 
      onClick={() => onLearnMore(primeMinister)}
      onKeyDown={handleCardKeyDown}
      tabIndex={0}
      className={`w-64 sm:w-72 h-[490px] sm:h-[530px] flex-shrink-0 bg-slate-900/90 backdrop-blur-md rounded-2xl shadow-xl border border-slate-700/70 ${styles.hoverBorder} hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-all duration-300 p-2.5 sm:p-3 flex flex-col cursor-pointer group`}
      role="button"
      aria-label={`${t('rag.title')}: ${localizedName}`}
    >
      {/* Picture - exactly two-thirds (66%) of the card height */}
      <div className="w-full h-[64%] sm:h-[66%] rounded-xl overflow-hidden bg-slate-800 shadow-md flex-shrink-0 relative">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={localizedName}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs px-2 text-center">
            {t('reviewCard.noPortrait')}
          </div>
        )}
      </div>

      {/* Remaining one-third: Name, Dates, Full Factual Text, and Action Buttons with zero overlay and zero scroll */}
      <div className="flex flex-col flex-grow min-h-0 justify-between pt-1.5 sm:pt-2">
        <div className="flex-shrink-0">
          <h3 className="text-sm sm:text-base font-bold text-white text-center leading-tight truncate px-1">
            {localizedName}
          </h3>
          <p className="text-[11px] sm:text-xs font-medium text-amber-400 text-center font-mono mt-0.5">
            {termStart} - {termEndDisplay}
          </p>
        </div>
        
        {/* Historical Context - full text displayed cleanly with NO scroll and NO overlay */}
        <div 
          onClick={(e) => e.stopPropagation()} 
          className="flex-grow flex items-center my-0.5 text-left cursor-text overflow-hidden"
        >
          <p className="text-[10.5px] sm:text-[11.5px] text-slate-300 leading-tight sm:leading-snug px-0.5">
            {displayContext}
          </p>
        </div>

        {/* Action Buttons matching Lord North reference */}
        <div className="pt-1.5 sm:pt-2 border-t border-slate-800 flex-shrink-0 flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onLearnMore(primeMinister);
            }}
            className="flex-1 py-1 sm:py-1.5 px-2 bg-blue-600/20 hover:bg-blue-600/35 text-blue-300 border border-blue-500/40 hover:border-blue-400 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm"
            title={`${t('rag.title')}: ${localizedName}`}
          >
            <BookOpen className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
            <span className="truncate">{t('rag.title')}</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onShowCareerTree?.(primeMinister);
            }}
            className="flex-1 py-1 sm:py-1.5 px-2 bg-amber-600/20 hover:bg-amber-600/35 text-amber-300 border border-amber-500/40 hover:border-amber-400 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm"
            title={`${t('career.careerBtn')}: ${localizedName}`}
          >
            <Crown className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
            <span className="truncate">{t('career.careerBtn')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;

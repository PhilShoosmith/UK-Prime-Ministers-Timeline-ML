import React, { useRef } from 'react';
import { PrimeMinister } from '../types';
import CoatOfArms from './CoatOfArms';
import { useLanguage } from '../contexts/LanguageContext';
import { getLocalizedPMName } from '../services/careerLocalizationService';
import { Crown, BookOpen } from 'lucide-react';

interface PrimeMinisterCardProps {
  primeMinister: PrimeMinister;
  showTerm: boolean;
  isAdmin?: boolean;
  onPortraitUpload?: (pmId: number, newImageUrl: string) => void;
  stagedPortraitUrl?: string;
  onShowCareerTree?: (pm: PrimeMinister) => void;
  onLearnMore?: (pm: PrimeMinister) => void;
  compact?: boolean;
  featured?: boolean;
  showButtons?: boolean;
}

const getPartyStyles = (party: string): { badge: string; cardHover: string; } => {
  const lowerCaseParty = party.toLowerCase();
  if (lowerCaseParty.includes('conservative')) {
    return { badge: 'bg-blue-500/10 text-blue-300', cardHover: 'hover:border-blue-500/50' };
  }
  if (lowerCaseParty.includes('labour')) {
    return { badge: 'bg-red-500/10 text-red-300', cardHover: 'hover:border-red-500/50' };
  }
  if (lowerCaseParty.includes('liberal') || lowerCaseParty.includes('whig')) {
    return { badge: 'bg-amber-500/10 text-amber-300', cardHover: 'hover:border-amber-500/50' };
  }
  if (lowerCaseParty.includes('tory') || lowerCaseParty.includes('peelite')) {
     return { badge: 'bg-sky-500/10 text-sky-300', cardHover: 'hover:border-sky-500/50' };
  }
  return { badge: 'bg-slate-700 text-slate-300', cardHover: 'hover:border-slate-600' };
};

const PrimeMinisterCard: React.FC<PrimeMinisterCardProps> = ({ 
  primeMinister, 
  showTerm, 
  isAdmin, 
  onPortraitUpload, 
  stagedPortraitUrl, 
  onShowCareerTree, 
  onLearnMore, 
  compact,
  featured,
  showButtons = true
}) => {
  const { t, language } = useLanguage();
  const portraitFileInputRef = useRef<HTMLInputElement>(null);

  if (!primeMinister) {
    return null;
  }

  const handleUploadClick = () => {
    portraitFileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && onPortraitUpload && primeMinister) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result;
        if (typeof result === 'string') {
          onPortraitUpload(primeMinister.id, result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const { name, party, termStart, termEnd } = primeMinister;
  const styles = getPartyStyles(party);
  const displayImageUrl = stagedPortraitUrl || primeMinister.imageUrl;
  
  const termEndDisplay = termEnd ?? t('pmCard.present');
  let durationDisplay: string;

  if (termEnd) {
    if (termEnd === termStart) {
      durationDisplay = t('pmCard.lessThanYear');
    } else {
      const duration = termEnd - termStart;
      durationDisplay = t('pmCard.years').replace('{duration}', duration.toString()).replace('{s}', duration === 1 ? '' : 's');
    }
  } else {
    const currentYear = new Date().getFullYear();
    const duration = currentYear - termStart;
    durationDisplay = t('pmCard.yearsAndCounting').replace('{duration}', duration.toString()).replace('{s}', duration === 1 ? '' : 's');
  }
  
  const localizedName = getLocalizedPMName(name, language);

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!onLearnMore || e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onLearnMore(primeMinister);
    }
  };

  const cardSizeClass = featured
    ? 'rounded-xl sm:rounded-2xl p-2.5 sm:p-3.5 max-w-[235px] sm:max-w-[270px] md:max-w-[290px]'
    : compact
      ? 'rounded-lg sm:rounded-xl p-1.5 sm:p-2.5 max-w-[190px] sm:max-w-[220px]'
      : 'rounded-xl sm:rounded-2xl p-3 sm:p-6 max-w-[250px] sm:max-w-sm';

  const framePaddingClass = featured
    ? 'p-1.5 mb-2'
    : compact
      ? 'p-1 mb-1'
      : 'p-1.5 sm:p-2 mb-2 sm:mb-4';

  const portraitSizeClass = featured
    ? 'h-32 sm:h-40 md:h-44 w-auto aspect-[3/4] max-w-full'
    : compact
      ? 'h-20 sm:h-24 md:h-28 w-auto aspect-[3/4] max-w-full'
      : 'h-28 sm:h-auto sm:aspect-[3/4] w-auto sm:w-full';

  return (
    <div 
      onClick={() => onLearnMore?.(primeMinister)}
      onKeyDown={handleCardKeyDown}
      tabIndex={onLearnMore ? 0 : undefined}
      className={`bg-slate-800 ${cardSizeClass} shadow-lg sm:shadow-xl border border-slate-700 flex flex-col items-center w-full transform transition-all duration-300 hover:scale-105 ${styles.cardHover} ${onLearnMore ? 'cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400' : ''}`}
      role={onLearnMore ? "button" : undefined}
      aria-label={onLearnMore ? `${t('rag.title')}: ${localizedName}` : undefined}
    >
      <div className={`bg-gradient-to-br from-gray-700 via-gray-800 to-black ${framePaddingClass} rounded-lg shadow-lg w-full flex items-center justify-center`}>
        <div 
          className={`relative ${portraitSizeClass} rounded-md overflow-hidden bg-slate-700 flex items-center justify-center shadow-inner`}
        >
          {displayImageUrl ? (
            <img 
              src={displayImageUrl} 
              alt={localizedName} 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
              key={displayImageUrl}
            />
          ) : (
            <span className="text-slate-400 text-xs sm:text-sm">{t('pmCard.noPortrait')}</span>
          )}
          {stagedPortraitUrl && (
            <div className="absolute top-1.5 right-1.5 bg-yellow-400 text-yellow-900 text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow pointer-events-none">
              {t('pmCard.pending')}
            </div>
          )}
          {isAdmin && (
            <>
              <div
                className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer"
                onClick={(e) => { e.stopPropagation(); handleUploadClick(); }}
                role="button"
                aria-label="Change PM portrait"
              >
                <div className="text-center text-white p-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                  <p className="mt-1 text-[10px] font-semibold">{t('coatOfArms.changeImage')}</p>
                </div>
              </div>
              <input
                type="file"
                ref={portraitFileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
              />
            </>
          )}
        </div>
      </div>
      <div 
        className="text-center w-full"
      >
        <h2 className={`${featured ? 'text-base sm:text-xl font-bold' : compact ? 'text-xs sm:text-sm font-bold' : 'text-lg sm:text-3xl md:text-4xl font-bold'} text-center text-white pointer-events-none leading-tight truncate px-1`}>{name}</h2>
        <div className={`${featured ? 'text-[11px] sm:text-xs mt-1 px-2.5 py-0.5' : compact ? 'text-[9px] sm:text-[11px] mt-0.5 px-1.5 py-0.5' : 'text-xs sm:text-md mt-1 sm:mt-2 px-2.5 sm:px-3 py-0.5 sm:py-1'} font-semibold rounded-full inline-flex items-center gap-1 ${styles.badge} pointer-events-none`}>
          <span>{t(`party.${party.toLowerCase()}`) || party}</span>
        </div>
      </div>
      
      {showTerm && (
        <>
          <p className={`${featured ? 'text-[11px] sm:text-xs mt-1' : compact ? 'text-[9px] sm:text-[11px] mt-0.5' : 'text-xs sm:text-md mt-1 sm:mt-2'} text-amber-300/80 font-mono text-center`}>
            {termStart} – {termEndDisplay} ({durationDisplay})
          </p>
          {showButtons && (
            <div className={`${compact ? 'mt-1' : 'mt-1.5 sm:mt-3'} flex items-center justify-center gap-1.5 flex-wrap`}>
              {onLearnMore && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onLearnMore(primeMinister);
                  }}
                  className={`px-2 py-0.5 bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 border border-blue-500/40 rounded-full ${compact ? 'text-[9px] sm:text-[10px]' : 'text-[11px] sm:text-xs'} font-semibold flex items-center gap-1 transition-all shadow-sm`}
                  title={`${t('rag.title')}: ${localizedName}`}
                >
                  <BookOpen className="w-2.5 h-2.5 text-blue-400" />
                  <span>{t('rag.title')}</span>
                </button>
              )}
              {onShowCareerTree && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onShowCareerTree(primeMinister);
                  }}
                  className={`px-2 py-0.5 bg-gradient-to-r from-amber-600/20 to-yellow-600/20 hover:from-amber-600/40 hover:to-yellow-600/40 text-amber-300 border border-amber-500/40 hover:border-amber-400 rounded-full ${compact ? 'text-[9px] sm:text-[10px]' : 'text-[11px] sm:text-xs'} font-semibold flex items-center gap-1 transition-all shadow-sm`}
                  title={`${t('career.careerTreeBtn')}: ${localizedName}`}
                >
                  <Crown className="w-2.5 h-2.5 text-amber-400" />
                  <span>{t('career.careerTreeBtn')}</span>
                </button>
              )}
            </div>
          )}
        </>
      )}

      <div className={`${featured ? 'hidden sm:flex mt-2 pt-1.5' : compact ? 'hidden md:flex mt-1 pt-1' : 'mt-2 sm:mt-6 pt-2 sm:pt-6 flex'} w-full border-t border-slate-700/50 flex-col items-center`}>
        <div className="flex items-center justify-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" className={`${featured ? 'h-3.5 w-3.5' : compact ? 'h-3 w-3' : 'h-5 w-5 sm:h-8 sm:w-8'} text-slate-500 animate-rise-up`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
            <CoatOfArms
                className={featured ? "w-7 h-9" : compact ? "w-6 h-8" : "w-10 h-12 sm:w-16 sm:h-20"}
                imageUrl={primeMinister.coatOfArmsUrl}
                isAdmin={isAdmin}
            />
            <svg xmlns="http://www.w3.org/2000/svg" className={`${featured ? 'h-3.5 w-3.5' : compact ? 'h-3 w-3' : 'h-5 w-5 sm:h-8 sm:w-8'} text-slate-500 animate-rise-up animation-delay-200`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
        </div>
      </div>
    </div>
  );
};

export default PrimeMinisterCard;
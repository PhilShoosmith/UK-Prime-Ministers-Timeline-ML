import React, { useState, useEffect, useMemo } from 'react';
import { Loader2, AlertCircle, CheckCircle2, XCircle, Clock, BookOpen, Crown, Trophy } from 'lucide-react';
import { ROUNDS_PER_GAME } from '../constants';
import { EraSelection, PrimeMinister, RoundResult } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { MAX_PLAYER_NAME_LENGTH } from '../services/leaderboardService';
import { getLocalizedEraName, getLocalizedPMName } from '../services/careerLocalizationService';

interface EndScreenProps {
  score: number;
  totalRounds?: number;
  timeLeft: number;
  selectedEra?: EraSelection;
  roundResults?: RoundResult[];
  allPMs?: PrimeMinister[];
  isNewPersonalBest?: boolean;
  onRestart: () => void;
  onPlayAgain?: () => void;
  onSaveScore: (name: string) => Promise<void>;
  onLearnMore?: (pm: PrimeMinister) => void;
  onShowCareerTree?: (pm: PrimeMinister) => void;
}

const PLAYER_NAME_STORAGE_KEY = 'ukpm_player_name';

const EndScreen: React.FC<EndScreenProps> = ({
  score,
  totalRounds = ROUNDS_PER_GAME,
  timeLeft,
  selectedEra = 'all',
  roundResults = [],
  allPMs = [],
  isNewPersonalBest = false,
  onRestart,
  onPlayAgain,
  onSaveScore,
  onLearnMore,
  onShowCareerTree,
}) => {
  const [displayScore, setDisplayScore] = useState(0);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'missed'>('all');
  const [name, setName] = useState(() => {
    try {
      return (localStorage.getItem(PLAYER_NAME_STORAGE_KEY) || '').slice(0, MAX_PLAYER_NAME_LENGTH);
    } catch {
      return '';
    }
  });
  const [isSaving, setIsSaving] = useState(false);
  const [hasSaved, setHasSaved] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { t, language } = useLanguage();

  const safeTotalRounds = Math.max(1, totalRounds);
  const accuracyPercent = Math.round((score / safeTotalRounds) * 100);

  const getTitleAndMessage = () => {
    if (accuracyPercent === 100) return { title: t('end.perfect.title'), message: t('end.perfect.message') };
    if (accuracyPercent >= 80) return { title: t('end.great.title'), message: t('end.great.message') };
    if (accuracyPercent >= 50) return { title: t('end.good.title'), message: t('end.good.message') };
    if (accuracyPercent >= 20) return { title: t('end.fair.title'), message: t('end.fair.message') };
    return { title: t('end.poor.title'), message: t('end.poor.message') };
  };

  const { title, message } = getTitleAndMessage();

  useEffect(() => {
    if (score === 0) return;
    let currentScore = 0;
    const timer = setInterval(() => {
      currentScore += 1;
      if (currentScore > score) {
        clearInterval(timer);
        setDisplayScore(score);
      } else {
        setDisplayScore(currentScore);
      }
    }, 100);
    return () => clearInterval(timer);
  }, [score]);

  const missedCount = useMemo(
    () => roundResults.filter((r) => !r.guess.isCorrect).length,
    [roundResults]
  );

  const visibleResults = useMemo(
    () => (reviewFilter === 'missed' ? roundResults.filter((r) => !r.guess.isCorrect) : roundResults),
    [roundResults, reviewFilter]
  );

  const pmNameById = useMemo(() => {
    const map = new Map<number, string>();
    allPMs.forEach((pm) => {
      map.set(pm.id, getLocalizedPMName(pm.name, language));
    });
    return map;
  }, [allPMs, language]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving || hasSaved) return;

    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMessage(t('end.nameRequired'));
      return;
    }

    setIsSaving(true);
    setErrorMessage(null);

    try {
      try {
        localStorage.setItem(PLAYER_NAME_STORAGE_KEY, trimmedName);
      } catch {
        // Ignore storage quota errors
      }
      await onSaveScore(trimmedName);
      setHasSaved(true);
    } catch {
      setErrorMessage(t('end.saveError'));
    } finally {
      setIsSaving(false);
    }
  };

  const renderAnswerSummary = (result: RoundResult) => {
    const { guess } = result;
    if (guess.type === 'year') {
      return (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-300 mt-1">
          {!guess.timedOut && (
            <>
              <span>
                <span className="text-slate-400">{t('end.yourGuess')}:</span>{' '}
                <span className={`font-mono tabular-nums font-semibold ${guess.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                  {guess.guessedYear}
                </span>
              </span>
              <span className="text-slate-600" aria-hidden="true">·</span>
            </>
          )}
          <span>
            <span className="text-slate-400">{t('end.answer')}:</span>{' '}
            <span className="font-mono tabular-nums font-semibold text-white">{guess.correctYear}</span>
          </span>
        </div>
      );
    }

    const correctLabel = pmNameById.get(guess.correctPMId) || '—';
    const guessedLabel = guess.guessedPMId ? pmNameById.get(guess.guessedPMId) || '—' : '—';

    return (
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-300 mt-1">
        {!guess.timedOut && (
          <>
            <span>
              <span className="text-slate-400">{t('end.yourGuess')}:</span>{' '}
              <span className={`font-semibold ${guess.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                {guessedLabel}
              </span>
            </span>
            <span className="text-slate-600" aria-hidden="true">·</span>
          </>
        )}
        <span>
          <span className="text-slate-400">{t('end.answer')}:</span>{' '}
          <span className="font-semibold text-white">{correctLabel}</span>
        </span>
      </div>
    );
  };

  const eraDisplayLabel = selectedEra === 'all'
    ? t('era.fullTimeline')
    : getLocalizedEraName(selectedEra, language);

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-start relative overflow-y-auto px-3 sm:px-5 py-6 sm:py-10">
      {/* Main Score Summary Card */}
      <div className="relative text-center p-5 sm:p-8 bg-slate-800/85 backdrop-blur-lg rounded-2xl shadow-2xl border border-slate-700 max-w-2xl w-full mx-auto z-10 animate-fade-in-up">
        <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-400 mb-1">
          <span>{eraDisplayLabel}</span>
          {isNewPersonalBest && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-amber-300 font-semibold">
                <Trophy className="w-3.5 h-3.5" />
                <span>{t('end.newBest')}</span>
              </span>
            </>
          )}
        </div>

        <h2 className="text-3xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500 mb-1.5">
          {t('end.title')}
        </h2>
        <h3 className="text-xl sm:text-2xl font-bold text-slate-200 mb-2">{title}</h3>
        <p className="text-sm sm:text-base text-slate-300 mb-5">{message}</p>

        <div className="w-full bg-slate-900/55 rounded-xl p-4 mb-5 grid grid-cols-3 divide-x divide-slate-700/80 text-center">
          <div className="px-2">
            <p className="text-2xl sm:text-4xl font-bold text-green-400 font-mono tabular-nums">
              {displayScore}
              <span className="text-base sm:text-xl text-slate-500 font-normal">/{safeTotalRounds}</span>
            </p>
            <p className="text-slate-400 mt-1 text-[11px] sm:text-xs font-medium">{t('end.correct')}</p>
          </div>
          <div className="px-2">
            <p className="text-2xl sm:text-4xl font-bold text-amber-300 font-mono tabular-nums">
              {accuracyPercent}%
            </p>
            <p className="text-slate-400 mt-1 text-[11px] sm:text-xs font-medium">{t('end.accuracy')}</p>
          </div>
          <div className="px-2">
            <p className="text-2xl sm:text-4xl font-bold text-blue-400 font-mono tabular-nums">{timeLeft}s</p>
            <p className="text-slate-400 mt-1 text-[11px] sm:text-xs font-medium">{t('end.timeLeft')}</p>
          </div>
        </div>

        {selectedEra === 'all' ? (
          !hasSaved && score > 0 ? (
            <form onSubmit={handleSave} className="mb-5 space-y-2.5 max-w-md mx-auto" noValidate>
              <input 
                type="text" 
                placeholder={t('end.placeholder')} 
                value={name}
                maxLength={MAX_PLAYER_NAME_LENGTH}
                disabled={isSaving}
                onChange={e => {
                  setName(e.target.value.slice(0, MAX_PLAYER_NAME_LENGTH));
                  if (errorMessage) setErrorMessage(null);
                }}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-center focus:ring-2 focus:ring-amber-500 focus:outline-none disabled:opacity-60"
              />
              {errorMessage && (
                <p role="alert" className="text-red-400 text-xs sm:text-sm flex items-center justify-center gap-1.5">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </p>
              )}
              <button
                type="submit"
                disabled={isSaving}
                className="w-full px-6 py-2 bg-amber-600 text-white font-bold rounded-lg hover:bg-amber-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t('end.saving')}</span>
                  </>
                ) : (
                  <span>{errorMessage === t('end.saveError') ? t('end.retry') : t('end.save')}</span>
                )}
              </button>
            </form>
          ) : hasSaved ? (
            <p className="mb-5 text-amber-400 font-bold text-sm">{t('end.saved')}</p>
          ) : null
        ) : (
          <p className="mb-5 text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
            {t('end.eraSavedLocally')}
          </p>
        )}
      
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          {onPlayAgain && (
            <button
              type="button"
              onClick={onPlayAgain}
              disabled={isSaving}
              className="w-full sm:w-auto px-7 py-2.5 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition-all shadow-lg disabled:opacity-60 whitespace-nowrap"
            >
              {t('end.playAgain')}
            </button>
          )}
          <button
            type="button"
            onClick={onRestart}
            disabled={isSaving}
            className="w-full sm:w-auto px-7 py-2.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all shadow-lg disabled:opacity-60 whitespace-nowrap"
          >
            {t('end.back')}
          </button>
        </div>
      </div>

      {/* Round-by-Round Answer Review */}
      {roundResults.length > 0 && (
        <section
          aria-labelledby="end-review-heading"
          className="relative mt-5 bg-slate-800/85 backdrop-blur-lg rounded-2xl shadow-xl border border-slate-700 max-w-2xl w-full mx-auto z-10 overflow-hidden animate-fade-in-up"
        >
          <div className="p-4 sm:p-5 border-b border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 id="end-review-heading" className="text-base sm:text-lg font-bold text-white">
              {t('end.reviewTitle')}
            </h3>

            {/* Segmented Filter Control */}
            <div className="inline-flex items-center p-1 bg-slate-900/80 border border-slate-700/70 rounded-lg self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  reviewFilter === 'all'
                    ? 'bg-slate-700 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {t('end.filterAll').replace('{count}', String(roundResults.length))}
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('missed')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  reviewFilter === 'missed'
                    ? 'bg-red-600/80 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {t('end.filterMissed').replace('{count}', String(missedCount))}
              </button>
            </div>
          </div>

          {visibleResults.length === 0 ? (
            <div className="p-8 text-center flex flex-col items-center gap-2 text-emerald-400">
              <CheckCircle2 className="w-7 h-7" />
              <p className="text-sm font-semibold">{t('end.noMissed')}</p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-700/60">
              {visibleResults.map((result) => {
                const { primeMinister, guess, roundNumber } = result;
                const localizedName = getLocalizedPMName(primeMinister.name, language);
                const termLabel = `${primeMinister.termStart}–${primeMinister.termEnd ?? t('pmCard.present')}`;

                return (
                  <li
                    key={`${roundNumber}-${primeMinister.id}`}
                    className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-800/60 transition-colors"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      {primeMinister.imageUrl ? (
                        <img
                          src={primeMinister.imageUrl}
                          alt={localizedName}
                          className="w-10 h-12 rounded-md object-cover border border-slate-600 flex-shrink-0"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-10 h-12 rounded-md bg-slate-700 border border-slate-600 flex-shrink-0" />
                      )}

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-mono tabular-nums text-slate-400">#{roundNumber}</span>
                          <span className="text-sm sm:text-base font-bold text-white truncate">{localizedName}</span>
                          <span className="text-xs font-mono tabular-nums text-slate-400">{termLabel}</span>
                        </div>

                        <div className="flex items-center gap-1.5 mt-0.5 text-xs font-semibold">
                          {guess.isCorrect ? (
                            <span className="inline-flex items-center gap-1 text-emerald-400">
                              <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                              <span>{t('end.correct')}</span>
                            </span>
                          ) : guess.timedOut ? (
                            <span className="inline-flex items-center gap-1 text-amber-400">
                              <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                              <span>{t('feedback.timeout')}</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-red-400">
                              <XCircle className="w-3.5 h-3.5 flex-shrink-0" />
                              <span>{t('end.missed')}</span>
                            </span>
                          )}
                        </div>

                        {renderAnswerSummary(result)}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0 self-end sm:self-center">
                      {onLearnMore && (
                        <button
                          type="button"
                          onClick={() => onLearnMore(primeMinister)}
                          className="px-2.5 py-1.5 bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 border border-blue-500/40 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
                          aria-label={`${t('rag.title')}: ${localizedName}`}
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{t('rag.title')}</span>
                        </button>
                      )}
                      {onShowCareerTree && (
                        <button
                          type="button"
                          onClick={() => onShowCareerTree(primeMinister)}
                          className="px-2.5 py-1.5 bg-amber-500/20 hover:bg-amber-500/35 text-amber-300 border border-amber-500/40 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
                          aria-label={`${t('career.careerTreeBtn')}: ${localizedName}`}
                        >
                          <Crown className="w-3.5 h-3.5" />
                          <span>{t('career.careerTreeBtn')}</span>
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}
    </div>
  );
};

export default EndScreen;
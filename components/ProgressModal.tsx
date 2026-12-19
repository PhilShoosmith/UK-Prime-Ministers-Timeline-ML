import React, { useEffect, useState } from 'react';
import { BarChart3, Flame, RotateCcw, Trophy, X } from 'lucide-react';
import { EraSelection, GameMode, PlayerProgress, PrimeMinister } from '../types';
import { POLITICAL_ERAS } from '../constants';
import { getPMsForEra } from '../services/gameService';
import { getEraMasteryTier, MasteryTier } from '../services/progressService';
import { useLanguage } from '../contexts/LanguageContext';
import { getLocalizedEraName } from '../services/careerLocalizationService';
import { translations } from '../translations';

interface ProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: PlayerProgress;
  allPMs: PrimeMinister[];
  onSelectEra: (era: EraSelection) => void;
  onResetProgress: () => void;
}

const tierColorMap: Record<MasteryTier, string> = {
  unexplored: 'text-slate-500',
  apprentice: 'text-sky-400',
  scholar: 'text-purple-400',
  historian: 'text-amber-400',
  master: 'text-emerald-400',
};

const ProgressModal: React.FC<ProgressModalProps> = ({
  isOpen,
  onClose,
  progress,
  allPMs,
  onSelectEra,
  onResetProgress,
}) => {
  const { t, language } = useLanguage();
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const overallAccuracy =
    progress.totalRoundsAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalRoundsAnswered) * 100)
      : 0;

  const modes: { key: GameMode; label: string }[] = [
    { key: 'fact', label: t('hof.mode.fact') },
    { key: 'year', label: t('hof.mode.year') },
    { key: 'pm', label: t('hof.mode.pm') },
  ];

  const handleClose = () => {
    setConfirmReset(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[105] flex items-center justify-center p-3 sm:p-4 animate-fade-in"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="progress-modal-title"
    >
      <div
        className="bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <header className="p-4 sm:p-5 border-b border-slate-700/80 flex items-center justify-between gap-3 bg-slate-800/80 flex-shrink-0">
          <div className="min-w-0">
            <h2
              id="progress-modal-title"
              className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400 flex items-center gap-2"
            >
              <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400 flex-shrink-0" />
              <span className="truncate">{t('progress.title')}</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">{t('progress.subtitle')}</p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-full transition-colors flex-shrink-0"
            aria-label={t('rag.close')}
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          {/* 4-Column Overview Metrics */}
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            <div className="bg-slate-800/70 border border-slate-700/60 rounded-xl p-3 text-center">
              <p className="text-[11px] font-semibold text-slate-400">{t('progress.gamesPlayed')}</p>
              <p className="text-2xl font-bold text-white mt-1 font-mono tabular-nums">
                {progress.totalGamesPlayed}
              </p>
            </div>
            <div className="bg-slate-800/70 border border-slate-700/60 rounded-xl p-3 text-center">
              <p className="text-[11px] font-semibold text-slate-400">{t('progress.overallAccuracy')}</p>
              <p className="text-2xl font-bold text-emerald-400 mt-1 font-mono tabular-nums">
                {overallAccuracy}%
              </p>
              <p className="text-[11px] text-slate-500 font-mono tabular-nums">
                {progress.totalCorrect}/{progress.totalRoundsAnswered}
              </p>
            </div>
            <div className="bg-slate-800/70 border border-slate-700/60 rounded-xl p-3 text-center">
              <p className="text-[11px] font-semibold text-slate-400 flex items-center justify-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span>{t('progress.currentStreak')}</span>
              </p>
              <p className="text-2xl font-bold text-amber-400 mt-1 font-mono tabular-nums">
                {progress.currentStreak}
              </p>
            </div>
            <div className="bg-slate-800/70 border border-slate-700/60 rounded-xl p-3 text-center">
              <p className="text-[11px] font-semibold text-slate-400 flex items-center justify-center gap-1">
                <Trophy className="w-3.5 h-3.5 text-yellow-400" />
                <span>{t('progress.bestStreak')}</span>
              </p>
              <p className="text-2xl font-bold text-yellow-300 mt-1 font-mono tabular-nums">
                {progress.bestStreak}
              </p>
            </div>
          </section>

          {/* Personal Bests by Mode */}
          <section>
            <h3 className="text-sm font-bold text-slate-200 mb-3">{t('progress.personalBests')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
              {modes.map(({ key, label }) => {
                const best = progress.modeBests[key];
                const hasPlayed = best && best.gamesPlayed > 0;
                return (
                  <div
                    key={key}
                    className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5 flex flex-col justify-between"
                  >
                    <p className="text-xs font-semibold text-blue-300 truncate">{label}</p>
                    {hasPlayed ? (
                      <div className="mt-2">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-bold text-white font-mono tabular-nums">
                            {best.bestAccuracy}%
                          </span>
                          <span className="text-xs text-slate-400 font-mono tabular-nums">
                            {best.bestScore}/{best.bestScoreTotal}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-400 font-mono tabular-nums">
                          <span>{best.bestTimeLeft}s</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-sans">
                            {t('progress.gamesCount').replace('{count}', String(best.gamesPlayed))}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <p className="mt-2 text-xs text-slate-500 italic">{t('progress.notPlayed')}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Per-Era Mastery */}
          <section>
            <h3 className="text-sm font-bold text-slate-200 mb-3">{t('progress.eraMastery')}</h3>
            <div className="divide-y divide-slate-800 border border-slate-700/60 rounded-xl bg-slate-800/40 overflow-hidden">
              {POLITICAL_ERAS.map((era) => {
                const eraPMs = getPMsForEra(allPMs, era.name);
                const record = progress.eraMastery[era.name];
                const { tier, masteryPercent, accuracyPercent } = getEraMasteryTier(record, eraPMs.length);
                const tierKey = `progress.tier.${tier}` as keyof typeof translations['en'];
                const masteredCount = record?.masteredPmIds.length || 0;

                return (
                  <div key={era.name} className="p-3.5 sm:p-4 flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className={`text-sm font-bold ${era.textColor}`}>
                            {getLocalizedEraName(era.name, language)}
                          </span>
                          <span className="text-[11px] text-slate-400 font-mono tabular-nums">
                            {era.start}–{era.end === 2030 ? t('pmCard.present') : era.end}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5 flex-wrap">
                          <span className={`font-semibold ${tierColorMap[tier]}`}>{t(tierKey)}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {t('progress.pmsMastered')
                              .replace('{count}', String(masteredCount))
                              .replace('{total}', String(eraPMs.length))}
                          </span>
                          {record && record.answered > 0 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">{accuracyPercent}%</span>
                            </>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectEra(era.name);
                          handleClose();
                        }}
                        className="px-3 py-1.5 text-xs font-semibold bg-slate-700/80 hover:bg-slate-600 text-slate-100 rounded-lg transition-colors whitespace-nowrap flex-shrink-0"
                      >
                        {t('progress.practiceEra')}
                      </button>
                    </div>

                    <div className="w-full h-2 bg-slate-900/90 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${era.barColor}`}
                        style={{ width: `${masteryPercent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="p-3.5 sm:p-4 border-t border-slate-700/80 bg-slate-900/90 flex items-center justify-between gap-3 flex-shrink-0">
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg transition-colors whitespace-nowrap"
              >
                {t('progress.confirmReset')}
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap"
              >
                {t('progress.cancel')}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              disabled={progress.totalRoundsAnswered === 0 && progress.totalGamesPlayed === 0}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-400 hover:text-red-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t('progress.reset')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleClose}
            className="px-5 py-1.5 bg-slate-700 hover:bg-slate-600 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
          >
            {t('rag.close')}
          </button>
        </footer>
      </div>
    </div>
  );
};

export default ProgressModal;

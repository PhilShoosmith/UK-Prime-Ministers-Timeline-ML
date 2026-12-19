import React, { useState, useEffect, useRef } from 'react';
import { GameMode, HallOfFameEntry, LeaderboardTimeFilter } from '../types';
import { Volume2, VolumeX, Trophy, Loader2, RefreshCw } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { fetchLeaderboard, parseEntryDate } from '../services/leaderboardService';
import { ROUNDS_PER_GAME } from '../constants';
import Confetti from './Confetti';

interface HallOfFameProps {
  onBack: () => void;
  initialMode?: GameMode;
}

const HallOfFame: React.FC<HallOfFameProps> = ({ onBack, initialMode }) => {
  const [activeMode, setActiveMode] = useState<GameMode>(initialMode || 'fact');
  const [timeFilter, setTimeFilter] = useState<LeaderboardTimeFilter>('allTime');
  const [reloadNonce, setReloadNonce] = useState<number>(0);
  const currentRequestKey = `${activeMode}:${timeFilter}:${reloadNonce}`;
  const [fetchState, setFetchState] = useState<{
    requestKey: string;
    entries: HallOfFameEntry[];
    error: boolean;
  }>({ requestKey: '', entries: [], error: false });
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isAudioSupported, setIsAudioSupported] = useState<boolean>(true);
  const [showConfetti, setShowConfetti] = useState<boolean>(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { t } = useLanguage();

  const isLoading = fetchState.requestKey !== currentRequestKey;
  const loadError = !isLoading && fetchState.error;
  const entries = isLoading ? [] : fetchState.entries;

  useEffect(() => {
    // Hide confetti after 6 seconds to clean up DOM
    const timer = setTimeout(() => setShowConfetti(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let isCancelled = false;

    fetchLeaderboard(activeMode, timeFilter, reloadNonce > 0)
      .then((data) => {
        if (!isCancelled) {
          setFetchState({ requestKey: currentRequestKey, entries: data, error: false });
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setFetchState({ requestKey: currentRequestKey, entries: [], error: true });
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [activeMode, timeFilter, reloadNonce, currentRequestKey]);

  useEffect(() => {
    let isMounted = true;
    const savedPreference = localStorage.getItem('ukpm_bgm_enabled');
    const shouldPlay = savedPreference !== 'false';
    
    // Create audio element in memory so it's not tied to the DOM
    const audio = new Audio();
    
    // Check if browser supports MP3
    if (audio.canPlayType('audio/mpeg') !== '') {
      audio.src = "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/45/%27Rule%2C_Britannia%21%27_%28United_States_Army_Strings%29.oga/%27Rule%2C_Britannia%21%27_%28United_States_Army_Strings%29.oga.mp3";
      audio.loop = true;
      audio.volume = 0.3;
      audioRef.current = audio;
      
      if (shouldPlay) {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            if (isMounted) setIsPlaying(true);
          }).catch(e => {
            if (e.name === 'NotSupportedError') {
              if (isMounted) setTimeout(() => setIsAudioSupported(false), 0);
              console.warn("Audio format is not supported in this browser.");
            } else if (e.name !== 'AbortError') {
              console.log("Audio autoplay prevented:", e);
            }
            if (isMounted) setTimeout(() => setIsPlaying(false), 0);
          });
        }
      }
    } else {
      if (isMounted) setTimeout(() => setIsAudioSupported(false), 0);
      console.warn("MP3 audio format is not supported in this browser.");
    }
    
    return () => {
      isMounted = false;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
        localStorage.setItem('ukpm_bgm_enabled', 'false');
      } else {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
          localStorage.setItem('ukpm_bgm_enabled', 'true');
        }).catch(e => console.error(e));
      }
    }
  };

  const modeLabels: Record<GameMode, string> = {
    fact: t('hof.mode.fact'),
    year: t('hof.mode.year'),
    pm: t('hof.mode.pm')
  };

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center p-2 sm:p-4 bg-slate-900 overflow-hidden">
      {showConfetti && <Confetti />}
      <div className="bg-slate-800/90 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl border border-slate-700 max-w-2xl w-full h-[90vh] sm:h-[85vh] flex flex-col animate-fade-in relative overflow-hidden">
        <header className="p-2.5 sm:p-5 border-b border-slate-700 flex flex-col flex-shrink-0">
          <div className="w-full flex items-center justify-between gap-1.5 sm:gap-4 mb-2.5 sm:mb-4">
            <h1 className="text-sm sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500 flex items-center gap-1 sm:gap-2 flex-shrink-0">
              <Trophy className="w-4 h-4 sm:w-6 sm:h-6 text-amber-500" />
              {t('hof.title')}
            </h1>

            <div className="flex items-center justify-center bg-slate-900/50 p-0.5 sm:p-1 rounded-lg gap-0.5 sm:gap-1 border border-slate-700/50 shadow-inner">
              {(['lastWeek', 'lastMonth', 'allTime'] as const).map(filter => (
                <button
                  key={filter}
                  onClick={() => setTimeFilter(filter)}
                  className={`px-1.5 py-0.5 sm:px-3 sm:py-1 rounded text-[9px] sm:text-xs font-semibold transition-all whitespace-nowrap ${
                    timeFilter === filter
                      ? 'bg-slate-700 text-amber-400 border border-amber-500/30 shadow-sm'
                      : 'text-slate-400 border border-transparent hover:text-slate-200 hover:bg-slate-800/80'
                  }`}
                >
                  {filter === 'allTime' ? t('hof.filter.allTime') : filter === 'lastMonth' ? t('hof.filter.lastMonth') : t('hof.filter.lastWeek')}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 sm:gap-3 flex-shrink-0">
              <button 
                 onClick={onBack}
                 className="px-2 py-1 sm:px-4 sm:py-2 bg-slate-700 text-white font-bold rounded-lg hover:bg-slate-600 transition-all shadow-lg text-xs sm:text-sm flex items-center gap-1"
              >
                 &larr; <span className="hidden sm:inline">{t('review.back')}</span>
              </button>
              {isAudioSupported && (
                <button 
                  type="button"
                  onClick={toggleAudio}
                  className="p-1 sm:p-2 bg-slate-700/50 hover:bg-slate-600 rounded-full text-slate-300 transition-colors"
                  title={isPlaying ? t('start.musicMute') : t('start.musicPlay')}
                  aria-label={isPlaying ? t('start.musicMute') : t('start.musicPlay')}
                >
                  {isPlaying ? <Volume2 size={15} className="sm:w-5 sm:h-5" /> : <VolumeX size={15} className="sm:w-5 sm:h-5" />}
                </button>
              )}
            </div>
          </div>
          
          <div className="flex w-full gap-1 sm:gap-2 p-0.5 sm:p-1 bg-slate-900/50 rounded-lg">
            {(['fact', 'year', 'pm'] as GameMode[]).map(mode => (
              <button
                key={mode}
                onClick={() => setActiveMode(mode)}
                className={`flex-1 px-1.5 sm:px-4 py-1 sm:py-2 rounded-md font-bold text-xs sm:text-sm transition-all text-center truncate ${
                  activeMode === mode 
                    ? 'bg-amber-600 text-white shadow-lg' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {modeLabels[mode]}
              </button>
            ))}
          </div>

        </header>

        <div className="flex-grow overflow-y-auto overflow-x-hidden p-2 sm:p-5">
          <table className="w-full text-left table-fixed sm:table-auto">
            <thead className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-400 border-b border-slate-700/50">
              <tr>
                <th className="pb-2 pl-1 sm:pl-2 w-[12%] sm:w-16">{t('hof.rank')}</th>
                <th className="pb-2 w-[38%] sm:w-auto">{t('hof.name') || 'Name'}</th>
                <th className="pb-2 text-center w-[18%] sm:w-20">{t('hof.score')}</th>
                <th className="pb-2 text-center w-[14%] sm:w-20">{t('hof.time')}</th>
                <th className="pb-2 text-right pr-1 sm:pr-2 w-[18%] sm:w-24">{t('hof.date')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/30">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400 text-xs sm:text-sm">
                    <div className="inline-flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
                      <span>{t('hof.loading')}</span>
                    </div>
                  </td>
                </tr>
              ) : loadError ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center">
                    <p className="text-red-400 text-xs sm:text-sm mb-3">{t('hof.error')}</p>
                    <button
                      type="button"
                      onClick={() => setReloadNonce((n) => n + 1)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>{t('hof.retry')}</span>
                    </button>
                  </td>
                </tr>
              ) : entries.length > 0 ? entries.map((entry, idx) => (
                <tr key={entry.id || idx} className={`group ${idx < 3 ? 'text-amber-200 font-bold' : 'text-slate-300'}`}>
                  <td className="py-2.5 sm:py-3 pl-1 sm:pl-2 text-xs sm:text-sm">
                    {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                  </td>
                  <td className="py-2.5 sm:py-3 truncate text-xs sm:text-sm font-medium">{entry.name}</td>
                  <td className="py-2.5 sm:py-3 text-center">
                    <span className="px-1.5 py-0.5 bg-green-900/30 text-green-400 rounded border border-green-800/50 text-[10px] sm:text-xs font-semibold whitespace-nowrap tabular-nums">
                      {entry.score}/{ROUNDS_PER_GAME}
                    </span>
                  </td>
                  <td className="py-2.5 sm:py-3 text-center font-mono tabular-nums text-blue-400 text-xs sm:text-sm whitespace-nowrap">{entry.timeLeft}s</td>
                  <td className="py-2.5 sm:py-3 text-right text-[10px] sm:text-xs text-slate-400 sm:text-slate-500 pr-1 sm:pr-2 whitespace-nowrap font-mono tabular-nums">
                    {(() => {
                      const d = parseEntryDate(entry.date);
                      if (!d) return entry.date;
                      return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
                    })()}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-500 italic text-xs sm:text-sm">
                    {t('hof.noRecords')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HallOfFame;
import React, { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { PrimeMinister, GameState, AnyLastGuess, GameMode, HallOfFameEntry, EraSelection, RoundResult, PlayerProgress } from './types';
import { getGamePrimeMinisters, allPrimeMinisters, getSuccessorPrimeMinisters, getSuccessorCandidatePool } from './services/gameService';
import { saveLeaderboardEntry, MAX_PLAYER_NAME_LENGTH } from './services/leaderboardService';
import { loadPlayerProgress, recordRoundProgress, recordCompletedGame, resetPlayerProgress } from './services/progressService';
import { ROUNDS_PER_GAME, POLITICAL_ERAS, getEraRulesConfig, getEraForTermStart } from './constants';
import StartScreen from './components/StartScreen';
import Scoreboard from './components/Scoreboard';
import PrimeMinisterCard from './components/PrimeMinisterCard';
import Timeline from './components/Timeline';
import Feedback from './components/Feedback';
import EndScreen from './components/EndScreen';
import { getDetailedPMInfo, DetailedPMContent } from './services/detailedInfoService';
import RAGModal from './components/RAGModal';
import Confetti from './components/Confetti';
import NextPMGuesser from './components/NextPMGuesser';
import ReviewScreen from './components/ReviewScreen';
import FactGuesser from './components/FactGuesser';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import HallOfFame from './components/HallOfFame';
import InstructionsModal from './components/InstructionsModal';
import CareerTreeModal from './components/CareerTreeModal';
import ProgressModal from './components/ProgressModal';
import { useLanguage } from './contexts/LanguageContext';
import { soundService } from './services/soundService';
import { applySeoForLanguage } from './services/seoService';

interface GroundingSource {
  uri: string;
  title: string;
}

const eraToGradientMap: { [key: string]: string } = {
  'Whig Ascendancy': 'from-green-800',
  'Pitt & The Wars': 'from-sky-800',
  'Victorian Reform': 'from-purple-800',
  'World Wars & Consensus': 'from-yellow-800',
  'Modern Politics': 'from-red-800',
};

const DynamicBackground: React.FC<{ era: (typeof POLITICAL_ERAS)[0] | null }> = ({ era }) => {
  return (
    <div className="fixed inset-0 -z-10 bg-slate-900">
      {POLITICAL_ERAS.map(p => (
        <div 
          key={p.name} 
          className={
            `absolute inset-0 bg-gradient-to-br ${eraToGradientMap[p.name]} to-slate-900 transition-opacity duration-1000 ease-in-out
             ${era?.name === p.name ? 'opacity-30' : 'opacity-0'}`
          } 
        />
      ))}
    </div>
  );
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [gameMode, setGameMode] = useState<GameMode>('year');
  const [selectedEra, setSelectedEra] = useState<EraSelection>('all');
  const [allPMsData] = useState<PrimeMinister[]>(allPrimeMinisters);
  const [gamePMIds, setGamePMIds] = useState<number[]>([]);
  const [roundResults, setRoundResults] = useState<RoundResult[]>([]);
  const [progress, setProgress] = useState<PlayerProgress>(() => loadPlayerProgress());
  const [isProgressOpen, setIsProgressOpen] = useState<boolean>(false);
  const [lastGamePersonalBest, setLastGamePersonalBest] = useState<boolean>(false);

  const eraConfig = useMemo(() => getEraRulesConfig(selectedEra), [selectedEra]);

  const [currentRound, setCurrentRound] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [totalTimeLeft, setTotalTimeLeft] = useState<number>(0);
  const [lastGuess, setLastGuess] = useState<AnyLastGuess | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(eraConfig.roundDuration);
  const [typedYear, setTypedYear] = useState<string>('');
  const [isAdmin] = useState<boolean>(false);
  const [adminViewIndex] = useState<number>(0);
  const timerIdRef = useRef<number | null>(null);
  const feedbackTimeoutRef = useRef<number | null>(null);
  const [guessFeedback, setGuessFeedback] = useState<{ id?: number | string; isCorrect: boolean } | null>(null);
  const { t, language } = useLanguage();
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => soundService.isEnabled());

  useEffect(() => {
    applySeoForLanguage(language, gameState);
  }, [language, gameState]);

  const handleToggleSound = useCallback(() => {
    const next = soundService.toggleSound();
    setSoundEnabled(next);
  }, []);

  const timeLeftRef = useRef(timeLeft);
  useEffect(() => {
    timeLeftRef.current = timeLeft;
  }, [timeLeft]);

  // Audio cue/music eventuating the round timer progressing to zero
  useEffect(() => {
    if (gameState === 'playing' && !guessFeedback && !isAdmin) {
      soundService.playTimerTick(timeLeft);
    }
  }, [timeLeft, gameState, guessFeedback, isAdmin]);

  const [initialHallOfFameMode, setInitialHallOfFameMode] = useState<GameMode | undefined>();
  const [isInstructionsOpen, setIsInstructionsOpen] = useState<boolean>(false);
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  
  const [isRagModalOpen, setIsRagModalOpen] = useState<boolean>(false);
  const [ragContent, setRagContent] = useState<DetailedPMContent | null>(null);
  const [selectedDetailedPM, setSelectedDetailedPM] = useState<PrimeMinister | null>(null);
  const [ragSources, setRagSources] = useState<GroundingSource[]>([]);
  const [isRagLoading, setIsRagLoading] = useState<boolean>(false);

  const [selectedCareerPM, setSelectedCareerPM] = useState<PrimeMinister | null>(null);
  const handleShowCareerTree = useCallback((pm: PrimeMinister) => {
    setSelectedCareerPM(pm);
  }, []);

  const primeMinisters = useMemo(() =>
    gamePMIds
      .map(id => allPMsData.find(m => m.id === id))
      .filter((m): m is PrimeMinister => m !== undefined),
    [gamePMIds, allPMsData]
  );

  const totalRounds = primeMinisters.length > 0 ? primeMinisters.length : ROUNDS_PER_GAME;

  const successorCandidates = useMemo(
    () => getSuccessorCandidatePool(allPMsData, selectedEra),
    [allPMsData, selectedEra]
  );

  const clearTimer = useCallback(() => {
    if (timerIdRef.current) {
      clearInterval(timerIdRef.current);
      timerIdRef.current = null;
    }
  }, []);

  const clearFeedbackTimeout = useCallback(() => {
    if (feedbackTimeoutRef.current) {
      clearTimeout(feedbackTimeoutRef.current);
      feedbackTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimer();
      clearFeedbackTimeout();
    };
  }, [clearTimer, clearFeedbackTimeout]);

  const finalizeRoundResult = useCallback(
    (pm: PrimeMinister, guess: AnyLastGuess, remainingTime: number, roundIndex: number) => {
      const result: RoundResult = {
        roundNumber: roundIndex + 1,
        primeMinister: pm,
        guess,
        timeRemaining: remainingTime,
        eraName: getEraForTermStart(pm.termStart).name,
      };
      setRoundResults(prev => [...prev, result]);
      setProgress(prev => recordRoundProgress(prev, result));
    },
    []
  );

  const startGame = useCallback((mode: GameMode) => {
    clearTimer();
    clearFeedbackTimeout();
    const rules = getEraRulesConfig(selectedEra);
    setShowConfetti(false);
    setGuessFeedback(null);
    setLastGamePersonalBest(false);
    setGameMode(mode);
    const gamePMs = mode === 'pm'
      ? getSuccessorPrimeMinisters(allPMsData, selectedEra)
      : getGamePrimeMinisters(allPMsData, selectedEra);
    setGamePMIds(gamePMs.map(m => m.id));
    setRoundResults([]);
    setCurrentRound(0);
    setScore(0);
    setTotalTimeLeft(0);
    setTimeLeft(rules.roundDuration);
    setLastGuess(null);
    setTypedYear('');
    setGameState('playing');
  }, [allPMsData, selectedEra, clearTimer, clearFeedbackTimeout]);

  const handleYearGuess = useCallback((guessedYear: number) => {
    const activePM = primeMinisters[currentRound];
    if (!activePM || guessFeedback) return;
    if (Number.isNaN(guessedYear)) return;

    const timedOut = guessedYear === 0;
    const clampedYear = timedOut
      ? 0
      : Math.max(eraConfig.timelineStart, Math.min(eraConfig.timelineEnd, guessedYear));
    const correctYear = activePM.termStart;
    const isCorrect = !timedOut && Math.abs(clampedYear - correctYear) <= eraConfig.yearTolerance;
    const remainingTime = timeLeftRef.current;

    clearTimer();

    if (timedOut) {
      soundService.playTimeoutSound();
      const guess: AnyLastGuess = { type: 'year', isCorrect: false, guessedYear: clampedYear, correctYear, timedOut };
      setTotalTimeLeft(prev => prev + remainingTime);
      setLastGuess(guess);
      finalizeRoundResult(activePM, guess, remainingTime, currentRound);
      setGameState('feedback');
      return;
    }

    if (isCorrect) {
      soundService.playCorrectSound();
    } else {
      soundService.playIncorrectSound();
    }

    setGuessFeedback({ id: 'year', isCorrect });

    clearFeedbackTimeout();
    feedbackTimeoutRef.current = window.setTimeout(() => {
      feedbackTimeoutRef.current = null;
      const guess: AnyLastGuess = { type: 'year', isCorrect, guessedYear: clampedYear, correctYear, timedOut };
      setTotalTimeLeft(prev => prev + remainingTime);
      if (isCorrect) {
        setScore(prevScore => prevScore + 1);
        setShowConfetti(true);
      }
      setLastGuess(guess);
      finalizeRoundResult(activePM, guess, remainingTime, currentRound);
      setGameState('feedback');
      setGuessFeedback(null);
    }, 1200);
  }, [primeMinisters, currentRound, eraConfig, clearTimer, clearFeedbackTimeout, guessFeedback, finalizeRoundResult]);

  const handlePMGuess = useCallback((guessedPMId: number) => {
    const activePM = primeMinisters[currentRound];
    if (!activePM || guessFeedback) return;

    const timedOut = guessedPMId === 0;
    const currentPMInFullList = allPMsData.findIndex(m => m.id === activePM.id);
    const correctSuccessor = allPMsData[currentPMInFullList + 1];
    if (!correctSuccessor) return;
    const correctPMId = correctSuccessor.id;
    const isCorrect = !timedOut && guessedPMId === correctPMId;
    const remainingTime = timeLeftRef.current;

    clearTimer();

    if (timedOut) {
      soundService.playTimeoutSound();
      const guess: AnyLastGuess = { type: 'pm', isCorrect: false, guessedPMId, correctPMId, timedOut };
      setTotalTimeLeft(prev => prev + remainingTime);
      setLastGuess(guess);
      finalizeRoundResult(activePM, guess, remainingTime, currentRound);
      setGameState('feedback');
      return;
    }

    if (isCorrect) {
      soundService.playCorrectSound();
    } else {
      soundService.playIncorrectSound();
    }

    setGuessFeedback({ id: guessedPMId, isCorrect });

    clearFeedbackTimeout();
    feedbackTimeoutRef.current = window.setTimeout(() => {
      feedbackTimeoutRef.current = null;
      const guess: AnyLastGuess = { type: 'pm', isCorrect, guessedPMId, correctPMId, timedOut };
      setTotalTimeLeft(prev => prev + remainingTime);
      if (isCorrect) {
        setScore(prevScore => prevScore + 1);
        setShowConfetti(true);
      }
      setLastGuess(guess);
      finalizeRoundResult(activePM, guess, remainingTime, currentRound);
      setGameState('feedback');
      setGuessFeedback(null);
    }, 1200);
  }, [primeMinisters, currentRound, clearTimer, clearFeedbackTimeout, allPMsData, guessFeedback, finalizeRoundResult]);
  
  const handleFactGuess = useCallback((guessedPMId: number) => {
    const activePM = primeMinisters[currentRound];
    if (!activePM || guessFeedback) return;

    const timedOut = guessedPMId === 0;
    const correctPMId = activePM.id;
    const isCorrect = !timedOut && guessedPMId === correctPMId;
    const remainingTime = timeLeftRef.current;

    clearTimer();
    
    if (timedOut) {
      soundService.playTimeoutSound();
      const guess: AnyLastGuess = { type: 'fact', isCorrect: false, guessedPMId, correctPMId, timedOut };
      setTotalTimeLeft(prev => prev + remainingTime);
      setLastGuess(guess);
      finalizeRoundResult(activePM, guess, remainingTime, currentRound);
      setGameState('feedback');
      return;
    }

    if (isCorrect) {
      soundService.playCorrectSound();
    } else {
      soundService.playIncorrectSound();
    }

    setGuessFeedback({ id: guessedPMId, isCorrect });

    clearFeedbackTimeout();
    feedbackTimeoutRef.current = window.setTimeout(() => {
      feedbackTimeoutRef.current = null;
      const guess: AnyLastGuess = { type: 'fact', isCorrect, guessedPMId, correctPMId, timedOut };
      setTotalTimeLeft(prev => prev + remainingTime);
      if (isCorrect) {
        setScore(prevScore => prevScore + 1);
        setShowConfetti(true);
      }
      setLastGuess(guess);
      finalizeRoundResult(activePM, guess, remainingTime, currentRound);
      setGameState('feedback');
      setGuessFeedback(null);
    }, 1200);
  }, [primeMinisters, currentRound, clearTimer, clearFeedbackTimeout, guessFeedback, finalizeRoundResult]);

  const timeoutHandlerRef = useRef<() => void>(() => {});
  useEffect(() => {
    timeoutHandlerRef.current = () => {
      if (gameMode === 'year') handleYearGuess(0);
      else if (gameMode === 'pm') handlePMGuess(0);
      else handleFactGuess(0);
    };
  }, [gameMode, handleYearGuess, handlePMGuess, handleFactGuess]);

  const isAnyModalOpen = isInstructionsOpen || isRagModalOpen || !!selectedCareerPM || isProgressOpen;

  useEffect(() => {
    if (gameState === 'playing' && !isAdmin && !guessFeedback && !isAnyModalOpen) {
      timerIdRef.current = window.setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            timeoutHandlerRef.current();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearTimer();
    }
    return clearTimer;
  }, [gameState, currentRound, isAdmin, guessFeedback, isAnyModalOpen, clearTimer]);

  const saveScore = useCallback(async (name: string) => {
    const newEntry: HallOfFameEntry = {
      name: name.trim().slice(0, MAX_PLAYER_NAME_LENGTH),
      score,
      timeLeft: totalTimeLeft,
      date: new Date().toISOString()
    };

    await saveLeaderboardEntry(newEntry, gameMode);
    setInitialHallOfFameMode(gameMode);
    setGameState('hallOfFame');
  }, [gameMode, score, totalTimeLeft]);

  const nextRound = useCallback(() => {
    clearFeedbackTimeout();
    setShowConfetti(false);
    if (currentRound + 1 < totalRounds) {
      setCurrentRound(prev => prev + 1);
      setTimeLeft(eraConfig.roundDuration);
      setLastGuess(null);
      setTypedYear('');
      setGameState('playing');
      window.scrollTo(0, 0);
    } else {
      const completed = recordCompletedGame(progress, gameMode, selectedEra, score, totalRounds, totalTimeLeft);
      setProgress(completed.progress);
      setLastGamePersonalBest(completed.isNewModeBest || completed.isNewEraBest);
      setGameState('end');
      window.scrollTo(0, 0);
    }
  }, [currentRound, totalRounds, eraConfig.roundDuration, clearFeedbackTimeout, progress, gameMode, selectedEra, score, totalTimeLeft]);

  const handleLearnMore = useCallback((pm: PrimeMinister) => {
    setSelectedDetailedPM(pm);
    setIsRagModalOpen(true);
    setIsRagLoading(false);
    const details = getDetailedPMInfo(pm, language);
    setRagContent(details);
    setRagSources(details.sources || []);
  }, [language]);

  const handleResetProgress = useCallback(() => {
    setProgress(resetPlayerProgress());
  }, []);

  const renderGameScreen = () => {
    switch (gameState) {
      case 'start':
        return <StartScreen 
          onStart={startGame} 
          pms={allPMsData}
          selectedEra={selectedEra}
          onSelectEra={setSelectedEra}
          progress={progress}
          onShowProgress={() => setIsProgressOpen(true)}
          onShowInstructions={() => setIsInstructionsOpen(true)} 
          onReview={() => setGameState('review')} 
          onShowPrivacy={() => setGameState('privacy')} 
          onShowTerms={() => setGameState('terms')} 
          onShowHallOfFame={() => { setInitialHallOfFameMode(undefined); setGameState('hallOfFame'); }}
        />;
      case 'hallOfFame':
        return <HallOfFame onBack={() => setGameState('start')} initialMode={initialHallOfFameMode} />;
      case 'end':
        return (
          <EndScreen
            score={score}
            totalRounds={totalRounds}
            timeLeft={totalTimeLeft}
            selectedEra={selectedEra}
            roundResults={roundResults}
            allPMs={allPMsData}
            isNewPersonalBest={lastGamePersonalBest}
            onRestart={() => setGameState('start')}
            onPlayAgain={() => startGame(gameMode)}
            onSaveScore={saveScore}
            onLearnMore={handleLearnMore}
            onShowCareerTree={handleShowCareerTree}
          />
        );
      case 'review':
        return <ReviewScreen pms={allPMsData} onStop={() => setGameState('start')} onLearnMore={handleLearnMore} onShowCareerTree={handleShowCareerTree} />;
      case 'privacy':
        return <PrivacyPolicy onBack={() => setGameState('start')} />;
      case 'terms':
        return <TermsOfService onBack={() => setGameState('start')} />;
      case 'playing':
      case 'feedback': {
        const currentPM = isAdmin ? allPMsData[adminViewIndex] : primeMinisters[currentRound];
        if (!currentPM) return null;
        
        const yearGuessFeedback = guessFeedback && guessFeedback.id === 'year';
        const feedbackInputClass = yearGuessFeedback
          ? guessFeedback.isCorrect ? 'ring-2 ring-green-500' : 'ring-2 ring-red-500'
          : 'focus:ring-2 focus:ring-blue-500';
        const feedbackButtonClass = yearGuessFeedback
          ? guessFeedback.isCorrect ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
          : 'bg-blue-600 hover:bg-blue-700';

        const isSuccessorMode = gameMode === 'pm';

        return (
          <div className={`w-full max-w-5xl mx-auto px-3 sm:px-4 flex flex-col items-center min-h-[calc(100vh-8px)] ${
            isSuccessorMode
              ? 'pt-14 sm:pt-16 pb-8 justify-start'
              : 'pt-11 sm:pt-14 pb-1 sm:pb-2 justify-center'
          }`}>
            <Scoreboard 
              score={score} 
              incorrect={(gameState === 'feedback' ? currentRound + 1 : currentRound) - score} 
              round={currentRound + 1} 
              totalRounds={totalRounds} 
              timeLeft={timeLeft}
              roundDuration={eraConfig.roundDuration}
              isAdmin={isAdmin}
              soundEnabled={soundEnabled}
              onToggleSound={handleToggleSound}
            />
            <div className={`w-full flex flex-col items-center ${
              isSuccessorMode
                ? 'justify-start gap-3.5 sm:gap-5 mt-1 sm:mt-2'
                : 'sm:flex-row sm:items-center sm:justify-center gap-2 sm:gap-4 md:gap-6 my-auto'
            }`}>
              {(gameMode !== 'fact' || gameState !== 'playing') && (
                <div className={`w-full flex-shrink-0 animate-fade-in ${
                  isSuccessorMode
                    ? 'max-w-[235px] sm:max-w-[270px] md:max-w-[290px] mx-auto'
                    : 'max-w-[190px] sm:max-w-[220px] mx-auto sm:mx-0'
                }`}>
                  <PrimeMinisterCard 
                    primeMinister={currentPM} 
                    showTerm={gameState === 'feedback' || isAdmin} 
                    isAdmin={isAdmin} 
                    onShowCareerTree={gameState === 'feedback' ? handleShowCareerTree : undefined} 
                    onLearnMore={gameState === 'feedback' ? handleLearnMore : undefined} 
                    compact={!isSuccessorMode}
                    featured={isSuccessorMode}
                    showButtons={gameState !== 'feedback'}
                  />
                </div>
              )}

              <div className={`w-full ${
                gameMode === 'fact' && gameState === 'playing'
                  ? 'max-w-xl mx-auto'
                  : isSuccessorMode
                    ? 'max-w-md sm:max-w-xl mx-auto min-h-[260px] sm:min-h-[290px]'
                    : 'sm:max-w-md md:max-w-lg'
              }`}>
                {gameState === 'feedback' && lastGuess ? (
                  <Feedback
                    lastGuess={lastGuess}
                    onNext={nextRound}
                    isLastRound={currentRound + 1 >= totalRounds}
                    primeMinister={currentPM}
                    onLearnMore={handleLearnMore}
                    onShowCareerTree={handleShowCareerTree}
                    allPMs={allPMsData}
                    onStop={() => setGameState('start')}
                    expanded={isSuccessorMode}
                  />
                ) : (
                   <div className={`${isSuccessorMode ? 'p-3 sm:p-4' : 'p-2 sm:p-3.5'} bg-slate-800/60 rounded-xl border border-slate-700/60 animate-fade-in-up`}>
                    {gameMode === 'year' ? (
                        <form onSubmit={(e) => { e.preventDefault(); const parsed = parseInt(typedYear, 10); if (!Number.isNaN(parsed)) handleYearGuess(parsed); }} className="flex flex-row items-center gap-2 w-full">
                            <input
                              key={`year-input-${currentRound}`}
                              type="number"
                              min={eraConfig.timelineStart}
                              max={eraConfig.timelineEnd}
                              value={typedYear}
                              onChange={(e) => setTypedYear(e.target.value)}
                              placeholder={`${eraConfig.timelineStart}–${eraConfig.timelineEnd}`}
                              disabled={!!guessFeedback}
                              className={`bg-slate-700/50 border border-slate-600 rounded-lg px-2.5 sm:px-3 py-1.5 sm:py-2 text-white text-xs sm:text-base flex-grow text-center focus:outline-none transition-all ${feedbackInputClass}`}
                            />
                            <button type="submit" disabled={!!guessFeedback || !typedYear.trim()} className={`px-3 sm:px-5 py-1.5 sm:py-2 text-white font-bold text-xs sm:text-sm rounded-lg transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed ${feedbackButtonClass}`}>{t('timeline.submit')}</button>
                        </form>
                    ) : gameMode === 'pm' ? (
                        <NextPMGuesser key={`next-pm-${currentRound}`} pms={successorCandidates} onSubmit={handlePMGuess} disabled={gameState === 'feedback'} feedback={guessFeedback} />
                    ) : (
                      <FactGuesser primeMinister={currentPM} allPMs={allPMsData} selectedEra={selectedEra} onSubmit={handleFactGuess} disabled={gameState === 'feedback' || isAnyModalOpen} feedback={guessFeedback} />
                    )}
                   </div>
                )}
              </div>
            </div>
            {gameMode === 'year' && (
              <div className="w-full max-w-4xl mt-1 sm:mt-2">
                 <Timeline
                   onGuess={(year) => handleYearGuess(year)}
                   disabled={gameState === 'feedback' || isAdmin || !!guessFeedback}
                   lastGuess={lastGuess?.type === 'year' ? lastGuess : null}
                   startYear={eraConfig.timelineStart}
                   endYear={eraConfig.timelineEnd}
                   yearTolerance={eraConfig.yearTolerance}
                   tickInterval={eraConfig.tickInterval}
                   selectedEra={selectedEra}
                 />
              </div>
            )}
          </div>
        );
      }
      default: return null;
    }
  };

  const currentPM = isAdmin ? allPMsData[adminViewIndex] : primeMinisters[currentRound];
  const currentEra = useMemo(() => {
    if (selectedEra !== 'all' && eraConfig.era) return eraConfig.era;
    return currentPM ? getEraForTermStart(currentPM.termStart) : null;
  }, [currentPM, selectedEra, eraConfig.era]);

  return (
    <main className="min-h-screen w-full text-white font-sans flex flex-col items-center justify-center overflow-x-hidden">
      <DynamicBackground era={gameState === 'start' || gameState === 'end' ? (selectedEra !== 'all' ? eraConfig.era : null) : currentEra} />
      {showConfetti && <Confetti />}
      {renderGameScreen()}
      <InstructionsModal isOpen={isInstructionsOpen} onClose={() => setIsInstructionsOpen(false)} />
      <ProgressModal
        isOpen={isProgressOpen}
        onClose={() => setIsProgressOpen(false)}
        progress={progress}
        allPMs={allPMsData}
        onSelectEra={setSelectedEra}
        onResetProgress={handleResetProgress}
      />
      <RAGModal 
        isOpen={isRagModalOpen} 
        isLoading={isRagLoading} 
        content={ragContent} 
        sources={ragSources} 
        onClose={() => setIsRagModalOpen(false)} 
        onOpenCareerTree={selectedDetailedPM ? () => {
          setIsRagModalOpen(false);
          setSelectedCareerPM(selectedDetailedPM);
        } : undefined}
      />
      {selectedCareerPM && (
        <CareerTreeModal 
          key={selectedCareerPM.id}
          primeMinister={selectedCareerPM} 
          isOpen={!!selectedCareerPM} 
          onClose={() => setSelectedCareerPM(null)} 
        />
      )}
    </main>
  );
};

export default App;
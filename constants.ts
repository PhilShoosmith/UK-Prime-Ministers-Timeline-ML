export const ROUNDS_PER_GAME = 10;
export const YEAR_TOLERANCE = 2; // Guesses within this many years are correct (Full Timeline)
export const TIMELINE_START_YEAR = 1700;
export const TIMELINE_END_YEAR = 2030;
export const ROUND_DURATION_SECONDS = 30;

export interface PoliticalEra {
  name: string;
  start: number;
  end: number;
  timelineStart: number;
  timelineEnd: number;
  roundDuration: number;
  yearTolerance: number;
  tickInterval: number;
  color: string;
  textColor: string;
  borderColor: string;
  hoverBorder: string;
  timelineColor: string;
  barColor: string;
}

export const POLITICAL_ERAS: PoliticalEra[] = [
  {
    name: 'Whig Ascendancy',
    start: 1721,
    end: 1783,
    timelineStart: 1720,
    timelineEnd: 1785,
    roundDuration: 20,
    yearTolerance: 1,
    tickInterval: 10,
    color: 'bg-green-900/50',
    textColor: 'text-green-300',
    borderColor: 'border-green-700',
    hoverBorder: 'hover:border-green-700',
    timelineColor: 'bg-green-600',
    barColor: 'bg-green-500',
  },
  {
    name: 'Pitt & The Wars',
    start: 1783,
    end: 1830,
    timelineStart: 1780,
    timelineEnd: 1832,
    roundDuration: 20,
    yearTolerance: 1,
    tickInterval: 10,
    color: 'bg-sky-900/50',
    textColor: 'text-sky-300',
    borderColor: 'border-sky-700',
    hoverBorder: 'hover:border-sky-700',
    timelineColor: 'bg-sky-600',
    barColor: 'bg-sky-500',
  },
  {
    name: 'Victorian Reform',
    start: 1830,
    end: 1902,
    timelineStart: 1830,
    timelineEnd: 1905,
    roundDuration: 25,
    yearTolerance: 1,
    tickInterval: 10,
    color: 'bg-purple-900/50',
    textColor: 'text-purple-300',
    borderColor: 'border-purple-700',
    hoverBorder: 'hover:border-purple-700',
    timelineColor: 'bg-purple-600',
    barColor: 'bg-purple-500',
  },
  {
    name: 'World Wars & Consensus',
    start: 1902,
    end: 1979,
    timelineStart: 1900,
    timelineEnd: 1980,
    roundDuration: 25,
    yearTolerance: 1,
    tickInterval: 10,
    color: 'bg-yellow-900/50',
    textColor: 'text-yellow-300',
    borderColor: 'border-yellow-700',
    hoverBorder: 'hover:border-yellow-700',
    timelineColor: 'bg-yellow-600',
    barColor: 'bg-yellow-500',
  },
  {
    name: 'Modern Politics',
    start: 1979,
    end: 2030,
    timelineStart: 1975,
    timelineEnd: 2030,
    roundDuration: 20,
    yearTolerance: 1,
    tickInterval: 10,
    color: 'bg-red-900/50',
    textColor: 'text-red-300',
    borderColor: 'border-red-700',
    hoverBorder: 'hover:border-red-700',
    timelineColor: 'bg-red-600',
    barColor: 'bg-red-500',
  },
];

export interface EraRulesConfig {
  eraKey: string; // 'all' or PoliticalEra['name']
  era: PoliticalEra | null;
  timelineStart: number;
  timelineEnd: number;
  roundDuration: number;
  yearTolerance: number;
  tickInterval: number;
}

export const getEraForTermStart = (termStart: number): PoliticalEra => {
  for (let i = 0; i < POLITICAL_ERAS.length; i++) {
    const era = POLITICAL_ERAS[i];
    const isLast = i === POLITICAL_ERAS.length - 1;
    if (isLast ? termStart >= era.start && termStart <= era.end : termStart >= era.start && termStart < era.end) {
      return era;
    }
  }
  return POLITICAL_ERAS[POLITICAL_ERAS.length - 1];
};

export const getEraRulesConfig = (selectedEra: string): EraRulesConfig => {
  if (selectedEra === 'all') {
    return {
      eraKey: 'all',
      era: null,
      timelineStart: TIMELINE_START_YEAR,
      timelineEnd: TIMELINE_END_YEAR,
      roundDuration: ROUND_DURATION_SECONDS,
      yearTolerance: YEAR_TOLERANCE,
      tickInterval: 100,
    };
  }
  const found = POLITICAL_ERAS.find(e => e.name === selectedEra) || null;
  if (!found) {
    return {
      eraKey: 'all',
      era: null,
      timelineStart: TIMELINE_START_YEAR,
      timelineEnd: TIMELINE_END_YEAR,
      roundDuration: ROUND_DURATION_SECONDS,
      yearTolerance: YEAR_TOLERANCE,
      tickInterval: 100,
    };
  }
  return {
    eraKey: found.name,
    era: found,
    timelineStart: found.timelineStart,
    timelineEnd: found.timelineEnd,
    roundDuration: found.roundDuration,
    yearTolerance: found.yearTolerance,
    tickInterval: found.tickInterval,
  };
};

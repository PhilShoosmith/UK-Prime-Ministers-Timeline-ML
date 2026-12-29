import React, { useState, useMemo, useEffect } from 'react';
import { PrimeMinister } from '../types';
import { pmCareerTrees, CareerNode } from '../data/pmCareerTrees';
import { tenureHighlightsData } from '../data/tenureHighlightsData';
import ukMonarchsImg from '../src/assets/images/uk_monarchs_emblem_1791304873815.jpg';
import frenchRulersImg from '../src/assets/images/french_rulers_emblem_1791304901311.jpg';
import usPresidentsImg from '../src/assets/images/us_presidents_emblem_1791304921371.jpg';
import { 
  GraduationCap, 
  Briefcase, 
  Landmark, 
  Layers, 
  Scale, 
  Crown, 
  Globe, 
  X, 
  Calendar, 
  Building2, 
  Award,
  Sparkles
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import { 
  getLocalizedCareerData, 
  getLocalizedTenureHighlights, 
  getLocalizedPMName 
} from '../services/careerLocalizationService';

interface CareerTreeModalProps {
  primeMinister: PrimeMinister | null;
  isOpen: boolean;
  onClose: () => void;
}

type FilterCategory = 'all' | 'education' | 'cabinet' | 'pm';

const categoryConfig: Record<CareerNode['category'], {
  label: string;
  badgeClass: string;
  borderClass: string;
  iconBg: string;
  icon: React.ReactNode;
}> = {
  education: {
    label: 'Education',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    borderClass: 'border-emerald-500/40 hover:border-emerald-400',
    iconBg: 'bg-emerald-600',
    icon: <GraduationCap className="w-4 h-4 text-white" />
  },
  early_career: {
    label: 'Early Career',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    borderClass: 'border-cyan-500/40 hover:border-cyan-400',
    iconBg: 'bg-cyan-600',
    icon: <Briefcase className="w-4 h-4 text-white" />
  },
  parliament: {
    label: 'Parliament',
    badgeClass: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    borderClass: 'border-blue-500/40 hover:border-blue-400',
    iconBg: 'bg-blue-600',
    icon: <Landmark className="w-4 h-4 text-white" />
  },
  junior_minister: {
    label: 'Junior Ministry',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    borderClass: 'border-amber-500/40 hover:border-amber-400',
    iconBg: 'bg-amber-600',
    icon: <Layers className="w-4 h-4 text-white" />
  },
  cabinet: {
    label: 'Cabinet',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    borderClass: 'border-purple-500/40 hover:border-purple-400',
    iconBg: 'bg-purple-600',
    icon: <Scale className="w-4 h-4 text-white" />
  },
  great_office: {
    label: 'Great Office of State',
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/40 font-semibold',
    borderClass: 'border-rose-500/60 shadow-[0_0_15px_rgba(244,63,94,0.15)] hover:border-rose-400',
    iconBg: 'bg-rose-600 ring-2 ring-rose-300/40',
    icon: <Award className="w-4 h-4 text-white" />
  },
  prime_minister: {
    label: 'Prime Minister',
    badgeClass: 'bg-amber-400/25 text-yellow-300 border-yellow-400/50 font-bold',
    borderClass: 'border-yellow-400/70 shadow-[0_0_20px_rgba(250,204,21,0.2)] bg-gradient-to-r from-yellow-950/30 via-slate-800 to-amber-950/20 hover:border-yellow-300',
    iconBg: 'bg-gradient-to-tr from-amber-600 to-yellow-400 ring-4 ring-yellow-400/30',
    icon: <Crown className="w-5 h-5 text-slate-950" />
  },
  post_premiership: {
    label: 'Post-Premiership',
    badgeClass: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
    borderClass: 'border-slate-600 hover:border-slate-500',
    iconBg: 'bg-slate-600',
    icon: <Globe className="w-4 h-4 text-white" />
  }
};

const getPartyStyles = (party: string) => {
  const lower = party.toLowerCase();
  if (lower.includes('conservative')) return { badge: 'bg-blue-600/20 text-blue-300 border-blue-500/40', dot: 'bg-blue-400' };
  if (lower.includes('labour')) return { badge: 'bg-red-600/20 text-red-300 border-red-500/40', dot: 'bg-red-400' };
  if (lower.includes('liberal') || lower.includes('whig')) return { badge: 'bg-amber-600/20 text-amber-300 border-amber-500/40', dot: 'bg-amber-400' };
  if (lower.includes('tory') || lower.includes('peelite')) return { badge: 'bg-sky-600/20 text-sky-300 border-sky-500/40', dot: 'bg-sky-400' };
  return { badge: 'bg-slate-700 text-slate-300 border-slate-600', dot: 'bg-slate-400' };
};

export const CareerTreeModal: React.FC<CareerTreeModalProps> = ({
  primeMinister,
  isOpen,
  onClose
}) => {
  const [filter, setFilter] = useState<FilterCategory>('all');
  const { language, t } = useLanguage();

  const rawCareerData = useMemo(() => {
    if (!primeMinister) return null;
    return pmCareerTrees[primeMinister.id] || {
      pmId: primeMinister.id,
      name: primeMinister.name,
      educationSummary: {
        school: 'Historical records',
        higherEducation: 'University studies',
        qualifications: 'Statesman'
      },
      milestones: {
        firstElectedYear: primeMinister.termStart,
        yearsToNo10: 'Years of public service',
        highestPriorOffice: 'Cabinet Minister'
      },
      nodes: [
        {
          id: 'fallback-pm',
          category: 'prime_minister',
          role: 'Prime Minister of the United Kingdom',
          institutionOrDept: '10 Downing Street',
          years: `${primeMinister.termStart}–${primeMinister.termEnd ?? 'Present'}`,
          description: primeMinister.context,
          isMilestone: true
        }
      ]
    };
  }, [primeMinister]);

  const careerData = useMemo(() => {
    if (!rawCareerData) return null;
    return getLocalizedCareerData(rawCareerData, language);
  }, [rawCareerData, language]);

  const filteredNodes = useMemo(() => {
    if (!careerData) return [];
    if (filter === 'all') return careerData.nodes;
    if (filter === 'education') return careerData.nodes.filter(n => n.category === 'education');
    if (filter === 'cabinet') return careerData.nodes.filter(n => ['cabinet', 'great_office', 'junior_minister'].includes(n.category));
    if (filter === 'pm') return careerData.nodes.filter(n => n.category === 'prime_minister');
    return careerData.nodes;
  }, [careerData, filter]);

  const rawTenureHighlights = useMemo(() => {
    if (!primeMinister) return null;
    return tenureHighlightsData[primeMinister.id] || null;
  }, [primeMinister]);

  const tenureHighlights = useMemo(() => {
    if (!rawTenureHighlights) return null;
    return getLocalizedTenureHighlights(rawTenureHighlights, language);
  }, [rawTenureHighlights, language]);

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

  if (!isOpen || !primeMinister || !careerData) return null;

  const partyStyle = getPartyStyles(primeMinister.party);

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-[110] flex items-center justify-center p-3 sm:p-5 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="career-tree-title"
    >
      <div 
        className="bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-scale-in"
        onClick={e => e.stopPropagation()}
      >
        {/* Header with portrait and metadata */}
        <header className="p-4 sm:p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700/80 relative flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-full transition-colors focus:outline-none"
            aria-label={t('rag.close')}
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-row items-center gap-3.5 sm:gap-6 pr-8 sm:pr-10">
            {primeMinister.imageUrl ? (
              <img 
                src={primeMinister.imageUrl} 
                alt={getLocalizedPMName(primeMinister.name, language)}
                className="w-16 h-20 sm:w-24 sm:h-28 object-cover rounded-xl shadow-lg border-2 border-slate-600 flex-shrink-0"
                loading="lazy"
              />
            ) : (
              <div className="w-16 h-20 sm:w-24 sm:h-28 bg-slate-800 border-2 border-slate-700 rounded-xl flex items-center justify-center text-slate-400 text-xs text-center p-2 flex-shrink-0">
                {t('career.noPortrait')}
              </div>
            )}

            <div className="flex-grow min-w-0 flex flex-col justify-center">
              {/* Line above metadata */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold border ${partyStyle.badge}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${partyStyle.dot}`} />
                  {t(`party.${primeMinister.party.toLowerCase()}`) || primeMinister.party}
                </span>
                <span className="text-[10px] sm:text-xs font-mono text-amber-300/90 bg-amber-950/40 border border-amber-600/30 px-2 sm:px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <Calendar className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-amber-400" />
                  {primeMinister.termStart} – {primeMinister.termEnd ?? t('pmCard.present')}
                </span>
              </div>

              {/* Line above PM Name */}
              <div className="border-t border-slate-700/80 my-1 sm:my-1.5 w-full" />

              {/* PM Name */}
              <h2 id="career-tree-title" className="text-lg sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight truncate">
                {getLocalizedPMName(primeMinister.name, language)}
              </h2>

              {/* Line below PM Name */}
              <div className="border-b border-slate-700/80 my-1 sm:my-1.5 w-full" />

              {/* Line below subtitle */}
              <p className="text-xs sm:text-sm text-slate-400 flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 inline flex-shrink-0" />
                <span className="text-amber-200/90 font-medium truncate">{t('career.subtitle')}</span>
              </p>
            </div>
          </div>

          {/* Quick Stat Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mt-4 pt-4 border-t border-slate-700/60">
            <div className="bg-slate-800/80 rounded-lg p-2.5 border border-slate-700/50">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-emerald-400" /> {t('career.school')}
              </span>
              <p className="text-xs sm:text-sm font-semibold text-slate-200 mt-0.5 truncate" title={careerData.educationSummary.school}>
                {careerData.educationSummary.school}
              </p>
            </div>

            <div className="bg-slate-800/80 rounded-lg p-2.5 border border-slate-700/50">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-emerald-400" /> {t('career.higherEducation')}
              </span>
              <p className="text-xs sm:text-sm font-semibold text-slate-200 mt-0.5 truncate" title={careerData.educationSummary.higherEducation}>
                {careerData.educationSummary.higherEducation}
              </p>
            </div>

            <div className="bg-slate-800/80 rounded-lg p-2.5 border border-slate-700/50">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block flex items-center gap-1">
                <Landmark className="w-3.5 h-3.5 text-blue-400" /> {t('career.firstElected')}
              </span>
              <p className="text-xs sm:text-sm font-semibold text-slate-200 mt-0.5">
                {careerData.milestones.firstElectedYear 
                  ? t('career.year').replace('{year}', String(careerData.milestones.firstElectedYear)) 
                  : t('career.notApplicable')}
              </p>
            </div>

            <div className="bg-slate-800/80 rounded-lg p-2.5 border border-slate-700/50">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-rose-400" /> {t('career.priorOffice')}
              </span>
              <p className="text-xs sm:text-sm font-semibold text-slate-200 mt-0.5 truncate" title={careerData.milestones.highestPriorOffice}>
                {careerData.milestones.highestPriorOffice || t('career.backbencher')}
              </p>
            </div>
          </div>
        </header>

        {/* Filter Bar */}
        <div className="px-4 sm:px-6 py-2.5 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2 flex-shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto py-1">
            <span className="text-xs text-slate-400 mr-1 hidden sm:inline">{t('career.filterLabel')}</span>
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                filter === 'all' 
                  ? 'bg-blue-600 text-white shadow-sm' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
              }`}
            >
              {t('career.allStages').replace('{count}', String(careerData.nodes.length))}
            </button>
            <button
              onClick={() => setFilter('education')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1 ${
                filter === 'education' 
                  ? 'bg-emerald-600 text-white shadow-sm' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" /> {t('career.filterEducation')}
            </button>
            <button
              onClick={() => setFilter('cabinet')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1 ${
                filter === 'cabinet' 
                  ? 'bg-purple-600 text-white shadow-sm' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
              }`}
            >
              <Scale className="w-3.5 h-3.5" /> {t('career.filterCabinet')}
            </button>
            <button
              onClick={() => setFilter('pm')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1 ${
                filter === 'pm' 
                  ? 'bg-amber-600 text-white shadow-sm' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
              }`}
            >
              <Crown className="w-3.5 h-3.5" /> {t('career.filterPM')}
            </button>
          </div>

          <span className="text-xs text-slate-500 italic hidden sm:block">
            {t('career.progressionSubtitle')}
          </span>
        </div>

        {/* Career Tree Flow */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-grow bg-slate-900/60 custom-scrollbar">
          <div className="relative pl-6 sm:pl-10 space-y-6 sm:space-y-8">
            {/* Vertical connecting trunk line */}
            <div className="absolute left-[15px] sm:left-[23px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-emerald-500 via-blue-500 to-yellow-500 opacity-60" />

            {filteredNodes.map((node) => {
              const config = categoryConfig[node.category] || categoryConfig.parliament;
              const isPM = node.category === 'prime_minister';

              return (
                <div key={node.id} className="relative group">
                  {/* Tree branch connector dot/icon */}
                  <div className={`absolute -left-[23px] sm:-left-[31px] top-3.5 w-8 h-8 rounded-full ${config.iconBg} flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 z-10`}>
                    {config.icon}
                  </div>

                  {/* Career Node Card */}
                  <div className={`bg-slate-800/90 rounded-xl p-4 sm:p-5 border transition-all duration-300 ml-4 sm:ml-6 ${config.borderClass}`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${config.badgeClass}`}>
                          {t(`career.cat.${node.category}` as keyof typeof translations['en'])}
                        </span>
                        {node.institutionOrDept && (
                          <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                            <Building2 className="w-3 h-3 text-slate-500" />
                            {node.institutionOrDept}
                          </span>
                        )}
                      </div>

                      <span className="text-xs font-mono text-amber-300/80 bg-slate-900/60 px-2.5 py-0.5 rounded-md border border-slate-700/60 w-fit">
                        {node.years}
                      </span>
                    </div>

                    <h3 className={`text-base sm:text-lg font-bold ${isPM ? 'text-yellow-300 flex items-center gap-2' : 'text-white'}`}>
                      {node.role}
                      {isPM && <Sparkles className="w-4 h-4 text-yellow-400 inline" />}
                    </h3>

                    <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                      {node.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Section at the end: Tenure Highlights */}
          {tenureHighlights && (
            <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-slate-700/80">
              {/* Section Header */}
              <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500/20 via-yellow-500/20 to-amber-500/10 border border-amber-400/40 text-amber-300 shadow-sm mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>{t('career.tenureHighlights')}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-200 to-amber-400 tracking-tight">
                    {t('career.tenureHighlights')}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    {t('career.tenureHighlightsSubtitle')} ({primeMinister.termStart}–{primeMinister.termEnd ?? t('pmCard.present')})
                  </p>
                </div>

                <div className="text-xs font-mono text-amber-300/80 bg-slate-800/90 border border-slate-700/80 px-3 py-1.5 rounded-lg flex items-center gap-2 self-start sm:self-auto shadow-sm">
                  <Crown className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t('career.no10DowningStreet')}</span>
                </div>
              </div>

              {/* Part 1: Key Highlights during period in office */}
              <div className="mb-8">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]"></span>
                  <span>{t('career.keyHighlights')}</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  {tenureHighlights.highlights.map((item, idx) => (
                    <div 
                      key={idx}
                      className="bg-gradient-to-br from-slate-800/95 to-slate-800/70 border border-slate-700/80 hover:border-amber-400/50 rounded-xl p-3.5 sm:p-4 transition-all duration-300 shadow-md group"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-mono font-semibold text-amber-300 bg-amber-950/60 border border-amber-500/30 px-2 py-0.5 rounded">
                          {item.yearOrSpan || `Point ${idx + 1}`}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                          {t('career.keyMilestone')}
                        </span>
                      </div>
                      <h5 className="text-sm sm:text-base font-bold text-white group-hover:text-yellow-200 transition-colors">
                        {item.title}
                      </h5>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Part 2: Who was in power at that time (UK Monarchs, US Presidents, French Rulers) */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.6)]"></span>
                  <span>{t('career.contemporariesInPower')}</span>
                  <span className="text-xs font-normal text-slate-400 normal-case hidden sm:inline">
                    {t('career.contemporariesDesc')}
                  </span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
                  {/* UK Monarchs Card */}
                  <div className="bg-slate-800/85 border border-amber-500/30 hover:border-amber-400/60 rounded-xl p-4 shadow-lg flex flex-col transition-all">
                    <div className="flex items-center gap-2.5 pb-3 border-b border-slate-700/70 mb-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-amber-400/90 shadow-md flex-shrink-0 bg-slate-900">
                        <img 
                          src={ukMonarchsImg} 
                          alt={t('career.ukMonarchs')} 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-amber-200 flex items-center gap-1.5">
                          <span>🇬🇧</span>
                          <span>{t('career.ukMonarchs')}</span>
                        </h5>
                        <span className="text-[11px] text-slate-400">{t('career.onBritishThrone')}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 flex-grow">
                      {tenureHighlights.contemporaries.ukMonarchs.map((monarch, idx) => (
                        <li key={idx} className="bg-slate-900/60 rounded-lg p-2.5 border border-slate-700/50">
                          <div className="flex items-baseline justify-between gap-1 flex-wrap">
                            <span className="text-xs sm:text-sm font-bold text-white">
                              {monarch.name}
                            </span>
                            <span className="text-[11px] font-mono text-amber-300/80">
                              {monarch.reignOrTerm}
                            </span>
                          </div>
                          {monarch.roleTitle && (
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              {monarch.roleTitle}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* US Presidents Card */}
                  <div className="bg-slate-800/85 border border-blue-500/30 hover:border-blue-400/60 rounded-xl p-4 shadow-lg flex flex-col transition-all">
                    <div className="flex items-center gap-2.5 pb-3 border-b border-slate-700/70 mb-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-400/90 shadow-md flex-shrink-0 bg-slate-900">
                        <img 
                          src={usPresidentsImg} 
                          alt={t('career.usPresidents')} 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-sky-200 flex items-center gap-1.5">
                          <span>🇺🇸</span>
                          <span>{t('career.usPresidents')}</span>
                        </h5>
                        <span className="text-[11px] text-slate-400">{t('career.inWhiteHouse')}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 flex-grow">
                      {tenureHighlights.contemporaries.usPresidents.map((pres, idx) => (
                        <li key={idx} className="bg-slate-900/60 rounded-lg p-2.5 border border-slate-700/50">
                          <div className="flex items-baseline justify-between gap-1 flex-wrap">
                            <span className="text-xs sm:text-sm font-bold text-white">
                              {pres.name}
                            </span>
                            <span className="text-[11px] font-mono text-sky-300/80">
                              {pres.reignOrTerm}
                            </span>
                          </div>
                          {pres.roleTitle && (
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              {pres.roleTitle}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* French Rulers Card */}
                  <div className="bg-slate-800/85 border border-indigo-500/30 hover:border-indigo-400/60 rounded-xl p-4 shadow-lg flex flex-col transition-all">
                    <div className="flex items-center gap-2.5 pb-3 border-b border-slate-700/70 mb-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-indigo-400/90 shadow-md flex-shrink-0 bg-slate-900">
                        <img 
                          src={frenchRulersImg} 
                          alt={t('career.frenchRulers')} 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-indigo-200 flex items-center gap-1.5">
                          <span>🇫🇷</span>
                          <span>{t('career.frenchRulers')}</span>
                        </h5>
                        <span className="text-[11px] text-slate-400">{t('career.stateLeadership')}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 flex-grow">
                      {tenureHighlights.contemporaries.frenchRulers.map((french, idx) => (
                        <li key={idx} className="bg-slate-900/60 rounded-lg p-2.5 border border-slate-700/50">
                          <div className="flex items-baseline justify-between gap-1 flex-wrap">
                            <span className="text-xs sm:text-sm font-bold text-white">
                              {french.name}
                            </span>
                            <span className="text-[11px] font-mono text-indigo-300/80">
                              {french.reignOrTerm}
                            </span>
                          </div>
                          {french.roleTitle && (
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              {french.roleTitle}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="p-3 sm:p-4 bg-slate-950/80 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400 flex-shrink-0">
          <div className="flex items-center gap-1.5 text-slate-400">
            <span className="font-semibold text-slate-200">
              {t('career.careerTreeOf').replace('{name}', getLocalizedPMName(primeMinister.name, language))}
            </span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium transition-colors"
          >
            {t('career.done')}
          </button>
        </footer>
      </div>
    </div>
  );
};

export default CareerTreeModal;

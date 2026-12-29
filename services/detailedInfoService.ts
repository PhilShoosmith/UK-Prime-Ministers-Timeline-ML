import { PrimeMinister } from '../types';
import { pmCareerTrees } from '../data/pmCareerTrees';
import { getEraForTermStart } from '../constants';

export interface GroundingSource {
  title: string;
  uri: string;
  publisher?: string;
  category?: string;
}

export interface DetailedPMContent {
  title: string;
  imageUrl?: string;
  party: string;
  termStart: number;
  termEnd: number | null;
  eraName: string;
  text: string;
  education?: {
    school?: string;
    higherEducation?: string;
    qualifications?: string;
  };
  milestones?: {
    firstElectedYear?: number | string;
    firstCabinetYear?: number | string;
    yearsToNo10?: string;
    highestPriorOffice?: string;
  };
  careerHighlights: { role: string; years: string; description: string }[];
  sources: GroundingSource[];
}

export function getSourcesForPM(pm: PrimeMinister): GroundingSource[] {
  const encodedName = encodeURIComponent(pm.name.replace(/ /g, '_'));

  const govSlugMap: Record<number, string> = {
    1: 'robert-walpole',
    2: 'william-pitt-1st-earl-of-chatham',
    3: 'frederick-north',
    4: 'william-pitt-the-younger',
    5: 'spencer-perceval',
    6: 'robert-banks-jenkinson-2nd-earl-of-liverpool',
    7: 'arthur-wellesley-1st-duke-of-wellington',
    8: 'charles-grey-2nd-earl-grey',
    9: 'robert-peel',
    10: 'william-lamb-2nd-viscount-melbourne',
    11: 'henry-john-temple-3rd-viscount-palmerston',
    12: 'benjamin-disraeli-earl-of-beaconsfield',
    13: 'william-ewart-gladstone',
    14: 'robert-gascoyne-cecil-3rd-marquess-of-salisbury',
    15: 'herbert-henry-asquith',
    16: 'david-lloyd-george',
    17: 'neville-chamberlain',
    18: 'winston-churchill',
    19: 'clement-attlee',
    20: 'harold-macmillan',
    21: 'harold-wilson',
    22: 'edward-heath',
    23: 'james-callaghan',
    24: 'margaret-thatcher',
    25: 'john-major',
    26: 'tony-blair',
    27: 'gordon-brown',
    28: 'david-cameron',
    29: 'theresa-may',
    30: 'boris-johnson',
    31: 'liz-truss',
    32: 'rishi-sunak',
    33: 'keir-starmer',
    35: 'spencer-compton-1st-earl-of-wilmington',
    36: 'henry-pelham',
    37: 'thomas-pelham-holles-1st-duke-of-newcastle',
    38: 'william-cavendish-duke-of-devonshire',
    39: 'john-stuart-3rd-earl-of-bute',
    40: 'george-grenville',
    41: 'charles-watson-wentworth-2nd-marquess-of-rockingham',
    42: 'augustus-henry-fitzroy-3rd-duke-of-grafton',
    43: 'william-petty-2nd-earl-of-shelburne',
    44: 'william-cavendish-bentinck-duke-of-portland',
    45: 'henry-addington-1st-viscount-sidmouth',
    46: 'william-wyndham-grenville-1st-baron-grenville',
    47: 'george-canning',
    48: 'frederick-robinson-viscount-goderich',
    49: 'lord-john-russell-1st-earl-russell',
    50: 'edward-smith-stanley-14th-earl-of-derby',
    51: 'george-hamilton-gordon-earl-of-aberdeen',
    52: 'archibald-primrose-5th-earl-of-rosebery',
    53: 'arthur-james-balfour',
    54: 'sir-henry-campbell-bannerman',
    55: 'andrew-bonar-law',
    56: 'stanley-baldwin',
    57: 'james-ramsay-macdonald',
    58: 'sir-anthony-eden',
    59: 'sir-alec-douglas-home',
  };

  const govSlug = govSlugMap[pm.id];
  const govUrl = govSlug
    ? `https://www.gov.uk/government/history/past-prime-ministers/${govSlug}`
    : 'https://www.gov.uk/government/history/past-prime-ministers';

  const sources: GroundingSource[] = [
    {
      title: `GOV.UK Past Prime Ministers: ${pm.name}`,
      uri: govUrl,
      publisher: 'gov.uk',
      category: 'Official Government Archive',
    },
    {
      title: `UK Parliament Official Records: ${pm.name}`,
      uri: pm.id === 34 
        ? 'https://members.parliament.uk/member/1435/career'
        : 'https://www.parliament.uk/about/living-heritage/building/palace/parliament-commons/prime-ministers/',
      publisher: 'parliament.uk',
      category: 'Parliamentary & Legislative Records',
    },
    {
      title: `Encyclopaedia Britannica: ${pm.name}`,
      uri: `https://www.britannica.com/search?query=${encodeURIComponent(pm.name)}`,
      publisher: 'britannica.com',
      category: 'Historical Reference Encyclopedia',
    },
    {
      title: `The National Archives (UK): State Papers & Records for ${pm.name}`,
      uri: `https://discovery.nationalarchives.gov.uk/results/r?_q=${encodeURIComponent(pm.name)}`,
      publisher: 'nationalarchives.gov.uk',
      category: 'National Historical Repository',
    },
    {
      title: `Wikipedia: ${pm.name}`,
      uri: `https://en.wikipedia.org/wiki/${encodedName}`,
      publisher: 'wikipedia.org',
      category: 'Biographical & Career Record',
    },
    {
      title: `National Portrait Gallery: Portraits of ${pm.name}`,
      uri: `https://www.npg.org.uk/collections/search/person?firstRun=true&sText=${encodeURIComponent(pm.name)}`,
      publisher: 'npg.org.uk',
      category: 'National Portrait Collection',
    },
  ];

  return sources;
}

import { Language } from '../translations';
import { 
  getLocalizedEraName, 
  getLocalizedRole, 
  getLocalizedSchool, 
  getLocalizedPriorOffice, 
  getLocalizedYearsToNo10 
} from './careerLocalizationService';

const localizedPartyMap: Record<string, Record<Language, string>> = {
  conservative: {
    en: 'Conservative Party',
    fr: 'Parti conservateur',
    ja: '保守党',
    es: 'Partido Conservador',
    zh: '保守党',
    ar: 'حزب المحافظين',
    hi: 'कंजर्वेटिव पार्टी',
  },
  labour: {
    en: 'Labour Party',
    fr: 'Parti travailliste',
    ja: '労働党',
    es: 'Partido Laborista',
    zh: '工党',
    ar: 'حزب العمال',
    hi: 'लेबर पार्टी',
  },
  liberal: {
    en: 'Liberal Party',
    fr: 'Parti libéral',
    ja: '自由党',
    es: 'Partido Liberal',
    zh: '自由党',
    ar: 'الحزب الليبرالي',
    hi: 'लिबरल पार्टी',
  },
  whig: {
    en: 'Whig Party',
    fr: 'Parti Whig',
    ja: 'ホイッグ党',
    es: 'Partido Whig',
    zh: '辉格党',
    ar: 'حزب الويغ',
    hi: 'व्हिग पार्टी',
  },
  tory: {
    en: 'Tory Party',
    fr: 'Parti Tory',
    ja: 'トーリー党',
    es: 'Partido Tory',
    zh: '托利党',
    ar: 'حزب التوري',
    hi: 'टोरी पार्टी',
  },
  peelite: {
    en: 'Peelite (Conservative Coalition)',
    fr: 'Peelite',
    ja: 'ピール派',
    es: 'Peelita',
    zh: '皮尔派',
    ar: 'البيليون',
    hi: 'पीलाइट',
  },
};

export function getDetailedPMInfo(pm: PrimeMinister, language: string): DetailedPMContent {
  const lang = (language as Language) || 'en';
  const careerData = pmCareerTrees[pm.id];
  const era = getEraForTermStart(pm.termStart);
  const rawEraName = era?.name || 'British Political History';
  const eraName = getLocalizedEraName(rawEraName, lang);

  // Primary context in selected language
  let primaryContext = pm.context;
  if (lang === 'fr' && pm.contextFr) primaryContext = pm.contextFr;
  else if (lang === 'ja' && pm.contextJa) primaryContext = pm.contextJa;
  else if (lang === 'es' && pm.contextEs) primaryContext = pm.contextEs;
  else if (lang === 'zh' && pm.contextZh) primaryContext = pm.contextZh;
  else if (lang === 'ar' && pm.contextAr) primaryContext = pm.contextAr;
  else if (lang === 'hi' && pm.contextHi) primaryContext = pm.contextHi;

  const partyKey = pm.party.toLowerCase();
  const localizedParty = localizedPartyMap[partyKey]?.[lang] || pm.party;

  const termEndStr = pm.termEnd ? `${pm.termEnd}` : (
    lang === 'fr' ? 'Présent' :
    lang === 'ja' ? '現在' :
    lang === 'es' ? 'Presente' :
    lang === 'zh' ? '至今' :
    lang === 'ar' ? 'الوقت الحاضر' :
    lang === 'hi' ? 'वर्तमान' : 'Present'
  );

  const durationNum = pm.termEnd ? pm.termEnd - pm.termStart : 0;
  const termDuration = pm.termEnd 
    ? (lang === 'fr' ? `${durationNum} an${durationNum === 1 ? '' : 's'}` :
       lang === 'ja' ? `${durationNum}年間` :
       lang === 'es' ? `${durationNum} año${durationNum === 1 ? '' : 's'}` :
       lang === 'zh' ? `${durationNum} 年` :
       lang === 'ar' ? `${durationNum} سنة` :
       lang === 'hi' ? `${durationNum} वर्ष` : `${durationNum} year${durationNum === 1 ? '' : 's'}`)
    : (lang === 'fr' ? 'En exercice' :
       lang === 'ja' ? '現職' :
       lang === 'es' ? 'Titular' :
       lang === 'zh' ? '现任' :
       lang === 'ar' ? 'في المنصب حالياً' :
       lang === 'hi' ? 'वर्तमान पदासीन' : 'Incumbent');

  // Extract top career milestone highlights localized
  const keyNodes = (careerData?.nodes || []).filter(
    n => n.category === 'cabinet' || n.category === 'great_office' || n.category === 'prime_minister' || n.isMilestone
  ).slice(0, 5);

  const careerHighlights = keyNodes.map(node => ({
    role: getLocalizedRole(node.role, lang),
    years: node.years,
    description: node.description,
  }));

  // Build comprehensive multi-paragraph narrative in the chosen language
  const paragraphs: string[] = [];

  // Paragraph 1: Overview & Tenure
  paragraphs.push(primaryContext);

  // Paragraph 2: Career Pathway & Ascent (Localized)
  if (careerData) {
    const school = careerData.educationSummary?.school ? getLocalizedSchool(careerData.educationSummary.school, lang) : '';
    const higherEdu = careerData.educationSummary?.higherEducation ? getLocalizedSchool(careerData.educationSummary.higherEducation, lang) : '';
    const eduParts: string[] = [];
    if (school && school !== 'None' && school !== 'Private Tutoring' && school !== 'Self-taught') {
      eduParts.push(school);
    }
    if (higherEdu && higherEdu !== 'None') {
      eduParts.push(higherEdu);
    }

    const firstElected = careerData.milestones.firstElectedYear;
    const firstCabinet = careerData.milestones.firstCabinetYear;
    const priorOffice = careerData.milestones.highestPriorOffice && careerData.milestones.highestPriorOffice !== 'None'
      ? getLocalizedPriorOffice(careerData.milestones.highestPriorOffice, lang)
      : '';
    const yearsToNo10 = careerData.milestones.yearsToNo10 ? getLocalizedYearsToNo10(careerData.milestones.yearsToNo10, lang) : '';

    if (lang === 'fr') {
      const eduStr = eduParts.length > 0 ? ` A suivi sa formation à ${eduParts.join(' et ')}.` : '';
      const elStr = firstElected ? ` Est entré pour la première fois au Parlement en ${firstElected}.` : '';
      const cabStr = firstCabinet ? ` A accédé au rang ministériel en ${firstCabinet}.` : '';
      const priorStr = priorOffice ? ` Avant d'accéder au 10 Downing Street, son poste le plus élevé était ${priorOffice}.` : '';
      const timeStr = yearsToNo10 ? ` Il lui a fallu environ ${yearsToNo10} entre son entrée au Parlement et sa nomination comme Premier ministre.` : '';
      paragraphs.push(`Parcours vers le 10 Downing Street : Sous l'ère ${eraName}, ${pm.name} représentait le ${localizedParty}.${eduStr}${elStr}${cabStr}${priorStr}${timeStr}`);
    } else if (lang === 'ja') {
      const eduStr = eduParts.length > 0 ? ` ${eduParts.join('および')}で教育を受けました。` : '';
      const elStr = firstElected ? ` ${firstElected}年に初当選して国会に入りました。` : '';
      const cabStr = firstCabinet ? ` ${firstCabinet}年に初入閣を果たしました。` : '';
      const priorStr = priorOffice ? ` ダウニング街10番地就任前の最高官職は${priorOffice}でした。` : '';
      const timeStr = yearsToNo10 ? ` 初当選から首相就任まで約${yearsToNo10}の歳月を要しました。` : '';
      paragraphs.push(`ダウニング街10番地への歩み：${eraName}の時代において、${pm.name}は${localizedParty}を代表しました。${eduStr}${elStr}${cabStr}${priorStr}${timeStr}`);
    } else if (lang === 'es') {
      const eduStr = eduParts.length > 0 ? ` Educado en ${eduParts.join(' y ')}.` : '';
      const elStr = firstElected ? ` Ingresó por primera vez al Parlamento en ${firstElected}.` : '';
      const cabStr = firstCabinet ? ` Alcanzó el rango de gabinete en ${firstCabinet}.` : '';
      const priorStr = priorOffice ? ` Antes de llegar al 10 de Downing Street, su cargo más alto fue ${priorOffice}.` : '';
      const timeStr = yearsToNo10 ? ` Le tomó aproximadamente ${yearsToNo10} desde que ingresó al Parlamento hasta convertirse en Primer Ministro.` : '';
      paragraphs.push(`Camino hacia el 10 de Downing Street: Durante la era de ${eraName}, ${pm.name} representó al ${localizedParty}.${eduStr}${elStr}${cabStr}${priorStr}${timeStr}`);
    } else if (lang === 'zh') {
      const eduStr = eduParts.length > 0 ? ` 先后就读于${eduParts.join('与')}。` : '';
      const elStr = firstElected ? ` 于${firstElected}年首次当选国会议员。` : '';
      const cabStr = firstCabinet ? ` 于${firstCabinet}年首次入阁。` : '';
      const priorStr = priorOffice ? ` 在出任首相之前，担任的最高官职为${priorOffice}。` : '';
      const timeStr = yearsToNo10 ? ` 从进入议会到正式入主唐宁街10号历时约${yearsToNo10}。` : '';
      paragraphs.push(`迈向唐宁街10号的历程：在${eraName}时期，${pm.name}代表${localizedParty}。${eduStr}${elStr}${cabStr}${priorStr}${timeStr}`);
    } else if (lang === 'ar') {
      const eduStr = eduParts.length > 0 ? ` تلقى تعليمه في ${eduParts.join(' و ')}.` : '';
      const elStr = firstElected ? ` دخل البرلمان لأول مرة في عام ${firstElected}.` : '';
      const cabStr = firstCabinet ? ` بلغ رتبة عضو في مجلس الوزراء في عام ${firstCabinet}.` : '';
      const priorStr = priorOffice ? ` قبل توليه منصب رئيس الوزراء في 10 داونينغ ستريت، كان أعلى منصب سابق له هو ${priorOffice}.` : '';
      const timeStr = yearsToNo10 ? ` استغرق الأمر نحو ${yearsToNo10} من دخوله البرلمان حتى أصبح رئيسًا للوزراء.` : '';
      paragraphs.push(`المسار نحو 10 داونينغ ستريت: خلال عصر ${eraName}، مثّل ${pm.name} ${localizedParty}.${eduStr}${elStr}${cabStr}${priorStr}${timeStr}`);
    } else if (lang === 'hi') {
      const eduStr = eduParts.length > 0 ? ` ${eduParts.join(' और ')} में शिक्षा प्राप्त की।` : '';
      const elStr = firstElected ? ` पहली बार ${firstElected} में संसद में प्रवेश किया।` : '';
      const cabStr = firstCabinet ? ` ${firstCabinet} में कैबिनेट रैंक हासिल किया।` : '';
      const priorStr = priorOffice ? ` 10 डाउनिंग स्ट्रीट में प्रवेश करने से पहले उनका उच्चतम पूर्व पद ${priorOffice} था।` : '';
      const timeStr = yearsToNo10 ? ` संसद में प्रवेश करने से प्रधानमंत्री बनने में उन्हें लगभग ${yearsToNo10} लगे।` : '';
      paragraphs.push(`10 डाउनिंग स्ट्रीट का मार्ग: ${eraName} युग के दौरान, ${pm.name} ने ${localizedParty} का प्रतिनिधित्व किया।${eduStr}${elStr}${cabStr}${priorStr}${timeStr}`);
    } else {
      const eduStr = eduParts.length > 0 ? ` Educated at ${eduParts.join(' and ')}.` : '';
      const elStr = firstElected ? ` First entered Parliament in ${firstElected}.` : '';
      const cabStr = firstCabinet ? ` Reached Cabinet rank in ${firstCabinet}.` : '';
      const priorStr = priorOffice ? ` Before ascending to 10 Downing Street, their highest prior office was ${priorOffice}.` : '';
      const timeStr = yearsToNo10 ? ` It took approximately ${yearsToNo10} from entering Parliament to becoming Prime Minister.` : '';
      paragraphs.push(`Pathway to 10 Downing Street: During the ${eraName} era, ${pm.name} represented the ${pm.party} party.${eduStr}${elStr}${cabStr}${priorStr}${timeStr}`);
    }
  }

  // Paragraph 3: Premiership & Legacy Summary (Localized)
  if (lang === 'fr') {
    paragraphs.push(
      `Importance Historique & Héritage : En fonction de ${pm.termStart} à ${termEndStr} (${termDuration}), ${pm.name} a joué un rôle déterminant dans l'évolution du paysage politique, de la gouvernance parlementaire et des institutions du Royaume-Uni moderne.`
    );
  } else if (lang === 'ja') {
    paragraphs.push(
      `歴史的意義と遺産：${pm.termStart}年から${termEndStr}年まで（${termDuration}）在任した${pm.name}は、現代英国の政治情勢、議会統治、および国家政策の形成において決定的な役割を果たしました。`
    );
  } else if (lang === 'es') {
    paragraphs.push(
      `Importancia Histórica y Legado: Ejerciendo desde ${pm.termStart} hasta ${termEndStr} (${termDuration}), ${pm.name} desempeñó un papel decisivo en la configuración del panorama político, la gobernanza parlamentaria y las políticas de la Gran Bretaña moderna.`
    );
  } else if (lang === 'zh') {
    paragraphs.push(
      `历史意义与政治遗产：从${pm.termStart}年到${termEndStr}年（历时${termDuration}），${pm.name}在塑造现代英国的政治格局、议会治理体系及国家政策方面发挥了决定性作用。`
    );
  } else if (lang === 'ar') {
    paragraphs.push(
      `الأهمية التاريخية والإرث السياسي: تولى المنصب من عام ${pm.termStart} إلى ${termEndStr} (${termDuration})، ولعب ${pm.name} دورًا حاسمًا في تشكيل المشهد السياسي والحكم البرلماني وسياسات بريطانيا الحديثة.`
    );
  } else if (lang === 'hi') {
    paragraphs.push(
      `ऐतिहासिक महत्व और विरासत: ${pm.termStart} से ${termEndStr} (${termDuration}) तक सेवा करते हुए, ${pm.name} ने आधुनिक ग्रेट ब्रिटेन के राजनीतिक परिदृश्य, संसदीय शासन और नीतियों को आकार देने में एक निर्णायक भूमिका निभाई।`
    );
  } else {
    paragraphs.push(
      `Historical Significance: Serving from ${pm.termStart} to ${termEndStr} (${termDuration}), ${pm.name} played a defining role in shaping the political landscape, parliamentary governance, and policies of modern Great Britain.`
    );
  }

  const sources = getSourcesForPM(pm);

  return {
    title: pm.name,
    imageUrl: pm.imageUrl,
    party: pm.party,
    termStart: pm.termStart,
    termEnd: pm.termEnd,
    eraName,
    text: paragraphs.join('\n\n'),
    education: careerData?.educationSummary ? {
      school: getLocalizedSchool(careerData.educationSummary.school, lang),
      higherEducation: getLocalizedSchool(careerData.educationSummary.higherEducation, lang),
      qualifications: careerData.educationSummary.qualifications ? getLocalizedSchool(careerData.educationSummary.qualifications, lang) : undefined,
    } : undefined,
    milestones: careerData?.milestones ? {
      firstElectedYear: careerData.milestones.firstElectedYear,
      firstCabinetYear: careerData.milestones.firstCabinetYear,
      yearsToNo10: getLocalizedYearsToNo10(careerData.milestones.yearsToNo10, lang),
      highestPriorOffice: getLocalizedPriorOffice(careerData.milestones.highestPriorOffice, lang),
    } : undefined,
    careerHighlights: careerHighlights.length > 0 ? careerHighlights : (careerData?.nodes.slice(0, 4).map(n => ({
      role: getLocalizedRole(n.role, lang),
      years: n.years,
      description: n.description
    })) || []),
    sources,
  };
}

import { Language } from '../translations';
import { GameState } from '../types';

export const SUPPORTED_LANGUAGES: Language[] = ['en', 'fr', 'ja', 'es', 'zh', 'ar', 'hi'];

export interface LocalizedFaqItem {
  question: string;
  answer: string;
}

export interface LocalizedEraItem {
  name: string;
  span: string;
  description: string;
}

export interface LocalizedSeoViewMeta {
  title: string;
  description: string;
}

export interface LocalizedSeoData {
  lang: Language;
  hreflang: string;
  ogLocale: string;
  dir: 'ltr' | 'rtl';
  languageName: string;
  siteName: string;
  title: string;
  description: string;
  keywords: string[];
  imageAlt: string;
  priceCurrency: string;
  featureList: string[];
  faqs: LocalizedFaqItem[];
  eras: LocalizedEraItem[];
  views: Partial<Record<GameState, LocalizedSeoViewMeta>>;
}

export const SEO_BY_LANGUAGE: Record<Language, LocalizedSeoData> = {
  en: {
    lang: 'en',
    hreflang: 'en',
    ogLocale: 'en_GB',
    dir: 'ltr',
    languageName: 'English',
    siteName: 'UK PMs Timeline',
    title: 'UK PMs Timeline – British Prime Ministers Quiz & History',
    description:
      'Test your knowledge of all 59 British Prime Ministers from 1721 to today. Play 3 quiz modes, explore career trees, and climb the global Hall of Fame.',
    keywords: [
      'British Prime Ministers quiz',
      'UK Prime Ministers timeline',
      'UK history game',
      'British politics trivia',
      'Robert Walpole to Keir Starmer',
      'Prime Ministers order game',
      'Number 10 Downing Street history',
      'educational history quiz',
    ],
    imageAlt:
      'Palace of Westminster and Big Ben at dusk framed by a golden timeline arc representing British Prime Ministers from 1721 to today',
    priceCurrency: 'GBP',
    featureList: [
      'All 59 British Prime Ministers from Robert Walpole (1721) to today',
      'Three quiz modes: Guess the PM, Guess the Year, and Guess the Successor',
      'Five historical era filters with tailored timers and tolerances',
      'Interactive career timelines, tenure highlights, and contemporary world leaders',
      'Global Hall of Fame leaderboard and local progress mastery tracking',
      'Full localization across 7 languages with RTL Arabic support',
    ],
    faqs: [
      {
        question: 'How many British Prime Ministers are included in UK PMs Timeline?',
        answer:
          'The game features 59 British Prime Ministers spanning over 300 years from Sir Robert Walpole in 1721 through Keir Starmer and modern politics, complete with portraits, party badges, and historical context.',
      },
      {
        question: 'What quiz modes can I play?',
        answer:
          'Choose from three distinct challenges: Guess the PM from a historical fact, Guess the Year their term began on an interactive timeline, or Guess the Successor who took office next.',
      },
      {
        question: 'Which languages does the app support?',
        answer:
          'Every screen, career timeline, tenure highlight, and historical leader profile is available in 7 languages: English, French, Japanese, Spanish, Chinese, Arabic, and Hindi.',
      },
      {
        question: 'Is UK PMs Timeline free to play and track progress?',
        answer:
          'Yes. It is completely free to play in any browser, tracks your era mastery and answer streaks locally, and includes a global Hall of Fame leaderboard for All Eras runs.',
      },
    ],
    eras: [
      {
        name: 'Whig Ascendancy',
        span: '1721–1783',
        description: 'Early cabinet government from Robert Walpole through the American Revolutionary War.',
      },
      {
        name: 'Pitt & The Wars',
        span: '1783–1830',
        description: 'The Napoleonic era, William Pitt the Younger, and early nineteenth-century ministries.',
      },
      {
        name: 'Victorian Reform',
        span: '1830–1902',
        description: 'Parliamentary reform, free trade, Gladstone vs. Disraeli, and imperial expansion.',
      },
      {
        name: 'World Wars & Consensus',
        span: '1902–1979',
        description: 'Two World Wars, the creation of the NHS, decolonisation, and post-war consensus.',
      },
      {
        name: 'Modern Politics',
        span: '1979–2030',
        description: 'From Margaret Thatcher to Tony Blair, Brexit, and twenty-first-century Britain.',
      },
    ],
    views: {
      review: {
        title: 'Review All 59 British Prime Ministers | UK PMs Timeline',
        description:
          'Browse every British Prime Minister from 1721 to today with portraits, party affiliations, term dates, and interactive career timelines.',
      },
      hallOfFame: {
        title: 'Global Hall of Fame Leaderboard | UK PMs Timeline',
        description:
          'See top scores across Guess the PM, Guess the Year, and Guess the Successor modes in the UK PMs Timeline global Hall of Fame.',
      },
      privacy: {
        title: 'Privacy Policy | UK PMs Timeline',
        description:
          'Learn how UK PMs Timeline handles local progress storage and optional global Hall of Fame leaderboard entries.',
      },
      terms: {
        title: 'Terms of Service | UK PMs Timeline',
        description:
          'Read the terms of service for playing and sharing UK PMs Timeline, the interactive British Prime Ministers history quiz.',
      },
    },
  },
  fr: {
    lang: 'fr',
    hreflang: 'fr',
    ogLocale: 'fr_FR',
    dir: 'ltr',
    languageName: 'Français',
    siteName: 'UK PMs Timeline',
    title: "Frise des Premiers ministres UK – Quiz d'histoire",
    description:
      'Testez vos connaissances sur les 59 Premiers ministres britanniques depuis 1721. Jouez à 3 modes quiz, explorez leurs carrières et visez le classement.',
    keywords: [
      'quiz Premiers ministres britanniques',
      'frise chronologique histoire britannique',
      'jeu politique Royaume-Uni',
      'de Robert Walpole à Keir Starmer',
      'chronologie Downing Street',
      'quiz histoire Angleterre',
      'jeu éducatif histoire',
    ],
    imageAlt:
      'Le palais de Westminster et Big Ben au crépuscule avec un arc chronologique doré représentant les Premiers ministres britanniques depuis 1721',
    priceCurrency: 'EUR',
    featureList: [
      'Les 59 Premiers ministres britanniques de Robert Walpole (1721) à nos jours',
      "Trois modes de jeu : Deviner le PM, Deviner l'année et Deviner le successeur",
      'Cinq époques historiques filtrables avec délais et tolérances adaptés',
      'Arbres de carrière interactifs, temps forts du mandat et dirigeants contemporains',
      'Tableau des scores mondial et suivi local de la maîtrise par époque',
      'Interface intégralement traduite en 7 langues',
    ],
    faqs: [
      {
        question: 'Combien de Premiers ministres britanniques sont inclus ?',
        answer:
          "L'application regroupe 59 Premiers ministres britanniques couvrant plus de 300 ans d'histoire depuis Robert Walpole (1721) jusqu'à l'époque contemporaine.",
      },
      {
        question: 'Quels modes de quiz sont disponibles ?',
        answer:
          "Vous pouvez jouer à trois défis : identifier le Premier ministre à partir d'un fait historique, placer le début de son mandat sur la frise, ou deviner son successeur.",
      },
      {
        question: 'En quelles langues le jeu est-il traduit ?',
        answer:
          "L'application complète, y compris les carrières et les temps forts de chaque mandat, est disponible en 7 langues : français, anglais, japonais, espagnol, chinois, arabe et hindi.",
      },
      {
        question: 'Le jeu est-il gratuit ?',
        answer:
          'Oui, UK PMs Timeline est entièrement gratuit dans le navigateur, sauvegarde votre progression localement et propose un classement mondial pour les parties toutes époques.',
      },
    ],
    eras: [
      {
        name: 'Ascendance Whig',
        span: '1721–1783',
        description: "Les débuts du cabinet britannique, de Robert Walpole à la guerre d'indépendance américaine.",
      },
      {
        name: 'Pitt et les Guerres',
        span: '1783–1830',
        description: "Les guerres napoléoniennes, William Pitt le Jeune et les ministères du début du XIXe siècle.",
      },
      {
        name: 'Réformes Victoriennes',
        span: '1830–1902',
        description: 'Réformes parlementaires, libre-échange, duel Gladstone–Disraeli et apogée impériale.',
      },
      {
        name: 'Guerres Mondiales & Consensus',
        span: '1902–1979',
        description: "Les deux guerres mondiales, la création du NHS et le consensus d'après-guerre.",
      },
      {
        name: 'Politique Moderne',
        span: '1979–2030',
        description: 'De Margaret Thatcher à Tony Blair, au Brexit et à la politique britannique actuelle.',
      },
    ],
    views: {
      review: {
        title: 'Les 59 Premiers ministres britanniques | UK PMs Timeline',
        description:
          'Parcourez chaque Premier ministre britannique depuis 1721 avec portraits, partis politiques, mandats et arbres de carrière interactifs.',
      },
      hallOfFame: {
        title: 'Classement mondial – Panthéon | UK PMs Timeline',
        description:
          'Découvrez les meilleurs scores mondiaux dans les trois modes de quiz sur les Premiers ministres britanniques.',
      },
      privacy: {
        title: 'Politique de confidentialité | UK PMs Timeline',
        description:
          'Découvrez comment UK PMs Timeline gère le stockage local de votre progression et le classement mondial.',
      },
      terms: {
        title: "Conditions d'utilisation | UK PMs Timeline",
        description:
          "Consultez les conditions d'utilisation de UK PMs Timeline, le quiz interactif d'histoire politique britannique.",
      },
    },
  },
  ja: {
    lang: 'ja',
    hreflang: 'ja',
    ogLocale: 'ja_JP',
    dir: 'ltr',
    languageName: '日本語',
    siteName: '英国首相タイムライン',
    title: '英国首相タイムライン – 歴代イギリス首相クイズ＆歴史',
    description:
      '1721年から現在まで59人の歴代イギリス首相で歴史知識に挑戦。3つのクイズモード、キャリア年表、世界ランキングを楽しめます。',
    keywords: [
      'イギリス首相 クイズ',
      '英国首相 歴代 年表',
      'イギリス政治史 ゲーム',
      'ウォルポール チャーチル サッチャー',
      '英国史 タイムライン',
      '歴代首相 順番',
      '世界史 学習アプリ',
    ],
    imageAlt:
      '1721年から現代までの歴代イギリス首相を象徴する金色の年表アーチと夕暮れのウェストミンスター宮殿・ビッグベン',
    priceCurrency: 'JPY',
    featureList: [
      'ロバート・ウォルポール（1721年）から現在まで59人の歴代イギリス首相を収録',
      '3つのクイズモード：首相当て、就任年当て、後任首相当て',
      '5つの歴史時代別フィルターと難易度調整された制限時間・許容誤差',
      '詳細なキャリア年表、在任中の主要業績、同時代の英米仏指導者一覧',
      '世界ランキング（殿堂入り）とローカルでの時代別習熟度管理',
      '日本語を含む7言語に完全対応',
    ],
    faqs: [
      {
        question: '何人のイギリス首相が収録されていますか？',
        answer:
          '1721年の初代ロバート・ウォルポールから現代の首相まで、300年以上の英国政治史にわたる59人の首相が肖像画・所属政党・背景解説付きで収録されています。',
      },
      {
        question: 'どのようなクイズモードがありますか？',
        answer:
          '歴史的事実から首相を当てるモード、就任年をタイムライン上で当てるモード、次の後任首相を当てるモードの3種類で遊べます。',
      },
      {
        question: '対応している言語は何ですか？',
        answer:
          '日本語、英語、フランス語、スペイン語、中国語、アラビア語、ヒンディー語の7言語に完全対応しており、キャリア年表や業績解説もすべて翻訳されています。',
      },
      {
        question: '無料でプレイできますか？',
        answer:
          'はい。ブラウザ上で完全無料で遊べ、学習進捗は端末内に自動保存され、全時代モードでは世界ランキングにも登録できます。',
      },
    ],
    eras: [
      {
        name: 'ホイッグ党の優勢',
        span: '1721–1783',
        description: 'ロバート・ウォルポールからアメリカ独立戦争までの初期内閣政治。',
      },
      {
        name: '小ピットと対仏戦争',
        span: '1783–1830',
        description: 'ナポレオン戦争期と小ピットら19世紀初頭の政権。',
      },
      {
        name: 'ヴィクトリア朝の改革',
        span: '1830–1902',
        description: '議会改革、自由貿易、グラッドストンとディズレーリの時代。',
      },
      {
        name: '世界大戦と戦後合意',
        span: '1902–1979',
        description: '二度の世界大戦、NHS創設、脱植民地化と戦後コンセンサス。',
      },
      {
        name: '現代の政治',
        span: '1979–2030',
        description: 'サッチャーからブレア、ブレグジット、21世紀の英国政治まで。',
      },
    ],
    views: {
      review: {
        title: '歴代イギリス首相59人一覧 | 英国首相タイムライン',
        description:
          '1721年から現代まで59人の歴代イギリス首相を肖像画、政党、在任期間、キャリア年表とともに振り返れます。',
      },
      hallOfFame: {
        title: '世界ランキング・殿堂入り | 英国首相タイムライン',
        description:
          '首相当て・就任年当て・後任当ての各モードで世界トップスコアを確認できます。',
      },
      privacy: {
        title: 'プライバシーポリシー | 英国首相タイムライン',
        description:
          '英国首相タイムラインにおけるローカル進捗データとランキング情報の取り扱いについて。',
      },
      terms: {
        title: '利用規約 | 英国首相タイムライン',
        description: '英国首相タイムラインのサービス利用規約です。',
      },
    },
  },
  es: {
    lang: 'es',
    hreflang: 'es',
    ogLocale: 'es_ES',
    dir: 'ltr',
    languageName: 'Español',
    siteName: 'UK PMs Timeline',
    title: 'Línea temporal PMs Reino Unido – Quiz de historia',
    description:
      'Pon a prueba tu conocimiento de los 59 Primeros Ministros británicos desde 1721. Juega en 3 modos, explora sus carreras y sube al Salón de la Fama.',
    keywords: [
      'quiz Primeros Ministros británicos',
      'línea temporal historia Reino Unido',
      'juego política británica',
      'de Robert Walpole a Keir Starmer',
      'cronología Downing Street',
      'trivia historia mundial',
      'juego educativo historia',
    ],
    imageAlt:
      'El Palacio de Westminster y el Big Ben al atardecer con un arco cronológico dorado que representa a los Primeros Ministros británicos desde 1721',
    priceCurrency: 'EUR',
    featureList: [
      'Los 59 Primeros Ministros británicos desde Robert Walpole (1721) hasta hoy',
      'Tres modos de juego: Adivina el PM, Adivina el Año y Adivina el Sucesor',
      'Cinco épocas históricas filtrables con tiempos y tolerancias ajustados',
      'Árboles de carrera interactivos, hitos de mandato y gobernantes contemporáneos',
      'Salón de la Fama global y seguimiento local del dominio por época',
      'Localización completa en 7 idiomas',
    ],
    faqs: [
      {
        question: '¿Cuántos Primeros Ministros británicos incluye el juego?',
        answer:
          'Incluye 59 Primeros Ministros británicos que abarcan más de 300 años desde Robert Walpole en 1721 hasta la actualidad, con retratos, partidos y contexto histórico.',
      },
      {
        question: '¿Qué modos de quiz existen?',
        answer:
          'Puedes elegir entre tres desafíos: identificar al Primer Ministro mediante un dato histórico, ubicar el año en que inició su mandato o adivinar quién fue su sucesor.',
      },
      {
        question: '¿Qué idiomas están disponibles?',
        answer:
          'Toda la aplicación, incluidas las líneas de carrera y los hitos de cada mandato, está disponible en 7 idiomas: español, inglés, francés, japonés, chino, árabe e hindi.',
      },
      {
        question: '¿Es gratuito jugar?',
        answer:
          'Sí, es totalmente gratuito en el navegador, guarda tu progreso y rachas localmente y cuenta con un Salón de la Fama global para las partidas de todas las épocas.',
      },
    ],
    eras: [
      {
        name: 'Ascendencia Whig',
        span: '1721–1783',
        description: 'Los orígenes del gabinete británico, desde Walpole hasta la independencia estadounidense.',
      },
      {
        name: 'Pitt y las Guerras',
        span: '1783–1830',
        description: 'Las guerras napoleónicas, William Pitt el Joven y principios del siglo XIX.',
      },
      {
        name: 'Reforma Victoriana',
        span: '1830–1902',
        description: 'Reformas parlamentarias, libre comercio, Gladstone vs. Disraeli y el Imperio.',
      },
      {
        name: 'Guerras Mundiales y Consenso',
        span: '1902–1979',
        description: 'Dos guerras mundiales, la creación del NHS y el consenso de posguerra.',
      },
      {
        name: 'Política Moderna',
        span: '1979–2030',
        description: 'Desde Margaret Thatcher hasta Tony Blair, el Brexit y la actualidad británica.',
      },
    ],
    views: {
      review: {
        title: 'Los 59 Primeros Ministros británicos | UK PMs Timeline',
        description:
          'Explora cada Primer Ministro británico desde 1721 con retratos, partidos políticos, fechas de mandato y trayectorias completas.',
      },
      hallOfFame: {
        title: 'Salón de la Fama global | UK PMs Timeline',
        description:
          'Consulta las mejores puntuaciones mundiales en los tres modos de quiz sobre Primeros Ministros del Reino Unido.',
      },
      privacy: {
        title: 'Política de privacidad | UK PMs Timeline',
        description:
          'Conoce cómo UK PMs Timeline gestiona el progreso local y las puntuaciones opcionales del Salón de la Fama.',
      },
      terms: {
        title: 'Términos del servicio | UK PMs Timeline',
        description:
          'Lee los términos de uso de UK PMs Timeline, el quiz interactivo de historia política británica.',
      },
    },
  },
  zh: {
    lang: 'zh',
    hreflang: 'zh-Hans',
    ogLocale: 'zh_CN',
    dir: 'ltr',
    languageName: '简体中文',
    siteName: '英国首相时间轴',
    title: '英国首相时间轴 – 历代英国首相问答与历史',
    description:
      '挑战1721年至今59位英国首相的历史知识。体验3种问答模式、探索完整职业履历与时代背景，并冲击全球名人堂排行榜。',
    keywords: [
      '英国首相 问答',
      '英国首相 时间轴',
      '历代英国首相 顺序',
      '英国政治史 游戏',
      '沃波尔 丘吉尔 撒切尔',
      '唐宁街10号 历史',
      '世界历史 益智游戏',
    ],
    imageAlt:
      '黄昏中的威斯敏斯特宫与大本钟，上方金色时间轴弧线象征1721年至今的历代英国首相',
    priceCurrency: 'CNY',
    featureList: [
      '收录自罗伯特·沃波尔（1721年）至今共59位英国首相',
      '三大问答模式：猜首相、猜上任年份、猜继任者',
      '五大历史时期筛选，配有专属计时与容错规则',
      '交互式职业履历树、任期重大事件与同期英美法领导人',
      '全球名人堂排行榜与本地分时期掌握度追踪',
      '全面支持包括简体中文在内的7种语言',
    ],
    faqs: [
      {
        question: '游戏收录了多少位英国首相？',
        answer:
          '共收录59位英国首相，跨越1721年罗伯特·沃波尔至今逾300年历史，并附带肖像、所属政党与历史背景介绍。',
      },
      {
        question: '有哪些问答游戏模式？',
        answer:
          '包含三种挑战模式：根据历史事实猜首相、在时间轴上猜就任年份，以及猜下一任继任首相。',
      },
      {
        question: '应用支持哪些语言？',
        answer:
          '完整界面、职业履历与任期事件均已支持7种语言：简体中文、英语、法语、日语、西班牙语、阿拉伯语和印地语。',
      },
      {
        question: '可以免费游玩吗？',
        answer:
          '完全免费。直接在浏览器中即可畅玩，本地自动记录答题连胜与时代掌握度，并可在全时期模式中登上全球名人堂。',
      },
    ],
    eras: [
      {
        name: '辉格党鼎盛期',
        span: '1721–1783',
        description: '从沃波尔确立内阁制到美国独立战争的早期英国政治。',
      },
      {
        name: '小皮特与战争时期',
        span: '1783–1830',
        description: '拿破仑战争时期、小威廉·皮特与十九世纪初内阁。',
      },
      {
        name: '维多利亚时代改革',
        span: '1830–1902',
        description: '议会改革、自由贸易、格莱斯顿与迪斯雷利交锋及帝国扩张。',
      },
      {
        name: '世界大战与战后共识',
        span: '1902–1979',
        description: '两次世界大战、NHS成立、非殖民化与战后政治共识。',
      },
      {
        name: '现代政治时期',
        span: '1979–2030',
        description: '从玛格丽特·撒切尔到托尼·布莱尔、脱欧与当代英国政治。',
      },
    ],
    views: {
      review: {
        title: '59位历代英国首相一览 | 英国首相时间轴',
        description:
          '浏览1721年至今的每一位英国首相，查看肖像、政党、任期年份及完整的职业发展时间轴。',
      },
      hallOfFame: {
        title: '全球名人堂排行榜 | 英国首相时间轴',
        description:
          '查看猜首相、猜年份与猜继任者三大模式的全球最高分榜单。',
      },
      privacy: {
        title: '隐私政策 | 英国首相时间轴',
        description: '了解英国首相时间轴如何保存本地进度与可选的全球排行榜数据。',
      },
      terms: {
        title: '服务条款 | 英国首相时间轴',
        description: '阅读英国首相时间轴交互式历史问答游戏的服务条款。',
      },
    },
  },
  ar: {
    lang: 'ar',
    hreflang: 'ar',
    ogLocale: 'ar_AR',
    dir: 'rtl',
    languageName: 'العربية',
    siteName: 'الخط الزمني لرؤساء وزراء بريطانيا',
    title: 'الخط الزمني لرؤساء وزراء بريطانيا – اختبار التاريخ',
    description:
      'اختبر معرفتك بـ 59 رئيس وزراء بريطاني منذ 1721 وحتى اليوم. العب 3 أوضاع اختبار، واستكشف المسارات المهنية، وتنافس في قاعة المشاهير العالمية.',
    keywords: [
      'اختبار رؤساء وزراء بريطانيا',
      'الخط الزمني لتاريخ بريطانيا',
      'لعبة تاريخ سياسي بريطاني',
      'من روبرت والبول إلى كير ستارمر',
      'تاريخ 10 داونينغ ستريت',
      'مسابقة تاريخ المملكة المتحدة',
      'ألعاب تعليمية تاريخية',
    ],
    imageAlt:
      'قصر وستمنستر وبيغ بن عند الغسق مع قوس زمني ذهبي يرمز إلى رؤساء وزراء بريطانيا منذ عام 1721 حتى اليوم',
    priceCurrency: 'USD',
    featureList: [
      'جميع رؤساء وزراء بريطانيا البالغ عددهم 59 من روبرت والبول (1721) حتى اليوم',
      'ثلاثة أوضاع لعب: خمّن رئيس الوزراء، خمّن السنة، وخمّن الخليفة',
      'خمس حقب تاريخية قابلة للتصفية مع مؤقتات وقواعد مخصصة',
      'شجرة مسار مهني تفاعلية، وأبرز محطات الولاية، وقادة العالم المعاصرون',
      'قاعة مشاهير عالمية وتتبع محلي لمستوى الإتقان وسلاسل الإجابات',
      'دعم كامل لـ 7 لغات من بينها العربية من اليمين إلى اليسار',
    ],
    faqs: [
      {
        question: 'كم عدد رؤساء وزراء بريطانيا المتضمنين في التطبيق؟',
        answer:
          'يتضمن التطبيق 59 رئيس وزراء بريطاني يغطون أكثر من 300 عام من التاريخ منذ روبرت والبول عام 1721 حتى اليوم، مع الصور والانتماءات الحزبية والسياق التاريخي.',
      },
      {
        question: 'ما أوضاع الاختبار المتاحة؟',
        answer:
          'يمكنك الاختيار بين ثلاثة تحديات: التعرف على رئيس الوزراء من حقيقة تاريخية، أو تحديد سنة توليه المنصب على الخط الزمني، أو تخمين خليفته.',
      },
      {
        question: 'ما اللغات التي يدعمها التطبيق؟',
        answer:
          'يدعم التطبيق بالكامل 7 لغات بما في ذلك المسارات المهنية وأبرز الأحداث: العربية والإنجليزية والفرنسية واليابانية والإسبانية والصينية والهندية.',
      },
      {
        question: 'هل التطبيق مجاني؟',
        answer:
          'نعم، اللعبة مجانية بالكامل في المتصفح، وتحفظ تقدمك محلياً، وتوفر لوحة صدارة عالمية عند اللعب بجميع الحقب التاريخية.',
      },
    ],
    eras: [
      {
        name: 'هيمنة الويغ',
        span: '1721–1783',
        description: 'بدايات حكومة مجلس الوزراء من روبرت والبول حتى حرب الاستقلال الأمريكية.',
      },
      {
        name: 'بيت والحروب',
        span: '1783–1830',
        description: 'الحروب النابليونية، وويليام بيت الأصغر، وحكومات مطلع القرن التاسع عشر.',
      },
      {
        name: 'الإصلاح الفيكتوري',
        span: '1830–1902',
        description: 'الإصلاحات البرلمانية، والتجارة الحرة، ومنافسة غلادستون ودزرائيلي.',
      },
      {
        name: 'الحروب العالمية والتوافق',
        span: '1902–1979',
        description: 'الحربان العالميتان، وتأسيس هيئة الخدمات الصحية الوطنية، وتوافق ما بعد الحرب.',
      },
      {
        name: 'السياسة الحديثة',
        span: '1979–2030',
        description: 'من مارغريت ثاتشر إلى توني بلير، وبريكست، والسياسة البريطانية المعاصرة.',
      },
    ],
    views: {
      review: {
        title: 'استعراض 59 رئيس وزراء بريطاني | الخط الزمني لبريطانيا',
        description:
          'تصفح جميع رؤساء وزراء بريطانيا منذ 1721 مع الصور والأحزاب وتواريخ الولايات والمسارات المهنية التفاعلية.',
      },
      hallOfFame: {
        title: 'قاعة المشاهير العالمية | الخط الزمني لبريطانيا',
        description:
          'تعرّف على أعلى النتائج العالمية في أوضاع اختبار رؤساء وزراء المملكة المتحدة الثلاثة.',
      },
      privacy: {
        title: 'سياسة الخصوصية | الخط الزمني لبريطانيا',
        description:
          'اطلع على كيفية تعامل التطبيق مع التخزين المحلي للتقدم ونتائج قاعة المشاهير الاختيارية.',
      },
      terms: {
        title: 'شروط الخدمة | الخط الزمني لبريطانيا',
        description:
          'اقرأ شروط استخدام لعبة الخط الزمني لرؤساء وزراء بريطانيا.',
      },
    },
  },
  hi: {
    lang: 'hi',
    hreflang: 'hi',
    ogLocale: 'hi_IN',
    dir: 'ltr',
    languageName: 'हिन्दी',
    siteName: 'ब्रिटिश प्रधानमंत्री टाइमलाइन',
    title: 'ब्रिटिश प्रधानमंत्री टाइमलाइन – इतिहास क्विज़ और खेल',
    description:
      '1721 से आज तक के 59 ब्रिटिश प्रधानमंत्रियों पर अपना ज्ञान परखें। 3 क्विज़ मोड खेलें, करियर टाइमलाइन देखें और वैश्विक हॉल ऑफ़ फेम में स्थान बनाएं।',
    keywords: [
      'ब्रिटिश प्रधानमंत्री क्विज़',
      'यूके प्रधानमंत्री टाइमलाइन',
      'ब्रिटिश इतिहास खेल',
      'रॉबर्ट वालपोल से कीर स्टारमर',
      '10 डाउनिंग स्ट्रीट इतिहास',
      'विश्व इतिहास सामान्य ज्ञान',
      'शैक्षिक इतिहास क्विज़',
    ],
    imageAlt:
      '1721 से आज तक के ब्रिटिश प्रधानमंत्रियों का प्रतीक सुनहरी टाइमलाइन आर्क और संध्या समय का वेस्टमिंस्टर पैलेस व बिग बेन',
    priceCurrency: 'INR',
    featureList: [
      'रॉबर्ट वालपोल (1721) से आज तक सभी 59 ब्रिटिश प्रधानमंत्री शामिल',
      'तीन क्विज़ मोड: प्रधानमंत्री पहचानें, वर्ष बताएं और उत्तराधिकारी चुनें',
      'पाँच ऐतिहासिक युग फ़िल्टर, अनुकूलित समय सीमा और सटीकता नियम',
      'इंटरैक्टिव करियर टाइमलाइन, प्रमुख कार्यकाल उपलब्धियाँ और समकालीन विश्व नेता',
      'वैश्विक हॉल ऑफ़ फेम लीडरबोर्ड और स्थानीय प्रगति ट्रैकिंग',
      'हिन्दी सहित 7 भाषाओं में पूर्ण अनुवाद',
    ],
    faqs: [
      {
        question: 'इस ऐप में कितने ब्रिटिश प्रधानमंत्री शामिल हैं?',
        answer:
          'इसमें 1721 के रॉबर्ट वालपोल से लेकर आधुनिक समय तक 300 से अधिक वर्षों के 59 ब्रिटिश प्रधानमंत्री चित्रों, दलों और ऐतिहासिक संदर्भ के साथ शामिल हैं।',
      },
      {
        question: 'इसमें कौन-कौन से क्विज़ मोड उपलब्ध हैं?',
        answer:
          'आप तीन चुनौतियों में खेल सकते हैं: ऐतिहासिक तथ्य से प्रधानमंत्री पहचानें, टाइमलाइन पर कार्यकाल शुरू होने का वर्ष बताएं, या अगले उत्तराधिकारी को चुनें।',
      },
      {
        question: 'यह ऐप किन भाषाओं में उपलब्ध है?',
        answer:
          'संपूर्ण ऐप, करियर टाइमलाइन और कार्यकाल उपलब्धियाँ 7 भाषाओं में उपलब्ध हैं: हिन्दी, अंग्रेज़ी, फ़्रेंच, जापानी, स्पेनिश, चीनी और अरबी।',
      },
      {
        question: 'क्या यह खेलने के लिए निःशुल्क है?',
        answer:
          'हाँ, यह किसी भी ब्राउज़र में पूरी तरह निःशुल्क है, आपकी प्रगति और स्ट्रीक को स्थानीय रूप से सहेजता है, और सभी युग मोड में वैश्विक लीडरबोर्ड प्रदान करता है।',
      },
    ],
    eras: [
      {
        name: 'व्हिग प्रभुत्व',
        span: '1721–1783',
        description: 'रॉबर्ट वालपोल से अमेरिकी क्रांतिकारी युद्ध तक प्रारंभिक कैबिनेट शासन।',
      },
      {
        name: 'पिट और युद्ध',
        span: '1783–1830',
        description: 'नेपोलियन युद्ध काल, विलियम पिट द यंगर और 19वीं सदी के शुरुआती मंत्रालय।',
      },
      {
        name: 'विक्टोरियन सुधार',
        span: '1830–1902',
        description: 'संसदीय सुधार, मुक्त व्यापार, ग्लैडस्टोन बनाम डिसराएली और साम्राज्य विस्तार।',
      },
      {
        name: 'विश्व युद्ध और आम सहमति',
        span: '1902–1979',
        description: 'दोनों विश्व युद्ध, NHS की स्थापना, वि-उपनिवेशीकरण और युद्धोत्तर आम सहमति।',
      },
      {
        name: 'आधुनिक राजनीति',
        span: '1979–2030',
        description: 'मार्गरेट थैचर से टोनी ब्लेयर, ब्रेक्ज़िट और 21वीं सदी का ब्रिटेन।',
      },
    ],
    views: {
      review: {
        title: 'सभी 59 ब्रिटिश प्रधानमंत्री | ब्रिटिश प्रधानमंत्री टाइमलाइन',
        description:
          '1721 से आज तक के हर ब्रिटिश प्रधानमंत्री को चित्रों, राजनीतिक दलों, कार्यकाल तिथियों और करियर टाइमलाइन के साथ देखें।',
      },
      hallOfFame: {
        title: 'वैश्विक हॉल ऑफ़ फेम | ब्रिटिश प्रधानमंत्री टाइमलाइन',
        description:
          'तीनों ब्रिटिश प्रधानमंत्री क्विज़ मोड में विश्व के शीर्ष स्कोर देखें।',
      },
      privacy: {
        title: 'गोपनीयता नीति | ब्रिटिश प्रधानमंत्री टाइमलाइन',
        description:
          'जानें कि ऐप स्थानीय प्रगति संग्रहण और वैकल्पिक वैश्विक लीडरबोर्ड प्रविष्टियों को कैसे संभालता है।',
      },
      terms: {
        title: 'सेवा की शर्तें | ब्रिटिश प्रधानमंत्री टाइमलाइन',
        description:
          'ब्रिटिश प्रधानमंत्री टाइमलाइन इंटरैक्टिव इतिहास क्विज़ के उपयोग की शर्तें पढ़ें।',
      },
    },
  },
};

export function getBaseUrl(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    const path = window.location.pathname || '/';
    return `${window.location.origin}${path === '/' ? '' : path.replace(/\/$/, '')}`;
  }
  return '';
}

export function getLanguageUrl(lang: Language, baseUrl?: string): string {
  const base = baseUrl ?? getBaseUrl();
  if (!base) {
    return lang === 'en' ? '/' : `/?lang=${lang}`;
  }
  return lang === 'en' ? `${base}/` : `${base}/?lang=${lang}`;
}

export function buildStructuredData(lang: Language, baseUrl?: string) {
  const seo = SEO_BY_LANGUAGE[lang];
  const base = baseUrl ?? getBaseUrl();
  const pageUrl = getLanguageUrl(lang, base);
  const imageUrl = base ? `${base}/og-image.jpg` : '/og-image.jpg';
  const availableLanguages = SUPPORTED_LANGUAGES.map(l => ({
    '@type': 'Language',
    name: SEO_BY_LANGUAGE[l].languageName,
    alternateName: SEO_BY_LANGUAGE[l].hreflang,
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${base || ''}/#website`,
        url: pageUrl,
        name: seo.siteName,
        description: seo.description,
        inLanguage: seo.hreflang,
        availableLanguage: availableLanguages,
      },
      {
        '@type': 'WebApplication',
        '@id': `${base || ''}/#webapp`,
        name: seo.siteName,
        url: pageUrl,
        applicationCategory: 'EducationalApplication',
        applicationSubCategory: 'History Quiz Game',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript. Modern web browser.',
        isAccessibleForFree: true,
        inLanguage: SUPPORTED_LANGUAGES.map(l => SEO_BY_LANGUAGE[l].hreflang),
        description: seo.description,
        keywords: seo.keywords.join(', '),
        image: imageUrl,
        featureList: seo.featureList,
        educationalUse: ['Self-assessment', 'Review', 'Practice'],
        about: {
          '@type': 'Thing',
          name: 'Prime Ministers of the United Kingdom',
          description: 'Historical heads of government of Great Britain and the United Kingdom from 1721 to present.',
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: seo.priceCurrency,
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${base || ''}/#eras`,
        name: `${seo.siteName} – Historical Eras`,
        numberOfItems: seo.eras.length,
        itemListElement: seo.eras.map((era, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${era.name} (${era.span})`,
          description: era.description,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${base || ''}/#faq`,
        inLanguage: seo.hreflang,
        mainEntity: seo.faqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

function upsertMetaTag(
  attr: 'name' | 'property',
  key: string,
  content: string
): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applySeoForLanguage(lang: Language, view: GameState = 'start'): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const seo = SEO_BY_LANGUAGE[lang] || SEO_BY_LANGUAGE.en;
  const viewOverride = seo.views[view];
  const title = viewOverride?.title || seo.title;
  const description = viewOverride?.description || seo.description;
  const baseUrl = getBaseUrl();
  const canonicalUrl = getLanguageUrl(lang, baseUrl);
  const imageUrl = baseUrl ? `${baseUrl}/og-image.jpg` : '/og-image.jpg';

  // Document language, direction & title
  document.documentElement.lang = seo.hreflang;
  document.documentElement.dir = seo.dir;
  document.title = title;

  // Primary SEO meta tags
  upsertMetaTag('name', 'description', description);
  upsertMetaTag('name', 'keywords', seo.keywords.join(', '));
  upsertMetaTag('name', 'language', seo.hreflang);
  upsertMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

  // OpenGraph tags
  upsertMetaTag('property', 'og:type', 'website');
  upsertMetaTag('property', 'og:site_name', seo.siteName);
  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:locale', seo.ogLocale);
  upsertMetaTag('property', 'og:image', imageUrl);
  upsertMetaTag('property', 'og:image:secure_url', imageUrl);
  upsertMetaTag('property', 'og:image:type', 'image/jpeg');
  upsertMetaTag('property', 'og:image:width', '1376');
  upsertMetaTag('property', 'og:image:height', '768');
  upsertMetaTag('property', 'og:image:alt', seo.imageAlt);

  // Sync og:locale:alternate for the other 6 languages
  document.head
    .querySelectorAll('meta[property="og:locale:alternate"]')
    .forEach(node => node.remove());
  for (const otherLang of SUPPORTED_LANGUAGES) {
    if (otherLang === lang) continue;
    const altMeta = document.createElement('meta');
    altMeta.setAttribute('property', 'og:locale:alternate');
    altMeta.setAttribute('content', SEO_BY_LANGUAGE[otherLang].ogLocale);
    document.head.appendChild(altMeta);
  }

  // Twitter / X Card tags
  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);
  upsertMetaTag('name', 'twitter:image', imageUrl);
  upsertMetaTag('name', 'twitter:image:alt', seo.imageAlt);

  // Canonical & hreflang alternates across all 7 languages + x-default
  upsertLinkTag('canonical', canonicalUrl);
  for (const l of SUPPORTED_LANGUAGES) {
    upsertLinkTag('alternate', getLanguageUrl(l, baseUrl), SEO_BY_LANGUAGE[l].hreflang);
  }
  upsertLinkTag('alternate', getLanguageUrl('en', baseUrl), 'x-default');

  // Structured Data JSON-LD
  const jsonLdId = 'ukpm-seo-jsonld';
  let script = document.getElementById(jsonLdId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = jsonLdId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(buildStructuredData(lang, baseUrl));
}

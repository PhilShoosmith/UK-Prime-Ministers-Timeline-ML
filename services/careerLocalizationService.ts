import { Language } from '../translations';
import { CareerNode, PMCareerData } from '../data/pmCareerTrees';
import { PMTenureHighlights, ContemporaryRuler } from '../data/tenureHighlightsData';
import { 
  extraRoleTranslations, 
  extraInstitutionTranslations, 
  highlightTitleTranslations 
} from './careerLocalizationData';
import { careerNodeDescriptions } from './careerNodeDescriptions';
import { tenureHighlightDescriptions } from './tenureHighlightDescriptions';
import {
  extraSchoolTranslations,
  extraPriorOfficeTranslations,
} from './careerEducationAndOfficesTranslations';
import { completeRoleTranslations } from './careerRolesTranslations';
import { completeInstitutionTranslations } from './careerInstitutionsTranslations';
import { additionalCareerNodeDescriptions } from './careerAdditionalNodeDescriptions';
import { completeHighlightTitleTranslations } from './careerHighlightTitlesTranslations';
import { additionalHighlightDescriptionsA } from './careerAdditionalHighlightDescriptionsA';
import { additionalHighlightDescriptionsB } from './careerAdditionalHighlightDescriptionsB';
import {
  completeRulerNameTranslations,
  completeRulerTitleTranslations,
} from './careerRulerTranslations';

// Common Office & Role Translations
const roleTranslations: Record<string, Record<Language, string>> = {
  'Prime Minister': {
    en: 'Prime Minister',
    fr: 'Premier Ministre',
    ja: '首相',
    es: 'Primer Ministro',
    zh: '首相',
    ar: 'رئيس الوزراء',
    hi: 'प्रधानमंत्री',
  },
  'Prime Minister of the United Kingdom': {
    en: 'Prime Minister of the United Kingdom',
    fr: 'Premier Ministre du Royaume-Uni',
    ja: 'イギリス首相',
    es: 'Primer Ministro del Reino Unido',
    zh: '英国首相',
    ar: 'رئيس وزراء المملكة المتحدة',
    hi: 'यूनाइटेड किंगडम के प्रधानमंत्री',
  },
  'Prime Minister & First Lord of the Treasury': {
    en: 'Prime Minister & First Lord of the Treasury',
    fr: 'Premier Ministre & Premier Lord du Trésor',
    ja: '首相 兼 第一大蔵卿',
    es: 'Primer Ministro y Primer Lord del Tesoro',
    zh: '首相兼第一财政大臣',
    ar: 'رئيس الوزراء ولورد الخزانة الأول',
    hi: 'प्रधानमंत्री और ट्रेजरी के पहले लॉर्ड',
  },
  'Member of Parliament': {
    en: 'Member of Parliament',
    fr: 'Membre du Parlement (Député)',
    ja: '国会議員',
    es: 'Miembro del Parlamento (Diputado)',
    zh: '国会议员',
    ar: 'عضو في البرلمان',
    hi: 'संसद सदस्य (सांसद)',
  },
  'Chancellor of the Exchequer': {
    en: 'Chancellor of the Exchequer',
    fr: 'Chancelier de l\'Échiquier',
    ja: '財務大臣',
    es: 'Canciller de la Hacienda',
    zh: '财政大臣',
    ar: 'مستشار الخزانة',
    hi: 'चांसलर ऑफ द एक्सचेकर (वित्त मंत्री)',
  },
  'Foreign Secretary': {
    en: 'Foreign Secretary',
    fr: 'Secrétaire d\'État aux Affaires Étrangères',
    ja: '外務大臣',
    es: 'Secretario de Relaciones Exteriores',
    zh: '外交大臣',
    ar: 'وزير الخارجية',
    hi: 'विदेश मंत्री',
  },
  'Secretary of State for Foreign Affairs': {
    en: 'Secretary of State for Foreign Affairs',
    fr: 'Secrétaire d\'État aux Affaires Étrangères',
    ja: '外務大臣',
    es: 'Secretario de Estado de Asuntos Exteriores',
    zh: '外交事务大臣',
    ar: 'وزير الدولة للشؤون الخارجية',
    hi: 'विदेश राज्य सचिव',
  },
  'Home Secretary': {
    en: 'Home Secretary',
    fr: 'Secrétaire d\'État à l\'Intérieur',
    ja: '内務大臣',
    es: 'Secretario del Interior',
    zh: '内政大臣',
    ar: 'وزير الداخلية',
    hi: 'गृह मंत्री',
  },
  'Secretary of State for the Home Department': {
    en: 'Secretary of State for the Home Department',
    fr: 'Secrétaire d\'État à l\'Intérieur',
    ja: '内務大臣',
    es: 'Secretario de Estado para el Interior',
    zh: '内政事务大臣',
    ar: 'وزير الدولة للشؤون الداخلية',
    hi: 'गृह विभाग के राज्य सचिव',
  },
  'Leader of the Opposition': {
    en: 'Leader of the Opposition',
    fr: 'Chef de l\'Opposition',
    ja: '野党党首',
    es: 'Líder de la Oposición',
    zh: '官方反对党领袖',
    ar: 'زعيم المعارضة',
    hi: 'विपक्ष के नेता',
  },
  'Leader of the House of Commons': {
    en: 'Leader of the House of Commons',
    fr: 'Leader de la Chambre des Communes',
    ja: '庶民院院内総務',
    es: 'Líder de la Cámara de los Comunes',
    zh: '下议院领袖',
    ar: 'زعيم مجلس العموم',
    hi: 'हाउस ऑफ कॉमन्स के नेता',
  },
  'Leader of the House of Lords': {
    en: 'Leader of the House of Lords',
    fr: 'Leader de la Chambre des Lords',
    ja: '貴族院院内総務',
    es: 'Líder de la Cámara de los Lores',
    zh: '上议院领袖',
    ar: 'زعيم مجلس اللوردات',
    hi: 'हाउस ऑफ लॉर्ड्स के नेता',
  },
  'Lord President of the Council': {
    en: 'Lord President of the Council',
    fr: 'Lord Président du Conseil',
    ja: '枢密院議長',
    es: 'Lord Presidente del Consejo',
    zh: '枢密院议长',
    ar: 'لورد رئيس المجلس',
    hi: 'लॉर्ड प्रेसिडेंट ऑफ द काउंसिल',
  },
  'Lord Privy Seal': {
    en: 'Lord Privy Seal',
    fr: 'Lord du Sceau Privé',
    ja: '王璽尚書',
    es: 'Lord del Sello Privado',
    zh: '掌玺大臣',
    ar: 'لورد خادم الختم الخاص',
    hi: 'लॉर्ड प्रिवी सील',
  },
  'First Lord of the Admiralty': {
    en: 'First Lord of the Admiralty',
    fr: 'Premier Lord de l\'Amirauté',
    ja: '海軍大臣',
    es: 'Primer Lord del Almirantazgo',
    zh: '第一海军大臣',
    ar: 'لورد الأميرالية الأول',
    hi: 'फर्स्ट लॉर्ड ऑफ द एडमिरल्टी',
  },
  'Secretary of State for War': {
    en: 'Secretary of State for War',
    fr: 'Secrétaire d\'État à la Guerre',
    ja: '陸軍大臣',
    es: 'Secretario de Estado para la Guerra',
    zh: '陆军大臣',
    ar: 'وزير الدولة لشؤون الحرب',
    hi: 'युद्ध राज्य सचिव',
  },
  'Secretary of State for Defence': {
    en: 'Secretary of State for Defence',
    fr: 'Secrétaire d\'État à la Défense',
    ja: '国防大臣',
    es: 'Secretario de Estado de Defensa',
    zh: '国防大臣',
    ar: 'وزير الدفاع',
    hi: 'रक्षा मंत्री',
  },
  'Minister of Defence': {
    en: 'Minister of Defence',
    fr: 'Ministre de la Défense',
    ja: '国防大臣',
    es: 'Ministro de Defensa',
    zh: '国防部长',
    ar: 'وزير الدفاع',
    hi: 'रक्षा मंत्री',
  },
  'Secretary of State for Health': {
    en: 'Secretary of State for Health',
    fr: 'Secrétaire d\'État à la Santé',
    ja: '保健大臣',
    es: 'Secretario de Estado de Salud',
    zh: '卫生大臣',
    ar: 'وزير الصحة',
    hi: 'स्वास्थ्य मंत्री',
  },
  'President of the Board of Trade': {
    en: 'President of the Board of Trade',
    fr: 'Président du Bureau du Commerce',
    ja: '商務庁長官',
    es: 'Presidente de la Junta de Comercio',
    zh: '贸易委员会主席',
    ar: 'رئيس مجلس التجارة',
    hi: 'व्यापार बोर्ड के अध्यक्ष',
  },
  'Mayor of Greater Manchester': {
    en: 'Mayor of Greater Manchester',
    fr: 'Maire du Grand Manchester',
    ja: 'グレーター・マンチェスター市長',
    es: 'Alcalde del Gran Mánchester',
    zh: '大曼彻斯特市长',
    ar: 'عمدة مانشستر الكبرى',
    hi: 'ग्रेटर मैनचेस्टर के मेयर',
  },
  'Cabinet Minister': {
    en: 'Cabinet Minister',
    fr: 'Ministre du Cabinet',
    ja: '閣僚',
    es: 'Ministro del Gabinete',
    zh: '内阁大臣',
    ar: 'وزير في مجلس الوزراء',
    hi: 'कैबिनेट मंत्री',
  },
  'Backbencher': {
    en: 'Backbencher',
    fr: 'Député d\'Arrière-Banc',
    ja: '平議員（バックベンチャー）',
    es: 'Diputado Raso',
    zh: '后座议员',
    ar: 'نائب برلماني عادي',
    hi: 'बैकबेंचर',
  },
};

// Common Institutions / Departments
const institutionTranslations: Record<string, Record<Language, string>> = {
  '10 Downing Street': {
    en: '10 Downing Street',
    fr: '10 Downing Street',
    ja: 'ダウニング街10番地',
    es: '10 de Downing Street',
    zh: '唐宁街10号',
    ar: '10 داونينغ ستريت',
    hi: '10 डाउनिंग स्ट्रीट',
  },
  'House of Commons': {
    en: 'House of Commons',
    fr: 'Chambre des Communes',
    ja: '庶民院（下院）',
    es: 'Cámara de los Comunes',
    zh: '英国下议院',
    ar: 'مجلس العموم',
    hi: 'हाउस ऑफ कॉमन्स',
  },
  'House of Lords': {
    en: 'House of Lords',
    fr: 'Chambre des Lords',
    ja: '貴族院（上院）',
    es: 'Cámara de los Lores',
    zh: '英国上议院',
    ar: 'مجلس اللوردات',
    hi: 'हाउस ऑफ लॉर्ड्स',
  },
  'Treasury': {
    en: 'Treasury',
    fr: 'Trésor de Sa Majesté',
    ja: '大蔵省・財務省',
    es: 'Tesoro',
    zh: '财政部',
    ar: 'وزارة الخزانة',
    hi: 'ट्रेजरी',
  },
  'HM Treasury': {
    en: 'HM Treasury',
    fr: 'Trésor de Sa Majesté',
    ja: '英国財務省',
    es: 'Tesoro de Su Majestad',
    zh: '英国财政部',
    ar: 'خزانة جلالة الملك',
    hi: 'एचएम ट्रेजरी',
  },
  'Foreign Office': {
    en: 'Foreign Office',
    fr: 'Ministère des Affaires Étrangères',
    ja: '外務省',
    es: 'Oficina de Relaciones Exteriores',
    zh: '英国外交部',
    ar: 'وزارة الخارجية',
    hi: 'विदेश कार्यालय',
  },
  'Home Office': {
    en: 'Home Office',
    fr: 'Ministère de l\'Intérieur',
    ja: '内務省',
    es: 'Ministerio del Interior',
    zh: '英国内政部',
    ar: 'وزارة الداخلية',
    hi: 'गृह कार्यालय',
  },
  'Admiralty': {
    en: 'Admiralty',
    fr: 'Amirauté',
    ja: '海軍本部',
    es: 'Almirantazgo',
    zh: '海军部',
    ar: 'الأميرالية',
    hi: 'एडमिरल्टी',
  },
  'War Office': {
    en: 'War Office',
    fr: 'Bureau de la Guerre',
    ja: '陸軍省',
    es: 'Oficina de Guerra',
    zh: '陆军部',
    ar: 'مكتب الحرب',
    hi: 'युद्ध कार्यालय',
  },
  'Cabinet Office': {
    en: 'Cabinet Office',
    fr: 'Bureau du Cabinet',
    ja: '内閣府',
    es: 'Oficina del Gabinete',
    zh: '内阁办公厅',
    ar: 'مكتب مجلس الوزراء',
    hi: 'कैबिनेट कार्यालय',
  },
  'Board of Trade': {
    en: 'Board of Trade',
    fr: 'Bureau du Commerce',
    ja: '商務庁',
    es: 'Junta de Comercio',
    zh: '贸易委员会',
    ar: 'مجلس التجارة',
    hi: 'व्यापार बोर्ड',
  },
};

// Schools & Universities
const schoolTranslations: Record<string, Record<Language, string>> = {
  'Eton College': {
    en: 'Eton College',
    fr: 'Collège d\'Eton',
    ja: 'イートン・カレッジ',
    es: 'Colegio Eton',
    zh: '伊顿公学',
    ar: 'كلية إيتون',
    hi: 'ईटन कॉलेज',
  },
  'Harrow School': {
    en: 'Harrow School',
    fr: 'École de Harrow',
    ja: 'ハロー校',
    es: 'Escuela Harrow',
    zh: '哈罗公学',
    ar: 'مدرسة هرو',
    hi: 'हैरो स्कूल',
  },
  'Winchester College': {
    en: 'Winchester College',
    fr: 'Collège de Winchester',
    ja: 'ウィンチェスター・カレッジ',
    es: 'Colegio Winchester',
    zh: '温切斯特公学',
    ar: 'كلية وينشستر',
    hi: 'विंचेस्टर कॉलेज',
  },
  'Westminster School': {
    en: 'Westminster School',
    fr: 'École de Westminster',
    ja: 'ウェストミンスター校',
    es: 'Escuela Westminster',
    zh: '威斯敏斯特公学',
    ar: 'مدرسة وستمنستر',
    hi: 'वेस्टमिंस्टर स्कूल',
  },
  'Rugby School': {
    en: 'Rugby School',
    fr: 'École de Rugby',
    ja: 'ラグビー校',
    es: 'Escuela Rugby',
    zh: '拉格比公学',
    ar: 'مدرسة راغبي',
    hi: 'रग्बी स्कूल',
  },
  'Fettes College': {
    en: 'Fettes College',
    fr: 'Collège Fettes',
    ja: 'フェテス・カレッジ',
    es: 'Colegio Fettes',
    zh: '费蒂斯公学',
    ar: 'كلية فيتيس',
    hi: 'फेट्स कॉलेज',
  },
  'Private Tutoring': {
    en: 'Private Tutoring',
    fr: 'Préceptorat Privé',
    ja: '家庭教師・個人教育',
    es: 'Tutoría Privada',
    zh: '家庭私人教师指导',
    ar: 'دروس خاصة',
    hi: 'निजी ट्यूशन',
  },
  'Self-taught': {
    en: 'Self-taught',
    fr: 'Autodidacte',
    ja: '独学',
    es: 'Autodidacta',
    zh: '自学成才',
    ar: 'عصامي (تعليم ذاتي)',
    hi: 'स्व-शिक्षित',
  },
  'Historical records': {
    en: 'Historical records',
    fr: 'Archives historiques',
    ja: '歴史的記録',
    es: 'Registros históricos',
    zh: '历史档案记录',
    ar: 'السجلات التاريخية',
    hi: 'ऐतिहासिक रिकॉर्ड',
  },
  'University studies': {
    en: 'University studies',
    fr: 'Études universitaires',
    ja: '大学修学',
    es: 'Estudios universitarios',
    zh: '大学深造',
    ar: 'دراسات جامعية',
    hi: 'विश्वविद्यालय अध्ययन',
  },
  'Statesman': {
    en: 'Statesman',
    fr: 'Homme d\'État',
    ja: '政治家・経世家',
    es: 'Hombre de Estado',
    zh: '杰出政治家',
    ar: 'رجل دولة',
    hi: 'राजनेता',
  },
};

// Royal and Presidential Titles
const rulerTitleTranslations: Record<string, Record<Language, string>> = {
  'King of Great Britain': {
    en: 'King of Great Britain',
    fr: 'Roi de Grande-Bretagne',
    ja: 'グレートブリテン国王',
    es: 'Rey de Gran Bretaña',
    zh: '大不列颠国王',
    ar: 'ملك بريطانيا العظمى',
    hi: 'ग्रेट ब्रिटेन के राजा',
  },
  'King of the United Kingdom': {
    en: 'King of the United Kingdom',
    fr: 'Roi du Royaume-Uni',
    ja: 'イギリス国王',
    es: 'Rey del Reino Unido',
    zh: '英国国王',
    ar: 'ملك المملكة المتحدة',
    hi: 'यूनाइटेड किंगडम के राजा',
  },
  'Queen of the United Kingdom': {
    en: 'Queen of the United Kingdom',
    fr: 'Reine du Royaume-Uni',
    ja: 'イギリス女王',
    es: 'Reina del Reino Unido',
    zh: '英国女王',
    ar: 'ملكة المملكة المتحدة',
    hi: 'यूनाइटेड किंगडम की रानी',
  },
  'President of the United States': {
    en: 'President of the United States',
    fr: 'Président des États-Unis',
    ja: 'アメリカ合衆国大統領',
    es: 'Presidente de los Estados Unidos',
    zh: '美国总统',
    ar: 'رئيس الولايات المتحدة',
    hi: 'संयुक्त राज्य अमेरिका के राष्ट्रपति',
  },
  'King of France': {
    en: 'King of France',
    fr: 'Roi de France',
    ja: 'フランス国王',
    es: 'Rey de Francia',
    zh: '法国国王',
    ar: 'ملك فرنسا',
    hi: 'फ्रांस के राजा',
  },
  'President of the French Republic': {
    en: 'President of the French Republic',
    fr: 'Président de la République Française',
    ja: 'フランス共和国大統領',
    es: 'Presidente de la República Francesa',
    zh: '法兰西共和国总统',
    ar: 'رئيس الجمهورية الفرنسية',
    hi: 'फ्रांसीसी गणराज्य के राष्ट्रपति',
  },
  'Emperor of the French': {
    en: 'Emperor of the French',
    fr: 'Empereur des Français',
    ja: 'フランス皇帝',
    es: 'Emperador de los Franceses',
    zh: '法兰西第一帝国皇帝',
    ar: 'إمبراطور الفرنسيين',
    hi: 'फ्रांसीसियों के सम्राट',
  },
  'Thirteen British Colonies': {
    en: 'Thirteen British Colonies',
    fr: 'Treize Colonies Britanniques',
    ja: '13植民地（独立前）',
    es: 'Trece Colonias Británicas',
    zh: '北美十三殖民地',
    ar: 'المستعمرات البريطانية الثلاث عشرة',
    hi: 'तेरह ब्रिटिश उपनिवेश',
  },
  'Pre-Independence': {
    en: 'Pre-Independence',
    fr: 'Avant l\'Indépendance',
    ja: '独立前',
    es: 'Pre-Independencia',
    zh: '独立前时期',
    ar: 'قبل الاستقلال',
    hi: 'स्वतंत्रता पूर्व',
  },
  'British Colonial Era': {
    en: 'British Colonial Era',
    fr: 'Époque Coloniale Britannique',
    ja: '英領植民地時代',
    es: 'Época Colonial Británica',
    zh: '英国殖民时期',
    ar: 'الحقبة الاستعمارية البريطانية',
    hi: 'ब्रिटिश औपनिवेशिक काल',
  },
};

// Sources Category Translations
const sourceCategoryTranslations: Record<string, Record<Language, string>> = {
  'Official Government Archive': {
    en: 'Official Government Archive',
    fr: 'Archives Gouvernementales Officielles',
    ja: '政府公式アーカイブ',
    es: 'Archivo Oficial del Gobierno',
    zh: '政府官方档案',
    ar: 'الأرشيف الحكومي الرسمي',
    hi: 'आधिकारिक सरकारी अभिलेख',
  },
  'Parliamentary & Legislative Records': {
    en: 'Parliamentary & Legislative Records',
    fr: 'Archives Parlementaires & Législatives',
    ja: '議会・立法記録',
    es: 'Registros Parlamentarios y Legislativos',
    zh: '议会与立法记录',
    ar: 'السجلات البرلمانية والتشريعية',
    hi: 'संसदीय और विधायी रिकॉर्ड',
  },
  'Historical Reference Encyclopedia': {
    en: 'Historical Reference Encyclopedia',
    fr: 'Encyclopédie Historique de Référence',
    ja: '歴史百科事典',
    es: 'Enciclopedia Histórica de Referencia',
    zh: '历史权威百科',
    ar: 'موسوعة مرجعية تاريخية',
    hi: 'ऐतिहासिक संदर्भ विश्वकोश',
  },
  'National Historical Repository': {
    en: 'National Historical Repository',
    fr: 'Dépôt Historique National',
    ja: '国立公文書・歴史記録庫',
    es: 'Repositorio Histórico Nacional',
    zh: '国家历史文献库',
    ar: 'المستودع التاريخي الوطني',
    hi: 'राष्ट्रीय ऐतिहासिक भंडार',
  },
  'Biographical & Career Record': {
    en: 'Biographical & Career Record',
    fr: 'Dossier Biographique & de Carrière',
    ja: '伝記・経歴記録',
    es: 'Registro Biográfico y de Carrera',
    zh: '人物传记与履历',
    ar: 'السجل البيوغرافي والمهني',
    hi: 'जीवनी और करियर रिकॉर्ड',
  },
  'National Portrait Collection': {
    en: 'National Portrait Collection',
    fr: 'Collection Nationale de Portraits',
    ja: '国立肖像画コレクション',
    es: 'Colección Nacional de Retratos',
    zh: '国家肖像艺术馆藏',
    ar: 'مجموعة اللوحات الوطنية',
    hi: 'राष्ट्रीय चित्र संग्रह',
  },
  'Historical Record': {
    en: 'Historical Record',
    fr: 'Document Historique',
    ja: '歴史的記録',
    es: 'Registro Histórico',
    zh: '历史档案',
    ar: 'سجل تاريخي',
    hi: 'ऐतिहासिक रिकॉर्ड',
  },
};

// Era names translation map
const eraNameTranslations: Record<string, Record<Language, string>> = {
  'Whig Ascendancy': {
    en: 'Whig Ascendancy',
    fr: 'Ascendance Whig',
    ja: 'ホイッグ党の優勢',
    es: 'Ascendencia Whig',
    zh: '辉格党鼎盛期',
    ar: 'هيمنة الويغ',
    hi: 'व्हिग प्रभुत्व',
  },
  'Pitt & The Wars': {
    en: 'Pitt & The Wars',
    fr: 'Pitt et les Guerres',
    ja: '小ピットと対仏戦争',
    es: 'Pitt y las Guerras',
    zh: '小皮特与战争时期',
    ar: 'بيت والحروب',
    hi: 'पिट और युद्ध',
  },
  'Victorian Reform': {
    en: 'Victorian Reform',
    fr: 'Réformes Victoriennes',
    ja: 'ヴィクトリア朝の改革',
    es: 'Reforma Victoriana',
    zh: '维多利亚时代改革',
    ar: 'الإصلاح الفيكتوري',
    hi: 'विक्टोरियन सुधार',
  },
  'World Wars & Consensus': {
    en: 'World Wars & Consensus',
    fr: 'Guerres Mondiales & Consensus',
    ja: '世界大戦と戦後合意',
    es: 'Guerras Mundiales y Consenso',
    zh: '世界大战与战后共识',
    ar: 'الحروب العالمية والتوافق',
    hi: 'विश्व युद्ध और आम सहमति',
  },
  'Modern Politics': {
    en: 'Modern Politics',
    fr: 'Politique Moderne',
    ja: '現代の政治',
    es: 'Política Moderna',
    zh: '现代政治时期',
    ar: 'السياسة الحديثة',
    hi: 'आधुनिक राजनीति',
  },
};

export function getLocalizedRole(role: string, lang: Language): string {
  if (lang === 'en') return role;
  return (
    completeRoleTranslations[role]?.[lang] ||
    roleTranslations[role]?.[lang] ||
    extraRoleTranslations[role]?.[lang] ||
    role
  );
}

export function getLocalizedInstitution(inst: string | undefined, lang: Language): string {
  if (!inst) return '';
  if (lang === 'en') return inst;
  return (
    completeInstitutionTranslations[inst]?.[lang] ||
    institutionTranslations[inst]?.[lang] ||
    extraInstitutionTranslations[inst]?.[lang] ||
    inst
  );
}

export function getLocalizedHighlightTitle(title: string, lang: Language): string {
  if (lang === 'en') return title;
  return (
    completeHighlightTitleTranslations[title]?.[lang] ||
    highlightTitleTranslations[title]?.[lang] ||
    title
  );
}

export function getLocalizedSchool(school: string, lang: Language): string {
  if (lang === 'en') return school;
  return (
    extraSchoolTranslations[school]?.[lang] ||
    schoolTranslations[school]?.[lang] ||
    school
  );
}

export function getLocalizedPriorOffice(office: string | undefined, lang: Language): string {
  if (!office) return '';
  if (lang === 'en') return office;
  return (
    extraPriorOfficeTranslations[office]?.[lang] ||
    completeRoleTranslations[office]?.[lang] ||
    roleTranslations[office]?.[lang] ||
    extraRoleTranslations[office]?.[lang] ||
    office
  );
}

export function getLocalizedDateSpan(span: string, lang: Language): string {
  if (!span || lang === 'en') return span;

  const exactDateSpans: Record<string, Record<Exclude<Language, 'en'>, string>> = {
    'Pre-Independence': {
      fr: "Avant l'indépendance",
      ja: '独立前',
      es: 'Pre-independencia',
      zh: '独立前',
      ar: 'قبل الاستقلال',
      hi: 'स्वतंत्रता पूर्व',
    },
    '6–8 Sep 2022': {
      fr: '6–8 sept. 2022',
      ja: '2022年9月6日–8日',
      es: '6–8 sep. 2022',
      zh: '2022年9月6日–8日',
      ar: '6–8 سبتمبر 2022',
      hi: '6–8 सित. 2022',
    },
    '8 Sep 2022 – present': {
      fr: '8 sept. 2022 – présent',
      ja: '2022年9月8日–現在',
      es: '8 sep. 2022 – presente',
      zh: '2022年9月8日–至今',
      ar: '8 سبتمبر 2022 – الحاضر',
      hi: '8 सित. 2022 – वर्तमान',
    },
  };

  if (exactDateSpans[span]?.[lang]) {
    return exactDateSpans[span][lang];
  }

  const presentWord: Record<Exclude<Language, 'en'>, string> = {
    fr: 'présent',
    ja: '現在',
    es: 'presente',
    zh: '至今',
    ar: 'الحاضر',
    hi: 'वर्तमान',
  };

  const caretakerWord: Record<Exclude<Language, 'en'>, string> = {
    fr: '(intérimaire)',
    ja: '（暫定）',
    es: '(interino)',
    zh: '（看守）',
    ar: '(تصريف أعمال)',
    hi: '(कार्यवाहक)',
  };

  let result = span;
  result = result.replace(/\s*\(caretaker\)/gi, () =>
    lang === 'ja' || lang === 'zh' ? caretakerWord[lang] : ` ${caretakerWord[lang]}`
  );
  result = result.replace(/\bpresent\b/gi, presentWord[lang]);
  return result;
}

export function getLocalizedYearsToNo10(yearsText: string | undefined, lang: Language): string {
  if (!yearsText) return '';
  if (lang === 'en') return yearsText;
  
  // Format like "20 years" or "5 years"
  const match = yearsText.match(/^(\d+)\s*years?$/i);
  if (match) {
    const num = match[1];
    switch (lang) {
      case 'fr': return `${num} ans`;
      case 'ja': return `${num}年間`;
      case 'es': return `${num} años`;
      case 'zh': return `${num}年`;
      case 'ar': return `${num} سنة`;
      case 'hi': return `${num} वर्ष`;
      default: return yearsText;
    }
  }

  if (yearsText === '38 years (via legendary military command)') {
    switch (lang) {
      case 'fr': return '38 ans (via un commandement militaire légendaire)';
      case 'ja': return '38年間（伝説的な軍司令官を経て）';
      case 'es': return '38 años (mediante un legendario mando militar)';
      case 'zh': return '38年（经由传奇军旅生涯）';
      case 'ar': return '38 سنة (عبر قيادة عسكرية أسطورية)';
      case 'hi': return '38 वर्ष (दिग्गज सैन्य कमान के माध्यम से)';
      default: return yearsText;
    }
  }

  if (yearsText.includes('Years of public service')) {
    switch (lang) {
      case 'fr': return 'Années de service public';
      case 'ja': return '長年の公職経歴';
      case 'es': return 'Años de servicio público';
      case 'zh': return '多年公共服务经历';
      case 'ar': return 'سنوات من الخدمة العامة';
      case 'hi': return 'सार्वजनिक सेवा के वर्ष';
      default: return yearsText;
    }
  }

  return yearsText;
}

export function getLocalizedRulerTitle(title: string | undefined, lang: Language): string {
  if (!title) return '';
  if (lang === 'en') return title;

  if (completeRulerTitleTranslations[title]?.[lang]) {
    return completeRulerTitleTranslations[title][lang]!;
  }
  
  // Check exact match
  if (rulerTitleTranslations[title]?.[lang]) {
    return rulerTitleTranslations[title][lang];
  }

  // Check partial matches
  for (const [key, map] of Object.entries(rulerTitleTranslations)) {
    if (title.includes(key) && map[lang]) {
      return title.replace(key, map[lang]);
    }
  }

  return title;
}

export function getLocalizedRulerName(name: string, lang: Language): string {
  if (lang === 'en') return name;

  if (completeRulerNameTranslations[name]?.[lang]) {
    return completeRulerNameTranslations[name][lang]!;
  }

  const rulerNameMap: Record<string, Record<Language, string>> = {
    'British Colonial Era': {
      en: 'British Colonial Era',
      fr: 'Époque Coloniale Britannique',
      ja: '英領植民地時代',
      es: 'Época Colonial Británica',
      zh: '英国殖民时期',
      ar: 'الحقبة الاستعمارية البريطانية',
      hi: 'ब्रिटिश औपनिवेशिक काल',
    },
    'George I': {
      en: 'George I',
      fr: 'George Ier',
      ja: 'ジョージ1世',
      es: 'Jorge I',
      zh: '乔治一世',
      ar: 'جورج الأول',
      hi: 'जॉर्ज प्रथम',
    },
    'George II': {
      en: 'George II',
      fr: 'George II',
      ja: 'ジョージ2世',
      es: 'Jorge II',
      zh: '乔治二世',
      ar: 'جورج الثاني',
      hi: 'जॉर्ज द्वितीय',
    },
    'George III': {
      en: 'George III',
      fr: 'George III',
      ja: 'ジョージ3世',
      es: 'Jorge III',
      zh: '乔治三世',
      ar: 'جورج الثالث',
      hi: 'जॉर्ज तृतीय',
    },
    'George IV': {
      en: 'George IV',
      fr: 'George IV',
      ja: 'ジョージ4世',
      es: 'Jorge IV',
      zh: '乔治四世',
      ar: 'جورج الرابع',
      hi: 'जॉर्ज चतुर्थ',
    },
    'William IV': {
      en: 'William IV',
      fr: 'Guillaume IV',
      ja: 'ウィリアム4世',
      es: 'Guillermo IV',
      zh: '威廉四世',
      ar: 'وليام الرابع',
      hi: 'विलियम चतुर्थ',
    },
    'Victoria': {
      en: 'Victoria',
      fr: 'Victoria',
      ja: 'ヴィクトリア女王',
      es: 'Victoria',
      zh: '维多利亚女王',
      ar: 'فيكتوريا',
      hi: 'विक्टोरिया',
    },
    'Edward VII': {
      en: 'Edward VII',
      fr: 'Édouard VII',
      ja: 'エドワード7世',
      es: 'Eduardo VII',
      zh: '爱德华七世',
      ar: 'إدوارد السابع',
      hi: 'एडवर्ड सप्तम',
    },
    'George V': {
      en: 'George V',
      fr: 'George V',
      ja: 'ジョージ5世',
      es: 'Jorge V',
      zh: '乔治五世',
      ar: 'جورج الخامس',
      hi: 'जॉर्ज पंचम',
    },
    'Edward VIII': {
      en: 'Edward VIII',
      fr: 'Édouard VIII',
      ja: 'エドワード8世',
      es: 'Eduardo VIII',
      zh: '爱德华八世',
      ar: 'إدوارد الثامن',
      hi: 'एडवर्ड अष्टम',
    },
    'George VI': {
      en: 'George VI',
      fr: 'George VI',
      ja: 'ジョージ6世',
      es: 'Jorge VI',
      zh: '乔治六世',
      ar: 'جورج السادس',
      hi: 'जॉर्ज षष्ठम',
    },
    'Elizabeth II': {
      en: 'Elizabeth II',
      fr: 'Élisabeth II',
      ja: 'エリザベス2世',
      es: 'Isabel II',
      zh: '伊丽莎白二世',
      ar: 'إليزابيث الثانية',
      hi: 'एलिजाबेथ द्वितीय',
    },
    'Charles III': {
      en: 'Charles III',
      fr: 'Charles III',
      ja: 'チャールズ3世',
      es: 'Carlos III',
      zh: '查尔斯三世',
      ar: 'تشارلز الثالث',
      hi: 'चार्ल्स तृतीय',
    },
    'Louis XV': {
      en: 'Louis XV',
      fr: 'Louis XV',
      ja: 'ルイ15世',
      es: 'Luis XV',
      zh: '路易十五',
      ar: 'لويس الخامس عشر',
      hi: 'लुई पंद्रहवें',
    },
    'Louis XVI': {
      en: 'Louis XVI',
      fr: 'Louis XVI',
      ja: 'ルイ16世',
      es: 'Luis XVI',
      zh: '路易十六',
      ar: 'لويس السادس عشر',
      hi: 'लुई सोलहवें',
    },
    'Napoleon Bonaparte': {
      en: 'Napoleon Bonaparte',
      fr: 'Napoléon Bonaparte',
      ja: 'ナポレオン・ボナパルト',
      es: 'Napoleón Bonaparte',
      zh: '拿破仑·波拿巴',
      ar: 'نابليون بونابرت',
      hi: 'नेपोलियन बोनापार्ट',
    },
    'Napoleon III': {
      en: 'Napoleon III',
      fr: 'Napoléon III',
      ja: 'ナポレオン3世',
      es: 'Napoleón III',
      zh: '拿破仑三世',
      ar: 'نابليون الثالث',
      hi: 'नेपोलियन तृतीय',
    },
    'Charles de Gaulle': {
      en: 'Charles de Gaulle',
      fr: 'Charles de Gaulle',
      ja: 'シャルル・ド・ゴール',
      es: 'Charles de Gaulle',
      zh: '夏尔·戴高乐',
      ar: 'شارل ديغول',
      hi: 'चार्ल्स डी गॉल',
    },
    'François Mitterrand': {
      en: 'François Mitterrand',
      fr: 'François Mitterrand',
      ja: 'フランソワ・ミッテラン',
      es: 'François Mitterrand',
      zh: '弗朗索瓦·密特朗',
      ar: 'فرانسوا ميتران',
      hi: 'फ़्राँस्वा मितरां',
    },
    'Jacques Chirac': {
      en: 'Jacques Chirac',
      fr: 'Jacques Chirac',
      ja: 'ジャック・シラク',
      es: 'Jacques Chirac',
      zh: '雅克·希拉克',
      ar: 'جاك شيراك',
      hi: 'जैक्स शिराक',
    },
    'Emmanuel Macron': {
      en: 'Emmanuel Macron',
      fr: 'Emmanuel Macron',
      ja: 'エマニュエル・マクロン',
      es: 'Emmanuel Macron',
      zh: '埃马纽埃尔·马克龙',
      ar: 'إيمانويل ماكرون',
      hi: 'इमैनुएल मैक्रों',
    },
    'George Washington': {
      en: 'George Washington',
      fr: 'George Washington',
      ja: 'ジョージ・ワシントン',
      es: 'George Washington',
      zh: '乔治·华盛顿',
      ar: 'جورج واشنطن',
      hi: 'जॉर्ज वाशिंगटन',
    },
    'Thomas Jefferson': {
      en: 'Thomas Jefferson',
      fr: 'Thomas Jefferson',
      ja: 'トーマス・ジェファーソン',
      es: 'Thomas Jefferson',
      zh: '托马斯·杰斐逊',
      ar: 'توماس جيفرسون',
      hi: 'थॉमस जेफरसन',
    },
    'Abraham Lincoln': {
      en: 'Abraham Lincoln',
      fr: 'Abraham Lincoln',
      ja: 'エイブラハム・リンカーン',
      es: 'Abraham Lincoln',
      zh: '亚伯拉罕·林肯',
      ar: 'أبراهام لينكولن',
      hi: 'अब्राहम लिंकन',
    },
    'Franklin D. Roosevelt': {
      en: 'Franklin D. Roosevelt',
      fr: 'Franklin D. Roosevelt',
      ja: 'フランクリン・D・ルーズベルト',
      es: 'Franklin D. Roosevelt',
      zh: '富兰克林·D·罗斯福',
      ar: 'فرانكلين د. روزفلت',
      hi: 'फ्रैंकलिन डी. रूजवेल्ट',
    },
    'John F. Kennedy': {
      en: 'John F. Kennedy',
      fr: 'John F. Kennedy',
      ja: 'ジョン・F・ケネディ',
      es: 'John F. Kennedy',
      zh: '约翰·F·肯尼迪',
      ar: 'جون ف. كينيدي',
      hi: 'जॉन एफ. कैनेडी',
    },
    'Ronald Reagan': {
      en: 'Ronald Reagan',
      fr: 'Ronald Reagan',
      ja: 'ロナルド・レーガン',
      es: 'Ronald Reagan',
      zh: '罗纳德·里根',
      ar: 'رونالد ريغان',
      hi: 'रोनाल्ड रीगन',
    },
    'Bill Clinton': {
      en: 'Bill Clinton',
      fr: 'Bill Clinton',
      ja: 'ビル・クリントン',
      es: 'Bill Clinton',
      zh: '比尔·克林顿',
      ar: 'بيل كلينتون',
      hi: 'बिल क्लिंटन',
    },
    'Barack Obama': {
      en: 'Barack Obama',
      fr: 'Barack Obama',
      ja: 'バラク・オバマ',
      es: 'Barack Obama',
      zh: '贝拉克·奥巴马',
      ar: 'باراك أوباما',
      hi: 'बराक ओबामा',
    },
    'Donald Trump': {
      en: 'Donald Trump',
      fr: 'Donald Trump',
      ja: 'ドナルド・トランプ',
      es: 'Donald Trump',
      zh: '唐纳德·特朗普',
      ar: 'دونالد ترامب',
      hi: 'डोनाल्ड ट्रंप',
    },
    'Joe Biden': {
      en: 'Joe Biden',
      fr: 'Joe Biden',
      ja: 'ジョー・バイデン',
      es: 'Joe Biden',
      zh: '乔·拜登',
      ar: 'جو بايدن',
      hi: 'जो बिडेन',
    },
  };

  return rulerNameMap[name]?.[lang] || name;
}

export function getLocalizedSourceCategory(category: string | undefined, lang: Language): string {
  if (!category) return '';
  if (lang === 'en') return category;
  return sourceCategoryTranslations[category]?.[lang] || category;
}

export function getLocalizedEraName(eraName: string, lang: Language): string {
  if (lang === 'en') return eraName;
  return eraNameTranslations[eraName]?.[lang] || eraName;
}

export const pmNameTranslations: Record<string, Record<Language, string>> = {
  'Robert Walpole': {
    en: 'Robert Walpole',
    fr: 'Robert Walpole',
    ja: 'ロバート・ウォルポール',
    es: 'Robert Walpole',
    zh: '罗伯特·沃波尔',
    ar: 'روبرت والبول',
    hi: 'रॉबर्ट वालपोल',
  },
  'William Pitt the Elder': {
    en: 'William Pitt the Elder',
    fr: "William Pitt l'Ancien",
    ja: '大ピット（ウィリアム・ピット）',
    es: 'William Pitt el Viejo',
    zh: '老威廉·皮特',
    ar: 'ويليام بيت الأكبر',
    hi: 'विलियम पिट द एल्डर',
  },
  'Lord North': {
    en: 'Lord North',
    fr: 'Lord North',
    ja: 'ノース卿',
    es: 'Lord North',
    zh: '诺斯勋爵',
    ar: 'اللورد نورث',
    hi: 'लॉर्ड नॉर्थ',
  },
  'William Pitt the Younger': {
    en: 'William Pitt the Younger',
    fr: 'William Pitt le Jeune',
    ja: '小ピット（ウィリアム・ピット）',
    es: 'William Pitt el Joven',
    zh: '小威廉·皮特',
    ar: 'ويليام بيت الأصغر',
    hi: 'विलियम पिट द यंगर',
  },
  'Spencer Perceval': {
    en: 'Spencer Perceval',
    fr: 'Spencer Perceval',
    ja: 'スペンサー・パーシヴァル',
    es: 'Spencer Perceval',
    zh: '斯宾塞·珀西瓦尔',
    ar: 'سبنسر بيرسيفال',
    hi: 'स्पेंसर पर्सेवल',
  },
  'Robert Jenkinson, 2nd Earl of Liverpool': {
    en: 'Robert Jenkinson, 2nd Earl of Liverpool',
    fr: 'Robert Jenkinson, 2e comte de Liverpool',
    ja: 'ロバート・ジェンキンソン（第2代リヴァプール伯爵）',
    es: 'Robert Jenkinson, 2º conde de Liverpool',
    zh: '罗伯特·詹金逊，第二代利物浦伯爵',
    ar: 'روبرت جنكنسون، إيرل ليفربول الثاني',
    hi: 'रॉबर्ट जेनकिंसन, लिवरपूल के दूसरे अर्ल',
  },
  'Arthur Wellesley, 1st Duke of Wellington': {
    en: 'Arthur Wellesley, 1st Duke of Wellington',
    fr: 'Arthur Wellesley, 1er duc de Wellington',
    ja: 'アーサー・ウェルズリー（初代ウェリントン公爵）',
    es: 'Arthur Wellesley, 1.er duque de Wellington',
    zh: '阿瑟·韦尔斯利，第一代威灵顿公爵',
    ar: 'آرثر ويليسلي، دوق ولنجتون الأول',
    hi: 'आर्थर वेलेस्ली, वेलिंगटन के पहले ड्यूक',
  },
  'Charles Grey, 2nd Earl Grey': {
    en: 'Charles Grey, 2nd Earl Grey',
    fr: 'Charles Grey, 2e comte Grey',
    ja: 'チャールズ・グレイ（第2代グレイ伯爵）',
    es: 'Charles Grey, 2º conde Grey',
    zh: '查尔斯·格雷，第二代格雷伯爵',
    ar: 'تشارلز غراي، إيرل غراي الثاني',
    hi: 'चार्ल्स ग्रे, दूसरे अर्ल ग्रे',
  },
  'Robert Peel': {
    en: 'Robert Peel',
    fr: 'Robert Peel',
    ja: 'ロバート・ピール',
    es: 'Robert Peel',
    zh: '罗伯特·皮尔',
    ar: 'روبرت بيل',
    hi: 'रॉबर्ट पील',
  },
  'Lord Melbourne': {
    en: 'Lord Melbourne',
    fr: 'Lord Melbourne',
    ja: 'メルバーン子爵',
    es: 'Lord Melbourne',
    zh: '墨尔本勋爵',
    ar: 'اللورد ملبورن',
    hi: 'लॉर्ड मेलबर्न',
  },
  'Lord Palmerston': {
    en: 'Lord Palmerston',
    fr: 'Lord Palmerston',
    ja: 'パーマストン子爵',
    es: 'Lord Palmerston',
    zh: '帕麦斯顿勋爵',
    ar: 'اللورد بالمرستون',
    hi: 'लॉर्ड पामर्स्टन',
  },
  'Benjamin Disraeli': {
    en: 'Benjamin Disraeli',
    fr: 'Benjamin Disraeli',
    ja: 'ベンジャミン・ディズレーリ',
    es: 'Benjamin Disraeli',
    zh: '本杰明·迪斯雷利',
    ar: 'بنجامين دزرائيلي',
    hi: 'बेंजामिन डिसराएली',
  },
  'William Gladstone': {
    en: 'William Gladstone',
    fr: 'William Gladstone',
    ja: 'ウィリアム・グラッドストン',
    es: 'William Gladstone',
    zh: '威廉·格莱斯顿',
    ar: 'ويليام غلادستون',
    hi: 'विलियम ग्लैडस्टोन',
  },
  'Lord Salisbury': {
    en: 'Lord Salisbury',
    fr: 'Lord Salisbury',
    ja: 'ソールズベリー侯爵',
    es: 'Lord Salisbury',
    zh: '索尔兹伯里勋爵',
    ar: 'اللورد سالزبوري',
    hi: 'लॉर्ड सैलिसबरी',
  },
  'H. H. Asquith': {
    en: 'H. H. Asquith',
    fr: 'H. H. Asquith',
    ja: 'H・H・アスキス',
    es: 'H. H. Asquith',
    zh: 'H·H·阿斯奎斯',
    ar: 'هربرت هنري أسكويث',
    hi: 'एच. एच. एस्क्विथ',
  },
  'David Lloyd George': {
    en: 'David Lloyd George',
    fr: 'David Lloyd George',
    ja: 'デビッド・ロイド・ジョージ',
    es: 'David Lloyd George',
    zh: '大卫·劳合·乔治',
    ar: 'ديفيد لويد جورج',
    hi: 'डेविड लॉयड जॉर्ज',
  },
  'Neville Chamberlain': {
    en: 'Neville Chamberlain',
    fr: 'Neville Chamberlain',
    ja: 'ネヴィル・チェンバレン',
    es: 'Neville Chamberlain',
    zh: '内维尔·张伯伦',
    ar: 'نيفيل تشامبرلين',
    hi: 'नेविल चेम्बरलेन',
  },
  'Winston Churchill': {
    en: 'Winston Churchill',
    fr: 'Winston Churchill',
    ja: 'ウィンストン・チャーチル',
    es: 'Winston Churchill',
    zh: '温斯顿·丘吉尔',
    ar: 'ونستون تشرشل',
    hi: 'विंस्टन चर्चिल',
  },
  'Clement Attlee': {
    en: 'Clement Attlee',
    fr: 'Clement Attlee',
    ja: 'クレメント・アトリー',
    es: 'Clement Attlee',
    zh: '克莱门特·艾德礼',
    ar: 'كليمنت أتلي',
    hi: 'क्लेमेंट एटली',
  },
  'Harold Macmillan': {
    en: 'Harold Macmillan',
    fr: 'Harold Macmillan',
    ja: 'ハロルド・マクミラン',
    es: 'Harold Macmillan',
    zh: '哈罗德·麦克米伦',
    ar: 'هارولد ماكميلان',
    hi: 'हेरोल्ड मैकमिलन',
  },
  'Harold Wilson': {
    en: 'Harold Wilson',
    fr: 'Harold Wilson',
    ja: 'ハロルド・ウィルソン',
    es: 'Harold Wilson',
    zh: '哈罗德·威尔逊',
    ar: 'هارولد ويلسون',
    hi: 'हेरोल्ड विल्सन',
  },
  'Edward Heath': {
    en: 'Edward Heath',
    fr: 'Edward Heath',
    ja: 'エドワード・ヒース',
    es: 'Edward Heath',
    zh: '爱德华·希思',
    ar: 'إدوارد هيث',
    hi: 'एडवर्ड हीथ',
  },
  'James Callaghan': {
    en: 'James Callaghan',
    fr: 'James Callaghan',
    ja: 'ジェームズ・キャラハン',
    es: 'James Callaghan',
    zh: '詹姆斯·卡拉汉',
    ar: 'جيمس كالاهان',
    hi: 'जेम्स कैलाघन',
  },
  'Margaret Thatcher': {
    en: 'Margaret Thatcher',
    fr: 'Margaret Thatcher',
    ja: 'マーガレット・サッチャー',
    es: 'Margaret Thatcher',
    zh: '玛格丽特·撒切尔',
    ar: 'مارغريت ثاتشر',
    hi: 'मार्गरेट थैचर',
  },
  'John Major': {
    en: 'John Major',
    fr: 'John Major',
    ja: 'ジョン・メージャー',
    es: 'John Major',
    zh: '约翰·梅杰',
    ar: 'جون ميجر',
    hi: 'जॉन मेजर',
  },
  'Tony Blair': {
    en: 'Tony Blair',
    fr: 'Tony Blair',
    ja: 'トニー・ブレア',
    es: 'Tony Blair',
    zh: '托尼·布莱尔',
    ar: 'توني بلير',
    hi: 'टोनी ब्लेयर',
  },
  'Gordon Brown': {
    en: 'Gordon Brown',
    fr: 'Gordon Brown',
    ja: 'ゴードン・ブラウン',
    es: 'Gordon Brown',
    zh: '戈登·布朗',
    ar: 'غوردون براون',
    hi: 'गॉर्डन ब्राउन',
  },
  'David Cameron': {
    en: 'David Cameron',
    fr: 'David Cameron',
    ja: 'デイヴィッド・キャメロン',
    es: 'David Cameron',
    zh: '戴维·卡梅伦',
    ar: 'ديفيد كاميرون',
    hi: 'डेविड कैमरन',
  },
  'Theresa May': {
    en: 'Theresa May',
    fr: 'Theresa May',
    ja: 'テリーザ・メイ',
    es: 'Theresa May',
    zh: '特蕾莎·梅',
    ar: 'تيريزا ماي',
    hi: 'थेरेसा मे',
  },
  'Boris Johnson': {
    en: 'Boris Johnson',
    fr: 'Boris Johnson',
    ja: 'ボリス・ジョンソン',
    es: 'Boris Johnson',
    zh: '鲍里斯·约翰逊',
    ar: 'بوريس جونسون',
    hi: 'बोरिस जॉनसन',
  },
  'Liz Truss': {
    en: 'Liz Truss',
    fr: 'Liz Truss',
    ja: 'リズ・トラス',
    es: 'Liz Truss',
    zh: '利兹·特拉斯',
    ar: 'ليز تراس',
    hi: 'लिज़ ट्रस',
  },
  'Rishi Sunak': {
    en: 'Rishi Sunak',
    fr: 'Rishi Sunak',
    ja: 'リシ・スナク',
    es: 'Rishi Sunak',
    zh: '里希·苏纳克',
    ar: 'ريشي سوناك',
    hi: 'ऋषि सुनक',
  },
  'Keir Starmer': {
    en: 'Keir Starmer',
    fr: 'Keir Starmer',
    ja: 'キア・スターマー',
    es: 'Keir Starmer',
    zh: '基尔·斯塔默',
    ar: 'كير ستارمر',
    hi: 'कीर स्टारमर',
  },
  'Andy Burnham': {
    en: 'Andy Burnham',
    fr: 'Andy Burnham',
    ja: 'アンディ・バーナム',
    es: 'Andy Burnham',
    zh: '安迪·伯纳姆',
    ar: 'أندي بيرنهام',
    hi: 'एंडी बर्नहैम',
  },
  'Spencer Compton, 1st Earl of Wilmington': {
    en: 'Spencer Compton, 1st Earl of Wilmington',
    fr: 'Spencer Compton, 1er comte de Wilmington',
    ja: 'スペンサー・コンプトン（初代ウィルミントン伯爵）',
    es: 'Spencer Compton, 1.er conde de Wilmington',
    zh: '斯宾塞·康普顿，第一代威尔明顿伯爵',
    ar: 'سبنسر كومبتون، إيرل ويلمنغتون الأول',
    hi: 'स्पेंसर कॉम्पटन, विलमिंगटन के पहले अर्ल',
  },
  'Henry Pelham': {
    en: 'Henry Pelham',
    fr: 'Henry Pelham',
    ja: 'ヘンリー・ペラム',
    es: 'Henry Pelham',
    zh: '亨利·佩勒姆',
    ar: 'هنري بيلهام',
    hi: 'हेनरी पेल्हम',
  },
  'Thomas Pelham-Holles, 1st Duke of Newcastle': {
    en: 'Thomas Pelham-Holles, 1st Duke of Newcastle',
    fr: 'Thomas Pelham-Holles, 1er duc de Newcastle',
    ja: 'トマス・ペラム＝ホリス（初代ニューカッスル公爵）',
    es: 'Thomas Pelham-Holles, 1.er duque de Newcastle',
    zh: '托马斯·佩勒姆-霍利斯，第一代纽卡斯尔公爵',
    ar: 'توماس بيلهام-هولز، دوق نيوكاسل الأول',
    hi: 'थॉमस पेल्हम-होलेस, न्यूकैसल के पहले ड्यूक',
  },
  'William Cavendish, 4th Duke of Devonshire': {
    en: 'William Cavendish, 4th Duke of Devonshire',
    fr: 'William Cavendish, 4e duc de Devonshire',
    ja: 'ウィリアム・キャヴェンディッシュ（第4代デヴォンシャー公爵）',
    es: 'William Cavendish, 4.º duque de Devonshire',
    zh: '威廉·卡文迪许，第四代德文郡公爵',
    ar: 'ويليام كافنديش، دوق ديفونشير الرابع',
    hi: 'विलियम कैवेंडिश, डेवनशायर के चौथे ड्यूक',
  },
  'John Stuart, 3rd Earl of Bute': {
    en: 'John Stuart, 3rd Earl of Bute',
    fr: 'John Stuart, 3e comte de Bute',
    ja: 'ジョン・ステュアート（第3代ビュート伯爵）',
    es: 'John Stuart, 3.er conde de Bute',
    zh: '约翰·斯图尔特，第三代比特伯爵',
    ar: 'جون ستيوارت، إيرل بيوت الثالث',
    hi: 'जॉन स्टुअर्ट, ब्यूट के तीसरे अर्ल',
  },
  'George Grenville': {
    en: 'George Grenville',
    fr: 'George Grenville',
    ja: 'ジョージ・グレンヴィル',
    es: 'George Grenville',
    zh: '乔治·格伦维尔',
    ar: 'جورج غرنفيل',
    hi: 'जॉर्ज ग्रेनविल',
  },
  'Charles Watson-Wentworth, 2nd Marquess of Rockingham': {
    en: 'Charles Watson-Wentworth, 2nd Marquess of Rockingham',
    fr: 'Charles Watson-Wentworth, 2e marquis de Rockingham',
    ja: 'チャールズ・ワトソン＝ウェントワース（第2代ロッキンガム侯爵）',
    es: 'Charles Watson-Wentworth, 2.º marqués de Rockingham',
    zh: '查尔斯·沃森-温特沃斯，第二代罗金汉侯爵',
    ar: 'تشارلز واتسون-وينتورث، ماركيز روكينغهام الثاني',
    hi: 'चार्ल्स वॉटसन-वेंटवर्थ, रॉकिंघम के दूसरे मार्क्वेस',
  },
  'Augustus FitzRoy, 3rd Duke of Grafton': {
    en: 'Augustus FitzRoy, 3rd Duke of Grafton',
    fr: 'Augustus FitzRoy, 3e duc de Grafton',
    ja: 'オーガスタス・フィッツロイ（第3代グラフトン公爵）',
    es: 'Augustus FitzRoy, 3.er duque de Grafton',
    zh: '奥古斯都·菲茨罗伊，第三代格拉夫顿公爵',
    ar: 'أوغسطس فيتزروي، دوق غرافتون الثالث',
    hi: 'ऑगस्टस फिट्ज़रॉय, ग्राफ्टन के तीसरे ड्यूक',
  },
  'William Petty, 2nd Earl of Shelburne': {
    en: 'William Petty, 2nd Earl of Shelburne',
    fr: 'William Petty, 2e comte de Shelburne',
    ja: 'ウィリアム・ペティ（第2代シェルバーン伯爵）',
    es: 'William Petty, 2.º conde de Shelburne',
    zh: '威廉·配第，第二代谢尔本伯爵',
    ar: 'ويليام بيتي، إيرل شيلبورن الثاني',
    hi: 'विलियम पेटी, शेलबर्न के दूसरे अर्ल',
  },
  'William Cavendish-Bentinck, 3rd Duke of Portland': {
    en: 'William Cavendish-Bentinck, 3rd Duke of Portland',
    fr: 'William Cavendish-Bentinck, 3e duc de Portland',
    ja: 'ウィリアム・キャヴェンディッシュ＝ベンティンク（第3代ポートランド公爵）',
    es: 'William Cavendish-Bentinck, 3.er duque de Portland',
    zh: '威廉·卡文迪许-本廷克，第三代波特兰公爵',
    ar: 'ويليام كافنديش-بنتينك، دوق بورتلاند الثالث',
    hi: 'विलियम कैवेंडिश-बेंटिंक, पोर्टलैंड के तीसरे ड्यूक',
  },
  'Henry Addington': {
    en: 'Henry Addington',
    fr: 'Henry Addington',
    ja: 'ヘンリー・アディントン',
    es: 'Henry Addington',
    zh: '亨利·阿丁顿',
    ar: 'هنري أدينغتون',
    hi: 'हेनरी एडिंगटन',
  },
  'William Wyndham Grenville, 1st Baron Grenville': {
    en: 'William Wyndham Grenville, 1st Baron Grenville',
    fr: 'William Wyndham Grenville, 1er baron Grenville',
    ja: 'ウィリアム・グレンヴィル（初代グレンヴィル男爵）',
    es: 'William Wyndham Grenville, 1.er barón Grenville',
    zh: '威廉·温德姆·格伦维尔，第一代格伦维尔男爵',
    ar: 'ويليام ويندهام غرنفيل، البارون غرنفيل الأول',
    hi: 'विलियम विंडहैम ग्रेनविल, पहले बैरन ग्रेनविल',
  },
  'George Canning': {
    en: 'George Canning',
    fr: 'George Canning',
    ja: 'ジョージ・カニング',
    es: 'George Canning',
    zh: '乔治·坎宁',
    ar: 'جورج كانينغ',
    hi: 'जॉर्ज कैनिंग',
  },
  'Frederick John Robinson, 1st Viscount Goderich': {
    en: 'Frederick John Robinson, 1st Viscount Goderich',
    fr: 'Frederick John Robinson, 1er vicomte Goderich',
    ja: 'フレデリック・ジョン・ロビンソン（初代ゴドリッチ子爵）',
    es: 'Frederick John Robinson, 1.er vizconde Goderich',
    zh: '弗雷德里克·约翰·罗宾逊，第一代戈德里奇子爵',
    ar: 'فريدريك جون روبنسون، الفيكونت غودريتش الأول',
    hi: 'फ्रेडरिक जॉन रॉबिन्सन, पहले विस्काउंट गोडेरिच',
  },
  'John Russell, 1st Earl Russell': {
    en: 'John Russell, 1st Earl Russell',
    fr: 'John Russell, 1er comte Russell',
    ja: 'ジョン・ラッセル（初代ラッセル伯爵）',
    es: 'John Russell, 1.er conde Russell',
    zh: '约翰·罗素，第一代罗素伯爵',
    ar: 'جون راسل، إيرل راسل الأول',
    hi: 'जॉन रसेल, पहले अर्ल रसेल',
  },
  'Edward Smith-Stanley, 14th Earl of Derby': {
    en: 'Edward Smith-Stanley, 14th Earl of Derby',
    fr: 'Edward Smith-Stanley, 14e comte de Derby',
    ja: 'エドワード・スミス＝スタンリー（第14代ダービー伯爵）',
    es: 'Edward Smith-Stanley, 14.º conde de Derby',
    zh: '爱德华·史密斯-斯坦利，第十四代德比伯爵',
    ar: 'إدوارد سميث-ستانلي، إيرل ديربي الرابع عشر',
    hi: 'एडवर्ड स्मिथ-स्टैनली, डर्बी के 14वें अर्ल',
  },
  'George Hamilton-Gordon, 4th Earl of Aberdeen': {
    en: 'George Hamilton-Gordon, 4th Earl of Aberdeen',
    fr: 'George Hamilton-Gordon, 4e comte d\'Aberdeen',
    ja: 'ジョージ・ハミルトン＝ゴードン（第4代アバディーン伯爵）',
    es: 'George Hamilton-Gordon, 4.º conde de Aberdeen',
    zh: '乔治·汉密尔顿-戈登，第四代阿伯丁伯爵',
    ar: 'جورج هاميلتون-غوردون، إيرل أبردين الرابع',
    hi: 'जॉर्ज हैमिल्टन-गॉर्डन, एबरडीन के चौथे अर्ल',
  },
  'Archibald Primrose, 5th Earl of Rosebery': {
    en: 'Archibald Primrose, 5th Earl of Rosebery',
    fr: 'Archibald Primrose, 5e comte de Rosebery',
    ja: 'アーチボルド・プリムローズ（第5代ローズベリー伯爵）',
    es: 'Archibald Primrose, 5.º conde de Rosebery',
    zh: '阿奇博尔德·普里姆罗斯，第五代罗斯伯里伯爵',
    ar: 'أرشيبالد بريمروز، إيرل روزبيري الخامس',
    hi: 'आर्चीबाल्ड प्रिमरोज़, रोज़बेरी के पांचवें अर्ल',
  },
  'Arthur Balfour': {
    en: 'Arthur Balfour',
    fr: 'Arthur Balfour',
    ja: 'アーサー・バルフォア',
    es: 'Arthur Balfour',
    zh: '阿瑟·贝尔福',
    ar: 'آرثر بلفور',
    hi: 'आर्थर बाल्फोर',
  },
  'Henry Campbell-Bannerman': {
    en: 'Henry Campbell-Bannerman',
    fr: 'Henry Campbell-Bannerman',
    ja: 'ヘンリー・キャンベル＝バナマン',
    es: 'Henry Campbell-Bannerman',
    zh: '亨利·坎贝尔-班纳曼',
    ar: 'هنري كامبل-بانرمان',
    hi: 'हेनरी कैंपबेल-बैनरमैन',
  },
  'Bonar Law': {
    en: 'Bonar Law',
    fr: 'Bonar Law',
    ja: 'ボナー・ロー',
    es: 'Bonar Law',
    zh: '博纳·劳',
    ar: 'بونار لو',
    hi: 'बोनार लॉ',
  },
  'Stanley Baldwin': {
    en: 'Stanley Baldwin',
    fr: 'Stanley Baldwin',
    ja: 'スタンリー・ボールドウィン',
    es: 'Stanley Baldwin',
    zh: '斯坦利·鲍德温',
    ar: 'ستانلي بالدوين',
    hi: 'स्टैनली बाल्डविन',
  },
  'Ramsay MacDonald': {
    en: 'Ramsay MacDonald',
    fr: 'Ramsay MacDonald',
    ja: 'ラムゼイ・マクドナルド',
    es: 'Ramsay MacDonald',
    zh: '拉姆齐·麦克唐纳',
    ar: 'رامزي ماكدونالد',
    hi: 'रैमसे मैकडॉनल्ड',
  },
  'Anthony Eden': {
    en: 'Anthony Eden',
    fr: 'Anthony Eden',
    ja: 'アンソニー・イーデン',
    es: 'Anthony Eden',
    zh: '安东尼·艾登',
    ar: 'أنتوني إيدن',
    hi: 'एंथनी ईडन',
  },
  'Alec Douglas-Home': {
    en: 'Alec Douglas-Home',
    fr: 'Alec Douglas-Home',
    ja: 'アレック・ダグラス＝ヒューム',
    es: 'Alec Douglas-Home',
    zh: '亚历克·道格拉斯-霍姆',
    ar: 'أليك دوغلاس-هيوم',
    hi: 'एलेक डगलस-होम',
  },
};

export function getLocalizedPMName(name: string, lang: Language): string {
  if (lang === 'en') return name;
  return pmNameTranslations[name]?.[lang] || name;
}

export function getLocalizedNodeDescription(nodeId: string, originalDescription: string, lang: Language): string {
  if (lang === 'en') return originalDescription;
  return (
    additionalCareerNodeDescriptions[nodeId]?.[lang] ||
    careerNodeDescriptions[nodeId]?.[lang] ||
    originalDescription
  );
}

export function getLocalizedHighlightDescription(title: string, originalDescription: string, lang: Language): string {
  if (lang === 'en') return originalDescription;
  return (
    additionalHighlightDescriptionsA[title]?.[lang] ||
    additionalHighlightDescriptionsB[title]?.[lang] ||
    tenureHighlightDescriptions[title]?.[lang] ||
    originalDescription
  );
}

export function getLocalizedCareerData(careerData: PMCareerData, lang: Language): PMCareerData {
  if (lang === 'en') return careerData;

  const localizedNodes: CareerNode[] = careerData.nodes.map(node => {
    return {
      ...node,
      role: getLocalizedRole(node.role, lang),
      institutionOrDept: node.institutionOrDept ? getLocalizedInstitution(node.institutionOrDept, lang) : undefined,
      years: getLocalizedDateSpan(node.years, lang),
      description: getLocalizedNodeDescription(node.id, node.description, lang),
    };
  });

  return {
    ...careerData,
    educationSummary: {
      school: getLocalizedSchool(careerData.educationSummary.school, lang),
      higherEducation: getLocalizedSchool(careerData.educationSummary.higherEducation, lang),
      qualifications: careerData.educationSummary.qualifications
        ? getLocalizedSchool(careerData.educationSummary.qualifications, lang)
        : undefined,
    },
    milestones: {
      ...careerData.milestones,
      yearsToNo10: getLocalizedYearsToNo10(careerData.milestones.yearsToNo10, lang),
      highestPriorOffice: getLocalizedPriorOffice(careerData.milestones.highestPriorOffice, lang),
    },
    nodes: localizedNodes,
  };
}

export function getLocalizedTenureHighlights(highlights: PMTenureHighlights, lang: Language): PMTenureHighlights {
  if (lang === 'en') return highlights;

  const localizeRuler = (ruler: ContemporaryRuler): ContemporaryRuler => ({
    ...ruler,
    name: getLocalizedRulerName(ruler.name, lang),
    roleTitle: getLocalizedRulerTitle(ruler.roleTitle, lang),
    reignOrTerm: getLocalizedDateSpan(ruler.reignOrTerm, lang),
  });

  return {
    ...highlights,
    highlights: highlights.highlights.map(item => ({
      ...item,
      title: getLocalizedHighlightTitle(item.title, lang),
      yearOrSpan: item.yearOrSpan ? getLocalizedDateSpan(item.yearOrSpan, lang) : undefined,
      description: getLocalizedHighlightDescription(item.title, item.description, lang),
    })),
    contemporaries: {
      ukMonarchs: highlights.contemporaries.ukMonarchs.map(localizeRuler),
      usPresidents: highlights.contemporaries.usPresidents.map(localizeRuler),
      frenchRulers: highlights.contemporaries.frenchRulers.map(localizeRuler),
    },
  };
}

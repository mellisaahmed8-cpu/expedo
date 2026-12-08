export interface ProcedureCard {
  id: string;
  category: 'natural' | 'legal' | 'freelancer';
  entityType: string;
  sector: string;
  serviceType: 'تأسيس' | 'تعديل' | 'مرافقة' | 'شطب';
  title: string;
  mode: 'حضوري' | 'عن بعد';
  duration: string;
  authority: string;
  definition: string;
  documents: { name: string; downloadable?: boolean; templateName?: string }[];
  fees: string;
  portalUrl: string;
  portalSteps: string[];
  legalTips: string[];
}

export interface RequestItem {
  id: string;
  ref: string;
  clientName: string;
  companyGroup?: string;
  legalForm: string;
  serviceTitle: string;
  serviceType: string;
  employee: string;
  priority: 'عاجلة' | 'عالية' | 'عادية';
  status: 'طلب جديد' | 'قيد المعالجة' | 'مراجعة الإدارة' | 'جاهزة للتسليم' | 'تم التسليم' | 'متأخرة';
  progress: number;
  dueDate: string;
  steps: { label: string; done: boolean }[];
}

export const PROCEDURES: ProcedureCard[] = [
  {
    id: 'proc-1',
    category: 'legal',
    entityType: 'شركة ذات مسؤولية محدودة (SARL)',
    sector: 'إنتاج / تجارة / خدمات',
    serviceType: 'تأسيس',
    title: 'القيد في السجل التجاري الإلكتروني للشركات (CNRC)',
    mode: 'عن بعد',
    duration: 'من 24 إلى 72 ساعة',
    authority: 'المركز الوطني للسجل التجاري (CNRC)',
    definition: 'إجراء قانوني إلزامي يمنح الشركة الشخصية المعنوية والصفة التجارية لممارسة النشاط الاقتصادي بصفة رسمية في الجزائر.',
    documents: [
      { name: 'نسخة من القانون الأساسي التأسيسي الموثق' },
      { name: 'عقد الملكية أو عقد الإيجار التجاري باسم الشركة' },
      { name: 'نسخة من بطاقة التعريف الوطنية للمسير والشركاء' },
      { name: 'وصل تسديد حقوق الطابع وحقوق القيد في السجل التجاري' },
      { name: 'استمارة طلب القيد (نموذج CNRC)', downloadable: true, templateName: 'Formulaire_CNRC_PM.pdf' }
    ],
    fees: 'تتراوح بين 12,000 دج و 28,000 دج حسب رأس المال الاجتماعي + 4,000 دج طابع جبائي.',
    portalUrl: 'https://sidjilcom.cnrc.dz',
    portalSteps: [
      'الدخول إلى بوابة سجل كوم وإنشاء حساب مسير.',
      'حجز التسمية التجارية والحصول على شهادة التسمية.',
      'رفع نسخ الوثائق الموثقة بصيغة PDF واضحة.',
      'الدفع الإلكتروني أو إرفاق وصل البنك واستلام المستخرج الإلكتروني.'
    ],
    legalTips: [
      'تأكد من مطابقة رموز الأنشطة (Codes d’activités) مع مدونة الأنشطة الاقتصادية المحينة.',
      'يجب التصريح بالوجود لدى مفتشية الضرائب (G8) في أجل أقصاه 30 يوماً من تاريخ القيد.'
    ]
  },
  {
    id: 'proc-2',
    category: 'natural',
    entityType: 'تاجر قار (شخص طبيعي)',
    sector: 'تجارة التجزئة / الخدمات',
    serviceType: 'تأسيس',
    title: 'التصريح بالوجود وطلب الرقم الجبائي (NIF) وبطاقة C20',
    mode: 'حضوري',
    duration: 'من 1 إلى 3 أيام عمل',
    authority: 'مفتشية الضرائب الإقليمية / مديرية الضرائب الولائية',
    definition: 'تسجيل التاجر لدى الإدارة الجبائية لتحديد النظام الضريبي (الجزافي الوحيد IFU أو الحقيقي) والحصول على رقم التعريف الجبائي.',
    documents: [
      { name: 'نسخة طبق الأصل من مستخرج السجل التجاري' },
      { name: 'نسخة من عقد إيجار أو ملكية المحل التجاري' },
      { name: 'بطاقة الإقامة وشهادة الميلاد' },
      { name: 'استمارة التصريح بالوجود (نموذج G8)', downloadable: true, templateName: 'Declaration_G8.pdf' },
      { name: 'استمارة طلب رقم التعريف الجبائي (C20)', downloadable: true, templateName: 'Demande_NIF_C20.pdf' }
    ],
    fees: 'مجاني (مع إلزامية تسديد الحد الأدنى للضريبة الجزافية الوحيدة عند إيداع التصريح التقديري G12).',
    portalUrl: 'https://jibayatic.mfdgi.gov.dz',
    portalSteps: [
      'ملء استمارة G8 و C20 وتوقيعها من طرف المعني.',
      'إيداع الملف لدى مصلحة الوعاء بمفتشية الضرائب التابع لها مقر النشاط.',
      'استلام شهادة الوجود ثم سحب بطاقة التعريف الجبائي NIF.'
    ],
    legalTips: [
      'التأخر عن التصريح بالوجود لأكثر من 30 يوماً يعرضك لغرامة جبائية فورية.',
      'احتفظ بنسخة مؤشر عليها من استمارة G8 لفتح الحساب البنكي التجاري.'
    ]
  },
  {
    id: 'proc-3',
    category: 'freelancer',
    entityType: 'مقاول ذاتي (Auto-Entrepreneur)',
    sector: 'الخدمات الرقمية / الاستشارات / الحرف',
    serviceType: 'تأسيس',
    title: 'الحصول على بطاقة المقاول الذاتي والانخراط في CASNOS',
    mode: 'عن بعد',
    duration: 'من 3 إلى 7 أيام عمل',
    authority: 'الوكالة الوطنية للمقاول الذاتي (ANAE)',
    definition: 'نظام قانوني مبسط يسمح للشباب وأصحاب المهارات الفردية بممارسة نشاط مربح بصفة رسمية دون الحاجة لمحل تجاري أو سجل تجاري.',
    documents: [
      { name: 'رقم التعريف الوطني (NIN) من بطاقة التعريف البيومترية' },
      { name: 'صورة شمسية بخلفية بيضاء' },
      { name: 'شهادة الإقامة حديثة' },
      { name: 'شهادة تثبت المؤهل أو الخبرة (إن تطلب النشاط ذلك)' }
    ],
    fees: 'مجاني لاستخراج البطاقة + ضريبة جزافية مخفضة 0.5% من رقم الأعمال السنوي واشتراك سنوي مخفض في CASNOS.',
    portalUrl: 'https://anae.dz',
    portalSteps: [
      'التسجيل في المنصة الرقمية للوكالة الوطنية للمقاول الذاتي.',
      'اختيار رمز النشاط من قائمة الأنشطة المؤهلة (أكثر من 1300 نشاط).',
      'تحميل الوثائق ومتابعة حالة الطلب حتى صدور البطاقة الرقمية والورقية.'
    ],
    legalTips: [
      'يشترط ألا يتجاوز رقم الأعمال السنوي 5 ملايين دينار جزائري (500 مليون سنتيم).',
      'يمكن للمقاول الذاتي توطين نشاطه في مقر إقامته الشخصي بشكل قانوني تماماً.'
    ]
  }
];

export const INITIAL_REQUESTS: RequestItem[] = [
  {
    id: '1',
    ref: 'EXP-2026-1001',
    clientName: 'شركة معاذ تكستيل (SARL)',
    companyGroup: 'مجموعة معاذ',
    legalForm: 'SARL',
    serviceTitle: 'تأسيس شركة + سجل تجاري + NIF',
    serviceType: 'تأسيس',
    employee: 'akram',
    priority: 'عاجلة',
    status: 'قيد المعالجة',
    progress: 75,
    dueDate: '2026-12-08',
    steps: [
      { label: 'استلام الوثائق ومراجعة القانون الأساسي', done: true },
      { label: 'حجز التسمية والقيد في CNRC', done: true },
      { label: 'إيداع التصريح بالوجود G8 وطلب NIF', done: true },
      { label: 'استخراج الرقم الإحصائي NIS وتسليم الملف', done: false }
    ]
  },
  {
    id: '2',
    ref: 'EXP-2026-1002',
    clientName: 'مؤسسة MCIE للاستيراد',
    companyGroup: 'مجموعة البيان',
    legalForm: 'EURL',
    serviceTitle: 'تعديل القانون الأساسي وتوسيع النشاط',
    serviceType: 'تعديل',
    employee: 'feriel',
    priority: 'عالية',
    status: 'مراجعة الإدارة',
    progress: 60,
    dueDate: '2026-12-10',
    steps: [
      { label: 'تحرير محضر الجمعية العامة الاستثنائية', done: true },
      { label: 'توثيق العقد التعديلي ونشره في BOAL', done: true },
      { label: 'تعديل السجل التجاري الإلكتروني', done: false }
    ]
  },
  {
    id: '3',
    ref: 'EXP-2026-1003',
    clientName: 'أيمن مكي - استشارات رقمية',
    legalForm: 'مقاول ذاتي',
    serviceTitle: 'مرافقة استخراج بطاقة المقاول الذاتي',
    serviceType: 'تأسيس',
    employee: 'ali',
    priority: 'عادية',
    status: 'جاهزة للتسليم',
    progress: 100,
    dueDate: '2026-12-05',
    steps: [
      { label: 'التسجيل في بوابة ANAE', done: true },
      { label: 'استخراج البطاقة والتصريح لدى الضرائب', done: true }
    ]
  },
  {
    id: '4',
    ref: 'EXP-2026-1004',
    clientName: 'مؤسسة النور للتجهيز',
    legalForm: 'تاجر قار',
    serviceTitle: 'تسوية الوضعية الجبائية G12',
    serviceType: 'مرافقة',
    employee: 'aaba',
    priority: 'عاجلة',
    status: 'متأخرة',
    progress: 40,
    dueDate: '2026-12-03',
    steps: [
      { label: 'جرد الفواتير ورقم الأعمال السنوي', done: true },
      { label: 'إيداع التصريح لدى مفتشية الضرائب', done: false }
    ]
  }
];

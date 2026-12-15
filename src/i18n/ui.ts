export const LOCALES = ['ar', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'ar';

export const DIR: Record<Locale, 'rtl' | 'ltr'> = { ar: 'rtl', en: 'ltr' };
export const HTML_LANG: Record<Locale, string> = { ar: 'ar', en: 'en' };
export const LOCALE_NAME: Record<Locale, string> = { ar: 'العربية', en: 'English' };
export const OG_LOCALE: Record<Locale, string> = { ar: 'ar_QA', en: 'en_US' };

/** Verified personal details. Never edit to unverified values. */
export const SITE = {
  url: 'https://salahegla.com',
  email: 'salah.egla@gmail.com',
  phone: '+974 30606821',
  phoneHref: '+97430606821',
  linkedin: 'https://www.linkedin.com/in/salaheldeen-ijla/',
  linkedinLabel: 'linkedin.com/in/salaheldeen-ijla',
  orcid: 'https://orcid.org/0009-0001-5820-6218',
  orcidLabel: '0009-0001-5820-6218',
  /** Google Scholar profile. Stored without `hl=`, so a visitor gets the
   *  profile in their own language rather than one forced on them.
   *  Empty here would omit the About link and the sameAs entry entirely,
   *  which is how this stayed out of the markup until the ID was confirmed. */
  scholar: 'https://scholar.google.com/citations?user=iAPPresAAAAJ',
  nameAr: 'صلاح الدين مازن العجلة',
  nameEn: 'Salaheldean Elegla',
  cityAr: 'الدوحة، قطر',
  cityEn: 'Doha, Qatar',
  tagEn: 'Economic Researcher',
} as const;

/* ============================================================
   ONE AUTHOR, SEVERAL SPELLINGS
   This work has appeared under more than one transliteration.
   Search engines and Google Scholar treat each spelling as a
   different person unless the variants are declared, which
   splits the citation record. They are declared in two places:
   the About page prints them for a human reader, and the Person
   JSON-LD carries them as alternateName for a machine.
   `nameAr` and `nameEn` above are the names actually displayed;
   these are only ever listed, never used as a byline.
   ============================================================ */

/** Printed on the About page under "Also published as". */
export const NAME_ALSO_PUBLISHED = [
  'صلاح الدين العجلة',
  'Salah Eldin Mazen Al-Ajla',
  'Salaheldeen Ijla',
] as const;

/** Every spelling, for Person.alternateName. Two of these are listed here and
 *  not on the About page: the short form the domain uses, and the initialised
 *  form Google Scholar carries on the English version of the Omran paper.
 *  Neither is a name to print under a title, but both are names a search
 *  engine has already indexed, and an unlisted variant is a second author. */
export const NAME_VARIANTS = [
  SITE.nameAr,
  SITE.nameEn,
  ...NAME_ALSO_PUBLISHED,
  'Salah Egla',
  'SM Elegla',
] as const;

export const ui = {
  ar: {
    // --- navigation ---
    'nav.home': 'الرئيسية',
    'nav.smes': 'المنشآت الصغيرة والمتوسطة',
    'nav.about': 'من أنا',
    'nav.research': 'الأبحاث',   // شريط التنقّل فقط؛ الاسم الكامل في research.h1
    'nav.articles': 'المقالات',
    'nav.reports': 'التقارير',   // شريط التنقّل فقط؛ الاسم الكامل في reports.h1
    'nav.published': 'منشورة ومحكَّمة',
    'nav.readings': 'قراءات نقدية',
    'nav.projects': 'المشاريع',
    'nav.contact': 'تواصل معي',
    'nav.cta': 'تواصل معي',
    'nav.more': 'المزيد ضمن الأبحاث',
    'nav.menu': 'القائمة',
    'nav.openMenu': 'فتح القائمة',
    'nav.closeMenu': 'إغلاق القائمة',
    'nav.skip': 'تخطَّ إلى المحتوى',
    'nav.lang': 'اللغة',
    'nav.switchTo': 'English',
    'nav.primary': 'التنقّل الرئيسي',

    // --- home ---
    'home.title': 'باحث في تمويل المنشآت الصغيرة والمتوسطة',
    'home.desc':
      'باحث في تمويل المنشآت الصغيرة والمتوسطة. عشر سنوات في تحليل الائتمان وإقراض المنشآت الصغيرة، وأبحاث من الدوحة في وصول المنشآت إلى التمويل والبنية المؤسسية للائتمان في قطر والخليج.',
    'home.eyebrow': 'باحث اقتصادي · الدوحة',
    'home.h1': 'باحث في تمويل المنشآت الصغيرة والمتوسطة',
    'home.sub':
      'عملتُ من 2015 إلى 2024 في تحليل الائتمان وإقراض المنشآت الصغيرة في شركة فاتن بغزة، وأدرتُ محفظة إقراض قيمتها 10 ملايين دولار، وأبحث اليوم من الدوحة في تمويل المنشآت في قطر والخليج.',
    'home.cta1': 'تواصل معي',
    'home.cta2': 'أعمالي في تمويل المنشآت',
    /* Eyebrow names the field, heading names the four strands: two different
       things, where «مجالات التخصّص» above «مجالات العمل» would say one twice. */
    'home.expertise.eyebrow': 'تمويل المنشآت الصغيرة والمتوسطة',
    'home.expertise.h': 'مجالات العمل',
    'home.articles.eyebrow': 'الأوراق البحثية',
    'home.articles.h': 'أحدث الأوراق',
    'home.articles.all': 'كل الأوراق البحثية',
    'home.projects.eyebrow': 'المشاريع',
    'home.projects.h': 'أطر عمل ونماذج تحليلية',
    'home.projects.all': 'كل المشاريع',
    'home.smes.eyebrow': 'المنشآت الصغيرة والمتوسطة',
    'home.smes.h': 'أحدث ما نُشر في تمويل المنشآت',
    'home.smes.all': 'كل أعمالي في تمويل المنشآت',
    'home.other.eyebrow': 'خارج تمويل المنشآت',
    'home.other.h': 'أبحاث اقتصادية أخرى',
    'home.other.lead':
      'أعمال في اقتصاديات التنمية واقتصادات الخليج والطاقة والإدارة العامة، إلى جانب قراءات نقدية في أدبيات التنمية.',
    'home.credentials.eyebrow': 'مؤشّرات موثّقة',
    'home.credentials.h': 'خلفية مهنية موثّقة',
    'home.credentials.note': 'كل رقم هنا موثّق، ولا تُعرض أي أرقام تقديرية أو ترويجية.',

    // --- SME hub ---
    'smes.title': 'تمويل المنشآت الصغيرة والمتوسطة',
    'smes.desc':
      'أعمال بحثية وتقارير ومقالات في تمويل المنشآت الصغيرة والمتوسطة: وصولها إلى الائتمان، وتقييم جدارتها الائتمانية، وأثر برامج تمويلها في قطر والخليج والمنطقة العربية.',
    'smes.h1': 'تمويل المنشآت الصغيرة والمتوسطة',
    'smes.intro':
      'تجمع هذه الصفحة أعمالي في تمويل المنشآت الصغيرة والمتوسطة، وتُسمّى في بلدان عربية أخرى المشروعات الصغيرة والمتوسطة، وفي قطر الشركات الصغيرة والمتوسطة. وتتناول هذه الأعمال وصول المنشآت إلى الائتمان، وتقييم جدارتها الائتمانية، وأثر برامج تمويلها في قطر والخليج والمنطقة العربية.',
    'smes.group.research': 'أبحاث',
    'smes.group.reports': 'تقارير',
    'smes.group.articles': 'مقالات',
    'smes.backTo': 'كل أعمال تمويل المنشآت',
    'smes.related': 'من الأعمال نفسها',
    'smes.partOf': 'ضمن أعمال تمويل المنشآت الصغيرة والمتوسطة',

    // --- published & refereed ---
    'published.title': 'الأوراق المنشورة والمحكَّمة',
    'published.desc':
      'الأعمال التي صدرت خارج هذا الموقع: بحث محكَّم في مجلة عُمران، وتحليلات اقتصادية صادرة عن وحدة الدراسات الاقتصادية في المركز العربي للأبحاث ودراسة السياسات.',
    'published.h1': 'الأوراق المنشورة والمحكَّمة',
    'published.intro':
      'ما صدر من هذه الأعمال خارج الموقع: في مجلة محكَّمة، أو عن مؤسسة بحثية. لكل عمل هنا صفحة على الموقع بملخّصه وبيانات نشره، ورابط إلى نصّه في موضعه الأصلي حيث يكون متاحًا.',
    'published.refereed': 'محكَّم',
    'published.venue': 'جهة النشر',
    'published.all': 'سجلّ النشر كاملًا',
    'published.readHere': 'الصفحة على الموقع',
    'published.readSource': 'النص في موضعه الأصلي',
    'published.empty': 'لا توجد أعمال منشورة بهذه اللغة بعد.',
    'published.note':
      'الأعمال غير المنشورة خارجيًّا، وهي أوراق العمل والتقارير والمقالات، معروضة في أقسامها على الموقع.',

    // --- certificates & training ---
    'nav.certs': 'الشهادات والتدريب',
    'certs.title': 'الشهادات والتدريب المهني',
    'certs.desc':
      'الشهادات المهنية والدبلومات والبرامج والدورات التدريبية في تمويل المنشآت الصغيرة والمتوسطة والتمويل الأصغر والائتمان والمصارف والاقتصاد القياسي، مع نسخ الشهادات.',
    'certs.h1': 'الشهادات والتدريب المهني',
    'certs.intro':
      'سجلّ التدريب المهني مجمّعًا بحسب الموضوع، الأحدث أولًا في كل مجموعة. وحيث تتوفّر نسخة الشهادة يمكن عرضها من بطاقتها، وحيث تتيح الجهة المانحة التحقّق العلني منها فالرابط إليه في البطاقة نفسها.',
    'certs.all': 'سجلّ الشهادات والتدريب كاملًا',
    'certs.view': 'عرض الشهادة',
    'certs.verify': 'التحقّق من الشهادة',
    'certs.withheld': 'الشهادة محفوظة، ولم تُنشر صورتها لأنها تحمل رقم الهوية وتاريخ الميلاد.',
    'certs.close': 'إغلاق',
    'certs.period': 'المدّة',
    'certs.note':
      'تتبع تسمية كل بطاقة ما تنصّ عليه شهادتها: شهادة مهنية أو دبلوم أو برنامج أو دورة أو ورشة. فالشهادة المهنية تعني اجتياز اختبارها، وشهادة البرنامج تعني استيفاء متطلباته، وشهادة الورشة تعني المشاركة فيها.',

    // --- about ---
    'about.title': 'من أنا: السيرة المهنية والخبرات والأبحاث',
    'about.desc': 'السيرة المهنية والخبرات العملية والمؤهّلات الأكاديمية والأوراق البحثية ومنهجية العمل.',
    'about.h1': 'من أنا',
    'about.bio': 'نبذة مهنية',
    'about.alsoAs': 'يُنشر له أيضًا باسم',
    'about.expertise': 'مجالات الخبرة',
    'about.interests': 'الاهتمامات البحثية',
    'about.experience': 'الخبرات العملية',
    'about.education': 'المؤهّلات العلمية',
    'about.certs': 'الشهادات والدورات المهنية',
    'about.publications': 'الأبحاث والأوراق',
    'about.published': 'أوراق منشورة ومحكَّمة',
    'about.working': 'أوراق عمل غير منشورة',
    'about.method': 'منهجية العمل',
    'about.tools': 'الأدوات',
    'about.cta.h': 'مهتمّ بالتعاون البحثي؟',
    'about.cta.p': 'يسعدني التواصل بشأن الأوراق البحثية أو التعاون الأكاديمي.',

    // --- services ---

    // --- articles ---
    'articles.title': 'المقالات',
    'articles.desc': 'مقالات وأدلّة عملية ودراسات حالة في الاقتصاد والتمويل.',
    'articles.h1': 'المقالات',
    'articles.intro': 'مقالات وأدلّة عملية ودراسات حالة، بلغة أقرب للممارسة منها إلى الورقة الأكاديمية.',
    'research.title': 'الأوراق البحثية',
    'research.desc': 'أوراق بحثية محكَّمة وغير منشورة وموجزات سياسات في الاقتصاد والتمويل والتنمية.',
    'research.h1': 'الأوراق البحثية',
    'research.intro': 'أوراق محكَّمة ومنشورة، وأوراق عمل غير منشورة، وموجزات سياسات. كل ورقة بملخّص على الموقع ونصّها الكامل للتحميل.',
    'research.published': 'منشورة ومحكَّمة',
    'research.unpublished': 'غير منشورة',
    'research.backToAll': 'كل الأوراق البحثية',
    'research.empty': 'لا توجد أوراق مطابقة',
    'reports.title': 'التقارير الاقتصادية',
    'reports.desc': 'تقارير اقتصادية دورية عن تمويل المنشآت الصغيرة والمتوسطة وريادة الأعمال في قطر والخليج، مبنية على بيانات منشورة.',
    'reports.h1': 'التقارير الاقتصادية',
    'reports.intro':
      'تقارير قصيرة تجمع بيانات منشورة متفرّقة في سلسلة واحدة متّصلة، وتفصل صراحةً بين ما ينشره المصدر وما يحسبه الباحث.',
    'reports.backToAll': 'كل التقارير الاقتصادية',
    'reports.empty': 'لا توجد تقارير مطابقة',
    'articles.search': 'ابحث في العناوين والملخّصات',
    'articles.searchLabel': 'بحث',
    'articles.filterCat': 'التصنيف',
    'articles.filterType': 'نوع المحتوى',
    'articles.all': 'الكل',
    'articles.results': 'نتيجة',
    'articles.resultsPlural': 'نتائج',
    'articles.empty': 'لا توجد نتائج مطابقة',
    'articles.emptyHint': 'جرّب كلمة بحث أخرى أو أعد ضبط عوامل التصفية.',
    'articles.reset': 'إعادة ضبط',
    'articles.featured': 'مميّز',
    'articles.readMore': 'اقرأ المقال',
    'articles.comingSoon': 'قيد الإعداد',
    'articles.comingSoonNote': 'هذا العمل قيد الإعداد ولم يُنشر بعد.',
    'articles.abstract': 'الملخّص',
    'articles.published': 'تاريخ النشر',
    'articles.updated': 'آخر تحديث',
    'articles.author': 'الكاتب',
    'articles.toc': 'محتويات المقال',
    'articles.references': 'المراجع',
    'articles.share': 'مشاركة',
    'articles.copyLink': 'نسخ الرابط',
    'articles.copied': 'تم نسخ الرابط',
    'articles.print': 'طباعة',
    'articles.pdf': 'تحميل PDF',
    'articles.related': 'مقالات ذات صلة',
    'articles.backToAll': 'كل المقالات',
    'articles.noTranslation': 'هذه المادة متاحة بالعربية فقط حاليًا.',

    // --- projects ---
    'projects.title': 'المشاريع ودراسات الحالة',
    'projects.desc': 'أطر عمل ونماذج منهجية ودراسات حالة توضيحية في الجدوى والتحليل المالي.',
    'projects.h1': 'المشاريع ودراسات الحالة',
    'projects.intro': 'أطر عمل ونماذج منهجية توضّح طريقة التحليل والمخرجات.',
    'projects.sector': 'القطاع',
    'projects.type': 'نوع العمل',
    'projects.status': 'الحالة',
    'projects.question': 'السؤال أو المشكلة',
    'projects.methodology': 'المنهجية',
    'projects.scope': 'نطاق التحليل',
    'projects.tools': 'الأدوات المستخدمة',
    'projects.deliverables': 'المخرجات',
    'projects.value': 'القيمة المضافة',
    'projects.view': 'عرض التفاصيل',
    'projects.empty': 'لا توجد مشاريع منشورة بعد.',

    // --- consultation ---
    'contact.title': 'تواصل معي',
    'contact.desc': 'للتعاون البحثي أو الاستفسارات الأكاديمية أو طلبات التواصل المهني.',
    'contact.h1': 'تواصل معي',
    'contact.intro': 'للتعاون البحثي، أو مناقشة ورقة، أو أي استفسار مهني: املأ النموذج وسأعود إليك.',
    'contact.name': 'الاسم الكامل',
    'contact.email': 'البريد الإلكتروني',
    'contact.phone': 'رقم الهاتف',
    'contact.org': 'اسم الجهة أو المنشأة',
    'contact.country': 'الدولة',
    'contact.prefLang': 'لغة التواصل المفضّلة',
    'contact.subject': 'طبيعة التواصل',
    'contact.sector': 'القطاع',
    'contact.details': 'موضوع الرسالة',
    'contact.stage': 'مرحلة المشروع الحالية',
    'contact.timeframe': 'الإطار الزمني المتوقّع',
    'contact.channel': 'طريقة التواصل المفضّلة',
    'contact.consent': 'أوافق على استخدام بياناتي للردّ على طلبي فقط، وفق سياسة الخصوصية.',
    'contact.optional': 'اختياري',
    'contact.submit': 'إرسال الرسالة',
    'contact.sending': 'جارٍ الإرسال…',
    'contact.success': 'وصلتني رسالتك. سأعود إليك على البريد الذي أدخلته.',
    'contact.error': 'تعذّر الإرسال. يمكنك المراسلة مباشرة على البريد الإلكتروني.',
    'contact.reqField': 'هذا الحقل مطلوب.',
    'contact.reqEmail': 'أدخل بريدًا إلكترونيًا صحيحًا.',
    'contact.reqConsent': 'يلزم الموافقة للمتابعة.',
    'contact.direct': 'أو راسلني مباشرة',
    'contact.choose': 'اختر…',

    // --- newsletter / footer / misc ---
    'nl.h': 'النشرة البريدية',
    'nl.p': 'أحدث الأبحاث والتحليلات إلى بريدك.',
    'nl.email': 'بريدك الإلكتروني',
    'nl.submit': 'اشترك',
    'nl.success': 'تم تسجيل بريدك. شكرًا لك.',
    'foot.nav': 'روابط',
    'foot.contact': 'للتواصل',
    'foot.rights': 'جميع الحقوق محفوظة',
    'foot.privacy': 'سياسة الخصوصية',
    'foot.legalNote': 'هذا موقع مهني شخصي. المحتوى البحثي المعروض لأغراض معرفية ولا يُعدّ استشارة مالية أو قانونية مُلزِمة.',
    'crumb.home': 'الرئيسية',
    '404.h': 'الصفحة غير موجودة',
    '404.p': 'الرابط الذي فتحته غير صحيح أو أن الصفحة نُقلت.',
    '404.cta': 'العودة للرئيسية',
    'privacy.title': 'سياسة الخصوصية',
    'date.locale': 'ar',
  },

  en: {
    'nav.home': 'Home',
    /* "SMEs" where the Arabic nav carries the term in full. Arabic has no
       settled abbreviation for it, English does, and the full phrase would
       push the row past the 1160px wrapper. The page H1 says it in full. */
    'nav.smes': 'SMEs',
    'nav.about': 'About',
    'nav.research': 'Research',   // nav bar only; the full name lives in research.h1
    'nav.articles': 'Articles',
    'nav.reports': 'Reports',   // nav bar only; the full name lives in reports.h1
    'nav.published': 'Published & refereed',
    'nav.readings': 'Readings',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'nav.cta': 'Get in touch',
    'nav.more': 'More under Research',
    'nav.menu': 'Menu',
    'nav.openMenu': 'Open menu',
    'nav.closeMenu': 'Close menu',
    'nav.skip': 'Skip to content',
    'nav.lang': 'Language',
    'nav.switchTo': 'العربية',
    'nav.primary': 'Primary navigation',

    'home.title': 'A researcher in small and medium enterprise finance',
    'home.desc':
      'A researcher in small and medium enterprise finance. A decade in credit analysis and small-enterprise lending, and research from Doha on how these firms reach credit and on the institutional infrastructure of credit in Qatar and the Gulf.',
    'home.eyebrow': 'Economic researcher · Doha',
    'home.h1': 'A researcher in small and medium enterprise finance',
    'home.sub':
      'From 2015 to 2024 I worked in credit analysis and small-enterprise lending at FATEN in Gaza, where I managed a US$10 million lending portfolio. I now research enterprise finance in Qatar and the Gulf, from Doha.',
    'home.cta1': 'Get in touch',
    'home.cta2': 'My work on SME finance',
    /* Eyebrow names the field, heading names the four strands: two different
       things, where "Areas of focus" above "Areas of work" would say one twice. */
    'home.expertise.eyebrow': 'Small and medium enterprise finance',
    'home.expertise.h': 'Areas of work',
    'home.articles.eyebrow': 'Research papers',
    'home.articles.h': 'Latest papers',
    'home.articles.all': 'All research papers',
    'home.projects.eyebrow': 'Projects',
    'home.projects.h': 'Analytical frameworks and models',
    'home.projects.all': 'All projects',
    'home.smes.eyebrow': 'Small and medium enterprises',
    'home.smes.h': 'Latest work on SME finance',
    'home.smes.all': 'All my work on SME finance',
    'home.other.eyebrow': 'Beyond SME finance',
    'home.other.h': 'Other economic research',
    'home.other.lead':
      'Work on development economics, Gulf economies, energy and public administration, alongside critical readings in the development literature.',
    'home.credentials.eyebrow': 'Verified indicators',
    'home.credentials.h': 'A documented professional background',
    'home.credentials.note': 'Every figure here is documented; no estimated or promotional numbers are shown.',

    // --- SME hub ---
    'smes.title': 'Small and medium enterprise finance',
    'smes.desc':
      'Research, reports and articles on the financing of small and medium enterprises: how they reach credit, how their creditworthiness is assessed, and what the programmes that finance them achieve in Qatar, the Gulf and the Arab region.',
    'smes.h1': 'Small and medium enterprise finance',
    /* Not a literal rendering of the Arabic. The Arabic intro lists the three
       Arabic names for these firms because a reader searches with whichever
       one their country uses; the English equivalent of that service is to
       name the English variants, not to repeat the Arabic ones. */
    'smes.intro':
      'This page gathers my work on the financing of small and medium enterprises, also written small and medium-sized enterprises and abbreviated SMEs. It covers how these firms reach credit, how their creditworthiness is assessed from the lender’s side, and what the programmes that finance them achieve in Qatar, the Gulf and the wider Arab region.',
    'smes.group.research': 'Research',
    'smes.group.reports': 'Reports',
    'smes.group.articles': 'Articles',
    'smes.backTo': 'All SME finance work',
    'smes.related': 'From the same body of work',
    'smes.partOf': 'Part of the work on small and medium enterprise finance',

    // --- published & refereed ---
    'published.title': 'Published and refereed work',
    'published.desc':
      'The work that appeared outside this site: a peer-reviewed paper in Omran Journal, and economic analyses issued by the Economic Studies Unit at the Arab Center for Research and Policy Studies.',
    'published.h1': 'Published and refereed work',
    'published.intro':
      'The part of this record that appeared elsewhere: in a refereed journal, or under a research institution. Each one has a page here with its abstract and publication details, and a link to the full text where it sits.',
    'published.refereed': 'Peer-reviewed',
    'published.venue': 'Published in',
    'published.all': 'The full publication record',
    'published.readHere': 'The page on this site',
    'published.readSource': 'The text at its source',
    'published.empty': 'Nothing published in this language yet.',
    'published.note':
      'Work not published elsewhere, meaning the working papers, reports and articles, is listed in its own sections on this site.',

    // --- certificates & training ---
    'nav.certs': 'Certificates & training',
    'certs.title': 'Certificates and professional training',
    'certs.desc':
      'Professional certifications, diplomas, training programmes and courses in SME finance, microfinance, credit, banking and econometrics, with copies of the certificates.',
    'certs.h1': 'Certificates and professional training',
    'certs.intro':
      'The professional training record, grouped by subject and newest first within each group. Where a copy of the certificate is held, it opens from its card; where the issuer offers public verification, the link is on the card too.',
    'certs.all': 'The full certificates and training record',
    'certs.view': 'View certificate',
    'certs.verify': 'Verify certificate',
    'certs.withheld': 'Certificate held; its image is not published because it shows a national ID number and date of birth.',
    'certs.close': 'Close',
    'certs.period': 'Dates',
    'certs.note':
      'Each card is labelled as its certificate states: professional certification, diploma, programme, course or workshop. A certification means its examination was passed; a programme certificate attests that its requirements were fulfilled; a workshop certificate attests participation.',

    'about.title': 'About — Professional background, experience and research',
    'about.desc': 'Professional biography, work experience, academic qualifications, research output and working method.',
    'about.h1': 'About',
    'about.bio': 'Professional profile',
    'about.alsoAs': 'Also published as',
    'about.expertise': 'Areas of expertise',
    'about.interests': 'Research interests',
    'about.experience': 'Professional experience',
    'about.education': 'Education',
    'about.certs': 'Certifications and professional training',
    'about.publications': 'Research and papers',
    'about.published': 'Published, peer-reviewed',
    'about.working': 'Unpublished working papers',
    'about.method': 'How I work',
    'about.tools': 'Tools',
    'about.cta.h': 'Interested in research collaboration?',
    'about.cta.p': 'I would be glad to hear from you about papers or academic collaboration.',

    'articles.title': 'Articles',
    'articles.desc': 'Articles, practical guides and case studies on economics and finance.',
    'articles.h1': 'Articles',
    'articles.intro': 'Articles, practical guides and case studies — written closer to practice than to the academic paper.',
    'research.title': 'Research Papers',
    'research.desc': 'Peer-reviewed and unpublished research papers and policy briefs on economics, finance and development.',
    'research.h1': 'Research Papers',
    'research.intro': 'Peer-reviewed publications, unpublished working papers and policy briefs — each with a summary on the site and its full text available to download.',
    'research.published': 'Published & peer-reviewed',
    'research.unpublished': 'Unpublished',
    'research.backToAll': 'All research papers',
    'research.empty': 'No matching papers',
    'reports.title': 'Economic Reports',
    'reports.desc': 'Periodic data briefs on SME finance and entrepreneurship in Qatar and the Gulf, built entirely from published sources.',
    'reports.h1': 'Economic Reports',
    'reports.intro':
      'Short reports that assemble scattered published data into one continuous series, and state plainly which figures the source published and which the author derived.',
    'reports.backToAll': 'All economic reports',
    'reports.empty': 'No matching reports',
    'articles.search': 'Search titles and summaries',
    'articles.searchLabel': 'Search',
    'articles.filterCat': 'Category',
    'articles.filterType': 'Content type',
    'articles.all': 'All',
    'articles.results': 'result',
    'articles.resultsPlural': 'results',
    'articles.empty': 'No matching results',
    'articles.emptyHint': 'Try a different keyword or reset the filters.',
    'articles.reset': 'Reset',
    'articles.featured': 'Featured',
    'articles.readMore': 'Read the article',
    'articles.comingSoon': 'Coming soon',
    'articles.comingSoonNote': 'This work is in preparation and has not been published yet.',
    'articles.abstract': 'Abstract',
    'articles.published': 'Published',
    'articles.updated': 'Updated',
    'articles.author': 'Author',
    'articles.toc': 'Contents',
    'articles.references': 'References',
    'articles.share': 'Share',
    'articles.copyLink': 'Copy link',
    'articles.copied': 'Link copied',
    'articles.print': 'Print',
    'articles.pdf': 'Download PDF',
    'articles.related': 'Related articles',
    'articles.backToAll': 'All articles',
    'articles.noTranslation': 'This item is currently available in Arabic only.',

    'projects.title': 'Projects & Case Studies',
    'projects.desc': 'Analytical frameworks, methodological models and illustrative case studies.',
    'projects.h1': 'Projects & Case Studies',
    'projects.intro': 'Analytical frameworks and methodological models showing how the analysis and deliverables work.',
    'projects.sector': 'Sector',
    'projects.type': 'Type',
    'projects.status': 'Status',
    'projects.question': 'Question or problem',
    'projects.methodology': 'Methodology',
    'projects.scope': 'Scope of analysis',
    'projects.tools': 'Tools used',
    'projects.deliverables': 'Deliverables',
    'projects.value': 'Added value',
    'projects.view': 'View details',
    'projects.empty': 'No projects published yet.',

    'contact.title': 'Contact',
    'contact.desc': 'For research collaboration, academic enquiries, or professional correspondence.',
    'contact.h1': 'Get in touch',
    'contact.intro': 'For research collaboration, to discuss a paper, or any professional enquiry — fill in the form and I will reply.',
    'contact.name': 'Full name',
    'contact.email': 'Email address',
    'contact.phone': 'Phone number',
    'contact.org': 'Organization',
    'contact.country': 'Country',
    'contact.prefLang': 'Preferred language',
    'contact.subject': 'Nature of enquiry',
    'contact.sector': 'Sector',
    'contact.details': 'Your message',
    'contact.stage': 'Current project stage',
    'contact.timeframe': 'Expected timeframe',
    'contact.channel': 'Preferred contact method',
    'contact.consent': 'I agree that my details may be used only to respond to this request, per the privacy policy.',
    'contact.optional': 'optional',
    'contact.submit': 'Send message',
    'contact.sending': 'Sending…',
    'contact.success': 'Your message has been received. I will reply to the email you provided.',
    'contact.error': 'Sending failed. You can email me directly instead.',
    'contact.reqField': 'This field is required.',
    'contact.reqEmail': 'Enter a valid email address.',
    'contact.reqConsent': 'Consent is required to continue.',
    'contact.direct': 'Or contact me directly',
    'contact.choose': '— Select —',

    'nl.h': 'Newsletter',
    'nl.p': 'New research and analysis, straight to your inbox.',
    'nl.email': 'Your email address',
    'nl.submit': 'Subscribe',
    'nl.success': 'Your email has been registered. Thank you.',
    'foot.nav': 'Links',
    'foot.contact': 'Contact',
    'foot.rights': 'All rights reserved',
    'foot.privacy': 'Privacy policy',
    'foot.legalNote': 'This is a personal professional website. The research published here is for informational purposes and does not constitute binding financial or legal advice.',
    'crumb.home': 'Home',
    '404.h': 'Page not found',
    '404.p': 'The link you opened is incorrect, or the page has moved.',
    '404.cta': 'Back to home',
    'privacy.title': 'Privacy Policy',
    'date.locale': 'en',
  },
} as const;

export type UIKey = keyof (typeof ui)['ar'];

/** Translate a UI key for a locale, falling back to Arabic then to the key itself. */
export function useT(locale: Locale) {
  return function t(key: UIKey): string {
    return (ui[locale] as Record<string, string>)[key] ?? (ui.ar as Record<string, string>)[key] ?? key;
  };
}

/** Build a locale-prefixed path: rel('ar','about') -> '/ar/about' */
export function rel(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${locale}/${clean}` : `/${locale}/`;
}

/** Extract the locale from a pathname; defaults to Arabic. */
export function localeFromPath(pathname: string): Locale {
  const seg = pathname.split('/').filter(Boolean)[0];
  return (LOCALES as readonly string[]).includes(seg) ? (seg as Locale) : DEFAULT_LOCALE;
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'ar' ? 'en' : 'ar';
}

/** Format a date in the reader's language. Month + year only: content dates
 *  are month-precision, so printing a day would state precision the data
 *  does not have. Per-entry `displayDate` still overrides this entirely. */
export function fmtDate(d: Date | string, locale: Locale): string {
  const date = typeof d === 'string' ? new Date(d) : d;
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar' : 'en-GB', {
    year: 'numeric',
    month: 'long',
  }).format(date);
}

/* ============================================================
   READING TIME
   Three kinds of text were previously counted as prose and are
   not read as prose:
     1. the bibliography, which is looked up, not read start to
        finish — in the longest paper here it is 3,612 of 21,186
        words, a sixth of the total;
     2. table rows, which are scanned, not read — another 1,464
        words there, so they are counted at a scanning rate;
     3. tokens left behind by the Markdown syntax itself. The old
        pass turned `-` into a space, which also split "2021-2025"
        and "COVID-19" into two words each, and counted bare `\`
        and `.` as words.
   Together these inflated that paper from 93 to 119 minutes.
   What remains is genuine length: it really is a 16,000-word
   working paper, and no formula will make that a short read.
   ============================================================ */

/** Arabic and English headings that open a reference list. Everything from
 *  the first match to the end of the body stops counting as reading. */
const REF_HEADING =
  /^\s{0,3}#{1,4}\s*(المراجع|قائمة المراجع|المصادر|المصادر والمراجع|ثبت المراجع|References|Bibliography|Works cited)\s*:?\s*$/i;

const PROSE_WPM = 180;
/** A table is read by eye, not word by word. */
const SCAN_WPM = 400;

const isTableRow = (line: string) => /^\s*\|/.test(line);

/** Words in a Markdown fragment: a token counts only if it carries a letter
 *  or a digit, which drops the syntax the stripping leaves behind. */
function countWords(md: string): number {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // images: nothing to read
    .replace(/\[([^\]]*)\]\([^)]*\)/g, ' $1 ') // links: keep the text, drop the URL
    .replace(/[#>*_`|~]/g, ' ')
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

/** Minutes to read a Markdown body — Arabic and Latin aware. */
export function readingTime(body: string): number {
  const lines = body.split(/\r?\n/);
  const refs = lines.findIndex((l) => REF_HEADING.test(l));
  const read = refs === -1 ? lines : lines.slice(0, refs);

  const prose = countWords(read.filter((l) => !isTableRow(l)).join('\n'));
  const tables = countWords(read.filter(isTableRow).join('\n'));

  return Math.max(1, Math.round(prose / PROSE_WPM + tables / SCAN_WPM));
}

/* Arabic counted nouns do not take one plural. 1 is singular and drops the
   numeral, 2 takes the dual, 3–10 take the broken plural, and 11 upwards
   return to the singular. "7 دقيقة" and "3 دقائق" are not interchangeable,
   so the number decides the word. */
const arCounted = (n: number, [one, two, few, many]: [string, string, string, string]) =>
  n === 1 ? one : n === 2 ? two : n <= 10 ? `${n} ${few}` : `${n} ${many}`;

const AR_MIN: [string, string, string, string] = ['دقيقة', 'دقيقتان', 'دقائق', 'دقيقة'];
const AR_HOUR: [string, string, string, string] = ['ساعة', 'ساعتان', 'ساعات', 'ساعة'];

/** "12 min read" — but "1 hr 33 min read" past the hour, because a bare
 *  "93 min read" reads as a broken number rather than a long paper. */
export function readingLabel(mins: number, locale: Locale): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;

  if (locale === 'ar') {
    if (mins < 60) return `${arCounted(mins, AR_MIN)} قراءة`;
    const hours = arCounted(h, AR_HOUR);
    return m ? `${hours} و${arCounted(m, AR_MIN)} قراءة` : `${hours} قراءة`;
  }

  if (mins < 60) return `${mins} min read`;
  return m ? `${h} hr ${m} min read` : `${h} hr read`;
}

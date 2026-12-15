/* ============================================================
   VERIFIED PROFILE DATA
   Every entry below is transcribed from the author's own CV files.
   Nothing here may be added, rounded up or embellished without a
   source in those documents. (Brief §3, §8.2, §17.)
   ============================================================ */

export interface Bi {
  ar: string;
  en: string;
}
export interface Role {
  period: Bi;
  title: Bi;
  org: Bi;
  points: Bi[];
}

export const EDUCATION: { period: Bi; degree: Bi; org: Bi; note?: Bi }[] = [
  {
    period: { ar: '2024 حتى الآن', en: '2024 — present' },
    degree: { ar: 'دكتوراه في اقتصاديات التنمية', en: 'PhD in Development Economics' },
    org: { ar: 'معهد الدوحة للدراسات العليا، قطر', en: 'Doha Institute for Graduate Studies — Qatar' },
  },
  {
    period: { ar: '2020–2022', en: '2020 — 2022' },
    degree: { ar: 'ماجستير في اقتصاديات التنمية', en: 'MA in Development Economics' },
    org: { ar: 'معهد الدوحة للدراسات العليا، قطر', en: 'Doha Institute for Graduate Studies — Qatar' },
    note: { ar: 'التقدير: 3.61، جدارة', en: 'GPA 3.61 — with merit' },
  },
  {
    period: { ar: '2010–2014', en: '2010 — 2014' },
    degree: { ar: 'بكالوريوس اقتصاد', en: 'BA in Economics' },
    org: { ar: 'جامعة الأزهر، كلية الاقتصاد والعلوم الإدارية، غزة', en: 'Al-Azhar University — Faculty of Economics and Administrative Sciences — Gaza' },
    // Honours as printed on the degree certificate: «امتياز مع مرتبة الشرف الثانية».
    note: { ar: 'التقدير: 93.05%، امتياز مع مرتبة الشرف الثانية، والأول على الدفعة لثمانية فصول دراسية متتالية', en: '93.05% — excellent with second-class honours; ranked 1st in class for eight consecutive semesters' },
  },
];

export const EXPERIENCE: Role[] = [
  {
    period: { ar: 'مايو 2025 حتى الآن', en: 'May 2025 — present' },
    title: { ar: 'باحث إحصائي، قسم التقييم والجودة', en: 'Statistical Researcher — Evaluation & Quality Department' },
    org: { ar: 'جهة حكومية، الدوحة، قطر', en: 'A government entity — Doha, Qatar' },
    points: [
      { ar: 'إدارة مشروع فريق قياس مؤشرات الأداء الرئيسية للإدارات، بما يدعم ثقافة الأداء واتخاذ القرار المبني على البيانات.', en: 'Led the project team measuring departmental key performance indicators, supporting a performance culture and data-driven decision-making.' },
      { ar: 'إدارة مشروع فريق تصميم سياسات وعمليات الموارد البشرية لضمان الحوكمة.', en: 'Led the team designing HR policies and processes to strengthen governance.' },
      { ar: 'إعداد تقارير أداء شهرية لتقييم سير العمل والكفاءة التشغيلية.', en: 'Prepared monthly performance reports assessing workflow and operational efficiency.' },
      { ar: 'إعداد دراسات بحثية وإحصائية مقارنة مع مؤسسات مماثلة.', en: 'Produced comparative research and statistical studies benchmarked against similar institutions.' },
    ],
  },
  {
    period: { ar: 'سبتمبر 2024 حتى الآن', en: 'September 2024 — present' },
    title: { ar: 'وحدة العمل الكمّي (دوام جزئي)', en: 'Quantitative Work Unit (part-time)' },
    org: { ar: 'معهد الدوحة للدراسات العليا، قطر', en: 'Doha Institute for Graduate Studies — Qatar' },
    points: [
      { ar: 'تدريب طلبة الدكتوراه والماجستير على المهارات البحثية الكمّية والإحصائية عبر STATA.', en: 'Trained PhD and MA students in quantitative and statistical research skills using STATA.' },
      { ar: 'إعداد محاضرات تدريبية في النظريات الاقتصادية لطلبة الماجستير.', en: 'Prepared teaching sessions on economic theory for MA students.' },
    ],
  },
  {
    period: { ar: 'يناير 2025 إلى مايو 2025', en: 'January 2025 — May 2025' },
    title: { ar: 'متعاون، قسم المشاريع والاستشارات', en: 'Associate — Projects & Consulting Department' },
    org: { ar: 'مركز الامتياز للتدريب والاستشارات، قطر', en: 'Excellence Centre for Training and Consulting — Qatar' },
    points: [
      { ar: 'المساهمة في إعداد الدراسات البحثية والتنسيق مع الجهات العاملة.', en: 'Contributed to research studies and coordination with partner entities.' },
      { ar: 'متابعة مراحل المشاريع وإعداد موازناتها والخطط الاستراتيجية ومؤشرات الأداء.', en: 'Tracked project phases and prepared budgets, strategic plans and performance indicators.' },
    ],
  },
  {
    period: { ar: '2015–2024', en: '2015 — 2024' },
    title: { ar: 'مسؤول تمويل وائتمان المنشآت الصغيرة والمتوسطة', en: 'SME & Credit Officer' },
    org: { ar: 'الشركة الفلسطينية للإقراض والتنمية «فاتن»، غزة، فلسطين', en: 'Palestine for Credit and Development “FATEN” — Gaza, Palestine' },
    points: [
      { ar: 'إدارة محفظة إقراض للمنشآت الصغيرة والمتوسطة بقيمة 10 ملايين دولار، وإعداد أكثر من 140 تحليلًا ائتمانيًا وماليًا، خصوصًا في القطاعين الصناعي والزراعي.', en: 'Managed a US$10 million SME lending portfolio and delivered 140+ credit and financial analyses, primarily in the industrial and agricultural sectors.' },
      { ar: 'إعداد دراسات جدوى وتنبّؤات كمّية لطالبي التمويل دعمًا لقرارات إقراض سليمة.', en: 'Prepared feasibility studies and quantitative forecasts for finance applicants to support sound lending decisions.' },
      { ar: 'تأمين تمويل لعددٍ من أكبر المنشآت في قطاع غزة وتوسيع قاعدة العملاء.', en: 'Secured financing for some of the largest enterprises in the Gaza Strip, expanding the client base.' },
      { ar: 'بناء أطر لتقييم المخاطر وتطبيقها، وتقديم المشورة للعملاء في تحديد المخاطر وتخفيفها.', en: 'Built and applied risk-assessment frameworks and advised clients on identifying and mitigating risk.' },
      { ar: 'التدرّج من أدوار التسويق إلى التمويل إلى ائتمان المنشآت، بخبرة متكاملة في اكتساب العملاء وإدارة المحفظة.', en: 'Progressed through marketing, finance and SME credit roles, building end-to-end expertise in client acquisition and portfolio management.' },
    ],
  },
  {
    period: { ar: 'مايو 2022 إلى يونيو 2022', en: 'May 2022 — June 2022' },
    title: { ar: 'متدرّب، قسم الخدمات المصرفية', en: 'Intern — Banking Services' },
    org: { ar: 'البنك الأهلي، قطر', en: 'Ahli Bank — Qatar' },
    points: [{ ar: 'إعداد دراسة ائتمانية ومالية تطبيقية لمنشأة صناعية في قطر.', en: 'Prepared an applied credit and financial study for an industrial firm in Qatar.' }],
  },
  {
    period: { ar: 'يوليو 2013 إلى سبتمبر 2013', en: 'July 2013 — September 2013' },
    title: { ar: 'متدرّب', en: 'Intern' },
    org: { ar: 'سلطة النقد الفلسطينية، فلسطين', en: 'Palestine Monetary Authority — Palestine' },
    points: [{ ar: 'العمل على السياسات النقدية والمالية وإعداد التقارير البحثية.', en: 'Worked on monetary and fiscal policy and prepared research reports.' }],
  },
];

export const PUBLISHED: { title: Bi; where: Bi }[] = [
  {
    title: {
      ar: 'من ريع النفط إلى ريع الحوسبة: حدود السيادة الرقمية في الخليج ومفارقة الثروة التابعة',
      en: 'From Oil Rents to Compute Rents: The Limits of Digital Sovereignty in the Gulf and the Paradox of Dependent Wealth',
    },
    where: { ar: 'تحليلات اقتصادية، المركز العربي للأبحاث ودراسة السياسات، نوفمبر 2026', en: 'Economic Analyses — Arab Center for Research and Policy Studies, November 2026' },
  },
  {
    title: {
      ar: 'القيد التجاري لنقطة الاختناق: التأمين وأمن الخليج بعد صدمة مضيق هرمز 2026',
      en: 'The Chokepoint’s Commercial Bind: Insurance and Gulf Security after the 2026 Strait of Hormuz Shock',
    },
    where: { ar: 'تحليلات اقتصادية، المركز العربي للأبحاث ودراسة السياسات، أغسطس 2026', en: 'Economic Analyses — Arab Center for Research and Policy Studies, August 2026' },
  },
  {
    title: {
      ar: 'تداعيات العدوان الإسرائيلي على الاقتصاد الفلسطيني في قطاع غزة وتحديات التعافي الاقتصادي',
      en: 'The Impact of the Israeli War on the Palestinian Economy in the Gaza Strip: The Challenges of Economic Recovery',
    },
    where: { ar: 'مجلة عُمران، العدد 53، صيف 2025 (محكَّم)', en: 'Omran Journal — Issue 53, Summer 2025 (peer-reviewed)' },
  },
];

/** Unpublished working papers — Doha Institute for Graduate Studies. */
export const WORKING_PAPERS: { title: Bi; date: Bi }[] = [
  { title: { ar: 'أثر العوامل الاقتصادية والسياسية والمناخية على الاقتصاد الزراعي في قطاع غزة', en: 'The effect of economic, political and climatic factors on the agricultural economy in the Gaza Strip' }, date: { ar: 'مايو 2025', en: 'May 2025' } },
  { title: { ar: 'الاقتصاد الزراعي في قطاع غزة: مقاربة تحليلية في ظل الأزمات المتعددة', en: 'The agricultural economy in the Gaza Strip: an analytical approach under compounded crises' }, date: { ar: 'مايو 2025', en: 'May 2025' } },
  { title: { ar: 'ما مدى تأثير الأوضاع الاقتصادية والسياسية والأمنية على الدخل الشهري للأسر الفلسطينية؟', en: 'How far do economic, political and security conditions affect the monthly income of Palestinian households?' }, date: { ar: 'ديسمبر 2024', en: 'December 2024' } },
  { title: { ar: 'هل فاقم العدوان الإسرائيلي على قطاع غزة من آثار التغير المناخي على القطاع الزراعي؟', en: 'Did the assault on Gaza compound the effects of climate change on the agricultural sector?' }, date: { ar: 'مايو 2022', en: 'May 2022' } },
  { title: { ar: 'إشكالية الفساد الإداري وضرورة مواجهتها', en: 'Administrative corruption and the necessity of confronting it' }, date: { ar: 'أبريل 2022', en: 'April 2022' } },
  { title: { ar: 'واجبات الموظف تجاه المناقصات والمزايدات في القطاع العام', en: 'Employee obligations regarding public-sector tenders and auctions' }, date: { ar: 'أبريل 2022', en: 'April 2022' } },
  { title: { ar: 'الدور الاقتصادي للحكومة في تاريخ الفكر الاقتصادي بين الضرورة والحدود', en: 'The economic role of government in the history of economic thought: necessity and limits' }, date: { ar: 'ديسمبر 2021', en: 'December 2021' } },
  { title: { ar: 'الآثار الاقتصادية لأزمة الكهرباء على قطاع غزة', en: 'The economic effects of the electricity crisis on the Gaza Strip' }, date: { ar: 'ديسمبر 2021', en: 'December 2021' } },
  { title: { ar: 'المساعدات الخارجية التي تلقّتها فلسطين في مجال الطاقة المتجددة', en: 'Foreign aid received by Palestine in the field of renewable energy' }, date: { ar: 'ديسمبر 2021', en: 'December 2021' } },
  { title: { ar: 'العلاقة بين الأجور والبطالة في الاقتصاد الفلسطيني 2004–2020', en: 'The relationship between wages and unemployment in the Palestinian economy, 2004–2020' }, date: { ar: 'نوفمبر 2021', en: 'November 2021' } },
  { title: { ar: 'فعالية المساعدات الخارجية في الاقتصاد الفلسطيني', en: 'The effectiveness of foreign aid in the Palestinian economy' }, date: { ar: 'نوفمبر 2021', en: 'November 2021' } },
  { title: { ar: 'دور القطاعات الإنتاجية في النمو الاقتصادي في فلسطين 1995–2020', en: 'The role of productive sectors in economic growth in Palestine, 1995–2020' }, date: { ar: 'أبريل 2021', en: 'April 2021' } },
  { title: { ar: 'بطالة الشباب في فلسطين ودور المشاريع الصغيرة والمتوسطة في معالجتها', en: 'Youth unemployment in Palestine and the role of SMEs in addressing it' }, date: { ar: 'مارس 2021', en: 'March 2021' } },
  { title: { ar: 'آثار النفط على تطوّر وصعود دول مجلس التعاون الخليجي', en: 'The effects of oil on the development and rise of the GCC states' }, date: { ar: 'مارس 2021', en: 'March 2021' } },
];

/* ============================================================
   CERTIFICATIONS AND TRAINING
   One list drives two views. The About page shows the entries
   marked `featured`, newest first; /certificates/ shows all of
   them, grouped by subject, with the certificate itself wherever
   it can be published.

   Every entry that carries `docs` was transcribed from the
   certificate, not from the CV: the title in each language the
   certificate is printed in, the period, the hours, and what the
   certificate says the holder did. That last point is kept on
   purpose. A certificate that says "participated in a workshop"
   is labelled a workshop; one that says "has fulfilled the
   requirements of the programme" a programme; one that says
   "passed the certification examination" a certification. They
   are never rounded up into one generic badge.

   Where a certificate is printed in Arabic only, the English
   title is a translation and says nothing the Arabic does not.

   Three certificates are listed WITHOUT their image
   (`withheld`): they print the holder's national ID number and
   date of birth, and a personal site is no place for either.
   The originals are held; the entry says so.

   Not listed, because they are not training certificates: a
   course invoice, employment and internship letters, an event
   work reference, and the university degree (which is under
   Education and prints the date of birth).
   ============================================================ */

/** What the certificate says it is. Unset where no certificate is held here
 *  to say, rather than guessed from the title. */
export type CertKind = 'certification' | 'diploma' | 'programme' | 'course' | 'workshop';

/** The grouping on /certificates/. Editorial, chosen so a reader sees at once
 *  how much of the training bears on the subject of the site. */
export type CertTheme = 'sme' | 'finance' | 'quant' | 'management' | 'skills';

export interface CertDoc {
  /** Base name under /files/certificates/, without the size suffix. */
  file: string;
  /** Only for a second or later document of the same entry. */
  label?: Bi;
}

export interface Cert {
  title: Bi;
  org: Bi;
  /** As displayed in lists: month and year, or a range. */
  date: Bi;
  /** For ordering only, never displayed: YYYY, YYYY-MM or YYYY-MM-DD, no
   *  more precise than the source. */
  sort: string;
  theme: CertTheme;
  kind?: CertKind;
  duration?: Bi;
  /** How it was delivered, where the certificate states it. */
  mode?: Bi;
  /** The exact period as printed on the certificate. */
  period?: Bi;
  /** One fact from the certificate worth a line of its own: an exam passed,
   *  a certification number, the subjects a diploma covered. */
  note?: Bi;
  /** The published certificate images. The first is the certificate; any
   *  others are supporting documents of the same award. */
  docs?: CertDoc[];
  /** The certificate is held but its image is not published: it prints a
   *  national ID number and a date of birth. */
  withheld?: boolean;
  /** A public page where anyone can confirm the certificate. Only set after
   *  the link was opened logged out and shown to confirm THIS certificate. */
  verify?: string;
  /** Where the certificate's QR code points, when that is NOT a public
   *  confirmation of it. Kept, never rendered: checked 2026-12-15, each of
   *  these lands on a catalogue, a login wall or an empty lookup form. */
  qr?: string;
  /** Also shown on the About page, not only in the full record. */
  featured?: boolean;
}

const API: Bi = { ar: 'المعهد العربي للتخطيط', en: 'Arab Planning Institute' };
const PBI: Bi = { ar: 'المعهد المصرفي الفلسطيني', en: 'Palestinian Banking Institute' };
const BOP: Bi = { ar: 'مركز تدريب بنك فلسطين', en: 'Bank of Palestine Training Centre' };
const EDRAAK: Bi = { ar: 'منصة إدراك، إحدى مبادرات مؤسسة الملكة رانيا', en: 'Edraak, a Queen Rania Foundation initiative' };
const VIRTUAL: Bi = { ar: 'افتراضي', en: 'Virtual' };
const ONLINE: Bi = { ar: 'عن بُعد', en: 'Online' };
const ONE_DAY: Bi = { ar: 'يوم واحد', en: '1 day' };
const THREE_DAYS: Bi = { ar: '3 أيام', en: '3 days' };
const hours = (n: number): Bi => ({ ar: `${n} ساعة تدريبية`, en: `${n} training hours` });

export const CERTS: Cert[] = [
  /* =================== SME finance and management =================== */
  {
    title: { ar: 'قياس الأثر التنموي لمؤسسات تمويل المشروعات الصغيرة والمتوسطة', en: 'Measuring the development impact of SME Financing Institutions' },
    org: API, mode: VIRTUAL, kind: 'programme', duration: THREE_DAYS, theme: 'sme',
    date: { ar: 'نوفمبر 2026', en: 'November 2026' },
    period: { ar: 'من 23 إلى 25 نوفمبر 2026', en: '23 to 25 November 2026' },
    sort: '2026-11-25', docs: [{ file: 'api-2026-11-sme-financing-impact' }], featured: true,
    qr: 'https://lms.arab-api.org/certificate/6b07deb7ee6a7c5793fa9e56',
  },
  {
    title: { ar: 'فجوة التمويل ودور الاستثمار الملائكي في تمويل المشروعات الناشئة', en: 'The Financing Gap and the Role of Angel Investment in Financing Startups' },
    org: API, mode: VIRTUAL, kind: 'workshop', duration: ONE_DAY, theme: 'sme',
    date: { ar: 'نوفمبر 2026', en: 'November 2026' },
    period: { ar: '9 نوفمبر 2026', en: '9 November 2026' },
    sort: '2026-11-09', docs: [{ file: 'api-2026-11-angel-investment' }],
    qr: 'https://lms.arab-api.org/certificate/6af72addb0b3d644f1878bfc',
  },
  {
    title: { ar: 'الذكاء الاصطناعي وتسويق المشروعات الصغيرة والمتوسطة', en: 'Artificial Intelligence and SMEs Marketing' },
    org: API, mode: VIRTUAL, kind: 'workshop', duration: ONE_DAY, theme: 'sme',
    date: { ar: 'أكتوبر 2025', en: 'October 2025' },
    period: { ar: '14 أكتوبر 2025', en: '14 October 2025' },
    sort: '2025-10-14', docs: [{ file: 'api-2025-10-ai-sme-marketing' }],
    qr: 'https://lms.arab-api.org/certificate/69711b0fa1dd4fa9eca4b0d8',
  },
  {
    title: { ar: 'الأخطاء الشائعة في دراسات الجدوى للمشروعات الصغيرة والمتوسطة', en: 'SMEs Feasibility Studies Common Mistakes' },
    org: API, mode: VIRTUAL, kind: 'workshop', duration: ONE_DAY, theme: 'sme',
    date: { ar: 'ديسمبر 2024', en: 'December 2024' },
    period: { ar: '9 ديسمبر 2024', en: '9 December 2024' },
    sort: '2024-12-09', docs: [{ file: 'api-2024-12-sme-feasibility-mistakes' }],
    qr: 'https://lms.arab-api.org/certificate/6881f891c03611badb3e5e21',
  },
  {
    title: { ar: 'إدارة المشروعات الصغيرة والمتوسطة', en: 'SMEs Management' },
    org: API, mode: VIRTUAL, kind: 'workshop', duration: ONE_DAY, theme: 'sme',
    date: { ar: 'نوفمبر 2024', en: 'November 2024' },
    period: { ar: '25 نوفمبر 2024', en: '25 November 2024' },
    sort: '2024-11-25', docs: [{ file: 'api-2024-11-sme-management' }],
    qr: 'https://lms.arab-api.org/certificate/68873a67c03611badb3f7cb0',
  },
  {
    title: { ar: 'أساليب ومهارات التدريب الحديثة في مجال المشروعات الصغيرة والمتوسطة', en: 'Modern Training Methods and Skills in the Field of Small and Medium Projects' },
    org: API, mode: ONLINE, kind: 'programme', duration: THREE_DAYS, theme: 'sme',
    date: { ar: 'يناير 2022', en: 'January 2022' },
    period: { ar: 'من 24 إلى 26 يناير 2022', en: '24 to 26 January 2022' },
    sort: '2022-01-26', docs: [{ file: 'api-2022-01-sme-training-methods' }],
  },
  {
    title: { ar: 'إعداد وتقييم دراسات الجدوى للمشروعات الصغيرة والمتوسطة', en: 'Preparing and Evaluating Feasibility Studies for Small and Medium Projects' },
    org: API, mode: ONLINE, kind: 'programme', duration: THREE_DAYS, theme: 'sme',
    date: { ar: 'يناير 2021', en: 'January 2021' },
    period: { ar: 'من 25 إلى 27 يناير 2021', en: '25 to 27 January 2021' },
    sort: '2021-01-27', docs: [{ file: 'api-2021-01-sme-feasibility' }], featured: true,
  },
  {
    title: { ar: 'تمويل المشروعات الصغيرة والمتوسطة', en: 'Financing Small and Medium Projects' },
    org: API, mode: ONLINE, kind: 'programme', duration: THREE_DAYS, theme: 'sme',
    date: { ar: 'يناير 2021', en: 'January 2021' },
    period: { ar: 'من 11 إلى 13 يناير 2021', en: '11 to 13 January 2021' },
    sort: '2021-01-13', docs: [{ file: 'api-2021-01-sme-financing' }], featured: true,
  },
  {
    title: { ar: 'دبلوم موظفي الإقراض في التمويل الأصغر (Microfinance Loan Officers Diploma)', en: 'Microfinance Loan Officers Diploma' },
    org: PBI, kind: 'diploma', duration: hours(112), theme: 'sme',
    date: { ar: 'يناير 2018', en: 'January 2018' },
    period: { ar: 'صدرت في 29 يناير 2018', en: 'Issued 29 January 2018' },
    note: { ar: 'اجتاز الاختبارين النظري والعملي', en: 'Passed the theory and practical examinations' },
    sort: '2018-01-29', docs: [{ file: 'pbi-2018-01-microfinance-loan-officers' }], featured: true,
  },
  {
    title: { ar: 'دبلوم تدريب المدرّبين لموظفي الإقراض في التمويل الأصغر (Training of Trainers for Microfinance Loan Officers)', en: 'Training of Trainers for Microfinance Loan Officers' },
    org: PBI, kind: 'diploma', duration: hours(35), theme: 'sme',
    date: { ar: 'فبراير 2017', en: 'February 2017' },
    // As printed, and confirmed by the owner on 2026-12-15: February 2017. The
    // reference number ending /01/2018 is not the award date.
    period: { ar: 'صدرت في 13 فبراير 2017', en: 'Issued 13 February 2017' },
    note: { ar: 'اجتاز الاختبارين النظري والعملي', en: 'Passed the theory and practical examinations' },
    sort: '2017-02-13', docs: [{ file: 'pbi-2017-02-microfinance-tot' }],
  },
  {
    title: { ar: 'التحليل الائتماني للمشاريع الصغيرة والمتوسطة', en: 'Credit analysis for small and medium enterprises' },
    org: BOP, kind: 'programme', duration: hours(15), theme: 'sme',
    date: { ar: 'ديسمبر 2015', en: 'December 2015' },
    period: { ar: 'يوما 1 و3 ديسمبر 2015', en: '1 and 3 December 2015' },
    sort: '2015-12-03', docs: [{ file: 'bop-2015-12-sme-credit-analysis' }],
  },
  {
    title: { ar: 'إدارة المشروعات الصغيرة', en: 'Management of Small Projects' },
    org: { ar: 'مركز التخطيط الفلسطيني، منظمة التحرير الفلسطينية', en: 'Palestinian Planning Center, Palestine Liberation Organization' },
    kind: 'course', duration: { ar: '5 ساعات تدريبية', en: '5 training hours' }, theme: 'sme',
    date: { ar: 'يونيو 2013', en: 'June 2013' },
    period: { ar: '20 يونيو 2013', en: '20 June 2013' },
    sort: '2013-06-20', docs: [{ file: 'ppc-2013-06-small-projects' }],
  },

  /* =================== Finance, banking and accounting =================== */
  {
    title: { ar: 'دراسات الجدوى الاقتصادية وتقييم المشروعات', en: 'Economic Feasibility Study & Project Evaluation' },
    org: { ar: 'IBS Training Academy، 12 ساعة', en: 'IBS Training Academy — 12 hours' },
    kind: 'course', theme: 'finance',
    date: { ar: 'أغسطس 2026', en: 'August 2026' },
    period: { ar: 'بدأت في 1 أغسطس 2026 وصدرت في 5 أغسطس 2026', en: 'Started 1 August 2026, issued 5 August 2026' },
    sort: '2026-08-05', docs: [{ file: 'ibs-2026-08-feasibility' }], featured: true,
    verify: 'https://ibsacademy.org/vc-4638.20502.70226813-nxgoddKCp47j9983Y6NGtQz8ff0OsU/',
  },
  { title: { ar: 'محلل النمذجة المالية والتقييم (FMVA)، قيد الاستكمال', en: 'Financial Modeling & Valuation Analyst (FMVA) — in progress' }, org: { ar: 'CFI Education Inc.', en: 'CFI Education Inc.' }, date: { ar: 'من مايو 2024', en: 'from May 2024' }, sort: '2024-05', theme: 'finance', kind: 'certification', featured: true },
  {
    title: { ar: 'تمويل الشركات', en: 'Corporate finance' },
    org: { ar: 'معهد الدراسات المصرفية، الأردن', en: 'Institute of Banking Studies — Jordan' },
    kind: 'course', duration: hours(12), theme: 'finance',
    date: { ar: 'يوليو 2022', en: 'July 2022' },
    period: { ar: 'من 4 إلى 7 يوليو 2022', en: '4 to 7 July 2022' },
    sort: '2022-07-07', docs: [{ file: 'ibs-jordan-2022-07-corporate-finance' }], featured: true,
    qr: 'https://learnerslead.ibs.edu.jo/admin/tool/certificate/index.php?code=6546917609SE',
  },
  {
    title: { ar: 'تحصيل المستحقات وإدارة محفظة الديون', en: 'Debts Collection and Debts Portfolio Management' },
    org: PBI, kind: 'programme', duration: { ar: '12 من 15 ساعة تدريبية', en: '12 of 15 training hours' }, theme: 'finance',
    date: { ar: 'أغسطس 2020', en: 'August 2020' },
    period: { ar: 'من 23 إلى 27 أغسطس 2020', en: '23 to 27 August 2020' },
    sort: '2020-08-27', docs: [{ file: 'pbi-2020-08-debt-collection' }],
  },
  {
    title: { ar: 'المحاسبة لغير المحاسبين', en: 'Accounting for non-accountants' },
    org: EDRAAK, mode: ONLINE, kind: 'course', theme: 'finance',
    date: { ar: 'أبريل 2020', en: 'April 2020' },
    period: { ar: 'صدرت في 22 أبريل 2020', en: 'Issued 22 April 2020' },
    sort: '2020-04-22', docs: [{ file: 'edraak-2020-04-accounting' }],
    verify: 'https://courses.edraak.org/certificates/57578b6a743446db963ab2fe637b38b6',
  },
  {
    title: { ar: 'محاسب إداري محترف (PMA)', en: 'Professional Management Accountant (PMA)' },
    org: { ar: 'مركز ريادة للتدريب والتطوير التعليمي، وشركة ريادة للتنمية المستدامة', en: 'Riyada Center for Training and Development, and Riyada for Sustainable Development' },
    kind: 'diploma', duration: hours(80), theme: 'finance',
    date: { ar: 'يونيو إلى أغسطس 2018', en: 'June to August 2018' },
    period: { ar: 'من 26 يونيو إلى 14 أغسطس 2018', en: '26 June to 14 August 2018' },
    note: { ar: 'شمل المحاسبة المالية والقوائم المالية، والتحليل المالي والتدقيق، ومحاسبة التكاليف ودراسات الجدوى، والمحاسبة المحوسبة', en: 'Covered financial accounting and statements, financial analysis and auditing, cost accounting and feasibility studies, and computerised accounting' },
    sort: '2018-08-14', withheld: true,
  },
  {
    title: { ar: 'الأصيل الذهبي', en: 'Golden Asseal' },
    org: { ar: 'مركز ريادة للتدريب والتطوير التعليمي، بالتعاون مع شركة مؤسسة القلعة', en: 'Riyada Center for Training and Development, with The Castle Establishment Company' },
    kind: 'course', duration: hours(51), theme: 'finance',
    date: { ar: 'أبريل إلى يوليو 2018', en: 'April to July 2018' },
    period: { ar: 'من 15 أبريل إلى 15 يوليو 2018', en: '15 April to 15 July 2018' },
    sort: '2018-07-15', withheld: true,
  },
  {
    title: { ar: 'التأهيل المصرفي', en: 'Banking qualification' },
    org: BOP, kind: 'programme', duration: hours(80), theme: 'finance',
    date: { ar: 'سبتمبر 2013', en: 'September 2013' },
    period: { ar: 'من 1 إلى 18 سبتمبر 2013', en: '1 to 18 September 2013' },
    sort: '2013-09-18', docs: [{ file: 'bop-2013-09-banking-qualification' }],
  },

  /* =================== Quantitative and economic analysis =================== */
  {
    title: { ar: 'التنبؤ الاقتصادي الآني (Economic Nowcasting)', en: 'Economic Nowcasting' },
    org: API, mode: VIRTUAL, kind: 'programme', duration: THREE_DAYS, theme: 'quant',
    date: { ar: 'نوفمبر إلى ديسمبر 2026', en: 'November to December 2026' },
    period: { ar: 'من 30 نوفمبر إلى 2 ديسمبر 2026', en: '30 November to 2 December 2026' },
    sort: '2026-12-02', docs: [{ file: 'api-2026-12-economic-nowcasting' }], featured: true,
    qr: 'https://lms.arab-api.org/certificate/6b1113729155ff35e9a55665',
  },
  {
    title: { ar: 'تطبيقات الاقتصاد القياسي: نماذج الانحدار الذاتي لفترات الإبطاء الموزعة ARDL', en: 'Econometric Applications: Autoregressive Distributed Lag Models (ARDL)' },
    org: API, mode: VIRTUAL, kind: 'workshop', duration: ONE_DAY, theme: 'quant',
    date: { ar: 'نوفمبر 2026', en: 'November 2026' },
    period: { ar: '16 نوفمبر 2026', en: '16 November 2026' },
    sort: '2026-11-16', docs: [{ file: 'api-2026-11-ardl' }],
    qr: 'https://lms.arab-api.org/certificate/6afc8731b0b3d644f19f3737',
  },
  {
    title: { ar: 'المديونية في الدول العربية: الواقع والمخاطر والحلول', en: 'Indebtedness in the Arab Countries: Reality, Risks and Solutions' },
    org: API, mode: VIRTUAL, kind: 'workshop', duration: ONE_DAY, theme: 'quant',
    date: { ar: 'ديسمبر 2022', en: 'December 2022' },
    period: { ar: '11 ديسمبر 2022', en: '11 December 2022' },
    sort: '2022-12-11', docs: [{ file: 'api-2022-12-arab-indebtedness' }],
  },
  {
    title: { ar: 'دور الصناديق السيادية في الاقتصاديات المتقدمة', en: 'The Role of Sovereign Funds in Advanced Economies' },
    org: API, mode: VIRTUAL, kind: 'workshop', duration: ONE_DAY, theme: 'quant',
    date: { ar: 'يوليو 2022', en: 'July 2022' },
    period: { ar: '17 يوليو 2022', en: '17 July 2022' },
    sort: '2022-07-17', docs: [{ file: 'api-2022-07-sovereign-funds' }],
  },
  { title: { ar: 'مهارات تحليل التقارير الاقتصادية المحلية والإقليمية والدولية', en: 'Analysing local, regional and international economic reports' }, org: { ar: 'المعهد العربي للتخطيط', en: 'Arab Planning Institute' }, date: { ar: 'ديسمبر 2021', en: 'December 2021' }, sort: '2021-12', theme: 'quant', featured: true },
  { title: { ar: 'معسكر تدريبي في تحليل البيانات: Python وExcel وPower BI', en: 'Data analysis bootcamp: Python, Excel and Power BI' }, org: { ar: 'Assal Education', en: 'Assal Education' }, date: { ar: 'مايو إلى سبتمبر 2024', en: 'May — September 2024' }, sort: '2024-09', theme: 'quant', featured: true },

  /* =================== Management, strategy and performance =================== */
  {
    title: { ar: 'إدارة وتنفيذ الاستراتيجيات الحكومية', en: 'Management and Implementation of Government Strategies' },
    org: API, mode: VIRTUAL, kind: 'programme', duration: THREE_DAYS, theme: 'management',
    date: { ar: 'نوفمبر 2026', en: 'November 2026' },
    period: { ar: 'من 2 إلى 4 نوفمبر 2026', en: '2 to 4 November 2026' },
    sort: '2026-11-04', docs: [{ file: 'api-2026-11-government-strategies' }], featured: true,
    qr: 'https://lms.arab-api.org/certificate/6aec4435cb5189bbff8ab37c',
  },
  {
    /* The certificate is PMI's Certificate of Achievement "for completing the
       following course", issued through an Authorized Training Partner: it
       attests the 35-hour PMP preparation course, not the PMP credential, which
       PMI awards only on passing its exam. The owner confirmed on 2026-12-15
       that the exam has not been sat yet. If it is passed, this becomes a
       `certification` with the PMI credential ID. */
    title: { ar: 'الدورة التحضيرية لامتحان محترف إدارة المشاريع (PMP)', en: 'Project Management Professional (PMP) exam preparation course' },
    org: { ar: 'معهد إدارة المشاريع (PMI) عبر أكاديمية قطر للمال والأعمال، شريك تدريب معتمد', en: 'Project Management Institute (PMI) through Qatar Finance and Business Academy, an Authorized Training Partner' },
    kind: 'course', duration: { ar: '35 ساعة', en: '35 hours' }, theme: 'management',
    date: { ar: 'مايو 2026', en: 'May 2026' },
    period: { ar: 'من 17 إلى 21 مايو 2026', en: '17 to 21 May 2026' },
    sort: '2026-05-21', docs: [{ file: 'qfba-2026-05-pmp-course' }], featured: true,
  },
  {
    title: { ar: 'المحترف المعتمد في مؤشرات الأداء الرئيسية (Certified KPI Professional)', en: 'Certified KPI Professional' },
    org: { ar: 'The KPI Institute، 40 ساعة', en: 'The KPI Institute — 40 hours' },
    kind: 'certification', theme: 'management',
    date: { ar: 'نوفمبر 2025', en: 'November 2025' },
    period: { ar: 'من 16 إلى 20 نوفمبر 2025', en: '16 to 20 November 2025' },
    note: { ar: 'اجتاز اختبار الشهادة، رقم الشهادة \u2066221113059-25133-CKPI2\u2069', en: 'Passed the certification examination, certification no. 221113059-25133-CKPI2' },
    sort: '2025-11-22', featured: true,
    docs: [
      { file: 'kpi-2025-11-certified' },
      { file: 'kpi-2025-11-cpd', label: { ar: 'شهادة CPD، 40 ساعة', en: 'CPD certificate, 40 hours' } },
      { file: 'kpi-2025-11-completion', label: { ar: 'شهادة الإتمام', en: 'Completion' } },
      { file: 'kpi-2025-11-attendance', label: { ar: 'شهادة الحضور', en: 'Attendance' } },
    ],
  },
  {
    title: { ar: 'المحترف المعتمد في التخطيط الاستراتيجي (CSPP)', en: 'Certified Strategic Planning Professional (CSPP)' },
    org: { ar: 'CERTEGLOBAL، بريطانيا، برنامج معتمد من CPD Certification Services', en: 'CERTEGLOBAL (UK), programme certified by the CPD Certification Services' },
    kind: 'certification', duration: hours(30), theme: 'management',
    date: { ar: 'يناير 2025', en: 'January 2025' },
    period: { ar: 'من 26 إلى 30 يناير 2025', en: '26 to 30 January 2025' },
    note: { ar: 'اجتاز تقييم الشهادة، رقم الشهادة 002501034', en: 'Passed the certification assessment, certificate no. 002501034' },
    sort: '2025-01-30', docs: [{ file: 'certeglobal-2025-01-cspp' }], featured: true,
    qr: 'https://certe.com/training/certified-professionals/',
  },
  {
    title: { ar: 'تنمية المهارات الإدارية', en: 'Developing management skills' },
    org: { ar: 'مركز تك لاين للاستشارات والتدريب', en: 'Tech Line Center for Consultancy and Training' },
    kind: 'course', theme: 'management',
    date: { ar: 'أبريل 2014', en: 'April 2014' },
    period: { ar: 'صدرت في 27 أبريل 2014', en: 'Issued 27 April 2014' },
    sort: '2014-04-27', docs: [{ file: 'techline-2014-04-management-skills' }],
  },

  /* =================== General professional skills =================== */
  {
    title: { ar: 'مهارات إدارة الأموال بنجاح', en: 'Money management skills' },
    org: { ar: 'منصة إدراك، بتقديم شركاء للأفضل وصندوق المرأة', en: 'Edraak, presented by Partners for Good and Microfund for Women' },
    mode: ONLINE, kind: 'course', theme: 'skills',
    date: { ar: 'أبريل 2020', en: 'April 2020' },
    period: { ar: 'صدرت في 22 أبريل 2020', en: 'Issued 22 April 2020' },
    sort: '2020-04-22', docs: [{ file: 'edraak-2020-04-money-management' }],
    verify: 'https://courses.edraak.org/certificates/3371b158e5694f79aa640349279d6fa1',
  },
  {
    title: { ar: 'إدارة الغضب', en: 'Anger Management' },
    org: PBI, kind: 'programme', duration: hours(15), theme: 'skills',
    date: { ar: 'نوفمبر إلى ديسمبر 2016', en: 'November to December 2016' },
    period: { ar: 'من 26 نوفمبر إلى 3 ديسمبر 2016', en: '26 November to 3 December 2016' },
    sort: '2016-12-03', docs: [{ file: 'pbi-2016-12-anger-management' }],
  },
  {
    title: { ar: 'التميّز في خدمة العملاء عبر الهاتف', en: 'Excellence in Customer Care via Telephone' },
    org: { ar: 'Professional Sky، بالتعاون مع فاتن، رام الله', en: 'Professional Sky, with FATEN, Ramallah' },
    kind: 'programme', duration: { ar: '10 ساعات على يومين', en: '10 hours over 2 days' }, theme: 'skills',
    date: { ar: 'مارس 2016', en: 'March 2016' },
    period: { ar: '1 مارس 2016', en: '1 March 2016' },
    sort: '2016-03-01', docs: [{ file: 'profsky-2016-03-customer-care' }],
  },
  {
    title: { ar: 'الرخصة الدولية لقيادة الحاسوب (ICDL)', en: 'International Computer Driving Licence (ICDL)' },
    org: { ar: 'مركز الشيخ حمد بن خليفة آل ثاني للتدريب والتطوير', en: 'Center of Hamad Ben Khalifa Al Thani for Training & Development' },
    kind: 'course', duration: hours(60), theme: 'skills',
    date: { ar: 'يوليو إلى أكتوبر 2010', en: 'July to October 2010' },
    period: { ar: 'من 5 يوليو إلى 31 أكتوبر 2010', en: '5 July to 31 October 2010' },
    sort: '2010-10-31', docs: [{ file: 'hamad-2010-icdl' }],
  },
];

/** Labels for the /certificates/ grouping, in page order. */
export const CERT_THEMES: { key: CertTheme; label: Bi }[] = [
  { key: 'sme', label: { ar: 'تمويل المنشآت الصغيرة والمتوسطة وإدارتها', en: 'SME finance and management' } },
  { key: 'finance', label: { ar: 'التمويل والمصارف والمحاسبة', en: 'Finance, banking and accounting' } },
  { key: 'quant', label: { ar: 'التحليل الكمّي والاقتصادي', en: 'Quantitative and economic analysis' } },
  { key: 'management', label: { ar: 'الإدارة والاستراتيجية وقياس الأداء', en: 'Management, strategy and performance' } },
  { key: 'skills', label: { ar: 'مهارات مهنية عامة', en: 'General professional skills' } },
];

export const CERT_KINDS: Record<CertKind, Bi> = {
  certification: { ar: 'شهادة مهنية', en: 'Professional certification' },
  diploma: { ar: 'دبلوم', en: 'Diploma' },
  programme: { ar: 'برنامج تدريبي', en: 'Training programme' },
  course: { ar: 'دورة تدريبية', en: 'Training course' },
  workshop: { ar: 'ورشة تدريبية', en: 'Training workshop' },
};

export const TOOLS = ['STATA', 'SPSS', 'Python', 'Power BI', 'Excel', 'GIS'];

/* The four strands of «مجالات العمل» on the home page. These describe the
   questions the work addresses, not an offer to do the work for a client:
   there is no call to action on these cards and none belongs there. */
export const EXPERTISE: { icon: string; title: Bi; text: Bi }[] = [
  {
    icon: 'credit',
    title: {
      ar: 'الوصول إلى التمويل والجدارة الائتمانية',
      en: 'Access to finance and creditworthiness',
    },
    text: {
      ar: 'العوامل التي تحدد حصول المنشآت الصغيرة والمتوسطة على الائتمان، وتقييم جدارتها الائتمانية من جانب المقرض.',
      en: 'What determines whether a small or medium enterprise obtains credit, and how its creditworthiness is assessed from the lender’s side.',
    },
  },
  {
    icon: 'data',
    title: {
      ar: 'البنية المؤسسية للائتمان',
      en: 'The institutional infrastructure of credit',
    },
    text: {
      ar: 'تبادل المعلومات الائتمانية، والبنية التحتية لتمويل المنشآت، وحصة المنشآت من الائتمان المصرفي في قطر والخليج.',
      en: 'Credit information sharing, the infrastructure behind enterprise finance, and the SME share of bank credit in Qatar and the Gulf.',
    },
  },
  {
    icon: 'feasibility',
    title: {
      ar: 'دراسات الجدوى وتقييم الاستثمار',
      en: 'Feasibility studies and investment appraisal',
    },
    text: {
      ar: 'تقدير الطلب والتكاليف والتدفقات النقدية ونقطة التعادل للمشروعات الجديدة والقائمة.',
      en: 'Estimating demand, costs, cash flows and the break-even point for new and existing projects.',
    },
  },
  {
    icon: 'monitoring',
    title: {
      ar: 'القياس الكمي وتقييم الأثر',
      en: 'Quantitative measurement and impact evaluation',
    },
    text: {
      ar: 'أبحاث قياسية باستخدام Stata، وتصميم مؤشرات الأداء، وقياس أثر برامج تمويل المنشآت.',
      en: 'Econometric research in Stata, designing performance indicators, and measuring the impact of enterprise finance programmes.',
    },
  },
];

/** Only figures that can be checked against the CV. */
export const CREDENTIALS: { value: string; label: Bi; note: Bi }[] = [
  {
    value: '+10',
    label: { ar: 'سنوات خبرة', en: 'years of experience' },
    note: { ar: 'في تمويل المنشآت والتحليل الائتماني والبحث الاقتصادي', en: 'in SME finance, credit analysis and economic research' },
  },
  {
    value: '$10M',
    label: { ar: 'محفظة إقراض أُديرت', en: 'lending portfolio managed' },
    note: { ar: 'تمويل المنشآت الصغيرة والمتوسطة، مؤسسة «فاتن»، فلسطين', en: 'SME finance — FATEN, Palestine' },
  },
  {
    value: '+140',
    label: { ar: 'تحليلًا ائتمانيًا وماليًا', en: 'credit and financial analyses' },
    note: { ar: 'خصوصًا في القطاعين الصناعي والزراعي', en: 'primarily in the industrial and agricultural sectors' },
  },
  {
    value: '2025',
    label: { ar: 'بحث محكَّم منشور', en: 'peer-reviewed publication' },
    note: { ar: 'مجلة عُمران، العدد 53، المركز العربي للأبحاث ودراسة السياسات', en: 'Omran Journal, Issue 53 — Arab Center for Research and Policy Studies' },
  },
  {
    value: '2026',
    label: { ar: 'تحليل اقتصادي منشور', en: 'published economic analysis' },
    note: { ar: 'سلسلة تحليلات اقتصادية، المركز العربي للأبحاث ودراسة السياسات', en: 'Economic Analyses series — Arab Center for Research and Policy Studies' },
  },
  {
    /* Counted from WORKING_PAPERS — the same list the About page prints and
       puts a count beside — so the home page and the About page cannot drift
       apart as papers are added. The figure was already correct when typed by
       hand; deriving it keeps it correct. The "+" is kept because it is the
       claim being made: at least this many, these being the ones listed. */
    value: `+${WORKING_PAPERS.length}`,
    label: { ar: 'ورقة عمل بحثية', en: 'research working papers' },
    note: { ar: 'معهد الدوحة للدراسات العليا، 2021–2025', en: 'Doha Institute for Graduate Studies, 2021–2025' },
  },
];

export const BIO: Bi = {
  ar: 'باحث اقتصادي مقيم في الدوحة، متخصّص في تمويل التنمية وتمويل المنشآت الصغيرة والمتوسطة، ومرشّح لدرجة الدكتوراه في اقتصاديات التنمية بمعهد الدوحة للدراسات العليا. عملتُ نحو عشر سنوات في تمويل المنشآت الصغيرة والمتوسطة والتحليل الائتماني في مؤسسة «فاتن»، أدرتُ خلالها محفظة إقراض بقيمة 10 ملايين دولار وأعددتُ أكثر من 140 تحليلًا ائتمانيًا وماليًا، وهي سنوات قضيتها في الجانب الذي يُقيّم الطلبات لا الذي يقدّمها، وهذا ما يشكّل زاويتي في العمل حتى اليوم. أعمل حاليًا باحثًا إحصائيًا في قسم التقييم والجودة، وأُدرّس المهارات البحثية الكمّية لطلبة الدراسات العليا. نُشر لي بحث محكَّم في مجلة عُمران وتحليل اقتصادي ضمن سلسلة «تحليلات اقتصادية»، وكلاهما لدى المركز العربي للأبحاث ودراسة السياسات. اهتمامي البحثي يتركّز حول سؤال واحد: لماذا لا يصل التمويل إلى المنشآت التي تستحقه، وما البنية التي تجعله يصل.',
  en: 'I am an economic researcher based in Doha specialising in development finance and SME finance, and a PhD candidate in development economics at the Doha Institute for Graduate Studies. I spent close to a decade in SME finance and credit analysis at FATEN, where I managed a US$10 million lending portfolio and delivered more than 140 credit and financial analyses — years spent on the side that assesses applications rather than the side that submits them, which still shapes how I approach the work. I currently work as a statistical researcher in an evaluation and quality department, and teach quantitative research methods to postgraduate students. My published work includes a peer-reviewed article in Omran Journal and an economic analysis in the Economic Analyses series, both with the Arab Center for Research and Policy Studies. My research centres on a single question: why finance fails to reach the firms that merit it, and what infrastructure makes it reach them.',
};

export const METHOD: { title: Bi; text: Bi }[] = [
  {
    title: { ar: 'الافتراضات معلنة لا مخفيّة', en: 'Assumptions are stated, not hidden' },
    text: { ar: 'كل تقدير جوهري يُعرض بمصدره ومداه وأثره على النتيجة، حتى يستطيع صاحب القرار مراجعته بنفسه.', en: 'Every material estimate is presented with its source, its range and its effect on the result, so the decision-maker can interrogate it.' },
  },
  {
    title: { ar: 'الفصل بين الحقيقة والتفسير والافتراض', en: 'Fact, interpretation and assumption kept apart' },
    text: { ar: 'ما هو موثّق يُنسب لمصدره، وما هو تفسير نظري يُعلَن كذلك، وما هو افتراض يُصرَّح به. لا تُخلَط الثلاثة.', en: 'What is documented is attributed, what is theoretical interpretation is labelled as such, and what is an assumption is declared. The three are never blurred.' },
  },
  {
    title: { ar: 'الفجوات تُذكر ولا تُملأ', en: 'Gaps are disclosed, not filled' },
    text: { ar: 'حين تغيب البيانات يُقال ذلك صراحةً وتُبيَّن آثاره على قوة الاستنتاج، بدل سدّ الفجوة بتقدير غير مسنود.', en: 'Where data is missing, this is said plainly along with its effect on the strength of the conclusion, rather than papered over with an unsupported estimate.' },
  },
  {
    title: { ar: 'النتيجة تُختبر قبل تقديمها', en: 'Results are tested before they are presented' },
    text: { ar: 'تُختبر متانة كل نتيجة عبر سيناريوهات وتحليل حساسية، ويُحدَّد أي متغيّر هو الذي يقلب القرار.', en: 'Every result is stress-tested through scenarios and sensitivity analysis, identifying which variable actually flips the decision.' },
  },
];

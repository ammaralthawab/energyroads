/* ===================================================
   EnergyRoads — Interactive Logic
   =================================================== */

// ─── TRANSLATIONS ──────────────────────────────────
const translations = {
  en: {
    // Nav
    navInfo: 'Information',
    navSim: 'Simulator',
    navResults: 'Results',
    navApps: 'Applications',
    navFuture: 'Future',
    langBtn: 'عربي',
    // Hero
    heroBadge: 'Science Fair 2026',
    heroH1a: 'Transforming Vehicle Motion into ',
    heroH1b: 'Clean Electricity',
    heroP: 'Piezoelectric Smart Roads Supporting Sustainable Infrastructure and Vision 2030',
    heroCounterLabel: 'kWh/day at<br>10,000 vehicles',
    heroCta: 'Launch Simulation',
    heroScroll: 'Explore',
    // Info
    infoTitle: 'Information Center',
    infoSubtitle: 'Comprehensive overview of the EnergyRoads system — from science to deployment.',
    tabSummary: 'Overview', tabScience: 'Science', tabMaterials: 'Materials',
    tabExperiment: 'Experiment', tabMethodology: 'Methodology', tabData: 'Data',
    // Overview
    execTitle: 'Executive Summary',
    execP: 'EnergyRoads captures kinetic energy produced by vehicles in high-speed transition and braking zones using piezoelectric rumble strips. The system converts mechanical stress into electrical energy while simultaneously collecting real-time traffic data.',
    probTitle: 'Problem Statement',
    probP: 'Saudi Arabia faces rising energy demand. Vehicles lose kinetic energy as heat and vibration during deceleration. High-traffic braking zones generate continuous mechanical stress with no energy recovery — an untapped renewable resource.',
    // Science
    keTitle: 'Kinetic Energy', keLabel: 'Kinetic Energy Equation',
    keP: 'Vehicles produce significant kinetic energy. Higher speed results in exponentially greater energy potential due to the squared velocity term.',
    piezoTitle: 'Piezoelectric Science',
    piezoP: 'Piezoelectric materials such as <strong>PVDF</strong> (Polyvinylidene Fluoride) and <strong>PZT</strong> (Lead Zirconate Titanate) generate electrical charge when subjected to mechanical stress.',
    pvdfType: 'Polymer', pztType: 'Ceramic',
    sysTitle: 'System Concept',
    sysP: 'Piezoelectric rumble strips installed in braking zones convert pressure into AC electricity. The energy is rectified, stored in lithium-ion batteries, and distributed to nearby infrastructure.',
    // Materials
    matRumble: 'Rumble Strips', matRumbleP: 'High-density rubber', matRumbleCost: '37.5 SAR / meter',
    matPiezo: 'Piezo Layers', matPiezoP: 'PVDF or PZT — 2 layers per strip', matPiezoCost: '56 SAR / strip',
    matMetal: 'Metal Sheets', matMetalP: 'Copper or Aluminum conduction', matMetalCost: '25 SAR / sheet',
    matStorage: 'Energy Storage', matStorageP: 'Lithium-ion batteries with rectifier diodes for AC → DC conversion',
    matTotal: 'Total Estimated Installation', matTotalP: 'Per 500-meter road section',
    // Experiment
    indepTitle: 'Independent Variable', indepP: 'Placement of piezoelectric rumble strips in braking and transition zones.',
    depTitle: 'Dependent Variables', depL1: 'Energy generated (kWh)', depL2: 'Traffic data collected (speed, volume, frequency)',
    ctrlTitle: 'Control Variables', ctrlL1: 'Consistent road conditions', ctrlL2: 'Controlled traffic flow assumptions',
    extTitle: 'Extraneous Variables', extL1: 'Weather conditions', extL2: 'Material wear over time',
    // Methodology
    m1t: 'Install Strips', m1p: 'Install piezoelectric rumble strips in braking and high-traffic zones.',
    m2t: 'Generate AC Voltage', m2p: 'Mechanical stress from vehicles generates alternating current voltage.',
    m3t: 'Rectify AC → DC', m3p: 'Rectifier circuits convert alternating current to direct current.',
    m4t: 'Voltage Regulation', m4p: 'Voltage regulators stabilize output for safe battery charging.',
    m5t: 'Energy Storage', m5p: 'Electricity stored in lithium-ion battery arrays.',
    m6t: 'Data Transmission', m6p: 'Traffic data transmitted via GSM/WiFi to cloud servers.',
    // Data
    sensorTitle: 'Sensor Measurements', sensorL1: 'Vehicle speed (km/h)', sensorL2: 'Vehicle count per interval', sensorL3: 'Frequency of passing vehicles',
    pipeTitle: 'Processing Pipeline', pipeP: 'Data from embedded piezoelectric sensors is processed via a microcontroller and transmitted to a cloud server for real-time monitoring and analysis.',
    // Results
    resTitle: 'Results Dashboard',
    resSub: 'Projected energy output for a 500-meter piezoelectric corridor with 10,000 vehicles per day.',
    resL1: 'kWh / Day', resL2: 'kWh / Year', resL3: 'kg CO₂ Offset / Year', resL4: 'Installation Cost / 500m',
    // Simulation
    simTitle: 'Live Energy Simulator',
    simSub: 'Adjust traffic volume and speed to simulate real-time energy generation across a 500-meter piezoelectric corridor.',
    simVehicles: 'Vehicles Per Day', simSpeed: 'Average Speed (km/h)', simMaterial: 'Piezo Material',
    simOL1: 'kWh / Day', simOL2: 'kWh / Year', simOL3: 'kg CO₂ / Year', simOL4: 'Streetlights Powered',
    chartTitle: 'Energy vs. Vehicle Count',
    // Applications
    appTitle: 'Real-World Applications',
    appSub: 'From streetlights to smart city analytics — the potential of road-harvested energy.',
    app1t: 'Powering Streetlights', app1p: 'Generate clean electricity to power LED streetlights along highways and urban corridors.',
    app2t: 'Traffic Signals', app2p: 'Supply renewable energy to traffic signals, reducing grid dependency at intersections.',
    app3t: 'Smart City Infrastructure', app3p: 'Integrate into smart city networks for connected, data-driven urban management.',
    app4t: 'Traffic Monitoring', app4p: 'Real-time traffic analytics — volume, speed, and congestion data transmitted to cloud systems.',
    // Environment
    envTitle: 'Environmental Impact',
    envSub: 'Zero-emission energy harvesting aligned with Saudi Arabia\'s Vision 2030.',
    env1t: 'Carbon Reduction', env1s: '5,000 kg CO₂ / year', env1p: 'Displaced annually per 500-meter section of piezoelectric road.',
    env2t: 'Zero Emissions', env2s: '100% Clean', env2p: 'Energy harvested from vehicle motion with zero combustion or emissions.',
    env3t: 'Vision 2030', env3s: 'Aligned', env3p: 'Supports the National Renewable Energy Program and sustainable infrastructure goals.',
    // Future
    futTitle: 'Future Development',
    futSub: 'A phased roadmap from pilot to nationwide deployment.',
    fut1t: 'Corridor Expansion', fut1p: 'Pilot expansion to additional high-traffic corridors and braking zones.',
    fut2t: 'Hybrid Integration', fut2p: 'Integration with solar canopies and wind energy systems for combined power output.',
    fut3t: 'AI Optimization', fut3p: 'Machine learning traffic prediction models to optimize energy harvesting schedules.',
    fut4t: 'Nationwide Deployment', fut4p: 'Large-scale deployment targeting MWh-level output across Saudi highway infrastructure.',
    // References
    refTitle: 'References',
    // Footer
    footerP: 'Science Fair Project | Renewable Innovation for Saudi Arabia',
  },
  ar: {
    navInfo: 'المعلومات',
    navSim: 'المحاكاة',
    navResults: 'النتائج',
    navApps: 'التطبيقات',
    navFuture: 'المستقبل',
    langBtn: 'English',
    heroBadge: 'معرض العلوم 2026',
    heroH1a: 'تحويل حركة المركبات إلى ',
    heroH1b: 'كهرباء نظيفة',
    heroP: 'طرق ذكية بتقنية الكهرباء الانضغاطية تدعم البنية التحتية المستدامة ورؤية 2030',
    heroCounterLabel: 'كيلوواط/يوم عند<br>10,000 مركبة',
    heroCta: 'ابدأ المحاكاة',
    heroScroll: 'استكشف',
    infoTitle: 'مركز المعلومات',
    infoSubtitle: 'نظرة شاملة على نظام طرق الطاقة — من العلم إلى التطبيق.',
    tabSummary: 'نظرة عامة', tabScience: 'العلوم', tabMaterials: 'المواد',
    tabExperiment: 'التجربة', tabMethodology: 'المنهجية', tabData: 'البيانات',
    execTitle: 'الملخص التنفيذي',
    execP: 'يلتقط مشروع طرق الطاقة الطاقة الحركية الناتجة عن المركبات في مناطق الانتقال والفرملة عالية السرعة باستخدام مطبات كهروانضغاطية. يحول النظام الإجهاد الميكانيكي إلى طاقة كهربائية مع جمع بيانات المرور في الوقت الحقيقي.',
    probTitle: 'بيان المشكلة',
    probP: 'تواجه المملكة العربية السعودية طلبًا متزايدًا على الطاقة. تفقد المركبات طاقتها الحركية كحرارة واهتزاز أثناء التباطؤ. تولد مناطق الفرملة ذات الحركة المرورية العالية إجهادًا ميكانيكيًا مستمرًا دون استرداد للطاقة.',
    keTitle: 'الطاقة الحركية', keLabel: 'معادلة الطاقة الحركية',
    keP: 'تنتج المركبات طاقة حركية كبيرة. تؤدي السرعة الأعلى إلى إمكانات طاقة أكبر بشكل أسي بسبب تربيع السرعة.',
    piezoTitle: 'علم الكهرباء الانضغاطية',
    piezoP: 'تولد المواد الكهروانضغاطية مثل <strong>PVDF</strong> (بولي فينيليدين فلورايد) و<strong>PZT</strong> (تيتانات الزركونات الرصاصية) شحنة كهربائية عند تعرضها للإجهاد الميكانيكي.',
    pvdfType: 'بوليمر', pztType: 'سيراميك',
    sysTitle: 'مفهوم النظام',
    sysP: 'تقوم المطبات الكهروانضغاطية المثبتة في مناطق الفرملة بتحويل الضغط إلى تيار كهربائي متردد. يتم تقويم الطاقة وتخزينها في بطاريات ليثيوم أيون وتوزيعها على البنية التحتية القريبة.',
    matRumble: 'مطبات السرعة', matRumbleP: 'مطاط عالي الكثافة', matRumbleCost: '37.5 ريال / متر',
    matPiezo: 'طبقات كهروانضغاطية', matPiezoP: 'PVDF أو PZT — طبقتان لكل مطب', matPiezoCost: '56 ريال / مطب',
    matMetal: 'صفائح معدنية', matMetalP: 'نحاس أو ألومنيوم للتوصيل', matMetalCost: '25 ريال / صفيحة',
    matStorage: 'تخزين الطاقة', matStorageP: 'بطاريات ليثيوم أيون مع صمامات تقويم لتحويل التيار المتردد إلى مستمر',
    matTotal: 'إجمالي تكلفة التركيب المقدرة', matTotalP: 'لكل قسم طريق بطول 500 متر',
    indepTitle: 'المتغير المستقل', indepP: 'وضع مطبات كهروانضغاطية في مناطق الفرملة والانتقال.',
    depTitle: 'المتغيرات التابعة', depL1: 'الطاقة المولدة (كيلوواط/ساعة)', depL2: 'بيانات المرور المجمعة (السرعة، الحجم، التردد)',
    ctrlTitle: 'المتغيرات الضابطة', ctrlL1: 'ظروف طريق ثابتة', ctrlL2: 'افتراضات تدفق مرور مضبوطة',
    extTitle: 'المتغيرات الخارجية', extL1: 'الظروف الجوية', extL2: 'تآكل المواد بمرور الوقت',
    m1t: 'تركيب المطبات', m1p: 'تركيب مطبات كهروانضغاطية في مناطق الفرملة والحركة المرورية العالية.',
    m2t: 'توليد جهد متردد', m2p: 'يولد الإجهاد الميكانيكي من المركبات جهدًا كهربائيًا مترددًا.',
    m3t: 'تقويم التيار', m3p: 'تحول دوائر التقويم التيار المتردد إلى تيار مستمر.',
    m4t: 'تنظيم الجهد', m4p: 'ينظم منظم الجهد الخرج لشحن البطارية بأمان.',
    m5t: 'تخزين الطاقة', m5p: 'تُخزن الكهرباء في مصفوفات بطاريات ليثيوم أيون.',
    m6t: 'نقل البيانات', m6p: 'تُنقل بيانات المرور عبر GSM/WiFi إلى خوادم سحابية.',
    sensorTitle: 'قياسات المستشعرات', sensorL1: 'سرعة المركبة (كم/س)', sensorL2: 'عدد المركبات لكل فترة', sensorL3: 'تردد مرور المركبات',
    pipeTitle: 'خط معالجة البيانات', pipeP: 'تتم معالجة البيانات من المستشعرات الكهروانضغاطية المدمجة عبر متحكم دقيق وإرسالها إلى خادم سحابي للمراقبة والتحليل في الوقت الحقيقي.',
    resTitle: 'لوحة النتائج',
    resSub: 'إنتاج الطاقة المتوقع لممر كهروانضغاطي بطول 500 متر مع 10,000 مركبة يوميًا.',
    resL1: 'كيلوواط / يوم', resL2: 'كيلوواط / سنة', resL3: 'كجم ثاني أكسيد الكربون / سنة', resL4: 'تكلفة التركيب / 500م',
    simTitle: 'محاكي الطاقة الحي',
    simSub: 'اضبط حجم المرور والسرعة لمحاكاة توليد الطاقة في الوقت الحقيقي عبر ممر كهروانضغاطي بطول 500 متر.',
    simVehicles: 'المركبات يوميًا', simSpeed: 'متوسط السرعة (كم/س)', simMaterial: 'مادة كهروانضغاطية',
    simOL1: 'كيلوواط / يوم', simOL2: 'كيلوواط / سنة', simOL3: 'كجم CO₂ / سنة', simOL4: 'أعمدة إنارة مُغذاة',
    chartTitle: 'الطاقة مقابل عدد المركبات',
    appTitle: 'التطبيقات العملية',
    appSub: 'من أعمدة الإنارة إلى تحليلات المدن الذكية — إمكانات الطاقة المحصودة من الطرق.',
    app1t: 'تشغيل أعمدة الإنارة', app1p: 'توليد كهرباء نظيفة لتشغيل أعمدة إنارة LED على الطرق السريعة والممرات الحضرية.',
    app2t: 'إشارات المرور', app2p: 'تزويد إشارات المرور بالطاقة المتجددة لتقليل الاعتماد على الشبكة.',
    app3t: 'البنية التحتية الذكية', app3p: 'الاندماج في شبكات المدن الذكية للإدارة الحضرية المبنية على البيانات.',
    app4t: 'مراقبة المرور', app4p: 'تحليلات مرورية في الوقت الحقيقي — بيانات الحجم والسرعة والازدحام تُرسل إلى أنظمة سحابية.',
    envTitle: 'الأثر البيئي',
    envSub: 'حصاد طاقة بدون انبعاثات متوافق مع رؤية المملكة العربية السعودية 2030.',
    env1t: 'تقليل الكربون', env1s: '5,000 كجم CO₂ / سنة', env1p: 'يتم تعويضها سنويًا لكل قسم 500 متر من الطريق الكهروانضغاطي.',
    env2t: 'صفر انبعاثات', env2s: '100% نظيفة', env2p: 'طاقة محصودة من حركة المركبات بدون احتراق أو انبعاثات.',
    env3t: 'رؤية 2030', env3s: 'متوافق', env3p: 'يدعم البرنامج الوطني للطاقة المتجددة وأهداف البنية التحتية المستدامة.',
    futTitle: 'التطوير المستقبلي',
    futSub: 'خارطة طريق مرحلية من التجربة إلى النشر على مستوى الوطن.',
    fut1t: 'توسيع الممرات', fut1p: 'توسيع تجريبي لممرات ومناطق فرملة إضافية.',
    fut2t: 'التكامل الهجين', fut2p: 'التكامل مع المظلات الشمسية وأنظمة طاقة الرياح.',
    fut3t: 'تحسين بالذكاء الاصطناعي', fut3p: 'نماذج تعلم آلي للتنبؤ بالمرور وتحسين جداول الحصاد.',
    fut4t: 'نشر وطني', fut4p: 'نشر واسع النطاق يستهدف إنتاج بمستوى ميجاواط عبر البنية التحتية للطرق السعودية.',
    refTitle: 'المراجع',
    footerP: 'مشروع معرض العلوم | ابتكار الطاقة المتجددة للمملكة العربية السعودية',
  }
};

// i18n key → selector mapping
const i18nMap = [
  // Nav
  { sel: '.nav-links li:nth-child(1) a', key: 'navInfo' },
  { sel: '.nav-links li:nth-child(2) a', key: 'navSim' },
  { sel: '.nav-links li:nth-child(3) a', key: 'navResults' },
  { sel: '.nav-links li:nth-child(4) a', key: 'navApps' },
  { sel: '.nav-links li:nth-child(5) a', key: 'navFuture' },
  { sel: '#langBtn', key: 'langBtn' },
  // Hero
  { sel: '.hero-badge', key: 'heroBadge', prepend: '<span class="dot"></span> ' },
  { sel: '.hero h1', key: null, custom: (t) => `${t.heroH1a}<span class="gradient-text">${t.heroH1b}</span>` },
  { sel: '.hero p', key: 'heroP' },
  { sel: '.hero-counter .counter-label', key: 'heroCounterLabel', html: true },
  { sel: '.hero-cta', key: null, custom: (t) => `${t.heroCta} <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>` },
  { sel: '.hero-scroll span', key: 'heroScroll' },
  // Info
  { sel: '#info .section-title', key: 'infoTitle' },
  { sel: '#info .section-subtitle', key: 'infoSubtitle' },
  { sel: '[data-tab="summary"]', key: 'tabSummary' },
  { sel: '[data-tab="science"]', key: 'tabScience' },
  { sel: '[data-tab="materials"]', key: 'tabMaterials' },
  { sel: '[data-tab="experiment"]', key: 'tabExperiment' },
  { sel: '[data-tab="methodology"]', key: 'tabMethodology' },
  { sel: '[data-tab="data"]', key: 'tabData' },
  // Overview
  { sel: '#tab-summary .panel-card:nth-child(1) h3', key: 'execTitle' },
  { sel: '#tab-summary .panel-card:nth-child(1) p', key: 'execP' },
  { sel: '#tab-summary .panel-card:nth-child(2) h3', key: 'probTitle' },
  { sel: '#tab-summary .panel-card:nth-child(2) p', key: 'probP' },
  // Science
  { sel: '#tab-science .panel-card:nth-child(1) h3', key: 'keTitle' },
  { sel: '#tab-science .formula-label', key: 'keLabel' },
  { sel: '#tab-science .panel-card:nth-child(1) > p', key: 'keP' },
  { sel: '#tab-science .panel-card:nth-child(2) h3', key: 'piezoTitle' },
  { sel: '#tab-science .panel-card:nth-child(2) > p', key: 'piezoP', html: true },
  { sel: '.mat-card.pvdf .mat-type', key: 'pvdfType' },
  { sel: '.mat-card.pzt .mat-type', key: 'pztType' },
  { sel: '#tab-science .panel-card:nth-child(3) h3', key: 'sysTitle' },
  { sel: '#tab-science .panel-card:nth-child(3) p', key: 'sysP' },
  // Materials
  { sel: '#tab-materials .panel-card:nth-child(1) h3', key: 'matRumble' },
  { sel: '#tab-materials .panel-card:nth-child(1) p', key: 'matRumbleP' },
  { sel: '#tab-materials .panel-card:nth-child(1) .cost-tag', key: 'matRumbleCost' },
  { sel: '#tab-materials .panel-card:nth-child(2) h3', key: 'matPiezo' },
  { sel: '#tab-materials .panel-card:nth-child(2) p', key: 'matPiezoP' },
  { sel: '#tab-materials .panel-card:nth-child(2) .cost-tag', key: 'matPiezoCost' },
  { sel: '#tab-materials .panel-card:nth-child(3) h3', key: 'matMetal' },
  { sel: '#tab-materials .panel-card:nth-child(3) p', key: 'matMetalP' },
  { sel: '#tab-materials .panel-card:nth-child(3) .cost-tag', key: 'matMetalCost' },
  { sel: '#tab-materials .panel-card:nth-child(4) h3', key: 'matStorage' },
  { sel: '#tab-materials .panel-card:nth-child(4) p', key: 'matStorageP' },
  { sel: '#tab-materials .panel-card:nth-child(5) h3', key: 'matTotal' },
  { sel: '#tab-materials .panel-card:nth-child(5) p', key: 'matTotalP' },
  // Experiment
  { sel: '#tab-experiment .panel-card:nth-child(1) h3', key: 'indepTitle' },
  { sel: '#tab-experiment .panel-card:nth-child(1) p', key: 'indepP' },
  { sel: '#tab-experiment .panel-card:nth-child(2) h3', key: 'depTitle' },
  { sel: '#tab-experiment .panel-card:nth-child(2) li:nth-child(1)', key: 'depL1' },
  { sel: '#tab-experiment .panel-card:nth-child(2) li:nth-child(2)', key: 'depL2' },
  { sel: '#tab-experiment .panel-card:nth-child(3) h3', key: 'ctrlTitle' },
  { sel: '#tab-experiment .panel-card:nth-child(3) li:nth-child(1)', key: 'ctrlL1' },
  { sel: '#tab-experiment .panel-card:nth-child(3) li:nth-child(2)', key: 'ctrlL2' },
  { sel: '#tab-experiment .panel-card:nth-child(4) h3', key: 'extTitle' },
  { sel: '#tab-experiment .panel-card:nth-child(4) li:nth-child(1)', key: 'extL1' },
  { sel: '#tab-experiment .panel-card:nth-child(4) li:nth-child(2)', key: 'extL2' },
  // Methodology
  { sel: '.method-step:nth-of-type(1) h4', key: 'm1t' },
  { sel: '.method-step:nth-of-type(1) p', key: 'm1p' },
  { sel: '.method-step:nth-of-type(2) h4', key: 'm2t' },
  { sel: '.method-step:nth-of-type(2) p', key: 'm2p' },
  { sel: '.method-step:nth-of-type(3) h4', key: 'm3t' },
  { sel: '.method-step:nth-of-type(3) p', key: 'm3p' },
  { sel: '.method-step:nth-of-type(4) h4', key: 'm4t' },
  { sel: '.method-step:nth-of-type(4) p', key: 'm4p' },
  { sel: '.method-step:nth-of-type(5) h4', key: 'm5t' },
  { sel: '.method-step:nth-of-type(5) p', key: 'm5p' },
  { sel: '.method-step:nth-of-type(6) h4', key: 'm6t' },
  { sel: '.method-step:nth-of-type(6) p', key: 'm6p' },
  // Data
  { sel: '#tab-data .panel-card:nth-child(1) h3', key: 'sensorTitle' },
  { sel: '#tab-data .panel-card:nth-child(1) li:nth-child(1)', key: 'sensorL1' },
  { sel: '#tab-data .panel-card:nth-child(1) li:nth-child(2)', key: 'sensorL2' },
  { sel: '#tab-data .panel-card:nth-child(1) li:nth-child(3)', key: 'sensorL3' },
  { sel: '#tab-data .panel-card:nth-child(2) h3', key: 'pipeTitle' },
  { sel: '#tab-data .panel-card:nth-child(2) p', key: 'pipeP' },
  // Results
  { sel: '#results .section-title', key: 'resTitle' },
  { sel: '#results .section-subtitle', key: 'resSub' },
  { sel: '.result-card:nth-child(1) .result-label', key: 'resL1' },
  { sel: '.result-card:nth-child(2) .result-label', key: 'resL2' },
  { sel: '.result-card:nth-child(3) .result-label', key: 'resL3' },
  { sel: '.result-card:nth-child(4) .result-label', key: 'resL4' },
  // Simulation
  { sel: '#simulation .section-title', key: 'simTitle' },
  { sel: '#simulation .section-subtitle', key: 'simSub' },
  { sel: '#vehicleLabel', key: 'simVehicles' },
  { sel: '#speedLabel', key: 'simSpeed' },
  { sel: '#materialLabel', key: 'simMaterial' },
  { sel: '.sim-output-card:nth-child(1) .output-label', key: 'simOL1' },
  { sel: '.sim-output-card:nth-child(2) .output-label', key: 'simOL2' },
  { sel: '.sim-output-card:nth-child(3) .output-label', key: 'simOL3' },
  { sel: '.sim-output-card:nth-child(4) .output-label', key: 'simOL4' },
  { sel: '.chart-title', key: 'chartTitle' },
  // Applications
  { sel: '#applications .section-title', key: 'appTitle' },
  { sel: '#applications .section-subtitle', key: 'appSub' },
  { sel: '.app-card:nth-child(1) h3', key: 'app1t' },
  { sel: '.app-card:nth-child(1) p', key: 'app1p' },
  { sel: '.app-card:nth-child(2) h3', key: 'app2t' },
  { sel: '.app-card:nth-child(2) p', key: 'app2p' },
  { sel: '.app-card:nth-child(3) h3', key: 'app3t' },
  { sel: '.app-card:nth-child(3) p', key: 'app3p' },
  { sel: '.app-card:nth-child(4) h3', key: 'app4t' },
  { sel: '.app-card:nth-child(4) p', key: 'app4p' },
  // Environment
  { sel: '#environment .section-title', key: 'envTitle' },
  { sel: '#environment .section-subtitle', key: 'envSub' },
  { sel: '.env-card:nth-child(1) h3', key: 'env1t' },
  { sel: '.env-card:nth-child(1) .env-stat', key: 'env1s' },
  { sel: '.env-card:nth-child(1) p', key: 'env1p' },
  { sel: '.env-card:nth-child(2) h3', key: 'env2t' },
  { sel: '.env-card:nth-child(2) .env-stat', key: 'env2s' },
  { sel: '.env-card:nth-child(2) p', key: 'env2p' },
  { sel: '.env-card:nth-child(3) h3', key: 'env3t' },
  { sel: '.env-card:nth-child(3) .env-stat', key: 'env3s' },
  { sel: '.env-card:nth-child(3) p', key: 'env3p' },
  // Future
  { sel: '#future .section-title', key: 'futTitle' },
  { sel: '#future .section-subtitle', key: 'futSub' },
  { sel: '.timeline-item:nth-child(1) h3', key: 'fut1t' },
  { sel: '.timeline-item:nth-child(1) p', key: 'fut1p' },
  { sel: '.timeline-item:nth-child(2) h3', key: 'fut2t' },
  { sel: '.timeline-item:nth-child(2) p', key: 'fut2p' },
  { sel: '.timeline-item:nth-child(3) h3', key: 'fut3t' },
  { sel: '.timeline-item:nth-child(3) p', key: 'fut3p' },
  { sel: '.timeline-item:nth-child(4) h3', key: 'fut4t' },
  { sel: '.timeline-item:nth-child(4) p', key: 'fut4p' },
  // References
  { sel: '#references .section-title', key: 'refTitle' },
  // Footer
  { sel: '.footer p', key: 'footerP' },
];

let currentLang = 'en';

function applyLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('rtl', lang === 'ar');

  i18nMap.forEach(({ sel, key, html, prepend, custom }) => {
    const el = document.querySelector(sel);
    if (!el) return;
    if (custom) {
      el.innerHTML = custom(t);
    } else if (html || prepend) {
      el.innerHTML = (prepend || '') + t[key];
    } else {
      el.textContent = t[key];
    }
  });
}

// ─── MAIN ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // ─── NAV ─────────────────────────────────────────
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // ─── LANGUAGE TOGGLE ───────────────────────────────
  const langBtn = document.getElementById('langBtn');
  langBtn.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'ar' : 'en');
  });

  // ─── HERO COUNTER ─────────────────────────────────
  const heroCounter = document.getElementById('heroCounter');
  animateCounter(heroCounter, 30, 2000, 1);

  // ─── SCROLL REVEAL ────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

  // ─── COUNT-UP NUMBERS ──────────────────────────────
  const countEls = document.querySelectorAll('.count-up');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const useSep = el.dataset.separator === 'true';
        animateCounter(el, target, 2000, target > 100 ? 0 : 1, useSep);
        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  countEls.forEach(el => countObserver.observe(el));

  // ─── INFORMATION CENTER TABS ──────────────────────
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.info-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${tabId}`).classList.add('active');
    });
  });

  // ─── REFERENCES ACCORDION ─────────────────────────
  document.querySelectorAll('.ref-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const body = item.querySelector('.ref-body');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.ref-item').forEach(ri => {
        ri.classList.remove('open');
        ri.querySelector('.ref-body').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // ─── SIMULATION ────────────────────────────────────
  const vehicleSlider = document.getElementById('vehicleSlider');
  const speedSlider = document.getElementById('speedSlider');
  const materialSelect = document.getElementById('materialSelect');
  const vehicleVal = document.getElementById('vehicleVal');
  const speedVal = document.getElementById('speedVal');
  const simDaily = document.getElementById('simDaily');
  const simAnnual = document.getElementById('simAnnual');
  const simCarbon = document.getElementById('simCarbon');
  const simLights = document.getElementById('simLights');
  const stripGlow = document.getElementById('stripGlow');
  const roadLabel = document.getElementById('roadLabel');
  const carContainer = document.getElementById('carContainer');

  const carEmojis = ['🚗', '🚙', '🚕', '🚘', '🚖'];

  function calculateEnergy() {
    const v = parseInt(vehicleSlider.value);
    const s = parseInt(speedSlider.value);
    const mf = parseFloat(materialSelect.value);

    const daily = 30 * (v / 10000) * Math.pow(s / 80, 2) * mf;
    const annual = daily * 365;
    const carbon = annual * 0.456;
    const lights = Math.floor(annual / 146);

    return { daily, annual, carbon, lights, v, s };
  }

  function updateDynamicCars(vehicleCount, speed) {
    // Map 0-50000 vehicles to 1-12 car emojis
    const numCars = Math.max(1, Math.min(12, Math.round(vehicleCount / 4200)));
    // Map speed 20-140 to animation duration 8s-2s (faster = shorter)
    const duration = Math.max(2, 8 - ((speed - 20) / 120) * 6);

    const existing = carContainer.querySelectorAll('.dyn-car');
    const currentCount = existing.length;

    if (currentCount < numCars) {
      // Add cars
      for (let i = currentCount; i < numCars; i++) {
        const car = document.createElement('span');
        car.className = 'dyn-car';
        car.textContent = carEmojis[i % carEmojis.length];
        car.style.animationDuration = (duration + Math.random() * 2).toFixed(1) + 's';
        car.style.animationDelay = (Math.random() * duration).toFixed(1) + 's';
        car.style.bottom = (12 + Math.random() * 50) + 'px';
        car.style.fontSize = (20 + Math.random() * 12) + 'px';
        carContainer.appendChild(car);
      }
    } else if (currentCount > numCars) {
      // Remove excess cars (from the end)
      for (let i = currentCount - 1; i >= numCars; i--) {
        existing[i].remove();
      }
    }

    // Update speed for all cars
    carContainer.querySelectorAll('.dyn-car').forEach(car => {
      const baseDur = duration + parseFloat(car.style.fontSize) * 0.05;
      car.style.animationDuration = baseDur.toFixed(1) + 's';
    });
  }

  function updateSimulation() {
    const { daily, annual, carbon, lights, v, s } = calculateEnergy();

    vehicleVal.textContent = v.toLocaleString();
    speedVal.textContent = s;

    simDaily.textContent = daily.toFixed(1);
    simAnnual.textContent = Math.round(annual).toLocaleString();
    simCarbon.textContent = Math.round(carbon).toLocaleString();
    simLights.textContent = lights.toLocaleString();

    roadLabel.textContent = `${daily.toFixed(1)} kWh/day`;

    // Road glow intensity
    const intensity = Math.min(daily / 120, 1);
    stripGlow.style.opacity = 0.15 + intensity * 0.85;
    stripGlow.style.boxShadow = `0 0 ${10 + intensity * 40}px var(--blue-glow)`;

    // Dynamic cars
    updateDynamicCars(v, s);

    // Update chart
    drawChart();
  }

  vehicleSlider.addEventListener('input', updateSimulation);
  speedSlider.addEventListener('input', updateSimulation);
  materialSelect.addEventListener('change', updateSimulation);

  // ─── CHART ─────────────────────────────────────────
  const canvas = document.getElementById('simChart');
  const ctx = canvas.getContext('2d');

  function drawChart() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = rect.width - 56;
    const h = 250;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.scale(dpr, dpr);

    const s = parseInt(speedSlider.value);
    const mf = parseFloat(materialSelect.value);

    const points = [];
    const maxVehicles = 50000;
    const step = 2000;
    let maxEnergy = 0;

    for (let v = 0; v <= maxVehicles; v += step) {
      const energy = 30 * (v / 10000) * Math.pow(s / 80, 2) * mf;
      points.push({ x: v, y: energy });
      if (energy > maxEnergy) maxEnergy = energy;
    }

    maxEnergy = Math.ceil(maxEnergy / 10) * 10 || 10;

    const padLeft = 60;
    const padBottom = 36;
    const padTop = 16;
    const padRight = 20;
    const chartW = w - padLeft - padRight;
    const chartH = h - padBottom - padTop;

    ctx.clearRect(0, 0, w, h);

    // Grid
    ctx.strokeStyle = 'rgba(0,191,255,0.08)';
    ctx.lineWidth = 1;
    const gridLines = 5;
    for (let i = 0; i <= gridLines; i++) {
      const y = padTop + (chartH / gridLines) * i;
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(w - padRight, y);
      ctx.stroke();

      const val = Math.round(maxEnergy - (maxEnergy / gridLines) * i);
      ctx.fillStyle = '#8892a4';
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(val, padLeft - 10, y + 4);
    }

    ctx.textAlign = 'center';
    for (let v = 0; v <= maxVehicles; v += 10000) {
      const x = padLeft + (v / maxVehicles) * chartW;
      ctx.fillStyle = '#8892a4';
      ctx.font = '11px Inter, sans-serif';
      ctx.fillText((v / 1000) + 'k', x, h - 8);
    }

    ctx.beginPath();
    points.forEach((pt, i) => {
      const x = padLeft + (pt.x / maxVehicles) * chartW;
      const y = padTop + chartH - (pt.y / maxEnergy) * chartH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });

    const lastPt = points[points.length - 1];
    const fillPath = new Path2D();
    points.forEach((pt, i) => {
      const x = padLeft + (pt.x / maxVehicles) * chartW;
      const y = padTop + chartH - (pt.y / maxEnergy) * chartH;
      if (i === 0) fillPath.moveTo(x, y);
      else fillPath.lineTo(x, y);
    });
    fillPath.lineTo(padLeft + (lastPt.x / maxVehicles) * chartW, padTop + chartH);
    fillPath.lineTo(padLeft, padTop + chartH);
    fillPath.closePath();

    const gradient = ctx.createLinearGradient(0, padTop, 0, padTop + chartH);
    gradient.addColorStop(0, 'rgba(0,191,255,0.2)');
    gradient.addColorStop(1, 'rgba(0,191,255,0.01)');
    ctx.fillStyle = gradient;
    ctx.fill(fillPath);

    ctx.strokeStyle = '#00bfff';
    ctx.lineWidth = 2.5;
    ctx.shadowColor = 'rgba(0,191,255,0.4)';
    ctx.shadowBlur = 8;
    ctx.stroke();
    ctx.shadowBlur = 0;

    const currentV = parseInt(vehicleSlider.value);
    const currentE = 30 * (currentV / 10000) * Math.pow(s / 80, 2) * mf;
    const cx = padLeft + (currentV / maxVehicles) * chartW;
    const cy = padTop + chartH - (currentE / maxEnergy) * chartH;

    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#39ff14';
    ctx.shadowColor = 'rgba(57,255,20,0.6)';
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#39ff14';
    ctx.font = 'bold 12px Orbitron, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(currentE.toFixed(1) + ' kWh', cx, cy - 14);
  }

  // Initial draw
  updateSimulation();

  // Redraw chart on resize
  window.addEventListener('resize', drawChart);

  // ─── PARALLAX HERO ─────────────────────────────────
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroBg = document.querySelector('.hero-bg-animated');
    if (heroBg && scrolled < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
  });

});

// ─── UTILITY: Animate Counter ───────────────────────
function animateCounter(el, target, duration, decimals = 0, useSep = false) {
  const start = performance.now();
  const from = 0;

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = from + (target - from) * eased;

    if (useSep) {
      el.textContent = Math.round(current).toLocaleString();
    } else {
      el.textContent = current.toFixed(decimals);
    }

    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

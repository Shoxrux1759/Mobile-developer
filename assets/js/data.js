/* Portfolio ma'lumotlari — yangilash uchun faqat shu faylni tahrirlang. */
window.PF = window.PF || {};

PF.shots = (key, n) => Array.from({ length: n }, (_, i) => `assets/img/projects/${key}-${i + 1}.webp`);

PF.projects = [
  {
    id: 'jadid', cat: 'android', cover: 'phones', isNew: true, g: 'g3',
    title: { en: 'Jadidlar izidan', uz: 'Jadidlar izidan' },
    type: { en: 'Android app', uz: 'Android ilova' },
    desc: {
      en: 'An educational app about the Jadid movement: its history, the life and works of eight Jadid figures, and lesson-by-lesson quizzes — in Uzbek, Russian and English.',
      uz: 'Jadidchilik harakati haqida ta’limiy ilova: harakat tarixi, sakkiz nafar jadidning hayoti va asarlari hamda darslar bo‘yicha testlar — o‘zbek, rus va ingliz tillarida.'
    },
    client: { en: 'Client · ordered via Telegram', uz: 'Mijoz · Telegram orqali buyurtma' },
    role: { en: 'Android development, UI', uz: 'Android dasturlash, UI' },
    year: '2026',
    stack: ['Kotlin', 'Android SDK', 'Navigation', 'RecyclerView', 'JSON'],
    shots: PF.shots('jadid', 8)
  },
  {
    id: 'stolovaya', cat: 'backend', cover: 'browser', isNew: true, g: 'g1',
    title: { en: 'Pro canteen POS', uz: 'Pro oshxona kassasi' },
    type: { en: 'Web app', uz: 'Veb ilova' },
    desc: {
      en: 'A web POS and management system for a canteen: cashier, waiter and admin roles, several orders in parallel, debts, stock, expenses and reports. Google Sheets serves as the database; passwords are hashed, sessions expire, and refunds need a PIN.',
      uz: 'Oshxona uchun veb kassa va boshqaruv tizimi: kassir, ofitsiant va admin rollari, bir vaqtda bir nechta buyurtma, qarzlar, ombor, xarajatlar va hisobotlar. Ma’lumotlar bazasi — Google Sheets; parollar xeshlanadi, sessiyalar muddatli, vozvrat faqat PIN kod bilan.'
    },
    client: { en: 'Client · Uzbekistan', uz: 'Mijoz · O‘zbekiston' },
    role: { en: 'Full-stack, security', uz: 'Full-stack, xavfsizlik' },
    year: '2026',
    stack: ['JavaScript', 'Apps Script', 'Google Sheets', 'Cloudflare', 'Security'],
    links: [{ label: 'Live', url: 'https://jolly-queen-8e36.boburbaxodirovich91.workers.dev', icon: 'globe' }],
    shots: PF.shots('stolovaya', 6)
  },
  {
    id: 'music', cat: 'bot', cover: 'bot', isNew: true, g: 'g3',
    title: { en: 'Music Bot', uz: 'Musiqa boti' },
    type: { en: 'Telegram bot', uz: 'Telegram bot' },
    desc: {
      en: 'A Telegram bot for finding and listening to music right inside the chat.',
      uz: 'Musiqani to‘g‘ridan-to‘g‘ri chat ichida topish va tinglash uchun Telegram bot.'
    },
    client: { en: 'Personal project', uz: 'Shaxsiy loyiha' },
    role: { en: 'Development', uz: 'Dasturlash' },
    year: '2026',
    stack: ['Telegram Bot API', 'Bot'],
    links: [{ label: 'GitHub', url: 'https://github.com/Shoxrux1759/Music_bot', icon: 'github' }],
    shots: []
  },
  {
    id: 'staffbot', cat: 'bot', cover: 'image', img: 'assets/img/projects/staffbot-cover.webp', g: 'g2',
    title: { en: 'Staff & Reports Bot', uz: 'Xodimlar va hisobot boti' },
    type: { en: 'Telegram bot', uz: 'Telegram bot' },
    desc: {
      en: 'A Telegram bot with separate panels for workers and administrators, plus reporting. Built to the client’s brief and delivered successfully.',
      uz: 'Ishchilar va administrator uchun alohida panellar hamda hisobot bo‘limiga ega Telegram bot. Mijoz talabi asosida yaratilib, muvaffaqiyatli topshirilgan.'
    },
    client: { en: 'Client · Bukhara', uz: 'Mijoz · Buxoro' },
    role: { en: 'Bot development, back-end', uz: 'Bot dasturlash, back-end' },
    stack: ['Telegram Bot', 'Back-end', 'MySQL'],
    shots: PF.shots('bot', 7)
  },
  {
    id: 'vipads', cat: 'android', cover: 'phones', g: 'g1',
    title: { en: 'VIPADS Mobile App', uz: 'VIPADS mobil ilovasi' },
    type: { en: 'Android application', uz: 'Android ilova' },
    desc: {
      en: 'A mobile application built from the client’s specification and delivered successfully.',
      uz: 'Mijoz bergan texnik topshiriq asosida yaratilgan va muvaffaqiyatli topshirilgan mobil ilova.'
    },
    client: { en: 'Client · Bukhara', uz: 'Mijoz · Buxoro' },
    role: { en: 'Android development', uz: 'Android dasturlash' },
    stack: ['Kotlin', 'Android'],
    shots: PF.shots('vipads', 6)
  },
  {
    id: 'retail', cat: 'android', cover: 'phones', g: 'g2',
    title: { en: 'Retail Store App', uz: 'Savdo do‘koni ilovasi' },
    type: { en: 'Android application', uz: 'Android ilova' },
    desc: {
      en: 'An app developed specifically for a large retail store. Written in Kotlin and delivered to the customer.',
      uz: 'Yirik savdo do‘koni uchun maxsus ishlab chiqilgan ilova. Kotlin tilida yozilgan va buyurtmachiga topshirilgan.'
    },
    client: { en: 'Retail store · Bukhara', uz: 'Savdo do‘koni · Buxoro' },
    role: { en: 'Android development', uz: 'Android dasturlash' },
    stack: ['Kotlin', 'Android'],
    shots: PF.shots('retail', 6)
  },
  {
    id: 'furniture', cat: 'android', cover: 'phones', g: 'g1',
    title: { en: 'Furniture Orders App', uz: 'Mebel buyurtmalari ilovasi' },
    type: { en: 'Android application', uz: 'Android ilova' },
    desc: {
      en: 'A mobile app that lets furniture manufacturers receive orders online.',
      uz: 'Mebel ishlab chiqaruvchi korxonalarga buyurtmalarni onlayn qabul qilish imkonini beruvchi mobil ilova.'
    },
    client: { en: 'Furniture manufacturers · Bukhara', uz: 'Mebel korxonalari · Buxoro' },
    role: { en: 'Android development', uz: 'Android dasturlash' },
    stack: ['Kotlin', 'Android', 'Back-end'],
    shots: PF.shots('furniture', 7)
  },
  {
    id: 'wea', cat: 'backend', cover: 'phones', g: 'g1',
    title: { en: 'WEA Platform', uz: 'WEA Platform' },
    type: { en: 'UI design · Back-end · Mockup', uz: 'UI dizayn · Back-end · Mockup' },
    desc: {
      en: 'UI and back-end for a mobile app about environmental news and soil fertility. Finished with a mockup video in After Effects. Published on the App Store.',
      uz: 'Ekologik yangiliklar va tuproq unumdorligini oshirishga yordam beruvchi mobil ilovaning UI va back-end qismi. Tayyor ilova uchun After Effects’da mockup video tayyorlangan. App Store’da chop etilgan.'
    },
    client: { en: 'Client · Bukhara', uz: 'Mijoz · Buxoro' },
    role: { en: 'UI, back-end, motion mockup', uz: 'UI, back-end, mockup video' },
    stack: ['Figma', 'PHP API', 'MySQL', 'After Effects'],
    links: [{ label: 'App Store', url: 'https://apps.apple.com/us/app/wea-platform/id6467428103', icon: 'apple' }],
    shots: PF.shots('wea', 6)
  },
  {
    id: 'docuz', cat: 'backend', cover: 'phones', g: 'g2',
    title: { en: 'DocuzBase', uz: 'DocuzBase' },
    type: { en: 'UI design · Back-end · Mockup', uz: 'UI dizayn · Back-end · Mockup' },
    desc: {
      en: 'UI and back-end for a mobile app that gives online access to doctor services, plus an After Effects mockup video. Published on the App Store.',
      uz: 'Shifokor xizmatlaridan onlayn foydalanish uchun mobil ilovaning UI va back-end qismi hamda After Effects’dagi mockup videosi. App Store’da chop etilgan.'
    },
    client: { en: 'Client · Bukhara', uz: 'Mijoz · Buxoro' },
    role: { en: 'UI, back-end, motion mockup', uz: 'UI, back-end, mockup video' },
    stack: ['Figma', 'PHP API', 'MySQL', 'After Effects'],
    links: [{ label: 'App Store', url: 'https://apps.apple.com/us/app/docuzbase/id6450189841', icon: 'apple' }],
    shots: PF.shots('docuz', 4)
  },
  {
    id: 'tatu', cat: 'android', cover: 'phones', g: 'g3',
    title: { en: 'Mobile App Bug-fixing', uz: 'Mobil ilova xatolarini tuzatish' },
    type: { en: 'Maintenance', uz: 'Texnik qo‘llab-quvvatlash' },
    desc: {
      en: 'Found and fixed errors in an existing mobile application at the client’s request. The order was completed successfully.',
      uz: 'Mijoz so‘rovi bilan mavjud mobil ilovadagi xatolar topilib, bartaraf etilgan. Buyurtma muvaffaqiyatli bajarilgan.'
    },
    client: { en: 'TATU · Tashkent', uz: 'TATU · Toshkent' },
    role: { en: 'Debugging, QA', uz: 'Xatolarni tuzatish, QA' },
    year: '2024',
    stack: ['Android', 'Java', 'Debugging'],
    shots: PF.shots('tatu', 3)
  },
  {
    id: 'flowers', cat: 'backend', cover: 'browser', g: 'g3',
    title: { en: 'Flower Shop Back-end', uz: 'Gul do‘koni back-end' },
    type: { en: 'Web back-end', uz: 'Veb back-end' },
    desc: {
      en: 'The back-end of a website for selling flowers. Delivered in excellent condition.',
      uz: 'Gul sotishga mo‘ljallangan veb-saytning back-end qismi. Buyurtma a’lo darajada topshirilgan.'
    },
    client: { en: 'Client · Bukhara', uz: 'Mijoz · Buxoro' },
    role: { en: 'Back-end development', uz: 'Back-end dasturlash' },
    stack: ['PHP', 'MySQL', 'REST API'],
    shots: PF.shots('flowers', 2)
  }
];

PF.certs = [
  {
    img: 'assets/img/certs/najot.webp',
    issuer: { en: 'Najot Ta’lim', uz: 'Najot Ta’lim' },
    title: { en: 'Cybersecurity course', uz: '“Kiberxavfsizlik” kursi' },
    date: '28.11.2026',
    id: ''
  },
  {
    img: 'assets/img/certs/opswat.webp',
    issuer: { en: 'OPSWAT Academy', uz: 'OPSWAT Academy' },
    title: { en: 'OPSWAT Cybersecurity Fundamentals Associate (OCFA)', uz: 'OPSWAT Cybersecurity Fundamentals Associate (OCFA)' },
    date: '21.09.2026',
    id: 'zCLJB8jjmg',
    verify: 'https://learn.opswatacademy.com/certificate/zCLJB8jjmg'
  },
  {
    img: 'assets/img/certs/cisco.webp',
    issuer: { en: 'Cisco Networking Academy', uz: 'Cisco Networking Academy' },
    title: { en: 'Ethical Hacker', uz: 'Ethical Hacker' },
    date: '13.08.2026',
    id: '03c052ae-6f67-477b-9360-f7a03ac072e9'
  },
  {
    img: 'assets/img/certs/president.webp',
    issuer: { en: 'IT Park · Ministry of Digital Technologies', uz: 'IT Park · Raqamli texnologiyalar vazirligi' },
    title: { en: 'President Tech Award — participant', uz: 'President Tech Award — ishtirokchi' },
    date: '',
    id: ''
  },
  {
    img: 'assets/img/certs/edtech.webp',
    issuer: { en: 'IT Park · EdTech Hub Bukhara', uz: 'IT Park · EdTech Hub Buxoro' },
    title: { en: 'EdTech Hub incubation & acceleration — 3rd place', uz: 'EdTech Hub inkubatsiya va akseleratsiya — 3-o‘rin' },
    date: '08.04.2022',
    id: ''
  },
  {
    img: 'assets/img/certs/udacity.webp',
    issuer: { en: 'Udacity · One Million Uzbek Coders', uz: 'Udacity · Bir million o‘zbek dasturchilari' },
    title: { en: 'Android Development Track', uz: 'Android Development Track' },
    date: '12.2021',
    id: 'XQZLLFAL'
  }
];

PF.timeline = [
  { sec: true, icon: 'shield', when: '2026',
    title: { en: 'Cybersecurity course — completed', uz: 'Kiberxavfsizlik kursi — yakunlandi' },
    where: { en: 'Najot Ta’lim', uz: 'Najot Ta’lim' },
    text: { en: 'Completed the full cybersecurity program: Linux, Windows administration, networking, OSINT, web and mobile application security.',
            uz: 'Kiberxavfsizlik dasturini to‘liq tamomladi: Linux, Windows administratsiyasi, tarmoqlar, OSINT, veb va mobil ilovalar xavfsizligi.' },
    chips: ['Linux', 'Networking', 'OSINT', 'Web Pentest', 'Mobile Pentest'] },
  { sec: true, icon: 'award', when: '2026',
    title: { en: 'Ethical Hacker · OCFA certifications', uz: 'Ethical Hacker · OCFA sertifikatlari' },
    where: { en: 'Cisco Networking Academy · OPSWAT Academy', uz: 'Cisco Networking Academy · OPSWAT Academy' },
    text: { en: 'Earned Cisco’s Ethical Hacker certificate and the OPSWAT Cybersecurity Fundamentals Associate credential, alongside hands-on labs on PortSwigger, Hack The Box and TryHackMe.',
            uz: 'Cisco “Ethical Hacker” sertifikati va OPSWAT Cybersecurity Fundamentals Associate unvonini oldi. PortSwigger, Hack The Box va TryHackMe platformalarida amaliy laboratoriyalar bajardi.' },
    chips: ['Cisco', 'OPSWAT', 'PortSwigger', 'Hack The Box', 'TryHackMe'] },
  { icon: 'bug', when: '2024',
    title: { en: 'Mobile application bug-fixing', uz: 'Mobil ilova xatolarini tuzatish' },
    where: { en: 'TATU — Tashkent University of Information Technologies', uz: 'TATU — Toshkent axborot texnologiyalari universiteti' },
    text: { en: 'Found and fixed bugs in a production mobile application.', uz: 'Ishlab turgan mobil ilovadagi xatolarni topib, tuzatdi.' },
    chips: ['Android', 'Debugging'] },
  { icon: 'code', when: '2021 — 2024',
    title: { en: 'Freelance mobile & back-end developer', uz: 'Frilans mobil va back-end dasturchi' },
    where: { en: 'Real client projects during university', uz: 'O‘qish davomida haqiqiy mijozlar loyihalari' },
    text: { en: 'Built mobile applications, back-ends for mobile apps and websites, UI in Figma and app mockup videos in After Effects.',
            uz: 'Mobil ilovalar, mobil ilova va saytlar uchun back-end, Figma’da UI hamda After Effects’da ilova mockup videolarini yaratdi.' },
    chips: ['Kotlin', 'Java', 'PHP API', 'MySQL', 'Figma', 'After Effects'] },
  { icon: 'cap', when: '2020 — 2024',
    title: { en: 'Bachelor’s studies', uz: 'Bakalavriat' },
    where: { en: 'BMTI — Bukhara Institute of Engineering and Technology', uz: 'BMTI — Buxoro muhandislik-texnologiya instituti' },
    text: { en: 'Applied programming knowledge in practice and won prestigious places in several competitions.',
            uz: 'Dasturlash bilimlarini amaliyotda qo‘lladi va bir qancha tanlovlarda nufuzli o‘rinlarni egalladi.' },
    chips: [] }
];

PF.skills = {
  dev: [['Kotlin', 85], ['Java', 80], ['Back-end', 75], ['MySQL', 75], ['API in PHP', 75], ['Figma', 70]],
  sec: [['Linux', 80, 'Kali · CLI · SSH'], ['Windows', 75, 'Fundamentals · Permissions'], ['Networking', 75, 'TCP/IP · DNS · DHCP · Nmap'], ['OSINT', 70, ''], ['Web Pentesting', 70, 'OWASP Top 10'], ['Mobile Pentesting', 65, 'App security']]
};

PF.tags = [
  ['Kotlin', 0], ['Java', 0], ['Android SDK', 0], ['PHP', 0], ['REST API', 0], ['MySQL', 0], ['Figma', 0], ['After Effects', 0], ['Telegram Bot API', 0], ['Git', 0],
  ['Kali Linux', 1], ['Nmap', 1], ['OWASP Top 10', 1], ['OSINT', 1], ['TCP/IP', 1], ['SSH', 1], ['PortSwigger Academy', 1], ['Hack The Box', 1], ['TryHackMe', 1]
];

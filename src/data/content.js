export const site = {
  name: 'John Matthew F. Garcia',
  role: 'Web Developer & IT Specialist',
  tagline: 'Turning manual processes into fast, reliable digital systems.',
  email: 'johnmatthewgarcia0108@gmail.com',
  telegram: 'https://t.me/ITmatt08',
  location: 'Las Piñas City, Metro Manila',
  heroImage: `${import.meta.env.BASE_URL}hero.jpg`,
  decorImage: `${import.meta.env.BASE_URL}cum-laude.jpg`,
  socials: [
    { label: 'GitHub', url: 'https://github.com/goodlegend08-cloud' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/johnmatthewgarcia' },
  ],
}

export const about = {
  heading: 'About me',
  image: `${import.meta.env.BASE_URL}photo.jpg`,
  paragraphs: [
    "I'm a BS Information Systems student and developer from Las Piñas City with hands-on experience building web applications, managing databases, and handling IT hardware and troubleshooting.",
    "I enjoy converting manual business processes into efficient digital solutions — from web platforms and POS systems to clear technical documentation and reliable system testing.",
  ],
}

export const skills = [
  'PHP',
  'JavaScript',
  'Node.js',
  'Python',
  'React',
  'Three.js',
  'Vite',
  'HTML5',
  'CSS3',
  'Bootstrap',
  'MySQL',
  'Supabase',
  'SQL Server',
  'Systems Analysis & Design',
  'Technical Documentation',
  'System Testing',
]

export const stats = [
  { value: 3, suffix: '+', label: 'Years of IT experience' },
  { value: 3, suffix: '', label: 'Systems designed & shipped' },
  { value: 14, suffix: '+', label: 'Technologies & skills' },
  { value: 4, suffix: '', label: 'Honors & certifications' },
]

export const projects = [
  {
    title: 'Jammas Inc. Online Job Portal',
    description:
      'A centralized web-based recruitment platform that streamlines hiring pipelines with automated job-matching and real-time admin tracking.',
    tech: ['PHP', 'MySQL', 'Bootstrap', 'Gemini API'],
    image: 'https://scontent.fmnl17-4.fna.fbcdn.net/v/t39.30808-6/361227142_708906451248570_7192647150577307063_n.jpg?stp=dst-jpg_tt6&cstp=mx752x752&ctp=s752x752&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeGgGgCcR3hGRu3fV4UWyTOeIUmwjHPnf8UhSbCMc-d_xfZQ4KV5qnz27ddk43fnjWDLZpafKLKojc44Zu8HHLTK&_nc_ohc=MD8Kkiy2JwUQ7kNvwELCwDJ&_nc_oc=AdpeyCpTYDiC1fOWzKr1EB_xyc2Xbe1NjNpZcLFgPi33mAzJWD4z3AIBp-woZzSjPQU&_nc_zt=23&_nc_ht=scontent.fmnl17-4.fna&_nc_gid=0LviYIXRRQm-jYNGYi-01Q&_nc_ss=7b2a8&oh=00_AQFdwOWnl1-kxhpY6d3Bzb3fWKQTi1DtB7REMATUQKbt5g&oe=6A7FAB5A',
    accent: ['#7b5cff', '#2a1a6e'],
    link: 'https://github.com/johnmatthewgarcia/jammas-job-portal',
    demo: '',
    docs: 'https://docs.google.com/document/d/1orQC15tE3cHLf3hgIFrliID9rnJKoKOc/edit',
  },
  {
    title: 'Baga Burger POS System (v2)',
    description:
      'A custom Point of Sale system with automated receipt generation, real-time transactions, and a dynamic inventory module that deducts stock per sale. This version ships a redesigned UI/UX built on the same core engine.',
    tech: ['React', 'Vite', 'Supabase'],
    image: 'https://scontent.fmnl17-6.fna.fbcdn.net/v/t39.30808-6/320512596_549896976749371_3175897656769413782_n.jpg?stp=dst-jpg_tt6&cstp=mx1800x1800&ctp=s1800x1800&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeH2JhzDqfbBz1Pg2MCmuhph9ZwbGdgp2iz1nBsZ2CnaLCA_5SiC0MxsND9U0WJDHJM03QBLPrveiLEgguW7HB9b&_nc_ohc=RnFyFnBDWtcQ7kNvwGNWp9Z&_nc_oc=AdrPgs2IcCuwllN_a4oayRjwmpe0zxwuoMzfyFAlZzGw0u59t8tiX_IJPHQ26V8ewOc&_nc_zt=23&_nc_ht=scontent.fmnl17-6.fna&_nc_gid=UPe7g3WAu1N8OHBPDo-zJg&_nc_ss=7b2a8&oh=00_AQG0PBo4Qkif3AUmnel8SI2XK5v3FW7BLoy5srGbRu-pbA&oe=6A7F8427',
    accent: ['#ff9f1c', '#7a2f0f'],
    link: 'https://github.com/goodlegend08-cloud/burger-shop-pos',
    demo: 'https://burger-shop-pos.vercel.app/',
    docs: 'https://docs.google.com/document/d/1_gn83NIJQ10nP-wFcCZcpp2tHB0pIpo0-CFdFry4LZk/edit?tab=t.0',
  },
  {
    title: 'Baga Burger POS System (v1)',
    description:
      'The first iteration of the Baga Burger Point of Sale — the same ordering and inventory engine with an earlier, simpler UI/UX that evolved into v2.',
    tech: ['PHP', 'Bootstrap', 'JavaScript', 'HTML', 'CSS'],
    image: '',
    accent: ['#ff6b35', '#7a2f0f'],
    link: '',
    demo: '',
    docs: 'https://docs.google.com/document/d/1_gn83NIJQ10nP-wFcCZcpp2tHB0pIpo0-CFdFry4LZk/edit?tab=t.0',
  },
  {
    title: 'Sir G Platform',
    description:
      'A classroom management platform for a sole teacher — like Google Classroom but with AI-powered automated student scoring and grading.',
    tech: ['PHP', 'MySQL', 'Bootstrap', 'Gemini API'],
    image: '',
    accent: ['#00b4d8', '#023e8a'],
    link: '',
    demo: 'http://laspinascaa.page.gd/?i=1',
    docs: '',
  },
  {
    title: 'VetVeterinary System',
    description:
      'A veterinary patient management system for tracking pet information, owner details, and appointment scheduling — streamlining clinic workflows for pet healthcare.',
    tech: ['PHP', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    image: '',
    accent: ['#2ecc71', '#1a5c38'],
    link: '',
    demo: '',
    docs: '',
  },
]

export const experience = [
  {
    role: 'Intern / ICT Department Personnel',
    org: 'Las Piñas CAA National High School',
    logo: 'https://scontent.fmnl17-7.fna.fbcdn.net/v/t39.30808-6/371076087_736094558530943_6687985468605489731_n.jpg?stp=dst-jpg_tt6&cstp=mx900x899&ctp=s900x899&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeFSK5LgN2SsYJCWafRFsxj9BFiOhlY9J60EWI6GVj0nrarXMAKn6IRPxO9FeVbmpC7xVvnJR9TkDd-84_rHnC2n&_nc_ohc=sG0nMltFqUIQ7kNvwHebnTy&_nc_oc=AdphFwNmE0SzR_Hwj60ly7SPhRCEzM1PVIo_d6JhT3FsQ-anpnDK3DHtmCt5XtU7oUQ&_nc_zt=23&_nc_ht=scontent.fmnl17-7.fna&_nc_gid=qS4Yp4plnaYiqq71L3MGPQ&_nc_ss=7b2a8&oh=00_AQHpBjqazUjciFrU2z3MIDjtr01GiMPGCWY-1BKXqwUjzA&oe=6A80ED97',
    period: 'Jan – Mar 2026',
    type: 'Internship',
    isRecent: true,
    accent: ['#6c5ce7', '#00d2ff'],
    images: [`${import.meta.env.BASE_URL}ojt-photo.png`, `${import.meta.env.BASE_URL}ojt-photo2.png`],
    tags: [
      'Hardware Troubleshooting',
      'OS Deployment',
      'Network Support',
      'Help Desk',
    ],
    bullets: [
      'Diagnosed, repaired, and optimized desktop computers, laptops, and peripheral printing systems to maintain campus productivity.',
      'Configured operating systems and deployment applications while assisting with school network infrastructure maintenance.',
      'Provided rapid-response technical support for faculty and high-priority campus operations.',
    ],
  },
]

export const education = [
  {
    degree: 'BS in Information Systems (Cum Laude)',
    school: 'Dr. Filemon C. Aguilar Memorial College of Las Piñas',
    period: '2022 – 2026',
    image: `${import.meta.env.BASE_URL}cum-laude.jpg`,
    logo: 'https://scontent.fmnl17-5.fna.fbcdn.net/v/t39.30808-6/306156304_517950850137551_6492780064446482666_n.jpg?stp=dst-jpg_tt6&cstp=mx720x720&ctp=s720x720&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEML3w7tzij9trYbzOELpR0Nef-x2gWwp015_7HaBbCnW702bCMO67ReuB1Y-gjAWOgjT6NMVZl3nX4HUnCd8fw&_nc_ohc=xJWfWRq9fvMQ7kNvwFL6wfB&_nc_oc=Adq9kdqhwGKOoD6X6phyhirlwWKhxYIX8UYuYLGZlF4rq7i-zhFg76Bg8gZ0jXurZrI&_nc_zt=23&_nc_ht=scontent.fmnl17-5.fna&_nc_gid=_hfGGVLWgj5koAqjLhI7jQ&_nc_ss=7b2a8&oh=00_AQGXQdQQS_RaI3ss602fy8PPdRuVN6IFFRXJELtDl9jZuw&oe=6A80BD6E',
  },
  {
    degree: 'General Academic Strand (With Honors)',
    school: 'Las Piñas City National Senior High School - CAA Campus',
    period: '2018 – 2020',
    image: `${import.meta.env.BASE_URL}lpcnshscaacampus-logo.jpg`,
    logo: 'https://scontent.fmnl17-8.fna.fbcdn.net/v/t39.30808-6/299332902_483095433827227_8022401664693160897_n.jpg?stp=dst-jpg_tt6&cstp=mx486x479&ctp=s486x479&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeFQBvLZZYohtotYSnA9iMH-Wbs_vu0eXqhZuz--7R5eqCYKoWN3fO4msaq8updYe6e2o56yCqB-XX9habOdhPJm&_nc_ohc=r-iuzYSWgPYQ7kNvwFAiHCe&_nc_oc=AdoEJGF7OT525eo29ne49MD-U_Gkj7lxd6PWDzgSJPujqXIX2Vi7tepmvpZXHskLP7k&_nc_zt=23&_nc_ht=scontent.fmnl17-8.fna&_nc_gid=TAEUobMmt64nrOHsHlH7BA&_nc_ss=7b2a8&oh=00_AQHFoB86ygY3LpNeVo9XXn8505OISrLeKGvhpbQXa11kyw&oe=6A80D582',
  },
]

export const honors = [
  'Academic Achiever Awards – 2nd, 3rd, and 4th Year College',
  'PSA Survey Training Certification – National Census',
  'PSA Survey Training Certification – Labor Force Surveys',
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

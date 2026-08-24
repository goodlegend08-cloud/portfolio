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
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/john-matthew-garcia-05bbbb411' },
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
    title: 'DepEd DLP/WLP Generator',
    description:
      'A lesson-planning tool for teachers that auto-generates Daily Lesson Plans (DLP) and Weekly Learning Plans (WLP) as ready-to-print DOCX files built from official DepEd templates.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    image: `${import.meta.env.BASE_URL}deped-dlp-logo.jpg`,
    accent: ['#ef4444', '#7f1d1d'],
    link: 'https://github.com/goodlegend08-cloud/DepEd-DLP-WLP-Generator',
    demo: 'https://dep-ed-dlp-wlp-generator.vercel.app/dashboard',
    docs: '',
  },
  {
    title: 'Jammas Inc. Online Job Portal',
    description:
      'A centralized web-based recruitment platform that streamlines hiring pipelines with automated job-matching and real-time admin tracking.',
    tech: ['PHP', 'MySQL', 'Bootstrap', 'Gemini API'],
    image: `${import.meta.env.BASE_URL}jammas-logo.jpg`,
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
    image: `${import.meta.env.BASE_URL}bagaburger-logo.jpg`,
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
    image: `${import.meta.env.BASE_URL}bagaburger-logo.jpg`,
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
    image: `${import.meta.env.BASE_URL}serg-logo.png`,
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
    logo: `${import.meta.env.BASE_URL}lpcaanhs-logo.jpg`,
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
    logo: `${import.meta.env.BASE_URL}dfcamclp.jpg`,
  },
  {
    degree: 'General Academic Strand (With Honors)',
    school: 'Las Piñas City National Senior High School - CAA Campus',
    period: '2018 – 2020',
    image: `${import.meta.env.BASE_URL}lpcnshscaacampus-logo.jpg`,
    logo: `${import.meta.env.BASE_URL}lpcnshscaacampus-logo.jpg`,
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

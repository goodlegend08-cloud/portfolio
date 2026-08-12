export const chatIntents = [
  {
    id: 'greeting',
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy'],
    answer:
      "Hey, I'm John! Ask me anything about my skills, experience, projects, education, or how to reach me.",
  },
  {
    id: 'name',
    keywords: ['name', 'who are you', 'who is', 'yourself'],
    answer:
      "I'm John Matthew F. Garcia — a BS Information Systems student and developer from Las Piñas City.",
  },
  {
    id: 'summary',
    keywords: ['summary', 'about', 'profile', 'professional', 'overview', 'describe'],
    answer:
      "I'm a BS Information Systems student with hands-on experience building web applications, managing databases, and handling IT hardware and troubleshooting. I enjoy turning manual business processes into efficient digital solutions — from web platforms and POS systems to clear technical documentation and reliable system testing.",
  },
  {
    id: 'skills',
    keywords: ['skill', 'tech', 'stack', 'technology', 'technologies', 'language', 'framework', 'tool', 'programming'],
    answer:
      "My technical skills include:\n\n• Web & Backend: PHP, JavaScript, Python, HTML5, CSS3, Bootstrap\n• Database Management: MySQL, SQL Server\n• IT Support & Infrastructure: Hardware/Software Troubleshooting, OS Configuration, Network Maintenance\n• Core Competencies: Systems Analysis & Design (SAD), Technical Documentation, System Testing\n\nPlus React, Node.js, Vite, Three.js, and Supabase that I use in my projects.",
  },
  {
    id: 'projects',
    keywords: ['project', 'portfolio', 'work sample', 'built', 'made', 'create', 'product'],
    answer:
      "Here's what I've built:\n\n1. Jammas Inc. Online Job Portal — a PHP/MySQL/Bootstrap recruitment platform with Gemini-powered job matching.\n2. Baga Burger POS System — a custom Point of Sale with automated receipts, real-time transactions, and dynamic inventory (React/Vite/Supabase v2, PHP v1).\n3. Sir G Platform — a classroom management platform with AI-powered automated scoring and grading.\n4. VetVeterinary System — a veterinary patient management system for pet info, owner details, and scheduling (PHP/HTML/CSS/JS/Bootstrap).\n\nAsk me about any one of them for details.",
  },
  {
    id: 'jobportal',
    keywords: ['jammas', 'job portal', 'recruitment', 'hiring', 'job matching', 'screening', 'cv'],
    answer:
      "Jammas Inc. Online Job Portal is a web-based recruitment platform I built as Back End Developer and Document Lead. I used PHP, MySQL, and Bootstrap, and integrated the Gemini Generative API with real-time MySQL admin tracking to automate job matching and get rid of manual CV screening. I also wrote the full technical and system documentation.",
  },
  {
    id: 'pos',
    keywords: ['pos', 'point of sale', 'baga', 'burger', 'receipt', 'inventory', 'stock'],
    answer:
      "Baga Burger POS System is a custom Point of Sale I designed and deployed. It features automated receipt generation, real-time transaction processing, and a dynamic inventory module that automatically deducts stock per sale. I also led the systems analysis phase that turned restaurant bottlenecks into precise software specs. v2 is built with React, Vite, and Supabase.",
  },
  {
    id: 'sirg',
    keywords: ['sir g', 'classroom', 'google classroom', 'grading', 'score', 'student management', 'teacher'],
    answer:
      "Sir G Platform is a classroom management platform I built for a sole teacher — like Google Classroom but with AI-powered automated student scoring and grading. It's built with PHP, MySQL, Bootstrap, and the Gemini API.",
  },
  {
    id: 'veterinary',
    keywords: ['vet', 'veterinary', 'pet', 'animal', 'clinic', 'scheduling', 'pet management', 'pet information'],
    answer:
      "VetVeterinary System is a veterinary patient management system I built with PHP, HTML, CSS, JavaScript, and Bootstrap. It handles pet information, owner details, and appointment scheduling — basically a patient management system tailored for pet healthcare clinics.",
  },
  {
    id: 'experience',
    keywords: ['experience', 'work', 'job', 'career', 'internship', 'intern', 'professional'],
    answer:
      "My work experience includes:\n\n• Intern / ICT Department Personnel at Las Piñas CAA National High School (Jan–Mar 2026) — I diagnosed, repaired, and optimized computers and printers, configured operating systems, helped maintain the school network, and provided rapid-response tech support.\n• Statistical Researcher (Seasonal) at the Philippine Statistics Authority (2022–2025) — I conducted household interviews for the Labor Force and Census surveys, with data validation and secure transmission.",
  },
  {
    id: 'ict',
    keywords: ['ict', 'hardware', 'repair', 'troubleshoot', 'it support', 'computer', 'network', 'technical support', 'os', 'deployment'],
    answer:
      "As Intern / ICT Department Personnel at Las Piñas CAA National High School, I diagnosed, repaired, and optimized desktops, laptops, and printers; configured operating systems and deployment apps; helped maintain the school's network infrastructure; and gave rapid-response tech support to faculty and high-priority campus operations.",
  },
  {
    id: 'psa',
    keywords: ['psa', 'statistical', 'statistics', 'researcher', 'census', 'survey', 'labor force', 'data'],
    answer:
      "At the Philippine Statistics Authority (2022–2025), I worked as a Statistical Researcher conducting household interviews for the national Labor Force and Census surveys. I validated, processed, and securely transmitted high-volume field data under strict quality and compliance protocols.",
  },
  {
    id: 'education',
    keywords: ['education', 'school', 'degree', 'college', 'university', 'study', 'studied', 'academic', 'course', 'senior high'],
    answer:
      "I'm finishing my BS in Information Systems (Cum Laude) at Dr. Filemon C. Aguilar Memorial College of Las Piñas (2022–2026). Before that, I completed the General Academic Strand (With Honors) at Las Piñas City National Senior High School (2018–2020).",
  },
  {
    id: 'honors',
    keywords: ['honor', 'award', 'certification', 'certificate', 'achievement', 'awards', 'achiever', 'psa survey training'],
    answer:
      "My honors and certifications include:\n\n• Academic Achiever Awards — 2nd and 3rd Year\n• PSA Survey Training Certification — National Census\n• PSA Survey Training Certifications — Labor Force Surveys",
  },
  {
    id: 'contact',
    keywords: ['contact', 'email', 'phone', 'number', 'reach', 'message', 'social', 'linkedin', 'github', 'call'],
    answer:
      "You can reach me at:\n\n• Email: johnmatthewgarcia0108@gmail.com\n• Telegram: t.me/ITmatt08\n• Location: Las Piñas City, Metro Manila",
  },
  {
    id: 'location',
    keywords: ['location', 'address', 'where', 'city', 'las pinas', 'manila', 'based'],
    answer:
      "I'm based in Las Piñas City, Metro Manila, Philippines.",
  },
  {
    id: 'references',
    keywords: ['reference', 'referral', 'character', 'recommend'],
    answer:
      "My character references are:\n\n• Marlon Joseph D. Manzano — Master Teacher 1, Las Piñas CAA National High School, 09196915114\n• John Kenneth A. Melendez — Former Team Supervisor, Philippine Statistics Authority, 09911981307\n• Justine A. Desingaño — Former Statistical Researcher, Philippine Statistics Authority, 09081754263",
  },
  {
    id: 'hire',
    keywords: ['hire', 'hiring', 'available', 'freelance', 'opportunity', 'recruit', 'open to', 'work with'],
    answer:
      "Yes, I'm open to freelance work and new opportunities — especially web development, database work, and IT support. You can email me at johnmatthewgarcia0108@gmail.com to start a conversation.",
  },
  {
    id: 'thanks',
    keywords: ['thank', 'thanks', 'ty', 'appreciate'],
    answer: "You're welcome! Feel free to ask me anything else about my resume.",
  },
  {
    id: 'help',
    keywords: ['help', 'what can you', 'questions', 'ask', 'menu', 'options'],
    answer:
      "You can ask me things like:\n\n• What are your skills?\n• Tell me about your projects\n• What work experience do you have?\n• Where did you study?\n• How can I contact you?",
  },
]

export const chatSuggestions = [
  'What are your skills?',
  'Tell me about your projects',
  'What work experience do you have?',
  'Where did you study?',
  'How can I contact you?',
]

export const chatCommands = [
  { keyword: 'skills', label: 'What are your skills?', prompt: 'What are your skills?' },
  { keyword: 'projects', label: 'Tell me about your projects', prompt: 'Tell me about your projects' },
  { keyword: 'experience', label: 'What work experience do you have?', prompt: 'What work experience do you have?' },
  { keyword: 'education', label: 'Where did you study?', prompt: 'Where did you study?' },
  { keyword: 'contact', label: 'How can I contact you?', prompt: 'How can I contact you?' },
  { keyword: 'honors', label: 'What are your honors and certifications?', prompt: 'What are your honors and certifications?' },
  { keyword: 'references', label: 'Who are your references?', prompt: 'Who are your references?' },
  { keyword: 'location', label: 'Where are you based?', prompt: 'Where are you based?' },
  { keyword: 'hire', label: 'Are you open to work?', prompt: 'Are you open to freelance work?' },
  { keyword: 'help', label: 'What can you ask me?', prompt: 'help' },
]

export const chatFallback =
  "Sorry, I only talk about my resume. Try asking about my skills, projects, experience, education, honors, or contact details."

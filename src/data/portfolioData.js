export const PROFILE = {
  name: 'Suraj Kumar',
  initials: 'SK',
  location: 'Patna, Bihar, India',
  email: 'suraj99059kr@gmail.com',
  phone: '+91 8969532474',
  phoneHref: 'tel:+918969532474',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=suraj99059kr@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/suraj-kumar-410208412',
  githubUrl: 'https://github.com/surajkr8873',
  portfolioRepoUrl: 'https://github.com/surajkr8873/My-portfolio',
  resumeUrl: './assets/Suraj-Kumar-Resume.pdf',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'journey', label: 'Journey' },
];

export const HERO_STATS = [
  { label: 'Education', value: 'BCA (IGNOU)', icon: 'education' },
  { label: 'Goal', value: 'Software Engineer', icon: 'code' },
  { label: 'Focus', value: 'Cyber Security', icon: 'shield' },
  { label: 'Goal', value: 'Ethical Hacker', icon: 'target' },
];

export const ABOUT_PILLARS = [
  {
    num: '01',
    title: 'Full-Stack Craft',
    description:
      'Designing responsive interfaces and structured application logic from concept to deployment.',
  },
  {
    num: '02',
    title: 'Ethical Hacking',
    description:
      'Exploring networking, vulnerability fundamentals, and defensive thinking to protect modern apps.',
  },
  {
    num: '03',
    title: 'Problem Solving',
    description:
      'Sharpening algorithmic thinking through Python, C++, hands-on experiments, and daily practice.',
  },
];

export const ABOUT_QUICK_FACTS = [
  { label: 'Location', value: 'Patna, Bihar' },
  { label: 'Workflow', value: 'Linux & Git' },
  { label: 'Focus', value: 'Code & Security' },
  { label: 'Availability', value: 'Collaborations' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'software-skills',
    title: 'Software Development',
    countLabel: '19 Skills',
    items: [
      'Python',
      'C++',
      'JavaScript',
      'HTML5 & CSS3',
      'Frontend Development',
      'Backend Development',
      'Full Stack Development',
      'Object-Oriented Programming (OOP)',
      'Data Structures & Algorithms (DSA)',
      'REST API Development',
      'Database Management',
      'MySQL, PostgreSQL & MongoDB',
      'Git & GitHub',
      'Software Testing & Debugging',
      'UI/UX Design',
      'Docker & Containerization',
      'Software Development Life Cycle (SDLC)',
      'Cloud Computing & Deployment',
      'AI Integration',
    ],
  },
  {
    id: 'cyber-skills',
    title: 'Cybersecurity / Ethical Hacking',
    countLabel: '15 Skills',
    items: [
      'Computer Networking',
      'Linux & Windows Security',
      'Network Security',
      'Web Application Security',
      'Ethical Hacking Fundamentals',
      'Vulnerability Assessment',
      'Cryptography Fundamentals',
      'Digital Forensics',
      'Security Monitoring & SIEM',
      'Incident Response',
      'Cloud Security',
      'Python for Cybersecurity',
      'Cybersecurity Risk Management',
      'Wireshark',
      'Security Fundamentals',
    ],
  },
  {
    id: 'microsoft-skills',
    title: 'Microsoft Office & Productivity',
    countLabel: '06 Skills',
    items: [
      'Microsoft Word — Professional Formatting',
      'Microsoft Excel — Formulas, Sorting & Charts',
      'Microsoft PowerPoint — Presentations & Decks',
      'Microsoft Office Suite & Documentation',
      'File Management & Organization',
      'System Setup & Troubleshooting',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'project-portfolio',
    liveUrl: 'https://anothersuraj.in',
    title: 'Personal Portfolio',
    image: './assets/portfolio.png',
    imageAlt: 'Personal Portfolio project preview',
    width: 1918,
    height: 922,
    summary:
      'A monochrome dotted-grid developer portfolio showcasing technical skills, projects, and academic journey.',
    bullets: [
      'Built a sleek dark dotted-grid showcase for technical skills, projects, and achievements.',
      'Developed responsive web pages using React, modern CSS, and interactive Canvas 3D.',
      'Integrated a 360° draggable dotted particle globe and liquid glass scroll-spy navigation.',
    ],
    tags: ['React', 'CSS3', 'JavaScript', 'Canvas 3D'],
    linkLabel: 'Source Code',
    linkUrl: 'https://github.com/surajkr8873/My-portfolio',
  },
  {
    id: 'project-currency',
    liveUrl: '',
    title: 'Currency Exchange Web',
    image: './assets/Currency%20Exchange.png',
    imageAlt: 'Currency Exchange Web project preview',
    width: 1671,
    height: 941,
    summary:
      'A currency converter for comparing an amount in two currencies. The conversion view brings the original amount, exchange rate and converted total together.',
  },
  {
    id: 'project-agent',
    liveUrl: '',
    title: 'AI Assistant',
    image: './assets/ai_assistant.png',
    imageAlt: 'AI Assistant project preview',
    width: 1671,
    height: 941,
    summary:
      'A conversational assistant project exploring how a written request can be broken into smaller steps. Its focus is the flow from a user’s instructions to a useful response.',
  },
  {
    id: 'project-store',
    liveUrl: '',
    title: 'E-commerce Web',
    image: './assets/e-commerce.png',
    imageAlt: 'E-commerce Web project preview',
    width: 1670,
    height: 941,
    summary:
      'An online storefront project focused on the shopping journey. The design follows a shopper from browsing a catalogue to reviewing a product and choosing what to add to a cart.',
  },
  {
    id: 'project-edupath',
    liveUrl: 'https://education-platform-tawny.vercel.app',
    title: 'EduPath',
    image: './assets/edupath.png',
    imageAlt: 'EduPath project preview',
    width: 1672,
    height: 941,
    summary:
      'An educational web platform designed to give students a structured, clutter-free learning experience.',
    bullets: [
      'Developing a structured learning roadmap and resource flow tailored for students.',
      'Designing a clean, accessible, and user-friendly interface with HTML and CSS.',
      'Building responsive multi-device layouts and planning interactive JavaScript features.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    linkLabel: 'GitHub',
    linkUrl: 'https://github.com/surajkr8873',
  },
];

export const SECONDARY_EDUCATION = [
  {
    step: '02 · CLASS XII',
    year: '2026',
    degree: 'Senior Secondary Education',
    school: '+2 High School Daniawan, Bihar',
    note: 'Completed higher secondary studies while diving into programming logic, web layouts, and core computing concepts outside the classroom.',
    score: '67%',
    scorePercent: 67,
    tags: ['Analytical Thinking', 'Self-Taught Coding'],
  },
  {
    step: '03 · CLASS X',
    year: '2024',
    degree: 'Secondary School Education',
    school: '+2 High School Daniawan, Bihar',
    note: 'Built strong academic discipline and logical problem-solving fundamentals—sparking the curiosity that led me toward software engineering.',
    score: '76.4%',
    scorePercent: 76.4,
    tags: ['Strong Foundation', 'Mathematics & Science'],
  },
];

export const JOURNEY_ITEMS = [
  {
    num: '01',
    date: '2024 · THE SPARK',
    tag: 'Milestone',
    title: 'Class X & Curiosity for Computing',
    description:
      'Completed Secondary School from +2 High School Daniawan with 76.4%. Discovered how software powers everyday life and started exploring computers beyond regular coursework.',
    chips: ['76.4% Score', 'Computer Curiosity', 'Problem Solving'],
    variant: 'default',
  },
  {
    num: '02',
    date: '2025 · FIRST CODE',
    tag: 'Foundation',
    title: 'Learning Python, C++ & Web Basics',
    description:
      'Wrote my first programs in Python and C++, learned how HTML, CSS, and JavaScript bring websites to life, and switched to Git, GitHub, and Linux to build real developer habits.',
    chips: ['Python & C++', 'HTML / CSS / JS', 'Git & Linux'],
    variant: 'default',
  },
  {
    num: '03',
    date: '2026 · LEVEL UP',
    tag: 'Academics',
    title: 'Class XII & Enrolling in BCA at IGNOU',
    description:
      'Finished Senior Secondary (67%) and officially began my Bachelor of Computer Application (BCA) at IGNOU—anchoring self-taught skills with formal computer science fundamentals.',
    chips: ['Class XII · 67%', 'BCA @ IGNOU', 'CS Fundamentals'],
    variant: 'default',
  },
  {
    num: '04',
    date: 'PRESENT · BUILDING',
    tag: 'Active Now',
    title: 'Shipping Projects & Exploring Security',
    description:
      'Actively building interactive web applications—from this dotted-grid portfolio and e-commerce concepts to AI and utility tools—while diving into networking, Linux security, and ethical hacking.',
    chips: ['5+ Web Projects', 'Interactive UI', 'Cybersecurity Labs'],
    variant: 'live',
  },
  {
    num: '05',
    date: 'HORIZON · NEXT GOAL',
    tag: 'Vision',
    title: 'Full-Stack Software Engineer & Ethical Hacker',
    description:
      'Aiming to engineer production-grade full-stack applications, contribute to open-source communities, and combine software engineering with practical ethical hacking to build safer digital products.',
    chips: ['Full-Stack Mastery', 'Cloud & APIs', 'Ethical Hacking'],
    variant: 'goal',
  },
];

export const CONTACT_OPEN_TAGS = [
  'Full-Stack Web Projects',
  'Internships',
  'Cybersecurity Learning',
  'Open-Source Collabs',
  'Freelance UI',
];

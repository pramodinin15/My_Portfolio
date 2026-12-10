export const PROFILE = {
  name: 'Pramodini A N',
  role: 'Computer Science Engineering Student | Python Developer | AI & Machine Learning Enthusiast',
  intro:
    'Passionate about building practical software solutions and exploring Artificial Intelligence. I enjoy developing applications, solving problems, and transforming ideas into useful digital experiences.',
  github: 'https://github.com/pramodinin15',
  linkedin: 'https://www.linkedin.com/in/pramodini-a-n',
  email: 'mailto:pramodinii1506@gmail.com',
  emailDisplay: 'pramodinii1506@gmail.com',
  resumeUrl: '/resume.pdf',
  photo: '/profile.jpg',
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const ABOUT_TEXT = [
  'I am a Computer Science and Engineering student at Maharaja Institute of Technology, Mysore, with a strong interest in software development, Python programming, Artificial Intelligence, Machine Learning, and Data Analytics.',
  'I enjoy developing practical applications, learning new technologies, and solving real-world problems through academic projects, hackathons, and internship experience.',
]

export const HIGHLIGHTS = [
  { icon: 'Code2', title: 'Python Developer' },
  { icon: 'Layers', title: 'Software Development' },
  { icon: 'Brain', title: 'AI/ML Enthusiast' },
  { icon: 'Puzzle', title: 'Problem Solver' },
  { icon: 'BookOpen', title: 'Continuous Learner' },
]

export const EDUCATION = [
  {
    title: 'Bachelor of Engineering (BE) – Computer Science and Engineering',
    place: 'Maharaja Institute of Technology, Mysore',
    period: 'September 2023 – 2027',
    score: 'CGPA: 9.2',
    icon: 'GraduationCap',
  },
  {
    title: 'Pre-University Education',
    place: 'Sahyadri PU College, Mysore',
    period: '2021 – 2023',
    score: '91%',
    icon: 'School',
  },
  {
    title: 'SSLC',
    place: 'Sadhvidya High School',
    period: '',
    score: '97%',
    icon: 'Award',
  },
]

export const SKILL_GROUPS = [
  {
    category: 'Programming',
    icon: 'Terminal',
    skills: ['Python', 'C'],
  },
  {
    category: 'Web Development',
    icon: 'Globe',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'Database',
    icon: 'Database',
    skills: ['MySQL', 'SQLite'],
  },
  {
    category: 'Libraries & Frameworks',
    icon: 'Boxes',
    skills: ['Pandas', 'Matplotlib', 'Seaborn', 'FastAPI', 'React'],
  },
  {
    category: 'Core Concepts',
    icon: 'Brain',
    skills: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Machine Learning',
      'Data Analytics',
      'Generative AI',
    ],
  },
  {
    category: 'Tools',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'],
  },
]

export const EXPERIENCE = {
  role: 'Python Developer Intern',
  company: 'BEML, Mysore',
  department: 'Department: Computer Science',
  period: 'July 2026 – October 2026',
  description:
    'Worked on developing a Windows-based Employee Management System to streamline employee information and administrative operations.',
  contributions: [
    'Employee CRUD operations',
    'Bulk Excel and CSV import',
    'SQLite database integration',
    'Backup and restore',
    'Reporting and export',
    'Windows desktop application development',
  ],
}

export const PROJECTS = [
  {
    title: 'College Enquiry Chatbot',
    description:
      'An AI-powered college enquiry chatbot designed to answer student questions about college information, admissions, courses, facilities, and other common enquiries.',
    features: [
      'Automated college enquiry responses',
      'Interactive chatbot interface',
      'Natural language-based interaction',
      'College information assistance',
    ],
    tech: ['Python', 'FastAPI', 'HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/pramodinin15/MITM-CollegeEnquiryChatBot',
    demo: null,
    accent: 'from-violet-600 to-blue-600',
  },
  {
    title: 'Employee Management System',
    description:
      'Developed during my Python Developer Internship at BEML. A desktop-based employee database management application with employee records management, CRUD operations, Excel/CSV import, reporting, backup and restore, and department and designation management.',
    features: [
      'Employee CRUD operations',
      'Bulk Excel and CSV import',
      'Attendance and leave management',
      'SQLite database integration',
      'Backup and restore',
      'Report generation',
    ],
    tech: ['Python', 'SQLite', 'Tkinter', 'Excel', 'CSV'],
    repo: 'https://github.com/pramodinin15/edm',
    demo: null,
    accent: 'from-blue-600 to-cyan-500',
  },
  {
    title: 'StudySphere AI',
    description:
      'An AI-powered study platform featuring personalized study plans, AI-based recommendations, progress tracking, quizzes, and a responsive user interface.',
    features: [
      'Personalized study plans',
      'AI-powered recommendations',
      'Student progress tracking',
      'Interactive quizzes',
      'Analytics dashboard',
      'Responsive user interface',
    ],
    tech: ['React', 'Vite', 'JavaScript', 'AI Integration'],
    repo: 'https://github.com/pramodinin15/StudySphere-AI',
    demo: null,
    accent: 'from-fuchsia-600 to-violet-600',
  },
  {
    title: 'Text-to-Audio Generation',
    description:
      'A web application that converts text into audio using text-to-speech functionality.',
    features: [
      'Text input',
      'Audio generation',
      'Audio playback',
      'User-friendly interface',
    ],
    tech: ['React', 'JavaScript', 'Node.js', 'Express'],
    repo: 'https://github.com/pramodinin15/Text_Audio_Generation',
    demo: null,
    accent: 'from-purple-600 to-blue-500',
  },
]

export const CERTIFICATIONS = [
  {
    issuer: 'IBM',
    title: 'Developing Frontend Applications with React',
    verify: null,
  },
  {
    issuer: 'AWS',
    title: 'Cloud Practitioner Essentials',
    verify: null,
  },
  {
    issuer: 'University of Colorado',
    title: 'Packet Switching Networks and Algorithms',
    verify: null,
  },
  {
    issuer: 'Illinois Institute of Technology',
    title: 'Cybersecurity Technologies',
    verify: null,
  },
  {
    issuer: 'LearnQuest',
    title: 'Advanced Java',
    verify: null,
  },
]

export const ACTIVITIES = [
  {
    title: 'Innovotsava 2026',
    detail: 'Maharaja Institute of Technology, Mysore',
  },
  {
    title: 'Game Mania – Draven: Rise of the Dark Lord',
    detail: 'Game development event participation',
  },
  {
    title: 'Hackathons',
    detail: 'Participated in college hackathons and coding challenges',
  },
  {
    title: 'AI/ML Activities',
    detail: 'Hands-on machine learning experiments and model building',
  },
  {
    title: 'Technical Presentations',
    detail: 'Presented technical topics at seminars and study groups',
  },
  {
    title: 'Team Projects',
    detail: 'Collaborative academic and event-based projects',
  },
]

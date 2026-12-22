import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  HighlightStat,
  NavItem,
  PersonalInfo,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const personalInfo: PersonalInfo = {
  name: 'Siddhesh Katale',
  logoText: 'SK',
  greeting: 'ORIGINAL ENGINEERING PORTFOLIO',
  rolesLine: 'Backend Developer | Full Stack Developer | AI Enthusiast',
  roles: [
    'Backend Developer',
    'Full Stack Developer',
    'AI Enthusiast',
    'Software Engineer',
  ],
  heroHeadline: 'Engineering Intelligent Experiences. Building Scalable Futures.',
  heroSubtext:
    "I'm an Information Technology undergraduate passionate about backend engineering, AI-powered applications, and building scalable software solutions.",
  tagline:
    'Backend architectures, agentic AI workflows, and resilient software systems crafted with precision.',
  location: 'Pune, India',
  resumeUrl: '/resume/Siddhesh-Katale-Resume.pdf',
  resumeDownloadFilename: 'Siddhesh_Katale_Resume.pdf',
  socials: {
    github: 'https://github.com/siddhesh1215',
    leetcode: 'https://leetcode.com/u/SiddheshKatale/',
    linkedin: 'https://www.linkedin.com/in/siddheshkatale',
    email: 'siddheshkatale1215@gmail.com',
  },
};

export const aboutContent = {
  heading: 'More Than Just Code',
  paragraphs: [
    "I'm Siddhesh Katale, a Bachelor of Technology student in Information Technology at Vishwakarma Institute of Technology, Pune, maintaining a 9.16 CGPA.",
    'My core focus spans Backend Engineering, AI and Agentic Systems, and Full Stack Development—designing clean RESTful architectures, intelligent multi-agent workflows, and dependable software built to scale.',
    'I believe great engineering combines disciplined Low-Level Design, continuous problem-solving, and thoughtful user experiences.',
  ],
  highlights: [
    {
      id: 'cgpa',
      value: '9.16',
      label: 'CGPA',
      detail: 'B.Tech IT • VIT Pune',
      icon: 'award',
    },
    {
      id: 'dsa',
      value: '1000+',
      label: 'DSA Questions',
      detail: 'Completed across platforms',
      icon: 'code',
    },
    {
      id: 'hackathons',
      value: '4+',
      label: 'Hackathons',
      detail: 'SpectraX Semi-finalist',
      icon: 'trophy',
    },
    {
      id: 'backend',
      value: 'Backend',
      label: 'Experience',
      detail: 'Flourisense Technologies LLP',
      icon: 'server',
    },
  ] satisfies HighlightStat[],
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    shortTitle: 'Programming',
    description:
      'Foundational languages for systems engineering, APIs, and web interfaces.',
    accent: 'red',
    skills: [
      { name: 'Java', iconKey: 'coffee' },
      { name: 'C++', iconKey: 'cpu' },
      { name: 'Python', iconKey: 'terminal' },
      { name: 'HTML', iconKey: 'code' },
      { name: 'CSS', iconKey: 'palette' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    shortTitle: 'Backend',
    description:
      'Frameworks and protocols for scalable, authenticated RESTful APIs.',
    accent: 'crimson',
    skills: [
      { name: 'Spring Boot', iconKey: 'leaf' },
      { name: 'Node.js', iconKey: 'server' },
      { name: 'Express.js', iconKey: 'route' },
      { name: 'REST APIs', iconKey: 'webhook' },
      { name: 'JWT', iconKey: 'shield' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    shortTitle: 'Frontend',
    description:
      'Modern component-driven interfaces focused on responsiveness and motion.',
    accent: 'red',
    skills: [{ name: 'React.js', iconKey: 'atom' }],
  },
  {
    id: 'database',
    title: 'Database',
    shortTitle: 'Database',
    description:
      'Relational, document, embedded, and vector storage technologies.',
    accent: 'crimson',
    skills: [
      { name: 'MongoDB', iconKey: 'database' },
      { name: 'MySQL', iconKey: 'table' },
      { name: 'SQLite', iconKey: 'hard-drive' },
      { name: 'Vector Databases', iconKey: 'network' },
    ],
  },
  {
    id: 'ai-llm',
    title: 'AI and LLM',
    shortTitle: 'AI & LLM',
    description:
      'Agentic orchestration, retrieval-augmented generation, and MCP tooling.',
    accent: 'red',
    skills: [
      { name: 'LangChain', iconKey: 'link' },
      { name: 'LangGraph', iconKey: 'git-fork' },
      { name: 'RAG', iconKey: 'book-open' },
      { name: 'AI Agents', iconKey: 'bot' },
      { name: 'Multi-Agent Systems', iconKey: 'users' },
      { name: 'Prompt Engineering', iconKey: 'sparkles' },
      { name: 'MCP', iconKey: 'plug' },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud and DevOps',
    shortTitle: 'Cloud & DevOps',
    description:
      'Cloud primitives, containerization, and collaborative version control.',
    accent: 'crimson',
    skills: [
      { name: 'AWS', iconKey: 'cloud' },
      { name: 'EC2', iconKey: 'server' },
      { name: 'S3', iconKey: 'hard-drive' },
      { name: 'EBS', iconKey: 'database' },
      { name: 'EFS', iconKey: 'layers' },
      { name: 'Lambda', iconKey: 'zap' },
      { name: 'Docker', iconKey: 'box' },
      { name: 'Git', iconKey: 'git-branch' },
      { name: 'GitHub', iconKey: 'github' },
    ],
  },
  {
    id: 'other',
    title: 'Other',
    shortTitle: 'Other',
    description:
      'Distributed messaging, caching, security, APIs, and CS fundamentals.',
    accent: 'red',
    skills: [
      { name: 'Apache Kafka', iconKey: 'activity' },
      { name: 'Redis', iconKey: 'zap' },
      { name: 'Gemini API', iconKey: 'sparkles' },
      { name: 'JPA', iconKey: 'layers' },
      { name: 'Spring Security', iconKey: 'lock' },
      { name: 'DSA', iconKey: 'binary' },
      { name: 'OOP', iconKey: 'blocks' },
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'flourisense',
    company: 'Flourisense Technologies LLP',
    role: 'Backend Developer Intern',
    period: 'April 2026 – June 2026',
    type: 'Internship',
    responsibilities: [
      'Built RESTful APIs using Node.js and Express.js.',
      'Used Sequelize ORM and SQLite.',
      'Implemented JWT authentication.',
      'Used bcrypt and Joi validation.',
      'Documented APIs using Swagger.',
      'Containerized the application using Docker.',
    ],
    technologies: [
      'Node.js',
      'Express.js',
      'Sequelize ORM',
      'SQLite',
      'JWT',
      'bcrypt',
      'Joi',
      'Swagger',
      'Docker',
    ],
    githubUrl: 'https://github.com/siddhesh1215/flourisense-cafe-backend',
    githubLabel: 'View GitHub Repository',
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'assurefi',
    title: 'AssureFi',
    subtitle: 'AI-Powered DeFi Risk Platform',
    shortDescription:
      'AI-powered DeFi risk platform for smart contract vulnerability scanning, liquidity monitoring, decentralized trust scoring, and scam detection.',
    category: 'AI Agents • DeFi • Full Stack',
    releaseTag: 'FEATURED 01',
    theme: 'assurefi',
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'LangChain',
      'LangGraph',
      'AI Agents',
      'RAG',
    ],
    description: [
      'Developed an AI-powered DeFi risk platform to scan smart contracts and identify vulnerabilities.',
      'Engineered real-time liquidity monitoring that processes data every 30 seconds for anomaly detection.',
      'Implemented decentralized trust scoring and crowdsourced scam detection covering more than 15 tokens.',
    ],
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'journalapp',
    title: 'JournalApp',
    subtitle: 'Scalable Spring Boot Backend Service',
    shortDescription:
      'A backend-focused journal application with REST APIs, authentication, authorization, caching, and messaging.',
    category: 'Backend Engineering • Distributed Systems',
    releaseTag: 'FEATURED 02',
    theme: 'journalapp',
    technologies: [
      'Java',
      'Spring Boot',
      'MongoDB',
      'Apache Kafka',
      'Redis',
      'Spring Security',
      'JPA',
    ],
    description: [
      'Built a Journal Application backend using Spring Boot and MongoDB with REST APIs for CRUD operations.',
      'Designed scalable REST endpoints using clean architecture.',
      'Integrated Apache Kafka and Redis for messaging and caching.',
      'Implemented authentication and authorization using Spring Security.',
      'Used JUnit for unit testing.',
    ],
    githubUrl: 'https://github.com/siddhesh1215/JournalApp',
    liveDemoUrl: null,
  },
];

export const educationList: EducationItem[] = [
  {
    id: 'vit-pune',
    institution: 'Vishwakarma Institute of Technology, Pune',
    degree: 'Bachelor of Technology – Information Technology',
    period: 'November 2024 – June 2028',
    scoreLabel: 'CGPA',
    scoreValue: '9.16',
    accent: 'red',
  },
  {
    id: 'ndp-college',
    institution: 'Nivruttisheth Daji Pawale Junior College, Pune',
    degree: 'Higher Secondary Certificate (XII)',
    scoreLabel: 'Percentage',
    scoreValue: '79.17%',
    accent: 'crimson',
  },
];

export const achievements: AchievementItem[] = [
  {
    id: 'spectrax',
    title: 'Semi-finalist in SpectraX Hackathon',
    description:
      'Reached the semi-final stage competing in the SpectraX Hackathon.',
    icon: 'trophy',
  },
  {
    id: 'dsa-1000',
    title: 'Completed 1000+ DSA Questions',
    description:
      'Consistent algorithmic problem solving across coding platforms.',
    icon: 'code',
  },
  {
    id: 'hackathons',
    title: 'Participated in 4+ Hackathons',
    description:
      'Collaborated under time constraints to build practical software solutions.',
    icon: 'rocket',
  },
];

export const certifications: CertificationItem[] = [
  {
    id: 'infosys-c',
    issuer: 'Infosys',
    title: 'C Programming Course',
    icon: 'cpu',
  },
  {
    id: 'oracle-ai',
    issuer: 'Oracle',
    title: 'Cloud Infrastructure 2025 Certified AI Foundation Associate',
    icon: 'cloud',
  },
  {
    id: 'mongodb-dev',
    issuer: 'MongoDB',
    title: 'MongoDB Associate Developer',
    icon: 'database',
  },
];

export const floatingHeroTech = [
  { label: 'Spring Boot', position: 'top-10 -left-2 lg:-left-6', delay: 0 },
  { label: 'LangGraph', position: 'top-20 -right-2 lg:-right-4', delay: 1.2 },
  { label: 'Kafka', position: 'bottom-24 -left-4 lg:-left-10', delay: 2.1 },
  { label: 'Docker', position: 'bottom-12 right-0 lg:-right-6', delay: 0.7 },
];

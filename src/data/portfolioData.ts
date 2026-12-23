export interface NavItem {
  id: string;
  label: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  accent: 'purple' | 'cyan' | 'lavender';
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  kind: 'role' | 'training';
  title: string;
  items?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  liveDemoUrl: string;
  githubUrl: string;
  accentColor: string;
  secondaryColor: string;
  visualTheme: 'perfume' | 'restaurant' | 'watch' | 'lamborghini';
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const BASE = import.meta.env.BASE_URL;

export const ASSETS = {
  galaxyBg: `${BASE}assets/images/01-purple-galaxy-background.png`,
  nebulaBg: `${BASE}assets/images/02-purple-nebula-background.png`,
  heroCharacter: `${BASE}assets/images/03-anime-girl-laptop-hero.png`,
  aboutCharacter: `${BASE}assets/images/04-anime-girl-reading-about.png`,
  glassObjects: `${BASE}assets/images/06-purple-cyan-glass-3d-objects.png`,
  orbitalRings: `${BASE}assets/images/07-purple-cyan-orbital-rings.png`,
  carouselBg: `${BASE}assets/images/08-3d-project-carousel-background.png`,
} as const;

export const HERO_CONTENT = {
  greetingPrefix: "HELLO, I'M",
  greetingName: 'LASYA MAJETI',
  greeting: "HELLO, I'M LASYA MAJETI",
  roles: 'Creative Developer | 3D Web Designer | Python Developer | AI/ML Enthusiast',
  heading: 'Turning Ideas Into Interactive Digital Experiences.',
  description:
    'I build creative digital experiences and intelligent applications by combining technology, design, and innovation.',
} as const;

export const ABOUT_CONTENT = {
  heading: 'ABOUT ME',
  paragraphs: [
    "Hello! I'm Lasya, a Computer Science Engineering student passionate about building creative digital experiences and intelligent applications.",
    'I enjoy transforming ideas into interactive websites, exploring 3D web technologies, and developing practical solutions using Python, AI and Machine Learning.',
    "I'm constantly learning, experimenting with new technologies, and improving my development skills.",
    'My goal is to create digital experiences that combine creativity, technology and real-world impact.',
  ],
  highlights: [
    'Computer Science Engineering Student',
    'Creative Developer',
    'Python Developer',
    'AI/ML Enthusiast',
    '3D Web Design Enthusiast',
  ],
} as const;

export const EDUCATION_DATA = {
  heading: 'MY EDUCATION',
  degree: 'B.Tech — Computer Science and Engineering',
  institution:
    'Potti Sriramulu Chalavadi Mallikarjuna Rao College of Engineering and Technology',
  cgpa: '9.03 / 10',
  expectedGraduation: '2027',
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'PROGRAMMING LANGUAGES',
    accent: 'purple',
    skills: ['Python', 'Java', 'C', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'FRONTEND',
    accent: 'cyan',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React.js',
      'Responsive Web Design',
      'Framer Motion',
    ],
  },
  {
    id: 'backend',
    title: 'BACKEND',
    accent: 'lavender',
    skills: ['Python', 'Django', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'DATABASES',
    accent: 'cyan',
    skills: ['MySQL', 'PostgreSQL', 'SQL'],
  },
  {
    id: 'aiml',
    title: 'AI AND MACHINE LEARNING',
    accent: 'purple',
    skills: [
      'Machine Learning',
      'Natural Language Processing',
      'Generative AI',
      'Retrieval-Augmented Generation (RAG)',
      'Explainable AI',
      'SHAP',
      'LIME',
    ],
  },
  {
    id: 'analytics',
    title: 'DATA ANALYTICS',
    accent: 'cyan',
    skills: ['Power BI', 'Data Analysis', 'Data Visualization'],
  },
  {
    id: '3dweb',
    title: '3D WEB DESIGN',
    accent: 'purple',
    skills: [
      'Three.js',
      'React Three Fiber',
      '3D Product Visualization',
      'Interactive 3D Animations',
      'Scroll-Based Animations',
      'Cinematic UI Design',
      'GSAP',
    ],
  },
  {
    id: 'tools',
    title: 'TOOLS',
    accent: 'lavender',
    skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'elevateiq',
    organization: 'ElevateIQ',
    kind: 'role',
    title: 'Python Developer',
  },
  {
    id: 'unified-mentor',
    organization: 'Unified Mentor',
    kind: 'role',
    title: 'Full Stack Web Developer',
  },
  {
    id: 'apssdc',
    organization: 'APSSDC',
    kind: 'training',
    title: 'Training',
    items: ['Data Analytics using Power BI', 'AWS'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'perfume-store',
    title: '3D Interactive Perfume Store',
    category: 'Interactive 3D Web Experience',
    liveDemoUrl: 'https://lasyamajeti0801.github.io/3D-interactive-perfume-store/',
    githubUrl: 'https://github.com/lasyamajeti0801/Lamborghini-Hurac-n',
    accentColor: '#9B5CFF',
    secondaryColor: '#22D3EE',
    visualTheme: 'perfume',
  },
  {
    id: 'restaurant-website',
    title: '3D Immersive Restaurant Website',
    category: 'Immersive 3D Web Experience',
    liveDemoUrl: 'https://lasyamajeti0801.github.io/3D-restrarent-website/',
    githubUrl: 'https://github.com/lasyamajeti0801/3D-restrarent-website',
    accentColor: '#C084FC',
    secondaryColor: '#22D3EE',
    visualTheme: 'restaurant',
  },
  {
    id: 'watch-website',
    title: '3D Interactive Watch Website',
    category: '3D Product Showcase',
    liveDemoUrl: 'https://lasyamajeti0801.github.io/3D-Watch-website-design/',
    githubUrl: 'https://github.com/lasyamajeti0801/3D-Watch-website-design',
    accentColor: '#22D3EE',
    secondaryColor: '#9B5CFF',
    visualTheme: 'watch',
  },
  {
    id: 'lamborghini-website',
    title: 'Lamborghini Interactive Website',
    category: 'Automotive 3D Experience',
    liveDemoUrl: 'https://lamborghini-hurac-n-car-website.onrender.com/',
    githubUrl: 'https://github.com/lasyamajeti0801/Lamborghini-Hurac-n',
    accentColor: '#9B5CFF',
    secondaryColor: '#E9D5FF',
    visualTheme: 'lamborghini',
  },
];

export const CONTACT_INFO = {
  heading: "LET'S CREATE SOMETHING AMAZING",
  supportingText:
    "Have an idea, opportunity, or project in mind? Let's connect and build something meaningful.",
  email: 'lasyamajeti0801@gmail.com',
  phoneDisplay: '+91 9346037449',
  phoneHref: 'tel:+919346037449',
  githubUrl: 'https://github.com/lasyamajeti0801',
  linkedinUrl: 'https://www.linkedin.com/in/lasya-majeti-1b6928370/',
} as const;

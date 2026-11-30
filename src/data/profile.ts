export interface SkillGroup {
  category: string
  items: string[]
}

export interface ExperienceItem {
  role: string
  organization: string
  period: string
  location: string
  highlights: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
  detail?: string
}

export interface AchievementItem {
  title: string
  context: string
  detail: string
}

export const PROFILE = {
  name: 'Pruthvi T S',
  shortName: 'Pruthvi',
  title: 'Software Developer | Python Backend & Full Stack Developer',
  graduationBadge: '2026 BE Computer Science Graduate',
  location: 'Bengaluru, India',
  email: 'stevepruthvi@gmail.com',
  githubUsername: 'Pruthvi1755',
  githubUrl: 'https://github.com/Pruthvi1755',
  portfolioRepoUrl: 'https://github.com/Pruthvi1755/pruthvi-portfolio',
  livePortfolioUrl: 'https://pruthvi-portfolio-kappa.vercel.app/',
  leetcodeUrl: 'https://leetcode.com/u/Pruthvi95/',
  leetcodeHandle: 'Pruthvi95',
  linkedinUrl: 'https://www.linkedin.com/in/pruthvi-t-s-1547392a2/',
  instagramUrl: 'https://www.instagram.com/pruthvibe_/?hl=en',
  whatsappUrl: 'https://wa.link/h42bko',
  summary:
    'Backend-focused 2026 BE Computer Science graduate building production FastAPI services, PostgreSQL-backed REST APIs, and responsive React applications. Experienced in JWT authentication, Alembic migrations, Pytest automation, Docker containerization, and end-to-end data analytics pipelines.',
  availability: 'Open to Software Developer (SDE-1), Python Backend & Full Stack roles',
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'JavaScript', 'SQL', 'TypeScript'],
  },
  {
    category: 'Backend',
    items: ['FastAPI', 'REST APIs', 'SQLAlchemy', 'Pydantic', 'Alembic', 'JWT Authentication', 'OpenAPI / Swagger'],
  },
  {
    category: 'Frontend',
    items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'Oracle SQL', 'MySQL', 'SQLite'],
  },
  {
    category: 'Developer Tools',
    items: ['Git', 'GitHub', 'Docker', 'Postman', 'Pytest'],
  },
  {
    category: 'Data Analytics',
    items: ['Pandas', 'NumPy', 'Power BI', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
  },
  {
    category: 'Computer Science',
    items: ['OOP', 'Data Structures & Algorithms', 'DBMS', 'SDLC'],
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Full Stack & Data Science Intern',
    organization: 'QSpiders Campus Connect',
    period: 'Jan 2026 – May 2026',
    location: 'Bengaluru, India',
    highlights: [
      'Built and shipped FastAPI REST API endpoints backed by PostgreSQL, implementing CRUD workflows and relational database logic.',
      'Integrated React frontend components with backend services to deliver end-to-end features across UI, API, and database layers.',
      'Tested endpoints with Postman and Pytest, debugged defects, and followed Git-based version control workflows.',
      'Analyzed structured datasets using Python, Pandas, NumPy, Matplotlib, and Scikit-learn for EDA and model evaluation.',
    ],
  },
  {
    role: 'Freelance Web Developer & Business Analyst',
    organization: 'Independent / Prestige Kitchen Appliances',
    period: 'Freelance',
    location: 'Bengaluru, India',
    highlights: [
      'Built and deployed responsive websites and web applications for clients, gathering requirements and shipping iterative fixes.',
      'Collected and analyzed store business data for Prestige Kitchen Appliances to identify performance gaps and deliver actionable recommendations.',
    ],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering in Computer Science Engineering',
    institution: 'East Point College of Engineering and Technology, Bengaluru',
    period: '2022 – 2026',
  },
  {
    degree: 'Pre-University Course (PUC — Science Stream)',
    institution: 'Vijaya Integrated PU College',
    period: '2020 – 2022',
  },
]

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Cardano Hackathon Asia 2025 — Shortlisted Participant',
    context: 'DonoTrack Project',
    detail: 'Selected participant with the DonoTrack project concept at Cardano Hackathon Asia 2025.',
  },
  {
    title: 'IEEE Student Member',
    context: 'Professional Membership',
    detail: 'Active student member engaging with engineering and technical communities.',
  },
  {
    title: 'Certifications',
    context: 'Udemy & HackerRank',
    detail: 'Full-Stack Web Development Bootcamp (Udemy, 61.5 hours) and HackerRank Python (Basic).',
  },
  {
    title: 'Leadership & Extracurriculars',
    context: 'Sahyadri Sanchara & Campus Teams',
    detail: 'Trek Lead at Sahyadri Sanchara coordinating expeditions, logistics, and safety; Project Lead and Football Team Captain.',
  },
]

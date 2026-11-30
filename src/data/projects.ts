import aiDataAnalyst1 from '@/assets/ai_data_analyst_1.png'
import aiDataAnalyst2 from '@/assets/ai_data_analyst_2.png'
import aiDataAnalyst3 from '@/assets/ai_data_analyst_3.png'
import projectPhishGuard from '@/assets/phish_guard.png'
import supplyChain1 from '@/assets/supply_chain_1.png'
import supplyChain2 from '@/assets/supply_chain_2.png'
import customerTrends1 from '@/assets/customer_trends_1.png'
import personal1 from '@/assets/personal_1.jpg'
import personal2 from '@/assets/personal_2.jpg'
import personal3 from '@/assets/personal_3.jpg'
import personal4 from '@/assets/personal_4.jpg'
import { SKILL_GROUPS } from './profile'

export interface Project {
  id: string
  repoName: string
  name: string
  shortLabel: string
  tagline: string
  description: string
  problemSolved: string
  features: string[]
  tech: string[]
  githubUrl: string
  liveUrl?: string
  image?: string
  screenshots?: { name: string; url: string }[]
  category: 'Backend & Full Stack' | 'AI & Security' | 'Data Analytics'
  featured: boolean
  desktopIcon?: boolean
}

export const aiAnalystScreenshots = {
  1: aiDataAnalyst1,
  2: aiDataAnalyst2,
  3: aiDataAnalyst3,
}

export const projects: Project[] = [
  {
    id: 'centio-ai',
    repoName: 'Centio.ai---Expense-Tracker',
    name: 'Centio.ai — Expense Tracker & Analytics Platform',
    shortLabel: 'Centio.ai\nExpense Tracker',
    tagline: 'Production FastAPI + PostgreSQL financial tracker with forecasting & automated test suite',
    description:
      'Full-stack personal finance platform built with FastAPI, SQLAlchemy, PostgreSQL, and React, featuring JWT access/refresh authentication, Alembic migrations, anomaly detection, and multi-format report exports.',
    problemSolved:
      'Helps individuals track expenses, enforce category budgets, detect unusual spending spikes, and forecast future cash flow instead of relying on manual spreadsheets.',
    features: [
      'FastAPI REST APIs with SQLAlchemy ORM, Alembic versioned migrations, and JWT access/refresh auth',
      'Z-score anomaly detection and hand-coded OLS linear regression expense forecasting',
      'Category budget tracking with CSV, Excel (OpenPyXL), and PDF (ReportLab) export generators',
      '48 passing Pytest tests across auth, transactions, budgets, and forecasting; Dockerized deployment',
    ],
    tech: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'SQLite', 'Alembic', 'Pydantic', 'Pytest', 'Docker', 'React'],
    githubUrl: 'https://github.com/Pruthvi1755/Centio.ai---Expense-Tracker',
    liveUrl: 'https://centio-ai-expense-tracker.vercel.app/',
    category: 'Backend & Full Stack',
    featured: true,
    desktopIcon: true,
  },
  {
    id: 'meal-loop',
    repoName: 'Meal_Loop',
    name: 'MealLoop — Surplus Food Marketplace',
    shortLabel: 'MealLoop\nMarketplace',
    tagline: 'Concurrency-safe FastAPI + PostgreSQL marketplace reducing urban food waste',
    description:
      'Full-stack surplus food discovery and reservation marketplace connecting diners with local bakeries, cafes, and hotel kitchens using role-based access control and atomic database locking.',
    problemSolved:
      'Solves end-of-day food waste for hospitality businesses while preventing race conditions and double-booking during concurrent meal reservations.',
    features: [
      'Three-role RBAC system (Diner, Restaurant Partner, Platform Admin) with JWT + bcrypt authentication',
      'Atomic row-level locking (with_for_update()) in PostgreSQL to guarantee inventory consistency',
      'Dynamic pickup code verification, reservation cancellation with auto-restock, and partner approval workflow',
      '16 automated Pytest tests with Docker Compose and Render/Vercel deployment configuration',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Pydantic', 'Alembic', 'React', 'Docker', 'Pytest'],
    githubUrl: 'https://github.com/Pruthvi1755/Meal_Loop',
    liveUrl: 'https://meal-loop-seven.vercel.app/',
    category: 'Backend & Full Stack',
    featured: true,
    desktopIcon: true,
  },
  {
    id: 'sp-roadmap',
    repoName: 'SP-DSE-Practice-',
    name: 'SP Roadmap — DSA Preparation Platform',
    shortLabel: 'SP Roadmap\nDSA Tracker',
    tagline: 'Cloud-synchronized DSA & assessment prep tracker with 16-table Neon PostgreSQL schema',
    description:
      'Full-stack DSA preparation platform featuring interactive topic roadmaps, problem progress synchronization, study sessions, revision queues, and mock assessment tracking.',
    problemSolved:
      'Replaces fragmented spreadsheets with an authoritative cloud-synced tracker that preserves coding progress, study plans, and revision queues across devices.',
    features: [
      'FastAPI + SQLAlchemy 2.0 + Pydantic v2 backend backed by a 16-table Neon PostgreSQL schema via Alembic',
      'Clerk RS256 JWKS JWT verification scoping all user progress, bookmarks, and notes securely',
      'Interactive React + TypeScript roadmap (@xyflow/react), Recharts analytics, and Zustand offline fallback',
      'Conflict-aware cross-device sync indicators with exponential retry',
    ],
    tech: ['Python', 'FastAPI', 'SQLAlchemy', 'Pydantic', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand'],
    githubUrl: 'https://github.com/Pruthvi1755/SP-DSE-Practice-',
    liveUrl: 'https://sp-roadmap.vercel.app/',
    category: 'Backend & Full Stack',
    featured: true,
    desktopIcon: true,
  },
  {
    id: 'datamind-ai',
    repoName: 'Automated-AI-Data-Analyst',
    name: 'DataMind — Autonomous AI Data Analyst',
    shortLabel: 'DataMind AI\nData Analyst',
    tagline: 'Natural-language dataset cleaning, EDA, interactive Plotly charts & PDF reporting',
    description:
      'End-to-end AI data analysis platform that ingests CSV/XLSX datasets, translates plain-English questions into analytical operations, generates interactive visualizations, and exports PDF reports.',
    problemSolved:
      'Eliminates repetitive boilerplate exploratory data analysis and enables non-technical users to query datasets in plain English.',
    features: [
      'Universal CSV/XLSX ingestion with automated data cleaning and fuzzy schema/column matching',
      'Natural-language query intent classification across 7 analysis modes (aggregation, trend, correlation, prediction, anomaly)',
      'Interactive Plotly visualizations (bar, line, heatmap, scatter, anomaly plots) in React',
      'Downloadable ReportLab PDF reports with embedded charts and summary narratives',
    ],
    tech: ['Python', 'FastAPI', 'Pandas', 'NumPy', 'Scikit-learn', 'Plotly', 'React', 'ReportLab'],
    githubUrl: 'https://github.com/Pruthvi1755/Automated-AI-Data-Analyst',
    liveUrl: 'https://automated-ai-data-analyst-three.vercel.app/',
    image: aiDataAnalyst1,
    screenshots: [
      { name: 'ai-data-analyst-overview.png', url: aiDataAnalyst1 },
      { name: 'ai-data-analyst-charts.png', url: aiDataAnalyst2 },
      { name: 'ai-data-analyst-insights.png', url: aiDataAnalyst3 },
    ],
    category: 'AI & Security',
    featured: true,
    desktopIcon: true,
  },
  {
    id: 'phish-guard',
    repoName: 'phishing_detector',
    name: 'PhishGuard — AI Phishing Detection System',
    shortLabel: 'PhishGuard\nURL Security',
    tagline: 'ML-powered URL threat scoring with FastAPI backend, React UI & Chrome extension',
    description:
      'Real-time phishing URL classifier combining structural validation, 13 lexical URL features, and a GradientBoostingClassifier served via FastAPI alongside a React dashboard and Chrome extension.',
    problemSolved:
      'Protects users from malicious links in real time by scoring suspicious URLs with explainable risk indicators before navigation.',
    features: [
      'GradientBoostingClassifier achieving 90.76% accuracy and 0.96+ ROC-AUC on a 2,488-URL dataset',
      'FastAPI /predict endpoint extracting 13 lexical & structural URL features with probability scoring',
      'Human-readable risk explanation engine plus companion Chrome extension for link interception',
      'Deployed React + Vite client integrated with live inference API',
    ],
    tech: ['Python', 'FastAPI', 'Scikit-learn', 'GradientBoosting', 'React', 'Vite', 'JavaScript'],
    githubUrl: 'https://github.com/Pruthvi1755/phishing_detector',
    liveUrl: 'https://phishing-detector-two-nu.vercel.app/',
    image: projectPhishGuard,
    screenshots: [{ name: 'phishguard-preview.png', url: projectPhishGuard }],
    category: 'AI & Security',
    featured: true,
    desktopIcon: true,
  },
  {
    id: 'supply-chain-dashboard',
    repoName: 'Supply-Chain-Risk-Performance-Decision-Dashboard',
    name: 'Supply Chain Risk & Performance Dashboard',
    shortLabel: 'Supply Chain\nBI Dashboard',
    tagline: '180,519-row MySQL + Python risk scoring pipeline & 7-page Power BI decision suite',
    description:
      'End-to-end operational risk analytics system combining MySQL validation, a Python 4-factor weighted risk model, and a 7-page Power BI DAX dashboard over the DataCo SMART Supply Chain dataset.',
    problemSolved:
      'Moves supply-chain reporting beyond static KPIs by quantifying revenue exposed to late deliveries ($20.13M of $36.78M) and ranking regions and shipping modes for action.',
    features: [
      'Validated 180,519 supply-chain order lines in MySQL and engineered delay/loss features in Python',
      'Built a weighted 4-factor risk scoring model (late rate, revenue at risk, delay days, loss impact) across 23 regions',
      'Designed a 7-page Power BI dashboard with DAX measures surfacing 54.83% late delivery rate and 95.32% First Class delay risk',
      'Ranked action-priority table linking operational bottlenecks directly to financial exposure',
    ],
    tech: ['SQL', 'MySQL', 'Python', 'Pandas', 'NumPy', 'Power BI', 'DAX'],
    githubUrl: 'https://github.com/Pruthvi1755/Supply-Chain-Risk-Performance-Decision-Dashboard',
    image: supplyChain1,
    screenshots: [
      { name: '01_executive_summary.png', url: supplyChain1 },
      { name: '02_risk_overview.png', url: supplyChain2 },
    ],
    category: 'Data Analytics',
    featured: true,
    desktopIcon: true,
  },
  {
    id: 'customer-trends-analysis',
    repoName: 'customer-trends-data-analysis-SQL-Python-PowerBI',
    name: 'Customer Trends Data Analysis',
    shortLabel: 'Customer Trends\nAnalytics',
    tagline: 'SQL + Python + Power BI analysis across 3,900 customer shopping transactions',
    description:
      'End-to-end customer behavior analytics pipeline cleaning 3,900 transactions in Python, querying 10 business questions in PostgreSQL, and visualizing KPIs in Power BI.',
    problemSolved:
      'Surfaces subscription conversion drivers, category revenue concentration, and demographic spending patterns for retail decision-making.',
    features: [
      'Cleaned 3,900 transactions in Python/Pandas, imputing 37 missing ratings via category medians and engineering age-group cohorts',
      'Executed 10 PostgreSQL business queries using CTEs, subqueries, CASE segmentation, and window functions',
      'Built interactive Power BI dashboard with DAX KPIs filterable by subscription status, gender, category, and shipping type',
    ],
    tech: ['Python', 'Pandas', 'SQL', 'PostgreSQL', 'Power BI', 'DAX', 'Jupyter Notebook'],
    githubUrl: 'https://github.com/Pruthvi1755/customer-trends-data-analysis-SQL-Python-PowerBI',
    image: customerTrends1,
    screenshots: [{ name: 'customer-behavior-dashboard.png', url: customerTrends1 }],
    category: 'Data Analytics',
    featured: false,
  },
  {
    id: 'project-management-app',
    repoName: 'Project_managment',
    name: 'Project Management Application',
    shortLabel: 'Project\nManagement',
    tagline: 'Multi-workspace team & task tracker with Prisma, Neon PostgreSQL, Clerk & Inngest',
    description:
      'Full-stack workspace and project tracking application featuring multi-tenant workspaces, role-based permissions, task boards, comments, and event-driven background workflows.',
    problemSolved:
      'Organizes engineering teams, projects, priorities, and task lifecycles inside scoped workspaces with automated background event handling.',
    features: [
      'Relational Prisma schema on Neon PostgreSQL covering Users, Workspaces, Projects, Tasks, and Comments',
      'Express 5 REST backend with Clerk authentication middleware and Inngest background job orchestration',
      'React 19 + Redux Toolkit + Tailwind CSS frontend with Recharts project metrics',
    ],
    tech: ['JavaScript', 'React', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Redux Toolkit', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Pruthvi1755/Project_managment',
    category: 'Backend & Full Stack',
    featured: false,
  },
  {
    id: 'portfolio-desktop',
    repoName: 'pruthvi-portfolio',
    name: 'macOS-Inspired Developer Portfolio',
    shortLabel: 'Portfolio\nDesktop App',
    tagline: 'Interactive macOS desktop UI with live GitHub REST API sync & responsive windowing',
    description:
      'Interactive React + TypeScript portfolio modeling a macOS desktop with draggable windows, Finder project explorer, Terminal CLI, Safari showcase, and automatic GitHub repository syncing.',
    problemSolved:
      'Presents engineering projects, architecture summaries, and live GitHub activity in a memorable, responsive, recruiter-friendly interface.',
    features: [
      'Dynamic GitHub REST API integration with configurable exclusions, 30-minute caching, and rate-limit handling',
      'Lazy-loaded desktop applications (Safari, Finder, Terminal, Resume, Photos, Contact) powered by Zustand and Framer Motion',
      'Dark/light system theme syncing and responsive desktop, tablet, and mobile layouts',
    ],
    tech: ['TypeScript', 'React', 'Tailwind CSS', 'Zustand', 'Framer Motion', 'Vite'],
    githubUrl: 'https://github.com/Pruthvi1755/pruthvi-portfolio',
    liveUrl: 'https://pruthvi-portfolio-kappa.vercel.app/',
    category: 'Backend & Full Stack',
    featured: false,
  },
]

export const featuredProjects = projects.filter(p => p.featured)
export const additionalCuratedProjects = projects.filter(p => !p.featured)

export const techStack = SKILL_GROUPS.map(group => ({
  category: group.category,
  techs: group.items.join(', '),
}))

export const galleryImages = [
  { id: 1, url: personal1, alt: 'Sahyadri Trekking Expedition', category: 'Outdoors' },
  { id: 2, url: personal2, alt: 'Mountain Trail & Adventure', category: 'Outdoors' },
  { id: 3, url: personal3, alt: 'Campus & Team Moments', category: 'Campus' },
  { id: 4, url: personal4, alt: 'Ride & Exploration', category: 'Outdoors' },
]

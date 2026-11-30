export const PROJECT_READMES: Record<string, string> = {
  'centio-ai': `# Centio.ai — Smart Expense Tracker & Analytics Platform

Production-style personal financial management platform engineered with FastAPI, SQLAlchemy, PostgreSQL/SQLite, and React.

Key Engineering Highlights:
- Secured with JWT access & refresh tokens plus custom PBKDF2 password hashing
- Versioned database schema migrations managed via Alembic
- Analytics engine featuring z-score anomaly detection and hand-coded OLS linear-regression forecasting
- Export engine generating CSV, Excel (OpenPyXL), and PDF (ReportLab) financial reports
- 48 passing Pytest tests across auth, transactions, budgets, and forecasting
- Containerized with Docker & Docker Compose

Live Demo: https://centio-ai-expense-tracker.vercel.app/
Repository: https://github.com/Pruthvi1755/Centio.ai---Expense-Tracker`,

  'meal-loop': `# MealLoop — Full-Stack Surplus Food Marketplace

Surplus food discovery and reservation marketplace connecting diners in Bengaluru with local bakeries, cafes, and hotel kitchens.

Key Engineering Highlights:
- Role-Based Access Control (RBAC) across Diner, Restaurant Partner, and Platform Admin roles
- Atomic PostgreSQL row-level locking (with_for_update()) preventing concurrent overselling
- Dynamic pickup code verification and automatic inventory restocking on reservation cancellation
- 16 automated Pytest tests with Starlette TestClient & HTTPX
- Containerized with Docker, Compose, Nginx, Render, and Vercel

Live Demo: https://meal-loop-seven.vercel.app/
Repository: https://github.com/Pruthvi1755/Meal_Loop`,

  'sp-roadmap': `# SP Roadmap — DSA Preparation Platform

Cloud-synchronized DSA preparation platform built with React 18, TypeScript, FastAPI, SQLAlchemy 2.0, and Neon PostgreSQL.

Key Engineering Highlights:
- 16-table PostgreSQL schema managed via Alembic migrations
- Clerk RS256 JWKS verification in FastAPI ensuring user-scoped data isolation
- Interactive roadmap graph (@xyflow/react), progress analytics (Recharts), and Zustand offline cache
- Conflict-aware synchronization with saving/offline/retry indicators

Live Demo: https://sp-roadmap.vercel.app/
Repository: https://github.com/Pruthvi1755/SP-DSE-Practice-`,

  'datamind-ai': `# DataMind — Autonomous AI Data Analyst

Full-stack data analysis platform allowing users to upload CSV/XLSX datasets, ask natural-language questions, and export PDF reports.

Key Engineering Highlights:
- Automated ingestion, missing-value cleaning, and fuzzy column detection
- Query intent classification across 7 analytical workflows (aggregation, trend, correlation, prediction, anomaly, distribution, comparison)
- Interactive Plotly charts + ReportLab PDF report generation

Live Demo: https://automated-ai-data-analyst-three.vercel.app/
Repository: https://github.com/Pruthvi1755/Automated-AI-Data-Analyst`,

  'phish-guard': `# PhishGuard — AI Phishing Detection System

ML-powered URL threat assessment system pairing a FastAPI inference service with a React UI and Chrome extension.

Key Engineering Highlights:
- GradientBoostingClassifier trained on 2,488 URLs (90.76% accuracy, 0.96+ ROC-AUC, 5-fold CV 0.912)
- Extracts 13 structural and lexical URL features with human-readable risk explanations
- Chrome extension intercepts and warns before navigating to suspicious links

Live Demo: https://phishing-detector-two-nu.vercel.app/
Repository: https://github.com/Pruthvi1755/phishing_detector`,

  'supply-chain-dashboard': `# Supply Chain Risk & Performance Decision Dashboard

SQL + Python + Power BI operational risk analytics solution built on the 180,519-row DataCo SMART Supply Chain dataset.

Key Outcomes:
- Validated 180,519 order lines in MySQL and engineered delay/loss features with Pandas and NumPy
- Built a weighted 4-factor risk score ranking 23 regions and 4 shipping modes
- Created a 7-page Power BI DAX dashboard surfacing 54.83% late-delivery rate and $20.13M revenue exposure

Repository: https://github.com/Pruthvi1755/Supply-Chain-Risk-Performance-Decision-Dashboard`,

  'customer-trends-analysis': `# Customer Shopping Behavior Analysis

End-to-end analytics pipeline using Python, PostgreSQL, and Power BI across 3,900 customer transactions.

Key Outcomes:
- Imputed 37 missing review ratings with category medians and engineered age-group & frequency features in Pandas
- Answered 10 business questions in PostgreSQL using CTEs, subqueries, CASE segmentation, and window functions
- Built an interactive Power BI dashboard with DAX measures and demographic/subscription slicers

Repository: https://github.com/Pruthvi1755/customer-trends-data-analysis-SQL-Python-PowerBI`,

  'project-management-app': `# Project Management Application

Multi-workspace project and task management web app built with Express 5, Prisma, Neon PostgreSQL, Clerk, Inngest, and React 19.

Key Engineering Highlights:
- Prisma schema modeling Workspaces, WorkspaceMembers, Projects, Tasks, and Comments
- Clerk authentication middleware + Inngest background workflow orchestration
- Redux Toolkit state management and Recharts reporting in React 19

Repository: https://github.com/Pruthvi1755/Project_managment`,

  'portfolio-desktop': `# macOS-Inspired Developer Portfolio

Interactive developer portfolio built with React 18, TypeScript, Vite, Tailwind CSS, Zustand, and Framer Motion.

Key Features:
- Windowed macOS desktop experience with Finder, Safari, Terminal, Resume, Photos, and Contact apps
- Dynamic GitHub REST API repository feed with configurable exclusions, caching, and rate-limit fallback
- Responsive layout across desktop, tablet, and mobile viewports

Live Demo: https://pruthvi-portfolio-kappa.vercel.app/
Repository: https://github.com/Pruthvi1755/pruthvi-portfolio`,
}

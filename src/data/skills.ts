export type CategoryName =
  | "Database"
  | "Backend Framework"
  | "Frontend Framework"
  | "Cloud Services"
  | "Container Technologies"
  | "Testing"
  | "Web Services"
  | "Task Scheduling"
  | "Monitoring & Observability"
  | "Languages"
  | "CI/CD"
  | "AI Tools"
  | "Data Analysis"
  | "Developer Tools";

export type SkillProps = {
  title: string;
  description: string;
  category: CategoryName;
  show?: boolean;
};

export const categories: { name: CategoryName; icon?: string }[] = [
  { name: "Database" },
  { name: "Backend Framework" },
  { name: "Frontend Framework" },
  { name: "Cloud Services" },
  { name: "Container Technologies" },
  { name: "Testing" },
  { name: "Languages" },
  { name: "CI/CD" },
  { name: "AI Tools" },
  { name: "Data Analysis" },
  { name: "Developer Tools" },
];

// Core capabilities shown on the home page. The full tool list (`skills`)
// lives on the /skills page.
export type CoreSkill = {
  title: string;
  detail: string;
};

export const coreSkills: CoreSkill[] = [
  { title: "Python (OOP)", detail: "Python, Click, Logging" },
  { title: "Test Automation", detail: "Pytest, unittest, Selenium" },
  { title: "Test Framework Design", detail: "Pytest, Allure, data-driven tests" },
  { title: "Data Analysis & Visualization", detail: "Pandas, Jupyter Notebook, Plotly" },
  { title: "Performance Benchmarking", detail: "CPU/GPU benchmarks, InfluxDB, Grafana" },
  { title: "CI/CD & Git Workflows", detail: "Git, Gerrit, Jenkins, GitHub Actions" },
  { title: "Linux", detail: "Development, deployment, troubleshooting" },
  { title: "API & Backend Testing", detail: "RESTful APIs, Django, Postgres" },
];

export const skills: SkillProps[] = [
  {
    title: "Django",
    description: "Django comes with batteries included for faster deployments.",
    category: "Backend Framework",
    show: true,
  },
  {
    title: "React",
    description: "Frontend framework.",
    category: "Frontend Framework",
    show: true,
  },
  {
    title: "Pytest",
    description: "Python's testing framework with powerful fixtures and plugins.",
    category: "Testing",
    show: true,
  },
  {
    title: "Selenium",
    description: "Browser automation and web testing framework.",
    category: "Testing",
    show: true,
  },
  {
    title: "unittest",
    description: "Built-in Python testing module.",
    category: "Testing",
    show: true,
  },
  {
    title: "Docker",
    description: "Containerization tool for easy deployment and scaling.",
    category: "Container Technologies",
    show: true,
  },
  {
    title: "Postgres",
    description: "Advanced relational database with extensions like PostGIS.",
    category: "Database",
    show: true,
  },
  {
    title: "Redis",
    description: "In-memory data store for caching and real-time features.",
    category: "Database",
    show: true,
  },
  {
    title: "Python",
    description: "Programming/Scripting Language.",
    category: "Languages",
    show: true,
  },
  {
    title: "SQL Alchemy",
    description: "ORM to query database.",
    category: "Database",
    show: true,
  },
  {
    title: "Restful APIs",
    description: "API design pattern for web services.",
    category: "Web Services",
    show: true,
  },
  {
    title: "Prometheus",
    description: "Collects metrics from services.",
    category: "Monitoring & Observability",
    show: true,
  },
  {
    title: "Grafana",
    description: "UI frontend for Prometheus.",
    category: "Monitoring & Observability",
    show: true,
  },
  {
    title: "AWS",
    description: "Cloud services from Amazon.",
    category: "Cloud Services",
    show: true,
  },
  {
    title: "Celery",
    description: "Asynchronous task processing for Python backends.",
    category: "Task Scheduling",
    show: true,
  },
  {
    title: "Sentry",
    description: "Error logs and performance monitoring cloud service.",
    category: "Monitoring & Observability",
    show: true,
  },
  {
    title: "Test Framework Designing",
    description: "Designing frameworks for test data management and reporting.",
    category: "Testing",
    show: false,
  },
  {
    title: "InfluxDB",
    description: "Time-series database for metrics and benchmark data.",
    category: "Database",
    show: true,
  },
  {
    title: "Logging",
    description: "Structured application logging with Python's logging module.",
    category: "Monitoring & Observability",
    show: true,
  },
  {
    title: "Pandas",
    description: "Data cleaning, processing, and statistical analysis in Python.",
    category: "Data Analysis",
    show: true,
  },
  {
    title: "Jupyter Notebook",
    description: "Interactive notebooks for data exploration and analysis.",
    category: "Data Analysis",
    show: true,
  },
  {
    title: "Plotly",
    description: "Interactive charts and graphs for data visualization.",
    category: "Data Analysis",
    show: true,
  },
  {
    title: "Click",
    description: "Python library for building command-line tools.",
    category: "Developer Tools",
    show: true,
  },
  {
    title: "Linux",
    description: "Development, scripting, and deployment on Linux systems.",
    category: "Developer Tools",
    show: true,
  },
  {
    title: "Git",
    description: "Distributed version control.",
    category: "Developer Tools",
    show: true,
  },
  {
    title: "Gerrit",
    description: "Code review system built on Git.",
    category: "Developer Tools",
    show: true,
  },
];

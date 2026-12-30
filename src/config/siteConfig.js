// ============================================================
// Update your personal links here — changes apply site-wide.
// Keep this file free of any address, city/location, or DOB.
// ============================================================

export const SITE_CONFIG = {
  name: 'Sangana Hemanth',
  initials: 'SH',
  title: 'Aspiring Data Analyst',
  eyebrow: 'Open to Data Analyst Opportunities',
  tagline:
    'Transitioning from 1.5+ year of data operations experience into data analytics — turning raw spreadsheets and structured datasets into clean, reliable, decision-ready insights.',
  contact: {
    // Replace these placeholders with your exact URLs and email address
    linkedin: 'https://www.linkedin.com/in/your-linkedin-username',
    github: 'https://github.com/your-github-username',
    email: 'your.email@example.com',
  },
};

export const HIGHLIGHTS = [
  {
    label: 'Data Cleaning',
    description: 'Standardizing raw spreadsheets and resolving duplicates.',
  },
  {
    label: 'Structured SQL Querying',
    description: 'Filtering, pulling, and validating records accurately.',
  },
  {
    label: 'Dashboard Reporting',
    description: 'Presenting KPIs and trends clearly for quick review.',
  },
  {
    label: 'Spreadsheet Automation',
    description: 'Streamlining repetitive checks with Power Query and Python.',
  },
];

export const SKILLS = [
  {
    id: 'excel',
    title: 'Microsoft Excel',
    icon: 'spreadsheet',
    subtitle: 'Data organization, cleaning, and summary reporting',
    items: [
      'Basic Formulas',
      'Power Query',
      'Pivot Tables',
      'Conditional Formatting',
    ],
  },
  {
    id: 'sql',
    title: 'SQL',
    icon: 'database',
    subtitle: 'Structured querying for accurate record retrieval',
    items: ['Data Retrieval', 'Filtering (WHERE)', 'Basic Reporting Queries'],
  },
  {
    id: 'powerbi',
    title: 'Power BI',
    icon: 'chart',
    badge: 'Currently Advancing',
    subtitle: 'Visual storytelling and KPI-driven reporting',
    items: ['Interactive Dashboards', 'KPI Cards', 'Reporting & Slicers'],
  },
  {
    id: 'python',
    title: 'Python / Streamlit',
    icon: 'code',
    subtitle: 'Lightweight tooling for spreadsheet checks',
    items: ['CSV Dataset Checks', 'XLSX Inspection', 'Duplicate Detection'],
  },
];

export const PROJECTS = [
  {
    id: 'excel-cleaning',
    category: 'Spreadsheet Analytics',
    icon: 'spreadsheet',
    title: 'Excel Data Cleaning & Reporting Project',
    tags: ['Microsoft Excel', 'Power Query', 'Pivot Tables'],
    summary:
      'End-to-end spreadsheet workflow designed to convert messy raw data into structured, easy-to-read reporting sheets.',
    bullets: [
      'Organized and standardized raw sheets into clean, analysis-ready tables.',
      'Applied Power Query basics and Conditional Formatting to spot data issues quickly.',
      'Built Pivot Tables and concise summary views for fast reporting.',
    ],
  },
  {
    id: 'sql-validation',
    category: 'Database Querying',
    icon: 'database',
    title: 'SQL Data Retrieval & Validation Queries',
    tags: ['SQL', 'SELECT / WHERE', 'Data Validation'],
    summary:
      'A structured collection of SQL queries focused on accurate record extraction and routine quality checks.',
    bullets: [
      'Wrote clear SELECT and WHERE filtering queries to pull targeted records.',
      'Validated dataset completeness and checked records against reporting criteria.',
      'Structured reusable query patterns for consistent day-to-day reporting pulls.',
    ],
  },
  {
    id: 'powerbi-dashboard',
    category: 'Business Intelligence',
    icon: 'chart',
    title: 'Power BI Interactive Dashboard',
    tags: ['Power BI', 'KPIs', 'Interactive Slicers'],
    summary:
      'An interactive reporting dashboard crafted to highlight key performance indicators and underlying trends at a glance.',
    bullets: [
      'Designed visual KPI cards to surface headline metrics immediately.',
      'Configured interactive slicers so users can filter views by key dimensions.',
      'Presented clean trend reporting in a minimal, decision-friendly layout.',
    ],
  },
  {
    id: 'dataset-checker',
    category: 'Data Tooling App',
    icon: 'bot',
    title: 'CSV & XLSX Dataset Checker Chatbot',
    tags: ['Python', 'Streamlit', 'CSV / XLSX'],
    summary:
      'An interactive web application that simplifies quick pre-analysis spreadsheet inspection without manual formula setup.',
    bullets: [
      'Enables users to upload CSV and XLSX files through a clean Streamlit interface.',
      'Automatically counts total rows to verify dataset size and structure.',
      'Identifies duplicate records to support faster data cleaning before analysis.',
    ],
  },
];

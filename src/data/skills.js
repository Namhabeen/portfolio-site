/**
 * Skill groups rendered in the "Skills & Expertise" section.
 *
 * This content is static (unlike project data, which is fetched from
 * Notion at runtime) because it changes far less often and does not need
 * to vary per company link.
 *
 * @type {Array<{ title: string, items: string[] }>}
 */
export const SKILLS = [
  { title: 'AI & Agent', items: ['Claude Code', 'GitHub Copilot', 'Claude API / LLM API', 'Prompt Engineering', 'Harness Engineering', 'Evaluation'] },
  { title: 'Data & Analytics', items: ['Python (Pandas, openpyxl)', 'MySQL / Oracle', 'SQL Tuning', 'ETL / Data Migration', 'Data Validation', 'Dashboard / KPI'] },
  { title: 'Automation', items: ['Google Apps Script', 'Power Automate', 'n8n / Make', 'Crawling', 'Chrome Extension', 'Batch Scheduling'] },
  { title: 'API & Integration', items: ['REST API', 'OAuth 2.0', 'Webhook', 'SSO', 'External API (SaaS, PG, Logistics)'] },
  { title: 'Backend', items: ['PHP (CodeIgniter, Laravel, Vanilla)', 'Python (FastAPI, Django)', 'Node.js'] },
  { title: 'Frontend', items: ['Next.js', 'React', 'Firebase'] },
  { title: 'Cloud & DevOps', items: ['Git', 'Docker', 'Jenkins', 'GitLab CI/CD / GitHub Actions', 'Linux', 'AWS / GCP (Cloud Run)', 'Redis', 'k6'] },
  { title: 'Planning & Governance', items: ['Requirement Analysis', 'Process Design', 'Stakeholder Alignment', 'AI Training', 'Tech Documentation', 'Security'] },
];

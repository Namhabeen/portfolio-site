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
  { title: 'AI & Agent', items: ['Claude Code', 'GitHub Copilot', 'Claude API', 'LLM API', '프롬프트 엔지니어링', '하네스 엔지니어링', 'Eval 결과 검증'] },
  { title: 'Data & Analytics', items: ['Pandas', 'openpyxl', 'MySQL', 'Oracle', 'SQL 튜닝', 'ETL', '데이터 마이그레이션', '데이터 검증', '대시보드, KPI 설계'] },
  { title: 'Automation', items: ['Google Apps Script', 'Power Automate', 'n8n', 'Make', '크롤링', '크롬 확장 프로그램', '배치 스케줄링'] },
  { title: 'API & Integration', items: ['REST API', 'OAuth 2.0', '웹훅', 'SSO 통합 로그인', '외부 API 연동 (SaaS, PG, 배송 등)'] },
  { title: 'Backend', items: ['Python', 'FastAPI', 'Django', 'PHP', 'CodeIgniter', 'Laravel', 'Node.js', 'Firebase'] },
  { title: 'Frontend', items: ['Next.js', 'React', 'Tailwind CSS'] },
  { title: 'Cloud & DevOps', items: ['Git', 'Docker', 'Jenkins', 'GitLab CI/CD', 'GitHub Actions', 'Linux', 'AWS', 'GCP Cloud Run', 'Redis', 'k6'] },
  { title: 'Planning & Governance', items: ['요구사항 분석', '프로세스 설계', '이해관계 조율', 'AI 활용 교육', '기술 문서화', '정보보호'] },
];

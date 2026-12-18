import type { SkillGroup } from '../types/content';

/**
 * ─────────────────────────────────────────────────────────────
 *  TECHNICAL SKILLS
 *  Add or remove a skill by editing a `skills` list.
 *  Add a whole new group by adding another { title, icon, description, skills } object.
 * ─────────────────────────────────────────────────────────────
 */
export const skillGroups: SkillGroup[] = [
  {
    title: 'Backend Development',
    icon: 'server',
    description: 'Designing APIs and the services behind them.',
    skills: [
      'REST APIs',
      'Clean Architecture',
      'Repository Pattern',
      'Async Programming',
      'JWT Authentication',
      'RBAC',
      'Rate Limiting & Throttling',
      'Celery',
      'Event-driven Tasks',
      'Notification Systems',
      'WebSockets',
    ],
  },
  {
    title: 'Programming Languages',
    icon: 'code',
    description: 'Python day to day, plus the others I use when needed.',
    skills: ['Python', 'C++', 'JavaScript', 'Dart'],
  },
  {
    title: 'Frameworks',
    icon: 'layers',
    description: 'Server, ORM and validation, and mobile.',
    skills: ['FastAPI', 'Django', 'SQLAlchemy', 'Pydantic', 'Flutter', 'React Native'],
  },
  {
    title: 'Databases',
    icon: 'database',
    description: 'Relational storage, caching and queues.',
    skills: ['PostgreSQL', 'MySQL', 'Redis (Caching & Queues)', 'Supabase (Vector DB)'],
  },
  {
    title: 'DevOps & Tools',
    icon: 'container',
    description: 'Shipping, running and watching services in production.',
    skills: [
      'Docker',
      'Kubernetes',
      'GitHub Actions',
      'CI/CD',
      'Prometheus',
      'Grafana',
      'Lens',
      'Git',
    ],
  },
  {
    title: 'AI & Automation',
    icon: 'bot',
    description: 'Agents and workflows that connect models to real tools.',
    skills: [
      'n8n',
      'AI Agents',
      'Multi-Agent Systems',
      'MCP',
      'RAG',
      'Vector Databases',
      'ElevenLabs',
      'Webhooks',
    ],
  },
];

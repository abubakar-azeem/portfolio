import type { Experience } from '../types/content';

/**
 * ─────────────────────────────────────────────────────────────
 *  WORK EXPERIENCE  (newest first)
 *  One entry per company. A company can list several products you worked on.
 *  To add a job, copy one { company, ... } block and edit it.
 * ─────────────────────────────────────────────────────────────
 */
export const experience: Experience[] = [
  {
    company: 'Crypthon Technologies',
    position: 'Software Developer',
    start: 'Oct 2025',
    end: 'Present',
    location: 'Lahore, Pakistan',
    products: [
      {
        name: 'GrabNgo',
        summary:
          'A cross-border peer-to-peer order fulfillment platform where travelers fulfill international orders using their spare luggage space.',
        responsibilities: [
          'Built scalable FastAPI REST APIs using Clean Architecture with modular CRUD implementations.',
          'Implemented order matching, user coordination and transaction flows across a multi-country environment.',
          'Developed the chat and messaging system, notification services and inventory management system.',
          'Implemented JWT authentication, rate limiting and audit logging for secure APIs.',
          'Fixed critical backend bugs and improved overall system performance and reliability.',
        ],
        technologies: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'JWT', 'Celery', 'Redis'],
      },
      {
        name: 'Hunger Delights',
        summary:
          'A restaurant management and online presence platform for managing profiles, menus, reservations and pickup orders.',
        responsibilities: [
          'Built backend services supporting real-time booking workflows.',
          'Built RESTful APIs using Clean Architecture with reusable, modular CRUD operations.',
          'Designed and developed chat, messaging and notification services.',
          'Implemented JWT-based authentication and role-based access control (RBAC).',
          'Implemented background tasks and cloud-based image storage.',
        ],
        technologies: ['Python', 'FastAPI', 'PostgreSQL', 'JWT', 'RBAC', 'Celery', 'Redis'],
      },
      {
        name: 'LaenDaen',
        summary:
          'A wallet-based invoicing and transaction system with budget tracking, invoicing and cash flow monitoring.',
        responsibilities: [
          'Developed an integrated wallet supporting cash in / cash out, bad debt marking, waivers, gains and losses.',
          'Integrated the Neem payment gateway.',
          'Implemented secure financial transactions and reconciliation logic.',
          'Implemented JWT-based authentication and RBAC for permission-based access.',
        ],
        technologies: ['Python', 'FastAPI', 'PostgreSQL', 'JWT', 'RBAC', 'Payment Gateway'],
      },
    ],
  },
  {
    company: 'DevVerx',
    position: 'Software Developer Intern',
    start: 'Aug 2025',
    end: 'Sep 2025',
    type: 'Internship',
    products: [
      {
        name: 'Kitch Forum',
        summary: 'A Flutter mobile application with real-time API integration.',
        responsibilities: [
          'Developed and maintained the Flutter mobile application.',
          'Integrated backend REST APIs for data synchronization between the app and the server.',
          'Improved application performance and UI responsiveness.',
          'Collaborated with backend developers on efficient API communication.',
        ],
        technologies: ['Flutter', 'Dart', 'REST APIs'],
      },
    ],
  },
];

import type { PersonalInfo } from '../types/content';

/**
 * ─────────────────────────────────────────────────────────────
 *  PERSONAL INFO, CONTACT & SOCIAL LINKS
 *  Everything about you that appears on the site lives here.
 * ─────────────────────────────────────────────────────────────
 */
export const personal: PersonalInfo = {
  name: 'Abubakar',
  title: 'Software Engineer',
  location: 'Lahore, Pakistan',
  email: 'abubakarazeem32@gmail.com',
  // Shown in the contact section when filled in. Leave '' to keep it private.
  phone: '',

  headline: 'I build the *backend* that products quietly depend on.',
  intro:
    'Backend-focused software engineer working with Python, FastAPI and PostgreSQL. I design clean, well-structured APIs, background processing and AI-powered automations.',

  highlightStack: ['Python', 'FastAPI', 'n8n', 'RAG', 'AI Automation', 'AI Agent', 'CI/CD', 'Docker'],

  status: 'Software Developer',

  about: [
    'I’m a software engineer from Lahore with 2+ years of hands-on software development. Most of my work is in Python: REST APIs built with FastAPI, structured around Clean Architecture and the Repository Pattern so they stay easy to change as products grow.',
    'At Crypthon Technologies I work on the backends of three products: a cross-border peer-to-peer delivery platform, a restaurant management platform and a wallet-based invoicing system. That work covers authentication and role-based access, chat and notification services, background jobs with Celery and Redis, and the bug fixing that keeps production stable.',
    'Outside of APIs, I build AI automations with n8n, including agents, RAG pipelines and voice agents, and I’ve shipped mobile work with Flutter. I like software that is predictable, observable and pleasant for the next developer to read.',
  ],

  facts: [
    { label: 'Based in', value: 'Lahore, Pakistan' },
    { label: 'Focus', value: 'Backend & APIs' },
    { label: 'Experience', value: '2+ years' },
    { label: 'Education', value: 'BS Computer Science' },
    { label: 'Languages', value: 'English, Urdu' },
  ],

  // Replace the file in public/images/ and keep this path, or point to a new file.
  profileImage: 'images/profile.webp',
  profileImageAlt: 'Portrait of Abubakar',

  // Replace public/resume/resume.pdf with your new resume. Nothing else needs to change.
  resume: 'resume/resume.pdf',
  resumeFileName: 'Abubakar-Software-Engineer-Resume.pdf',

  socials: [
    {
      platform: 'github',
      label: 'GitHub',
      href: 'https://github.com/abubakar-azeem',
      handle: 'abubakar-azeem',
    },
    {
      platform: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/abu-bakar-software-engineer/',
      handle: 'abu-bakar-software-engineer',
    },
  ],

  // Messages from the contact form are delivered to this endpoint, which emails them to you.
  // FormSubmit (free, no account): the FIRST message sends you an "Activate Form" email. Click it once.
  // To hide your address from spam bots, swap the email in the URL for the random alias
  // FormSubmit gives you after activation. Set to '' to fall back to opening the visitor's mail app.
  contactFormEndpoint: 'https://formsubmit.co/ajax/abubakarazeem32@gmail.com',

  seo: {
    siteUrl: '',
    description:
      'Abubakar is a backend-focused Software Engineer in Lahore, Pakistan, building scalable REST APIs with Python, FastAPI, PostgreSQL and Clean Architecture, plus AI automations.',
    keywords: [
      'Abubakar',
      'Software Engineer',
      'Backend Developer',
      'Python Developer',
      'FastAPI',
      'Django',
      'PostgreSQL',
      'Lahore',
      'Pakistan',
    ],
    ogImage: 'images/og-image.jpg',
  },
};

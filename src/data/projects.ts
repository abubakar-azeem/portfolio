import type { Project } from '../types/content';

/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS
 *  To add a project, copy one { ... } block below and edit it. That's it.
 *
 *  - `featured: true`  → shown as a large card. Otherwise shown in the compact list.
 *  - `image`           → optional screenshot in public/images/projects/.
 *                        Without one, a clean cover is drawn from `flow`.
 *  - `repo` / `demo`   → buttons only appear when these are filled in.
 * ─────────────────────────────────────────────────────────────
 */
export const projects: Project[] = [
  {
    name: 'ObjectIQ',
    category: 'AI · Mobile + Backend',
    date: 'Nov 2024 – Jun 2025',
    description:
      'An AI-powered food and object recognition mobile app, backed by a modular FastAPI service that handles image upload, processing and insights.',
    features: [
      'Modular FastAPI backend for image upload, processing and insights',
      'Custom AI agents for nutritional analysis, calorie estimation and recipe suggestions',
      'Async endpoints and an optimized inference pipeline for faster responses',
    ],
    stack: ['Python', 'FastAPI', 'AI Agents', 'Async'],
    flow: ['Image upload', 'FastAPI', 'AI agents', 'Insights'],
    featured: true,
    // repo: 'https://github.com/abubakar-azeem/objectiq',
    // demo: 'https://...',
    // image: 'images/projects/objectiq.webp',
  },
  {
    name: 'Voice Agent',
    category: 'AI Automation',
    date: 'Oct 2026',
    description:
      'A document-aware voice agent built with n8n and ElevenLabs. It answers questions from uploaded documents using retrieval-augmented generation.',
    features: [
      'V1: n8n agent calling ElevenLabs directly through its API',
      'V2: n8n agent connected to ElevenLabs as a tool over WebSocket',
      'RAG with Supabase as the vector database to answer from uploaded documents',
    ],
    stack: ['n8n', 'ElevenLabs', 'Supabase', 'RAG', 'WebSockets'],
    flow: ['Voice', 'ElevenLabs', 'n8n agent', 'Supabase RAG'],
    featured: true,
  },
  {
    name: 'AI Stock Quantity Rebalancer',
    category: 'AI Automation',
    date: 'Aug 2026',
    description:
      'An n8n AI agent that reads tickers and quantities from Google Sheets, fetches real-time market prices and uses an LLM to calculate rebalanced quantities.',
    features: [
      'Reads portfolio positions from Google Sheets and writes results back',
      'LLM-based rebalancing calculations on live market prices',
      'IF-node checks on the agent’s output before sending email and Pushover alerts',
    ],
    stack: ['n8n', 'LLM', 'Google Sheets', 'Pushover'],
    flow: ['Google Sheets', 'Market prices', 'LLM agent', 'Alerts'],
    featured: true,
  },
  {
    name: 'AI Slack Bot',
    category: 'AI Automation',
    date: 'Sep 2026',
    description:
      'A published Slack bot powered by n8n. When mentioned, it passes the message to an AI agent and replies in the thread.',
    features: [
      'Slack mention trigger connected to an n8n AI agent',
      'Agent processes messages and generates replies',
    ],
    stack: ['n8n', 'Slack API', 'AI Agents'],
    flow: ['Slack mention', 'n8n', 'AI agent', 'Reply'],
  },
];

import {
  Server,
  BadgeCheck,
  BrainCircuit,
  Globe,
  ShieldCheck,
  Database,
} from "lucide-react";
import type { FocusArea } from "@/types";

export const ABOUT_PARAGRAPHS: string[] = [
  "I am a backend-focused MCA graduate (2026, CGPA 7.54/10) based in Kolkata who builds secure, database-driven Node.js and Express.js services in JavaScript, TypeScript, and Python.",
  "Currently working as a Web Developer at Digital Exposure Online Service, where I have designed, built, and deployed 25 live business websites on Vercel alongside full-stack migrations and on-page/off-page SEO.",
  "My core expertise spans REST API design, JWT and Google OAuth authentication, MongoDB and PostgreSQL (pgvector) schema design, asynchronous Celery/Redis pipelines, payment gateways, and agentic AI assistants built on LLM tool calling.",
];

export const QUICK_FACTS: FocusArea[] = [
  { label: "MCA Graduate (2026 • 7.54/10)", icon: BadgeCheck },
  { label: "25 Live Sites Deployed", icon: Globe },
  { label: "Node.js & FastAPI Backends", icon: Server },
  { label: "MongoDB, PostgreSQL & Redis", icon: Database },
  { label: "JWT, OAuth & RBAC Security", icon: ShieldCheck },
  { label: "Agentic AI & Tool Calling", icon: BrainCircuit },
];

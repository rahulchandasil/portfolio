import { Server, Hexagon, Network, BrainCircuit, Target, BadgeCheck } from "lucide-react";
import type { FocusArea } from "@/types";

export const ABOUT_PARAGRAPHS: string[] = [
  "I am an MCA graduate passionate about backend engineering, secure API design, and modern full-stack product delivery.",
  "My focus is on building scalable Node.js, Express.js, MongoDB, and React.js applications that are production-ready, reliable, and business-friendly.",
  "I enjoy translating real-world problems into elegant software systems with strong authentication, clean architecture, and measurable performance.",
];

export const QUICK_FACTS: FocusArea[] = [
  { label: "MCA Graduate", icon: BadgeCheck },
  { label: "Backend Focused", icon: Server },
  { label: "MERN Stack Developer", icon: Hexagon },
  { label: "REST API Developer", icon: Network },
  { label: "AI Web Applications", icon: BrainCircuit },
  { label: "Problem Solver", icon: Target },
];

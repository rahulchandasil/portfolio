import {
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiJsonwebtokens,
  SiGoogle,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiBootstrap,
  SiHtml5,
  SiCss,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiJavascript,
  SiTypescript,
  SiSqlite,
} from "react-icons/si";
import { Webhook, ShieldCheck, Layers3, Workflow, Store, Sparkles } from "lucide-react";
import type { SkillCategory } from "@/types";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming",
    skills: [
      { name: "JavaScript", level: 92, icon: SiJavascript },
      { name: "TypeScript", level: 88, icon: SiTypescript },
      { name: "SQL", level: 78, icon: SiSqlite },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React.js", level: 88, icon: SiReact },
      { name: "Redux Toolkit", level: 82, icon: SiRedux },
      { name: "Tailwind CSS", level: 90, icon: SiTailwindcss },
      { name: "Bootstrap 5", level: 80, icon: SiBootstrap },
      { name: "HTML5", level: 90, icon: SiHtml5 },
      { name: "CSS3", level: 86, icon: SiCss },
      { name: "Responsive Design", level: 84, icon: Layers3 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 92, icon: SiNodedotjs },
      { name: "Express.js", level: 90, icon: SiExpress },
      { name: "REST APIs", level: 90, icon: Webhook },
      { name: "JWT Authentication", level: 86, icon: SiJsonwebtokens },
      { name: "Google OAuth", level: 82, icon: SiGoogle },
      { name: "RBAC", level: 82, icon: ShieldCheck },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "MongoDB", level: 88, icon: SiMongodb },
      { name: "MySQL", level: 78, icon: SiMysql },
    ],
  },
  {
    title: "Tools & Deployment",
    skills: [
      { name: "Git", level: 88, icon: SiGit },
      { name: "GitHub", level: 86, icon: SiGithub },
      { name: "Postman", level: 82, icon: SiPostman },
      { name: "VS Code", level: 84, icon: Workflow },
      { name: "Vercel", level: 80, icon: SiVercel },
      { name: "Render", level: 75, icon: Store },
      { name: "ImageKit", level: 76, icon: Sparkles },
      { name: "OpenRouter AI", level: 74, icon: Sparkles },
    ],
  },
];

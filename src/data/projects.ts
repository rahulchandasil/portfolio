import {
  ShoppingCart,
  HeartPulse,
  KanbanSquare,
  Code,
  Utensils,
  ShoppingBag,
  Building2,
  ChefHat,
  Sofa,
  Sparkles,
  Trees,
  Landmark,
  Gem,
  Flame,
} from "lucide-react";
import type { Project } from "@/types";
import nextcart from "../assets/images/nextcart.png";
import foodieImg from "../assets/images/foodie.jpg";
import sareeImg from "../assets/images/saree-website.jpg";
import softkornImg from "../assets/images/softkorn.jpg";
import portfolioImg from "../assets/images/portfolio-3d.jpg";
import aayeshImg from "../assets/images/aayesh-caterer.jpg";
import modernInteriorImg from "../assets/images/modern-interior.jpg";
import kanbanImg from "../assets/images/kanban-board.jpg";
import kamalaSilksImg from "../assets/images/kamala-silks.jpg";
import brickshaImg from "../assets/images/bricksha-interiors.jpg";
import mbGabhawalaImg from "../assets/images/mb-gabhawala.jpg";
import premiereEnterpriseImg from "../assets/images/premiere-enterprise.jpg";
import gharKaMomoImg from "../assets/images/ghar-ka-momo.jpg";

export const PROJECTS: Project[] = [
  {
    id: "nextcart-ai",
    title: "NextCart AI",
    description:
      "AI-Powered E-Commerce Backend & REST API Platform (Major Project) with 35+ MVC endpoints, 4 sign-in methods, Razorpay checkout, and an agentic AI shopping assistant with 22 callable tools.",
    image: nextcart,
    tags: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Google OAuth",
      "Razorpay",
      "OpenRouter AI",
      "ImageKit",
      "React.js",
      "Redux Toolkit",
      "MERN",
    ],
    features: [
      "Modular REST API with 35+ MVC endpoints & middleware layers",
      "4 sign-in methods: JWT sessions, Google OAuth & OTP email verification",
      "Agentic AI Shopping Assistant with 22 callable tools (GPT-4o-mini via OpenRouter)",
      "Razorpay payment gateway integration for secure server-side checkout",
      "RBAC admin authorization for API & AI assistant with sales/revenue reports",
      "ImageKit integration for optimized media delivery",
    ],
    githubUrl: "https://github.com/rahulchandasil/NextCart-Ai",
    frontendUrl: "https://github.com/rahulchandasil/NextCart-frontend",
    backendUrl: "https://github.com/rahulchandasil/NextCart-backend",
    liveUrl: "https://ecommerce-frontend-eta-jet.vercel.app/",
    featured: true,
    icon: ShoppingCart,
  },
  {
    id: "softkorn",
    title: "SoftKorn",
    description:
      "My software agency website built to showcase high-performance web experiences, mobile apps, and scalable backend systems for startups and enterprises, complete with interactive 3D visuals and an admin portal.",
    image: softkornImg,
    tags: ["React.js", "TypeScript", "Tailwind CSS", "Full-Stack", "AI", "Admin Portal"],
    features: [
      "Interactive 3D hero showcasing digital product capabilities",
      "Services, portfolio showcase & project inquiry workflow",
      "Dark/light theme toggle & admin dashboard access",
      "Modern glassmorphic navigation & fast Vercel deployment",
    ],
    liveUrl: "https://soft-korn-frontend-omega.vercel.app/",
    icon: Building2,
  },
  {
    id: "personal-portfolio",
    title: "3D Developer Portfolio",
    description:
      "Luxury Obsidian & Champagne Gold 3D portfolio built with React, TypeScript, Tailwind CSS, Framer Motion, and Three.js / React Three Fiber featuring a scroll-driven exploded titanium gyroscope.",
    image: portfolioImg,
    tags: ["React.js", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Three.js"],
    features: [
      "Real-time WebGL exploded 3D titanium gyroscope synced to scroll",
      "3D VisionOS portrait slab & liquid-gold custom cursor",
      "Infinite auto-scrolling 3D tech stack ribbon & SEO-ready markup",
    ],
    githubUrl: "https://github.com/rahulchandasil/portfolio",
    liveUrl: "https://portfolio-ten-mocha-jb189eln2j.vercel.app/",
    icon: Code,
  },
  {
    id: "modern-interior",
    title: "Modern Interior Decoration",
    description:
      "Contemporary luxury interior design studio website for a Kolkata firm (200+ verified projects) showcasing custom architectural ceilings, bespoke furnishings, turnkey execution, and instant estimate booking.",
    image: modernInteriorImg,
    tags: ["React.js", "Tailwind CSS", "Vite", "Responsive Design", "SEO"],
    features: [
      "Luxury editorial landing page with gallery & service sections",
      "Direct consultation booking, WhatsApp & phone CTAs",
      "On-page SEO, fast Vercel hosting & mobile-first layout",
    ],
    liveUrl: "https://modern-interior-decoration-website.vercel.app/",
    icon: Sofa,
  },
  {
    id: "aayesh-caterer",
    title: "Aayesh Caterer",
    description:
      "Hospitality & wedding catering website for Aayesh Caterer (Since 2007, Ultadanga, Kolkata) blending authentic Bengali culinary heritage with modern banquet showcase, gallery, and instant booking actions.",
    image: aayeshImg,
    tags: ["React.js", "Tailwind CSS", "Vite", "Responsive Design", "SEO"],
    features: [
      "Rich atmospheric hero with marquee ticker & feast showcase",
      "Services, gallery, WhatsApp chat & direct call buttons",
      "Optimized for local search SEO & smooth mobile browsing",
    ],
    liveUrl: "https://aayesh-caterer-website.vercel.app/",
    icon: ChefHat,
  },
  {
    id: "saree-website",
    title: "Priyanka Old Banarasi",
    description:
      "Traditional Banarasi saree collection showcase for a Sodepur family store, highlighting handpicked weaves for weddings and festivals with an elegant gallery, testimonials, and direct contact flow.",
    image: sareeImg,
    tags: ["React.js", "Tailwind CSS", "Vite", "Responsive Design", "SEO"],
    features: [
      "Editorial saree collection showcase & product gallery",
      "Smooth section navigation & scroll-based animations",
      "Customer testimonials & direct contact integration",
    ],
    githubUrl: "https://github.com/rahulchandasil/saree_wbsite",
    liveUrl: "https://saree-wbsite.vercel.app/",
    icon: ShoppingBag,
  },
  {
    id: "food-order",
    title: "Foodie — Food Order App",
    description:
      "Full-stack MERN food ordering web application featuring user authentication, fresh menu discovery, one-tap cart management, theme toggle, and a smooth checkout experience.",
    image: foodieImg,
    tags: ["React.js", "Tailwind CSS", "Node.js", "MongoDB", "Express.js", "MERN"],
    features: [
      "Authenticated ordering flow with live cart count badge",
      "Menu browsing, one-tap add to cart & light/dark toggle",
      "Full-stack Node.js, Express.js & MongoDB backend",
    ],
    githubUrl: "https://github.com/rahulchandasil/food_reel_app",
    liveUrl: "https://client-food-order.vercel.app/",
    icon: Utensils,
  },
  {
    id: "kanban-board",
    title: "Kanban Board",
    description:
      "Real-time task management backend built with Next.js and Supabase. Models boards, lists, and cards with instant synchronization and auth-protected user workspaces.",
    image: kanbanImg,
    tags: ["Next.js", "Supabase", "JavaScript", "React.js"],
    features: [
      "Supabase backend data layer for boards, lists & cards",
      "Real-time synchronization without manual refresh",
      "Auth & authorization checks for user-specific workspaces",
      "Deployed live on Vercel",
    ],
    githubUrl: "https://github.com/rahulchandasil/kanban-board",
    liveUrl: "https://kanban-board-ochre-iota.vercel.app",
    icon: KanbanSquare,
  },
  {
    id: "kamala-silks",
    title: "The Kamala Silks",
    description:
      "Luxury silk & traditional saree storefront showcasing authentic weaves and timeless collections with an interactive carousel hero, product gallery, WhatsApp inquiry, and direct call CTAs.",
    image: kamalaSilksImg,
    tags: ["React.js", "Tailwind CSS", "Vite", "Responsive Design", "SEO"],
    features: [
      "Interactive hero carousel highlighting authentic silk collections",
      "Services, product showcase & curated gallery",
      "Direct WhatsApp & call actions optimized for mobile conversion",
    ],
    liveUrl: "https://the-kamala-silks-website.vercel.app/",
    icon: Sparkles,
  },
  {
    id: "bricksha-interiors",
    title: "Bricksha Interiors & Landscapers",
    description:
      "Bespoke interior design and living landscape studio website crafted for a Kolkata firm, featuring architectural showcase slides, consultation booking, gallery, and instant contact links.",
    image: brickshaImg,
    tags: ["React.js", "Tailwind CSS", "Vite", "Responsive Design", "SEO"],
    features: [
      "Editorial slider showcasing luxury interiors & landscapes",
      "Consultation booking flow with WhatsApp & phone CTAs",
      "Fast Vercel deployment & on-page SEO structure",
    ],
    liveUrl: "https://bricksha-interiors-website.vercel.app/",
    icon: Trees,
  },
  {
    id: "mb-gabhawala",
    title: "M B Gabhawala & Co.",
    description:
      "Corporate website for a Chartered Accountants firm (Since 1975, Varanasi HQ) delivering direct & indirect tax counsel, GST & appellate litigation, NRI advisory, and corporate structuring.",
    image: mbGabhawalaImg,
    tags: ["React.js", "Tailwind CSS", "Vite", "Responsive Design", "SEO"],
    features: [
      "Boardroom-grade corporate branding & service navigation",
      "Tax, GST, appellate litigation & NRI advisory showcase",
      "Partner consultation booking, WhatsApp & call buttons",
    ],
    liveUrl: "https://m-b-gabhawala-co-website.vercel.app/",
    icon: Landmark,
  },
  {
    id: "premiere-enterprise",
    title: "Premiere Enterprise",
    description:
      "Architectural glass & luxury designer mirror studio website for a Kolkata firm (10+ years craft) featuring diamond bevelled wall panels, smart LED mirrors, custom quote requests, and gallery.",
    image: premiereEnterpriseImg,
    tags: ["React.js", "Tailwind CSS", "Vite", "Responsive Design", "SEO"],
    features: [
      "Luxury showcase slider for bevelled mirrors & structural glazing",
      "Custom quote workflow with WhatsApp & direct phone CTAs",
      "Optimized for local search SEO & fast Vercel hosting",
    ],
    liveUrl: "https://premierer-enterprise-website.vercel.app/",
    icon: Gem,
  },
  {
    id: "ghar-ka-momo",
    title: "Ghar Ka Momo",
    description:
      "Interactive 3D restaurant website for Ghar Ka Momo (Taltala, Kolkata) featuring a custom 3D bamboo steamer scene with scroll/chapter reveals (Steamer, Lid Reveal, Chutney), ambient audio toggle, menu showcase, and direct ordering CTAs.",
    image: gharKaMomoImg,
    tags: ["React.js", "Three.js", "Tailwind CSS", "Framer Motion", "Vite", "SEO"],
    features: [
      "Interactive 3D bamboo momo steamer with 3 chapter states",
      "Ambient music toggle, full menu, story & location sections",
      "Instant WhatsApp ordering & direct call actions on Vercel",
    ],
    liveUrl: "https://ghar-ka-momo.vercel.app/",
    icon: Flame,
  },
  {
    id: "kutumb-health",
    title: "Kutumb Health",
    description:
      "Family Health Records & Care Platform (Contributor, in development). Secure FastAPI backend with consent-based QR doctor access, async Celery/Redis document pipeline, PII redaction, and LLM extraction.",
    tags: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Celery",
      "MinIO/S3",
      "OAuth2",
      "LLM API",
      "AI",
    ],
    features: [
      "Authenticated, authorized & audited FastAPI backend with 7-day QR doctor access",
      "Async Celery + Redis pipeline decrypting S3 uploads & redacting PII",
      "LLM medicine & lab extraction with deterministic code-flagged abnormal values",
      "PostgreSQL + pgvector for family records, audit logs & indexed document chunks",
      "Drug-interaction warnings & insurance claim assistant citing policy clause numbers",
    ],
    githubUrl: "https://github.com/rahulchandasil",
    icon: HeartPulse,
  },
];

import {
  ShoppingCart,
  KanbanSquare,
  Utensils,
  ShoppingBag,
  Code,
} from "lucide-react";
import type { Project } from "@/types";
import nextcart from "../assets/images/nextcart.png";
export const PROJECTS: Project[] = [
  {
    id: "nextcart-ai",
    title: "NextCart AI",
    description:
      "AI-powered full-stack e-commerce platform built with the MERN stack.",
    image: nextcart,
    tags: [
      "React.js",
      "Redux Toolkit",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Google OAuth",
      "Razorpay",
      "ImageKit",
      "OpenRouter AI",
    ],
    features: [
      "AI Shopping Assistant",
      "Smart Product Recommendations",
      "JWT Authentication",
      "Google OAuth",
      "Shopping Cart",
      "Wishlist",
      "Order Management",
      "Razorpay Payment Gateway",
      "Admin Dashboard",
      "Sales Analytics",
      "AI Admin Assistant",
      "Email Verification",
      "Password Reset",
    ],
    // The instructions say emphasize: E-commerce + Authentication + Payments + AI + Admin Dashboard
    // We can stick these into the techStack array for now, or display them in the description/UI.
    // I'll keep them as highlight areas for the featured UI.
    githubUrl: "https://github.com/rahulchandasil/NexaCart",
    frontendUrl: "https://github.com/rahulchandasil/NextCart-frontend",
    backendUrl: "https://github.com/rahulchandasil/NextCart-backend",
    liveUrl: "https://ecommerce-frontend-eta-jet.vercel.app/",
    featured: true,
    icon: ShoppingCart,
  },
  {
    id: "kanban-board",
    title: "Kanban Board",
    description:
      "A task-management system with drag-and-drop workflow, collaborative board organization, and secure workspaces. Demonstrates Project Management + Authentication + Database capabilities.",
    tags: ["Next.js", "React.js", "Supabase"],
    features: [
      "Drag & Drop Board",
      "Task Workflow Management",
      "User Authentication",
      "Responsive Dashboard",
    ],
    githubUrl: "https://github.com/rahulchandasil/kanban-board",
    liveUrl: "https://kanban-board-ochre-iota.vercel.app",
    icon: KanbanSquare,
  },
  {
    id: "food-order",
    title: "Food Order Application",
    description:
      "A complete food ordering platform built for a seamless user experience. Demonstrates Food Ordering + Responsive Web Application capabilities.",
    tags: ["React.js", "Tailwind CSS", "Node.js", "MongoDB", "Express.js"],
    features: ["Menu Browsing", "Cart Management", "Responsive Design"],
    githubUrl: "https://github.com/rahulchandasil/food_reel_app",
    liveUrl: "https://client-food-order.vercel.app/",
    icon: Utensils,
  },
  {
    id: "saree-website",
    title: "Saree E-Commerce Website",
    description:
      "A modern and premium showcase storefront for traditional Banarasi saree collections.",
    tags: ["React.js", "Tailwind CSS", "Vite", "AOS", "React Scroll", "React Icons"],
    features: [
      "Saree collection showcase",
      "Product gallery",
      "Smooth section navigation",
      "Scroll-based animations",
      "Customer testimonials",
      "Contact map integration"
    ],
    githubUrl: "https://github.com/rahulchandasil/saree_wbsite",
    liveUrl: "https://saree-wbsite.vercel.app/",
    icon: ShoppingBag,
  },
  {
    id: "personal-portfolio",
    title: "Personal Portfolio",
    description:
      "My developer portfolio built to showcase my projects, skills, and experience with a modern aesthetic.",
    tags: ["React.js", "Tailwind CSS", "TypeScript", "Vite", "Framer Motion"],
    features: ["Modern UI/UX", "Framer Motion Animations", "Responsive Design"],
    githubUrl: "https://github.com/rahulchandasil/portfolio",
    liveUrl: "https://portfolio-ten-mocha-jb189eln2j.vercel.app/",
    icon: Code,
  },
];

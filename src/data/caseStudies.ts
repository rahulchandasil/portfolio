export interface CaseStudyData {
  projectId: string;
  problem: string;
  solution: string;
  architecture: string[];
  challenges: string;
  implementation: string[];
  result: string;
  lessonsLearned: string;
}

export const CASE_STUDIES: Record<string, CaseStudyData> = {
  "nextcart-ai": {
    projectId: "nextcart-ai",
    problem: "Traditional e-commerce platforms lack personalized real-time guidance, making it difficult for users to find products matching their precise requirements, leading to high cart abandonment rates and static admin sales tracking.",
    solution: "Built a MERN-stack platform integrated with a conversational AI assistant and smart recommendations, coupled with a real-time sales dashboard for business owners.",
    architecture: [
      "Frontend: React + Redux Toolkit for clean state management and Tailwind CSS for fully responsive components.",
      "Backend: Express + Node.js REST APIs with JWT and Google OAuth for highly secure sessions.",
      "Database: MongoDB with Mongoose for dynamic document-based schema storage.",
      "Integrations: Razorpay for checkout flows, ImageKit for optimized assets, and OpenRouter AI API for natural language assistance."
    ],
    challenges: "Synchronizing state between the conversational chatbot interface, search results, and checkout flows while maintaining smooth animations and instant feedback.",
    implementation: [
      "Implemented a floating chatbot panel using Framer Motion and server-sent stream responses from OpenRouter AI.",
      "Integrated secure webhooks to handle Razorpay payment states on the backend before creating order documents.",
      "Created role-based authentication middleware on Node.js to guard administrative analytical endpoints."
    ],
    result: "Delivered a fully functional AI-powered storefront which handles real-time natural language shopping queries, secure checkouts, and details granular sales analytics on an admin dashboard.",
    lessonsLearned: "State isolation is crucial when mixing real-time AI streaming with a global shopping cart. Keeping local chat states independent of global Redux store kept performance optimal."
  },
  "kanban-board": {
    projectId: "kanban-board",
    problem: "Teams need dynamic, real-time visual project tracking with smooth interfaces, without the complexity and overhead of bulky software systems.",
    solution: "Designed a lightweight Kanban Board using Next.js and Supabase that implements instantaneous drag-and-drop workflows and real-time database synchronization.",
    architecture: [
      "Frontend: Next.js + React.js for server-rendered components and high performance.",
      "Database: Supabase (PostgreSQL) for real-time table listeners and reactive updates.",
      "Animations: Framer Motion layout transitions for smooth drag-and-drop transitions."
    ],
    challenges: "Handling database updates dynamically when cards are moved across columns, ensuring that drag transitions do not trigger layout shifts or visual glitches.",
    implementation: [
      "Utilized custom React hooks to synchronize local drag state with Supabase Realtime DB client listeners.",
      "Implemented robust user workspace isolation by applying Row Level Security (RLS) policies directly in PostgreSQL tables."
    ],
    result: "Achieved a responsive drag-and-drop task tracking tool with instant synchronization across active client windows.",
    lessonsLearned: "Leveraging database-level row-level security (RLS) reduces backend boilerplate, allowing the frontend to securely interact directly with Supabase clients."
  }
};

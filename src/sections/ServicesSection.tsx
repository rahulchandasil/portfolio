import { motion } from "framer-motion";
import { Server, Layout, Database, ShieldAlert, ShoppingBag, BrainCircuit, BarChart3, Zap } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TiltCard3D } from "@/components/common/TiltCard3D";

interface Service {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  features: string[];
}

const SERVICES: Service[] = [
  {
    title: "Full Stack Development",
    description: "Build complete end-to-end web applications designed to scale smoothly and solve business challenges.",
    icon: Database,
    features: ["Node.js & Express API servers", "MongoDB schema design", "React user interfaces"]
  },
  {
    title: "React Development",
    description: "Create component-driven, highly optimized, state-synchronized single-page applications.",
    icon: Layout,
    features: ["Redux Toolkit & state isolation", "TypeScript integration", "Tailwind CSS responsive design"]
  },
  {
    title: "Backend Development",
    description: "Design and implement fast, secure, database-backed REST APIs with complete Swagger/Postman coverage.",
    icon: Server,
    features: ["Express.js router separation", "Mongoose query optimization", "Webhook handlers & event buses"]
  },
  {
    title: "Authentication & Security",
    description: "Enforce enterprise security protocols guarding routes, endpoints, and user workspaces.",
    icon: ShieldAlert,
    features: ["JWT authentication sessions", "Google OAuth & OTP flows", "Role-Based Access Control (RBAC)"]
  },
  {
    title: "E-Commerce Solutions",
    description: "Construct modern retail storefronts complete with catalogs, shopping carts, checkouts, and admin portals.",
    icon: ShoppingBag,
    features: ["Razorpay payment gateway checkout", "Dynamic shopping cart & wishlist", "Inventory & transaction analytics"]
  },
  {
    title: "AI Integrations",
    description: "Infuse smart intelligence into products using generative text APIs and automated assistants.",
    icon: BrainCircuit,
    features: ["Conversational chat helpers", "OpenRouter AI integrations", "Automated product recommender engines"]
  },
  {
    title: "Admin Analytics Portals",
    description: "Deliver responsive, granular dashboards illustrating server status, site usage, and business revenue metrics.",
    icon: BarChart3,
    features: ["Live chart analytics", "Product/order CRUD workflows", "System health trackers"]
  },
  {
    title: "Performance Overhauls",
    description: "Profile rendering threads and network requests to eliminate layout shifts, reduce load times, and improve SEO.",
    icon: Zap,
    features: ["Code-splitting & lazy-loading", "Layout Shift (CLS) eradication", "Bundle size minimization"]
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }
  }
};

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      {/* Background subtle champagne studio glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_rgba(212,175,106,0.05),transparent_55%)]" />

      <div className="section-container">
        <SectionHeading
          eyebrow="05. services"
          title="Freelance Services"
          className="max-w-2xl"
        />
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
          I build production-quality web apps and features focused on secure authentication, e-commerce, AI automation, and granular admin analytics.
        </p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div key={index} variants={cardVariants} className="h-full">
                <TiltCard3D maxTilt={8} className="rounded-2xl">
                  <div className="glass-card glow-card-hover group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:border-primary/30">
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.03] border border-white/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/10 group-hover:text-primary">
                        <Icon size={24} />
                      </div>
                      <h3 className="mt-5 font-display text-lg font-bold text-text group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-text-muted leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-2 border-t border-white/10 pt-4 text-xs text-text-dim">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

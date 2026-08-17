import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/common/MagneticButton";
import { SITE } from "@/data/site";

interface FormState {
  name: string;
  email: string;
  message: string;
}

const INITIAL_STATE: FormState = { name: "", email: "", message: "" };

const inputClasses =
  "w-full rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-sm text-text placeholder:text-text-dim " +
  "focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors";

/**
 * Lightweight contact form. This site has no backend, so submitting opens
 * the visitor's email client with a pre-filled message to SITE.email -
 * a reliable, zero-dependency way to receive messages from a static site.
 */
export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ""}`
    );

    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card space-y-4 rounded-2xl p-6 sm:p-8"
    >
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm text-text-muted">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          placeholder="Your name"
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm text-text-muted">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          placeholder="you@company.com"
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm text-text-muted">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          placeholder="Tell me about the role or project..."
          className={`${inputClasses} resize-none`}
        />
      </div>

      <MagneticButton strength={20}>
        <Button type="submit" variant="primary" size="lg" icon={<Send size={16} />} className="w-full">
          Send Message
        </Button>
      </MagneticButton>
    </motion.form>
  );
}

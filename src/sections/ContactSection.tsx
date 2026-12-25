import { Mail, Phone, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";
import { ContactForm } from "@/components/common/ContactForm";
import { TiltCard3D } from "@/components/common/TiltCard3D";
import { IconButton } from "@/components/ui/IconButton";
import { SITE } from "@/data/site";
import { SOCIAL_LINKS } from "@/data/socials";

const CONTACT_ROWS = [
  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s+/g, "")}` },
  { icon: MapPin, label: "Location", value: SITE.location, href: undefined },
];

/**
 * Contact section: direct contact details + socials on the left,
 * a message form on the right. Closes out the page.
 */
export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="11. contact"
          title="Have a Project in Mind?"
          align="center"
        />
        <FadeIn delay={0.1} className="mx-auto mt-4 max-w-lg text-center">
          <p className="text-text-muted">
            Let&apos;s build something fast, modern and scalable. Reach out and I&apos;ll
            get back to you as soon as possible.
          </p>
        </FadeIn>

        <div className="mx-auto mt-14 grid max-w-4xl gap-8 lg:grid-cols-5">
          {/* Contact info */}
          <FadeIn delay={0.15} className="lg:col-span-2">
            <TiltCard3D maxTilt={6} className="rounded-2xl">
              <div className="glass-card h-full rounded-2xl p-6 sm:p-8">
              <h3 className="eyebrow mb-6">contact info</h3>
              <ul className="space-y-5">
                {CONTACT_ROWS.map((row) => {
                  const Icon = row.icon;
                  const content = (
                    <>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-white/[0.03] text-accent">
                        <Icon size={17} aria-hidden />
                      </span>
                      <span>
                        <span className="block text-xs text-text-dim">{row.label}</span>
                        <span className="block text-sm text-text">{row.value}</span>
                      </span>
                    </>
                  );

                  return (
                    <li key={row.label}>
                      {row.href ? (
                        <a
                          href={row.href}
                          className="flex items-center gap-3 rounded-lg transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex items-center gap-3">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 flex gap-3 border-t border-border pt-6">
                {SOCIAL_LINKS.map((link) => (
                  <IconButton key={link.label} link={link} />
                ))}
              </div>
              </div>
            </TiltCard3D>
          </FadeIn>

          {/* Message form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

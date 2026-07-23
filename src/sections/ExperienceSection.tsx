import { SectionHeading } from "@/components/common/SectionHeading";
import { TimelineRow } from "@/components/common/TimelineRow";
import { EXPERIENCE_ITEMS } from "@/data/experience";

/**
 * Experience section: currently an education + certification timeline
 * (candidate is a graduating MCA student). Structured so a future job
 * entry can simply be added to the top of EXPERIENCE_ITEMS.
 */
export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading eyebrow="04. journey" title="Education & Certifications" />

        <div className="mx-auto mt-14 max-w-2xl">
          {EXPERIENCE_ITEMS.map((item, i) => (
            <TimelineRow
              key={item.id}
              item={item}
              delay={i * 0.1}
              isLast={i === EXPERIENCE_ITEMS.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

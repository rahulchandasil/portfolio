import type { ExperienceItem } from "@/types";

/**
 * As a graduating MCA student, the "journey" is currently education and
 * certification driven rather than prior job history - presented as a
 * timeline the same way work experience would be.
 */
export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "mca",
    role: "Master of Computer Applications (MCA)",
    organization: "MAKAUT, Kolkata",
    period: "2024 – 2026",
    description:
      "Postgraduate coursework covering advanced programming, database systems, and software design, applied directly to production-style MERN projects.",
    highlights: [
      "Final semester result awaited",
      "Cumulative percentage (1st–3rd semester): 67.6%",
    ],
  },
  {
    id: "mern-certification",
    role: "MERN Stack Web Development — Certification",
    organization: "EJOBINDIA, Kolkata",
    period: "Certification",
    description:
      "Hands-on training across the MongoDB, Express.js, React.js and Node.js stack, covering authentication, REST API design, and end-to-end project delivery.",
  },
  {
    id: "bcom",
    role: "Bachelor of Commerce (B.Com, General)",
    organization: "University of Calcutta",
    period: "2021",
    description:
      "Undergraduate foundation before transitioning into software development.",
    highlights: ["Percentage: 66.00%"],
  },
];

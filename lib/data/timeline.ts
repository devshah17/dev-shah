import type { TimelineMilestone } from "@/lib/types/portfolio";

/**
 * Editable career timeline entries.
 * Replace each placeholder with verified roles, dates, companies, and outcomes
 * before sharing publicly with recruiters or clients.
 */
export const timelineMilestones: TimelineMilestone[] = [
  {
    id: "present",
    period: "Current (Edit Dates)",
    title: "Software Engineer & Independent Technology Consultant",
    organization: "Your Current Role / Practice",
    type: "Consulting",
    summary:
      "Placeholder entry: describe your current full-stack engineering responsibilities, architecture ownership, and consulting engagements.",
    focusAreas: ["Next.js", "Node.js", "AI Integrations", "System Architecture"],
    isPlaceholder: true,
  },
  {
    id: "previous-role",
    period: "Prior Period (Edit Dates)",
    title: "Full Stack Software Engineer",
    organization: "Company / Team Name",
    type: "Role",
    summary:
      "Placeholder entry: summarize verified product modules built, databases operated, cloud platforms used, and team collaboration scope.",
    focusAreas: ["React", "Express.js", "MongoDB / SQL", "CI/CD & Cloud"],
    isPlaceholder: true,
  },
  {
    id: "early-build",
    period: "Earlier Period (Edit Dates)",
    title: "Software Developer & Product Builder",
    organization: "Company / Freelance / Project Name",
    type: "Milestone",
    summary:
      "Placeholder entry: highlight foundational web engineering work, key technical milestones, and core problem-solving experiences.",
    focusAreas: ["JavaScript", "REST APIs", "Responsive UI", "Docker"],
    isPlaceholder: true,
  },
  {
    id: "education",
    period: "Academic Period (Edit Years)",
    title: "Degree / Engineering Education",
    organization: "University / Institute Name",
    type: "Education",
    summary:
      "Placeholder entry: add your verified degree, specialization, institution, and graduation year.",
    focusAreas: ["Computer Science", "Algorithms", "Databases", "Web Systems"],
    isPlaceholder: true,
  },
];

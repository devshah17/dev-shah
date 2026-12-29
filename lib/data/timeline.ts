import type { TimelineMilestone } from "@/lib/types/portfolio";

/**
 * Dev: add verified company names, graduation details, and exact dates here
 * whenever you're ready to publish specific employment history.
 */
export const timelineMilestones: TimelineMilestone[] = [
  {
    id: "consulting",
    period: "Independent Practice",
    title: "Software Engineering & Technology Consulting",
    organization: "Working with Founders, Businesses & Product Teams",
    type: "Consulting",
    summary:
      "Helping clients scope digital products, design resilient software architectures, build custom full-stack web platforms, and integrate practical AI automation.",
    focusAreas: ["Product Strategy", "Next.js", "AI Integrations", "Cloud Architecture"],
    isPlaceholder: false,
  },
  {
    id: "fullstack",
    period: "Core Discipline",
    title: "End-to-End Full Stack Product Delivery",
    organization: "Frontend Experience · Backend APIs · Databases",
    type: "Role",
    summary:
      "Owning features cleanly across React and Next.js interfaces, Node.js and Express services, REST and GraphQL APIs, and both relational (SQL) and document (MongoDB, Cosmos DB) databases.",
    focusAreas: ["React", "TypeScript", "Node.js", "MongoDB & SQL"],
    isPlaceholder: false,
  },
  {
    id: "cloud",
    period: "Platform & Reliability",
    title: "Cloud Infrastructure & Delivery Automation",
    organization: "Azure · AWS · Google Cloud",
    type: "Milestone",
    summary:
      "Packaging applications reliably with Docker and building predictable CI/CD release workflows across Jenkins and Azure DevOps for calmer production updates.",
    focusAreas: ["Docker", "CI/CD", "Azure DevOps", "Cloud Hosting"],
    isPlaceholder: false,
  },
];

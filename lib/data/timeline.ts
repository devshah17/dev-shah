import type { TimelineMilestone } from "@/lib/types/portfolio";

/**
 * Verified professional journey and education timeline for Dev Shah.
 * Source: Dev_Shah_CV_Modern.docx + user-confirmed promotion (Dec 2026 – Present).
 */
export const timelineMilestones: TimelineMilestone[] = [
  {
    id: "senior-se-gateway",
    period: "Dec 2026 – Present",
    title: "Senior Software Engineer",
    organization: "Gateway Group of Companies",
    location: "Ahmedabad, India",
    type: "Role",
    summary:
      "Promoted to Senior Software Engineer at Gateway Group of Companies, continuing end-to-end ownership of full-stack architecture, technical leadership, DevOps reliability, and cross-functional mentorship.",
    highlights: [
      "Leading architecture and end-to-end feature delivery across React, Next.js, Node.js, TypeScript, and SQL/NoSQL platforms",
      "Guiding engineering standards, technical decisions, mentorship, and stakeholder communication across teams",
      "Driving DevOps ownership across Docker containerization, CI/CD automation, and production releases",
    ],
    focusAreas: [
      "Technical Leadership",
      "Architecture",
      "Full-Stack Delivery",
      "Mentorship",
      "DevOps & CI/CD",
    ],
    isCurrent: true,
    isPlaceholder: false,
  },
  {
    id: "se-gateway",
    period: "Aug 2023 – Dec 2026",
    title: "Software Engineer",
    organization: "Gateway Group of Companies",
    location: "Ahmedabad, India",
    type: "Role",
    summary:
      "Owned features end-to-end across two-sided marketplace, real-time social, and healthcare platforms while taking full ownership of deployments and CI/CD pipelines.",
    highlights: [
      "Architected and built a two-sided marketplace with AI-powered recommendations, Stripe payments, real-time chat, and Redux Toolkit — using React, Node.js, PostgreSQL, and MUI",
      "Developed a social platform with live location tracking and real-time chat via Socket.IO, delivering community features end-to-end with React, Node.js, MySQL, and Redux Toolkit",
      "Implemented responsive UI components for a healthcare platform using React, Vue.js, Ant Design, and Redux; integrated REST APIs for centralised state management",
      "Owned DevOps responsibilities: server deployment, CI/CD pipeline automation with Jenkins and Azure DevOps, and service containerisation with Docker",
    ],
    focusAreas: [
      "React & Next.js",
      "Vue.js",
      "Node.js",
      "PostgreSQL & MySQL",
      "MongoDB & Cosmos DB",
      "Socket.IO",
      "Stripe",
      "Docker & CI/CD",
    ],
    isPlaceholder: false,
  },
  {
    id: "ase-gateway",
    period: "Nov 2022 – Aug 2023",
    title: "Associate Software Engineer",
    organization: "Gateway Group of Companies",
    location: "Ahmedabad, India",
    type: "Role",
    summary:
      "Started my professional engineering journey building full-stack Q&A product features and learning collaborative delivery across Git workflows and DevOps pipelines.",
    highlights: [
      "Built core features for a Q&A web application using Node.js, React, MongoDB, and Bootstrap, covering API development, database design, and responsive UI",
      "Strengthened full-stack delivery through Git/GitHub version control and DevOps deployment pipelines, collaborating across engineering and product teams",
    ],
    focusAreas: ["React.js", "Node.js", "MongoDB", "Bootstrap", "Git & GitHub", "CI/CD"],
    isPlaceholder: false,
  },
  {
    id: "btech-mbit",
    period: "Aug 2019 – Aug 2023",
    title: "Bachelor of Engineering, Computer Engineering",
    organization: "Madhuben & Bhanubhai Patel Institute of Technology (MBIT)",
    location: "New Vidhyanagar, Anand, India",
    type: "Education",
    summary:
      "Completed undergraduate studies in Computer Engineering, building strong foundations in software engineering, data structures, databases, and computer science fundamentals.",
    highlights: [
      "Research paper presented at ICHDMAST (April 2019): applications of matrices in computer science",
    ],
    focusAreas: ["Computer Engineering", "Software Foundations", "Research (ICHDMAST)"],
    isPlaceholder: false,
  },
];

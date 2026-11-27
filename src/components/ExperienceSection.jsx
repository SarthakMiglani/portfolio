import { Briefcase, Server, Star, Users } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const experiences = [
  {
    icon: Briefcase,
    company: "Walmart Global Tech India",
    role: "Software Engineering Intern",
    date: "May 2026 – Present",
    description: [
      "Built automated validation frameworks and QA workflows in Java and Scala for large-scale internal platforms, including the Real-Time Notification Service (RDNC).",
      "Developed customer labeling pipelines in Scala that process millions of records into segmentation labels from business rules.",
      "Contributed to an AI-assisted internal hackathon solution that keeps test code, execution results and documentation in sync.",
    ],
  },
  {
    icon: Server,
    company: "Herbal Times",
    role: "Subscription Delivery Platform",
    date: "Project-based",
    description: [
      "Built a subscription and delivery backend with 16 REST API domains and a 16-table PostgreSQL schema, secured with JWT and Google OAuth role-based access.",
      "Developed an idempotent scheduled job pipeline for order freeze, generation and delivery-sheet snapshots with missed-job recovery, processing 100+ recurring orders a day.",
      "Engineered an append-only wallet ledger with row-level locking and atomic transactions to prevent balance race conditions.",
    ],
  },
  {
    icon: Star,
    company: "VinnovateIT",
    role: "Technical Committee member",
    date: "April 2025 – Present",
    description: [
      "Developed and deployed mobile applications to automate internal college processes, improving accessibility and efficiency for students.",
      "Maintained and regularly updated the club's official website to showcase ongoing projects, events, and initiatives.",
      "Led technical initiatives to streamline student services, contributing to increased engagement and reduced manual workload."
    ],
  },
  {
    icon: Users,
    company: "VinHack",
    role: "Organizer & Mentor",
    date: "September 2025",
    description: [
      "Organized and mentored participants in a national-level hackathon.",
      "Guided teams in ideation, development, and presentation of innovative tech solutions.",
      "Fostered a collaborative environment for learning and networking."
    ],
  },
];

const achievements = [
  ["Walmart Sparkplug Summer Internship Program", "Top 150 of 6000+ applicants", "2026"],
  ["Smart India Hackathon", "Finalist", "2025"],
  ["Google DSC WomenTechies", "Top 5 of 800+ teams", "2025"],
  ["Tredence InfinityAI", "Finalist among 2000+ teams", "2025"],
  ["Meta Hacker Cup", "Global rank 1322 in Round 2", "2025"],
];

export const ExperienceSection = () => (
  <section id="experience" className="section">
    <div className="container max-w-5xl">
      <SectionHeading eyebrow="Experience" title="Work and campus roles" />
      <ol className="relative ml-6 space-y-10 border-l-2 border-primary/30">
        {experiences.map(({ icon: Icon, ...exp }) => (
          <li key={exp.company} className="group relative pl-10 md:pl-12">
            <span className="absolute -left-[25px] top-4 flex h-12 w-12 items-center justify-center rounded-full border-4 border-primary/60 bg-background">
              <Icon className="h-5 w-5 text-primary" />
            </span>
            <div className="card transition-transform duration-300 group-hover:scale-[1.02]">
              <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                <h3 className="text-lg font-semibold text-primary">{exp.company}</h3>
                <p className="text-sm text-muted-foreground">{exp.date}</p>
              </div>
              <p className="mt-1 text-xl font-semibold">{exp.role}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {exp.description.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 mb-6 text-xl font-semibold">Achievements</h3>
      <ul className="grid gap-4 sm:grid-cols-2">
        {achievements.map(([title, detail, year]) => (
          <li key={title} className="card">
            <p className="text-xs text-muted-foreground">{year}</p>
            <p className="mt-2 font-semibold">{title}</p>
            <p className="mt-1 text-sm text-primary">{detail}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

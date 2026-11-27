import { Database, Layers, MonitorSmartphone, ScanLine, Tv, Workflow } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const androidSkills = [
  { icon: MonitorSmartphone, title: "UI", items: ["Kotlin", "Jetpack Compose", "XML", "Material 3", "Navigation Compose"], used: "Latch, Vakeel.ai, AyurTrace" },
  { icon: Tv, title: "TV", items: ["Compose for TV", "D-pad focus handling", "10-foot layouts", "React Native for Vega"], used: "ViewGuard, Trivia Lounge" },
  { icon: Database, title: "Data and storage", items: ["Room", "DataStore", "Coroutines and Flow", "ViewModel"], used: "ViewGuard" },
  { icon: Workflow, title: "Background and system", items: ["WorkManager", "UsageStatsManager", "Runtime permissions"], used: "ViewGuard, Vakeel.ai" },
  { icon: Layers, title: "Networking and services", items: ["Retrofit", "OkHttp", "REST APIs", "Firebase"], used: "Vakeel.ai, AyurTrace, ViewGuard, a bookstore app" },
  { icon: ScanLine, title: "Camera and on-device ML", items: ["CameraX", "ML Kit", "TensorFlow Lite"], used: "Vakeel.ai, AyurTrace, an object detection app" },
];

const otherSkills = [
  { title: "Languages", items: ["Java", "C++", "Scala", "Python", "TypeScript", "SQL"] },
  { title: "Backend", items: ["Spring Boot (REST, JWT, MVC)", "PostgreSQL", "Flyway", "Node.js", "Docker"] },
  { title: "Web", items: ["React", "HTML", "CSS"] },
  { title: "Tools", items: ["Android Studio", "IntelliJ IDEA", "VS Code", "Git", "GitHub", "Postman", "Vercel", "Linux CLI"] },
];

export const SkillsSection = () => (
  <section id="skills" className="section bg-secondary/30">
    <div className="container">
      <SectionHeading eyebrow="Skills" title="What I work with" />
      <dl className="divide-y divide-border border-y border-border">
        {otherSkills.map(({ title, items }) => (
          <div key={title} className="grid gap-1 py-4 sm:grid-cols-[160px_1fr]">
            <dt className="text-sm text-muted-foreground">{title}</dt>
            <dd>{items.join(" · ")}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-16 mb-6 text-xl font-semibold">App development</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {androidSkills.map(({ icon: Icon, title, items, used }) => (
          <div key={title} className="card flex flex-col">
            <Icon className="h-6 w-6 text-primary" />
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {items.map((item) => <span key={item} className="tag">{item}</span>)}
            </div>
            <p className="mt-auto pt-4 text-xs text-muted-foreground">Used in {used}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

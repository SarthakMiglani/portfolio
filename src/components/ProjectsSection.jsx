import { ChevronLeft, ChevronRight, Github, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { otherProjects, projects } from "@/data/projects";
import { SectionHeading } from "./SectionHeading";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectModal } from "./ProjectModal";

const apps = projects.filter((p) => p.id !== "ayurtrace");
const systems = projects.filter((p) => p.id === "ayurtrace");

const Preview = ({ project, onOpen }) => (
  <div className="rounded-2xl border border-border bg-secondary/40 p-5 sm:p-8">
    {project.frame === "phone" ? (
      <div className="flex justify-center gap-3 sm:gap-5">
        {project.shots.slice(0, 3).map((src, i) => (
          <button key={src} onClick={() => onOpen(i)} className={cn("phone w-1/3 max-w-[170px]", i === 1 ? "" : "mt-6")}>
            <img src={src} alt={`${project.title} screenshot ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
    ) : (
      <>
        <button onClick={() => onOpen(0)} className="shot aspect-video w-full">
          <img src={project.shots[0]} alt={`${project.title} screenshot 1`} loading="lazy" />
        </button>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {project.shots.slice(1, 4).map((src, i) => (
            <button key={src} onClick={() => onOpen(i + 1)} className="shot aspect-video">
              <img src={src} alt={`${project.title} screenshot ${i + 2}`} loading="lazy" />
            </button>
          ))}
        </div>
      </>
    )}
    <button onClick={() => onOpen(0)} className="mt-5 block w-full text-center text-sm text-muted-foreground hover:text-primary">
      View all {project.shots.length} screenshots
    </button>
  </div>
);

const Lightbox = ({ project, index, onChange, onClose }) => {
  const count = project.shots.length;
  const step = (d) => onChange((index + d + count) % count);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  });

  return (
    <div role="dialog" aria-modal="true" aria-label={`${project.title} screenshots`}
      className="fixed inset-0 z-[60] flex flex-col bg-black/95 p-4" onClick={onClose}>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{project.title} · {index + 1} / {count}</span>
        <button autoFocus onClick={onClose} aria-label="Close" className="p-2 hover:text-foreground"><X size={24} /></button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center gap-2" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => step(-1)} aria-label="Previous" className="p-2 hover:text-primary"><ChevronLeft size={28} /></button>
        <img src={project.shots[index]} alt={`${project.title} screenshot ${index + 1}`} className="max-h-full min-w-0 max-w-full rounded-lg object-contain" />
        <button onClick={() => step(1)} aria-label="Next" className="p-2 hover:text-primary"><ChevronRight size={28} /></button>
      </div>
    </div>
  );
};

export const ProjectsSection = () => {
  const [open, setOpen] = useState(null);
  const [detail, setDetail] = useState(null);
  const detailButton = (project) => (
    <button onClick={() => setDetail(project)} className="btn-primary text-sm">View details</button>
  );

  const renderProject = (project, i) => (
            <article key={project.id} id={project.id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <div className={cn("min-w-0", i % 2 && "lg:order-2")}>
                <Preview project={project} onOpen={(index) => setOpen({ project, index })} />
              </div>
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="chip border-primary/40 text-primary">{project.platform}</span>
                  {project.status && <span className="chip">{project.status}</span>}
                </div>
                <h3 className="mt-4 text-3xl font-semibold">
                  <button onClick={() => setDetail(project)} className="text-left hover:text-primary">{project.title}</button>
                </h3>
                <p className="mt-2 text-lg">{project.tagline}</p>
                <p className="mt-4 leading-relaxed text-muted-foreground">{project.summary}</p>
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
                {project.note && <p className="mt-5 border-l-2 border-border pl-3 text-sm text-muted-foreground">{project.note}</p>}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
                <ProjectLinks links={project.links} className="mt-6">{detailButton(project)}</ProjectLinks>
              </div>
            </article>
  );

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading eyebrow="Selected work" title="Things I've built">
          Apps, backend platforms and blockchain systems.
        </SectionHeading>

        <div className="space-y-20 md:space-y-28">
          {apps.map(renderProject)}
        </div>

        <h3 className="mt-24 mb-6 text-2xl font-semibold">Blockchain and backend</h3>
        <div className="mb-16">{systems.map(renderProject)}</div>
        <div className="grid gap-4 md:grid-cols-2">
          {otherProjects.map((project) => (
            <article key={project.title} className="card flex flex-col">
              <h4 className="font-display text-xl font-semibold">{project.title}</h4>
              <p className="mt-1 text-sm">{project.tagline}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                {project.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
              <ProjectLinks links={project.links} className="mt-auto pt-6">{detailButton(project)}</ProjectLinks>
            </article>
          ))}
        </div>

        <a href="https://github.com/SarthakMiglani?tab=repositories" target="_blank" rel="noopener noreferrer" className="btn-outline mt-20">
          <Github size={16} /> More on GitHub
        </a>
      </div>

      {detail && (
        <ProjectModal project={detail} paused={!!open} onClose={() => setDetail(null)}
          onShot={(index) => setOpen({ project: detail, index })} />
      )}
      {open && (
        <Lightbox {...open} onChange={(index) => setOpen({ ...open, index })} onClose={() => setOpen(null)} />
      )}
    </section>
  );
};

import { X } from "lucide-react";
import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { ProjectLinks } from "./ProjectLinks";

// Detail popup: screenshots on top, then the full write-up.
export const ProjectModal = ({ project, paused, onClose, onShot }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      // While a screenshot is open full screen, Escape belongs to that viewer.
      if (e.key === "Escape" && !paused) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paused, onClose]);

  const title = project.fullTitle ?? project.title;

  return (
    <div className="fixed inset-0 z-[55] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}
        className="relative max-h-full w-full max-w-5xl overflow-y-auto rounded-2xl border border-border bg-card px-5 py-14 sm:px-12">
        <button autoFocus onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:text-foreground">
          <X size={26} />
        </button>

        {project.shots && (
          <div className="mb-8 overflow-x-auto pb-3">
            <div className="mx-auto flex w-max gap-4">
              {project.shots.map((src, i) => (
                <button key={src} onClick={() => onShot(i)}
                  className={cn("shot h-56 shrink-0 sm:h-72", project.frame === "phone" ? "aspect-[393/852]" : "aspect-video")}>
                  <img src={src} alt={`${project.title} screenshot ${i + 1}`} />
                </button>
              ))}
            </div>
          </div>
        )}

        <h3 className="text-center text-2xl font-semibold text-primary sm:text-3xl">{title}</h3>
        <p className="mx-auto mt-4 max-w-3xl text-center leading-relaxed">{project.summary ?? project.tagline}</p>

        <ul className="mx-auto mt-8 max-w-3xl list-disc space-y-2 pl-5 text-muted-foreground marker:text-primary">
          {(project.details ?? project.points).map((point) => <li key={point}>{point}</li>)}
        </ul>
        {project.note && <p className="mx-auto mt-6 max-w-3xl text-sm text-muted-foreground">{project.note}</p>}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {project.stack.map((t) => (
            <span key={t} className="chip border-primary/50 text-primary">{t}</span>
          ))}
        </div>
        <ProjectLinks links={project.links} className="mt-8 justify-center" />
      </div>
    </div>
  );
};

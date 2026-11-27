import { ExternalLink, Github } from "lucide-react";
import { cn } from "@/lib/utils";

export const ProjectLinks = ({ links, className, children }) => (
  <div className={cn("flex flex-wrap gap-3", className)}>
    {children}
    {links.map((link) => (
      <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="btn-outline">
        {link.href.includes("github.com/") ? <Github size={16} /> : <ExternalLink size={16} />}
        {link.label}
      </a>
    ))}
  </div>
);

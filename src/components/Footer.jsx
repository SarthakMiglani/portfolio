import { ArrowUp } from "lucide-react";

export const Footer = () => (
  <footer className="border-t border-border py-8">
    <div className="container flex items-center justify-between text-sm text-muted-foreground">
      <p>© {new Date().getFullYear()} Sarthak Miglani</p>
      <a href="#hero" className="flex items-center gap-2 hover:text-primary">Back to top <ArrowUp size={16} /></a>
    </div>
  </footer>
);

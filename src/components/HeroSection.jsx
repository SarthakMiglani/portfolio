import { ArrowRight, Download, Github, Linkedin } from "lucide-react";

const socials = [
  { label: "GitHub", href: "https://github.com/sarthakmiglani", icon: <Github size={18} /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sarthak--miglani/", icon: <Linkedin size={18} /> },
];

export const HeroSection = () => (
  <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28">
    <div className="container grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
      <div>
        <img src="/projects/profile.jpg" alt="Sarthak Miglani" className="h-44 w-44 rounded-full border-2 border-primary/60 object-cover md:h-56 md:w-56" />
        <h1 className="mt-8 text-4xl md:text-6xl font-semibold leading-[1.08]">
          Software <span className="text-primary">engineer</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          I'm Sarthak. I build backend systems and apps, mostly with Java, Kotlin, Spring Boot and Scala.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">
            See my work <ArrowRight size={18} />
          </a>
          <a href="/resume_final.pdf" download className="btn-outline">
            <Download size={18} /> Résumé
          </a>
        </div>
        <div className="mt-8 flex gap-2">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors">
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-xl pb-32">
        <div className="rounded-xl border-4 border-secondary bg-black shadow-2xl">
          <img src="/projects/trivia/home.jpg" alt="Trivia Lounge on a TV screen" className="block w-full rounded-lg" />
        </div>
        <div className="mx-auto h-3 w-24 rounded-b-lg bg-secondary" />
        <div className="phone absolute bottom-0 left-2 w-[21%] sm:-left-6">
          <img src="/projects/latch3.png" alt="Latch on a phone" />
        </div>
        <div className="phone absolute bottom-0 right-2 w-[21%] sm:-right-6">
          <img src="/projects/vakeel1.jpeg" alt="Vakeel.ai on a phone" />
        </div>
      </div>
    </div>
  </section>
);

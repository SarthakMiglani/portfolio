import { SectionHeading } from "./SectionHeading";

export const AboutSection = () => (
  <section id="about" className="section bg-secondary/30">
    <div className="container">
      <SectionHeading eyebrow="About" title="I like building things end to end" />
      <div className="grid max-w-5xl gap-8 text-lg leading-relaxed text-muted-foreground md:grid-cols-2">
        <p>
          I'm a final-year B.Tech student in Computer Science and Engineering (Information Security) at VIT, and a software engineering intern at Walmart Global Tech India.
        </p>
        <p>
          I work with Java, Kotlin, Scala, Spring Boot and C++, and I like taking a product from its interface to the API and
          database behind it, with an eye on security and performance. I also develop apps for phones and TVs.
        </p>
      </div>
      <dl className="mt-10 grid max-w-5xl gap-4 md:grid-cols-[auto_auto_1fr]">
        {[
          ["CGPA", "8.67"],
          ["At VIT since", "Aug 2023"],
          ["Coursework", "Data Structures & Algorithms, Operating Systems, OOP, Computer Networks, Computer Architecture, Cloud Architecture Design (AWS)"],
        ].map(([term, value]) => (
          <div key={term} className="card">
            <dt className="text-xs text-muted-foreground">{term}</dt>
            <dd className="mt-2">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

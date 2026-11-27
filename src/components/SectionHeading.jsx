export const SectionHeading = ({ eyebrow, title, children }) => (
  <div className="mb-12 max-w-2xl">
    <p className="eyebrow">{eyebrow}</p>
    <h2 className="mt-3 text-3xl md:text-4xl font-semibold">{title}</h2>
    {children && <p className="mt-4 text-muted-foreground leading-relaxed">{children}</p>}
  </div>
);

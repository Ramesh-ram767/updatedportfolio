export function SectionHeading({ index, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`mb-10 flex max-w-5xl flex-col gap-3 sm:mb-12 ${alignment}`}>
      {index ? (
        <span className="font-mono text-sm font-semibold tracking-[0.18em] text-[var(--accent-secondary)]">
          {index}
        </span>
      ) : null}
      <h2 className="font-section-heading text-[clamp(2.6rem,7.2vw,3.75rem)] font-bold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-[4.5rem] lg:text-[5.25rem]">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-[var(--text-secondary)]">{description}</p>
      ) : null}
    </div>
  );
}

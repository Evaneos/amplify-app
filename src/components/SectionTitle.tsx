interface SectionTitleProps {
  title: string;
  intro?: string;
  className?: string;
}

export function SectionTitle({ title, intro, className = '' }: SectionTitleProps) {
  return (
    <>
      <h2 className={`big-section-title ${className}`}>{title}</h2>
      {intro && <p className={`section-intro ${className}`}>{intro}</p>}
    </>
  );
}

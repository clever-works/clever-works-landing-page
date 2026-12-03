import { ArrowUpRight } from "lucide-react";
import { ArabicCaption } from "@/components/ornaments/arabic";
import { dictionaries, type Locale } from "@/lib/i18n";

export function Tech({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].tech;
  return (
    <section className="tech-section"><div className="tech-inner section"><div className="tech-copy" data-reveal><p className="section-label"><span>04</span> {t.label}{t.caption && <ArabicCaption className="label-arabic">{t.caption}</ArabicCaption>}</p><h2>{t.h2a}<br /><span className="gradient-text">{t.h2b}</span></h2><p>{t.copy}</p></div><div className="tech-grid" data-reveal>{["React", "TypeScript", "JavaScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Figma", "AWS"].map((tech, i) => <div className="tech-item" key={tech} style={{ "--delay": `${i * 55}ms` } as React.CSSProperties}><span className={`tech-symbol tech-${i}`}>{["◉", "TS", "JS", "≈", "⬡", "◉", "F", "aws"][i]}</span><span>{tech}</span><ArrowUpRight size={13} /></div>)}</div></div></section>
  );
}

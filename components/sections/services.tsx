import { ArrowRight, ArrowUpRight, Code2, Layers3, Palette, ScanLine, Smartphone, Workflow } from "lucide-react";
import { ArabicCaption } from "@/components/ornaments/arabic";
import { dictionaries, type Locale } from "@/lib/i18n";

const icons = [Code2, Smartphone, Palette, Layers3, Workflow, ScanLine];

export function Services({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].services;
  return (
    <section className="section services-section" id="services">
      <div className="section-heading" data-reveal><div><p className="section-label"><span>01</span> {t.label}{t.caption && <ArabicCaption className="label-arabic">{t.caption}</ArabicCaption>}</p><h2>{t.h2a}<br />{t.h2b}<span className="gradient-text">{t.h2c}</span></h2></div><p className="section-intro">{t.intro}</p></div>
      <div className="services-grid">{t.items.map(({ title, text, tags }, index) => { const Icon = icons[index]; const n = String(index + 1).padStart(2, "0"); return <article className="service-card" data-reveal key={n} style={{ "--delay": `${index * 75}ms` } as React.CSSProperties}><div className="service-top"><span className="service-icon"><Icon size={19} strokeWidth={1.5} /></span><span className="service-number">{n}</span></div><h3>{title}</h3><p>{text}</p><div className="service-bottom"><span>{tags}</span><ArrowUpRight size={16} /></div></article>; })}</div>
      <a className="inline-cta" href="#contact">{t.ctaA}<span>{t.ctaB} <ArrowRight size={15} /></span></a>
    </section>
  );
}

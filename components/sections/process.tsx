import { ArrowUpRight } from "lucide-react";
import { ArabicCaption } from "@/components/ornaments/arabic";
import { dictionaries, type Locale } from "@/lib/i18n";

export function Process({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].process;
  return (
    <section className="section process-section" id="process"><div className="section-heading" data-reveal><div><p className="section-label"><span>05</span> {t.label}{t.caption && <ArabicCaption className="label-arabic">{t.caption}</ArabicCaption>}</p><h2>{t.h2a}<br />{t.h2b}<span className="gradient-text">{t.h2c}</span></h2></div><p className="section-intro">{t.intro}</p></div><div className="process-list">{t.steps.map((step, i) => { const n = String(i + 1).padStart(2, "0"); return <article className="process-step" data-reveal key={n} style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}><span className="process-number">{n}</span><span className="process-marker"><i /></span><div><h3>{step.title}</h3><p>{step.text}</p></div><ArrowUpRight size={17} className="step-arrow" /></article>; })}</div></section>
  );
}

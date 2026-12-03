import { ArrowUpRight } from "lucide-react";
import { ArabicCaption, EightPointStar } from "@/components/ornaments/arabic";
import { dictionaries, type Locale } from "@/lib/i18n";

export function AboutBand({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].about;
  return (
    <section className="about-band"><div className="arabesque-pattern" aria-hidden="true" /><div className="about-inner" data-reveal><span className="about-asterisk"><EightPointStar size={40} /></span><div><p className="section-label">{t.label}{t.caption && <ArabicCaption className="label-arabic">{t.caption}</ArabicCaption>}</p><h2>{t.h2a}<br /><span className="gradient-text">{t.h2b}</span></h2><p>{t.copy}</p></div><a href="#contact" className="round-link" aria-label={t.aria}><ArrowUpRight /></a></div></section>
  );
}

import { ArrowUpRight } from "lucide-react";
import { EightPointStar } from "@/components/ornaments/arabic";
import { dictionaries, type Locale } from "@/lib/i18n";

export function Cta({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].cta;
  return (
    <section className="cta-section"><div className="cta-glow" /><div className="arabesque-pattern" aria-hidden="true" /><div className="cta-inner" data-reveal><p className="section-label"><EightPointStar className="label-star" /> {t.label}</p><h2>{t.h2a}<br /><span className="gradient-text">{t.h2b}</span></h2><p>{t.copy}</p><a className="button button-primary" href="#contact">{t.button} <ArrowUpRight size={17} /></a><span className="cta-footnote">{t.foot}</span></div><div className="cta-orbit orbit-c" /><div className="cta-orbit orbit-d" /></section>
  );
}

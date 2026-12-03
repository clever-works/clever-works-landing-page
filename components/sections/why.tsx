import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { ArabicCaption } from "@/components/ornaments/arabic";
import { dictionaries, type Locale } from "@/lib/i18n";

export function Why({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].why;
  return (
    <section className="why-section" id="about"><div className="why-inner section"><div className="why-art" data-reveal><div className="art-glow" /><div className="art-ring art-ring-one" /><div className="art-ring art-ring-two" /><div className="art-ring art-ring-three" /><div className="art-cross cross-one">✳</div><div className="art-cross cross-two">✳</div><div className="art-main"><span className="art-main-top">{t.artTop}</span><div className="art-spark"><Sparkles size={28} strokeWidth={1.2} /></div><span className="art-main-bottom">{t.artBottom} <ArrowUpRight size={13} /></span></div><div className="art-note note-top"><span className="note-symbol">↗</span><span><small>{t.note1s}</small><b>{t.note1b}</b></span></div><div className="art-note note-bottom"><span className="note-check">✓</span><span><small>{t.note2s}</small><b>{t.note2b}</b></span></div><span className="art-corner">CW / 2026</span></div><div className="why-copy" data-reveal><p className="section-label"><span>02</span> {t.label}{t.caption && <ArabicCaption className="label-arabic">{t.caption}</ArabicCaption>}</p><h2>{t.h2a}<br /><span className="gradient-text">{t.h2b}</span><br />{t.h2c}</h2><p>{t.copy}</p><ul className="benefits">{t.benefits.map((b) => <li key={b}><span>↗</span> {b}</li>)}</ul><a className="text-link" href="#process">{t.link} <ArrowRight size={15} /></a></div></div></section>
  );
}

import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { ArabicCaption, EightPointStar } from "@/components/ornaments/arabic";
import { dictionaries, type Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].footer;
  return (
    <footer className="site-footer"><div className="arabesque-pattern" aria-hidden="true" /><div className="footer-main"><div className="footer-brand"><span className="footer-logo-wrap"><img className="footer-logo-img" src="/clever-works-logo-light.svg" alt="Clevers Work" width={917} height={340} loading="lazy" /></span><span className="footer-eyebrow">{t.eyebrow}</span><p>{t.a}<br /><span>{t.b}</span></p>{t.arabicTagline && <ArabicCaption className="footer-arabic">نبني الأفكار <EightPointStar size={10} /> نصنع الأثر</ArabicCaption>}</div><nav className="footer-links footer-navigation" aria-label={t.explore}><span>{t.explore}</span><a href="#services">{t.services}</a><a href="#about">{t.about}</a><a href="#work">{t.work}</a><a href="#process">{t.process}</a></nav><div className="footer-links footer-contact"><span>{t.talk}</span><a href="#contact">{t.start} <ArrowUpRight size={13} /></a><a href="mailto:cleverworksinfo@gmail.com">cleverworksinfo@gmail.com <ArrowUpRight size={13} /></a><a href="tel:+919566072823"><bdi>9566072823</bdi> <ArrowUpRight size={13} /></a></div></div><div className="footer-bottom"><span>{t.rights}</span><span className="footer-bottom-mid"><EightPointStar size={9} /> {t.tagline}</span><a href="#home" className="footer-back-top">{t.top} <MoveUpRight size={12} /></a></div></footer>
  );
}

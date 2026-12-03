import { ArrowDownRight, ArrowRight, ArrowUpRight, Asterisk, Braces, Smartphone } from "lucide-react";
import { ScrollCue } from "@/components/interactions/scroll-cue";
import { StarDivider } from "@/components/ornaments/arabic";
import { dictionaries, type Locale } from "@/lib/i18n";

export function Hero({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].hero;
  return (
    <section className="hero" id="home">
      <div className="hero-noise" aria-hidden="true" /><div className="hero-orb orb-one" aria-hidden="true" /><div className="hero-orb orb-two" aria-hidden="true" />
      <div className="hero-blessing"><p className="bismillah" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>{t.translation && <p className="translation">{t.translation}</p>}<StarDivider className="blessing-divider" /></div>
      <div className="hero-content">
        <div className="hero-eyebrow"><span className="eyebrow-line" /> {t.eyebrow}</div>
        <h1>{t.h1a}<br />{t.h1b}<span className="gradient-text">{t.h1c}<br className="mobile-break" />{t.h1d}</span></h1>
        <p className="hero-copy">{t.copy}</p>
        <div className="hero-actions"><a className="button button-primary" href="#contact">{t.primary} <ArrowUpRight size={17} /></a><a className="button button-quiet" href="#work">{t.secondary} <ArrowDownRight size={17} /></a></div>
        <p className="hero-motto"><span>{t.motto[0]}</span><i /> <span>{t.motto[1]}</span><i /> <span>{t.motto[2]}</span></p>
      </div>
      <div className="hero-visual" aria-label={t.visualAria}>
        <div className="visual-grid" />
        <div className="orbit orbit-a" /><div className="orbit orbit-b" />
        <div className="float-chip chip-code"><span className="chip-icon"><Braces size={16} /></span><span><small>{t.chip1s}</small><b>{t.chip1b}</b></span><span className="chip-live" /></div>
        <div className="float-chip chip-speed"><span className="speed-gauge"><span>⚡</span></span><span><small>{t.chip2s}</small><b>{t.chip2b}</b></span></div>
        <div className="product-window"><div className="window-bar"><span className="window-dots"><i /><i /><i /></span><span className="window-address">your-next-big-thing.com</span><span className="window-menu">···</span></div><div className="window-body"><div className="mock-nav"><span className="mock-logo"><i /> studio.</span><span className="mock-links">{t.mockLinks[0]} &nbsp;&nbsp; {t.mockLinks[1]} &nbsp;&nbsp; <b>{t.mockLinks[2]}</b></span></div><div className="mock-main"><span className="mock-kicker"><i /> {t.mockKicker}</span><div className="mock-title">{t.mockTitleA}<br />{t.mockTitleB}<em>{t.mockTitleC}</em></div><p>{t.mockCopyA}<br />{t.mockCopyB}</p><span className="mock-button">{t.mockButton} <ArrowRight size={12} /></span></div><div className="mock-decoration"><span className="deco-core"><Asterisk size={46} strokeWidth={1.3} /></span><span className="deco-ring ring-1" /><span className="deco-ring ring-2" /><span className="deco-star">✳</span></div><div className="mock-footer"><span>{t.mockFootA}</span><span>{t.mockFootB}</span></div></div><div className="window-base" /></div>
        <div className="float-chip chip-mobile"><span className="mobile-symbol"><Smartphone size={16} /></span><span><small>{t.chip3s}</small><b>{t.chip3b}</b></span></div>
        <div className="visual-caption"><span className="caption-dot" /> {t.caption}</div>
      </div>
      <ScrollCue label={t.scroll} aria={t.scrollAria} />
    </section>
  );
}

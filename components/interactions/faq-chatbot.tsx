"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle, RotateCcw, X } from "lucide-react";
import { dictionaries, type Locale } from "@/lib/i18n";


export function FAQChatbot({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].faq;
  const faqItems = t.items;
  const [open, setOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);
  return <>
    {open && <section className="faq-chat" role="dialog" aria-label={t.dialog}>
      <div className="faq-chat-head"><span className="faq-avatar"><MessageCircle size={17} /></span><div><strong>{locale === "ar" ? "كليفرز ورك" : "Clevers Work"}</strong><small><i /> {t.assistant}</small></div><button type="button" className="faq-close" aria-label={t.close} onClick={() => setOpen(false)}><X size={18} /></button></div>
      <div className="faq-chat-body"><p className="faq-welcome">{t.welcome}</p>
        {activeFaq !== null && <div className="faq-answer" aria-live="polite"><span>{faqItems[activeFaq].question}</span><p>{faqItems[activeFaq].answer}</p>{activeFaq === 8 ? <div className="faq-contact-links"><a href="mailto:cleverworksinfo@gmail.com">cleverworksinfo@gmail.com <ArrowUpRight size={13} /></a><a href="tel:+919566072823"><bdi>9566072823</bdi> <ArrowUpRight size={13} /></a></div> : <a href="#contact" onClick={() => setOpen(false)}>{t.tell} <ArrowUpRight size={13} /></a>}</div>}
        <p className="faq-prompt">{activeFaq === null ? t.pick : t.more}</p>
        <div className="faq-options">{faqItems.map((item, index) => <button type="button" key={item.question} onClick={() => setActiveFaq(index)}>{item.question}<ArrowUpRight size={13} /></button>)}</div>
        {activeFaq !== null && <button className="faq-reset" type="button" onClick={() => setActiveFaq(null)}><RotateCcw size={12} /> {t.back}</button>}
      </div>
      <div className="faq-chat-foot">{t.foot}</div>
    </section>}
    <button className={`faq-launcher ${open ? "faq-launcher-open" : ""}`} type="button" aria-expanded={open} aria-label={open ? t.close : t.open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <><MessageCircle size={19} /><span>{t.launcher}</span></>}</button>
  </>;
}

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { InquiryForm } from "@/components/interactions/inquiry-form";
import { ArabicCaption } from "@/components/ornaments/arabic";
import { dictionaries, type Locale } from "@/lib/i18n";

export function Contact({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].contact;
  return (
    <section className="contact-section section" id="contact"><div className="contact-copy" data-reveal><p className="section-label"><span>06</span> {t.label}{t.caption && <ArabicCaption className="label-arabic">{t.caption}</ArabicCaption>}</p><h2>{t.h2a}<br />{t.h2b}<span className="gradient-text">{t.h2c}</span></h2><p>{t.copy}</p><a className="contact-email contact-detail" href="mailto:cleverworksinfo@gmail.com">cleverworksinfo@gmail.com <ArrowUpRight size={16} /></a><a className="contact-email contact-detail" href="tel:+919566072823"><bdi>9566072823</bdi> <ArrowUpRight size={16} /></a><div className="contact-aside"><span className="status-dot" /> {t.status}</div></div><div className="form-panel" data-reveal><div className="form-panel-heading"><div><h3>{t.formTitle}</h3><p>{t.formSub}</p></div><span className="form-mark"><ArrowDownRight size={19} /></span></div><InquiryForm locale={locale} /></div></section>
  );
}

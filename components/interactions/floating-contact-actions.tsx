import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { dictionaries, type Locale } from "@/lib/i18n";

export function FloatingContactActions({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].floating;
  return <nav className="floating-actions" aria-label={t.aria}>
    <a className="floating-action action-top" href="#home" aria-label={t.top} title={t.top}><ArrowUp size={19} /></a>
    <a className="floating-action action-whatsapp" href="https://wa.me/919566072823" target="_blank" rel="noopener noreferrer" aria-label={t.whatsapp} title="WhatsApp"><MessageCircle size={21} /></a>
    <a className="floating-action action-phone" href="tel:+919566072823" aria-label={t.call} title={t.callTitle}><Phone size={19} /></a>
  </nav>;
}

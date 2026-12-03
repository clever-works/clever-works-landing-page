import { ArrowDownRight } from "lucide-react";
import { dictionaries, type Locale } from "@/lib/i18n";

export function IntroStrip({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].intro;
  return (
    <section className="intro-strip" aria-label={t.aria}><p>{t.a}<span>{t.b}</span></p><div className="intro-side"><span>{t.side}</span><ArrowDownRight size={19} /></div></section>
  );
}

import { FAQChatbot } from "@/components/interactions/faq-chatbot";
import { FloatingContactActions } from "@/components/interactions/floating-contact-actions";
import { Header } from "@/components/interactions/header";
import { AboutBand } from "@/components/sections/about-band";
import { Contact } from "@/components/sections/contact";
import { Cta } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { IntroStrip } from "@/components/sections/intro-strip";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Tech } from "@/components/sections/tech";
import { Why } from "@/components/sections/why";
import { Work } from "@/components/sections/work";
import type { Locale } from "@/lib/i18n";

export function HomePage({ locale }: { locale: Locale }) {
  return <>
    <Header locale={locale} />
    <main>
      <Hero locale={locale} />
      <IntroStrip locale={locale} />
      <Services locale={locale} />
      <Why locale={locale} />
      <Work locale={locale} />
      <Tech locale={locale} />
      <Process locale={locale} />
      <AboutBand locale={locale} />
      <Cta locale={locale} />
      <Contact locale={locale} />
    </main>
    <Footer locale={locale} />
    <FAQChatbot locale={locale} />
    <FloatingContactActions locale={locale} />
  </>;
}

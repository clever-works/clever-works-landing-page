import type { Metadata, Viewport } from "next";
import { Amiri, DM_Mono, DM_Sans, Space_Grotesk, Tajawal } from "next/font/google";
import { MotionEffects } from "@/components/interactions/motion-effects";
import { dictionaries, type Locale } from "@/lib/i18n";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://cleverworks.co";

// Fonts are self-hosted by next/font at build time, so there is no render-blocking request to Google Fonts.
// The CSS variables feed --sans / --mono / --display (and the Arabic text) in globals.css.
const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-dm-sans" });
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--font-dm-mono" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-space-grotesk" });
const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], display: "swap", preload: false, variable: "--font-amiri" });
const tajawal = Tajawal({ subsets: ["arabic"], weight: ["400", "500", "700", "800"], display: "swap", variable: "--font-tajawal" });
const fontVariables = [dmSans.variable, dmMono.variable, spaceGrotesk.variable, amiri.variable, tajawal.variable].join(" ");

const copy = {
  en: {
    title: "Clevers Work | Web Development & Digital Solutions",
    description: "Clevers Work creates modern websites, mobile apps, e-commerce platforms, and digital experiences to help businesses grow.",
    social: "Building Ideas. Creating Impact. Thoughtful websites, apps, and digital experiences for ambitious businesses.",
    template: "%s | Clevers Work",
    ogLocale: "en_US",
    keywords: ["web development", "website design", "mobile app development", "UI/UX design", "e-commerce development", "custom web applications", "website redesign", "digital agency"],
  },
  ar: {
    title: "كليفرز ورك | تطوير المواقع والحلول الرقمية",
    description: "كليفرز ورك تصمّم وتطوّر مواقع إلكترونية حديثة وتطبيقات جوّال ومتاجر إلكترونية وتجارب رقمية تساعد الأعمال على النمو.",
    social: "نبني الأفكار. نصنع الأثر. مواقع وتطبيقات وتجارب رقمية مدروسة للأعمال الطموحة.",
    template: "%s | كليفرز ورك",
    ogLocale: "ar_AR",
    keywords: ["تطوير المواقع", "تصميم المواقع", "تطوير تطبيقات الجوال", "تصميم واجهات المستخدم", "تطوير المتاجر الإلكترونية", "تطبيقات ويب مخصصة", "إعادة تصميم المواقع", "وكالة رقمية"],
  },
};

const paths: Record<Locale, string> = { en: "/", ar: "/ar" };

export function buildMetadata(locale: Locale): Metadata {
  const c = copy[locale];
  const url = locale === "en" ? siteUrl : `${siteUrl}/ar`;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: c.title, template: c.template },
    description: c.description,
    applicationName: "Clevers Work",
    keywords: c.keywords,
    authors: [{ name: "Clevers Work", url: siteUrl }],
    creator: "Clevers Work",
    publisher: "Clevers Work",
    category: "technology",
    formatDetection: { telephone: true, email: true, address: false },
    alternates: { canonical: paths[locale], languages: { en: "/", ar: "/ar", "x-default": "/" } },
    openGraph: { type: "website", locale: c.ogLocale, alternateLocale: locale === "en" ? ["ar_AR"] : ["en_US"], url, siteName: "Clevers Work", title: c.title, description: c.social },
    twitter: { card: "summary_large_image", title: c.title, description: c.social },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#102c36" };

export function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const dir = dictionaries[locale].dir;
  const url = locale === "en" ? siteUrl : `${siteUrl}/ar`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Clevers Work",
        alternateName: "كليفرز ورك",
        url: siteUrl,
        logo: `${siteUrl}/clever-works-icon.png`,
        image: `${siteUrl}/opengraph-image`,
        slogan: "Building Ideas. Creating Impact.",
        description: "Digital agency creating websites, mobile apps, e-commerce platforms, and digital experiences.",
        email: "cleverworksinfo@gmail.com",
        telephone: "+919566072823",
        contactPoint: { "@type": "ContactPoint", contactType: "customer service", email: "cleverworksinfo@gmail.com", telephone: "+919566072823", availableLanguage: ["English", "Arabic"] },
        knowsAbout: ["Web development", "Mobile app development", "UI/UX design", "E-commerce development", "Custom web applications", "Website redesign and maintenance"],
      },
      { "@type": "WebSite", "@id": `${url}#website`, url, name: locale === "en" ? "Clevers Work" : "كليفرز ورك", inLanguage: locale, publisher: { "@id": `${siteUrl}/#organization` } },
    ],
  };
  // Runs before first paint so a saved light theme never flashes dark on refresh.
  const themeScript = `try{var t=localStorage.getItem("clever-works-theme");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}`;
  return <html lang={locale} dir={dir} className={fontVariables} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />{children}<MotionEffects /></body></html>;
}

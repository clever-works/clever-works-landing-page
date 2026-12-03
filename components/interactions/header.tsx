"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Languages, Menu, Moon, Sun, X } from "lucide-react";
import { dictionaries, type Locale } from "@/lib/i18n";

const links = ["services", "about", "process", "contact"] as const;

export function Header({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].nav;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    // The inline script in layout.tsx has already applied the saved theme before paint;
    // just sync the toggle icon with it.
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const apply = () => { document.documentElement.dataset.theme = nextTheme; };
    // Cross-fade between themes where the browser supports view transitions.
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) doc.startViewTransition(apply);
    else apply();
    window.localStorage.setItem("clever-works-theme", nextTheme);
    setTheme(nextTheme);
  };

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a className="brand-logo" href="#home" aria-label={t.logoAlt}><Image src="/clever-works-icon.png" alt={t.logoAlt} width={1020} height={1020} sizes="64px" priority /></a>
      <nav className={open ? "main-nav nav-open" : "main-nav"} aria-label={t.main}>
        {links.map((link) => <a key={link} href={`#${link}`} onClick={() => setOpen(false)}>{t[link]}</a>)}
        <a className="mobile-nav-cta" href="#contact" onClick={() => setOpen(false)}>{t.talk} <ArrowUpRight size={16} /></a>
      </nav>
      <a className="lang-switch" href={t.switchHref} hrefLang={t.switchLang} lang={t.switchLang} aria-label={t.switchAria} title={t.switchAria}><Languages size={15} /><span>{t.switchLabel}</span></a>
      <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={theme === "dark" ? t.toLight : t.toDark} title={theme === "dark" ? t.toLight : t.toDark}>{theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}</button>
      <a className="header-cta" href="#contact">{t.talk} <ArrowUpRight size={16} /></a>
      <button className="menu-toggle" type="button" aria-label={open ? t.closeNav : t.openNav} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </header>
  );
}

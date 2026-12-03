"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { dictionaries, type Locale } from "@/lib/i18n";

// Submissions go to Netlify Forms. Netlify registers the form from public/__forms.html at deploy time,
// so the form name and field names here must match that file.
const FORM_NAME = "project-inquiry";

type Status = "idle" | "sending" | "sent" | "error";

export function InquiryForm({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].form;
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const body = new URLSearchParams();
      new FormData(form).forEach((value, key) => body.append(key, String(value)));
      const response = await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
      if (!response.ok) throw new Error(`Form submission failed: ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return status === "sent" ? (
    <div className="form-success" role="status"><span className="success-icon">✓</span><h3>{t.thanks}</h3><p>{t.thanksCopy}</p><button type="button" className="text-link" onClick={() => setStatus("idle")}>{t.another} <ArrowRight size={15} /></button></div>
  ) : (
    <form className="inquiry-form" name={FORM_NAME} method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit}>
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <p className="form-honeypot" aria-hidden="true"><label>{t.honeypot}<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <label>{t.name}<input name="name" autoComplete="name" placeholder={t.namePh} required /></label>
      <label>{t.email}<input name="email" type="email" autoComplete="email" placeholder={t.emailPh} dir="ltr" required /></label>
      <label>{t.need}<select name="service" defaultValue="" required><option value="" disabled>{t.select}</option>{t.options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <label className="full-field">{t.project}<textarea name="project" rows={3} placeholder={t.projectPh} required /></label>
      <button className="button button-primary form-submit" type="submit" disabled={status === "sending"} aria-busy={status === "sending"}>{status === "sending" ? t.sending : <>{t.send} <ArrowUpRight size={16} /></>}</button>
      {status === "error"
        ? <p className="form-note form-error" role="alert">{t.error}<a href="mailto:cleverworksinfo@gmail.com">cleverworksinfo@gmail.com</a>.</p>
        : <p className="form-note">{t.note}</p>}
    </form>
  );
}

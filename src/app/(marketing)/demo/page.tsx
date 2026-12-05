import type { Metadata } from "next";
import ContactForm from "./ContactForm";
export const metadata: Metadata = { title: "Book a demo" };
export default function Page() {
  return (<section className="py-20"><div className="container-x grid gap-14 md:grid-cols-[1fr_1fr]">
    <div><div className="eyebrow mb-4">book a demo</div><h1 className="h-display text-[40px] md:text-[56px]">See TalentSeekr on your own roles</h1><p className="lead mt-5 max-w-[480px]">Tell us a little about your hiring and we’ll walk through search, outreach and agents using a live req of yours.</p>
      <ul className="mt-8 space-y-3 text-[15.5px] text-muted">{["30-minute personalised walkthrough", "Help choosing the right plan", "ATS / CRM integration questions answered", "Support and partnership enquiries welcome"].map((t) => <li key={t} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand" />{t}</li>)}</ul></div>
    <ContactForm /></div></section>);
}

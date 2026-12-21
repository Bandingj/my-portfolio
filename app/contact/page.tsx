import { ArrowUpRight, Linkedin, Mail, MapPin } from "lucide-react";
import { CopyEmail } from "@/components/copy-email";
import { ContactForm } from "@/components/contact-form";
import { ResumeLink, SectionIntro } from "@/components/content";
import { contactConfiguration } from "@/lib/contact";
import { person } from "@/lib/portfolio";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Contact", "Contact Banding Drammeh Jawara about cloud infrastructure, platform engineering and DevOps roles.", "/contact");

export default function ContactPage() {
  return <section className="shell page-section">
    <SectionIntro title="Get in touch"><p>Reach out about a Cloud & DevOps role, an AWS project or a platform engineering conversation.</p></SectionIntro>
    <div className="contact-layout">
      <div className="contact-methods">
        <a href={`mailto:${person.email}`}><Mail aria-hidden /><div><strong>Email</strong><span>{person.email}</span></div><ArrowUpRight size={16} aria-hidden /></a>
        <a href={person.linkedin} rel="noreferrer" target="_blank"><Linkedin aria-hidden /><div><strong>LinkedIn</strong><span>{person.name}</span></div><ArrowUpRight size={16} aria-hidden /></a>
        <div className="location"><MapPin aria-hidden /><div><strong>Based in Germany</strong><span>English & German (C1)</span></div></div>
        <CopyEmail email={person.email} />
        <ResumeLink />
      </div>
      <ContactForm directDelivery={Boolean(contactConfiguration())} />
    </div>
  </section>;
}

import Image from "next/image";
import { Award, ChevronDown, GraduationCap, Languages } from "lucide-react";
import { ResumeLink, SectionIntro } from "@/components/content";
import { certifications, person, positions } from "@/lib/portfolio";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("About", "Career history, education and cloud certifications for Banding Drammeh Jawara.", "/about");

export default function AboutPage() {
  return <div className="shell page-section">
    <div className="about-intro">
      <div>
        <SectionIntro label={person.title} title="About me"><p>I’m Banding Drammeh Jawara, a cloud engineer based in Germany. Over 6+ years at codecentric AG, Olam and MTN, I’ve focused on AWS infrastructure, repeatable deployments and multi-account security.</p></SectionIntro>
        <ResumeLink />
      </div>
      <div className="about-photo"><Image src="/portrait-card.webp" alt={person.name} fill unoptimized loading="lazy" /></div>
    </div>
    <section className="about-section" id="experience">
      <h2>Career history</h2>
      <div className="career">
        {positions.map((position, index) => <details key={position.employer} open={index === 0}>
          <summary>
            <div className="career-date">{position.dates}</div>
            <div><h3>{position.role}</h3><span>{position.employer}</span></div>
            <ChevronDown size={20} aria-hidden />
          </summary>
          <ul>{position.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        </details>)}
      </div>
    </section>
    <section className="about-section" id="credentials">
      <h2>Certifications</h2>
      <ul className="credentials">
        {certifications.map(({ name, issuer }) => <li key={name}><Award aria-hidden /><div><strong>{name}</strong><span>{issuer}</span></div></li>)}
      </ul>
      <div className="about-facts">
        <div><GraduationCap aria-hidden /><div><strong>B.Sc. Computer Science</strong><span>2015–2020</span></div></div>
        <div><Languages aria-hidden /><div><strong>Languages</strong><span>English (fluent) and German (C1)</span></div></div>
      </div>
    </section>
  </div>;
}

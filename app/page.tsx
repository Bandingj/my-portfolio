import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Capabilities, ProjectCard, ResumeLink } from "@/components/content";
import type { CSSProperties } from "react";
import { person, projects } from "@/lib/portfolio";
import { siteUrl } from "@/lib/seo";

const metrics = [
  { value: 6, display: "6+", label: "Years in cloud and DevOps" },
  { value: 30, display: "30%", label: "Less manual deployment time" },
  { value: 20, display: "20%", label: "Fewer critical security findings" },
  { value: 50, display: "≈50%", label: "Shorter release cycles" },
];

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: person.title,
    sameAs: [person.linkedin],
    ...(siteUrl ? { url: siteUrl, image: `${siteUrl}/portrait.jpg` } : {}),
    knowsAbout: ["Amazon Web Services", "Terraform", "Kubernetes", "Cloud Security", "CI/CD"],
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <div className="hero-band">
      <section className="shell hero" aria-labelledby="home-title">
        <div className="hero-enter">
          <p className="eyebrow hero-label"><span className="status-dot" /> Banding Drammeh Jawara</p>
          <h1 id="home-title">Cloud &amp; DevOps<br className="desktop-break" /> engineering<span>.</span></h1>
          <p className="hero-copy">I build AWS environments with Terraform, automate releases and secure multi-account platforms. I have 6+ years of cloud engineering experience across codecentric AG, Olam and MTN.</p>
          <div className="hero-actions">
            <Link prefetch={false} href="/work" className="button primary">Explore my work <ArrowRight size={19} aria-hidden /></Link>
            <ResumeLink className="hero-resume" />
          </div>
        </div>
        <figure className="portrait-frame">
          <div className="portrait-image"><Image src="/portrait-card.webp" alt="Banding Drammeh Jawara" fill unoptimized fetchPriority="high" loading="eager" /></div>
          <figcaption><MapPin size={16} aria-hidden /> Based in Germany <span>EN / DE</span></figcaption>
        </figure>
      </section>
      <dl className="shell metrics">
        {metrics.map((metric) => <div key={metric.label}>
          <dt><span className="sr-only">{metric.display}</span><span className="count-up" data-prefix={metric.display.startsWith("≈") ? "≈" : ""} data-suffix={metric.display.slice(-1)} style={{ "--metric-end": metric.value } as CSSProperties} aria-hidden="true"><span>{metric.display}</span></span></dt><dd>{metric.label}</dd>
        </div>)}
      </dl>
    </div>
    <section className="shell section" id="work">
      <div className="section-top">
        <div><p className="eyebrow">Case studies</p><h2>Selected work</h2></div>
        <Link prefetch={false} href="/work" className="text-link">View all projects <ArrowRight size={18} aria-hidden /></Link>
      </div>
      <div className="project-grid">
        {projects.slice(0, 3).map((project) => <ProjectCard heading="h3" key={project.slug} project={project} />)}
      </div>
    </section>
    <section className="section expertise-band" id="expertise">
      <div className="shell">
        <div className="section-top"><div><p className="eyebrow">Expertise</p><h2>From provisioning to production</h2></div>
          <Link prefetch={false} href="/expertise" className="text-link">See skills & tools <ArrowRight size={18} aria-hidden /></Link>
        </div>
        <Capabilities compact />
      </div>
    </section>
    <div className="shell section home-links">
      <section id="experience">
        <p className="eyebrow" id="credentials">About</p><h2>Experience &amp; certifications</h2>
        <p>My career history at codecentric AG, Olam and MTN, plus my AWS and Terraform credentials.</p>
        <Link prefetch={false} className="text-link" href="/about">View career history <ArrowRight size={17} aria-hidden /></Link>
      </section>
      <section id="contact">
        <p className="eyebrow">Contact</p><h2>Get in touch</h2>
        <p>Reach out about cloud infrastructure, platform engineering or DevOps roles.</p>
        <Link prefetch={false} className="text-link" href="/contact">Contact me <ArrowRight size={17} aria-hidden /></Link>
      </section>
    </div>
  </>;
}

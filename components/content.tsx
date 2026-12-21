import Link from "next/link";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Box, Cloud, Code2, GitPullRequest, Layers3, LineChart, MapPin, ShieldCheck, Workflow } from "lucide-react";
import { capabilities, person, type Project } from "@/lib/portfolio";
import { SkillFilter } from "@/components/skill-filter";
import type { ReactNode } from "react";

const icons = { infrastructure: Cloud, delivery: GitPullRequest, containers: Box, security: ShieldCheck, monitoring: LineChart, automation: Code2 };
const diagramIcon = { infra: Layers3, secure: ShieldCheck, delivery: Workflow, observe: LineChart };

export function SectionIntro({ label, title, children }: { label?: string; title: string; children?: ReactNode }) {
  return <div className="section-intro">
    {label && <p className="eyebrow">{label}</p>}
    <h1>{title}</h1>
    {children && <div className="lead">{children}</div>}
  </div>;
}

export function Tags({ labels }: { labels: readonly string[] }) {
  return <ul className="tags" aria-label="Tech stack">
    {labels.map((label) => <li key={label}>{label}</li>)}
  </ul>;
}

export function ResumeLink({ className = "" }: { className?: string }) {
  return <a className={`button ${className}`} href={person.resume} download={person.downloadName}>Download CV <ArrowDownToLine size={17} aria-hidden /></a>;
}

export function Diagram({ project }: { project: Project }) {
  const Icon = diagramIcon[project.theme];
  return <div className={`diagram ${project.theme}`}>
    <div className="diagram-caption"><Icon size={17} aria-hidden /> {project.category}</div>
    <div className="flow">
      {project.flow.map((step, index) => <span className="flow-step" key={step}>
        {index > 0 && <span className="flow-line" aria-hidden />}
        <span className="flow-node">{step}</span>
      </span>)}
    </div>
  </div>;
}

export function ProjectCard({ project, heading = "h2" }: { project: Project; heading?: "h2" | "h3" }) {
  const Heading = heading;
  return <article className="project-card">
    <Diagram project={project} />
    <div className="project-body">
      <div className="project-meta"><span>{project.employer}</span><span>{project.category}</span></div>
      <Heading><Link prefetch={false} href={`/work/${project.slug}`}>{project.title}</Link></Heading>
      <p>{project.description}</p>
      <div className="project-result"><strong>{project.metric}</strong><span>{project.metricLabel}</span><ArrowUpRight size={20} aria-hidden /></div>
    </div>
  </article>;
}

export function Capabilities({ compact = false }: { compact?: boolean }) {
  const Heading = compact ? "h3" : "h2";
  const cards = capabilities.map((skill) => {
      const Icon = icons[skill.id];
      return <article key={skill.id} id={compact ? undefined : skill.id} className="capability">
        <span className="cap-icon"><Icon size={23} aria-hidden /></span>
        <Heading>{skill.title}</Heading>
        <p>{compact ? skill.summary : skill.description}</p>
        {compact
          ? <Link prefetch={false} className="text-link" href={`/expertise#${skill.id}`}>Explore {skill.title.toLowerCase()} <ArrowRight size={15} aria-hidden /></Link>
          : <div className="stack"><h3>Tech stack</h3><Tags labels={skill.tools} /></div>}
      </article>;
  });
  if (compact) return <div className="capabilities compact">{cards}</div>;
  return <SkillFilter skills={capabilities.map(({ id, title, description, tools }, index) => ({
    id, title, text: [title, description, ...tools].join(" ").toLowerCase(), card: cards[index],
  }))} />;
}

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="shell footer-inner">
      <div>
        <Link prefetch={false} href="/" className="brand"><span className="brand-mark"><Layers3 size={18} aria-hidden /></span>{person.shortName}</Link>
        <p className="footer-role">{person.title} <span><MapPin size={14} aria-hidden /> {person.location}</span></p>
      </div>
      <nav aria-label="Footer navigation">
        <Link prefetch={false} href="/work">Work</Link><Link prefetch={false} href="/expertise">Expertise</Link><Link prefetch={false} href="/about">About</Link><Link prefetch={false} href="/contact">Contact</Link>
      </nav>
      <a className="text-link" href={person.linkedin} rel="noreferrer" target="_blank">LinkedIn <ArrowUpRight size={16} aria-hidden /></a>
    </div>
  </footer>;
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Diagram, SectionIntro, Tags } from "@/components/content";
import { projects } from "@/lib/portfolio";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = projects.find((candidate) => candidate.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props) {
  const project = await getProject(params);
  return pageMetadata(project.title, project.description, `/work/${project.slug}`);
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  return <article className="shell page-section">
    <Link href="/work" className="text-link back-link"><ArrowLeft size={17} aria-hidden /> All projects</Link>
    <SectionIntro label={`${project.employer} / ${project.category}`} title={project.title}><p>{project.description}</p></SectionIntro>
    <div className="study-layout">
      <div className="study-copy">
        <h2>Challenge</h2><p>{project.challenge}</p>
        <h2>My contribution</h2><p>{project.contribution}</p>
        <h2>Result</h2><p>{project.result}</p>
      </div>
      <aside className="study-aside">
        <Diagram project={project} />
        <div className="study-details"><div className="study-metric"><strong>{project.metric}</strong><span>{project.metricLabel}</span></div>
          <h2>Tech stack</h2><Tags labels={project.tools} />
        </div>
      </aside>
    </div>
    <Link href="/contact" className="text-link back-link">Discuss a similar project <ArrowRight size={17} aria-hidden /></Link>
  </article>;
}

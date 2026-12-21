import { ProjectCard, SectionIntro } from "@/components/content";
import { projects } from "@/lib/portfolio";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Work", "AWS infrastructure, CI/CD, cloud security and observability case studies.", "/work");

export default function WorkPage() {
  return <section className="shell page-section">
    <SectionIntro title="Selected work"><p>Case studies in AWS infrastructure, deployment automation, security and observability.</p></SectionIntro>
    <div className="project-grid work-grid">
      {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
    </div>
  </section>;
}

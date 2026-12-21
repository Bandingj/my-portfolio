import { Capabilities, SectionIntro } from "@/components/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Expertise", "AWS, Terraform, Kubernetes, cloud security, observability and CI/CD capabilities.", "/expertise");

export default function ExpertisePage() {
  return <section className="shell page-section">
    <SectionIntro title="Skills & expertise"><p>The tools I use to provision AWS infrastructure, release software and operate cloud workloads.</p></SectionIntro>
    <Capabilities />
  </section>;
}

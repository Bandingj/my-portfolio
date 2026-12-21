export const person = {
  name: "Banding Drammeh Jawara",
  shortName: "Banding Jawara",
  title: "Cloud & DevOps Engineer",
  email: "bandingjawara18@gmail.com",
  linkedin: "https://www.linkedin.com/in/banding-drammeh-jawara-738312225/",
  location: "Germany",
  resume: "/Banding-Jawara-CV.pdf",
  downloadName: "Banding_Drammeh_Jawara_CV_English.pdf",
  description: "Cloud & DevOps Engineer in Germany with 6+ years of experience in AWS infrastructure, Terraform, Kubernetes, CI/CD and cloud security.",
};

export const capabilities = [
  { id: "infrastructure", title: "Cloud infrastructure", summary: "Build consistent AWS environments with infrastructure as code.", description: "Define networks, compute, databases and storage together so development, staging and production can be provisioned consistently. Standardize common configuration with Terraform, CloudFormation and automation.", tools: ["AWS", "Terraform", "CloudFormation", "Ansible", "VPC", "EC2", "RDS", "S3", "Route 53", "Transit Gateway", "Systems Manager"] },
  { id: "delivery", title: "CI/CD & delivery", summary: "Shorten release cycles with automated builds, tests and deployments.", description: "Build delivery pipelines with quality and security checks before releases. Automate application builds, package artifacts, and standardize deployments across environments.", tools: ["GitHub Actions", "Jenkins", "CodePipeline", "CodeBuild", "CodeDeploy", "Maven", "SonarQube", "Argo CD"] },
  { id: "containers", title: "Containers & Kubernetes", summary: "Deploy and scale containerized workloads on Amazon EKS.", description: "Package applications with Docker and deploy them to Kubernetes. Use horizontal pod autoscaling to respond to demand and monitor changes in workload health during releases.", tools: ["Docker", "Kubernetes", "EKS", "ECR", "ECS", "Fargate"] },
  { id: "security", title: "Cloud security", summary: "Set consistent safeguards across AWS accounts.", description: "Limit access with least-privilege IAM policies, protect applications and networks, and apply common guardrails with AWS Organizations, Control Tower and service control policies.", tools: ["IAM", "AWS Organizations", "Control Tower", "Security Hub", "WAF", "Shield", "KMS", "GuardDuty", "Secrets Manager"] },
  { id: "monitoring", title: "Observability & cost", summary: "Make performance, incidents and cloud spend easier to investigate.", description: "Bring service metrics, dashboards and centralized logs together to investigate incidents. Track resource utilization and budgets to identify where rightsizing can reduce spend.", tools: ["CloudWatch", "CloudTrail", "Prometheus", "Grafana", "ELK Stack", "Splunk", "AWS Budgets", "Cost Explorer", "Compute Optimizer"] },
  { id: "automation", title: "Scripting & automation", summary: "Automate recurring operational tasks across systems.", description: "Use Python, Bash and the AWS CLI for routine operational work across Linux and Windows Server, with version-controlled configuration for repeatability.", tools: ["Python", "Bash", "AWS CLI", "YAML", "JSON", "SQL", "Linux", "Windows Server"] },
] as const;

export const projects = [
  {
    slug: "repeatable-aws-environments", category: "Infrastructure", theme: "infra", employer: "codecentric AG",
    title: "Repeatable AWS environments",
    description: "Provisioned development, staging and production from the same Terraform definitions to eliminate configuration drift.",
    metric: "30%", value: 30, metricLabel: "less time on manual deployments",
    challenge: "Manual provisioning made it easy for the AWS environments to diverge. Delivering changes across development, staging and production required repetitive setup.",
    contribution: "I defined core AWS infrastructure in Terraform, including VPC networking, EC2 instances, RDS databases and S3 storage. I used the same infrastructure definitions across the three environments.",
    result: "Manual deployment time fell by 30%, and the provisioned environments no longer drifted apart.",
    tools: ["Terraform", "AWS VPC", "EC2", "RDS", "S3"],
    flow: ["Terraform definitions", "AWS infrastructure", "Dev · Staging · Production"],
  },
  {
    slug: "multi-account-security", category: "Security", theme: "secure", employer: "codecentric AG",
    title: "Multi-account cloud security",
    description: "Applied a consistent security baseline and reduced critical AWS Security Hub findings across accounts.",
    metric: "20%", value: 20, metricLabel: "fewer critical security findings",
    challenge: "Several AWS accounts needed consistent safeguards and a shared view of the critical findings that required attention.",
    contribution: "I tightened IAM permissions and configured WAF, Shield and security groups. I implemented common guardrails with AWS Organizations, Control Tower and service control policies.",
    result: "Critical findings in AWS Security Hub fell by 20%, and the accounts passed their compliance audits.",
    tools: ["IAM", "Control Tower", "Security Hub", "AWS WAF", "Shield"],
    flow: ["Account guardrails", "AWS accounts", "Security Hub findings"],
  },
  {
    slug: "release-automation", category: "Delivery", theme: "delivery", employer: "MTN",
    title: "Automated release pipelines",
    description: "Connected application builds, tests and deployment stages in Jenkins and GitHub Actions.",
    metric: "≈50%", value: 50, metricLabel: "shorter release cycles",
    challenge: "Application delivery required coordination between build, test and deployment stages, which added time to release cycles.",
    contribution: "I built and maintained pipelines with Jenkins and GitHub Actions. I also supported deployment and scaling for Kubernetes workloads.",
    result: "The automated workflows shortened release cycles by about half.",
    tools: ["Jenkins", "GitHub Actions", "Kubernetes"],
    flow: ["Build", "Test", "Deploy"],
  },
  {
    slug: "workload-observability", category: "Observability", theme: "observe", employer: "Olam",
    title: "Centralized workload observability",
    description: "Brought service metrics, dashboards and logs together for faster incident investigation.",
    metric: "Metrics + logs", metricLabel: "in a single investigation workflow",
    challenge: "Incident investigation depended on locating application and infrastructure signals across environments.",
    contribution: "I implemented Prometheus metrics and Grafana dashboards and centralized application and infrastructure logs with the ELK Stack. I also supported consistent Docker and Kubernetes deployments.",
    result: "The team could detect issues earlier and investigate them with centralized logs and dashboards.",
    tools: ["Prometheus", "Grafana", "ELK Stack", "Docker", "Kubernetes"],
    flow: ["Workloads", "Metrics and logs", "Dashboards and investigation"],
  },
] as const;

export type Project = (typeof projects)[number];

export const positions = [
  { employer: "codecentric AG", role: "DevOps Engineer", dates: "Sep 2023 – Present", details: [
    "Defined AWS environments with Terraform across development, staging and production, cutting manual deployment time by 30%.",
    "Implemented code quality and security checks in GitHub Actions and Jenkins pipelines with Maven and SonarQube.",
    "Standardized account guardrails with Control Tower and AWS Organizations. Least-privilege IAM and network safeguards helped reduce critical Security Hub findings by 20%.",
    "Deployed workloads to EKS with horizontal pod autoscaling and used Prometheus and Grafana to support zero-downtime releases.",
  ] },
  { employer: "Olam", role: "Cloud/DevOps Engineer", dates: "Aug 2021 – Aug 2023", details: [
    "Automated development and test environments with Terraform and maintained Jenkins build, test and deployment workflows.",
    "Packaged applications with Docker and supported Kubernetes deployments for more consistent releases.",
    "Combined Prometheus and Grafana with centralized ELK logs to improve issue detection and incident investigation.",
  ] },
  { employer: "MTN", role: "Junior Cloud Engineer", dates: "Aug 2020 – Jul 2021", details: [
    "Supported AWS compute, storage, networking and IAM, and helped scale Kubernetes workloads.",
    "Automated builds, tests and deployments through Jenkins and GitHub Actions, cutting release cycles by approximately 50%.",
    "Supported security checks, helped rightsize cloud resources and monitored budgets, contributing to approximately 20% in cloud cost savings.",
  ] },
];

export const certifications = [
  { name: "AWS Certified DevOps Engineer", issuer: "Amazon Web Services" },
  { name: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services" },
  { name: "AWS Certified Security – Specialty", issuer: "Amazon Web Services" },
  { name: "HashiCorp Certified Terraform Associate", issuer: "HashiCorp" },
];

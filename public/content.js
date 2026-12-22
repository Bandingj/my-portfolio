/* Edit portfolio content here. */
window.portfolio = {
  "person": {
    "name": "Banding Drammeh Jawara",
    "shortName": "Banding Jawara",
    "title": "Cloud & DevOps Engineer",
    "email": "bandingjawara18@gmail.com",
    "linkedin": "https://www.linkedin.com/in/banding-drammeh-jawara-738312225/",
    "location": "Germany",
    "resume": "assets/Banding_Drammeh_Jawara_CV_English.pdf",
    "downloadName": "Banding_Drammeh_Jawara_CV_English.pdf",
    "description": "Cloud & DevOps Engineer in Germany with 6+ years of experience in AWS infrastructure, Terraform, Kubernetes, CI/CD and cloud security."
  },
  "capabilities": [
    {
      "id": "infrastructure",
      "title": "Cloud infrastructure",
      "summary": "Build consistent AWS environments with infrastructure as code.",
      "description": "Define networks, compute, databases and storage together so development, staging and production can be provisioned consistently. Standardize common configuration with Terraform, CloudFormation and automation.",
      "tools": [
        "AWS",
        "Terraform",
        "CloudFormation",
        "Ansible",
        "VPC",
        "EC2",
        "RDS",
        "S3",
        "Route 53",
        "Transit Gateway",
        "Systems Manager"
      ]
    },
    {
      "id": "delivery",
      "title": "CI/CD & delivery",
      "summary": "Shorten release cycles with automated builds, tests and deployments.",
      "description": "Build delivery pipelines with quality and security checks before releases. Automate application builds, package artifacts, and standardize deployments across environments.",
      "tools": [
        "GitHub Actions",
        "Jenkins",
        "CodePipeline",
        "CodeBuild",
        "CodeDeploy",
        "Maven",
        "SonarQube",
        "Argo CD"
      ]
    },
    {
      "id": "containers",
      "title": "Containers & Kubernetes",
      "summary": "Deploy and scale containerized workloads on Amazon EKS.",
      "description": "Package applications with Docker and deploy them to Kubernetes. Use horizontal pod autoscaling to respond to demand and monitor changes in workload health during releases.",
      "tools": [
        "Docker",
        "Kubernetes",
        "EKS",
        "ECR",
        "ECS",
        "Fargate"
      ]
    },
    {
      "id": "security",
      "title": "Cloud security",
      "summary": "Set consistent safeguards across AWS accounts.",
      "description": "Limit access with least-privilege IAM policies, protect applications and networks, and apply common guardrails with AWS Organizations, Control Tower and service control policies.",
      "tools": [
        "IAM",
        "AWS Organizations",
        "Control Tower",
        "Security Hub",
        "WAF",
        "Shield",
        "KMS",
        "GuardDuty",
        "Secrets Manager"
      ]
    },
    {
      "id": "monitoring",
      "title": "Observability & cost",
      "summary": "Make performance, incidents and cloud spend easier to investigate.",
      "description": "Bring service metrics, dashboards and centralized logs together to investigate incidents. Track resource utilization and budgets to identify where rightsizing can reduce spend.",
      "tools": [
        "CloudWatch",
        "CloudTrail",
        "Prometheus",
        "Grafana",
        "ELK Stack",
        "Splunk",
        "AWS Budgets",
        "Cost Explorer",
        "Compute Optimizer"
      ]
    },
    {
      "id": "automation",
      "title": "Scripting & automation",
      "summary": "Automate recurring operational tasks across systems.",
      "description": "Use Python, Bash and the AWS CLI for routine operational work across Linux and Windows Server, with version-controlled configuration for repeatability.",
      "tools": [
        "Python",
        "Bash",
        "AWS CLI",
        "YAML",
        "JSON",
        "SQL",
        "Linux",
        "Windows Server"
      ]
    }
  ],
  "certifications": [
    {
      "name": "AWS Certified DevOps Engineer",
      "issuer": "Amazon Web Services"
    },
    {
      "name": "AWS Certified Solutions Architect – Associate",
      "issuer": "Amazon Web Services"
    },
    {
      "name": "AWS Certified Security – Specialty",
      "issuer": "Amazon Web Services"
    },
    {
      "name": "HashiCorp Certified Terraform Associate",
      "issuer": "HashiCorp"
    }
  ],
  "positions": [
    {
      "employer": "codecentric AG",
      "role": "DevOps Engineer",
      "dates": "Sep 2023 – Present",
      "details": [
        {
          "text": "Defined AWS infrastructure with Terraform, including VPC networking, EC2, RDS and S3. Provisioning the same configuration across development, staging and production reduced manual deployment time by 30% and eliminated configuration drift.",
          "tracks": [
            "Cloud",
            "Platform"
          ]
        },
        {
          "text": "Built CI/CD pipelines with GitHub Actions and Jenkins. Integrated Maven builds and SonarQube quality checks so code and security issues could be addressed before releases.",
          "tracks": [
            "DevOps",
            "Security"
          ]
        },
        {
          "text": "Applied least-privilege IAM policies, AWS WAF, Shield and security groups, helping reduce critical Security Hub findings by 20% across multiple AWS accounts.",
          "tracks": [
            "Security"
          ]
        },
        {
          "text": "Standardized security policies across accounts using AWS Organizations, Control Tower and service control policies, helping the environment pass its compliance audits.",
          "tracks": [
            "Security",
            "Cloud"
          ]
        },
        {
          "text": "Containerized applications and deployed them on Amazon EKS. Configured horizontal pod autoscaling so workloads could scale as demand changed.",
          "tracks": [
            "Platform",
            "Reliability"
          ]
        },
        {
          "text": "Implemented monitoring with Prometheus and Grafana to detect issues early and support releases without downtime.",
          "tracks": [
            "Reliability"
          ]
        }
      ]
    },
    {
      "employer": "Olam",
      "role": "Cloud/DevOps Engineer",
      "dates": "Aug 2021 – Aug 2023",
      "details": [
        {
          "text": "Built and provisioned AWS infrastructure with Terraform so development and test environments could be recreated consistently.",
          "tracks": [
            "Cloud",
            "Platform"
          ]
        },
        {
          "text": "Developed and maintained Jenkins pipelines to automate application builds, tests and deployments.",
          "tracks": [
            "DevOps"
          ]
        },
        {
          "text": "Packaged applications with Docker and supported Kubernetes deployments, improving consistency across development and deployment environments.",
          "tracks": [
            "Platform",
            "DevOps"
          ]
        },
        {
          "text": "Set up Prometheus metrics and Grafana dashboards to track workloads and detect issues earlier.",
          "tracks": [
            "Reliability"
          ]
        },
        {
          "text": "Centralized application and infrastructure logs with the ELK Stack so teams could investigate incidents from a shared source.",
          "tracks": [
            "Reliability"
          ]
        }
      ]
    },
    {
      "employer": "MTN",
      "role": "Junior Cloud Engineer",
      "dates": "Aug 2020 – Jul 2021",
      "details": [
        {
          "text": "Supported the setup and maintenance of AWS resources, including EC2 instances, S3 storage, IAM and networking components.",
          "tracks": [
            "Cloud"
          ]
        },
        {
          "text": "Built and maintained Jenkins and GitHub Actions pipelines that automated builds, tests and deployments, shortening release cycles by about 50%.",
          "tracks": [
            "DevOps"
          ]
        },
        {
          "text": "Helped deploy and scale Kubernetes workloads to maintain application availability as demand changed.",
          "tracks": [
            "Platform",
            "Reliability"
          ]
        },
        {
          "text": "Worked with security teams to apply IAM policies, scan for vulnerabilities and run compliance checks.",
          "tracks": [
            "Security"
          ]
        },
        {
          "text": "Helped match resource sizes to usage and track cloud budgets, contributing to approximately 20% in cloud cost savings.",
          "tracks": [
            "Cloud",
            "Reliability"
          ]
        }
      ]
    }
  ],
  "projects": [
    {
      "slug": "devsecops-cicd-aws",
      "category": "Delivery",
      "theme": "delivery",
      "employer": "Personal project",
      "title": "DevSecOps CI/CD Pipeline on AWS",
      "description": "A Jenkins pipeline for a Next.js community app, with security checks, Docker image publishing, and separate test and production environments on Amazon EKS.",
      "metric": "Jenkins → EKS",
      "metricLabel": "Security checks and release automation",
      "challenge": "Build a repeatable way to deliver a containerized web app and check its dependencies and image before moving to production.",
      "contribution": "I implemented a Jenkins pipeline with SonarQube, OWASP Dependency-Check, and Trivy. I used Docker and GitHub Container Registry for image publishing and Terraform to define the EKS infrastructure.",
      "result": "The repository documents a test deployment and a manual approval step before production, with Kubernetes manifests and monitoring and logging examples.",
      "tools": [
        "Jenkins",
        "Docker",
        "Terraform",
        "Amazon EKS",
        "SonarQube",
        "Trivy"
      ],
      "flow": [
        "Build and check",
        "Publish container image",
        "Deploy to test",
        "Approve production"
      ],
      "githubUrl": "https://github.com/Bandingj/DevSecOps-Realworld-CICD-Project/tree/b0cc8cb2c3709718255a9bca3556db1e08dc1902"
    },
    {
      "slug": "multi-microservices-application",
      "category": "Delivery",
      "theme": "delivery",
      "employer": "Personal project",
      "title": "Multi-Microservices Application on AWS",
      "description": "An online storefront with 11 microservices, a Jenkins multibranch pipeline, and a deployment runbook for Amazon EKS.",
      "metric": "11 microservices",
      "metricLabel": "Container builds and Kubernetes deployments",
      "challenge": "Coordinate builds and releases for the services behind the storefront, cart, checkout, and fulfillment.",
      "contribution": "I maintain the GitHub repository and its step-by-step guide for configuring Jenkins, building Docker images, and deploying to test and production environments on Amazon EKS.",
      "result": "The repository includes service source code, Kubernetes manifests, architecture diagrams, and documented test and production rollout steps.",
      "tools": [
        "Jenkins",
        "Docker",
        "Kubernetes",
        "Amazon EKS",
        "Terraform"
      ],
      "flow": [
        "Build each service",
        "Check and publish images",
        "Deploy to EKS test",
        "Roll out to production"
      ],
      "githubUrl": "https://github.com/Bandingj/multi-microservices-application-project#readme"
    },
    {
      "slug": "repeatable-aws-environments",
      "category": "Infrastructure",
      "theme": "infra",
      "employer": "codecentric AG",
      "title": "Repeatable AWS environments",
      "description": "Provisioned development, staging and production from the same Terraform definitions to eliminate configuration drift.",
      "metric": "30%",
      "value": 30,
      "metricLabel": "less time on manual deployments",
      "challenge": "Manual provisioning made it easy for the AWS environments to diverge. Delivering changes across development, staging and production required repetitive setup.",
      "contribution": "I defined core AWS infrastructure in Terraform, including VPC networking, EC2 instances, RDS databases and S3 storage. I used the same infrastructure definitions across the three environments.",
      "result": "Manual deployment time fell by 30%, and the provisioned environments no longer drifted apart.",
      "tools": [
        "Terraform",
        "AWS VPC",
        "EC2",
        "RDS",
        "S3"
      ],
      "flow": [
        "Terraform definitions",
        "AWS infrastructure",
        "Dev · Staging · Production"
      ]
    },
    {
      "slug": "multi-account-security",
      "category": "Security",
      "theme": "secure",
      "employer": "codecentric AG",
      "title": "Multi-account cloud security",
      "description": "Applied a consistent security baseline and reduced critical AWS Security Hub findings across accounts.",
      "metric": "20%",
      "value": 20,
      "metricLabel": "fewer critical security findings",
      "challenge": "Several AWS accounts needed consistent safeguards and a shared view of the critical findings that required attention.",
      "contribution": "I tightened IAM permissions and configured WAF, Shield and security groups. I implemented common guardrails with AWS Organizations, Control Tower and service control policies.",
      "result": "Critical findings in AWS Security Hub fell by 20%, and the accounts passed their compliance audits.",
      "tools": [
        "IAM",
        "Control Tower",
        "Security Hub",
        "AWS WAF",
        "Shield"
      ],
      "flow": [
        "Account guardrails",
        "AWS accounts",
        "Security Hub findings"
      ]
    },
    {
      "slug": "release-automation",
      "category": "Delivery",
      "theme": "delivery",
      "employer": "MTN",
      "title": "Automated release pipelines",
      "description": "Connected application builds, tests and deployment stages in Jenkins and GitHub Actions.",
      "metric": "≈50%",
      "value": 50,
      "metricLabel": "shorter release cycles",
      "challenge": "Application delivery required coordination between build, test and deployment stages, which added time to release cycles.",
      "contribution": "I built and maintained pipelines with Jenkins and GitHub Actions. I also supported deployment and scaling for Kubernetes workloads.",
      "result": "The automated workflows shortened release cycles by about half.",
      "tools": [
        "Jenkins",
        "GitHub Actions",
        "Kubernetes"
      ],
      "flow": [
        "Build",
        "Test",
        "Deploy"
      ]
    },
    {
      "slug": "workload-observability",
      "category": "Observability",
      "theme": "observe",
      "employer": "Olam",
      "title": "Centralized workload observability",
      "description": "Brought service metrics, dashboards and logs together for faster incident investigation.",
      "metric": "Metrics + logs",
      "metricLabel": "in a single investigation workflow",
      "challenge": "Incident investigation depended on locating application and infrastructure signals across environments.",
      "contribution": "I implemented Prometheus metrics and Grafana dashboards and centralized application and infrastructure logs with the ELK Stack. I also supported consistent Docker and Kubernetes deployments.",
      "result": "The team could detect issues earlier and investigate them with centralized logs and dashboards.",
      "tools": [
        "Prometheus",
        "Grafana",
        "ELK Stack",
        "Docker",
        "Kubernetes"
      ],
      "flow": [
        "Workloads",
        "Metrics and logs",
        "Dashboards and investigation"
      ]
    },
    {
      "slug": "eks-workload-scaling",
      "category": "Infrastructure",
      "theme": "infra",
      "employer": "codecentric AG",
      "title": "Scaling applications on Amazon EKS",
      "description": "Deployed containerized workloads and configured horizontal pod autoscaling.",
      "metric": "Autoscaling",
      "metricLabel": "for containerized workloads",
      "challenge": "Workloads needed to handle changes in demand while staying available during releases.",
      "contribution": "I deployed applications to Amazon EKS, set up horizontal pod autoscaling and monitored workload health with Prometheus and Grafana.",
      "result": "Workloads could scale with demand, and monitoring supported releases without downtime.",
      "tools": [
        "Amazon EKS",
        "Kubernetes",
        "Prometheus",
        "Grafana"
      ],
      "flow": [
        "Container image",
        "Amazon EKS",
        "Horizontal pod autoscaling"
      ]
    },
    {
      "slug": "aws-cost-optimization",
      "category": "Observability",
      "theme": "observe",
      "employer": "MTN",
      "title": "Rightsizing AWS workloads",
      "description": "Reviewed cloud usage and helped match resource capacity to application needs.",
      "metric": "≈20%",
      "metricLabel": "cloud cost savings",
      "challenge": "Cloud resources and spend needed to be reviewed against workload needs and budget targets.",
      "contribution": "I supported resource rightsizing, tracked budgets and participated in cloud cost governance.",
      "result": "The changes contributed to approximately 20% in cloud cost savings.",
      "tools": [
        "AWS Budgets",
        "Cost Explorer",
        "EC2"
      ],
      "flow": [
        "Review utilization",
        "Rightsize resources",
        "Monitor spend"
      ]
    }
  ]
};

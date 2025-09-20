// Mock data for Shubham's Portfolio
export const portfolioData = {
  // Personal Information
  personal: {
    name: "Shubham Sihasane",
    title: "Cloud & DevOps Engineer",
    subtitle: "6+ years of experience in scaling cloud infrastructure and DevOps automation",
    tagline: "Transforming businesses through cloud-native solutions and DevOps excellence",
    location: "Pune, India",
    email: "shubhamsihasane101@gmail.com",
    linkedin: "https://www.linkedin.com/in/shubhamsihasane/",
    instagram: "https://www.instagram.com/happywala_engineer",
    github: "https://github.com/shubham-sihasane",
    phone: "Available on Request",
    availability: "Open to new opportunities",
    languages: ["English", "Marathi", "Hindi"],
    profileImage: "https://avatars.githubusercontent.com/u/78297361"
  },

  // Professional Experience
  experience: [
    {
      id: 1,
      title: "System Analyst",
      company: "Tata Consultancy Services",
      period: "Sep 2024 - Present",
      location: "Pune, India",
      description: "Leading cloud infrastructure design and DevOps automation for enterprise clients",
      achievements: [
        "Architected scalable cloud solutions for Fortune 500 clients",
        "Reduced deployment time by 60% through CI/CD pipeline optimization",
        "Led team of 5 engineers in cloud migration projects"
      ]
    },
    {
      id: 2,
      title: "System Engineer",
      company: "Tata Consultancy Services",
      period: "May 2023 - Aug 2024",
      location: "Pune, India",
      description: "Implemented DevOps practices and cloud infrastructure automation",
      achievements: [
        "Automated infrastructure provisioning using Terraform",
        "Improved system reliability by 40% through monitoring solutions",
        "Delivered 15+ successful cloud migration projects"
      ]
    },
    {
      id: 3,
      title: "Founder & Content Creator",
      company: "Happywala Engineer",
      period: "July 2024 - Present",
      location: "Remote",
      description: "Creating technical content and building community for Cloud & DevOps professionals",
      achievements: [
        "Built community of 10K+ tech professionals",
        "Created 100+ educational posts on cloud technologies",
        "Mentored 50+ junior engineers in DevOps practices"
      ]
    },
    {
      id: 4,
      title: "Application Development Analyst",
      company: "Accenture",
      period: "Dec 2021 - Apr 2022",
      location: "Pune, India",
      description: "Developed and deployed cloud-native applications",
      achievements: [
        "Built microservices architecture on AWS",
        "Implemented containerization strategies",
        "Achieved 99.9% application uptime"
      ]
    }
  ],

  // Technical Skills
  skills: {
    cloud: [
      { name: "Amazon Web Services (AWS)", level: 90, icon: "aws" },
      { name: "Microsoft Azure", level: 85, icon: "azure" },
      { name: "Google Cloud Platform", level: 75, icon: "gcp" }
    ],
    devops: [
      { name: "Docker", level: 95, icon: "docker" },
      { name: "Kubernetes", level: 90, icon: "kubernetes" },
      { name: "Jenkins", level: 85, icon: "jenkins" },
      { name: "Azure DevOps", level: 80, icon: "azure-devops" },
      { name: "GitLab CI/CD", level: 75, icon: "gitlab" }
    ],
    infrastructure: [
      { name: "Terraform", level: 90, icon: "terraform" },
      { name: "Ansible", level: 85, icon: "ansible" },
      { name: "CloudFormation", level: 80, icon: "cloudformation" }
    ],
    monitoring: [
      { name: "Prometheus", level: 85, icon: "prometheus" },
      { name: "Grafana", level: 85, icon: "grafana" },
      { name: "Datadog", level: 75, icon: "datadog" },
      { name: "New Relic", level: 70, icon: "newrelic" }
    ],
    programming: [
      { name: "Python", level: 85, icon: "python" },
      { name: "Bash/Shell", level: 90, icon: "bash" },
      { name: "YAML/JSON", level: 95, icon: "yaml" },
      { name: "PowerShell", level: 75, icon: "powershell" }
    ],
    tools: [
      { name: "Git/GitHub", level: 95, icon: "git" },
      { name: "Jira", level: 85, icon: "jira" },
      { name: "Confluence", level: 80, icon: "confluence" },
      { name: "ServiceNow", level: 75, icon: "servicenow" }
    ]
  },

  // Certifications
  certifications: [
    {
      id: 1,
      name: "AWS Solutions Architect Associate",
      provider: "Amazon Web Services",
      issueDate: "Dec 2024",
      expiryDate: "Dec 2027",
      credentialId: "9d0a30e7-d10a-47e8-9e8e-c705038ee2a7",
      link: "https://www.credly.com/badges/9d0a30e7-d10a-47e8-9e8e-c705038ee2a7",
      image: "/api/placeholder/300/200"
    },
    {
      id: 2,
      name: "AWS Cloud Practitioner",
      provider: "Amazon Web Services",
      issueDate: "Dec 2024",
      expiryDate: "Dec 2027",
      credentialId: "6744059f-584e-44b7-9b5a-48efcbca4579",
      link: "https://www.credly.com/badges/6744059f-584e-44b7-9b5a-48efcbca4579",
      image: "/api/placeholder/300/200"
    },
    {
      id: 3,
      name: "HashiCorp Terraform Associate",
      provider: "HashiCorp",
      issueDate: "Nov 2023",
      expiryDate: "Nov 2026",
      credentialId: "1e499e89-52a9-430b-b8a3-eea33d646306",
      link: "https://www.credly.com/badges/1e499e89-52a9-430b-b8a3-eea33d646306",
      image: "/api/placeholder/300/200"
    },
    {
      id: 4,
      name: "Microsoft Azure Fundamentals",
      provider: "Microsoft",
      issueDate: "Jul 2022",
      expiryDate: "Lifetime",
      credentialId: "312788cc-0214-4f90-b11d-05b883639a14",
      link: "https://www.credly.com/badges/312788cc-0214-4f90-b11d-05b883639a14",
      image: "/api/placeholder/300/200"
    }
  ],

  // Projects
  projects: [
    {
      id: 1,
      title: "Enterprise Cloud Migration Platform",
      description: "Led the migration of 50+ legacy applications to AWS cloud infrastructure, reducing operational costs by 40%",
      technologies: ["AWS", "Docker", "Kubernetes", "Terraform", "Jenkins"],
      highlights: [
        "Migrated 50+ legacy applications to cloud",
        "Reduced operational costs by 40%",
        "Achieved 99.9% uptime SLA",
        "Automated deployment processes"
      ],
      duration: "6 months",
      team: "5 engineers",
      impact: "40% cost reduction, 60% faster deployments"
    },
    {
      id: 2,
      title: "DevOps Automation Framework",
      description: "Built comprehensive CI/CD pipeline framework that reduced deployment time from hours to minutes",
      technologies: ["Jenkins", "Docker", "Kubernetes", "Ansible", "Git"],
      highlights: [
        "Reduced deployment time by 85%",
        "Automated testing and quality gates",
        "Zero-downtime deployments",
        "Self-healing infrastructure"
      ],
      duration: "4 months",
      team: "3 engineers",
      impact: "85% faster deployments, 50% fewer production issues"
    },
    {
      id: 3,
      title: "Microservices Architecture on Azure",
      description: "Designed and implemented scalable microservices architecture serving 1M+ daily users",
      technologies: ["Azure", "Docker", "Kubernetes", "Azure DevOps", "Monitoring"],
      highlights: [
        "Serves 1M+ daily users",
        "Auto-scaling capabilities",
        "Comprehensive monitoring",
        "Disaster recovery setup"
      ],
      duration: "8 months",
      team: "8 engineers",
      impact: "300% improved scalability, 99.99% availability"
    },
    {
      id: 4,
      title: "Infrastructure as Code Implementation",
      description: "Implemented IaC practices across multiple environments using Terraform and CloudFormation",
      technologies: ["Terraform", "CloudFormation", "AWS", "Azure", "Git"],
      highlights: [
        "100% infrastructure codification",
        "Multi-cloud deployment capability",
        "Version-controlled infrastructure",
        "Automated compliance checking"
      ],
      duration: "3 months",
      team: "4 engineers",
      impact: "70% faster environment provisioning"
    }
  ],

  // Testimonials
  testimonials: [
    {
      id: 1,
      name: "Mithun Santhosh",
      role: "Cloud Engineer",
      company: "TCS",
      content: "I had the pleasure of working with Shubham on several cloud migration and DevOps projects. His expertise in cloud platforms and DevOps practices is truly exceptional.",
      avatar: "/api/placeholder/60/60"
    },
    {
      id: 2,
      name: "Mounica",
      role: "Senior Cloud Engineer",
      company: "TCS",
      content: "I highly recommend Shubham for any cloud and DevOps engineering roles. His technical acumen, leadership skills, and commitment to excellence make him an asset to any organization.",
      avatar: "/api/placeholder/60/60"
    },
    {
      id: 3,
      name: "Sanjay Kumar",
      role: "Senior Cloud Architect",
      company: "TCS",
      content: "Shubham consistently demonstrated a deep understanding of cloud architecture, cloud migrations, business acumen, and enabling DevOps practices.",
      avatar: "/api/placeholder/60/60"
    },
    {
      id: 4,
      name: "Kumar Gaurav",
      role: "Data Scientist",
      company: "Fractal",
      content: "I've had the pleasure of knowing Shubham as a classmate. Throughout our time together in college and in our respective careers, Shubham has consistently demonstrated exceptional skills and dedication, particularly in the fields of cloud and DevOps engineering.",
      avatar: "/api/placeholder/60/60"
    }
  ],

  // Statistics
  stats: [
    { label: "Years Experience", value: "6+", icon: "calendar" },
    { label: "Cloud Projects", value: "50+", icon: "cloud" },
    { label: "Certifications", value: "10+", icon: "award" },
    { label: "Team Members Led", value: "15+", icon: "users" }
  ],

  // Social Links
  social: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/shubhamsihasane/", icon: "linkedin" },
    { name: "Instagram", url: "https://www.instagram.com/happywala_engineer", icon: "instagram" },
    { name: "GitHub", url: "https://github.com/shubham-sihasane", icon: "github" },
    { name: "Email", url: "mailto:shubhamsihasane101@gmail.com", icon: "mail" }
  ]
};
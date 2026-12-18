/** Source of truth: Amit_Verma_Resume_9plus.txt (phone omitted for privacy). */
export const resume = {
  name: 'Amit Verma',
  headline:
    'Lead Software Engineer | Broadband Access Networks & Microservices Architecture',
  location: 'Bangalore, India',
  email: 'amitverma098@gmail.com',
  linkedin: 'https://www.linkedin.com/in/amit-verma-45159a84',
  linkedinDisplay: 'linkedin.com/in/amit-verma-45159a84',

  summary: `Lead Software Engineer with 9+ years architecting and scaling broadband access networks and microservices infrastructure. Deep domain expertise in Deutsche Telekom’s Access 4.0 SDN platform, leading design and deployment of next-generation FTTH infrastructure serving millions of customers. Proven track record building high-performance, mission-critical systems in Go and Python with emphasis on reliability, low latency, and operational excellence. Strong mentor and technical leader guiding teams through architectural challenges in telecom software engineering.`,

  skills: [
    {
      label: 'Programming',
      items: ['Go (Golang)', 'Python', 'SQL'],
    },
    {
      label: 'Broadband & Telecom',
      items: [
        'Access Networks (FTTH, GPON)',
        'SDN',
        'QoS',
        'Network Slicing',
        'Open RAN fundamentals',
      ],
    },
    {
      label: 'Microservices',
      items: [
        'Design Patterns',
        'RESTful APIs',
        'Event-Driven Architecture',
        'Service Mesh',
      ],
    },
    {
      label: 'Containers',
      items: ['Docker', 'Kubernetes', 'Helm', 'High-Availability Deployments'],
    },
    {
      label: 'Cloud & DevOps',
      items: ['AWS (EC2, Lambda, CloudWatch, VPC)', 'Terraform', 'IaC'],
    },
    {
      label: 'CI/CD & Testing',
      items: [
        'Jenkins',
        'CircleCI',
        'Unit/Integration/Contract Testing',
        'Automated Deployments',
      ],
    },
    {
      label: 'Performance',
      items: [
        'High-Throughput Systems',
        'Low-Latency Networks',
        'PostgreSQL Optimization',
        '99.9% SLA',
      ],
    },
  ],

  experience: [
    {
      role: 'Lead Engineer',
      company: 'Radisys Corporation',
      period: 'Jul 2022 – Present',
      focus: 'Deutsche Telekom Access 4.0 Project – SDN Broadband Access Platform',
      bullets: [
        'Led design and implementation of microservices architecture for software-defined broadband access, transitioning from monolithic telecom systems to distributed services for millions of FTTH customers with 99.9% uptime SLA.',
        'Built Golang microservices for high-throughput, ultra-low-latency network configurations; engineered QoS systems processing millions of policy updates per day with sub-100ms response times.',
        'Containerized platform services with Docker and Kubernetes/Helm; implemented networking policies and service mesh patterns for telecom SLA requirements.',
        'Collaborated with network engineers and architects to translate GPON, fiber provisioning, and SDN protocols into production-grade software.',
        'Built comprehensive test suites (95% coverage) and CI/CD pipelines across development, staging, and production.',
        'Optimized critical services for constrained telecom environments, cutting response times by 40% while meeting reliability requirements.',
      ],
    },
    {
      role: 'Software Engineer',
      company: 'Aya Care',
      period: 'Feb 2022 – Jun 2022',
      focus: 'Payment Gateway & Backend Services',
      bullets: [
        'Developed high-performance Golang backend services for payment processing with ACID compliance.',
        'Used AWS for deployment and monitoring (CloudWatch); optimized PostgreSQL for high-throughput pipelines.',
        'Integrated services into Jenkins CI/CD and maintained peer-reviewed testing standards.',
      ],
    },
    {
      role: 'Systems Engineer (Client-Site)',
      company: "Avis Budget Group & Sainsbury's",
      period: 'Mar 2017 – Feb 2022',
      focus: "Client-site delivery for Avis Budget Group and Sainsbury's — enterprise systems & quality assurance",
      bullets: [
        'Created system testing procedures for enterprise applications against SLA and performance standards.',
        'Debugged production issues and reduced downtime by 30%; translated requirements into functional specs and test plans.',
        'Contributed to agile planning and delivery estimation for enterprise applications.',
      ],
    },
  ],

  education: [
    {
      credential: 'B.Tech. Ceramic Engineering',
      institution: 'NIT Rourkela',
      year: '2016',
    },
    {
      credential: '12th Grade, Science Stream',
      institution: 'Delhi Public School',
      year: '2011',
    },
  ],

  achievements: [
    {
      title: 'Access 4.0 Platform Launch',
      detail:
        'Architected and contributed to Deutsche Telekom SDN broadband platform now serving millions of FTTH customers across European markets.',
    },
    {
      title: 'Mission-Critical Infrastructure',
      detail:
        'Maintained 99.9% uptime handling millions of network provisioning requests daily.',
    },
    {
      title: 'Performance Excellence',
      detail:
        '40% improvement in service response times via microservices optimization and caching.',
    },
    {
      title: 'Technical Leadership',
      detail:
        'Mentored junior engineers in microservices, SDN, and modern development practices.',
    },
  ],

  certifications: [
    'AWS Cloud Practitioner (In Progress)',
    'Kubernetes CKA/CKAD (Planned)',
    'Open RAN fundamentals study',
  ],

  languages: ['English (Proficient – C2)'],
} as const;

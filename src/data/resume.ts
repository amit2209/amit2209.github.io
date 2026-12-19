/** Source of truth: Amit_Verma_Resume_9plus.txt + owner-provided engineering details (phone omitted for privacy). */

export type ResumeLink = {
  label: string;
  href: string;
};

export type ResumeJob = {
  role: string;
  company: string;
  period: string;
  focus: string;
  /** Optional product/docs links rendered next to the focus line. */
  links?: readonly ResumeLink[];
  bullets: readonly string[];
};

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
      label: 'Data & Messaging',
      items: ['PostgreSQL', 'Couchbase', 'Kafka'],
    },
    {
      label: 'Integrations',
      items: ['Braintree', 'Third-party payment & logistics APIs'],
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
      focus: 'Deutsche Telekom Access 4.0 — SDN Broadband Access Platform',
      bullets: [
        'Led design and implementation of a microservices architecture for software-defined broadband access, moving from monolithic telecom systems to distributed services for millions of FTTH customers under a 99.9% uptime SLA.',
        'Built Golang microservices for high-throughput, ultra-low-latency network configuration; engineered QoS paths that process millions of policy updates per day with sub-100ms response times — control-plane work where latency and correctness are the product.',
        'Containerized platform services with Docker and Kubernetes/Helm; applied networking policies and service-mesh patterns against telecom SLA constraints.',
        'Partnered with network engineers and architects to turn GPON, fiber provisioning, and SDN protocol requirements into production-grade software.',
        'Built comprehensive test suites (95% coverage) and CI/CD pipelines across development, staging, and production.',
        'Optimized critical services for constrained telecom environments, cutting response times by 40% while holding reliability targets.',
      ],
    },
    {
      role: 'Software Engineer',
      company: 'Aya Care',
      period: 'Feb 2022 – Jun 2022',
      focus: 'Payment Gateway & Backend Services',
      bullets: [
        'Built high-performance Golang backend services for payment processing with ACID guarantees on the critical path.',
        'Deployed and monitored on AWS (CloudWatch); tuned PostgreSQL for high-throughput payment pipelines.',
        'Wired services into Jenkins CI/CD with peer-reviewed testing as the release gate.',
      ],
    },
    {
      role: 'Systems Engineer',
      company: "Client-Site · Sainsbury's",
      period: 'within Mar 2017 – Feb 2022',
      focus:
        "Golang monolith managing backend APIs consumed by the Android and iOS apps for Sainsbury's rapid grocery delivery product",
      links: [
        {
          label: 'Chop Chop',
          href: 'https://chopchopapp.co.uk/',
        },
      ],
      bullets: [
        'Owned Braintree payment integrations inside the core Go API monolith — checkout and payment flows where third-party failure modes surface directly in the mobile customer path.',
        'Integrated Uber delivery APIs for last-mile dispatch and delivery-state coordination with external logistics, keeping order fulfillment in sync across systems that fail independently.',
        'Resolved production SLA incidents affecting mobile checkout and delivery fulfillment — debugging live failures in a monolith that every app request depended on.',
      ],
    },
    {
      role: 'Systems Engineer',
      company: 'Client-Site · Avis Budget Group',
      period: 'within Mar 2017 – Feb 2022',
      focus:
        'Career start — legacy mainframe data migration from IBM IMS DB to Couchbase (NoSQL)',
      bullets: [
        'Built Golang replication code to move and sync data from IBM IMS into Couchbase, where fidelity between hierarchical mainframe records and a document store is the hard constraint.',
        'Built Kafka integration for the streaming/replication pipeline that carried that data between systems.',
        'Wrote custom client and server harnesses to test and validate replication and messaging behavior end-to-end before trusting the cutover path.',
      ],
    },
  ] satisfies readonly ResumeJob[],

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
      title: 'Chop Chop Mobile Backend',
      detail:
        "Built Braintree payments, Uber delivery integrations, and production SLA fixes in the Golang monolith serving Sainsbury's Chop Chop Android and iOS apps.",
    },
    {
      title: 'Mainframe → NoSQL Migration',
      detail:
        'Built Golang replication and Kafka pipeline code to move IBM IMS DB data into Couchbase, with custom client/server harnesses for end-to-end validation.',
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

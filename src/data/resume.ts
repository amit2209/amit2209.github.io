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
    'Lead Go Engineer | Network Control-Plane & Carrier FTTH Systems',
  location: 'Bangalore, India',
  email: 'amitverma098@gmail.com',
  linkedin: 'https://www.linkedin.com/in/amit-verma-45159a84',
  linkedinDisplay: 'linkedin.com/in/amit-verma-45159a84',

  summary: `Lead Go Engineer with 9+ years of experience (6+ years in Go) building production Kubernetes control planes for carrier FTTH — Deutsche Telekom Access 4.0 SDN access-fabric control plane, Kafka/NATS event choreography, RADIUS/BNG session scale, and external multi-domain / backbone network orchestration.`,

  skills: [
    {
      label: 'Languages & Runtime',
      items: ['Go', 'errgroup', 'pprof', 'Python', 'SQL', 'Protobuf'],
    },
    {
      label: 'Control Plane & SDN',
      items: [
        'SDN/FTTH',
        'Access-fabric control plane',
        'ZTP/VLAN/PPPoE',
        'RADIUS/BNG',
        'Disaggregated leaf/spine',
        'Network orchestrator / BGP / ISIS',
      ],
    },
    {
      label: 'Platform & Orchestration',
      items: ['Kubernetes/K3s', 'Helm', 'Docker', 'Postgres', 'Longhorn'],
    },
    {
      label: 'Messaging & Events',
      items: ['Kafka', 'NATS', 'Event-Driven Architecture'],
    },
    {
      label: 'Data & Integrations',
      items: ['Couchbase', 'Braintree', 'Third-party payment & logistics APIs'],
    },
    {
      label: 'Cloud & Delivery',
      items: [
        'AWS (EC2, Lambda, CloudWatch, VPC)',
        'Terraform',
        'Jenkins',
        'CircleCI',
      ],
    },
  ],

  experience: [
    {
      role: 'Lead Software Engineer',
      company: 'Radisys Corporation',
      period: 'Jul 2022 – Present',
      focus: 'Deutsche Telekom Access 4.0 | Remote / Bangalore',
      bullets: [
        'Owned event-driven network diagnosis end-to-end across Access 4.0 SDN access-fabric control-plane services; parallelized mutually exclusive checks using bounded Go goroutine fan-out (errgroup + SetLimit, cancel-on-first-error, zero shared-state races), cutting end-to-end diagnosis time by ~40% for operators and field engineering.',
        'Built and operated production Go microservices on per-POD Kubernetes/K3s clusters (Helm, Postgres, Longhorn) across the SDN access-fabric control plane (device-configuration actors, switch-control microservices, stale-session / subscriber-session reconciliation controller, access control-plane microservices, switch-control services), translating inventory state into idempotent config pushes (ZTP, VLAN/PPPoE, IP pools, LI) toward disaggregated leaf/spine fabric and OLT/PON elements.',
        'Engineered production Kafka and NATS protobuf pub/sub consumers with health-gated readiness (pause/resume consumption), partition-key ordering, and slow-consumer isolation for port-down, stale-session / subscriber-session, and policy event flows.',
        'Implemented backbone-facing network element provisioning configuration consumers and BGP diagnosis request handlers aligned with backbone LSR link switchover via an external multi-domain / backbone network orchestrator — covering trunk/ISIS sequencing, conditional BGP phase separation, fallback/rollback paths, and switchover lifecycle event signaling toward the NMS/orchestrator.',
        'Operated and debugged the carrier FTTH NAS/RADIUS authorization & session plane (NAS ↔ RADIUS ↔ BNG fleet) across production carrier release cycles using CPS analyzers, NAS/RADIUS monitors, multi-namespace K8s structured log RCA, and live Go pprof CPU profiling on critical control-plane actors.',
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
      credential: 'B.Tech.',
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
      title: 'Diagnosis Latency',
      detail:
        'Cut Access 4.0 SDN access-fabric control-plane end-to-end network diagnosis time by ~40% via bounded Go errgroup fan-out across mutually exclusive checks.',
    },
    {
      title: 'SDN Access Control Plane',
      detail:
        'Shipped and operated Go microservices on per-POD Kubernetes/K3s (Helm, Postgres, Longhorn) for desired-state reconciliation toward disaggregated leaf/spine fabric and OLT/PON.',
    },
    {
      title: 'Backbone Network Orchestration',
      detail:
        'Implemented network element provisioning and BGP diagnosis handlers for backbone LSR link switchover with trunk/ISIS sequencing, BGP phase separation, and fallback/rollback paths.',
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
      title: 'Session Plane Operations',
      detail:
        'Debugged carrier FTTH session scale (NAS/RADIUS authorization & session plane ↔ BNG) across production carrier release cycles with CPS analyzers, structured log RCA, and live Go pprof on critical control-plane actors.',
    },
  ],

  certifications: [
    'AWS Cloud Practitioner (In Progress)',
    'Kubernetes CKA/CKAD (Planned)',
    'Open RAN fundamentals study',
  ],

  languages: ['English (Proficient – C2)'],
} as const;

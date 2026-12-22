export const site = {
  name: 'Amit Verma',
  title: 'Amit Verma — Lead Go Engineer',
  description:
    'Lead Go Engineer with 9+ years of experience (6+ years in Go) building production Kubernetes control planes for carrier FTTH — Deutsche Telekom Access 4.0 SDN access-fabric control plane, Kafka/NATS event choreography, RADIUS/BNG session scale, and external multi-domain / backbone network orchestration.',
  location: 'Bangalore, India',
  email: 'amitverma098@gmail.com',
  url: 'https://amit2209.github.io',
  links: {
    github: 'https://github.com/amit2209',
    linkedin: 'https://www.linkedin.com/in/amit-verma-45159a84',
    x: 'https://x.com/8018323317',
    medium: 'https://medium.com/@amitverma_76256',
  },
} as const;

/** Buttondown newsletter handle used by SubscribeBox. Change if the Buttondown username differs. */
export const BUTTONDOWN_USERNAME = 'amit2209';

export const blogTracks = [
  {
    id: 'ai-era' as const,
    label: 'Surviving the AI Era',
    shortLabel: 'AI Era',
    description:
      'Grounded essays for engineers navigating anxiety in the AI era — what actually endures when code becomes cheap.',
  },
  {
    id: 'golang' as const,
    label: 'Golang Niche Findings',
    shortLabel: 'Golang',
    description:
      'Deep dives into Go internals, concurrency, packages, and control-plane engineering from production telecom systems.',
  },
  {
    id: 'modern-ways' as const,
    label: 'Modern Ways of Working',
    shortLabel: 'Modern Ways',
    description:
      'Plain-English guides to practical AI workflows — skills, agent loops, harnesses, and habits that outlive the next model.',
  },
] as const;

export type BlogCategory = (typeof blogTracks)[number]['id'];

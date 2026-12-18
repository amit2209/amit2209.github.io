export const site = {
  name: 'Amit Verma',
  title: 'Amit Verma — Lead Software Engineer',
  description:
    'Lead Software Engineer specializing in broadband access networks (SDN/FTTH/GPON), high-throughput Go microservices, and distributed control-plane systems.',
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

export const blogTracks = [
  {
    id: 'abductions' as const,
    label: 'Abductions',
    shortLabel: 'Abductions',
    description:
      'Abductive reasoning, mental models, and explorations across domains and ideas — following the most promising explanations.',
  },
  {
    id: 'golang' as const,
    label: 'Golang Niche Findings',
    shortLabel: 'Golang',
    description:
      'Deep dives into Go internals, concurrency, packages, and control-plane engineering from production telecom systems.',
  },
] as const;

export type BlogCategory = (typeof blogTracks)[number]['id'];

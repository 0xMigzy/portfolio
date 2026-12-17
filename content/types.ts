type Step = { title: string; detail: string };

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  status: string;
  role?: string;
  date?: string;
  repo: string;
  live?: string;
  demo?: string;
  metric: string;
  stack: string[];
  problem: string;
  built: string;
  overview: string;
  flow: Step[];
  architecture: string;
  decisions: Step[];
  security: string;
  validation: string;
  outcome: string;
  evidence?: { label: string; url: string }[];
};

export type Screenshot = { src: string; caption: string };

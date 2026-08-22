export type LinkItem = {
  label: string;
  href: string;
};

export type TimelineItem = {
  title: string;
  organization: string;
  period: string;
  description: string;
  tags?: string[];
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github?: string;
  /** Live deployment. Absent when the project has no reachable URL. */
  demo?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  period: string;
  url?: string;
};

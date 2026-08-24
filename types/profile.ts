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
  /** Issue date as issued, e.g. "May 2025". */
  period: string;
  /** Link to the verifiable credential, when the issuer provides one. */
  url?: string;
  /** Issuer's credential / certificate ID, when printed on the certificate. */
  credentialId?: string;
  /** What the certificate actually covers. */
  skills?: string[];
  /**
   * Path to the real certificate scan, under `public/certificates/`.
   *
   * Left undefined when no genuine image is on hand. The certificates page
   * renders a typeset placeholder in that case and says so — it never
   * substitutes stock artwork for a credential.
   */
  image?: string;
  /** Alt text for `image`. Required whenever `image` is set. */
  imageAlt?: string;
};

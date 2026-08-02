export interface LinkEntry {
  /** Path segment after the domain, e.g. "twitch" -> /twitch */
  slug: string;
  /** Destination URL to redirect to */
  url: string;
  /** Display title shown in the homepage list */
  title: string;
  /** Optional short blurb, also searchable */
  description?: string;
}

export const links: LinkEntry[] = [
  {
    slug: "portfolio",
    url: "https://luisworks.dev",
    title: "Portfolio",
    description: "My personal website and portfolio",
  },
  {
    slug: "resume",
    url: "https://luisworks.dev/cv-luis-carlos.pdf",
    title: "Resume",
    description: "My professional resume and CV",
  },
  {
    slug: "github",
    url: "https://github.com/LuiisCarlos",
    title: "GitHub",
    description: "Open-source projects and code",
  },
  {
    slug: "linkedin",
    url: "https://www.linkedin.com/in/luiiscarlos/",
    title: "LinkedIn",
    description: "Professional profile and work history",
  }
];

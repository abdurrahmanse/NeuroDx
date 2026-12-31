/** Placeholders that open each platform's front page, not anyone's profile. */
export const demoLinks = {
  scholar: "https://scholar.google.com/",
  orcid: "https://orcid.org/",
  researchgate: "https://www.researchgate.net/",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  website: "https://example.com/",
};

export const isDemoLink = (url: string) => Object.values(demoLinks).includes(url);

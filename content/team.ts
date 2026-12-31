/**
 * Team members and their short CVs. Only add facts a member has confirmed.
 * Empty values are hidden on the site.
 */
type Entry = { kind: "education" | "venture" | "research"; title: string; place: string; note: string };

// The fields the whole team researches.
const interests = ["Data Science", "Artificial Intelligence", "Machine Learning", "Deep Learning"];

const research = (title = "Researcher"): Entry => ({
  kind: "research",
  title,
  place: "NeuroDx",
  note: "Research and publication work with the team",
});

/**
 * Placeholders that open each platform's front page, not anyone's profile.
 * Replace them per person with `links: { ...demoLinks, github: "https://github.com/name" }`.
 */
export const demoLinks = {
  scholar: "https://scholar.google.com/",
  orcid: "https://orcid.org/",
  researchgate: "https://www.researchgate.net/",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  website: "https://example.com/",
};

export const isDemoLink = (url: string) => Object.values(demoLinks).includes(url);

const member = (
  slug: string,
  name: string,
  profile: {
    headline: string;
    bio: string;
    background: Entry[];
    location?: string;
    role?: string;
    isLead?: boolean;
    links?: Partial<typeof demoLinks>;
  },
) => ({
  slug,
  name,
  role: "Researcher",
  isLead: false,
  photo: `/team/${slug}.jpg`,
  interests,
  location: "",
  ...profile,
  links: { ...demoLinks, ...profile.links },
});

export const teamMembers = [
  member("abdur-rahman", "Abdur Rahman", {
    role: "Team Lead",
    isLead: true,
    headline: "Master's student in Computer Science and Engineering, DUET",
    location: "Bangladesh",
    bio: "Abdur Rahman leads NeuroDx while studying for a master's degree in Computer Science and Engineering at DUET. The work centres on data science and AI research, and on taking the team's studies from a question through to a publication.",
    background: [
      {
        kind: "education",
        title: "Master's in Computer Science and Engineering",
        place: "Dhaka University of Engineering & Technology (DUET)",
        note: "In progress",
      },
      research("Team Lead and Researcher"),
    ],
  }),
  member("rakib-hasan", "Md. Rakib Hasan", {
    headline: "BSc student in Computer Science, Poland",
    location: "Poland",
    bio: "Md. Rakib Hasan is a second-year computer science student in Poland and a researcher at NeuroDx, working with the team on data science and AI studies and their publications.",
    background: [
      {
        kind: "education",
        title: "BSc in Computer Science",
        place: "Poland",
        note: "Second year, 4th semester",
      },
      research(),
    ],
  }),
  member("robiul-islam-yousuf", "Md. Robiul Islam Yousuf", {
    headline: "BSc student in Computer Science, Bangladesh",
    location: "Bangladesh",
    bio: "Md. Robiul Islam Yousuf is studying for a BSc in computer science in Bangladesh and is a researcher at NeuroDx, working with the team on data science and AI studies and their publications.",
    background: [
      { kind: "education", title: "BSc in Computer Science", place: "Bangladesh", note: "In progress" },
      research(),
    ],
  }),
  member("zahid-kamal", "Mohammad Zahid Kamal", {
    headline: "Startup founder in Germany and researcher",
    location: "Germany",
    bio: "Mohammad Zahid Kamal runs a startup company in Germany and is a computer science researcher at NeuroDx, bringing a view from building real products to the team's research.",
    background: [
      { kind: "venture", title: "Founder of a startup company", place: "Germany", note: "Current" },
      research(),
    ],
  }),
  member("mushfiq-azam", "Mushfiq Azam", {
    headline: "Computer science graduate, North South University",
    bio: "Mushfiq Azam completed a BSc in computer science at North South University and is a researcher at NeuroDx, working with the team on data science and AI studies and their publications.",
    background: [
      {
        kind: "education",
        title: "BSc in Computer Science",
        place: "North South University",
        note: "Completed",
      },
      research(),
    ],
  }),
];

/**
 * Team members. Fill `role`, `bio`, `interests` and `links` with real details.
 * Empty values are hidden on the site.
 */
const member = (slug: string, name: string, role = "Researcher") => ({
  slug,
  name,
  role,
  isLead: false,
  photo: `/team/${slug}.jpg`,
  bio: "",
  interests: [] as string[],
  links: { github: "", scholar: "", linkedin: "" },
});

export const teamMembers = [
  { ...member("abdur-rahman", "Abdur Rahman", "Team Lead"), isLead: true },
  member("rakib-hasan", "Md. Rakib Hasan"),
  member("robiul-islam-yousuf", "Md. Robiul Islam Yousuf"),
  member("zahid-kamal", "Mohammad Zahid Kamal"),
  member("mushfiq-azam", "Mushfiq Azam"),
];

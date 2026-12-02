// The people shown on /team. Shared so article pages can show the same author card.
// key is also the /team#key link that opens that person's full profile.

export type TeamMember = {
  key: "vimal" | "swetha";
  name: string;
  role: string;
  summary: string;
  photo: string;
};

export const TEAM: Record<TeamMember["key"], TeamMember> = {
  vimal: {
    key: "vimal",
    name: "Vimal Kumar",
    role: "Founder · IIM Calcutta",
    summary:
      "Thirteen years in product, growth and operations at Star TV, Hotstar, ByteDance and Arré Voice. Founder of two startups. Leads financial models, deal structure and investor relationships.",
    photo: "/team/vimal-kumar.jpg"
  },
  swetha: {
    key: "swetha",
    name: "Swetha Ranganathan",
    role: "Co-founder · Chartered Accountant",
    summary:
      "Ten years in corporate finance, indirect tax and due diligence at BDO India, Tata Consulting Engineers and MGB Advisors, among others. Runs controllership, compliance and every engagement day to day.",
    photo: "/team/swetha-ranganathan.jpg"
  }
};

export const TEAM_EMAIL = { vimal: "vk@primebottomline.vc", swetha: "swetha@primebottomline.vc" } as const;

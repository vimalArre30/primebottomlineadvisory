import type { TeamMember } from "./team";

// Articles shown at /articles. To add one: drop the image in public/articles/ and add an entry here (newest first).
// The body is a list of paragraphs. "## " starts a sub-heading, "→ " lines in a row become a list, **bold** works, and a line of #hashtags is shown small.

export type Article = {
  slug: string;
  title: string;
  dek: string; // one-line summary under the title
  author: TeamMember["key"]; // shown from the Team page data (lib/team.ts)
  date: string; // YYYY-MM-DD
  image: string; // top image on the article page; can be an animated GIF
  thumb?: string; // still used on the list page; defaults to image
  imageAlt: string;
  body: string[];
};

export const ARTICLES: Article[] = [
  {
    slug: "startup-terms-decoded-gtm",
    title: "Startup terms, decoded. Part 1: Go-to-Market (GTM)",
    dek: "Four Indian startups, one pattern: pick one place, one group, one hook, then go deep before you go wide.",
    author: "swetha",
    date: "2026-12-02",
    image: "/articles/weekend-in-my-apartment.gif",
    thumb: "/articles/weekend-in-my-apartment-still.jpg",
    imageAlt: "Children running towards a bouncy castle in an apartment complex, with a chalkboard sign reading “A fun activity today!”",
    body: [
      "## 1. Snabbit",
      "A stall in my apartment with a jumping castle, cotton candy and a 3 visit coupon. Parents downloaded the app because the kids wanted to play. (What I saw in my own building.) Then they used the coupon for the 3 visits. The Snabbit helpers were seen visiting my apartment multiple times in the next 3 months.",
      "## 2. Milkbasket",
      "Reportedly started with a stall in a Gurugram apartment complex, and got its first paying customer there.",
      "## 3. Meesho",
      "Went where its users already were, WhatsApp, instead of asking them to learn a new app. Running on WhatsApp alone, it doubled every month for six months. By May 2019 it had around 500,000 monthly active social store owners, 90 percent of them women. The founder has described WhatsApp as just a go-to-market strategy, not the product itself.",
      "## 4. Zepto",
      "Built a dense network of small dark stores close to residential clusters, so the promise of speed could actually be kept.",
      "## The pattern?",
      "None of them started with “let's reach all of India.”",
      "They picked one place, one group, one hook. Then they went deep before they went wide.",
      "Before running a stall like this, ask:",
      "→ What does it cost to set up?",
      "→ How many downloads does it bring?",
      "→ How many of those become repeat customers?",
      "→ What did each repeat customer cost us?",
      "**GTM in one line:** how you reach the right customer, get them to try you, and make them stay.",
      "**The financial strategy behind it:** how much you will spend to do that, and how you will know it paid off.",
      "In this series, I will decode one startup term at a time, with the money lens on.",
      "#StartupBasics #GoToMarket #GTM #StartupFinance #FounderTips #Bengaluru"
    ]
  }
];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

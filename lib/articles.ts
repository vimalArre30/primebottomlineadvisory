import type { TeamMember } from "./team";

// Articles shown at /notes. To add one: drop the image in public/notes/ and add an entry here (newest first).
// The body is a list of paragraphs:
//   "## " sub-heading · "→ " lines in a row = gold-ruled list · "• " lines = bullet list · "1. " lines = numbered list
//   "@ Label | text" lines = the fact strip (client, engagement…) · **bold** and [link text](url) work inside a paragraph
//   a line starting with # is shown small (hashtags)

export type Article = {
  slug: string;
  title: string;
  dek: string; // one-line summary under the title
  author: TeamMember["key"]; // shown from the Team page data (lib/team.ts)
  date: string; // YYYY-MM-DD
  image: string; // top image on the article page; can be an animated GIF
  thumb?: string; // still used on the list page; defaults to image
  imageAlt: string;
  draft?: boolean; // true = not published: hidden from the list, sitemap and its own URL (404) until removed
  video?: string; // optional wide looping video; shown under the title instead of the image (which stays as list/share picture)
  body: string[];
};

const ALL: Article[] = [
  {
    slug: "structuring-a-growth-partnership",
    draft: true,
    title: "Structuring a growth partnership for a manufacturing client",
    dek: "How a coffee machine maker got a clear partnership structure, with a proposal delivered within 24 hours of the discovery call.",
    author: "swetha",
    date: "2026-12-10",
    image: "/notes/structuring-a-growth-partnership-poster.jpg",
    thumb: "/notes/structuring-a-growth-partnership-still.jpg",
    video: "/notes/structuring-a-growth-partnership.mp4",
    imageAlt:
      "Animated summary of the case: a coffee machine manufacturer, a partner who could open doors, the unclear structure, the key questions, the five steps we took, the solution, what the client walked away with, and the key takeaways.",
    body: [
      "@ Client | Coffee machine manufacturer",
      "@ Engagement | Partnership structuring and deal terms",
      "@ Turnaround | Proposal delivered within 24 hours of the discovery call",
      "## The situation",
      "Our client manufactures and sells coffee machines, which are installed in coworking spaces. They wanted to expand in this space, and an outside partner who knew the founders of many coworking spaces could help them get there.",
      "The client would fund the machines, staff, transport and repairs. The partner would open doors to new coworking spaces and drive the expansion.",
      "Both sides were keen. The structure was not yet clear.",
      "## The questions that needed answers",
      "• Is this a sales business, a rental business, or a revenue-share business?",
      "• Does it need a new entity, or would a contract do?",
      "• Who owns the machines, the brand and the technology?",
      "• How do both sides get a fair return?",
      "• What happens if the partner does not deliver, or someone walks away early?",
      "## What we did",
      "1. **Started with a discovery call.** We got both sides to agree the core model first: revenue share at each coworking space, not machine sales or rentals.",
      "2. **Tested whether a new entity was needed.** Owning machines alone did not justify one. A shared brand and jointly built intellectual property did.",
      "3. **Mapped the money at every coworking space.** A clear order of payment, from tax to the final split. Everyone can see where every rupee goes.",
      "4. **Protected the core business.** Existing coworking spaces, sales and rentals stay with the client. Technology is licensed, not transferred. Budgets, new markets, debt and new partners need both sides to sign off.",
      "5. **Staged the rollout.** Start small, review against revenue targets, and expand only if the numbers hold.",
      "## What the client walked away with",
      "• A clear proposal both sides could react to",
      "• A payment waterfall that can be modelled and tracked",
      "• Safeguards for the existing business",
      "• A phased plan with review points built in",
      "## Key takeaways",
      "• Agree the core model before you negotiate the terms.",
      "• Protect the core business before you share the upside.",
      "• Ask every partner to prove their contribution in measurable revenue.",
      "• Start small and expand only when the numbers hold.",
      "## Planning a partnership or a new venture?",
      "Get the structure right before the first handshake. [Talk to us](/#book)"
    ]
  },
  {
    slug: "startup-terms-decoded-gtm",
    title: "Startup terms, decoded. Part 1: Go-to-Market (GTM)",
    dek: "Four Indian startups, one pattern: pick one place, one group, one hook, then go deep before you go wide.",
    author: "swetha",
    date: "2026-12-02",
    image: "/notes/weekend-in-my-apartment.gif",
    thumb: "/notes/weekend-in-my-apartment-still.jpg",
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

export const ARTICLES = ALL.filter((a) => !a.draft);

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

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
  wide?: boolean; // true for a wide (landscape) image: it goes under the title, full width, and skips the card-to-page morph
  video?: string; // optional wide looping video; shown under the title instead of the image (which stays as list/share picture)
  body: string[];
};

const ALL: Article[] = [
  {
    slug: "hire-a-billing-accountant-or-fix-the-process",
    title: "Should You Hire a Billing Accountant or Fix the Process First?",
    dek: "A textile company cut invoice preparation from 25 minutes to 5 using AI to organise the billing information it already had, with no new software and no extra hire.",
    author: "swetha",
    date: "2026-12-19",
    image: "/notes/hire-or-fix-the-process.jpg",
    thumb: "/notes/hire-or-fix-the-process-still.jpg",
    wide: true,
    imageAlt:
      "Should you hire more people or fix the process first? Invoice time reduced from 25 minutes to 5 minutes, with no new software, no senior hire needed and a smoother billing process. Sometimes the answer isn't more people. It's a better process.",
    body: [
      "**Quick answer: Fix the process first.** A textile job-work company wanted a senior hire after its billing person left. Instead, we used AI to organise the signed quote sheets and past billing patterns into one reference sheet. The same invoice dropped from 25 minutes to 5, and the senior hire wasn't needed.",
      "## Why did billing stall when one person left?",
      "Recently, a textile job-work company I work with as a virtual CFO hit a wall. Their billing person left suddenly.",
      "Nothing else stopped. Orders kept coming in, work kept moving on the floor, and deliveries went out on time. But every day, the invoices piled up a little more.",
      "The company already had billing software. Delivery challans were recorded in it, and invoices were raised from it. The software was never the problem. The problem was knowing how to use it for each customer.",
      "## Why do customers reject invoices?",
      "Every customer had their own preference on which delivery challans could go into one invoice.",
      "• One accepted several order numbers and delivery challans in a single invoice.",
      "• Another wanted a separate invoice for every order number.",
      "• A third had rules that depended on the type of job work done.",
      "Get it wrong, and the customer rejects the invoice. That means rework, delay and a longer wait for payment.",
      "The person who had left carried all of this in their head. A junior accountant had joined the team but never got proper hand-holding or a handover. So when the billing person left, the junior was left guessing.",
      "Then there were the rates. Each customer had agreed rates for different types of job work, captured in a quote sheet signed by the customer. These were printed, some with handwritten revisions, and kept in different places. Before every invoice, someone had to find the right quote sheet, check the rate, and then remember how that customer liked their challans grouped.",
      "One invoice was taking the junior accountant about 25 minutes. Not because the work was hard, but because so much of it was searching, checking and guessing.",
      "## Why look at the process before hiring?",
      "The Chief Manager, Accounts, reached the natural conclusion: the junior needed support, so the company needed a senior hire.",
      "It was a reasonable call. But it also meant a bigger salary on the books. Before taking that step, I asked one question: is this a people problem, or an information problem?",
      "We decided to test the second possibility, without buying anything new.",
      "## How did AI fix it without new software?",
      "First, we scanned the signed quote sheets, handwritten changes included, and gave them to AI. It read through them and gave us back an Excel sheet with customer-wise, job-work-wise rates. What used to be a search through paper became a single sheet that could be searched in seconds. Where a handwritten change was hard to read, we flagged it for confirmation instead of guessing.",
      "Next, we exported the billing report from their software and uploaded that Excel to AI as well. The idea was to let past invoices tell us how each customer actually wanted to be billed. AI looked at which delivery challans had been grouped into which invoices and picked out the patterns. This customer is billed separately for each order number. That one accepts multiple order numbers in one invoice. This one combines different types of job work in a single invoice.",
      "Finally, it pulled the rates and the billing patterns into one consolidated sheet. For any customer, the team could now see the agreed rates and exactly how that customer expects their delivery challans to be grouped, side by side. In effect, we gave the junior accountant the hand-holding that never happened. The invoicing stayed in the existing software. We just added the missing guide.",
      "## What was the result?",
      "The same invoice that took 25 minutes now takes about 5. No hunting, no second-guessing, no guesswork.",
      "No new system. No big spend. And the company could manage without rushing into a senior hire.",
      "To be clear, this isn't an argument against hiring. If the process is sound and the workload is still too heavy, hire. But look at the hours being lost first.",
      "## What to check before adding headcount",
      "• Is the real delay in the work, or in searching for information?",
      "• Are customer-specific rules sitting in one person's head?",
      "• Can your existing records, such as signed quotes and past billing reports, be organised into one reference?",
      "• Are unclear instructions flagged for confirmation, instead of assumed?",
      "A CFO's role goes beyond entries and compliance. It's questioning the assumption behind a cost before that cost is added. Sometimes the answer isn't another employee. It's making the information you already have work harder for you.",
      "Have you seen a hiring decision that was really a process problem? I'd like to hear about it in the comments."
    ]
  },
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

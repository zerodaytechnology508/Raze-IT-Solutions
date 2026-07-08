export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: string; // lucide icon name mapped in components
  benefits: string[];
  deliverables: string[];
  stack: string[];
  timeline: string;
};

export const services: Service[] = [
  {
    slug: "wordpress-development",
    title: "WordPress Development",
    short: "Custom themes, plugins and headless builds on the world's most flexible CMS.",
    description:
      "We build WordPress sites that feel nothing like WordPress — hand-crafted themes, lean plugin architecture and editorial workflows your team will actually enjoy. No page-builder bloat, no 4-second load times.",
    icon: "Globe",
    benefits: [
      "Custom theme built from your brand system, not a template",
      "Editor experience tailored to your content team",
      "Core Web Vitals in the green on every page",
      "Hardened security and automated backups from day one",
    ],
    deliverables: ["Custom theme", "Gutenberg blocks", "Staging pipeline", "Training session", "30-day support"],
    stack: ["WordPress", "PHP 8", "ACF Pro", "Tailwind CSS", "Cloudflare"],
    timeline: "3–6 weeks",
  },
  {
    slug: "woocommerce-stores",
    title: "WooCommerce Stores",
    short: "Conversion-tuned storefronts with checkout flows built to sell.",
    description:
      "From catalog architecture to one-page checkout, we design WooCommerce stores around a single metric: revenue per visitor. Payments, shipping zones, tax rules and abandoned-cart recovery — wired and tested.",
    icon: "ShoppingCart",
    benefits: [
      "Checkout optimised to reduce abandonment",
      "Product architecture that scales past 10,000 SKUs",
      "Local and international payment gateways",
      "Analytics events on every step of the funnel",
    ],
    deliverables: ["Store build", "Payment setup", "Shipping & tax config", "Email automation", "Conversion audit"],
    stack: ["WooCommerce", "Stripe", "PayPal", "Klaviyo", "GA4"],
    timeline: "4–8 weeks",
  },
  {
    slug: "shopify-development",
    title: "Shopify Development",
    short: "Custom Shopify themes and headless storefronts on Hydrogen.",
    description:
      "Liquid theme development, checkout extensibility and headless Hydrogen builds for brands that have outgrown template stores. We migrate catalogs, preserve SEO and ship stores that load instantly.",
    icon: "Store",
    benefits: [
      "Bespoke theme, pixel-matched to your brand",
      "Sub-second storefront performance",
      "Apps replaced with native code wherever possible",
      "Zero-loss migration of products, customers and orders",
    ],
    deliverables: ["Theme development", "App integration", "Migration", "Speed optimization", "Launch QA"],
    stack: ["Shopify", "Liquid", "Hydrogen", "Remix", "GraphQL"],
    timeline: "4–8 weeks",
  },
  {
    slug: "landing-pages",
    title: "Landing Pages",
    short: "High-velocity pages engineered for a single conversion goal.",
    description:
      "One page, one job. We pair persuasive copy structure with motion design and ruthless performance budgets to build landing pages that turn ad spend into pipeline.",
    icon: "Rocket",
    benefits: [
      "Message hierarchy mapped to your funnel stage",
      "A/B-test-ready sections and variants",
      "Loads in under a second on 4G",
      "Pixel-perfect across every device",
    ],
    deliverables: ["Wireframe", "Copy structure", "Design & build", "Analytics wiring", "Variant pack"],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "GA4", "Meta Pixel"],
    timeline: "1–2 weeks",
  },
  {
    slug: "business-websites",
    title: "Business Websites",
    short: "Credibility-first websites for growing companies.",
    description:
      "Your website is your best salesperson. We build business sites that communicate authority in the first five seconds — clear positioning, fast pages and calls to action placed where decisions happen.",
    icon: "Briefcase",
    benefits: [
      "Positioning and messaging workshop included",
      "Designed to convert visitors into enquiries",
      "Easy self-service content updates",
      "Structured data for rich search results",
    ],
    deliverables: ["Sitemap & wireframes", "Design system", "Development", "CMS setup", "SEO foundation"],
    stack: ["Next.js", "WordPress", "Tailwind CSS", "Vercel", "Cloudflare"],
    timeline: "3–5 weeks",
  },
  {
    slug: "corporate-websites",
    title: "Corporate Websites",
    short: "Enterprise-grade web platforms with governance built in.",
    description:
      "Multi-department, multi-region, multi-language. We architect corporate platforms with editorial governance, accessibility compliance and the performance discipline enterprise traffic demands.",
    icon: "Building2",
    benefits: [
      "WCAG 2.2 AA accessibility compliance",
      "Multi-language and multi-region architecture",
      "Role-based editorial workflows",
      "Enterprise hosting, monitoring and SLAs",
    ],
    deliverables: ["Technical architecture", "Design system", "Component library", "Governance docs", "Team training"],
    stack: ["Next.js", "TypeScript", "Headless CMS", "AWS", "Datadog"],
    timeline: "8–14 weeks",
  },
  {
    slug: "meta-ads",
    title: "Meta Ads",
    short: "Full-funnel Facebook & Instagram campaigns that scale profitably.",
    description:
      "Creative testing frameworks, audience architecture and pixel-perfect tracking. We manage Meta campaigns as engineers — every dirham of spend measured against pipeline, not vanity metrics.",
    icon: "Megaphone",
    benefits: [
      "Creative testing matrix refreshed weekly",
      "Server-side Conversions API tracking",
      "Audience layering from cold to converted",
      "Weekly reporting tied to revenue",
    ],
    deliverables: ["Account audit", "Pixel & CAPI setup", "Creative briefs", "Campaign management", "Weekly reports"],
    stack: ["Meta Ads Manager", "CAPI", "GA4", "GTM", "Looker Studio"],
    timeline: "Ongoing",
  },
  {
    slug: "google-ads",
    title: "Google Ads",
    short: "Search, Performance Max and remarketing tuned for ROAS.",
    description:
      "Intent is the highest-quality traffic on earth. We structure Google Ads accounts around search-term truth, negative discipline and landing-page alignment to lower CPA quarter after quarter.",
    icon: "Target",
    benefits: [
      "Keyword architecture built from search-term data",
      "Quality Scores that lower your CPC",
      "Landing pages aligned to every ad group",
      "Transparent, revenue-first reporting",
    ],
    deliverables: ["Account restructure", "Conversion tracking", "Ad copy library", "Bid strategy", "Monthly optimization"],
    stack: ["Google Ads", "GA4", "GTM", "Looker Studio", "CallRail"],
    timeline: "Ongoing",
  },
  {
    slug: "seo",
    title: "SEO",
    short: "Technical, on-page and authority SEO that compounds.",
    description:
      "Rankings are earned with architecture, content and patience. We fix the technical debt search engines punish, build content that answers real queries and earn links that move authority.",
    icon: "TrendingUp",
    benefits: [
      "Full technical audit with prioritised fixes",
      "Content strategy mapped to search intent",
      "Digital PR and authority building",
      "Rank tracking with honest attribution",
    ],
    deliverables: ["Technical audit", "Keyword map", "Content calendar", "Link building", "Monthly reporting"],
    stack: ["Ahrefs", "Screaming Frog", "Search Console", "GA4", "Surfer"],
    timeline: "Ongoing",
  },
  {
    slug: "hosting",
    title: "Hosting",
    short: "Managed, monitored, hardened infrastructure for your site.",
    description:
      "Hosting you never have to think about. Edge caching, daily backups, malware scanning, uptime monitoring and a team that answers when something looks wrong — before you notice it.",
    icon: "Server",
    benefits: [
      "99.9% uptime with proactive monitoring",
      "Global CDN and edge caching",
      "Daily off-site backups",
      "Free SSL and firewall management",
    ],
    deliverables: ["Migration", "CDN setup", "SSL & firewall", "Monitoring", "Monthly reports"],
    stack: ["Cloudflare", "AWS", "LiteSpeed", "Vercel", "UptimeRobot"],
    timeline: "48-hour setup",
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance",
    short: "Updates, security and small improvements — handled monthly.",
    description:
      "Websites decay without care. Our maintenance retainers cover core updates, security patching, performance checks and a monthly block of development hours for continuous improvement.",
    icon: "Wrench",
    benefits: [
      "Core, plugin and dependency updates",
      "Security scanning and patching",
      "Monthly performance review",
      "Priority support with guaranteed response times",
    ],
    deliverables: ["Update schedule", "Security monitoring", "Dev hours", "Monthly report", "Emergency support"],
    stack: ["ManageWP", "Wordfence", "Sentry", "GitHub", "Slack"],
    timeline: "Ongoing",
  },
  {
    slug: "website-migration",
    title: "Website Migration",
    short: "Zero-downtime moves between hosts, stacks and platforms.",
    description:
      "Host to host, WordPress to headless, Shopify to Shopify Plus — we plan migrations like flight paths. DNS choreography, redirect maps and SEO preservation mean your traffic never notices the move.",
    icon: "ArrowLeftRight",
    benefits: [
      "Zero-downtime cutover strategy",
      "Full 301 redirect mapping",
      "SEO equity preserved and verified",
      "Post-migration monitoring for 30 days",
    ],
    deliverables: ["Migration plan", "Staging rehearsal", "Redirect map", "Cutover", "Verification report"],
    stack: ["rsync", "WP-CLI", "Cloudflare", "Screaming Frog", "Search Console"],
    timeline: "1–3 weeks",
  },
  {
    slug: "speed-optimization",
    title: "Speed Optimization",
    short: "Core Web Vitals rescue for slow, heavy websites.",
    description:
      "Every 100ms of latency costs conversions. We profile your site the way engineers profile software — render-blocking audits, image pipelines, caching layers and code-splitting until the numbers turn green.",
    icon: "Gauge",
    benefits: [
      "Guaranteed Core Web Vitals improvement",
      "Before/after Lighthouse reports",
      "Image and font delivery pipelines",
      "Caching architecture that survives traffic spikes",
    ],
    deliverables: ["Performance audit", "Optimization sprint", "Before/after report", "Caching setup", "Monitoring"],
    stack: ["Lighthouse", "WebPageTest", "Cloudflare", "Sharp", "Redis"],
    timeline: "1–2 weeks",
  },
  {
    slug: "branding",
    title: "Branding",
    short: "Identity systems that make your company unmistakable.",
    description:
      "Logo, palette, typography, voice — designed as one system with rules your whole team can follow. We build brands that survive contact with the real world: pitch decks, packaging, ads and the web.",
    icon: "Palette",
    benefits: [
      "Strategy-first identity, not just a logo",
      "Complete usage guidelines",
      "Assets for print, web and social",
      "Design tokens ready for your website",
    ],
    deliverables: ["Brand strategy", "Logo suite", "Color & type system", "Brand guidelines", "Asset library"],
    stack: ["Figma", "Illustrator", "After Effects", "Notion", "Zeroheight"],
    timeline: "3–5 weeks",
  },
  {
    slug: "digital-solutions",
    title: "Digital Solutions",
    short: "Custom web apps, dashboards, portals and integrations.",
    description:
      "When off-the-shelf stops fitting, we build. Client portals, booking engines, internal dashboards, API integrations — scoped tightly, engineered cleanly and shipped with documentation.",
    icon: "Cpu",
    benefits: [
      "Scoped MVPs that ship in weeks, not quarters",
      "Clean, documented, testable codebases",
      "Integrations with the tools you already use",
      "Long-term ownership — you keep the code",
    ],
    deliverables: ["Technical spec", "MVP build", "API integrations", "Documentation", "Handover"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Node.js", "AWS"],
    timeline: "4–12 weeks",
  },
];

export const stats = [
  { value: 240, suffix: "+", label: "Projects shipped" },
  { value: 98, suffix: "%", label: "Client retention" },
  { value: 12, suffix: "×", label: "Avg. ROAS on managed ads" },
  { value: 0.9, suffix: "s", label: "Median page load we deliver", decimals: 1 },
];

export const clients = [
  "Northwind Logistics", "Vertex Capital", "Solara Skincare", "Atlas Dental",
  "Meridian Legal", "Pulse Fitness", "Everline Realty", "Cobalt Motors",
];

export type Project = {
  slug: string;
  title: string;
  category: "WordPress" | "E-Commerce" | "Web App" | "Marketing" | "Branding";
  summary: string;
  challenge: string;
  result: string;
  before: { label: string; value: string };
  after: { label: string; value: string };
  stack: string[];
  year: string;
  gradient: string;
};

export const projects: Project[] = [
  {
    slug: "solara-skincare",
    title: "Solara Skincare",
    category: "E-Commerce",
    summary: "Shopify Plus rebuild for a DTC skincare brand scaling past 8 figures.",
    challenge: "A template theme buckling under 40+ apps, 6-second loads and a checkout losing a third of its carts.",
    result: "Custom theme with native features replacing 28 apps. Conversion rate up 41% in the first quarter.",
    before: { label: "Load time", value: "6.2s" },
    after: { label: "Load time", value: "0.8s" },
    stack: ["Shopify Plus", "Liquid", "Klaviyo", "GA4"],
    year: "2025",
    gradient: "from-[#1B9C68]/40 via-[#0D2C22] to-[#071A16]",
  },
  {
    slug: "vertex-capital",
    title: "Vertex Capital",
    category: "WordPress",
    summary: "Corporate platform for a private equity firm with strict compliance needs.",
    challenge: "A dated site that undermined credibility with institutional investors and failed accessibility review.",
    result: "Headless WordPress with a bespoke design system. Passed WCAG 2.2 AA audit on first review.",
    before: { label: "Lighthouse", value: "54" },
    after: { label: "Lighthouse", value: "99" },
    stack: ["WordPress", "Next.js", "TypeScript", "Vercel"],
    year: "2025",
    gradient: "from-[#44D68A]/30 via-[#0D2C22] to-[#071A16]",
  },
  {
    slug: "pulse-fitness",
    title: "Pulse Fitness",
    category: "Web App",
    summary: "Member portal and class-booking engine for a 9-location gym chain.",
    challenge: "Front-desk staff drowning in phone bookings; no-shows eating 20% of class capacity.",
    result: "Self-serve booking with waitlists and reminders. No-shows down to 4%, front-desk calls down 70%.",
    before: { label: "No-show rate", value: "20%" },
    after: { label: "No-show rate", value: "4%" },
    stack: ["Next.js", "PostgreSQL", "Stripe", "Twilio"],
    year: "2024",
    gradient: "from-[#B7FFD8]/20 via-[#0D2C22] to-[#071A16]",
  },
  {
    slug: "atlas-dental",
    title: "Atlas Dental",
    category: "Marketing",
    summary: "Google Ads and landing-page program for a multi-clinic dental group.",
    challenge: "CPA of $210 per booked appointment with agency reports nobody could decode.",
    result: "Rebuilt account structure and intent-matched landing pages. CPA down to $62 within 90 days.",
    before: { label: "Cost per booking", value: "$210" },
    after: { label: "Cost per booking", value: "$62" },
    stack: ["Google Ads", "GA4", "Next.js", "CallRail"],
    year: "2025",
    gradient: "from-[#1B9C68]/35 via-[#0D2C22] to-[#071A16]",
  },
  {
    slug: "everline-realty",
    title: "Everline Realty",
    category: "WordPress",
    summary: "Property portal with MLS integration and neighbourhood guides.",
    challenge: "Listings synced manually, going stale within hours in a fast market.",
    result: "Automated MLS sync every 15 minutes with map search. Organic traffic tripled in six months.",
    before: { label: "Organic sessions/mo", value: "4.1k" },
    after: { label: "Organic sessions/mo", value: "12.6k" },
    stack: ["WordPress", "ACF", "Mapbox", "Cloudflare"],
    year: "2024",
    gradient: "from-[#44D68A]/25 via-[#0D2C22] to-[#071A16]",
  },
  {
    slug: "cobalt-motors",
    title: "Cobalt Motors",
    category: "Branding",
    summary: "Full identity and launch site for an EV servicing startup.",
    challenge: "A technical founding team with a great service and zero brand presence.",
    result: "Identity system, voice guidelines and a cinematic launch site. Booked out for 8 weeks at launch.",
    before: { label: "Brand assets", value: "0" },
    after: { label: "Launch bookings", value: "8 wks" },
    stack: ["Figma", "Next.js", "GSAP", "Vercel"],
    year: "2024",
    gradient: "from-[#B7FFD8]/15 via-[#0D2C22] to-[#071A16]",
  },
];

export const testimonials = [
  {
    quote:
      "They rebuilt our store and our conversion rate jumped 41% in a quarter. The team communicates like engineers and designs like an agency twice their price.",
    name: "Sofia Marchetti",
    role: "Founder, Solara Skincare",
  },
  {
    quote:
      "The first agency that showed us reports we could actually read. Cost per booking dropped from $210 to $62 and stayed there.",
    name: "Dr. James Okafor",
    role: "Director, Atlas Dental Group",
  },
  {
    quote:
      "Our investors commented on the new site in our next raise. That alone paid for the project ten times over.",
    name: "Daniel Reeves",
    role: "Partner, Vertex Capital",
  },
  {
    quote:
      "Migration weekend came and went and nobody noticed a thing — which is exactly what they promised. Traffic never dipped.",
    name: "Amara Chen",
    role: "Head of Digital, Everline Realty",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We interview stakeholders, audit your current presence and define the single metric this project must move. Everything downstream answers to it.",
    duration: "Week 1",
  },
  {
    step: "02",
    title: "Planning",
    description:
      "Sitemap, technical architecture, content inventory and a project plan with real dates. You'll know exactly what ships and when.",
    duration: "Week 1–2",
  },
  {
    step: "03",
    title: "UI / UX Design",
    description:
      "Wireframes first, then high-fidelity design in Figma. Motion prototypes for key interactions so nothing is a surprise in build.",
    duration: "Week 2–4",
  },
  {
    step: "04",
    title: "Development",
    description:
      "Component-driven builds on a staging environment you can watch in real time. Weekly demos, honest changelogs, no black boxes.",
    duration: "Week 4–7",
  },
  {
    step: "05",
    title: "Testing",
    description:
      "Cross-browser and device QA, accessibility audit, performance profiling and content review against a published checklist.",
    duration: "Week 7–8",
  },
  {
    step: "06",
    title: "Deployment",
    description:
      "DNS choreography, redirect verification, analytics confirmation and a launch-day war room. We stay online until you're stable.",
    duration: "Launch",
  },
  {
    step: "07",
    title: "Maintenance",
    description:
      "Updates, monitoring, security and a monthly block of improvement hours. Websites are gardens, not monuments.",
    duration: "Ongoing",
  },
];

export const techStack = [
  "Next.js", "React", "TypeScript", "WordPress", "WooCommerce", "Shopify",
  "Tailwind CSS", "Three.js", "GSAP", "Node.js", "PostgreSQL", "PHP",
  "Figma", "AWS", "Vercel", "Cloudflare", "GA4", "Google Ads", "Meta Ads",
];

export const whyUs = [
  {
    icon: "Zap",
    title: "Performance is non-negotiable",
    description: "Every site we ship targets 95+ Lighthouse scores. Speed is a feature we refuse to trade away.",
  },
  {
    icon: "Eye",
    title: "Radical transparency",
    description: "Staging links from week one, weekly demos and reports written in plain language, not agency fog.",
  },
  {
    icon: "LineChart",
    title: "Measured against revenue",
    description: "Design awards are nice. Pipeline is better. Every decision traces back to a business metric.",
  },
  {
    icon: "ShieldCheck",
    title: "You own everything",
    description: "Code, accounts, designs, documentation — it's all yours from day one. No hostage situations.",
  },
  {
    icon: "Users",
    title: "Senior people, small teams",
    description: "Your project is handled by the people you met on the first call. Nothing gets handed down.",
  },
  {
    icon: "Clock",
    title: "Deadlines that hold",
    description: "We plan honestly, pad nothing and hit dates. 94% of our projects launch on or before schedule.",
  },
];

export type Tier = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

export const pricingTiers: Tier[] = [
  {
    name: "Starter",
    price: "$690",
    period: "one-time",
    description: "A polished landing page or micro-site to get you live fast.",
    features: [
      "1–3 page website",
      "Custom design (no templates)",
      "Mobile responsive",
      "Contact form & WhatsApp CTA",
      "Basic on-page SEO",
      "1 revision round",
      "Delivery in 10 days",
    ],
    cta: "Start a project",
  },
  {
    name: "Professional",
    price: "$1,890",
    period: "one-time",
    description: "Full business website with CMS, blog and SEO foundation.",
    features: [
      "Up to 10 pages",
      "CMS you can edit yourself",
      "Blog & article system",
      "Speed optimization included",
      "Schema & technical SEO",
      "Analytics dashboard",
      "2 revision rounds",
      "30-day post-launch support",
    ],
    highlighted: true,
    cta: "Most popular",
  },
  {
    name: "Business",
    price: "$3,900",
    period: "one-time",
    description: "E-commerce or advanced site with integrations and automation.",
    features: [
      "E-commerce or 20+ pages",
      "Payment & shipping setup",
      "Email automation",
      "Custom integrations",
      "Advanced SEO setup",
      "Conversion tracking",
      "3 revision rounds",
      "60-day post-launch support",
    ],
    cta: "Start a project",
  },
  {
    name: "Enterprise",
    price: "$9,500",
    period: "from",
    description: "Corporate platforms, portals and multi-region architecture.",
    features: [
      "Custom architecture",
      "Multi-language / multi-region",
      "WCAG 2.2 AA accessibility",
      "Dedicated project manager",
      "SLA-backed support",
      "Team training & documentation",
      "Unlimited revisions in scope",
      "90-day post-launch support",
    ],
    cta: "Book a consultation",
  },
  {
    name: "Custom",
    price: "Let's talk",
    period: "",
    description: "Ads management, SEO retainers, maintenance or something unusual.",
    features: [
      "Meta & Google Ads management",
      "Monthly SEO retainers",
      "Maintenance plans from $99/mo",
      "Hosting from $29/mo",
      "Migration projects",
      "Scoped to your exact needs",
    ],
    cta: "Request a quote",
  },
];

export const featureMatrix = {
  columns: ["Starter", "Professional", "Business", "Enterprise"],
  rows: [
    { feature: "Custom design", values: [true, true, true, true] },
    { feature: "Pages included", values: ["1–3", "10", "20+", "Unlimited"] },
    { feature: "Editable CMS", values: [false, true, true, true] },
    { feature: "E-commerce", values: [false, false, true, true] },
    { feature: "Speed optimization", values: ["Basic", "Full", "Full", "Full"] },
    { feature: "SEO setup", values: ["On-page", "Technical", "Advanced", "Advanced"] },
    { feature: "Integrations", values: [false, "1", "3", "Unlimited"] },
    { feature: "Accessibility audit", values: [false, false, true, true] },
    { feature: "Dedicated PM", values: [false, false, false, true] },
    { feature: "Post-launch support", values: ["14 days", "30 days", "60 days", "90 days"] },
  ] as { feature: string; values: (string | boolean)[] }[],
};

export type FAQ = { q: string; a: string; category: string };

export const faqs: FAQ[] = [
  {
    category: "Projects",
    q: "How long does a typical website take?",
    a: "Landing pages ship in 1–2 weeks, business websites in 3–5 weeks, e-commerce in 4–8 weeks and enterprise platforms in 8–14 weeks. We publish a dated plan in week one and 94% of our projects launch on or before schedule.",
  },
  {
    category: "Projects",
    q: "Do you work with clients outside Pakistan?",
    a: "Yes — most of our clients are in the US, UK, UAE and Australia. We overlap working hours with your timezone for calls and run everything through shared staging links, Slack and weekly demos.",
  },
  {
    category: "Projects",
    q: "Will I be able to update the website myself?",
    a: "Absolutely. Every Professional-tier project and above ships with a CMS tailored to your content, plus a recorded training session. If you can use a document editor, you can update your site.",
  },
  {
    category: "Pricing",
    q: "Do you require full payment upfront?",
    a: "No. Standard projects are split 40% to start, 40% at design approval and 20% at launch. Enterprise projects follow milestone-based invoicing agreed in the contract.",
  },
  {
    category: "Pricing",
    q: "Are there any hidden or recurring costs?",
    a: "Your quote covers everything scoped. The only recurring costs are third-party essentials — domain, hosting and any paid tools you choose — which we list transparently before you sign.",
  },
  {
    category: "Pricing",
    q: "What does a maintenance plan include?",
    a: "Core and plugin updates, security scanning, daily backups, uptime monitoring, a monthly performance check and a block of development hours for small improvements. Plans start at $99/month.",
  },
  {
    category: "Technical",
    q: "WordPress or custom code — which should I choose?",
    a: "It depends on who edits your content and how often. WordPress wins for content-heavy teams; Next.js wins for performance-critical marketing sites and web apps. We'll recommend one in discovery and explain exactly why.",
  },
  {
    category: "Technical",
    q: "Will my website be fast?",
    a: "Yes — it's contractual on request. We target 95+ Lighthouse performance and green Core Web Vitals on every build, and we hand over before/after reports so you can verify it yourself.",
  },
  {
    category: "Technical",
    q: "Can you migrate my existing site without losing SEO?",
    a: "Yes. We crawl your current site, build a full 301 redirect map, preserve metadata and monitor Search Console for 30 days after cutover. Zero-downtime migration is our standard, not an upgrade.",
  },
  {
    category: "Marketing",
    q: "What budget do I need for Meta or Google Ads?",
    a: "We recommend a minimum media spend of $1,000/month to gather meaningful data, with most clients between $2,000–$15,000/month. Our management fee is flat and quoted upfront — never a hidden percentage.",
  },
  {
    category: "Marketing",
    q: "How soon will SEO show results?",
    a: "Technical fixes often move rankings within weeks; content and authority building typically compound over 3–6 months. We report honestly every month — no vanity metrics, no guaranteed-#1 nonsense.",
  },
  {
    category: "Support",
    q: "What happens after launch?",
    a: "Every project includes a post-launch support window (14–90 days by tier) covering bugs and adjustments. After that, most clients move to a maintenance plan; others take full ownership with our documentation.",
  },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  content: string[];
};

export const posts: Post[] = [
  {
    slug: "core-web-vitals-2026",
    title: "Core Web Vitals in 2026: What actually moves the needle",
    excerpt:
      "INP replaced FID, and most 'speed plugins' still optimise for 2019. Here's the short list of fixes that reliably turn red scores green.",
    category: "Performance",
    date: "2026-06-18",
    readTime: "8 min",
    content: [
      "Every quarter we audit dozens of websites, and the same pattern repeats: owners have installed three caching plugins, minified everything twice, and their Interaction to Next Paint is still over 500ms. The problem is rarely what the plugins fix.",
      "The biggest INP offenders we see are third-party scripts executing on the main thread. Chat widgets, heatmaps, tag managers stuffed with forgotten pixels — each one queues work exactly when the user tries to interact. Before touching your own code, audit what you've invited in.",
      "Second: images. Not compression — delivery. Serving a 2400px hero to a 390px phone wastes more bytes than any minifier will ever save. Responsive srcsets, AVIF with WebP fallback and priority hints on above-the-fold images fix LCP more reliably than any plugin.",
      "Third: fonts. Self-host them, subset them, preload the one weight your headline uses and let the rest swap. A 400ms font-blocking delay is invisible in a waterfall chart and painfully visible to a user.",
      "None of this requires rebuilding your site. It requires measuring — real profiles on real devices — and fixing the top of the list instead of the easy bottom. That discipline is the entire difference between a 60 and a 95.",
    ],
  },
  {
    slug: "wordpress-vs-nextjs",
    title: "WordPress vs Next.js: an honest decision framework",
    excerpt:
      "We build both, so we have no stack to sell you. The right answer depends on three questions about your team, not the technology.",
    category: "Development",
    date: "2026-05-30",
    readTime: "6 min",
    content: [
      "Agencies that only build WordPress will tell you WordPress. Agencies that only build React will tell you React. We ship both weekly, so here is the framework we actually use with clients.",
      "Question one: who edits content, and how often? If a marketing team publishes daily without developer help, WordPress's editorial tooling is still unmatched. If content changes quarterly and goes through a developer anyway, a headless or fully static approach removes an entire class of maintenance.",
      "Question two: what does the site need to do? Brochure sites, blogs and news-driven sites sit comfortably in WordPress. Anything with real application logic — dashboards, portals, booking flows, personalisation — belongs in a framework like Next.js where you control the runtime.",
      "Question three: what's your appetite for maintenance? WordPress needs updates, security patching and plugin discipline forever. A static Next.js site can run for a year untouched. That operational cost belongs in your comparison, not just the build quote.",
      "The hybrid answer — WordPress as a headless CMS behind a Next.js frontend — is genuinely excellent, but only when a team exists to justify both halves. Choose the simplest stack that answers all three questions, and revisit when the answers change.",
    ],
  },
  {
    slug: "meta-ads-creative-testing",
    title: "The creative testing system behind our best Meta accounts",
    excerpt:
      "Audiences are automated now. Creative is the last lever you control — and most accounts test it like it's 2018.",
    category: "Marketing",
    date: "2026-05-12",
    readTime: "7 min",
    content: [
      "Meta's automation has quietly absorbed most of what media buyers used to do. Detailed targeting matters less every quarter; Advantage+ decides more every quarter. The lever that remains — the one the algorithm cannot generate for you — is creative.",
      "Our system is a weekly rhythm, not a monthly refresh. Every account runs a persistent testing campaign at 10–20% of spend, isolated from the scaling campaigns so tests never cannibalise performance.",
      "We test one variable at a time, in batches of three. Hook first — the opening 2 seconds of video or the first line of primary text — because it explains more variance than everything else combined. Then format, then angle, then offer framing.",
      "Winners graduate on a rule, not a feeling: beat the control's cost per result over at least 50 results. Feelings are how accounts end up scaling a pretty ad that doesn't convert.",
      "The compounding effect is the point. An account testing 12 creatives a month doesn't just find winners faster — it builds a library of validated hooks and angles that makes every future test smarter. Start the rhythm this week; it pays in a quarter.",
    ],
  },
  {
    slug: "website-migration-checklist",
    title: "The zero-downtime migration checklist we use on every project",
    excerpt:
      "Migrations fail in predictable places. This is the exact sequence that has kept our last 60 migrations invisible to traffic.",
    category: "Development",
    date: "2026-04-22",
    readTime: "9 min",
    content: [
      "A migration is a controlled emergency. Done right, nobody notices. Done wrong, you spend a weekend explaining to a client why their rankings dropped and their forms stopped sending. The difference is sequence.",
      "Two weeks out: full crawl of the existing site. Every URL, every redirect already in place, every form endpoint, every third-party script. This crawl becomes the contract the new site must honour.",
      "One week out: staging rehearsal. We perform the entire cutover on a staging domain — database move, DNS simulation via hosts file, redirect map verification with a fresh crawl. Every issue found here is an issue that never reaches production.",
      "Cutover day: lower DNS TTL to 300 seconds the night before. Freeze content. Move data, verify checksums, switch DNS during your lowest-traffic hour and watch both origins until the old one goes silent.",
      "The 30 days after matter as much as the day itself: Search Console monitoring for crawl errors, rank tracking on money pages, and a standing rule that the old hosting stays paid and untouched for a month. Rollbacks you never need are the cheapest insurance in this industry.",
    ],
  },
  {
    slug: "branding-before-website",
    title: "Why branding before web design saves you twice",
    excerpt:
      "Half the 'website problems' clients bring us are actually brand problems wearing a website costume.",
    category: "Design",
    date: "2026-03-28",
    readTime: "5 min",
    content: [
      "A familiar call: 'Our website feels off. Can you redesign it?' We audit it, and the site is fine — competent layout, decent speed. What's missing is a point of view. No palette that means anything, headlines that could belong to any company in the industry, photography from the same stock libraries as their competitors.",
      "That's not a website problem. A redesign without brand work just produces a newer version of the same anonymity.",
      "Brand-first projects run differently. Strategy defines who the company is for and what it refuses to be. Identity turns that into color, type, voice and image rules. Only then does web design begin — and suddenly every decision has a reason. The homepage hero writes itself because the positioning already exists.",
      "The economics are straightforward: brand-first clients approve designs in fewer rounds, because there's a system to evaluate against instead of taste. Fewer rounds means smaller invoices and faster launches.",
      "If your budget forces a choice, do a compact brand sprint before a smaller website, not a bigger website with no brand. The site you build second will outlive two redesigns built the other way around.",
    ],
  },
  {
    slug: "seo-technical-debt",
    title: "Technical SEO debt: the silent tax on your rankings",
    excerpt:
      "Content gets the credit, but architecture decides the ceiling. Six technical issues we find on almost every audit.",
    category: "SEO",
    date: "2026-03-02",
    readTime: "7 min",
    content: [
      "Most SEO conversations start with content and end with links. Fair enough — both matter. But we run technical audits weekly, and the same six issues quietly cap rankings on site after site, regardless of how good the content is.",
      "One: crawl waste. Faceted URLs, parameter duplicates and paginated archives eating crawl budget while money pages wait. Two: internal linking that buries key pages four clicks deep — depth is a relevance signal whether you like it or not.",
      "Three: Core Web Vitals failures on mobile, where most crawling and most of your traffic happens. Four: structured data that's missing, broken or contradicts the visible page, forfeiting rich results to competitors.",
      "Five: soft 404s and redirect chains from old migrations, leaking equity one hop at a time. Six: JavaScript-rendered content that looks fine in a browser and arrives empty in the initial HTML.",
      "None of these are glamorous. All of them are fixable in a focused sprint. And the compounding is real: technical fixes raise the return on every article you've already published. Pay down the debt before writing the next post — the interest rate on this one is brutal.",
    ],
  },
];

export const timeline = [
  { year: "2019", title: "Founded in Lahore", text: "Two developers, one desk, a promise: never ship slow websites." },
  { year: "2020", title: "First international clients", text: "Word of mouth brings projects from the UK and UAE. Remote-first becomes permanent." },
  { year: "2022", title: "Marketing division launches", text: "Clients kept asking who should run their ads. We built the answer in-house." },
  { year: "2023", title: "100th project shipped", text: "Crossed 100 launches with a 98% client retention rate we still defend today." },
  { year: "2025", title: "Enterprise practice", text: "First WCAG-certified corporate platforms and multi-region builds." },
  { year: "2026", title: "Today", text: "A senior team of 14 shipping web, commerce and growth for clients on four continents." },
];

export const values = [
  { title: "Craft over volume", text: "We take fewer projects and finish them properly. Our calendar protects our quality." },
  { title: "Honesty in estimates", text: "Real timelines, real budgets, real trade-offs — stated before you sign, not discovered after." },
  { title: "Performance as ethics", text: "Slow software disrespects the person using it. We treat speed as a duty, not a feature." },
  { title: "Ownership transfer", text: "Everything we make is yours: code, accounts, files, docs. Good work doesn't need hostages." },
];

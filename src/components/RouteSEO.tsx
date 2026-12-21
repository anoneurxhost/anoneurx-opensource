import { useLocation, matchPath } from "react-router-dom";
import SEO from "./SEO";
import { projects } from "@/pages/opensource/data";
import { canonicalUrl } from "@/lib/site";

/**
 * Site-wide SEO injector. Mounted once in PublicLayout, it looks up the current
 * pathname in the map below and injects a unique <SEO /> with title,
 * description, canonical, OG, Twitter and JSON-LD for that route.
 *
 * Pages that already render their own <SEO /> component simply override this
 * via react-helmet-async's dedupe on <title> / <meta name|property>.
 */

type Entry = {
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: object | object[];
  /** Overrides the canonical/og:url path (used by /share/* aliases). */
  canonicalPath?: string;
  noindex?: boolean;
};

const BREADCRUMB = (items: { name: string; item: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: canonicalUrl(it.item),
  })),
});

const humanize = (s?: string) =>
  (s || "")
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

/** Display names are authored in the registry (e.g. "LYNX", "Black Wall OS"). */
const projectName = (id?: string) =>
  projects.find((p) => p.id === id)?.name ?? humanize(id);

/** Titles and per-page blurbs for /opensource/:id/:subPage. */
const SUBPAGE_META: Record<string, { title: string; description: string }> = {
  features: { title: "Features", description: "Capabilities and technical highlights" },
  download: { title: "Download", description: "Releases, artefacts and install instructions" },
  demo: { title: "Demo", description: "A guided walkthrough of the interface" },
  changelog: { title: "Changelog", description: "Release history and version notes" },
  roadmap: { title: "Roadmap", description: "What ships next" },
  faq: { title: "FAQ", description: "Frequently asked questions" },
  security: { title: "Security", description: "Disclosure policy and threat model" },
  privacy: { title: "Privacy Policy", description: "Data practices" },
  contributors: { title: "Contributors", description: "Maintainers, contributors and testers" },
};

// Exact-path map. For dynamic routes we fall back to pattern matching below.
const map: Record<string, Entry> = {
  "/opensource/community": { title: "Anoneurx Community", description: "Events, forums, mentorship and leaderboards — the Anoneurx developer community." },
  "/opensource/events/upcoming": { title: "Upcoming Community Events", description: "Every upcoming Anoneurx community event in one place." },
  "/opensource/events/past": { title: "Past Community Events", description: "Recaps and recordings of past Anoneurx community events." },
  "/opensource/events/host": { title: "Host an Anoneurx Event", description: "Run a local Anoneurx meetup, workshop or hackathon — request sponsorship and swag." },
  "/opensource": {
    title: "Anoneurx Open Source — Projects, Libraries & Templates",
    description: "Explore Anoneurx open source — projects, libraries, packages, templates and VS Code extensions. Free forever, community-driven.",
    image: "/og-images/opensource/og-opensource.png",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Anoneurx Open Source",
      url: canonicalUrl("/opensource"),
      description: "The Anoneurx open source ecosystem — projects, libraries, packages, templates and VS Code extensions.",
    },
  },
  "/opensource/about": { title: "About Anoneurx Open Source", description: "Why Anoneurx invests in open source and how the community is governed." },
  "/opensource/projects": { title: "Anoneurx Open Source Projects", description: "Every open source project maintained by Anoneurx and its community." },
  "/opensource/organizations": { title: "Open Source Organizations", description: "Organizations and working groups inside the Anoneurx open source ecosystem." },
  "/opensource/libraries": { title: "Open Source Libraries", description: "Reusable Anoneurx libraries you can drop into your project today." },
  "/opensource/packages": { title: "Open Source Packages", description: "Anoneurx packages across npm, cargo, pip and go registries." },
  "/opensource/templates": { title: "Open Source Templates", description: "Starter templates for every Anoneurx stack — CLI, web, edge and services." },
  "/opensource/vscode-extensions": { title: "VS Code Extensions", description: "Official Anoneurx VS Code extensions — language support, tokens and DevTools." },
  "/opensource/showcase": { title: "Showcase — Anoneurx Open Source", description: "Real products the community has built using Anoneurx open source projects." },
  "/opensource/roadmaps": { title: "Roadmaps — Anoneurx Open Source", description: "Public roadmaps for every major Anoneurx open source project." },
  "/opensource/releases": { title: "Releases — Anoneurx Open Source", description: "The latest releases and changelogs across Anoneurx open source." },
  "/opensource/discussions": { title: "Discussions — Anoneurx Open Source", description: "Community discussions, RFCs and support threads." },
  "/opensource/contributors": { title: "Anoneurx Contributors", description: "The engineers, designers and researchers who contribute to Anoneurx open source." },
  "/opensource/sponsors": { title: "Anoneurx Sponsors", description: "Companies and organizations that sponsor Anoneurx open source and community programs." },
  "/auth": { title: "Sign in — Anoneurx", description: "Sign in to Anoneurx." },
  "/login": { title: "Log in — Anoneurx", description: "Log in to Anoneurx." },
  "/signup": { title: "Create your Anoneurx account", description: "Create a free Anoneurx account." },
  "/opensource/contact": { title: "Contact Anoneurx Open Source", description: "Reach the Anoneurx Open Source program — maintainers, security disclosure, sponsorship and community at opensource@anoneurx.com." },
  "/opensource/partnership-inquiry": { title: "Sponsor an Open Source Project — Anoneurx", description: "Fund the open source work behind Black Wall OS and Anoneurx. Choose a sponsorship tier, pick a project, and support the maintainers." },
  "/opensource/support": { title: "Anoneurx Open Source Support", description: "Help with Anoneurx open source projects — builds, packages, contributions, licensing and security reports." },
  "/opensource/contribute": { title: "Contribute to Anoneurx Open Source", description: "Start contributing to Anoneurx open source — good first issues, contribution workflow, review process and rewards." },
  "/opensource/contribute/apply": { title: "Apply to Contribute — Anoneurx Open Source", description: "Apply to join the Anoneurx open source contributor program — pick a project, area of interest and get matched with a maintainer." },
  "/opensource/contributions/how-to-contribute": { title: "How to Contribute — Anoneurx", description: "Step-by-step guide on contributing code, docs and feedback to Anoneurx." },
  "/opensource/contributions/review-progress": { title: "Review Progress — Anoneurx", description: "Track PR reviews and contribution progress across Anoneurx projects." },
  "/opensource/contributions/architecture": { title: "Architecture — Anoneurx", description: "System architecture and module boundaries across Anoneurx projects." },
  "/opensource/contributions/security": { title: "Security Policy — Anoneurx", description: "Vulnerability reporting, disclosures and security practices at Anoneurx." },
  "/opensource/contributions/code-of-conduct": { title: "Code of Conduct — Anoneurx", description: "Community guidelines and code of conduct for all Anoneurx spaces." },
  "/opensource/contributions/rewards": { title: "Contributor Rewards — Anoneurx", description: "Grants, bounties and swag for top Anoneurx contributors." },
  "/opensource/repos": { title: "Repositories — Anoneurx Open Source", description: "Every public Anoneurx repository — stars, languages, activity and maintainers." },
  "/opensource/events": { title: "Events — Anoneurx Open Source", description: "Open source events, sprints and release parties from the Anoneurx community." },
  "/opensource/search": { title: "Search Anoneurx Open Source", description: "Search projects, repositories, libraries, packages, templates and events across Anoneurx open source." },
};

// Pattern-based fallbacks for dynamic routes
const patterns: { pattern: string; build: (params: Record<string, string | undefined>) => Entry }[] = [
  { pattern: "/opensource/events/past/:eventId", build: (p) => ({ title: `Past Event — ${humanize(p.eventId)}`, description: `Recap of the Anoneurx community event ${humanize(p.eventId)}.` }) },
  { pattern: "/opensource/events/:eventId/register", build: (p) => ({ title: `Register — ${humanize(p.eventId)}`, description: `Register for the Anoneurx community event ${humanize(p.eventId)}.` }) },
  { pattern: "/opensource/events/:eventId", build: (p) => ({ title: `Event — ${humanize(p.eventId)}`, description: `Anoneurx community event: ${humanize(p.eventId)}.` }) },
  { pattern: "/opensource/repos/:id", build: (p) => ({ title: `${humanize(p.id)} Repository — Anoneurx`, description: `Source, language breakdown, contributors and releases for the ${humanize(p.id)} Anoneurx repository.` }) },
  {
    pattern: "/opensource/:id",
    build: (p) => {
      const name = projectName(p.id);
      const imageMap: Record<string, string> = {
        blackwall: "/og-images/opensource/projects/og-image-blackwall.jpg",
        authenticator: "/og-images/opensource/projects/og-image-auth.jpg",
        lynx: "/og-images/opensource/projects/og-image-lynx.jpg",
      };
      return {
        title: `${name} — Anoneurx Open Source Project`,
        description: p.id === "lynx"
          ? "LYNX is an independent, privacy-focused open source web search engine by Anoneurx, built with Rust, Tantivy, BM25F ranking and an ethical robots.txt-compliant crawler. Explore its benchmark results, privacy model and source code."
          : `README, activity, maintainers and releases for ${name}, an Anoneurx open source project.`,
        image: imageMap[p.id] ?? undefined,
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "SoftwareSourceCode",
          name,
          url: canonicalUrl(`/opensource/${p.id}`),
          codeRepository: canonicalUrl(`/opensource/repos/${p.id}`),
          ...(p.id === "lynx" ? {
            keywords: "LYNX search engine, privacy-focused search, open source search engine, Rust search engine, Tantivy, BM25F, web crawler, robots.txt, Anoneurx",
            programmingLanguage: ["Rust", "TypeScript"],
            license: "https://www.gnu.org/licenses/agpl-3.0.html",
          } : {}),
        },
      };
    },
  },
  {
    pattern: "/opensource/:id/:subPage",
    build: (p) => {
      const name = projectName(p.id);
      const sub = SUBPAGE_META[p.subPage as string] ?? SUBPAGE_META.features;
      const imageMap: Record<string, string> = {
        blackwall: "/og-images/opensource/projects/og-image-blackwall.jpg",
        authenticator: "/og-images/opensource/projects/og-image-auth.jpg",
        lynx: "/og-images/opensource/projects/og-image-lynx.jpg",
      };
      return {
        title: `${sub.title} — ${name}`,
        description: `${sub.description} for ${name}, an Anoneurx open source project.`,
        image: imageMap[p.id] ?? undefined,
        jsonLd: [
          BREADCRUMB([
            { name: "Open Source", item: "/opensource" },
            { name, item: `/opensource/${p.id}` },
            { name: sub.title, item: `/opensource/${p.id}/${p.subPage}` },
          ]),
        ],
      };
    },
  },
];

const NOINDEX_PREFIXES = ["/auth", "/login", "/signup", "/dashboard", "/blacklink/auth", "/blacklink/dashboard", "/share/"];
const isNoindexPath = (p: string) => NOINDEX_PREFIXES.some((x) => p === x || p.startsWith(x));

const RouteSEO = () => {
  const { pathname } = useLocation();
  const noindex = isNoindexPath(pathname);

  const exact = map[pathname];
  if (exact) {
    return <SEO title={exact.title} description={exact.description} path={pathname} image={exact.image} type={exact.type} jsonLd={exact.jsonLd} noindex={noindex || exact.noindex} />;
  }

  for (const p of patterns) {
    const match = matchPath(p.pattern, pathname);
    if (match) {
      const entry = p.build(match.params as Record<string, string | undefined>);
      return <SEO title={entry.title} description={entry.description} path={entry.canonicalPath ?? pathname} image={entry.image} type={entry.type} jsonLd={entry.jsonLd} noindex={noindex || entry.noindex} />;

    }
  }

  // Fallback — still unique per pathname
  return <SEO title={undefined} description={undefined} path={pathname} noindex={noindex} />;
};

export default RouteSEO;
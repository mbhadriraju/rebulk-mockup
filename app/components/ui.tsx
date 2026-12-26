import { bookingUrl } from "../content/booking";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import { products, productHref, solutions, type ProductSlug } from "../content/platform";
import { stories, storyHref } from "../content/stories";

export const production = "https://rebulk.com";

export const press = [
  { name: "Bulk Transporter", file: "bulk-transporter.png", href: "https://www.bulktransporter.com/fleet-management/transloading/article/55407944/navigating-the-transload-gap-how-data-is-shaping-bulk-logistics" },
  { name: "BulkLoads Podcast", file: "bulkloads.png", href: "https://www.youtube.com/watch?v=Mi2tIuIS0f8" },
  { name: "The Waterways Journal", file: "waterways-journal.png", href: "https://www.waterwaysjournal.net/2026/09/18/transloader-software-company-goes-where-were-pulled/" },
];

export function Action({ href, children, secondary = false, external = false }: { href: string; children: React.ReactNode; secondary?: boolean; external?: boolean }) {
  const className = `button ${secondary ? "secondary" : "primary"}`;
  const body = <>{children}<Icon name={external ? "diagonal" : "arrow"} size={17} /></>;
  return external ? <a className={className} href={href}>{body}</a> : <Link className={className} href={href}>{body}</Link>;
}

export function Breadcrumbs({ items }: { items: [name: string, href: string][] }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>{items.map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}</nav>;
}

export function PageIntro({ label, title, description, children, image }: { label?: string; title: string; description: string; children?: React.ReactNode; image?: string }) {
  return <section className={`page-intro ${image ? "with-image" : ""}`}><div className="shell page-intro-inner">
    <div>{label && <p className="eyebrow">{label}</p>}<h1>{title.replace(/\.$/, "")}</h1><p className="lede">{description}</p>{children && <div className="actions">{children}</div>}</div>
    {image && <Image className="intro-photo" src={`/media/${image}`} width={740} height={520} sizes="(max-width: 760px) 100vw, 45vw" alt="" loading="eager" fetchPriority="high" />}
  </div></section>;
}

export function SectionHeading({ eyebrow, title, description, children }: { eyebrow?: string; title: string; description?: string; children?: React.ReactNode }) {
  return <div className="section-heading"><div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title.replace(/\.$/, "")}</h2>{description && <p>{description}</p>}</div>{children}</div>;
}

export function SolutionCards() {
  return <div className="solution-grid">{solutions.map(({ slug, name, image, description }) => <Link className="solution-card" href={`/solutions/${slug}`} key={slug}>
    <Image className="solution-photo" src={`/media/${image}`} width={640} height={320} sizes="(max-width: 540px) 100vw, (max-width: 840px) 50vw, 34vw" alt="" />
    <span className="solution-card-copy"><span><strong>{name}</strong><span>{description}</span></span><Icon name="arrow" size={16} /></span>
  </Link>)}</div>;
}

export function Metrics({ entries }: { entries: typeof stories }) {
  return <div className="metrics-grid">{entries.map(({ slug, name, metric, metricLabel }) => <Link key={slug} href={storyHref(slug)} className="metric">
    <strong>{metric}</strong><span>{metricLabel}</span><small>{name} <Icon name="arrow" size={15} /></small>
  </Link>)}</div>;
}

export function StoryCards({ entries }: { entries: typeof stories }) {
  return <div className="story-grid">{entries.map(({ slug, name, industry, title, summary, image }) => <Link key={slug} href={storyHref(slug)} className="story-card">
    {image && <Image src={`/media/${image}`} alt="" width={600} height={360} sizes="(max-width: 730px) 100vw, 33vw" />}
    <div><p className="eyebrow">{industry}</p><h3>{name}</h3><p>{title}</p><span>{summary}</span><span className="text-link">Read the story <Icon name="arrow" size={16} /></span></div>
  </Link>)}</div>;
}

export function ProductCatalog({ name, detailed = false }: { name: string; detailed?: boolean }) {
  return <div className={detailed ? "product-catalog catalog-track" : "product-catalog"}>
    {products.map(({ slug, name: label, description, capabilities, features }) => <details name={name} key={slug}>
      <summary>
        <span className="catalog-label"><strong>{label}</strong>{detailed && <span>{description}</span>}</span>
        <Icon name="chevron" size={16} />
      </summary>
      <div className="catalog-body">
        {!detailed && <p>{description}</p>}
        <ul>{capabilities.map(([title]) => <li key={title}>{title}</li>)}
          {features.map(([id, title]) => <li key={id}>{title}</li>)}</ul>
        <Link className="text-link" href={productHref(slug)}>Explore {label} <Icon name="arrow" size={16} /></Link>
      </div>
    </details>)}
  </div>;
}

export function ProductRows({ recommendations }: { recommendations: Partial<Record<ProductSlug, string>> }) {
  return <div className="product-rows">{Object.entries(recommendations).map(([slug, reason]) => {
    const product = products.find((item) => item.slug === slug);
    return product && <Link key={slug} href={productHref(product.slug)}><strong>{product.name}</strong><span>{reason}</span><Icon name="arrow" size={17} /></Link>;
  })}</div>;
}

export function DemoBand({ title = "See Rebulk at work.", description = "Bring an example from your operation. We’ll show you how your team would handle it in Rebulk." }: { title?: string; description?: string }) {
  return <section className="demo-band"><div className="shell demo-inner"><div><h2>{title.replace(/\.$/, "")}</h2><p>{description}</p></div><Action href={bookingUrl} external>Book a demo</Action></div></section>;
}

const footerGroups = [
  { name: "Explore", links: [["Rebulk Platform", "/platform"], ["Solutions", "/#solutions"], ["Customer stories", "/customer-stories"], ["Compare transload software", "/compare/transload-software"]] },
  { name: "Directories", links: [["Transload facilities", "/transload-facilities"], ["Rail service providers", "/rail-service-providers"], ["Claim a facility", `${production}/transload-facilities/claim`]] },
  { name: "Company", links: [["About Rebulk", "/about"], ["Blog & whitepapers", "/blog"], ["Technology", "/technology"], ["Contact", "/contact"]] },
];

export function Footer() {
  return <footer className="footer"><div className="shell">
    <div className="footer-grid">
      <div><Link href="/" aria-label="Rebulk home"><Image src="/media/rebulk-wordmark-white.svg" width={137} height={34} alt="" /></Link><p>Software for rail and bulk operations.<br />Built in Kansas City.</p></div>
      {footerGroups.map(({ name, links }) => <div key={name}><h2>{name}</h2>{links.map(([label, href]) => href.startsWith("https:") ? <a key={href} href={href}>{label}</a> : <Link key={href} href={href}>{label}</Link>)}</div>)}
    </div>
    <div className="footer-bottom"><span>© Rebulk</span><div><a href={`${production}/privacy`}>Privacy</a><a href={`${production}/terms`}>Terms</a><Link href="/security">Security</Link></div></div>
  </div></footer>;
}

import { bookingUrl } from "../content/booking";
import Image from "next/image";
import Link from "next/link";
import { productHref, products, solutions } from "../content/platform";
import { outcomes, stories, storyHref } from "../content/stories";
import { ProductExample } from "./product-example";
import { Icon } from "./icons";
import { Action, DemoBand, Metrics, PageIntro, ProductCatalog, ProductRows, SectionHeading, StoryCards, production } from "./ui";

export function Platform() {
  return <>
    <PageIntro label="Rebulk Platform" title="Software for rail and bulk operations" description="Explore products for sales, equipment maintenance, terminal operations, trucking, switching and flagging." image="railcar-tracking-aerial.jpg">
      <Action href={bookingUrl} external>Book a demo</Action><Action href="#products" secondary>See all products</Action>
    </PageIntro>
    <section id="products" className="section surface"><div className="shell catalog-section">
      <SectionHeading title="Rebulk products" description="Expand a product to see its features and walkthrough." />
      <ProductCatalog name="platform-catalog" detailed />
    </div></section>
    <DemoBand />
  </>;
}

function StoryProof({ story }: { story: (typeof stories)[number] }) {
  return <section className="proof-band" aria-label="Customer result"><div className="shell proof-inner">
    <div><strong>{story.metric}</strong><span>{story.metricLabel}</span></div>
    <div>{story.quote ? <blockquote><p>“{story.quote}”</p><cite>{story.person}</cite></blockquote> : <p>{story.summary}</p>}
      <Link href={storyHref(story.slug)} className="text-link">Read the {story.name === "Large U.S. feed provider" ? "feed provider" : story.name} story <Icon name="arrow" size={16} /></Link>
    </div>
  </div></section>;
}

export function SolutionPage({ solution }: { solution: (typeof solutions)[number] }) {
  const proof = stories.find(({ slug }) => slug === solution.proof);
  return <>
    <PageIntro label={solution.name} title={solution.headline} description={solution.intro} image={solution.image}>
      <Action href={bookingUrl} external>Book a demo</Action><Action href="#recommended-products" secondary>See the products</Action>
    </PageIntro>
    {proof && <StoryProof story={proof} />}
    <section className="section compact"><div className="shell">
      <SectionHeading title={solution.workflowTitle} />
      <ol className="workflow">{solution.steps.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
    </div></section>
    <section className="section compact surface"><div className="shell">
      <SectionHeading title="What changes for your team" />
      <div className="change-grid">{solution.changes.map(([title, description]) => <div key={title}><h3>{title}</h3><p>{description}</p></div>)}</div>
    </div></section>
    <section id="recommended-products" className="section compact"><div className="shell split-section">
      <div><SectionHeading title={`Products for ${solution.name.toLowerCase()}`} /></div>
      <ProductRows recommendations={solution.products} />
    </div></section>
    {solution.media && <section className="section compact surface"><div className="shell"><SectionHeading title="A look inside Rebulk" description="Select a screenshot to see the details at full size." />
      <div className="screens">{solution.media.map(({ file, caption }) => <figure key={file}>
        <a href={`/media/${file}`} aria-label={`Open full-size screenshot. ${caption}`}><Image src={`/media/${file}`} width={1000} height={562} alt={caption} sizes="(max-width: 700px) 100vw, 58vw" /></a><figcaption>{caption}</figcaption>
      </figure>)}</div>
    </div></section>}
    <DemoBand />
  </>;
}

type Product = (typeof products)[number];
const productPhotos: Record<Product["slug"], string> = {
  crm: "grain-capabilities.jpg",
  "rail-maintenance": "railcar-tracking-aerial.jpg",
  transload: "rail-car-transloading-industry-v2.jpg",
  tms: "bulk-carrier-tanker.jpg",
  "industrial-switching": "rail-switch-yard.jpg",
  flagging: "rail-transload-depot.jpg",
};

type StudioMedia = { image: string; caption: string } | { video: string; captions: string } | { embed: string };
const studio: Partial<Record<Product["slug"], StudioMedia>> = {};

function WalkthroughMedia({ product }: { product: Product }) {
  const media = studio[product.slug];
  if (!media) return <ProductExample key={product.slug} slug={product.slug} steps={product.steps} record={product.record} />;
  if ("image" in media) return <figure className="studio-image">
    <Image src={media.image} alt={media.caption} width={1280} height={720} sizes="(max-width: 960px) 100vw, 960px" />
    <figcaption>{media.caption}</figcaption>
  </figure>;
  const title = product.name + " walkthrough";
  return "embed" in media
    ? <iframe className="studio" title={title} src={media.embed} loading="lazy" allowFullScreen />
    : <video className="studio" aria-label={title} controls preload="none" src={media.video}>
      <track kind="captions" src={media.captions} srcLang="en" default />
    </video>;
}

export function ProductPage({ product }: { product: Product }) {
  const relevant = solutions.filter(({ products }) => products[product.slug]);
  const terminalStories = stories.filter(({ slug }) => ["transloadx", "usher-transport", "venezia"].includes(slug));
  const screens = product.slug === "transload" ? solutions.find(s => s.slug === "transloaders")?.media
    : product.slug === "industrial-switching" ? solutions.find(s => s.slug === "railroads")?.media : undefined;
  return <>
    <PageIntro label="Rebulk Platform" title={product.name} description={product.overview} image={productPhotos[product.slug]}>
      <Action href={bookingUrl} external>Book a demo</Action><Action href="#walkthrough" secondary>See how it works</Action>
    </PageIntro>
    <section id="walkthrough" className="section"><div className="shell">
      <SectionHeading eyebrow="Example" title={product.workflow} description={product.scenario} />
      <WalkthroughMedia product={product} />
    </div></section>
    <section className="section surface"><div className="shell">
      <SectionHeading title="What your team can do" />
      <div className="feature-list">{product.capabilities.map(([title, text]) =>
        <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
      {screens && <div className="screens product-screens">{screens.map(({ file, caption }) =>
        <figure key={file}><a href={`/media/${file}`}><Image src={`/media/${file}`} width={1000} height={562} alt={caption} sizes="(max-width: 700px) 100vw, 50vw" /></a><figcaption>{caption}</figcaption></figure>)}</div>}
    </div></section>
    {product.features.length > 0 && <section className="section compact"><div className="shell">
      <SectionHeading title="Related features" description="These tools support other parts of the job. In a demo, we can show you which ones fit your operation." />
      <div className="feature-list">{product.features.map(([id, title, text]) =>
        <div key={id} id={id}><h3>{title}</h3><p>{text}</p></div>)}</div>
    </div></section>}
    {product.slug === "transload" && <section className="section compact"><div className="shell">
      <SectionHeading title="Results reported by terminal teams" />
      <Metrics entries={terminalStories} />
    </div></section>}
    <section className="section compact surface"><div className="shell"><SectionHeading title="Who uses it" description="Choose your industry to see how the software fits into a typical day." /><div className="link-grid">
      {relevant.map(({ slug, name, products }) => <Link key={slug} href={`/solutions/${slug}`}><strong>{name}</strong><Icon name="arrow" size={16} /><span>{products[product.slug]}</span></Link>)}
    </div></div></section>
    <DemoBand />
  </>;
}

export function Customers() {
  return <>
    <PageIntro title="Customer stories" description="See how terminals, carriers, and bulk operators use Rebulk on the job." />
    <section className="section compact"><div className="shell"><SectionHeading title="Results customers have reported" /><Metrics entries={outcomes} /></div></section>
    <section className="section compact surface"><div className="shell"><StoryCards entries={stories} /></div></section>
    <DemoBand />
  </>;
}

export function CustomerStory({ story }: { story: (typeof stories)[number] }) {
  return <>
    <PageIntro label={`Customer story / ${story.name}`} title={story.title} description={story.summary} image={story.image}>
      <Action href="/customer-stories" secondary>All customer stories</Action>
    </PageIntro>
    <section className="proof-band" aria-label="Customer result"><div className="shell proof-inner">
      <div><strong>{story.metric}</strong><span>{story.metricLabel}</span></div>
      {story.quote ? <blockquote><p>“{story.quote}”</p><cite>{story.person}</cite></blockquote> : <span>{story.industry} · {story.location}</span>}
    </div></section>
    <section className="section compact"><div className="shell article">
      <h2>Before Rebulk</h2><p>{story.before}</p><h2>What changed</h2><p>{story.after}</p><h2>The result</h2><p>{story.result}</p>
      <a className="text-link" href={`${production}${storyHref(story.slug)}`}>Original case study <Icon name="diagonal" size={15} /></a>
    </div></section>
    <DemoBand />
  </>;
}

const vendors = [
  ["Rebulk", productHref("transload"), "Bulk terminal work from car arrival to invoice.", "Car records, scale tickets, demurrage, and customer billing."],
  ["Transloads.co", "https://transloads.co", "Reload yards looking for self-serve signup.", "Yard and warehouse workflows, documents, and QuickBooks."],
  ["Cedar AI", "https://www.cedarai.com", "Terminals evaluating field work orders.", "Terminal workflows and an offline field app."],
  ["RailCommodore", "https://railcommodore.com", "Teams that need transload and fleet tracking.", "Transload workflows with a separate tracking product."],
  ["IntelliTrans", "https://www.intellitrans.com", "Shippers already using its Rail TMS.", "Transload support alongside its rail management tools."],
  ["Railroad Software", "https://www.railroadsoftware.com", "Yards focused on car location and inspections.", "Yard inventory, waybill feeds, and inspection tools."],
];

export function Comparison({ alternative }: { alternative?: string }) {
  if (alternative) {
    const name = alternative === "railtrac-alternative" ? "RAILTRAC" : "Steelroads";
    return <>
      <PageIntro label="Railcar tracking comparison" title={`Comparing Rebulk and ${name}`} description="Start with the work your team needs to do once it sees where the car is."><Action href={productHref("transload") + "#track-and-trace"}>See railcar tracking</Action></PageIntro>
      <section className="section compact"><div className="shell article"><h2>What to check in a demo</h2><p>Bring a recent trip. Ask how the system shows the release, ETA, placement, and time on site, and how your team would match those dates to a charge.</p><p>If you also run a terminal, ask to see a scale ticket and an invoice tied to the car.</p><a className="text-link" href={`${production}/compare/${alternative}`}>Read the original comparison <Icon name="diagonal" size={16} /></a></div></section>
      <DemoBand />
    </>;
  }
  return <>
    <PageIntro label="Comparison" title="Compare transload software." description="Start with how your terminal works. See where each product fits, then bring one real shipment to a demo." />
    <section className="section compact"><div className="shell">
      <SectionHeading title="Six products at a glance" />
      <div className="table-scroll" role="region" aria-label="Transload software comparison" tabIndex={0}><table className="comparison">
        <thead><tr><th scope="col">Product</th><th scope="col">Worth a look if you run</th><th scope="col">What to ask about</th></tr></thead>
        <tbody>{vendors.map(([name, url, fit, features]) => <tr key={name}><th scope="row"><a href={url}>{name}</a></th><td>{fit}</td><td>{features}</td></tr>)}</tbody>
      </table></div>
      <p className="source-note"><a className="text-link" href={`${production}/compare/transload-software`}>Source comparison and vendor references <Icon name="diagonal" size={15} /></a></p>
    </div></section>
    <section className="section compact surface"><div className="shell article"><h2>Try one car from start to finish</h2><p>Ask the vendor to receive it, log its scale ticket, check the free time, and draft the invoice. Bring a shipment that includes exceptions your crew deals with.</p></div></section>
    <DemoBand />
  </>;
}

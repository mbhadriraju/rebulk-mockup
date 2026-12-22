import Image from "next/image";
import Link from "next/link";
import { productHref, products, solutions } from "../content/platform";
import { outcomes, stories, storyHref } from "../content/stories";
import { Icon } from "./icons";
import { Action, DemoBand, Metrics, PageIntro, ProductCatalog, ProductRows, SectionHeading, SolutionCards, StoryCards, production } from "./ui";

export function Platform() {
  return <>
    <PageIntro label="Rebulk Platform" title="One record for rail and bulk operations." description="Enter the car, load, or weight once. The products you use share that record, so the yard, office, and customer can work from the same information." image="railcar-tracking-aerial.jpg">
      <Action href="/contact">Book a demo</Action><Action href="#products" secondary>See all products</Action>
    </PageIntro>
    <section id="products" className="section surface"><div className="shell catalog-section">
      <SectionHeading title="Build around the work you do" description="Start with one product. Add the tools you need as your operation grows." />
      <ProductCatalog name="platform-catalog" detailed />
    </div></section>
    <section className="section"><div className="shell"><SectionHeading title="Find your solution" /><SolutionCards /></div></section>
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
      <Action href="/contact">Book a demo</Action><Action href="#recommended-products" secondary>See the products</Action>
    </PageIntro>
    {proof && <StoryProof story={proof} />}
    <section className="section compact"><div className="shell">
      <SectionHeading title={solution.workflowTitle} />
      <ol className="workflow">{solution.steps.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
    </div></section>
    <section className="section compact surface"><div className="shell">
      <SectionHeading title="What changes" />
      <div className="change-grid">{solution.changes.map(([title, description]) => <div key={title}><h3>{title}</h3><p>{description}</p></div>)}</div>
    </div></section>
    <section id="recommended-products" className="section compact"><div className="shell split-section">
      <div><SectionHeading title={`Products for ${solution.name.toLowerCase()}`} /><p>Need to connect a system you already use? <Link className="text-link" href="/products/ai-automation">Ask about custom software <Icon name="arrow" size={15} /></Link></p></div>
      <ProductRows slugs={solution.products} />
    </div></section>
    {solution.media && <section className="section compact surface"><div className="shell"><SectionHeading title="A look inside Rebulk" />
      <div className="screens">{solution.media.map(({ file, caption }) => <figure key={file}>
        <a href={`/media/${file}`} aria-label={`Open full-size screenshot. ${caption}`}><Image src={`/media/${file}`} width={1000} height={562} alt={caption} sizes="(max-width: 700px) 100vw, 58vw" /></a><figcaption>{caption}</figcaption>
      </figure>)}</div>
    </div></section>}
    <DemoBand />
  </>;
}

const productDetails: Partial<Record<(typeof products)[number]["slug"], { tasks: string[]; image?: string; info?: string }>> = {
  transload: { tasks: ["See each car's arrival, track, spot, and release.", "Match waybills and scale tickets to shipments and inventory.", "Review handling, storage, and demurrage before billing."], image: "rail-transload-yard-view.png" },
  yard: { tasks: ["Find cars, tanks, and trailers on the yard map.", "Plan moves around the track layout.", "Send the crew its switch list."], image: "rail-transload-yard-view.png" },
  "industrial-switching": { tasks: ["Plan moves around usable track space.", "Tell crews which cars need to go to each spot.", "Update the yard view as moves are completed."] },
  "railroad-operations": { tasks: ["Record interchange and waybills.", "Keep switch lists with car movements.", "Use car events to review car hire."] },
  flagging: { tasks: ["Schedule and dispatch flaggers.", "Keep field documentation with the assignment.", "Track completed work for billing."] },
  tms: { tasks: ["Assign loads to trucks and drivers.", "Follow each order from pickup to delivery.", "Bring delivery documents and tickets into billing."] },
  "rail-maintenance": { tasks: ["Record inspections and repair history against the equipment.", "Track work orders, parts, labor, and photos.", "Review completed jobs for billing."] },
  "track-and-trace": { tasks: ["Check car locations and ETAs across railroads.", "Keep waybills and bills of lading with the car.", "See time on site and the dates behind a demurrage charge."], image: "rail-transload-railcar-dashboard.png" },
  inventory: { tasks: ["Measure by phone, drone, or fixed sensor.", "See volume and tonnage by pile, bay, or silo.", "Compare measured stock with your book count."], image: "aggregates-dashboard.png" },
  "scale-software": { tasks: ["Capture gross, tare, and net weight.", "Give drivers digital tickets and check-in.", "Attach the ticket to the shipment and inventory record."] },
  erp: { tasks: ["See open commitments by purchase or sales contract.", "Match rail and truck deliveries to contracted tons.", "Check stock and billing status before settling."] },
  "freight-audit": { tasks: ["Compare freight, demurrage, and extra charges with the shipment.", "Review disagreements with the original dates and records.", "Keep supporting paperwork together for disputes."] },
  crm: { tasks: ["Find rail and transload businesses in the directory.", "Keep sales contacts and opportunities together.", "See which leads need a follow-up."] },
  "market-watch": { tasks: ["Claim your transload directory listing.", "See demand from shippers looking for capacity in your market.", "Follow up on quote requests."] },
  "ai-automation": { tasks: ["Read recurring documents and match them to shipments.", "Connect to the systems your team uses now.", "Build custom workflows around the handoffs that take the most time."] },
};

export function ProductPage({ product }: { product: (typeof products)[number] }) {
  const details = productDetails[product.slug];
  const relevant = solutions.filter(({ products }) => products.includes(product.slug));
  return <>
    <PageIntro label="Rebulk Platform" title={product.name} description={product.description}><Action href="/contact">Book a demo</Action><Action href="/platform#products" secondary>View all products</Action></PageIntro>
    {details && <section className="section"><div className={details.image ? "shell split-section" : "shell article"}>
      <div><SectionHeading title="What you can do" /><ul className="check-list">{details.tasks.map((task) => <li key={task}><Icon name="check" size={18} />{task}</li>)}</ul></div>
      {details.image && <figure className="screens"><Image src={`/media/${details.image}`} width={960} height={540} alt={`Rebulk ${product.name} product screen`} sizes="(max-width: 700px) 100vw, 50vw" /></figure>}
    </div></section>}
    {relevant.length > 0 && <section className="section compact surface"><div className="shell"><SectionHeading title="See it in your workflow" /><div className="link-grid">
      {relevant.map(({ slug, name, description }) => <Link key={slug} href={`/solutions/${slug}`}><strong>{name}</strong><Icon name="arrow" size={16} /><span>{description}</span></Link>)}
    </div></div></section>}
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
      <PageIntro label="Railcar tracking comparison" title={`Comparing Rebulk and ${name}`} description="Start with the work your team needs to do once it sees where the car is."><Action href={productHref("track-and-trace")}>Explore Track & Trace</Action></PageIntro>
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

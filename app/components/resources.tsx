import { bookingUrl } from "../content/booking";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import { Action, DemoBand, PageIntro, SectionHeading, press, production } from "./ui";

type Resource = { label: string; href: string; description: string };

const tools: Resource[] = [
  { label: "Rail transload planner", href: `${production}/tools/rail-transload-planner`, description: "Plan a rail-to-truck move around a transload facility." },
  { label: "Stockpile volume calculator", href: `${production}/tools/stockpile-calculator`, description: "Estimate stockpile volume from its dimensions." },
  { label: "Rail demurrage calculator", href: `${production}/tools/demurrage-calculator`, description: "Estimate charges using free time and daily rates." },
];

const articles: Resource[] = [
  { label: "How to reduce rail demurrage", href: `${production}/blog/how-to-reduce-demurrage`, description: "Check placement dates, free time, and release records before cars start costing money." },
  { label: "How to track railcars", href: `${production}/blog/how-to-track-railcars`, description: "Where to look up a railcar in each Class I railroad's portal." },
  { label: "What is transloading?", href: `${production}/blog/what-is-transloading`, description: "Follow a transfer between rail and truck, including the paperwork that travels with the load." },
];

const papers: Resource[] = [
  { label: "The State of US Transloading", href: `${production}/transload-facilities/state-of-transloading`, description: "Rebulk's census of open-access transload facilities, with breakdowns by state, commodity, and railroad." },
  { label: "How Charm Industrial measures biomass", href: "/customer-stories/charm-industrial", description: "A field example of measuring irregular piles across remote sites." },
];

function ResourceLinks({ entries }: { entries: Resource[] }) {
  return <div className="link-grid">{entries.map(({ label, href, description }) => href.startsWith("https:") ? <a key={href} href={href}><strong>{label}</strong><Icon name="diagonal" size={16} /><span>{description}</span></a> : <Link key={href} href={href}><strong>{label}</strong><Icon name="arrow" size={16} /><span>{description}</span></Link>)}</div>;
}

export function ResourcePage({ page }: { page: string }) {
  if (page === "blog") return <>
    <PageIntro title="Blog" description="Read how rail and bulk teams handle common problems, from tracking a late car to checking a delay charge." />
    <section className="section compact"><div className="shell"><SectionHeading title="Guides" /><ResourceLinks entries={articles} /><p className="source-note"><a className="text-link" href={`${production}/blog`}>Full article archive <Icon name="diagonal" size={16} /></a></p></div></section>
    <section id="whitepapers" className="section compact surface"><div className="shell"><SectionHeading title="Whitepapers & research" /><ResourceLinks entries={papers} /></div></section>
  </>;
  if (page === "tools") return <>
    <PageIntro title="Free rail and bulk tools" description="Calculate stockpile volume, estimate demurrage, or plan a shipment." />
    <section className="section compact"><div className="shell"><ResourceLinks entries={tools} /><p className="source-note"><a className="text-link" href={`${production}/tools`}>All Rebulk tools <Icon name="diagonal" size={16} /></a></p></div></section>
  </>;
  if (page === "conferences") return <>
    <PageIntro title="Industry conferences" description="Find agendas and recaps from rail and transportation meetings."><Action href={`${production}/conferences`} external>Browse conference coverage</Action></PageIntro>
  </>;
  if (page === "for-shippers") return <>
    <PageIntro title="Rebulk for shippers" description="See car status, inventory, and shipment paperwork at the terminals you use."><Action href={`${production}/for-shippers`} external>Explore the shipper portal</Action><Action href="/transload-facilities" secondary>Find a facility</Action></PageIntro>
  </>;
  return <>
    <PageIntro title="Resources" description="Use these guides, calculators and directories to plan a shipment, find a service provider or check a cost." />
    <section className="section compact"><div className="shell"><ResourceLinks entries={[
      { label: "Blog & whitepapers", href: "/blog", description: "Read practical rail and bulk guides and browse Rebulk's research." },
      { label: "Free tools", href: "/tools", description: "Plan a shipment, estimate stockpile volume, or check demurrage." },
      { label: "Industry conferences", href: "/conferences", description: "Find meeting agendas and recaps." },
      { label: "For shippers", href: "/for-shippers", description: "See what the shipper portal shows about your freight." },
      { label: "Transload facilities", href: "/transload-facilities", description: "Find terminals by location, commodity, and serving railroad." },
      { label: "Rail service providers", href: "/rail-service-providers", description: "Find repair shops and rail contractors by the work you need." },
    ]} /></div></section>
  </>;
}

const hardware = [
  ["Truck scales", "When a truck crosses a supported Fairbanks scale, Rebulk can attach its weight and ticket to the shipment. The office can check the original weight before billing."],
  ["LiDAR and depth cameras", "Compatible sensors measure the volume of a stockpile or the level of material in storage. Teams can compare readings over time to see how much stock remains."],
  ["Standard cameras", "Connect a compatible camera to check equipment or activity at a facility. During a demo, we can review which areas your existing cameras cover."],
];

const software = [
  ["Accounting", "Send billing records to QuickBooks so the accounting team can use the charges recorded by operations. We can review other accounting systems with you during a demo."],
  ["Railroad and carrier feeds", "Updates from railroads and carriers bring movement details and shipping documents into Rebulk. Staff can check a car’s progress alongside its paperwork."],
  ["Document intake", "Rebulk can read car numbers and weights from uploaded documents. Staff can review those details against the shipment before using them for billing."],
  ["APIs and webhooks", "Your software team can connect internal systems to Rebulk to exchange information. A webhook lets one system notify another when a particular event occurs."],
];

export function Technology() {
  return <>
    <PageIntro title="How Rebulk connects your operation" description="Sales teams track leads, crews record moves and repairs, and dispatchers follow loads. The office can check tickets and field reports before billing.">
      <Action href={bookingUrl} external>Book a demo</Action><Action href="/platform#products" secondary>Explore products</Action>
    </PageIntro>
    <section className="section compact"><div className="shell">
      <SectionHeading title="Connect your existing equipment and software" />
      <div className="link-grid">
        <Link href="/integrations/software"><strong>Software integrations</strong><Icon name="arrow" /><span>Bring in rail events and send billing records to accounting.</span></Link>
        <Link href="/integrations/hardware"><strong>Hardware integrations</strong><Icon name="arrow" /><span>Capture weights and measurements from scales, cameras and sensors.</span></Link>
      </div>
    </div></section>
    <div id="automation"><DemoBand title="Custom software and document automation" description="Show us a recurring handoff, like matching incoming waybills to shipments. We’ll discuss what can be automated." /></div>
  </>;
}

export function Integrations({ type }: { type: "hardware" | "software" }) {
  const isHardware = type === "hardware";
  return <>
    <PageIntro title={isHardware ? "Hardware integrations" : "Software integrations"} description={isHardware ? "Use compatible scales, sensors, and cameras you already have. Rebulk can also help set up new equipment." : "Connect accounting, railroad feeds, and the software your team already uses."}>
      <Action href={bookingUrl} external>Book a demo</Action>
      <Action href={`/integrations/${isHardware ? "software" : "hardware"}`} secondary>{isHardware ? "Software integrations" : "Hardware integrations"}</Action>
    </PageIntro>
    <section className="section compact"><div className="shell"><SectionHeading title={isHardware ? "Supported hardware" : "What you can connect"} /><div className="change-grid">
      {(isHardware ? hardware : software).map(([title, description]) => <div key={title}><h3>{title}</h3><p>{description}</p></div>)}
    </div></div></section>
    <DemoBand />
  </>;
}

export function Company({ page }: { page: string }) {
  if (page === "contact") return <>
    <PageIntro title="Book a demo" description="Bring an example from your yard, fleet, or terminal. A Rebulk founder will walk through it with you on a 30-minute call.">
      <Action href={bookingUrl} external>Open Rebulk&apos;s booking calendar</Action>
      <Action href="mailto:founders@rebulk.com" secondary external>Email Rebulk</Action>
    </PageIntro>
    <section className="section compact"><div className="shell article"><h2>What happens next</h2><p>Tell us how a car, truckload, or invoice moves through your operation today. If you decide to go ahead, Rebulk sets up the workflow with your team.</p><p>There&apos;s no onboarding fee. Billing starts at go-live.</p></div></section>
  </>;
  if (page === "security") return <PageIntro title="Security" description="Review how Rebulk handles access, data, and security questions.">
    <Action href={`${production}/security`} external>Read Rebulk&apos;s security documentation</Action>
  </PageIntro>;
  if (page === "brand") return <>
    <PageIntro title="Brand & press" description="Find official Rebulk logos, company information, and coverage."><Action href={`${production}/brand`} external>Open the press kit</Action></PageIntro>
    <section className="section compact"><div className="shell"><SectionHeading title="Coverage" /><ResourceLinks entries={press.map(({ name, href }) => ({ label: name, href, description: "Rebulk coverage" }))} /></div></section>
  </>;
  return <>
    <PageIntro title="About Rebulk" description="Rebulk builds software for the people who move bulk freight. Warren Wang and Cole Robertson started the company in Kansas City." image="rail-transload-depot.jpg"><Action href="/platform">Explore the platform</Action></PageIntro>
    <section className="section compact"><div className="shell article"><h2>What we build</h2><p>Terminal crews can log railcar moves and scale weights as they work. The office uses those records for customer reporting and invoices. Rebulk also helps teams plan switching, track maintenance, and measure stockpiles.</p></div></section>
    <section className="section compact surface"><div className="shell"><SectionHeading title="As seen in" /><div className="link-grid press-cards">{press.map(({ name, file, href }) => <a href={href} key={href}><Image src={`/media/${file}`} width={159} height={34} alt={name} /><Icon name="diagonal" size={16} /></a>)}</div></div></section>
    <DemoBand />
  </>;
}

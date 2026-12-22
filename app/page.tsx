import Image from "next/image";
import { CustomerLogos } from "./components/site";
import { Action, DemoBand, Metrics, ProductCatalog, SectionHeading, SolutionCards, StoryCards, press } from "./components/ui";
import { outcomes, stories } from "./content/stories";

export default function Home() {
  return <>
    <section className="home-mast">
      <div className="hero">
        <div className="hero-visual">
          <Image loading="eager" fetchPriority="high" src="/media/rail-transload-depot.jpg" fill sizes="(max-width: 760px) 100vw, 66vw" alt="Aerial view of railcars staged in a freight yard" />
        </div>
        <div className="shell hero-inner">
          <div className="hero-copy">
            <h1>Software for <span>rail and bulk</span> operations</h1>
            <p>Track railcars and trucks, manage bulk inventory, and bill customers from the same record.</p>
            <div className="actions"><Action href="/contact">Book a demo</Action><Action href="/platform" secondary>Explore the platform</Action></div>
            <p className="hero-note">30 minutes with a founder. No onboarding fee.</p>
          </div>
        </div>
      </div>
      <div className="shell"><CustomerLogos /></div>
      <section className="press-strip" aria-labelledby="press-label"><div className="shell press-inner">
        <h2 id="press-label">As seen in</h2>
        {press.map(({ name, file, href }) => <a href={href} key={name}><Image src={`/media/${file}`} width={160} height={42} alt={name} /></a>)}
      </div></section>
    </section>
    <section id="solutions" className="section"><div className="shell">
      <SectionHeading eyebrow="Solutions" title="Built for the work you do." description="Find the tools for your part of the move." />
      <SolutionCards />
    </div></section>
    <section className="section surface"><div className="shell split-section">
      <div><SectionHeading eyebrow="Rebulk Platform" title="From the yard to the invoice." description="Start with one product. Add others when you need them, and they'll use the same car, shipment, and billing records." /><Action href="/platform" secondary>View the platform</Action></div>
      <ProductCatalog name="home-platform" />
    </div></section>
    <section className="section results-section"><div className="shell">
      <SectionHeading eyebrow="Customer results" title="What changed at work." />
      <Metrics entries={outcomes} />
    </div></section>
    <section className="section story-section"><div className="shell">
      <SectionHeading title="Customer stories"><Action href="/customer-stories" secondary>All customer stories</Action></SectionHeading>
      <StoryCards entries={stories.slice(0, 3)} />
    </div></section>
    <DemoBand />
  </>;
}

import Link from "next/link";
import { Suspense } from "react";
import { listings, regionNames, type DirectoryKind, type Listing } from "../content/directory";
import { DirectoryFilters } from "./directory-filters";
import { Icon } from "./icons";
import { Action, Breadcrumbs, PageIntro, production } from "./ui";

export const transloadRoot = "/transload-facilities";
export const railRoot = "/rail-service-providers";
const savage = "/transload-facilities/alabama/savage-services";
const alabamaRepair = "/rail-service-providers/alabama/alabama-railcar-services-inc";

export function DirectoryPage({ kind, canada = false }: { kind: DirectoryKind; canada?: boolean }) {
  const isRail = kind === "rail";
  const entries = listings.filter((row) => row.kind === kind);
  const fullPath = isRail ? railRoot : transloadRoot;
  const otherDirectory = isRail ? transloadRoot : railRoot;
  const otherDirectoryLabel = isRail ? "Transload facilities" : "Rail service providers";
  return <>
    <PageIntro label="Directories" title={isRail ? "Rail service providers" : "Transload facility directory"} description={isRail ? "Find shops and contractors by location, type of work, and certification." : "Find a rail-to-truck terminal by location, commodity, or serving railroad."}>
      {isRail ? <Action href={`${production}${railRoot}/map`} secondary external>Open service map</Action> : <Action href={`${production}/tools/rail-transload-planner`} secondary external>Plan a rail shipment</Action>}
    </PageIntro>
    <div className="shell directory-shell">
      <nav className="directory-switch" aria-label="Directories">
        <Link href={fullPath} aria-current="page">{isRail ? "Rail service providers" : "Transload facilities"}</Link>
        <Link href={otherDirectory}>{otherDirectoryLabel}</Link>
      </nav>
      <Suspense fallback={<p className="notice">Loading directory filters…</p>}>
        <DirectoryFilters kind={kind} entries={entries} regions={regionNames} fullPath={fullPath} defaultCountry={canada ? "CA" : ""} />
      </Suspense>
    </div>
  </>;
}

export function ListingPage({ entry }: { entry: Listing }) {
  const isRail = entry.kind === "rail";
  const isSavage = entry.path === savage;
  const isAlabamaRepair = entry.path === alabamaRepair;
  const root = isRail ? railRoot : transloadRoot;
  const directoryName = isRail ? "Rail service providers" : "Transload facilities";
  const filteredHref = `${root}?region=${entry.region}`;
  const other = listings.filter((row) => row.path !== entry.path && row.kind === entry.kind && row.region === entry.region).slice(0, 3);
  const rows: [string, string[] | undefined][] = isRail ? [
    ["Provider type", entry.tags], ["Work performed", entry.work], ["Certifications listed", entry.certifications],
    ["Address", isAlabamaRepair ? ["1796 Jodie Parker Road, Ozark, AL 36360"] : undefined],
  ] : [
    ["Serving railroads", entry.railroads], ["Commodities", entry.tags], ["Transfer modes", entry.modes],
    ["Railcars", isSavage ? ["Boxcar", "Centerbeam"] : undefined],
    ["Equipment", isSavage ? ["Conveyor", "Forklift", "Truck scale"] : undefined],
    ["Operator", entry.operator ? [entry.operator] : undefined],
  ];

  return <div className="shell directory-detail">
    <Breadcrumbs items={[[directoryName, root], [regionNames[entry.region] ?? entry.region, filteredHref]]} />
    <header className="listing-heading"><div>
      <p className="eyebrow">{isRail ? "Rail service provider" : "Transload facility"}</p>
      <h1>{entry.name}</h1><p className="listing-place"><Icon name="pin" size={20} />{entry.city}, {entry.region}</p>
    </div>{entry.verified && <span className="tag-row"><span>Rebulk verified</span></span>}</header>
    <div className="detail-grid">
      <div>
        <section className="detail-facts"><h2>At a glance</h2><dl>
          {rows.filter(([, values]) => values?.length).map(([label, values]) => <div key={label}><dt>{label}</dt><dd>{values?.join(", ")}</dd></div>)}
        </dl></section>
        {isSavage && <section className="detail-facts"><h2>Before you book</h2><p>Published railcar spot counts differ for this site. Confirm available spots, access, and any special handling with Cando Rail & Terminals.</p><a className="text-link" href="https://www.candorail.com/savage-rail/">Cando Rail & Terminals <Icon name="diagonal" size={15} /></a></section>}
        <p className="source-note">Source <a className="text-link" href={`${production}${entry.source}`}>Rebulk&apos;s live directory <Icon name="diagonal" size={13} /></a>{isRail ? ". Confirm current certification and service with the provider before routing a car." : ". Confirm capacity and handling before routing freight."}</p>
      </div>
      <aside className="listing-quote">
        <h2>{isRail ? "Need a quote for the work?" : "Moving freight here?"}</h2>
        <p>{isRail ? "Give Rebulk the work needed, number of cars, and current location." : "Send Rebulk the commodity, volume, and timing to check availability and pricing."}</p>
        <Action href={`${production}${isRail ? `${railRoot}#get-quotes` : entry.source}`} external>{isRail ? "Open rail quote requests" : "Check availability"}</Action>
        {isSavage && <a className="text-link" href={`${production}${transloadRoot}/claim?f=alabama%2Fsavage-services`}>Claim this listing <Icon name="diagonal" size={15} /></a>}
      </aside>
    </div>
    {other.length > 0 && <section className="section compact">
      <div className="section-heading"><h2>More in {regionNames[entry.region] ?? entry.region}</h2><Link className="text-link" href={filteredHref}>View all in this area <Icon name="arrow" size={16} /></Link></div>
      <div className="link-grid">{other.map((row) => <Link key={row.path} href={row.path}><strong>{row.name}</strong><Icon name="arrow" size={16} /><span>{row.city}, {row.region}</span></Link>)}</div>
    </section>}
  </div>;
}

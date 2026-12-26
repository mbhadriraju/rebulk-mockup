"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { memo, useState } from "react";
import type { DirectoryKind, Listing } from "../content/directory";
import metroListings from "../content/metro-snapshot.json";
import { Icon } from "./icons";

const CoverageMap = memo(dynamic(() => import("./coverage-map"), { ssr: false }),
  (prev, next) => prev.results.length === next.results.length &&
    prev.results.every((row, i) => row === next.results[i]));

const pageSize = 15;
const live = "https://rebulk.com";
const metros = [
  ["Chicago, IL", "chicago-il"], ["Houston, TX", "houston-tx"],
  ["Kansas City, MO", "kansas-city-mo"], ["Los Angeles, CA", "los-angeles-ca"],
];

function unique(values: string[]) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[^a-z0-9]+/g, " ").trim();
}

export function DirectoryFilters({ entries, kind, regions, fullPath, defaultCountry }: {
  entries: Listing[];
  kind: DirectoryKind;
  regions: Record<string, string>;
  fullPath: string;
  defaultCountry: string;
}) {
  const params = useSearchParams();
  const [searchDraft, setSearchDraft] = useState<{ value: string; saved: string }>();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPage] = useState({ query: "", limit: pageSize });
  const queryKey = params.toString();
  const limit = page.query === queryKey ? page.limit : pageSize;
  const isRail = kind === "rail";
  const country = params.get("country") ?? defaultCountry;
  const region = params.get("region") ?? "";
  const tag = params.get("type") ?? "";
  const railroad = params.get("railroad") ?? "";
  const certificate = params.get("cert") ?? "";
  const certificationValues = unique(entries.flatMap((row) => row.certifications ?? []));
  const service = params.get("work") ?? "";
  const search = params.get("q") ?? "";
  const metro = params.get("metro") ?? "";
  const metroPaths = new Set(metroListings[metro as keyof typeof metroListings]);
  const tokens = normalize(search).split(" ").filter(Boolean);
  const countryEntries = country ? entries.filter((row) => row.country === country) : entries;
  const availableRegions = unique(countryEntries.map((row) => row.region)).sort((a, b) => (regions[a] ?? a).localeCompare(regions[b] ?? b));
  const tagOptions = unique(countryEntries.flatMap((row) => row.tags));
  const railroadOptions = unique(countryEntries.flatMap((row) => row.railroads ?? []));
  const serviceOptions = unique(countryEntries.flatMap((row) => row.work ?? []));
  const results = countryEntries.filter((row) => {
    if (region && row.region !== region) return false;
    if (metroPaths.size && !metroPaths.has(row.path)) return false;
    if (tag && !row.tags.includes(tag)) return false;
    if (railroad && !row.railroads?.includes(railroad)) return false;
    if (certificate && !row.certifications?.includes(certificate)) return false;
    if (service && !row.work?.includes(service)) return false;
    const haystack = normalize([row.name, row.city, row.region, regions[row.region], row.operator, ...row.tags, ...(row.work ?? []), ...(row.railroads ?? [])].join(" "));
    return tokens.every((token) => haystack.includes(token));
  });
  const visibleResults = results.slice(0, limit);
  const filterCount = [region, tag, railroad, certificate, service, metro].filter(Boolean).length;

  function update(values: Record<string, string>) {
    const next = new URLSearchParams(params);
    for (const [name, value] of Object.entries(values)) {
      if (value || name === "country") next.set(name, value);
      else next.delete(name);
    }
    const query = next.toString();
    window.history.replaceState(null, "", window.location.pathname + (query ? `?${query}` : ""));
    setPage({ query, limit: pageSize });
  }

  function clear() {
    update({ q: "", country: defaultCountry, region: "", type: "", railroad: "", cert: "", work: "", metro: "" });
    setSearchDraft(undefined);
  }

  const livePath = isRail ? fullPath : metroPaths.size ? `${fullPath}/near/${metro}` : country === "CA" ? `${fullPath}/canada` : fullPath;

  return <>
    <div className="directory-coverage"><a className="text-link" href="#coverage">Map of directory snapshot</a><a href={`${live}${livePath}`} className="text-link">Full live directory <Icon name="diagonal" size={14} /></a></div>
    {!isRail && <div className="browse-options">
      <label>Browse the directory
        <select value="" onChange={(event) => {
          const option = event.target.value;
          update(option.startsWith("railroad:") ? { railroad: option.slice(9) } : { type: option.slice(5) });
        }}>
          <option value="" disabled>Choose a commodity or railroad</option>
          <optgroup label="By commodity">{tagOptions.map((value) => <option key={value} value={`type:${value}`}>{value}</option>)}</optgroup>
          <optgroup label="By railroad">{railroadOptions.map((value) => <option key={value} value={`railroad:${value}`}>{value}</option>)}</optgroup>
        </select>
      </label>
      <label>Near a metro<select value={metro} onChange={(event) => {
        const selected = event.target.value;
        update(selected ? { metro: selected, country: "US", region: "" } : { metro: "" });
      }}><option value="">All metros</option>{metros.map(([name, slug]) => <option key={slug} value={slug}>{name}</option>)}</select></label>
      <a className="text-link" href={`${live}/transload-facilities/${country === "CA" ? "canada/" : ""}map`}>Facility map <Icon name="diagonal" size={15} /></a>
    </div>}
    <div className="directory-layout">
      <aside className="directory-sidebar" aria-label="Filters">
        <div className="filter-header"><Icon name="filter" size={18} /><h2>Filters</h2><button type="button" onClick={clear}>Clear all</button></div>
        <button type="button" className="filter-mobile" aria-expanded={filtersOpen} aria-controls="directory-filters" onClick={() => setFiltersOpen(!filtersOpen)}>
          <Icon name="filter" size={18} />Filters{filterCount > 0 && ` (${filterCount})`}<Icon name="chevron" size={16} />
        </button>
        <div className={`filter-fields${filtersOpen ? " is-open" : ""}`} id="directory-filters">
          <label>Country<select value={country} onChange={(event) => update({ country: event.target.value, region: "", type: "", railroad: "", cert: "", work: "" })}><option value="">US and Canada</option><option value="US">United States</option><option value="CA">Canada</option></select></label>
          <label>State or province<select value={region} onChange={(event) => update({ region: event.target.value })}><option value="">All locations</option>{availableRegions.map((value) => <option key={value} value={value}>{regions[value] ?? value}</option>)}</select></label>
          <label>{isRail ? "Provider type" : "Commodity"}<select value={tag} onChange={(event) => update({ type: event.target.value })}><option value="">{isRail ? "All provider types" : "All commodities"}</option>{tagOptions.map((value) => <option key={value}>{value}</option>)}</select></label>
          {isRail ? <>
            <label>Work performed<select value={service} onChange={(event) => update({ work: event.target.value })}><option value="">All services</option>{serviceOptions.map((value) => <option key={value}>{value}</option>)}</select></label>
            <label>Certification<select value={certificate} onChange={(event) => update({ cert: event.target.value })}><option value="">All certifications</option>{certificationValues.map((value) => <option key={value}>{value}</option>)}</select></label>
          </> : <label>Serving railroad<select value={railroad} onChange={(event) => update({ railroad: event.target.value })}><option value="">All railroads</option>{railroadOptions.map((value) => <option key={value}>{value}</option>)}</select></label>}
          <button type="button" className="filter-mobile-clear text-link" onClick={clear}>Clear all filters</button>
        </div>
      </aside>
      <div className="directory-main">
        <form className="directory-search" role="search" onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          update({ q: String(data.get("q") ?? "").trim() });
        }}>
          <Icon name="search" />
          <input name="q" type="search" aria-label="Search by name or city" placeholder={isRail ? "Search shops or cities" : "Search sites or cities"} value={searchDraft?.saved === search ? searchDraft.value : search} onChange={(event) => setSearchDraft({ saved: search, value: event.target.value })} />
          <button type="submit" className="button primary">Search</button>
        </form>
        <div className="results-bar">
          <h2>{isRail ? "Rail service providers" : "Transload facilities"}</h2>
          <p aria-live="polite">{results.length.toLocaleString("en-US")} {results.length === 1 ? "result" : "results"}</p>
        </div>
        {visibleResults.length ? <ul className="listing-list">
          {visibleResults.map((row) => <li key={row.path}><Link className="listing-card" href={row.path}>
            <span className="icon-frame"><Icon name={isRail ? "tool" : "train"} /></span>
            <div className="listing-summary">
              <h3>{row.name}</h3><p><Icon name="pin" size={15} />{row.city}, {row.region}{!isRail && row.railroads?.length ? ` · ${row.railroads.join(", ")}` : ""}</p>
              <div className="tag-row">{[...row.tags.slice(0, 3), ...(row.certifications ?? [])].map((value) => <span key={value}>{value}</span>)}{row.tags.length > 3 && <span>+{row.tags.length - 3}</span>}</div>
            </div>
            <div className="listing-end">{row.verified && <span>Rebulk verified</span>}<Icon name="arrow" size={19} /></div>
          </Link></li>)}
        </ul> : <div className="empty-results"><h3>No listings match these filters.</h3><p>Try another city or broaden the filters. Check the live directory for more locations.</p><button className="button secondary" type="button" onClick={clear}>Clear filters</button></div>}
        {visibleResults.length < results.length && <button type="button" className="button secondary show-more" onClick={() => setPage({ query: queryKey, limit: limit + pageSize })}>Show more results <Icon name="chevron" size={16} /></button>}
        <p className="source-note">Confirm availability, rail access, and certification with the operator before booking.</p>
      </div>
    </div>
    <div id="coverage"><CoverageMap results={results} /></div>
    <nav aria-label="More directory options" className="directory-more">
      <a className="text-link" href={`${live}${fullPath}${!isRail && country === "CA" ? "/canada" : ""}/map`}>Full live map <Icon name="diagonal" size={16} /></a>
      {!isRail && <a className="text-link" href={`${live}${fullPath}/claim`}>Claim a facility <Icon name="diagonal" size={16} /></a>}
      <Link className="text-link" href={isRail ? "/solutions/railroads" : "/solutions/transloaders"}>Software for {isRail ? "railroads" : "transloaders"} <Icon name="arrow" size={16} /></Link>
    </nav>
  </>;
}

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet.markercluster";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import type { Listing } from "../content/directory";
import boundaries from "../content/boundaries.json";
import coordinates from "../content/map-coordinates.json";

const pins: Record<string, number[]> = coordinates;

export default function CoverageMap({ results }: { results: Listing[] }) {
  const container = useRef<HTMLDivElement>(null);
  const mapped = results.filter(row => pins[row.path]);
  useEffect(() => {
    if (!container.current) return;
    const map = L.map(container.current, { scrollWheelZoom: false, minZoom: 2, maxZoom: 15 });
    map.attributionControl.addAttribution('<a href="https://www.naturalearthdata.com/">Natural Earth</a>');
    for (const { name, geometry } of boundaries) {
      L.geoJSON(geometry as GeoJSON.Geometry, {
        style: { color: "#53647e", weight: 1, fillColor: "#172137", fillOpacity: 1 },
      }).bindTooltip(name).addTo(map);
    }
    const clusters = L.markerClusterGroup({
      maxClusterRadius: 36,
      animate: false,
      showCoverageOnHover: false,
      iconCreateFunction(group) {
        const count = group.getChildCount();
        const size = count >= 100 ? 44 : 36;
        return L.divIcon({ className: "coverage-pin", iconSize: [size, size], html: String(count) });
      },
    });
    for (const row of results) {
      if (!pins[row.path]) continue;
      const [lat, lng] = pins[row.path];
      const link = document.createElement("a");
      link.href = row.path;
      link.textContent = `${row.name} · ${row.city}, ${row.region}`;
      clusters.addLayer(L.marker([lat, lng], {
        title: row.name,
        icon: L.divIcon({ className: "coverage-pin", iconSize: [16, 16] }),
      }).bindTooltip(row.city + ", " + row.region).bindPopup(link));
    }
    map.fitBounds(clusters.getBounds(), { padding: [20, 20], maxZoom: 11 });
    clusters.addTo(map);
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(container.current);
    return () => { observer.disconnect(); map.remove(); };
  }, [results]);

  return <section className="coverage">
    <div><h2>Directory map</h2>
      <p>{mapped.length} of {results.length} matching listings have map locations.</p>
      {mapped.length > 0 && <p>Select a group to zoom in or a pin to open a listing.</p>}
    </div>
    {mapped.length > 0 && <div role="region" aria-label="Matching locations" className="coverage-map" ref={container} />}
  </section>;
}

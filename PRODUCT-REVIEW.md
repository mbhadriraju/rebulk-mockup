# Rebulk catalog review for Kenneth Bautista

This proposal supersedes the four groups in NOTES.md. The product names come from Kenneth's brief. Existing Rebulk descriptions and customer workflows support the tasks. Grouping them here does not establish what a subscription includes.

## Product decisions

| Product and retained slug | Tasks in the walkthrough | Former product pages grouped here | What Kenneth should confirm |
| --- | --- | --- | --- |
| Rebulk CRM · crm | Prospect lookup, contacts, quote follow-up | Market Watch, Commodity ERP | Market Watch fits prospecting. Contract settlement and stock accounting go beyond sales. Is ERP separate or shared with terminal operations? |
| Locomotive and Railcar Maintenance · rail-maintenance | Inspections, work orders, parts, labor, photos, billing | Former CMMS page retained | Does truck maintenance still belong here? Truck-only maintenance recommendations were removed pending confirmation. |
| Transload Management · transload | Placement, transfers, tickets, storage, billing | Track & Trace, Scale Software, Bulk Scanning, Freight Audit | These support receipt through billing. Can shippers and plants buy tracking, measurement or audit separately? Are scale tickets shared with TMS? |
| Bulk Trucking TMS · tms | Dispatch, status, scale tickets, proof of delivery, billing | Trucking TMS retained | Confirm whether dispatch includes scale integration or only ticket attachment. |
| Industrial Switching · industrial-switching | Track capacity, switch lists, completed moves | Yard Management, Railroad Operations | Yard work fits. Interchange, waybills and car hire may need a separate railroad offering. |
| Flagging · flagging | Dispatch, field reports, completed work for billing | Flagging Management retained | Confirm whether contractors need a separate entry point alongside railroads. |

AI & Custom Software goes to Technology as a service spanning products. Confirm which automations are standard. The example screens use fictional records. They demonstrate the work and do not represent production screenshots or customer results.

## Who sees each product

| Solution | Recommendations in page order | Basis |
| --- | --- | --- |
| Transloaders | Transload Management, Rebulk CRM, Locomotive and Railcar Maintenance | Transfer and billing, capacity leads, optional repair work |
| Rail Shippers | Transload Management, Locomotive and Railcar Maintenance | Receipt and charge checks, optional fleet maintenance |
| Industrial Plants | Industrial Switching, Transload Management | Production sequencing, unloading and measured inventory |
| Commodity Merchants | Rebulk CRM, Transload Management | Contracts and deliveries, pending ERP and inventory decisions |
| Railroads | Industrial Switching, Flagging, Locomotive and Railcar Maintenance | Interchange and moves, job reports, shop work |
| Trucking Companies | Bulk Trucking TMS, Transload Management | Dispatch and delivery, optional terminal operations |

Confirm the shipper and merchant paths first. Neither segment necessarily operates a terminal. The current six names give neither a clear standalone tracking or contracts product.

## Editing and launch checks

- Change products, walkthrough steps, feature keys and per-solution explanations in [platform.ts](app/content/platform.ts). Both catalogs and reverse audience links use those records. Keep feature keys stable when moving features. [next.config.ts](next.config.ts) derives temporary redirects including yard-management and commodity-erp aliases. Review the tracking comparison link if tracking moves. Make redirects permanent after sign-off.
- Each product has a responsive walkthrough slot. The default is a three-step interactive mockup. Set the product slug in the studio record in [marketing.tsx](app/components/marketing.tsx) to { image, caption }, { video, captions } (WebVTT) or { embed } to replace it. Use a local image path or an approved embed URL. Check that the scenario still matches the supplied media. Confirm embed permissions and supply approved screenshots for CRM, maintenance, trucking and flagging. Switching uses the shared yard view.
- TransloadX, Usher and Venezia report terminal results. Usher describes rail work at a trucking company. Charm and the feed provider report inventory measurements. No case establishes general TMS, CRM, switching, maintenance or flagging performance. Confirm additional customer evidence before adding results there.
- [Booking configuration](app/content/booking.ts) uses the 30-minute Warren Wang calendar loaded by Rebulk. Confirm calendar ownership, routing and attribution before launch. NEXT_PUBLIC_BOOKING_URL overrides it at build time. Keep the hosted articles, calculators, claim and quote routes available at domain cutover.
- Directory coordinates match exact listing paths in Rebulk's [US map data](https://rebulk.com/transload-facilities), [Canada map](https://rebulk.com/transload-facilities/canada/map) and [provider map](https://rebulk.com/rail-service-providers/map). Refresh map-coordinates.json alongside directory-snapshot.json. Supply missing coordinates for 42 facilities and 36 providers. All stay searchable. Clusters count filtered snapshot rows with coordinates, independent of pagination. Local state and province outlines use simplified [Natural Earth 1:50m Admin 1 boundaries](https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-1-states-provinces/). The map shows regional coverage. Use full live maps for street-level context.


## Walkthrough sources

The examples draw on Rebulk’s published [CRM](https://rebulk.com/products/crm), [maintenance](https://rebulk.com/products/rail-maintenance), [transload](https://rebulk.com/products/transload), [trucking](https://rebulk.com/products/tms), [switching](https://rebulk.com/products/industrial-switching) and [flagging](https://rebulk.com/products/flagging) descriptions. Confirm which options are included in each package. The names, quantities, dates and locations in the walkthroughs are illustrative.

In platform.ts, overview supplies the opening explanation. Each step pairs a stage name and explanation with the sample fields for that stage. Capabilities describe core work. Features retain the legacy keys used by the redirects. Changing a mockup label does not require a redirect change.

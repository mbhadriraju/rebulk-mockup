export const productGroups = [
  {
    name: "Operations",
    description: "Run the yard, terminal, railroad, fleet, or shop.",
    products: [
      ["transload", "Transload", "Track cars, transfers, tickets, storage, and charges from arrival to invoice."],
      ["yard", "Yard Management", "See where each car sits and give the crew a switch list."],
      ["industrial-switching", "Industrial Switching", "Plan plant railcar moves around loading and production."],
      ["railroad-operations", "Railroad Operations", "Record interchange, manage waybills, and track car hire."],
      ["flagging", "Flagging Management", "Assign flaggers and keep field reports with the job."],
      ["tms", "Trucking TMS", "Dispatch bulk loads and attach tickets and delivery paperwork."],
      ["rail-maintenance", "Maintenance (CMMS)", "Record inspections, work orders, parts, and labor by car or truck."],
    ],
  },
  {
    name: "Tracking & measurement",
    description: "Find the freight and measure what you have.",
    products: [
      ["track-and-trace", "Track & Trace", "Follow cars from release to placement, with ETAs and time on site."],
      ["inventory", "Bulk Scanning", "Measure material in piles, bays, and silos with a phone, drone, or fixed sensor."],
      ["scale-software", "Scale Software", "Capture truck weights and send digital tickets to the shipment record."],
    ],
  },
  {
    name: "Sales & finance",
    description: "Manage contracts, check charges, and follow up on leads.",
    products: [
      ["erp", "Commodity ERP", "Track bulk contracts, stock, and invoices against physical deliveries."],
      ["freight-audit", "Freight Audit", "Check freight and demurrage invoices against trip records before paying."],
      ["crm", "Rebulk CRM", "Manage sales leads with a directory of rail and transload businesses."],
      ["market-watch", "Market Watch", "See who is looking for transload capacity and follow up on quote requests."],
    ],
  },
  {
    name: "Services",
    description: "Connect the systems you already use.",
    products: [
      ["ai-automation", "AI & Custom Software", "Automate paperwork and build tools around your transport, warehouse, or accounting software."],
    ],
  },
] as const;

export const products = productGroups.flatMap(({ products }) => products.map(([slug, name, description]) => ({ slug, name, description })));
export type ProductSlug = (typeof products)[number]["slug"];
export const productHref = (slug: ProductSlug) => `/products/${slug}`;

type Media = { file: string; caption: string };
type Step = readonly [title: string, description: string];
type Solution = {
  slug: string;
  name: string;
  description: string;
  headline: string;
  image: string;
  intro: string;
  workflowTitle: string;
  steps: Step[];
  changes: Step[];
  products: ProductSlug[];
  proof?: string;
  media?: Media[];
};

export const solutions: Solution[] = [
  {
    slug: "transloaders", name: "Transloaders",
    image: "rail-car-transloading-industry-v2.jpg",
    description: "Move bulk between rail and truck.",
    headline: "Run your transload terminal from arrival to invoice.",
    intro: "See which cars are in the yard and what each customer has in storage. Weights and charges follow the load, so the office can review the bill when the work is done.",
    workflowTitle: "How a car moves through Rebulk",
    steps: [
      ["Receive the car", "Record placement by track and spot. The time on site starts at placement."],
      ["Match the paperwork", "Pull car numbers, weights, and products from waybills and bills of lading."],
      ["Record the transfer", "Tie each truck's scale ticket to the car, customer, and inventory."],
      ["Review the invoice", "Check charges for handling, storage, and demurrage against the work recorded."],
    ],
    changes: [
      ["Billing starts in the yard", "The office can review line items from completed moves and scale tickets."],
      ["Demurrage by car", "See free time, placement, and release dates before approving a charge."],
      ["Fewer status calls", "Customers can check their cars, inventory, and documents in the portal."],
    ],
    products: ["transload", "yard", "scale-software", "track-and-trace", "inventory", "market-watch", "rail-maintenance"],
    proof: "transloadx",
    media: [
      { file: "rail-transload-yard-view.png", caption: "Live yard view by track, customer, commodity, and status." },
      { file: "rail-transload-billing-demurrage.png", caption: "Storage and demurrage charges by car." },
    ],
  },
  {
    slug: "rail-shippers", name: "Rail Shippers",
    image: "bulk-shipper-loader.jpg",
    description: "Track cars, check charges, and plan receipts.",
    headline: "Know where your cars are and what arrived.",
    intro: "See inbound cars before they reach your site. Compare the received weight with the paperwork, and check railroad charges against the dates on the car record.",
    workflowTitle: "From inbound car to reorder",
    steps: [
      ["Check inbound cars", "See release, movement, and expected arrival in one view."],
      ["Verify receipt", "Compare the weight received with the bill of lading."],
      ["Measure stock", "Check the material on the ground against your book count."],
      ["Plan the next order", "Use the measured count and daily usage to estimate when you'll run out."],
    ],
    changes: [["Find short loads", "See discrepancies while the shipment records are still fresh."], ["Check railroad bills", "Pull the dates behind a freight or demurrage charge."], ["See days of stock left", "Use measured inventory to plan replenishment."]],
    products: ["track-and-trace", "freight-audit", "inventory", "rail-maintenance", "transload"],
    proof: "feed-provider",
    media: [{ file: "aggregates-dashboard.png", caption: "Measured inventory and stock trends." }],
  },
  {
    slug: "industrial-plants", name: "Industrial Plants",
    image: "wood-chip-yard-aerial.jpg",
    description: "Keep raw material and plant railcars moving.",
    headline: "Keep raw material feeding the plant.",
    intro: "Plan unloading around inbound cars and production. Track cars on your spur and see how much material is still in the pile, bin, or bay.",
    workflowTitle: "From the spur to production",
    steps: [
      ["See what's inbound", "Give unloading crews the car list and expected arrival dates."],
      ["Spot the cars", "Plan moves around track space, unloading points, and the production schedule."],
      ["Log the unload", "Record where each material went when it came off the car."],
      ["Check what remains", "Measure stock and watch usage before ordering more."],
    ],
    changes: [["A switch list for the crew", "Run moves in the order the plant needs them."], ["Time on the spur", "See which cars are getting close to the end of free time."], ["Measured stock", "Give purchasing a current count by material."]],
    products: ["industrial-switching", "yard", "track-and-trace", "inventory", "scale-software"],
    proof: "charm-industrial",
    media: [{ file: "aggregates-dashboard.png", caption: "Measured material by stockpile and site." }],
  },
  {
    slug: "commodity-merchants", name: "Commodity Merchants",
    image: "grain-capabilities.jpg",
    description: "Match purchase and sales contracts to freight.",
    headline: "See what's committed, in transit, and ready to sell.",
    intro: "Match contracts to shipments and stock across your storage sites. Check what is left to deliver when a contract changes or a shipment comes up short.",
    workflowTitle: "From contract to settlement",
    steps: [
      ["Log the contract", "Record terms, committed tons, and delivery windows."],
      ["Assign freight", "Allocate railcars or trucks to open commitments."],
      ["Verify the delivery", "Match the received quantity and documents against the contract."],
      ["Review the invoice", "See which deliveries and freight charges are ready to settle."],
    ],
    changes: [["Open tons by contract", "See what still needs to ship or arrive."], ["Stock by location", "Check what you have at each storage site."], ["Freight charges with records", "Review the trip and supporting paperwork together."]],
    products: ["erp", "track-and-trace", "inventory", "freight-audit", "crm"],
    media: [{ file: "aggregates-dashboard.png", caption: "View measured stock across storage sites." }],
  },
  {
    slug: "railroads", name: "Railroads",
    image: "rail-switch-yard.jpg",
    description: "Run short lines, switching crews, and flagging work.",
    headline: "Give crews and the office the same car record.",
    intro: "Run interchange, switch lists, and car hire from one place. Add flagging or shop work when your railroad handles those jobs.",
    workflowTitle: "From interchange to car hire",
    steps: [
      ["Receive interchange", "Log the car, the connecting railroad, and the waybill."],
      ["Send the switch list", "Give the crew moves by track and spot."],
      ["Record the move", "Update car location as the crew finishes work."],
      ["Check car hire", "Review car events and timestamps before closing the period."],
    ],
    changes: [["A current yard view", "See cars by track, spot, and status."], ["Crew work on the car record", "Keep performed moves and the associated paperwork together."], ["Field reports for flagging", "Tie crew assignments and completed reports to the job."]],
    products: ["railroad-operations", "yard", "industrial-switching", "flagging", "rail-maintenance"],
    media: [{ file: "rail-transload-yard-view.png", caption: "Cars organized by track and spot in Rebulk's yard view." }],
  },
  {
    slug: "trucking-companies", name: "Trucking Companies",
    image: "bulk-carrier-tanker.jpg",
    description: "Dispatch bulk loads and close out delivery paperwork.",
    headline: "From dispatch to a bill the office can send.",
    intro: "Give drivers and dispatch the same load record. Keep the scale weight and proof of delivery with the order so billing can close it out.",
    workflowTitle: "How a load moves through Rebulk",
    steps: [
      ["Take the order", "Record the material, pickup, delivery, and customer terms."],
      ["Dispatch the truck", "Assign the driver and show the current load status."],
      ["Collect the ticket", "Attach the scale weight and delivery paperwork."],
      ["Close out the bill", "Review charges against the finished delivery."],
    ],
    changes: [["One dispatch list", "See assigned loads and the ones still waiting on a truck."], ["Tickets tied to the order", "Find net weight and proof of delivery in the same place."], ["Less follow-up at billing", "See which completed loads still need paperwork."]],
    products: ["tms", "scale-software", "transload", "rail-maintenance"],
    proof: "usher-transport",
  },
];

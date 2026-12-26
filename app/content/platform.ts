// Each scenario is illustrative. Keep the feature keys stable for legacy redirects.
export const products = [
  {
    slug: "crm",
    name: "Rebulk CRM",
    description: "Sales teams can find potential customers in Rebulk’s directories and follow each conversation through to a quote.",
    overview: "Rebulk CRM helps rail and bulk sales teams keep track of customer relationships. When a shipper asks for a price, anyone on your team can see who called, what the shipper needs and whether someone has already sent a quote.",
    workflow: "How a terminal follows up on a new inquiry",
    scenario: "A grain shipper needs a terminal that can unload 12 railcars a month. Here’s how a sales rep could handle the request.",
    record: "Prairie Mill Co.",
    steps: [
      ["New inquiry", "Review the request", "A directory inquiry creates a lead, which is a record of a potential sale. The rep checks where the grain needs to go and how many cars the shipper expects.", [["Source", "Facility directory"], ["Location", "Wichita, KS"], ["Commodity", "Grain"], ["Volume", "12 cars per month"]]],
      ["First call", "Record the conversation", "The rep calls the shipper and learns that the first cars are due in May. A colleague opening the account can read the call notes before preparing a price.", [["Contact", "Sam Lee"], ["Activity", "Phone call"], ["First delivery", "May"], ["Next step", "Prepare a quote"]]],
      ["Quote sent", "Follow up on the price", "After sending the quote, the rep records it with the deal. When the shipper calls back, the team can check the quoted service and continue the conversation.", [["Service", "Rail to truck"], ["Volume", "12 cars per month"], ["Quote", "Sent April 8"], ["Follow-up", "April 11"]]],
    ],
    capabilities: [
      ["Market search", "Start with the companies Rebulk already lists. Filter by location, commodity and railroad to find shippers or facilities that fit the service you offer."],
      ["Shared contact history", "Keep calls, meetings and notes with the account. A teammate covering for you can see what the customer asked for and which questions still need an answer."],
      ["Email follow-ups", "Send a follow-up email from the customer record. The team can check the messages associated with that sale before contacting the same person again."],
      ["Sales pipeline", "Group potential sales by stage and value. A manager can see which requests still need a first call and which customers are considering a quote."],
    ],
    features: [
      ["market-watch", "Market Watch", "When shippers look for transload capacity through Market Watch, their inquiries appear in the CRM. Sales staff can review the request and contact the shipper about space at a nearby terminal."],
      ["erp", "Commodity contracts", "Merchants can compare the quantity promised in a contract with actual deliveries. If a load arrives short, they can check the remaining tons and the invoice before settling the account."],
    ],
  },
  {
    slug: "rail-maintenance",
    name: "Locomotive and Railcar Maintenance",
    description: "Repair shops can follow each job from the first inspection to the final bill and keep a service history for each unit.",
    overview: "Shop crews use Rebulk to document what they found, what they repaired and what the job cost. Each locomotive or railcar has its own history, so the next technician can check earlier work before starting a new repair.",
    workflow: "How a shop documents a repair",
    scenario: "An inspector finds a damaged handrail on a railcar. The shop needs to record the problem, the work performed and the cost of the job.",
    record: "Work order 1842",
    steps: [
      ["Inspection", "Open a repair order", "The inspector records the finding against the car number and adds a photo. The shop can now see what needs attention and which car the report belongs to.", [["Railcar", "RBLX 8042"], ["Finding", "Damaged handrail"], ["Photos", "1 attached"], ["Status", "Open"]]],
      ["Repair", "Record parts and time", "As the crew works, the technician adds the replacement part and hours worked. Both entries stay with the original inspection.", [["Railcar", "RBLX 8042"], ["Part", "Handrail"], ["Quantity", "1"], ["Labor", "2 hours"]]],
      ["Review", "Check the finished job", "The supervisor reviews the repair notes and photos before signing off. Billing staff use the same entries to prepare the invoice.", [["Railcar", "RBLX 8042"], ["Photos", "2 attached"], ["Labor", "2 hours"], ["Status", "Signed off"]]],
    ],
    capabilities: [
      ["Equipment history", "Look up a car or locomotive to review earlier inspections, repairs and supporting photos. If the same issue returns, the shop can see when it last appeared and what the crew did."],
      ["Work orders", "A work order describes a job that needs doing. Technicians add findings, parts and labor as they work, so the next shift can see what remains open."],
      ["Scheduled maintenance", "Set service intervals by date, usage hours or mileage. When equipment comes due, Rebulk opens a work order so the shop can plan the work alongside unscheduled repairs."],
      ["Repair billing", "Review the labor and materials recorded for each job before preparing the invoice. The original inspection and repair photos provide context if a customer questions a charge."],
    ],
    features: [],
  },
  {
    slug: "transload",
    name: "Transload Management",
    description: "Terminal teams can follow freight as it moves between railcars, storage and trucks, then bill for the work they performed.",
    overview: "Transloading means moving freight from one form of transport to another. Rebulk shows terminal staff where each railcar sits, how much material has left by truck and which handling or storage charges belong on the customer’s bill.",
    workflow: "How a terminal accounts for a partial unload",
    scenario: "A railcar arrives with 90 tons of grain. A truck takes the first 24 tons, and the customer wants to know how much is left.",
    record: "Railcar RBLX 3176",
    steps: [
      ["Arrival", "Receive the railcar", "The crew records the car’s track and position. The office checks the weight on the shipping document and links the shipment to the customer.", [["Track", "4"], ["Spot", "2"], ["Commodity", "Grain"], ["Inbound weight", "90 tons"]]],
      ["Transfer", "Weigh the truck", "The scale ticket shows a net load of 24 tons. The operator attaches it to the transfer so the office can trace that truckload back to the railcar.", [["Ticket", "6241"], ["Truck", "18"], ["Net weight", "24 tons"], ["Source", "RBLX 3176"]]],
      ["Balance", "Check what remains", "The customer still has 66 tons in the car. The office can check the ticket against the transfer and review handling charges for the portion that moved.", [["Received", "90 tons"], ["Transferred", "24 tons"], ["Remaining", "66 tons"], ["Ticket", "6241"]]],
    ],
    capabilities: [
      ["Yard and inventory records", "Find a car by customer, track or position. As material moves into storage or onto trucks, staff can check the remaining quantity against the original shipment."],
      ["Customer billing", "Review transfers, storage dates and agreed rates when preparing an invoice. If a customer asks about a line item, the office can refer back to the movement or ticket behind it."],
    ],
    features: [
      ["track-and-trace", "Railcar tracking", "Check where an inbound car is and when it is expected. Once it arrives, compare placement and release dates to see how long it stayed on site."],
      ["scale-software", "Scale tickets", "A compatible truck scale records the loaded and empty weights. The difference is the weight of the material, which the office can verify on the shipment’s digital ticket."],
      ["inventory", "Bulk inventory scanning", "Use a phone, drone or fixed sensor to measure material in a pile, bay or silo. Compare the measured quantity with the amount in your records before planning a new delivery."],
      ["freight-audit", "Freight and delay charges", "Railroads may charge for cars held beyond the allowed time. This charge is called demurrage. Check the dates and free time for each car against the railroad’s bill."],
    ],
  },
  {
    slug: "tms",
    name: "Bulk Trucking TMS",
    description: "Dispatchers can schedule bulk loads, send drivers their assignments and match delivery tickets to customer orders.",
    overview: "Rebulk’s transportation management system helps bulk carriers plan which truck will take each load. Drivers receive pickup and delivery details on their phones, and the office can bill by the weight the truck actually hauled.",
    workflow: "How a dispatcher handles a gravel order",
    scenario: "A contractor orders gravel for a construction site. The dispatcher needs to schedule the truck, and the office needs the actual delivered weight for billing.",
    record: "Load 5218",
    steps: [
      ["Order", "Check the customer’s request", "Rebulk prepares an order draft from the customer’s email. The dispatcher checks the material, requested quantity and delivery window before creating the load.", [["Material", "Gravel"], ["Requested", "24 tons"], ["Destination", "Site 14"], ["Delivery", "8–10 am"]]],
      ["Dispatch", "Send pickup details", "The dispatcher checks the truck schedule and assigns a driver. The driver can see which quarry to visit and where to deliver the gravel.", [["Truck", "23"], ["Driver", "Alex R."], ["Pickup", "North Quarry"], ["Delivery", "Site 14"]]],
      ["Delivery", "Confirm the hauled weight", "The driver provides proof of delivery. The office checks the scale ticket and uses the actual 23.8 tons to prepare the per-ton charge.", [["Ticket", "9026"], ["Requested", "24 tons"], ["Hauled", "23.8 tons"], ["Delivery receipt", "Attached"]]],
    ],
    capabilities: [
      ["Order intake", "Review the draft created from a customer email before scheduling the work. Check the product, destination and requested time against the original message while corrections are easy to make."],
      ["Truck scheduling", "View assignments across customers and sites for the day. When another order comes in, dispatch can check which trucks already have commitments and where a new pickup might fit."],
      ["Driver assignments", "Send the pickup location, delivery site and commodity to the assigned driver’s phone. Dispatch can follow the load as it moves from pickup to delivery."],
      ["Tickets and invoicing", "Keep the scale ticket and the driver’s proof of delivery together. For a load priced by the ton, billing staff can check the net weight before sending the invoice."],
    ],
    features: [],
  },
  {
    slug: "industrial-switching",
    name: "Industrial Switching",
    description: "Plant and railroad crews can plan which railcars to move, where to place them and in what order.",
    overview: "Industrial switching is the work of moving railcars between tracks and loading points at a facility. Rebulk turns the plant’s production schedule and current track layout into a list of moves the crew can follow.",
    workflow: "How a crew prepares an unloading spot",
    scenario: "The plant needs a loaded car at the grain pit by 2 pm. An empty car is still sitting there, so the crew needs to move it first.",
    record: "Grain pit · Track 2",
    steps: [
      ["Request", "Identify the car the plant needs", "The planner checks where the loaded car is now and records when production needs it at the pit.", [["Needed car", "RBLX 4150"], ["Current track", "5"], ["Destination", "Grain pit"], ["Needed by", "2 pm"]]],
      ["Switch list", "Plan the order of moves", "Rebulk uses the track layout and occupied spots to sequence the work. The crew’s list shows which car to pull out and which one to put in its place.", [["First move", "Pull RBLX 3021"], ["Next move", "Place RBLX 4150"], ["Destination", "Grain pit"], ["Track", "2"]]],
      ["Placement", "Record the completed move", "The crew records the moves as it completes them. Plant staff can check the yard view to confirm which car is now at the pit.", [["Car at pit", "RBLX 4150"], ["Track", "2"], ["Placed at", "1:45 pm"], ["Move", "Complete"]]],
    ],
    capabilities: [
      ["Production scheduling", "Specify which car a loading rack or unloading station needs and when. The planner can use that deadline to prioritize moves when several cars are waiting."],
      ["Crew switch lists", "A switch list tells the crew which cars to move and where to put them. Crews can follow it on a phone and record each move as they finish."],
    ],
    features: [
      ["yard", "Yard management", "The yard view shows tracks, occupied spots and available space. Check a car’s current location and the capacity of its destination before planning the next move."],
      ["railroad-operations", "Interchange and car hire", "Railroads record when a car changes hands and keep its shipping documents with that event. The dates help the office check the fees for using another railroad’s car."],
    ],
  },
  {
    slug: "flagging",
    name: "Flagging",
    description: "Railroads can schedule flaggers for work near the track and keep the field reports and billable hours with each request.",
    overview: "When a contractor plans work near a track, the railroad may need to assign a flagger to provide protection. Rebulk helps the coordinator see who requested coverage, which dates are staffed and what the field crew documented.",
    workflow: "How a railroad staffs a contractor’s request",
    scenario: "A utility needs flagging coverage for two days of cable work. The coordinator needs to check both dates and give billing a record of the hours worked.",
    record: "Request 614",
    steps: [
      ["Request", "Review the location and dates", "The coordinator checks the contractor’s description of the job, the rail line and the milepost. These details distinguish this request from other work nearby.", [["Contractor", "Valley Utility"], ["Work", "Cable crossing"], ["Milepost", "42.3"], ["Dates", "June 8–9"]]],
      ["Staffing", "Check coverage for both days", "The coordinator reviews availability and qualifications for the requested dates. The assignment stays with the contractor’s request.", [["Flagger", "Taylor M."], ["Location", "Milepost 42.3"], ["June 8", "Assigned"], ["June 9", "Assigned"]]],
      ["Job report", "Review the recorded hours", "The flagger records each day’s briefing and time on site. The office checks both reports and the total hours before billing the utility.", [["Daily reports", "2"], ["June 8", "8 hours"], ["June 9", "6 hours"], ["Total", "14 hours"]]],
    ],
    capabilities: [
      ["Contractor requests", "Contractors and utilities provide a description, location and dates for the work. The coordinator can refer to the original request when checking which site needs coverage."],
      ["Scheduling and qualifications", "See which flaggers are available across the week and check their qualifications and renewal dates. For a job spanning several days, review who is assigned on each date."],
      ["Daily field reports", "Flaggers document the briefing, type of protection and time on track for each day. The railroad can retrieve the report by job when a contractor asks about a specific shift."],
      ["Project billing", "Review the hours and days recorded for each contractor and project. The office can match an invoice to the daily reports even when several people covered the job."],
    ],
    features: [],
  },
] as const;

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
  products: Partial<Record<ProductSlug, string>>;
  proof?: string;
  media?: Media[];
};

export const solutions: Solution[] = [
  {
    slug: "transloaders", name: "Transloaders",
    image: "rail-car-transloading-industry-v2.jpg",
    description: "Terminal crews can track transfers between railcars and trucks and match each ticket to a customer.",
    headline: "Run your transload terminal from arrival to invoice.",
    intro: "See which cars are in the yard and what each customer has in storage. Weights and charges follow the load, so the office can review the bill when the work is done.",
    workflowTitle: "How a car moves through Rebulk",
    steps: [
      ["Receive the car", "When the railroad places a car for unloading, the crew records the time, track and exact position."],
      ["Match the paperwork", "The office checks the car number, weight and product against the shipping documents before the crew starts unloading."],
      ["Record the transfer", "As each truck leaves, its scale ticket shows how much material came out of the car and which customer owns it."],
      ["Review the invoice", "The office checks the handling and storage charges against the recorded transfers and the time the material spent on site."],
    ],
    changes: [
      ["Billing starts in the yard", "The office can review line items from completed moves and scale tickets."],
      ["Demurrage by car", "The railroad allows a set amount of time to unload a car. Compare that allowance with the actual dates before paying a delay charge."],
      ["Fewer status calls", "Customers can use the portal to check whether a car has arrived and how much material remains in storage."],
    ],
    products: {
      "transload": "Match transfers to scale tickets, storage and invoices.",
      "crm": "Follow up with shippers looking for terminal capacity.",
      "rail-maintenance": "Track repairs if your terminal also services railcars."
    },
    proof: "transloadx",
    media: [
      { file: "rail-transload-yard-view.png", caption: "Live yard view by track, customer, commodity, and status." },
      { file: "rail-transload-billing-demurrage.png", caption: "Storage and demurrage charges by car." },
    ],
  },
  {
    slug: "rail-shippers", name: "Rail Shippers",
    image: "bulk-shipper-loader.jpg",
    description: "Shipping teams can check when cars will arrive and compare railroad charges with trip records.",
    headline: "Know where your cars are and what arrived.",
    intro: "See inbound cars before they reach your site. Compare the received weight with the paperwork, and check railroad charges against the dates on the car record.",
    workflowTitle: "From inbound car to reorder",
    steps: [
      ["Check inbound cars", "The receiving team can see when a car left the shipper, where it is now and when it should arrive."],
      ["Verify receipt", "Compare the weight you received with the weight on the shipping document, also called a bill of lading."],
      ["Measure stock", "Measure the material in storage and compare it with the quantity your records say should be there."],
      ["Plan the next order", "Use the measured count and daily usage to estimate when you'll run out."],
    ],
    changes: [["Identify short deliveries", "Compare the amount shipped with what arrived while the receiving crew can still check the paperwork."], ["Check railroad bills", "Check how long the car stayed on site before paying a fee for holding it past the allowed time."], ["See days of stock left", "Compare today’s stock with the amount you typically use each day to decide when the next shipment needs to arrive."]],
    products: {
      "transload": "Check inbound cars, received weights and freight charges.",
      "rail-maintenance": "Review inspections and repair history for cars you maintain."
    },
    proof: "feed-provider",
    media: [{ file: "aggregates-dashboard.png", caption: "Measured inventory and stock trends." }],
  },
  {
    slug: "industrial-plants", name: "Industrial Plants",
    image: "wood-chip-yard-aerial.jpg",
    description: "Plant crews can schedule railcar moves around production and check how much material remains.",
    headline: "Plan rail deliveries around the production schedule.",
    intro: "Plan unloading around inbound cars and production. Track cars on your spur and see how much material is still in the pile, bin, or bay.",
    workflowTitle: "From the spur to production",
    steps: [
      ["See what's inbound", "The unloading crew checks which cars are approaching the plant and when each one is expected."],
      ["Spot the cars", "The crew chooses where to place each car based on available track space and which material production needs next."],
      ["Log the unload", "Record which pile, bin or bay received the material so the next shift knows where to find it."],
      ["Check what remains", "Compare the amount left in storage with daily usage before placing the next order."],
    ],
    changes: [["A switch list for the crew", "A switch list gives the crew an ordered set of moves, so the car needed for the next production run gets priority."], ["Time on the spur", "Check which cars are approaching the end of the time the railroad allows before it starts charging for delays."], ["Measured stock", "The purchasing team can check how much of each material is left before placing another order."]],
    products: {
      "industrial-switching": "Give crews a switch list that fits the production schedule.",
      "transload": "Match unloads to weights and stock on hand."
    },
    proof: "charm-industrial",
    media: [{ file: "aggregates-dashboard.png", caption: "Measured material by stockpile and site." }],
  },
  {
    slug: "commodity-merchants", name: "Commodity Merchants",
    image: "grain-capabilities.jpg",
    description: "Merchants can compare the amount a customer ordered with the tons already delivered.",
    headline: "See what's committed, in transit, and ready to sell.",
    intro: "Match contracts to shipments and stock across your storage sites. Check what is left to deliver when a contract changes or a shipment comes up short.",
    workflowTitle: "From contract to settlement",
    steps: [
      ["Log the contract", "Enter how much material the buyer and seller agreed to trade, along with the terms and expected delivery dates."],
      ["Assign freight", "Match each railcar or truckload to a contract so you can see which deliveries are still outstanding."],
      ["Verify the delivery", "Compare the weight on the delivery paperwork with the contracted quantity and check any difference."],
      ["Review the invoice", "Before settling the invoice, check which deliveries arrived and which freight charges apply to each one."],
    ],
    changes: [["Outstanding quantities", "The remaining quantity shows how much the seller still owes the buyer after a partial delivery."], ["Stock by location", "When a customer needs material, check the stock at each site before deciding where to ship from."], ["Freight charges with records", "When a freight bill arrives, check the charge against the trip dates and the original shipping documents."]],
    products: {
      "crm": "Manage customer contacts and review outstanding contract quantities.",
      "transload": "Compare shipments, measured stock and freight charges."
    },
    media: [{ file: "aggregates-dashboard.png", caption: "View measured stock across storage sites." }],
  },
  {
    slug: "railroads", name: "Railroads",
    image: "rail-switch-yard.jpg",
    description: "Railroad teams can plan yard moves, assign flaggers and follow repairs through the shop.",
    headline: "Give crews and the office the same car record.",
    intro: "Record when cars change hands between railroads, tell crews which cars to move and check car hire charges. Add flagging or shop work when your railroad handles those jobs.",
    workflowTitle: "From interchange to car hire",
    steps: [
      ["Receive interchange", "When another railroad hands over a car, record its number, the railroad it came from and the shipping document."],
      ["Send the switch list", "The crew receives a list showing which cars to move and where each one needs to go."],
      ["Record the move", "As the crew completes each move, the yard record shows the new track and position of the car."],
      ["Check car hire", "Car hire is the fee for using another railroad’s car. Check the handoff times to confirm how long your railroad had it."],
    ],
    changes: [["A current yard view", "A dispatcher can find a specific car on the yard view and see its current position before requesting another move."], ["Crew work on the car record", "The office can see where the crew placed a car and find the paperwork for that move."], ["Field reports for flagging", "The office can check who covered a contractor’s project and compare the daily reports with the hours billed."]],
    products: {
      "industrial-switching": "Follow cars from interchange through each yard move.",
      "flagging": "Assign flaggers and collect job reports.",
      "rail-maintenance": "Review shop work, parts and labor by locomotive or car."
    },
    media: [{ file: "rail-transload-yard-view.png", caption: "Cars organized by track and spot in Rebulk's yard view." }],
  },
  {
    slug: "trucking-companies", name: "Trucking Companies",
    image: "bulk-carrier-tanker.jpg",
    description: "Dispatchers can assign loads to drivers and collect the tickets the office needs for billing.",
    headline: "Keep each truckload and its paperwork together.",
    intro: "Drivers and dispatchers can check the same order for pickup and delivery details. Keep the scale weight and proof of delivery with the order so billing can close it out.",
    workflowTitle: "How a load moves through Rebulk",
    steps: [
      ["Take the order", "The dispatcher checks what the customer ordered, where to pick it up and when the delivery is due."],
      ["Dispatch the truck", "The dispatcher assigns a truck and driver. The driver can check the pickup and delivery information on a phone."],
      ["Collect the ticket", "The scale ticket shows the weight hauled. The driver’s delivery receipt confirms that the material reached the customer."],
      ["Close out the bill", "Before invoicing, the office checks the delivered weight and the agreed rate for the load."],
    ],
    changes: [["One dispatch list", "Dispatchers can see which loads already have a driver and which pickups still need a truck."], ["Tickets tied to the order", "If a customer questions a weight, the office can open the order and check the scale ticket alongside the signed receipt."], ["Less follow-up at billing", "The office can see which delivered loads still need a ticket or a signed receipt before billing."]],
    products: {
      "tms": "Dispatch drivers and collect delivery documents for billing.",
      "transload": "Track car status and transfers if you also run a terminal."
    },
    proof: "usher-transport",
  },
];

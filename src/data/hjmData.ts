export type ServiceCategory = 'All' | 'Trucking' | 'Buses' | 'Investment';

export interface ServiceDivision {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  summary: string;
  capacity: string;
  coverage: string;
  standards: string;
  availability: string;
  imageSrc?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface FleetProgram {
  id: string;
  division: string;
  assetClass: string;
  stage: string;
  title: string;
  headlineMetric: string;
  metricContext: string;
  summary: string;
  imageSrc?: string;
  imageAlt?: string;
  specs: {
    vehicleType: string;
    payloadOrSeats: string;
    operatingModel: string;
    safetyCompliance: string;
  };
  operationsFocus: string;
  investorValue: string;
  commitmentNote: string;
}

export interface LaunchMilestone {
  phase: string;
  step: string;
  deliverable: string;
  priority: string;
  status: string;
}

export interface CoreMetric {
  value: string;
  label: string;
  detail: string;
}

export const BRAND_IDENTITY = {
  companyName: 'HJM Logistics & Investment',
  shortName: 'HJM',
  motto: 'Built to Move. Structured to Grow.',
  vision:
    'To connect regional commerce and communities through dependable freight haulage, safe passenger coach transport, and disciplined commercial fleet investment.',
  mission:
    'We operate well-maintained heavy trucks and passenger buses on high-demand corridors while building transparent, asset-backed growth opportunities for drivers, clients, and capital partners.',
  pillars: [
    {
      title: 'Safety & Maintenance First',
      detail: 'Strict pre-trip inspections, preventive engine servicing, and certified drivers on every route.',
    },
    {
      title: 'Reliable Corridor Dispatch',
      detail: 'Clear departure schedules, live GPS tracking, and proactive updates from loading bay to destination.',
    },
    {
      title: 'Asset-Backed Investment',
      detail: 'Every shilling or dollar deployed backs tangible income-producing trucks, buses, and depot operations.',
    },
  ],
};

export const HERO_METRICS: CoreMetric[] = [
  {
    value: '3 Pillars',
    label: 'Integrated Business Model',
    detail: 'Heavy freight trucking, passenger coach lines, and fleet investment',
  },
  {
    value: '30–40 Tons',
    label: 'Heavy Cargo Capacity',
    detail: 'Containerized, flatbed, and regional bulk freight haulage',
  },
  {
    value: '49–55 Seats',
    label: 'Passenger Coach Class',
    detail: 'Intercity commuter routes, corporate shuttles, and private charters',
  },
  {
    value: '24/7 GPS',
    label: 'Fleet & Fuel Telemetry',
    detail: 'Real-time route monitoring, idle tracking, and scheduled upkeep',
  },
];

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'freight-trucking',
    number: '01',
    title: 'Heavy-Duty Freight & Haulage',
    category: 'Trucking',
    summary:
      'Dependable point-to-point cargo movement using modern prime movers and trailers for agricultural goods, construction materials, retail stock, and port-to-warehouse containers.',
    capacity: '20 ft & 40 ft containers · Flatbed & box trailers',
    coverage: 'Urban distribution & intercity freight corridors',
    standards: 'Digital waybills · Sealed cargo security',
    availability: 'Contract & spot dispatch',
    imageSrc: '/src/assets/images/hjm_freight_truck_1797505638810.jpg',
    imageAlt: 'Modern heavy-duty semi-truck hauling freight along an open highway at sunrise',
    featured: true,
  },
  {
    id: 'passenger-buses',
    number: '02',
    title: 'Intercity & Charter Bus Transport',
    category: 'Buses',
    summary:
      'Clean, comfortable passenger coach services engineered for scheduled intercity travel, daily corporate staff shuttles, school trips, and private group charters.',
    capacity: '33-seat mid-coaches & 52-seat luxury coaches',
    coverage: 'Scheduled city-to-city & private hire routes',
    standards: 'Speed-governed · Verified passenger manifests',
    availability: 'Daily departures & charters',
    imageSrc: '/src/assets/images/hjm_passenger_bus_1797505637015.jpg',
    imageAlt: 'Modern intercity passenger coach bus parked at a clean glass transit terminal',
    featured: true,
  },
  {
    id: 'fleet-investment',
    number: '03',
    title: 'Commercial Fleet Investment',
    category: 'Investment',
    summary:
      'Structured partnerships allowing private investors and business partners to co-fund income-generating trucks or buses while HJM manages operations, maintenance, and dispatch.',
    capacity: 'Single-unit backing & multi-vehicle pools',
    coverage: 'Asset-backed transport operations',
    standards: 'Monthly revenue & expense ledger reporting',
    availability: 'Founding partner intake open',
  },
  {
    id: 'fleet-management',
    number: '04',
    title: 'Dispatch & Preventive Maintenance',
    category: 'Investment',
    summary:
      'Centralized route planning, driver vetting, fuel card controls, and scheduled mechanical servicing designed to minimize vehicle downtime and protect asset resale value.',
    capacity: 'Full-lifecycle vehicle stewardship',
    coverage: 'Depot inspection & roadside recovery network',
    standards: '5,000 km / 10,000 km preventive intervals',
    availability: 'Core internal standard',
  },
];

export const FLEET_PROGRAMS: FleetProgram[] = [
  {
    id: 'managed-fleet-pool',
    division: 'Fleet Investment',
    assetClass: 'Trucks & Coaches',
    stage: 'Founding Program',
    title: 'Asset-Backed Fleet Partnership Model',
    headlineMetric: '100% Tangible Fleet Assets',
    metricContext: 'Capital tied directly to registered, insured commercial vehicles',
    summary:
      'Designed for partners who want exposure to the transport sector without running daily dispatch. HJM handles licensing, driver management, route contracts, and scheduled upkeep.',
    imageSrc: '/src/assets/images/hjm_investment_depot_1797505638743.jpg',
    imageAlt: 'Fleet operations partners inspecting dispatch schedules beside commercial trucks',
    specs: {
      vehicleType: 'Heavy Prime Movers & 52-Seat Coaches',
      payloadOrSeats: '40T GVW Freight / 52 Passengers',
      operatingModel: 'Managed Operations & Revenue Share',
      safetyCompliance: 'Comprehensive Commercial Insurance & GPS',
    },
    operationsFocus:
      'Many transport startups lose vehicle value early due to unscheduled breakdowns, untracked fuel use, and irregular driver oversight. Every HJM vehicle enters service with pre-assigned corridor contracts and strict telemetry.',
    investorValue:
      'Partners receive transparent monthly statements covering trip revenue, fuel consumption, driver allowances, and maintenance reserve allocations so every vehicle remains profitable and roadworthy.',
    commitmentNote: 'Structured for transparent founding partnerships and scalable fleet growth.',
  },
  {
    id: 'freight-corridor-unit',
    division: 'Cargo Logistics',
    assetClass: 'Heavy Semi-Truck',
    stage: 'Core Freight Line',
    title: 'Dedicated Corridor Haulage Contracts',
    headlineMetric: 'Zero Idle Backhaul Focus',
    metricContext: 'Paired outbound & return loads to maximize monthly truck utilization',
    summary:
      'Dedicated freight capacity for wholesalers, manufacturers, and distributors requiring predictable weekly departures and clear proof of delivery.',
    specs: {
      vehicleType: '6x4 Prime Mover + 40 ft High-Cube / Flatbed',
      payloadOrSeats: 'Up to 32 Tons Net Payload',
      operatingModel: 'Contracted B2B Freight Corridors',
      safetyCompliance: 'Cargo Transit Cover & Load Lashing',
    },
    operationsFocus:
      'Empty return trips drain trucking profitability. HJM coordinates paired outbound commercial goods with return agricultural or industrial cargo along primary trade highways.',
    investorValue:
      'Higher loaded kilometer ratios stabilize monthly cash flow and shorten vehicle payback timelines while giving shippers dependable contract rates.',
    commitmentNote: 'Ready for manufacturer, distributor, and port clearance partnerships.',
  },
  {
    id: 'coach-mobility-line',
    division: 'Passenger Transport',
    assetClass: 'Intercity Coach',
    stage: 'Core Mobility Line',
    title: 'Scheduled Intercity & Staff Shuttle Service',
    headlineMetric: 'Daily Fixed-Schedule Reliability',
    metricContext: 'Built around punctual departures, clean cabins, and disciplined driving',
    summary:
      'Reliable passenger mobility connecting major commercial towns alongside dedicated corporate and institutional bus charters.',
    specs: {
      vehicleType: 'Climate-Controlled Intercity Coach',
      payloadOrSeats: '49–55 Reclining Seats + Luggage Bay',
      operatingModel: 'Ticketing Routes & Corporate Retainers',
      safetyCompliance: 'PSV Licensing · Dual-Driver Long Routes',
    },
    operationsFocus:
      'Passengers choose bus operators they trust for cleanliness, punctual departure times, and courteous crew. HJM standardizes cabin inspections before every trip.',
    investorValue:
      'Combining morning/evening commuter or corporate shuttle retainers with intercity ticketing creates steady daily cash receipts.',
    commitmentNote: 'Available for corporate staff transport and regional route expansion.',
  },
];

export const LAUNCH_ROADMAP: LaunchMilestone[] = [
  {
    phase: 'Stage 01',
    step: 'Company Registration & Governance',
    deliverable: 'Register HJM Logistics & Investment, tax PIN, and shareholder charter',
    priority: 'Foundation',
    status: 'Ready to Execute',
  },
  {
    phase: 'Stage 02',
    step: 'Brand Identity & Corporate Banking',
    deliverable: 'Finalize HJM logo, company profile deck, and dedicated business bank account',
    priority: 'Foundation',
    status: 'In Progress',
  },
  {
    phase: 'Stage 03',
    step: 'Transport Licensing & Insurance',
    deliverable: 'Obtain commercial haulage permits, PSV bus licenses, and transit coverage',
    priority: 'Compliance',
    status: 'Next Milestone',
  },
  {
    phase: 'Stage 04',
    step: 'Initial Fleet Acquisition & Launch',
    deliverable: 'Acquire first anchor truck or coach, fit GPS telemetry, and sign anchor client',
    priority: 'Operations',
    status: 'Target Launch',
  },
];

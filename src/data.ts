import { Service, ImpactMetric, Testimonial, CaseStudy } from "./types";

export const SERVICES: Service[] = [
  {
    id: "waste-collection",
    name: "Scheduled Waste Collection",
    description: "Reliable and efficient waste pick-up programs tailored for residential neighborhoods and multi-unit residential complexes across Kitchener and the Waterloo Region.",
    category: "Residential",
    benefits: [
      "Flexible pickup schedules based on neighborhood needs",
      "Low impact on community traffic and air quality",
      "Compliant with regional sorting guidelines",
      "Prompt, courteous collection specialists"
    ],
    process: [
      "Select a collection frequency (weekly, bi-weekly, or on-demand)",
      "Receive our heavy-duty, odor-controlled containment bins",
      "Place your bins curbside on your assigned schedule",
      "Our team collects and leaves your space immaculate"
    ],
    icon: "Truck",
    impact: "Diverts unauthorized roadside dumping by 98%"
  },
  {
    id: "waste-disposal",
    name: "Safe waste disposal & Sorting",
    description: "Safe, legal, and environmentally certified waste disposal services. We ensure all non-recyclable materials are disposed of in accordance with strict Ontario environmental regulations.",
    category: "Commercial",
    benefits: [
      "Fully licensed waste transport and disposal",
      "Eco-safe landfill management collaborations",
      "Zero-spill or hazard policy on all transports",
      "Hazardous sub-material filtering and handling"
    ],
    process: [
      "Materials are brought to our consolidation depot",
      "Specialists sift through to pull out overlooked recyclables",
      "Hazardous waste is routed to specialty treatment facilities",
      "Residual materials are compact-disposed with minimal footprint"
    ],
    icon: "ShieldAlert",
    impact: "Ensures 100% compliance with Ontario EPA"
  },
  {
    id: "recycling-programs",
    name: "Comprehensive Recycling Programs",
    description: "We organize, facilitate, and execute advanced recycling systems for blue box, grey box, and organic green box waste, maximizing material circularity in the local economy.",
    category: "Residential",
    benefits: [
      "Maximized recovery of paper, plastics, glass, and cardboards",
      "Local sorting expertise and organic composting channels",
      "Reduces regional reliance on raw landfills by up to 60%",
      "Education programs provided for local housing associations"
    ],
    process: [
      "We install structured multi-compartment recycling units",
      "Provide clean and simple item infographics for residents",
      "Collect and transport to Kitchener's state-of-the-art sorting facility",
      "Process into post-consumer raw material bales"
    ],
    icon: "Recycle",
    impact: "Over 8,500 Tons of recyclable material salvaged annually"
  },
  {
    id: "environmental-cleanup",
    name: "Major Environmental Cleanup Projects",
    description: "Direct intervention in critically polluted natural zones, including creeks, urban ravines, forests, and public spaces in South-Western Ontario.",
    category: "Municipal",
    benefits: [
      "Restores local biodiversity and protects animal habitats",
      "Prevents aquatic toxin buildup in the Grand River watershed",
      "Safe removal of heavy debris, metals, and illegal dumps",
      "Engaging community stakeholders in long-term stewardship"
    ],
    process: [
      "Conduct a comprehensive wildlife and soil safety audit",
      "Coordinate specialized vacuum machinery and trained technicians",
      "Perform grid-by-grid physical waste extraction",
      "Seed and replant native flora to kickstart natural recovery"
    ],
    icon: "Leaf",
    impact: "Cleaned over 250 kilometers of wild trails and riverbeds"
  },
  {
    id: "commercial-waste",
    name: "Commercial Waste Management",
    description: "End-to-end custom waste logistics designed for offices, supermarkets, commercial plazas, and distribution centers in Kitchener-Waterloo.",
    category: "Commercial",
    benefits: [
      "Cost-effective contracts tailored to your exact business volume",
      "Compactor sales, rentals, and preventative maintenance",
      "Dedicated account managers for quick scheduling adjustments",
      "Verifiable ESG metrics for your company's sustainability reporting"
    ],
    process: [
      "Detailed visual waste audit of your current business facility",
      "Placement of high-capacity container solutions and balers",
      "Precision scheduling for commercial-hour quiet pick-ups",
      "Monthly diversion reports detailing weight and recycled fractions"
    ],
    icon: "Briefcase",
    impact: "Averages 45% operational budget savings on waste fees"
  },
  {
    id: "construction-debris",
    name: "Construction Debris Removal",
    description: "Rapid-response roll-off containers and clearing services for construction sites, modern home renovations, and municipal demotions.",
    category: "Commercial",
    benefits: [
      "Heavy-duty 10 to 40 yard bin rentals delivered on and off schedule",
      "Specialized separation of concrete, clean wood, drywall, and steel",
      "Reduces job site hazards and ensures safety compliance",
      "LEED credit assistance for sustainable buildings"
    ],
    process: [
      "Same-day container delivery to your job site location",
      "Heavy material loading by our trained field operators",
      "Direct haulage to specialized regional material crushers",
      "Full digital manifest provided for environmental audits"
    ],
    icon: "HardHat",
    impact: "Concrete and metal recycling rate of 92% achieved"
  },
  {
    id: "community-cleanup",
    name: "Community Cleanup Initiatives",
    description: "Funding and executing seasonal volunteer cleanups, matching local donations, and equipping community cohorts to clean their neighborhoods.",
    category: "Non-Profit",
    benefits: [
      "Free cleanup kits (biodegradable bags, pickers, and gloves)",
      "Logistical handling of volunteer-collected waste streams",
      "Fosters a high-level pride of place among Kitchener citizens",
      "Sponsored lunch and educational activities for corporate partners"
    ],
    process: [
      "Local groups apply for a sponsored community cleanup day",
      "We map high-need collection grids in target residential areas",
      "Deploy our community coordinator with materials and supplies",
      "Safely sort and load all public waste gathered"
    ],
    icon: "Users",
    impact: "Mobilized 4,800+ local volunteers in Waterloo Region"
  },
  {
    id: "sustainability-consulting",
    name: "Corporate Sustainability Consulting",
    description: "Professional environmental consulting for corporations, educational campuses, and industries looking to achieve zero-waste certifications.",
    category: "Consulting",
    benefits: [
      "Clear pathway to Zero-Waste-To-Landfill certifications",
      "In-depth regulatory guidance for Ontario's Green Energy Act",
      "Custom supply-chain audits to identify waste source-reduction",
      "Engaging team workshops to drive green habits from the inside"
    ],
    process: [
      "Carry out physical trash audits (characterize waste components)",
      "Deliver a comprehensive Zero-Waste Roadmap with ROI metrics",
      "Implement simple sorting setups, composting, and partner outlets",
      "Bi-annual compliance reviews and certifications"
    ],
    icon: "FileSpreadsheet",
    impact: "Helped 35 local businesses eliminate single-use plastics"
  }
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: "diverted",
    label: "Landfill Waste Diverted",
    value: "42,850",
    unit: "Tons",
    description: "Total volume of household, commercial, and electronic waste sorted and diverted from landfill locations through recycling and composting.",
    icon: "Sparkles"
  },
  {
    id: "carbon",
    label: "Carbon Footprint Restored",
    value: "18,480",
    unit: "MT CO2e",
    description: "Reduction in carbon dioxide equivalents from processing recyclable fibers and preventing organic matter from decaying off gasses in open landfills.",
    icon: "CloudRain"
  },
  {
    id: "cleaned",
    label: "Natural Ground Cleaned",
    value: "710",
    unit: "Acres",
    description: "Public green terrains, forest boundaries, and Grand River tributaries physically cleared of plastics, scrap metal, and toxic waste piles.",
    icon: "TreePine"
  },
  {
    id: "collaborated",
    label: "Community Volunteers Mobilized",
    value: "4,820",
    unit: "People",
    description: "Locals, schools, non-profits, and corporate cohorts trained and equipped to lead local cleanups in South-Western Ontario.",
    icon: "Smile"
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "grand-river",
    title: "Grand River Tributary Restoration",
    category: "Freshwater Conservation",
    description: "An intensive four-month operation to locate and remove industrial runoff debris and historic dumps along a critical creek feeding the Grand River.",
    beforeDescription: "Over 12 tons of tires, deteriorated chemical drums, and rusted agricultural metals blocked natural flow, resulting in severely impaired water quality and dangerous erosion.",
    afterDescription: "Complete physical clearing, soil remediation, and shoreline reinforcement with local flora (willows and dogwoods). Today, aquatic life has returned, and water turbidity is normal.",
    beforeUrl: "https://picsum.photos/seed/riverbefore/800/600",
    afterUrl: "https://picsum.photos/seed/riverafter/800/600",
    stats: [
      { label: "Debris Extracted", value: "14.2 Tons" },
      { label: "Water Turbidity Reduction", value: "85%" },
      { label: "Shoreline Restored", value: "2.4 km" }
    ],
    location: "Kitchener, ON",
    duration: "4 Months"
  },
  {
    id: "downtown-recycle",
    title: "Tech-District Zero-Waste Program",
    category: "Commercial ESG Transformation",
    description: "Deploying custom recycling setups and localized organic processing structures across three major multi-tenant office tech buildings in Kitchener.",
    beforeDescription: "Office complexes discarded paper, aluminum, food waste, and e-waste indiscriminately into a single stream. The average trash diversion rate was a low 14%.",
    afterDescription: "Implemented modern dual-stream blue boxes, compost containers, and dedicated battery/e-waste vaults on every floor. Provided onboarding workshops for 1,200 tech sector employees.",
    beforeUrl: "https://picsum.photos/seed/officebefore/800/600",
    afterUrl: "https://picsum.photos/seed/officeafter/800/600",
    stats: [
      { label: "Diversion Rate Increase", value: "72% (from 14%)" },
      { label: "Paper Baled Monthly", value: "4.8 Tons" },
      { label: "E-Waste Prevented", value: "1.2 Tons" }
    ],
    location: "Kitchener Downtown Office Hub",
    duration: "6 Months"
  },
  {
    id: "renovation-reclaim",
    title: "Eco-Friendly Construction Debris Reclamation",
    category: "Construction Material Circularity",
    description: "Partnering with regional custom builders to segregate and recycle masonry and wood fibers on commercial expansion projects.",
    beforeDescription: "Construction scrap went primarily to commercial general dumps. Valuable drywall, concrete blocks, and clean timber were buried alongside mixed waste.",
    afterDescription: "Introduced on-site heavy-duty sorting boxes. Concrete was crushed into aggregate, wood was mulched for biomass heaters, and steel studs were routed to local smelters.",
    beforeUrl: "https://picsum.photos/seed/buildbefore/800/600",
    afterUrl: "https://picsum.photos/seed/buildafter/800/600",
    stats: [
      { label: "Materials Salvaged", value: "128.5 Tons" },
      { label: "Landfill Cost Avoidance", value: "34%" },
      { label: "Certified LEED Credits", value: "6 Points" }
    ],
    location: "Waterloo Region, ON",
    duration: "Ongoing"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Sarah Jenkins",
    role: "President, Waterloo Region Housing Assoc.",
    organization: "Waterloo Community Trust",
    message: "We've worked with Global Waste Cleanup Fund for our housing complexes since last year. Their bin pickup punctuality and assistance in teaching residents how to properly sort organic waste has transformed our community spaces from dusty and cluttered to shining and green. Our garbage bill dropped significantly!",
    rating: 5
  },
  {
    id: "test-2",
    name: "Marcus Gregus",
    role: "Facilities Director",
    organization: "Kitchener Tech Hub Inc.",
    message: "Global Waste Cleanup Fund's sustainability audit opened our eyes to the volume of single-use kitchen packaging we dumped. Their team designed a comprehensive sorting setup that integrates smoothly with our office operations and provided our employees with engaging training. Truly trustworthy partners.",
    rating: 5
  },
  {
    id: "test-3",
    name: "Eleanor Vance",
    role: "Local Environmental Activist",
    organization: "Friends of Grand River",
    message: "When wild dumpsites crop up along our hiking trails, local authorities often take weeks to respond. One call to the Global Waste Cleanup Fund, and they coordinated the logistics, sorted the toxic materials responsibly, and left the forest looking clean. We are incredibly fortunate to have them operating in Kitchener.",
    rating: 5
  }
];

export const HERO_IMAGE_PATH = "/src/assets/images/hero_cleanup_1780963555716.png";

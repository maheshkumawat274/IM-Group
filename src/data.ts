export interface CompanyProfile {
  id: string;
  name: string;
  tagline: string;
  overview: string;
  services: string[];
  country: string;
  city: string;
  gallery: string;
  contactEmail: string;
  contactPhone: string;
  websiteUrl?: string;
  isComingSoon?: boolean;
}

export interface IndustryExpertise {
  id: string;
  title: string;
  icon: string;
  description: string;
  longDescription: string;
  caseStudyTitle: string;
  caseStudySummary: string;
}

export interface OfficeLocation {
  country: string;
  city: string;
  address: string;
  email: string;
  phone: string;
  coordinates: { x: number; y: number }; // Percentage coordinate on a 2D map representation
}

export interface CareerJob {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  requirements: string[];
}

export interface InsightArticle {
  id: string;
  title: string;
  category: "Corporate News" | "Industry Insights" | "Logistics" | "Food Industry" | "Travel Industry" | "Press Releases" | "Leadership Perspectives" | "Corporate Services";
  date: string;
  author: string;
  summary: string;
  content: string;
  image: string;
}

export const HERO_SLIDES = [
  {
    id: "dubai",
    title: "Global Headquarters",
    subtitle: "IM INTEGRATED MULTIWORKS",
    description: "Driving cross-border trade, premium logistics, and corporate excellence from the heart of global commerce.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop",
    location: "Dubai, UAE"
  },
  {
    id: "logistics",
    title: "Global Logistics Network",
    subtitle: "INTEGRATED LOGISTICS",
    description: "Multi-modal supply chain engineering, temperature-controlled transport, and warehousing networks bridging continents.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1600&auto=format&fit=crop",
    location: "International Trade Lanes"
  },
  {
    id: "corporate",
    title: "Strategic Consulting",
    subtitle: "CSC CORPORATE SERVICES",
    description: "Empowering Fortune 500 enterprises with structured corporate governance, multi-jurisdiction compliance, and legal frameworks.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop",
    location: "London & New Delhi"
  },
  {
    id: "foods",
    title: "Agricultural & Food Processing",
    subtitle: "IM FOODS INDIA",
    description: "Sourcing, processing, and exporting premium grade pulses, grains, and spices to over 30 countries globally.",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1600&auto=format&fit=crop",
    location: "Madhya Pradesh, India"
  },
  {
    id: "tourism",
    title: "Premium Travel Management",
    subtitle: "IM DESTINATIONS",
    description: "Luxury corporate travel advisory, bespoke hospitality arrangements, and international tourism operations.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop",
    location: "London, UK & Dubai"
  },
  {
    id: "trade",
    title: "Multinational Trading",
    subtitle: "GLOBAL COMMODITIES",
    description: "Facilitating high-volume international trade in minerals, agricultural commodities, and consumer products.",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1600&auto=format&fit=crop",
    location: "Rotterdam, London, Singapore"
  }
];

export const HERO_RIGHT_CARDS = [
  { id: "destinations", name: "IM Destinations", industry: "Travel & Tourism", location: "UK & UAE" },
  { id: "logistics", name: "IM Logistics", industry: "Supply Chain & Cold Chain", location: "Global Network" },
  { id: "foods", name: "IM Foods India", industry: "Agricultural Food Processing", location: "India" },
  { id: "inspection", name: "IM Inspection Services", industry: "Quality & Compliance", location: "UK & India" },
  { id: "csc", name: "IM CSC Corporate Services", industry: "Legal & Consulting", location: "India & UK" },
  { id: "uk", name: "IM Foods UK", industry: "Agricultural Imports & Trade", location: "United Kingdom" },
  { id: "indonesia", name: "IM Foods Indonesia", industry: "Agricultural Sourcing & Exports", location: "Southeast Asia" },
  { id: "madagascar", name: "IM Foods Madagascar", industry: "Agricultural Sourcing & Exports", location: "East Africa" },
  { id: "dubai", name: "IM General Trading (Dubai)", industry: "General Trading & Agri Imports", location: "Dubai, UAE" },
  { id: "mokshamrit", name: "Mokshamrit", industry: "Fresh Fruits, Veggies & Agro Trading", location: "Maharashtra, India" }
];

export const GROUP_STATS = [
  { value: "10+", label: "Business Units", description: "Market-leading enterprises across diverse sectors" },
  { value: "5+", label: "Countries Served", description: "Direct operations in India, UAE, UK, Indonesia, and Madagascar" },
  { value: "100+", label: "Team Members", description: "Expert professionals and industry vertical specialists" },
  { value: "6+", label: "Core Industries", description: "Logistics, food processing, corporate advisory, inspection, trading" },
  { value: "1000+", label: "Corporate Clients", description: "Including top-tier multinationals and government entities" }
];

export const COMPANIES: CompanyProfile[] = [
  {
    id: "destinations",
    name: "IM Destinations",
    tagline: "Bespoke Corporate Travel & Destination Management",
    overview: "IM Destinations represents the premium travel, tourism, and destination management arm of IM Integrated MultiWorks. Operating in key economic hubs including London, Dubai, and New Delhi, we provide top-tier travel management programs, luxury destination tours, and high-profile corporate hospitality coordination.",
    services: [
      "Corporate Travel Program Management",
      "VIP Destination & Hospitality Hosting",
      "International Multi-City Flight & Luxury Logistics",
      "Inbound & Outbound Tourism Packages",
      "Visa, Concierge, and Private Charter Arrangements"
    ],
    country: "United Kingdom & UAE",
    city: "London / Dubai",
    gallery: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800&auto=format&fit=crop",
    contactEmail: "travel.destinations@im-group.com",
    contactPhone: "+44 (0) 207 193 8821",
    websiteUrl: "https://imdestinations.com/",
    isComingSoon: false
  },
  {
    id: "logistics",
    name: "IM Logistics",
    tagline: "Precision Cold-Chain and Multi-Modal Logistics Networks",
    overview: "IM Logistics is an industry-leading end-to-end supply chain provider specializing in high-value temperature-sensitive freight, pharmaceutical cold chains, and transcontinental dry shipping cargo. Our tech-enabled global tracking, strategic port alliances, and private warehousing hubs guarantee operational reliability and standard compliance.",
    services: [
      "Cold-Chain & Reefer Warehousing (-20°C to +8°C)",
      "Multi-Modal Sea & Air Cargo Logistics",
      "Cross-Border Customs Brokerage and Compliance",
      "Last-Mile Express Distribution for Perishables",
      "Strategic Asset Warehousing & Port Logistics"
    ],
    country: "Global Network",
    city: "Dubai Head Office",
    gallery: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=800&auto=format&fit=crop",
    contactEmail: "logistics.global@im-group.com",
    contactPhone: "+971 (4) 388 9091",
    websiteUrl: "https://logistics.im-multiworks.com",
    isComingSoon: false
  },
  {
    id: "foods",
    name: "IM Foods India",
    tagline: "Sourcing & Export of Premium Agricultural Commodities",
    overview: "IM Foods India represents our massive agricultural division operating out of major crop-producing regions of India. With state-of-the-art processing, sorted cleaning, and climate-controlled storage, we export high-quality pulses, premium grains, spices, and oilseeds to the Middle East, Europe, and Asia, conforming to strict ISO-22000 standards.",
    services: [
      "Contract Farming and Sustainable Crop Sourcing",
      "State-of-the-Art Optical Sorting and Processing",
      "International Food Safety & Phytosanitary Certification",
      "Bulk Containerized Export & Private Labeling",
      "Global Food-Service Supply Chain Distribution"
    ],
    country: "India",
    city: "Indore / Mumbai",
    gallery: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=800&auto=format&fit=crop",
    contactEmail: "foods.india@im-group.com",
    contactPhone: "+91 22 4973 8820",
    websiteUrl: "https://imfoodsindia.com/",
    isComingSoon: false
  },
  {
    id: "inspection",
    name: "IM Inspection Services",
    tagline: "Global Quality Assurance, Auditing & Technical Inspection",
    overview: "IM Inspection Services is an ISO 17020 accredited global quality provider. We execute cargo loading supervision, visual pre-shipment inspections, material testing, and environmental audits for metals, industrial goods, and food commodities across critical ports globally.",
    services: [
      "Pre-Shipment Inspections (PSI) & Container Loading Supervision",
      "Agricultural Quarantine & Quality Grading",
      "Industrial Non-Destructive Testing (NDT)",
      "Factory Capacity & Social Compliance Auditing",
      "Customs Conformity Certificate Issuance"
    ],
    country: "United Kingdom & India",
    city: "London / Chennai",
    gallery: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop",
    contactEmail: "inspections@im-group.com",
    contactPhone: "+44 (0) 121 443 1190",
    websiteUrl: "https://iminspectionservices.com/",
    isComingSoon: false
  },
  {
    id: "csc",
    name: "IM CSC Corporate Services",
    tagline: "Corporate Governance, Structuring & Strategic Compliance",
    overview: "IM CSC Corporate Services provides top-tier corporate legal advisory, financial accounting structures, and international expansion advisory. We guide multinational firms to establish tax-efficient hubs, register subsidiaries, and manage cross-border intellectual property compliance.",
    services: [
      "International Entity Setup & Corporate Advisory",
      "Multi-Jurisdictional Tax Planning & Structuring",
      "Foreign Direct Investment (FDI) Regulatory Advisory",
      "Board-Level Corporate Governance & Secretarial Support",
      "Cross-Border Mergers, Acquisitions & Asset Advisory"
    ],
    country: "India & United Kingdom",
    city: "New Delhi / London",
    gallery: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop",
    contactEmail: "csc.advisory@im-group.com",
    contactPhone: "+91 11 4108 5592",
    websiteUrl: "https://imcscorporateservices.com/",
    isComingSoon: false
  },
  {
    id: "madagascar",
    name: "IM Foods Madagascar",
    tagline: "Agricultural Exports, Vanilla curing & Premium East African Spice Sourcing Desk",
    overview: "IM Foods Madagascar is a premium sourcing, export, and import division of IM Foods, positioned in the heart of East Africa's spice corridor. Nestled in a rich biodiverse corridor, we coordinate the direct, ethical trade and export of globally coveted organic Madagascar vanilla, cloves, black pepper, and other premium agricultural commodities. We have established our own curing facilities and local collection hubs in Sambava and Antalaha, as well as port-side temperature-controlled warehouses in Toamasina Port. This direct-sourcing model ensures full traceability from farmer cooperatives to our global shipping lanes, guaranteeing strict international phytosanitary, BRCGS, and export-import compliance metrics. We help local farming families earn a sustainable livelihood through direct fair-trade payments, bypassing traditional middlemen.",
    services: [
      "Direct Organic Vanilla & Clove Sourcing, Curing, and Processing",
      "State-of-the-art Curing & Packaging Stations in Sambava & Antalaha",
      "Agricultural Import & Export Trade Management & Customs Liaison",
      "Port-Side Temperature-Controlled Warehousing in Toamasina",
      "Local Cooperatives Sourcing Partnerships & Community Fair Trade",
      "Multi-modal Shipments & Ocean Freight Freight-forwarding Networks",
      "Rigorous Phytosanitary Quality Control & Certificate of Origin Issuance"
    ],
    country: "Madagascar",
    city: "Antananarivo / Toamasina",
    gallery: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop",
    contactEmail: "foods.madagascar@im-group.com",
    contactPhone: "+261 20 224 8831",
    isComingSoon: false
  },
  {
    id: "indonesia",
    name: "IM Foods Indonesia",
    tagline: "Agricultural Sourcing, Sago Mills, Palm Derivatives & Regional Spice Exports",
    overview: "IM Foods Indonesia operates as the Southeast Asian agri-commodity division under the unified IM Foods brand, based out of the central business district of Jakarta. We specialize in the high-volume sourcing, domestic trade, milling, and international export of sustainable agricultural products, including premium sago starch, cassia (cinnamon), cloves, and bio-energy agro-products to global markets. We own and operate dedicated partner mills in Sumatra and Sulawesi, maintaining rigid clean-room operations and processing standards. By integrating regional supply lanes directly with Jakarta's shipping infrastructure, IM Foods Indonesia ensures consistent quality grade supervision, bulk transport efficiency, and strict compliance with global food safety standards. We serve multi-national food manufacturing giants, wholesale distributors, and global retail chains.",
    services: [
      "Agri-Commodity Sourcing, Milling & High-Volume Containerized Exports",
      "Sago Starch, Cassia, Cloves and Regional Spice Trade Operations",
      "Southeast Asian Port Quality Compliance, Testing, and Inspection Desk",
      "Agricultural Import-Export Logistics & Secure Customs-Cleared Corridors",
      "Sustainable Supply Chain Tracking & RSPO Palm Derivative Management",
      "Clean-Room Packaging and Moisture-Controlled Warehouse Facilities",
      "Structured Trade Partnerships with Local Smallholders & Cooperative Unions"
    ],
    country: "Indonesia",
    city: "Jakarta",
    gallery: "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=800&auto=format&fit=crop",
    contactEmail: "foods.indonesia@im-group.com",
    contactPhone: "+62 21 5082 1290",
    isComingSoon: false
  },
  {
    id: "uk",
    name: "IM Foods UK",
    tagline: "European Agricultural Imports, B2B Distribution, Compliance & Trade Desk",
    overview: "IM Foods UK coordinates the distribution, import, customs clearance, and trade advisory for IM Foods' premium agricultural portfolio across the United Kingdom and continental Europe. Operating from Canary Wharf, London, our desk handles major import clearance compliance, supply agreements with European retail chains, and bulk commodity trading. We serve as the European gateway for agricultural exports originating from our processing plants in India (IM Foods India), Indonesia, and Madagascar. Our UK team coordinates phytosanitary clearances, organic trade certifications (including Soil Association metrics), and manages long-term procurement contracts with multinational food manufacturers, major supermarket groups, and global catering brands. We also provide trade finance restructuring and supply chain optimization advisory for our European partners.",
    services: [
      "Agricultural Imports & European Distribution Contract Management",
      "UK & European Customs Clearance, Tariff Codes & Phytosanitary Compliance",
      "Transnational Commodity Trade Advisory, Hedging & Trade Finance Desk",
      "Supply Chain Integration for Global Food Brands & Supermarket Chains",
      "Organic Food Compliance Auditing & Soil Association Standard Alignments",
      "B2B Warehousing Logistics & Just-In-Time (JIT) European Port Deliveries",
      "Multi-Jurisdictional Trade Dispute Mediation & Quality Assurance Liaison"
    ],
    country: "United Kingdom",
    city: "London",
    gallery: "https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?q=80&w=800&auto=format&fit=crop",
    contactEmail: "foods.uk@im-group.com",
    contactPhone: "+44 (0) 207 193 8820",
    isComingSoon: false
  },
  {
    id: "dubai",
    name: "IM General Trading (Dubai)",
    tagline: "Multi-Sector Imports, Exports, Grains & Global Agricultural Commodity Trade",
    overview: "IM General Trading LLC, based in the prestigious Platinum Tower JLT, Dubai, UAE, acts as our premier trading division and global distribution node. It manages high-volume global imports and exports of agricultural commodities, pulses, grains, oilseeds, sugar, and consumer products, bridging the Middle East with trade corridors in India, the UK, Indonesia, and East Africa. Dubai's strategic geographical location, combined with IM General Trading's deep trade finance capabilities and maritime logistics expertise, makes this division the commercial engine of the group. We coordinate containerized and break-bulk charter vessels, manage hedging on global commodities exchanges, and maintain strong distribution contracts across the GCC countries, Levant, and North African markets. We ensure seamless supply-chain handoffs with state-of-the-art port-side logistics and warehousing.",
    services: [
      "High-Volume Agricultural Product Imports & Exports (Pulses, Grains, Sugar)",
      "Global Commodity Arbitrage, Futures Hedging & Risk Protection",
      "Middle Eastern B2B Distribution & Port-Side Logistics Management",
      "Cross-Border Joint Ventures, Tender Bidding & Corporate Trading Desks",
      "Vessel Chartering, Break-Bulk Logistics & Maritime Cargo Insurance",
      "GCC Customs Clearance, SABER / SFDA Compliance Coordination",
      "Letter of Credit (LC) Financing & Multi-Currency Structured Trade Advisory"
    ],
    country: "United Arab Emirates",
    city: "Dubai (Global HQ)",
    gallery: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop",
    contactEmail: "trading.dubai@im-group.com",
    contactPhone: "+971 (4) 388 9091",
    isComingSoon: false
  },
  {
    id: "mokshamrit",
    name: "Mokshamrit",
    tagline: "Logistics, Fresh Fruits, Vegetables & Agro Trading",
    overview: "Mokshamrit is the newest addition to the IM Group portfolio, launched in 2025/2026 as a highly optimized logistics and agricultural trading organization in Maharashtra, India. It specializes in the sourcing, handling, cold-chain transport, and trading of fresh high-quality fruits, organic vegetables, and premium agricultural products. Operating from major agricultural hubs in Maharashtra, Mokshamrit establishes direct trade pathways from farming cooperatives to national and international markets, ensuring farm-fresh supply under our trusted quality seal.",
    services: [
      "Fresh Fruits & Vegetables Supply Chain Distribution",
      "Temperature-Controlled Cold-Chain Logistics",
      "Direct-from-Farm Sourcing, Sorting & Grading",
      "Agricultural Product Trade & Advisory Services",
      "Local Farmer Cooperative Partnerships & Fair-Trade Compliance"
    ],
    country: "India",
    city: "Maharashtra (Mumbai / Pune)",
    gallery: "https://images.unsplash.com/photo-1610348725531-843dff14a9da?q=80&w=800&auto=format&fit=crop",
    contactEmail: "mokshamrit@im-group.com",
    contactPhone: "+91 22 4973 8822",
    websiteUrl: "https://mokshamrit.com/",
    isComingSoon: false
  }
];

export const INDUSTRIES: IndustryExpertise[] = [
  {
    id: "logistics",
    title: "Logistics & Supply Chain",
    icon: "Truck",
    description: "Multi-modal transport networks, modern cold-chain hubs, and strategic shipping corridors bridging nations.",
    longDescription: "Our logistics division operates at the intersection of technology and geographic coverage. We command an advanced network of refrigerated cargo operations, dry shipping, automated warehousing, and custom clearing brokers. From fragile pharmaceuticals to bulk food shipping, we guarantee transit safety, compliance, and thermal protection throughout the route.",
    caseStudyTitle: "Intercontinental Cold Chain Optimization",
    caseStudySummary: "Reduced temperature spoilage of organic agricultural export cargo from India to Europe by 14.2% using IoT-powered real-time temperature telemetry."
  },
  {
    id: "tourism",
    title: "Travel & Tourism",
    icon: "Globe",
    description: "Corporate travel programs, luxury destination tours, and diplomatic hospitality management.",
    longDescription: "IM Destinations crafts travel and leisure management solutions for discerning corporate and private clients. Managing operations across major centers like London and Dubai, we deploy dedicated travel concierges, secure private charters, and arrange premium stays that ensure maximum efficiency and executive comfort.",
    caseStudyTitle: "Fortune 500 Executive Travel Integration",
    caseStudySummary: "Consolidated a global enterprise's UK-UAE executive shuttle travel program, cutting cost leakages by 18% and automating reservation compliance."
  },
  {
    id: "food",
    title: "Food Processing",
    icon: "Utensils",
    description: "Large-scale agricultural sourcing, automated sortation, and globally accredited bulk processing plants.",
    longDescription: "Through IM Foods India, we represent deep expertise in high-capacity agro-processing. We work directly with certified farmers, operate modern state-of-the-art sorting and hulling mills, and package products in sanitary, climate-protected environments to cater to leading international food retailers and industrial distributors.",
    caseStudyTitle: "State-of-the-Art Pulse Export Expansion",
    caseStudySummary: "Designed a clean contract farming framework in central India, increasing the quality yield to export standards and delivering 40,000 MT of processed pulses to Gulf countries."
  },
  {
    id: "corporate",
    title: "Corporate Services",
    icon: "Briefcase",
    description: "Advising global corporations on tax architectures, legal compliance, and multi-national setups.",
    longDescription: "IM CSC Corporate Services provides top-tier compliance, legal, and financial planning solutions. We operate in critical administrative jurisdictions to help emerging giants set up local hubs, manage intellectual property portfolios, audit financial accounts, and maintain standard regulatory records.",
    caseStudyTitle: "Cross-Border Market Entry Success",
    caseStudySummary: "Consulted a major Southeast Asian tech company through structural tax registration and compliance filing to establish their European headquarters in London in record time."
  },
  {
    id: "inspection",
    title: "Industrial Inspection",
    icon: "ShieldCheck",
    description: "ISO 17020 technical auditing, maritime loading inspection, and material analysis.",
    longDescription: "Deploying high-integrity inspectors across shipping ports and manufacturing clusters, our inspection division performs exhaustive pre-shipment inspections, material grade verification, and container seal verifications, safeguarding buyers and sellers alike from quality variances.",
    caseStudyTitle: "High-Volume Mineral Cargo Verification",
    caseStudySummary: "Managed loading verification and quality certification for a 120,000 MT mineral shipment in Toamasina port, Madagascar, eliminating supplier dispute risks."
  },
  {
    id: "trading",
    title: "International Trading",
    icon: "ArrowLeftRight",
    description: "High-volume ethical trade of bio-fuels, natural commodities, and industrial components.",
    longDescription: "Our global trade offices coordinate bulk purchase, financing, hedging, and maritime transport of industrial, agricultural, and mineral commodities. We adhere to fair trade metrics, ensuring ethical supply chains from Indonesian bio-materials to African minerals.",
    caseStudyTitle: "Sustainable Bio-Energy Sourcing Network",
    caseStudySummary: "Secured direct supply lanes for palm-based industrial bio-energy from Indonesian sustainable estates to European industrial processors, tracking carbon footprints end-to-end."
  }
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    country: "United Arab Emirates",
    city: "Dubai (Global HQ)",
    address: "IM Group HQ, Platinum Tower, Jumeirah Lakes Towers (JLT), Dubai, UAE",
    email: "dubai.hq@im-multiworks.com",
    phone: "+971 (4) 388 9091",
    coordinates: { x: 55, y: 44 }
  },
  {
    country: "India",
    city: "Mumbai & New Delhi",
    address: "IM Corporate Chambers, Bandra Kurla Complex (BKC), Mumbai, Maharashtra, India / Connaught Place, New Delhi",
    email: "india.corp@im-multiworks.com",
    phone: "+91 22 4973 8820",
    coordinates: { x: 67, y: 52 }
  },
  {
    country: "United Kingdom",
    city: "London",
    address: "IM Capital Advisory, One Canada Square, Canary Wharf, London, E14 5DY, UK",
    email: "london.corp@im-multiworks.com",
    phone: "+44 (0) 207 193 8820",
    coordinates: { x: 44, y: 25 }
  },
  {
    country: "Indonesia",
    city: "Jakarta",
    address: "IM Indonesia Hub, Treasury Tower, District 8, SCBD, Jakarta, Indonesia",
    email: "indonesia.corp@im-multiworks.com",
    phone: "+62 21 5082 1290",
    coordinates: { x: 79, y: 68 }
  },
  {
    country: "Madagascar",
    city: "Antananarivo",
    address: "IM Madagascar, Avenue de l'Indépendance, Analakely, Antananarivo, Madagascar",
    email: "madagascar.corp@im-multiworks.com",
    phone: "+261 20 224 8831",
    coordinates: { x: 60, y: 72 }
  }
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: "insight-1",
    title: "IM Integrated MultiWorks Outlines Strategic Plan for East African Trade Expansion",
    category: "Corporate News",
    date: "June 28, 2026",
    author: "Corporate Communications Team",
    summary: "IM Group announces strategic funding of $15M to expand local sourcing hubs, warehouse infrastructures, and cold storage chains in Madagascar and neighboring East African trade lanes.",
    content: "IM Integrated MultiWorks has officially approved a multi-million-dollar capital injection to upgrade the group's African trade footprint. Over the next 18 months, our Madagascar operations will complete construction on a 15,000 sq meter multi-commodity warehouse near Toamasina Port. The initiative will create over 150 local jobs and optimize maritime loading operations for high-grade vanilla, agricultural cloves, and minerals. Through this development, the group aims to offer faster supply chains connecting regional farmers to consumer markets in Europe and India.",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "insight-2",
    title: "The Future of Cold-Chain Logistics: Integrating IoT and AI-Driven Temperature Analytics",
    category: "Logistics",
    date: "May 12, 2026",
    author: "Director of Supply Chain Technology",
    summary: "How our logistics division successfully integrated next-generation temperature sensors and machine-learning models to cut supply chain food loss to under 0.5%.",
    content: "Maintaining absolute temperature consistency in transcontinental perishable supply chains is one of logistics' hardest tasks. Traditional models rely on checking temperature levels upon delivery—too late to save spoiled goods. IM Logistics has deployed IoT-enabled smart sensors inside all shipping reefers. These devices broadcast core container conditions continuously. A centralized ML dashboard predicts thermal deviation risks based on external weather, port delay logs, and battery capacity, automatically triggering route adjustments and warning ground operators to preserve cargo freshness.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "insight-3",
    title: "Corporate Structuring in a Post-Global Minimum Tax World",
    category: "Corporate Services",
    date: "April 05, 2026",
    author: "Senior Partner, IM CSC Corporate Services",
    summary: "A practical breakdown of how international conglomerates must adjust corporate holdings and compliance structures to maintain tax efficiency under OECD Pillar Two.",
    content: "As OECD Pillar Two guidelines become active across major economies, multinational enterprises face a standard 15% global minimum tax regime. This change dismantles several traditional tax-haven architectures. IM CSC Corporate Services works closely with multi-jurisdiction firms to pivot towards operational-substance models. By establishing legitimate regional management centers with genuine infrastructure and leadership (such as in London or Dubai), corporations not only comply with the new global standards but also lock in sustainable growth credits.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "insight-4",
    title: "IM Foods India Achieves ISO 22000 & BRC Global Standard Certification",
    category: "Food Industry",
    date: "March 18, 2026",
    author: "Quality Director, IM Foods India",
    summary: "Our Indore agricultural processing center gains top-tier food safety and sorting accreditations, clearing the path for expanded exports into premium UK and EU food markets.",
    content: "We are proud to announce that IM Foods India's main sorting and processing plant has successfully obtained BRCGS Grade-A and ISO 22000 certifications. This milestone is a testament to our continuous investments in advanced optical sorting machinery, sanitary stainless-steel flow paths, and thorough supplier testing. Backed by these rigorous safety marks, we are ready to supply major European food chains and global baby-food manufacturers with highly graded pulses, organic lentils, and premium oilseeds.",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "insight-5",
    title: "Sourcing Excellence: Empowering Smallholders in the Indonesian Sago Corridor",
    category: "Food Industry",
    date: "February 24, 2026",
    author: "Director of Regional Trade, ASEAN",
    summary: "How IM Foods Indonesia combines direct farm-level sago collection, processing technology, and fair pricing to build clean, fully traceable export chains.",
    content: "To guarantee premium starch quality, IM Foods Indonesia operates direct trade programs with farmer associations in Sumatra and Sulawesi. By modernizing regional mills and eliminating predatory intermediaries, we preserve quality at the source while increasing farmer profits by 22%. Our state-of-the-art moisture-controlled packing lines ensure the sago meets strict EU and US importing standards.",
    image: "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "insight-6",
    title: "Mitigating Transaction Risks: ISO 17020 Quality Inspections at Global Ports",
    category: "Corporate Services",
    date: "January 15, 2026",
    author: "Head of Maritime Auditing, IM Inspection",
    summary: "A comprehensive guide on physical pre-shipment inspections and marine loading supervisions to protect bulk commodity trade and eliminate financial disputes.",
    content: "With maritime bulk trade seeing unprecedented cost fluctuations, quality discrepancies can trigger high-value banking disputes. By deploying certified port-side auditors to supervise cargo grading and container seal placements under ISO 17020 protocols, buyers and sellers protect their capital, accelerate letters of credit releases, and minimize customs delays.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop"
  }
];

export const CAREER_JOBS: CareerJob[] = [
  {
    id: "job-1",
    title: "Director of Cold-Chain Operations",
    department: "IM Logistics",
    location: "Mumbai, India / Dubai, UAE",
    type: "Full-Time (Executive)",
    experience: "12+ Years",
    description: "Lead the expansion and technological integration of IM Logistics' international cold storage facilities and temperature-controlled transport fleets.",
    requirements: [
      "Extensive background running temperature-controlled pharmaceutical or food logistics networks.",
      "Proven track record managing large, capital-intensive cold chain assets and multi-modal freight lanes.",
      "In-depth knowledge of GDP (Good Distribution Practice) regulations and FDA/FSSAI safety standards.",
      "Experience deploying supply-chain enterprise systems (WMS, TMS, and IoT telemetry)."
    ]
  },
  {
    id: "job-2",
    title: "Senior Consultant - Cross-Border Structuring",
    department: "IM CSC Corporate Services",
    location: "London, UK",
    type: "Full-Time",
    experience: "7+ Years",
    description: "Advise international corporate clients and group entities on subsidiary registrations, foreign direct investment regulations, and OECD Pillar Two compliance.",
    requirements: [
      "Chartered Accountant, Corporate Lawyer, or Master's degree in Corporate Law / International Taxation.",
      "Strong exposure in UK corporate legal structuring, double taxation avoidance treaties, and corporate governance.",
      "History leading advisory portfolios for Fortune 500 enterprises or top-tier consulting networks.",
      "Stellar corporate client presentation and technical writing skills."
    ]
  },
  {
    id: "job-3",
    title: "Global Supply Chain Analyst",
    department: "IM Group Corporate",
    location: "Dubai Head Office",
    type: "Full-Time",
    experience: "3-5 Years",
    description: "Synthesize global commodity indices, sea-freight rate fluctuations, and trade regulatory shifts to advice business heads on hedging and bulk supply schedules.",
    requirements: [
      "Bachelor's/Master's in Economics, Supply Chain Management, or Finance.",
      "Advanced proficiency in statistical forecasting, Excel models, and supply chain visualization platforms.",
      "High capacity to operate in rapid corporate environments and coordinate with multinational operations heads.",
      "Fluent in English; additional language skills (Hindi, French, Arabic) are a strong plus."
    ]
  },
  {
    id: "job-4",
    title: "Lead Technical Quality Inspector",
    department: "IM Inspection Services",
    location: "Jakarta, Indonesia / Chennai, India",
    type: "Contract-to-Hire",
    experience: "5+ Years",
    description: "Oversee container loading supervision, pre-shipment quality audits, and marine cargo compliance grading for regional exports.",
    requirements: [
      "Degree in Mechanical Engineering, Chemistry, or Food Science.",
      "Valid NDT certifications or ISO 9001/17020 Lead Auditor training.",
      "Prior experience inspecting bulk agricultural, mineral, or industrial metal commodities in shipping ports.",
      "Uncompromising professional integrity and sharp attention to document detail."
    ]
  }
];

export const TIMELINE_EVENTS = [
  {
    year: "Early Years",
    title: "Information Technology Beginnings",
    description: "Foundation in Information Technology Services and enterprise process management, delivering technology-driven solutions to leading telecom and enterprise organizations."
  },
  {
    year: "2013",
    title: "Business Consulting Expansion",
    description: "Expansion into Business Consulting and Advisory Services, helping companies streamline operations, improve efficiency, and accelerate growth."
  },
  {
    year: "2014",
    title: "Media Production Venture",
    description: "Launch of Media & Film Production Venture, establishing high-quality creative formats."
  },
  {
    year: "2016",
    title: "Global Sourcing & Operations",
    description: "Entry into Export-Import Operations and Food Manufacturing. Establishment of international business operations in Dubai and Madagascar."
  },
  {
    year: "2017",
    title: "Travel & Tourism Sector",
    description: "Launch of IM Destinations, expanding into the Travel & Tourism sector."
  },
  {
    year: "2019",
    title: "Packaged Foods & Quality Audits",
    description: "Expansion into Packaged Food Manufacturing and Inspection Services."
  },
  {
    year: "2021",
    title: "Diversified Expansion",
    description: "Establishment of North-East Manufacturing Operations. Launch of Digital Production and Corporate Services businesses."
  },
  {
    year: "2022–2024",
    title: "International Consolidation",
    description: "Expansion across international markets through diversified business ventures and strategic partnerships."
  },
  {
    year: "2026",
    title: "Mokshamrit Brand & Maharashtra Logistics Launch",
    description: "Launch of Logistics Operations in Maharashtra. Expansion into Fresh Fruits, Vegetables, Trading, and Agricultural Businesses through the specialized Mokshamrit brand."
  },
  {
    year: "Today",
    title: "Multinational Business Group",
    description: "A diversified multinational business group operating across Logistics & Supply Chain, Travel & Tourism, Food Processing & Manufacturing, Inspection Services, Corporate Services, International Trading, Media & Digital Solutions, and Export & Import Operations."
  }
];

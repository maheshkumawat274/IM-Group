import React from "react";
import { 
  Building2, ArrowLeft, CheckCircle, Award, 
  Globe, ShieldCheck, Truck, Utensils, 
  Briefcase, ArrowLeftRight, Activity, Cpu, 
  Database, Layers, Sparkles
} from "lucide-react";
import { INDUSTRIES } from "../../data";

interface IndustriesProps {
  activeIndustryId: string | null;
  setActiveIndustryId: (id: string | null) => void;
}

// Comprehensive structured content for each of the 6 industry verticals
const INDUSTRY_SECTIONS_DATA: Record<string, {
  metrics: { value: string; label: string; icon: any }[];
  capabilities: { title: string; desc: string; icon: any }[];
  process: { step: string; title: string; desc: string }[];
  infrastructure: { title: string; desc: string; icon: any }[];
  benefits: { title: string; desc: string }[];
  fullCaseStudy: {
    challenge: string;
    solution: string;
    results: string[];
  };
}> = {
  logistics: {
    metrics: [
      { value: "15,000+ SQM", label: "Cold Storage Capacity", icon: Layers },
      { value: "-20°C to +8°C", label: "Active Climate Control", icon: Sparkles },
      { value: "0.5% ↓", label: "Transit Spoilage Rate", icon: Activity },
      { value: "24/7/365", label: "IoT Telemetry Coverage", icon: Cpu }
    ],
    capabilities: [
      { 
        title: "Pharmaceutical-Grade Cold Chain", 
        desc: "Certified shipping modules designed to preserve sensitive biopharma cargo, vaccine portfolios, and premium materials under absolute zero-variance thermal protocols.",
        icon: ShieldCheck
      },
      { 
        title: "Multi-Modal Freight Integration", 
        desc: "Full Container Load (FCL), Less than Container Load (LCL), and specialized air-charter networks synchronized perfectly to maximize transit speeds.",
        icon: ArrowLeftRight
      },
      { 
        title: "Customs Compliance & Pre-Clearance", 
        desc: "Liaison offices positioned within key ports of entry (Dubai, Toamasina, Mumbai) to execute direct clearances, avoiding terminal demurrage charges.",
        icon: Briefcase
      }
    ],
    process: [
      { step: "01", title: "Thermal Pre-Stabilization", desc: "Goods are loaded into hermetically pre-cooled reefer containers, matching the exact chemical requirement of the shipper." },
      { step: "02", title: "Smart-Glow Sensor Installation", desc: "IoT nodes are mounted inside each container, streaming ambient humidity, temperature, and door-opening logs live to our centralized control hub." },
      { step: "03", title: "Active Freight Routing", desc: "Dynamic route adjustments are processed via machine-learning algorithms to avoid congestions, bad weather, or port delays." },
      { step: "04", title: "Just-In-Time Depot Delivery", desc: "Local trucks receive the customs-cleared cargo at ports and distribute it immediately to regional distribution facilities." }
    ],
    infrastructure: [
      { title: "Thermo-Shield Reefers", desc: "State-of-the-art container fleets equipped with redundant micro-generators to sustain power grids during transits.", icon: Sparkles },
      { title: "Autonomous Dispatch Control", desc: "A centralized software terminal predicting thermal anomalies and routing risks automatically.", icon: Cpu },
      { title: "Bonded Port-Side Terminals", desc: "Direct owned warehouse space inside major shipping docks, providing safe buffer zones for high-value cargo.", icon: Database }
    ],
    benefits: [
      { title: "Guaranteed Purity Preservation", desc: "Our double-redundant cold loop ensures that delicate pharmaceutical structures and food goods remain completely untainted." },
      { title: "Real-Time Chain of Custody", desc: "Get full trace log files showing verified temperature, shock, and transit coordinates for every mile traveled." },
      { title: "Optimized Demurrage Savings", desc: "Our custom compliance desk minimizes typical shipping bottlenecks, reducing average port-side storage fees by 35%." }
    ],
    fullCaseStudy: {
      challenge: "A multinational pharmaceutical distributor was experiencing 14.8% cargo deterioration on transcontinental sea transit routes due to fluctuating container temperatures and custom administrative delays at maritime entry gates.",
      solution: "Implemented an end-to-end active cold chain framework utilizing smart reefers with live IoT-enabled multi-sensor tracking, alongside custom pre-clearance protocols with local customs brokers.",
      results: [
        "Reduced cargo temperature deviations to absolute zero",
        "Decreased average transit cargo spoilage to less than 0.1%",
        "Saved over $1.4M in cargo value in the first 6 months of active operations"
      ]
    }
  },
  tourism: {
    metrics: [
      { value: "120+", label: "Fortune 500 Enterprise Accounts", icon: Layers },
      { value: "99.4%", label: "Corporate Satisfaction Rate", icon: Sparkles },
      { value: "24/7/365", label: "Executive Concierge Response", icon: Activity },
      { value: "15+", label: "International Diplomatic Partners", icon: Globe }
    ],
    capabilities: [
      { 
        title: "Corporate Portfolio Consolidation", 
        desc: "Designing unified business travel policies, establishing booking compliance matrices, and centralizing travel expense reconciliation.",
        icon: Briefcase
      },
      { 
        title: "VIP Executive Destination Hosting", 
        desc: "Premium, highly secure destination packages coordinating close-protection security details, private chauffeur fleets, and five-star hospitality access.",
        icon: ShieldCheck
      },
      { 
        title: "Bespoke Incentive Travel Packages", 
        desc: "Crafting customized corporate retreats, international conferences, and exclusive luxury tours that foster deep relationship building.",
        icon: Globe
      }
    ],
    process: [
      { step: "01", title: "Traveler Needs Diagnostics", desc: "Establishing exact airline priorities, ground security requirements, dietary rules, and budget metrics." },
      { step: "02", title: "Premium Supplier Sourcing", desc: "Securing private jet charters, luxury hotels, and custom security credentials via our global VIP partner networks." },
      { step: "03", title: "Live Fleet & Flight Oversight", desc: "Monitoring schedules and luggage transfers in real-time to proactively adjust connecting itineraries and prevent delays." },
      { step: "04", title: "Consolidated Expense Reconciliation", desc: "Generating single-invoice corporate reports with integrated ESG carbon offset data for simple corporate filing." }
    ],
    infrastructure: [
      { title: "SABRE GDS Integration", desc: "Direct API connections into world-class airline reservation structures and hotel networks.", icon: Database },
      { title: "GPS-Monitored Executive Fleet", desc: "High-end luxury vehicles tracked continuously by our security desk and manned by professional close-protection drivers.", icon: Truck },
      { title: "ESG Carbon Calculation Engine", desc: "Advanced database computing exact carbon footprints per travel leg to help firms track and offset emission goals.", icon: Layers }
    ],
    benefits: [
      { title: "Total Traveler Safety", desc: "Real-time threat monitoring and active check-ins guarantee complete corporate safety across foreign jurisdictions." },
      { title: "Slashed Cost Leakages", desc: "Consolidated booking and pre-negotiated corporate tariffs reduce unauthorized travel expenses by up to 20%." },
      { title: "Frictionless Booking Workflows", desc: "Our digital systems enable corporate managers to book, approve, and track multi-city flights in under 3 minutes." }
    ],
    fullCaseStudy: {
      challenge: "A leading financial institution with operations spread across London and Dubai suffered from fragmented corporate travel planning, manual expense tracking, high costs, and recurring schedule overlaps.",
      solution: "Consolidated all corporate travel under IM Destinations' secure portal, establishing automated travel approval pathways and deploying 24/7 VIP concierge support.",
      results: [
        "Saved 18% in annual travel costs through pre-negotiated volume rates",
        "Achieved 100% compliance with internal corporate travel policies",
        "Eliminated manual expense reporting through automated monthly ledger sync"
      ]
    }
  },
  food: {
    metrics: [
      { value: "12,000+ HA", label: "Managed Contract Farming", icon: Globe },
      { value: "100K+ MT", label: "Annual Grain Sorting Capacity", icon: Layers },
      { value: "ISO 22000", label: "Food Safety standard Certification", icon: ShieldCheck },
      { value: "BRCGS Grade", label: "Global Standard for Food Safety", icon: Award }
    ],
    capabilities: [
      { 
        title: "Traceable Contract Sourcing", 
        desc: "Securing long-term partnerships with smallholder farmer cooperatives, supplying seed-input technologies and ensuring full traceability.",
        icon: Globe
      },
      { 
        title: "Precision Optical SORTEX Milling", 
        desc: "Deploying high-frequency optical sorters, de-stoners, and magnets to extract impurities, foreign materials, and flawed grains.",
        icon: Cpu
      },
      { 
        title: "Advanced Modified Atmosphere Packaging", 
        desc: "Utilizing hermetic bags and nitrogen purging structures to preserve product freshness, eliminating the need for synthetic preservatives.",
        icon: ShieldCheck
      }
    ],
    process: [
      { step: "01", title: "Traceable Farm Sowing", desc: "Crops are cultivated under rigid supervision, tracking soil nutrient levels, water parameters, and pesticide compliance." },
      { step: "02", title: "Double-Pass Sorting & Cleaning", desc: "Harvested grains undergo pre-cleaning, gravity separation, and high-intensity de-stoning to filter dust and heavy particulates." },
      { step: "03", title: "Laser Optical Selection", desc: "Grains pass through high-frequency Buhler SORTEX cameras that capture color deviations and shape variances, rejecting imperfect kernels." },
      { step: "04", title: "Moisture-Locked Vacuum Bagging", desc: "Processed pulses and spices are packaged into vacuum-sealed bags to sustain optimal dry moisture levels during global ocean transits." }
    ],
    infrastructure: [
      { title: "Buhler SORTEX Optical Sorters", desc: "State-of-the-art camera sensors processing millions of grains per second with sub-millimeter precision.", icon: Cpu },
      { title: "Phytosanitary Analytical Labs", desc: "Fully accredited laboratory stations inside our plants verifying moisture margins, aflatoxin presence, and physical purity levels.", icon: ShieldCheck },
      { title: "Aerated Dry Silos", desc: "Temperature-regulated raw grain silos fitted with atmospheric moisture-retaining sensor loops.", icon: Database }
    ],
    benefits: [
      { title: "Zero Consignment Rejections", desc: "Our products conform 100% to strict EU, GCC, and US FDA import health guidelines, guaranteeing hassle-free port entries." },
      { title: "99.9% Pure Grade Output", desc: "Precision mechanical and laser sortation guarantees clean product outputs ready for direct retail packaging." },
      { title: "Empowered Local Agrarian Farms", desc: "By bypassing exploitative middlemen, we support and fund smallholder communities, securing consistent crop reserves." }
    ],
    fullCaseStudy: {
      challenge: "An international food service distributor faced recurrent port rejections and customer complaints due to aflatoxin variances and physical stone impurities inside imported bulk chickpea consignments.",
      solution: "Shifted sourcing to our contract farming program in central India and processed the harvests in our ISO 22000 optical sorting mills with active multi-point purity checks.",
      results: [
        "Delivered 40,000 MT of processed grains with zero custom rejections across GCC and EU ports",
        "Achieved 99.95% physical purity verified by third-party SGS audits",
        "Boosted average local partner farmer profits by 22% via direct fair-trade payments"
      ]
    }
  },
  corporate: {
    metrics: [
      { value: "50+", label: "International Holdings Set Up", icon: Layers },
      { value: "Pillar Two", label: "OECD Compliance Ready", icon: ShieldCheck },
      { value: "5 Hubs", label: "Direct Financial Hub Presence", icon: Globe },
      { value: "99.8%", label: "Regulatory Application Approval", icon: Sparkles }
    ],
    capabilities: [
      { 
        title: "International Holding Structuring", 
        desc: "Designing legal and financial parent-holding entities to protect multi-currency assets and streamline global dividend distributions.",
        icon: Briefcase
      },
      { 
        title: "OECD Pillar Two Tax Alignment", 
        desc: "Auditing corporate footprints, identifying global tax risks, and implementing operational substance structures to meet standard global rules.",
        icon: ShieldCheck
      },
      { 
        title: "FDI Advisory & Cross-Border M&A", 
        desc: "Coordinating comprehensive legal, financial, and regulatory due diligence to facilitate direct investments and cross-border partnerships.",
        icon: ArrowLeftRight
      }
    ],
    process: [
      { step: "01", title: "Corporate Architecture Diagnostic", desc: "Reviewing existing corporate entities, intellectual property locations, global tax exposures, and compliance overheads." },
      { step: "02", title: "Compliance Blueprinting", desc: "Formulating a compliant regional holding blueprint that maximizes legal protection and aligns with international regulations." },
      { step: "03", title: "Local Incorporation & Setup", desc: "Executing legal articles, acquiring commercial licenses, establishing physical offices, and appointing local registered directors." },
      { step: "04", title: "Continuous Governance Audits", desc: "Managing corporate books, board resolutions, annual statutory reports, and direct compliance filings." }
    ],
    infrastructure: [
      { title: "Secure Corporate Registry Rooms", desc: "Encrypted virtual data rooms hosting bylaws, share ledgers, tax clearance certs, and official parent resolutions.", icon: Database },
      { title: "Direct Liaison Desks", desc: "Direct physical office chambers operating out of London, BKC Mumbai, and JLT Dubai for immediate authority contact.", icon: Building2 },
      { title: "Jurisdictional Modeling Systems", desc: "Digital software tools simulating cross-border financial tax metrics under OECD transfer-pricing constraints.", icon: Cpu }
    ],
    benefits: [
      { title: "Absolute Legal Compliance", desc: "Eliminate risks of severe tax penalties, structural audits, or corporate blacklisting through proactive structuring." },
      { title: "Validated Operational Substance", desc: "Establish genuine management setups with real physical infrastructure to satisfy foreign tax auditors." },
      { title: "Accelerated Market Entry", desc: "Leverage local regulatory relationships and templates to register legal subsidiaries in days instead of months." }
    ],
    fullCaseStudy: {
      challenge: "A Southeast Asian tech group sought to expand into European markets, requiring a complex UK-based parent holding structure to manage regional IPs while ensuring complete tax alignment under OECD Pillar Two.",
      solution: "IM CSC Corporate Services provided a complete cross-border structural design, establishing a UK holding company with verified physical substance in Canary Wharf, alongside streamlined transfer-pricing policies.",
      results: [
        "Successfully incorporated the UK parent holding structure ahead of schedule",
        "Fully aligned the corporate framework with standard OECD Pillar Two specifications",
        "Secured clean audits with zero queries from local tax authorities"
      ]
    }
  },
  inspection: {
    metrics: [
      { value: "1.2M Tons", label: "Cargo Audited Annually", icon: Layers },
      { value: "ISO 17020", label: "Technical Inspection Standard", icon: ShieldCheck },
      { value: "20+", label: "Key Port Operators Covered", icon: Globe },
      { value: "100%", label: "Dispute Mitigation Record", icon: Sparkles }
    ],
    capabilities: [
      { 
        title: "Pre-Shipment Cargo Inspection (PSI)", 
        desc: "Executing physical visual, chemical, and grading tests on industrial minerals, agricultural bulk, and metals directly at port loading sites.",
        icon: ShieldCheck
      },
      { 
        title: "Stowage & Container Load Supervision", 
        desc: "Monitoring container dry inspections, draft surveys, cargo placement, and applying secure, unique high-barrier seal codes.",
        icon: Truck
      },
      { 
        title: "Non-Destructive Testing (NDT)", 
        desc: "Conducting thickness audits, welding integrity tests, and stress tests on heavy machinery and steel alloys using advanced ultrasonic devices.",
        icon: Cpu
      }
    ],
    process: [
      { step: "01", title: "Inspection Briefing Sync", desc: "Acquiring buyer-seller purchase specifications, port rules, and chemical grade limits before team deployment." },
      { step: "02", title: "Random Standardized Sampling", desc: "Extracting representative composite samples in absolute accordance with ISO standards to ensure unbiased analysis." },
      { step: "03", title: "Live Loading & Stowage Oversight", desc: "Monitoring vessel holds for water tightness, supervising bulk distribution, and sealing cargo hatches under strict observation." },
      { step: "04", title: "Certificate of Conformity Issuance", desc: "Publishing official ISO 17020 accredited report packets within 24 hours to accelerate international bank trade finance releases." }
    ],
    infrastructure: [
      { title: "Ultrasonic Wave Gauges", desc: "High-end devices detecting internal micro-fractures and metal thinning without affecting physical cargo integrity.", icon: Cpu },
      { title: "Portable Spectroscopy Analyzers", desc: "Handheld XRF spectrometers verifying elemental metal and mineral grade compositions on-site within seconds.", icon: ShieldCheck },
      { title: "Port-Side Laboratory Links", desc: "Integrated testing bases inside major logistics centers including Toamasina Port and Nhava Sheva Mumbai.", icon: Database }
    ],
    benefits: [
      { title: "Mitigated Financial Risk", desc: "Guarantees that buyers receive the exact chemical grades and volumes described in contract invoices, preventing losses." },
      { title: "Preempted Cargo Rejections", desc: "Identifies moisture or quality issues before vessel departures, avoiding high-cost return shipping charges." },
      { title: "Trusted Legal Documentation", desc: "Accredited certificates hold binding legal standing in international maritime courts and letters of credit (LC) validation." }
    ],
    fullCaseStudy: {
      challenge: "A global metal processor was experiencing frequent quality disputes and cash-flow freezes due to grade and volume discrepancies in iron ore consignments received from remote ports.",
      solution: "Deployed IM Inspection Services teams to conduct pre-shipment spectroscopy assays and supervise dock-side vessel hatch loading and sealing protocols.",
      results: [
        "Supervised loading of 120,000 MT of industrial mineral cargo with zero quality deviation",
        "Reduced buyer-seller quality and weight disputes to absolute zero",
        "Secured instant trade finance release using accredited port-conformance reports"
      ]
    }
  },
  trading: {
    metrics: [
      { value: "500K+ MT", label: "Annual Commodity Volume", icon: Layers },
      { value: "RSPO Active", label: "Sustainable Sourcing Standard", icon: ShieldCheck },
      { value: "Multi-Desk", label: "Risk Management & Hedging", icon: Activity },
      { value: "15+", label: "Exclusive Global Trade Lanes", icon: Globe }
    ],
    capabilities: [
      { 
        title: "Commodity Arbitrage & Trading", 
        desc: "Sourcing premium agricultural grains, sago, edible oils, and essential raw minerals from East Africa and SE Asia for global buyers.",
        icon: Globe
      },
      { 
        title: "Risk Mitigation & Derivatives Hedging", 
        desc: "Utilizing futures and options contracts on international exchanges to lock in optimal pricing, insulating clients from sudden market spikes.",
        icon: Activity
      },
      { 
        title: "Vessel Chartering & Sea Logistics", 
        desc: "Managing full and break-bulk charter vessels, organizing container freight agreements, and procuring marine cargo insurance plans.",
        icon: Truck
      }
    ],
    process: [
      { step: "01", title: "Market Trend Audit", desc: "Analyzing supply deficits, agricultural yields, currency movements, and freight rates to lock in optimal commodity pricing." },
      { step: "02", title: "Structured Finance Assembly", desc: "Issuing transferable, documentary Letters of Credit (LC) and performance guarantees via international trade banks." },
      { step: "03", title: "Maritime Freight Execution", desc: "Chartering dry bulk cargo vessels, booking reefers, and managing shipping logistics from export ports to discharge points." },
      { step: "04", title: "Customs Cleared Depot Delivery", desc: "Managing domestic import clearance procedures, tariff compliance, and forwarding materials to buyers' silos." }
    ],
    infrastructure: [
      { title: "Live Derivatives Trading Terminals", desc: "Direct integration with global exchanges to monitor and execute hedging orders instantly.", icon: Cpu },
      { title: "Contracted Priority Port Berths", desc: "Exclusive agreements with port terminal operators ensuring immediate bulk cargo loading with zero ship delay penalties.", icon: Building2 },
      { title: "Integrated Logistics Alliance", desc: "Direct operational coordination with IM Logistics, providing seamless access to dry and cold-chain container reserves.", icon: Layers }
    ],
    benefits: [
      { title: "Protected Profit Margins", desc: "Our advanced hedging strategies insulate processing companies from volatile agricultural price fluctuations." },
      { title: "Certified Sustainable Integrity", desc: "All palm oils, sago, and mineral shipments comply with international RSPO, ESG, and ethical fair-trade metrics." },
      { title: "Streamlined Trade Liquidity", desc: "Flexible structured finance options enable buyers to secure high-volume reserves without draining immediate cash balances." }
    ],
    fullCaseStudy: {
      challenge: "A European bio-energy producer faced severe feedstock supply shortages, volatile pricing, and compliance audits under EU sustainable clean-energy directives.",
      solution: "Formed a dedicated trading corridor sourcing RSPO-certified palm oil and bio-fuels from sustainable Indonesian plantations, incorporating strict price hedges and GPS-tracked container transport.",
      results: [
        "Secured a stable, continuous delivery of 60,000 MT of certified, trace-to-estate biofuel feedstock",
        "Shielded buyer operations against a 24% international price spike via structured derivative hedges",
        "Ensured 100% compliance with EU carbon audit guidelines, preserving the client's green subsidies"
      ]
    }
  }
};

export default function Industries({ 
  activeIndustryId, 
  setActiveIndustryId 
}: IndustriesProps) {

  const selectedIndustry = INDUSTRIES.find(i => i.id === activeIndustryId);
  const detailedData = selectedIndustry ? INDUSTRY_SECTIONS_DATA[selectedIndustry.id] : null;

  const handleBackToAll = () => {
    setActiveIndustryId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Truck": return Truck;
      case "Globe": return Globe;
      case "Utensils": return Utensils;
      case "Briefcase": return Briefcase;
      case "ShieldCheck": return ShieldCheck;
      case "ArrowLeftRight": return ArrowLeftRight;
      default: return Building2;
    }
  };

  return (
    <div className="bg-brand-charcoal-50 font-sans min-h-screen">
      
      {/* Header Banner */}
      <section className="relative bg-brand-blue-950 py-20 text-white overflow-hidden border-b border-brand-gold-500/10">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
        <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-brand-gold-500/5 blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold-300 font-semibold">
            Institutional Expertise
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold">
            {selectedIndustry ? `${selectedIndustry.title} Vertical` : "Industries We Serve"}
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            {selectedIndustry 
              ? `A deep dive into our operational capabilities, world-class technology, and verified performance records in ${selectedIndustry.title}.`
              : "Exhaustive operational coverage and proven case-study results driving progress across multiple highly regulated segments."
            }
          </p>
        </div>
      </section>

      {/* Primary Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {selectedIndustry && detailedData ? (
          /* DETAILED MULTI-SECTION VERTICAL LANDING PAGE */
          <div className="space-y-16 animate-fadeIn">
            
            {/* Back Navigation Bar */}
            <div className="flex justify-between items-center">
              <button 
                onClick={handleBackToAll}
                className="px-4 py-2.5 bg-brand-blue-900 text-white font-semibold text-xs uppercase tracking-wider rounded flex items-center gap-2 hover:bg-brand-blue-800 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Industry Verticals
              </button>
              <span className="text-xs font-mono text-gray-400">
                Category: <strong className="text-brand-blue-900 uppercase">{selectedIndustry.id}</strong>
              </span>
            </div>

            {/* SECTION 1: HERO OVERVIEW CARD */}
            <div className="bg-white rounded-2xl border border-brand-charcoal-100 p-8 sm:p-12 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold-500/5 rounded-full blur-3xl" />
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-brand-blue-900 text-brand-gold-300 rounded-xl">
                      {React.createElement(getIcon(selectedIndustry.icon), { className: "w-6 h-6" })}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-brand-gold-500 uppercase font-bold block">Integrated MultiWorks Group</span>
                      <h2 className="text-2xl sm:text-3xl font-display font-bold text-brand-blue-800">
                        {selectedIndustry.title} Division
                      </h2>
                    </div>
                  </div>
                  
                  <p className="text-base text-brand-blue-950 font-display font-medium leading-relaxed">
                    {selectedIndustry.description}
                  </p>
                  
                  <p className="text-sm text-gray-500 leading-relaxed font-light">
                    {selectedIndustry.longDescription}
                  </p>
                  
                  <p className="text-sm text-gray-400 leading-relaxed font-light">
                    We deploy custom technologies, integrated enterprise resource planning (ERP) systems, and specialized multi-jurisdictional compliance frameworks to coordinate raw materials, technical inspections, corporate assets, and maritime trading routes under strict global quality standards.
                  </p>
                </div>
                
                {/* Float Graphic / Side Card */}
                <div className="lg:col-span-4 bg-brand-blue-950 text-white p-8 rounded-xl border border-brand-gold-500/10 space-y-4">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand-gold-300 block font-semibold">Division Focus</span>
                  <h4 className="text-lg font-display font-bold">Uncompromising Operational Standards</h4>
                  <p className="text-xs text-gray-300 font-light leading-relaxed">
                    Our multi-sector operations leverage verified legal footprints in the UAE, India, UK, Indonesia, and East Africa, securing seamless transcontinental operations for enterprise clients.
                  </p>
                  <div className="border-t border-white/10 pt-4 mt-2 flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                    <span className="text-[10px] font-mono text-gray-300 uppercase tracking-wider">Active Division Corridor</span>
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 2: DYNAMIC METRICS BOARD */}
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <span className="text-xs font-mono uppercase text-brand-gold-500 tracking-widest font-bold">Division Statistics</span>
                <h3 className="text-2xl font-display font-bold text-brand-blue-800">Verified Performance KPIs</h3>
                <p className="text-xs text-gray-500 font-light max-w-xl mx-auto">
                  Our physical operations generate measurable value monitored daily under strict risk mitigation guidelines.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {detailedData.metrics.map((m, mIdx) => {
                  const MetricIcon = m.icon;
                  return (
                    <div key={mIdx} className="bg-white p-6 rounded-xl border border-brand-charcoal-100 shadow-md flex items-center gap-4 hover:border-brand-gold-400/50 transition-colors">
                      <div className="p-3 bg-brand-blue-50 text-brand-blue-900 rounded-lg shrink-0">
                        <MetricIcon className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-2xl font-display font-bold text-brand-blue-900 block">{m.value}</span>
                        <span className="text-xs text-gray-400 block leading-tight">{m.label}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SECTION 3: KEY CAPABILITIES & SUB-DEPARTMENTS */}
            <div className="space-y-8">
              <div className="text-center space-y-2">
                <span className="text-xs font-mono uppercase text-brand-gold-500 tracking-widest font-bold">Capabilities Grid</span>
                <h3 className="text-2xl font-display font-bold text-brand-blue-800">Operational Pillars & Sourcing Core</h3>
                <p className="text-xs text-gray-500 font-light max-w-xl mx-auto">
                  We maintain full corporate ownership and legal status over every leg of our processing and consulting lines.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {detailedData.capabilities.map((c, cIdx) => {
                  const CapIcon = c.icon;
                  return (
                    <div key={cIdx} className="bg-white p-8 rounded-2xl border border-brand-charcoal-100 shadow-md space-y-4 hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between group">
                      <div className="space-y-4">
                        <div className="p-3 bg-brand-blue-900 text-brand-gold-300 rounded-lg w-12 h-12 flex items-center justify-center border border-brand-blue-800 group-hover:bg-brand-gold-500 group-hover:text-brand-blue-900 transition-all">
                          <CapIcon className="w-5 h-5" />
                        </div>
                        <h4 className="text-lg font-display font-bold text-brand-blue-800 group-hover:text-brand-gold-500 transition-colors">
                          {c.title}
                        </h4>
                        <p className="text-xs text-gray-400 leading-relaxed font-light">
                          {c.desc}
                        </p>
                      </div>
                      <div className="border-t border-brand-charcoal-100 pt-4 mt-6 text-[10px] font-mono text-brand-blue-500 flex items-center gap-1.5 uppercase font-bold">
                        <CheckCircle className="w-3.5 h-3.5 text-brand-gold-500" /> Vetted Operational Pillar
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SECTION 4: OPERATING WORKFLOW TIMELINE */}
            <div className="bg-brand-blue-950 p-8 sm:p-12 rounded-2xl text-white space-y-10 relative overflow-hidden shadow-xl border border-brand-gold-500/10">
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-gold-500/5 rounded-full blur-3xl" />
              
              <div className="space-y-2 relative z-10 text-center md:text-left">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand-gold-300 font-semibold block">Execution Cycle</span>
                <h3 className="text-2xl font-display font-bold">Our Step-by-Step Operating Workflow</h3>
                <p className="text-xs text-gray-300 max-w-2xl font-light leading-relaxed">
                  How our divisions coordinate client mandates, tracking quality parameters, trade finance guarantees, and physical handoffs from source to delivery.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
                {detailedData.process.map((step, sIdx) => (
                  <div key={sIdx} className="bg-white/5 border border-white/10 p-5 rounded-xl space-y-4 hover:bg-white/10 transition-colors duration-200">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-display font-black text-brand-gold-300/40">{step.step}</span>
                      <span className="px-2 py-0.5 bg-brand-gold-500/20 text-brand-gold-300 rounded text-[9px] font-mono uppercase font-bold">Phase</span>
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="text-sm font-display font-bold text-white">{step.title}</h4>
                      <p className="text-[11px] text-gray-300 font-light leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION 5: SPECIALIZED TECHNOLOGY & ACCREDITATIONS */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Infrastructure */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-brand-charcoal-100 p-8 shadow-xl space-y-6 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase text-brand-gold-500 tracking-widest font-bold">Engineering & Assets</span>
                  <h3 className="text-2xl font-display font-bold text-brand-blue-800">Specialized Infrastructure Deployed</h3>
                  <p className="text-xs text-gray-400 font-light">
                    We invest heavily in state-of-the-art technological machinery, physical terminals, and certified assets.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {detailedData.infrastructure.map((inf, iIdx) => {
                    const InfIcon = inf.icon;
                    return (
                      <div key={iIdx} className="p-4 bg-brand-charcoal-50 rounded-xl border border-brand-charcoal-100 space-y-2 hover:border-brand-gold-500/30 transition-colors">
                        <div className="p-2 bg-brand-blue-900 text-brand-gold-300 rounded w-8 h-8 flex items-center justify-center">
                          <InfIcon className="w-4 h-4" />
                        </div>
                        <h5 className="text-xs font-display font-bold text-brand-blue-900">{inf.title}</h5>
                        <p className="text-[10px] text-gray-400 font-light leading-relaxed">{inf.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Benefits */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-brand-charcoal-100 p-8 shadow-xl space-y-6 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase text-brand-gold-500 tracking-widest font-bold">Why Partner With Us</span>
                  <h3 className="text-2xl font-display font-bold text-brand-blue-800">Commercial & Risk ROI</h3>
                  <p className="text-xs text-gray-400 font-light">
                    Securing tangible operational returns, lower transit friction, and complete safety compliance.
                  </p>
                </div>

                <div className="space-y-3">
                  {detailedData.benefits.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-3">
                      <div className="p-1 bg-emerald-50 text-emerald-600 rounded-full mt-0.5">
                        <CheckCircle className="w-3.5 h-3.5" />
                      </div>
                      <div className="space-y-0.5">
                        <h5 className="text-xs font-semibold text-brand-blue-950">{b.title}</h5>
                        <p className="text-[10px] text-gray-400 font-light leading-relaxed">{b.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* SECTION 6: DETAILED CASE STUDY SHOWCASE */}
            <div className="bg-white rounded-2xl border border-brand-charcoal-100 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 animate-fadeIn">
              
              {/* Left Side: Spotlight Title */}
              <div className="lg:col-span-4 bg-brand-blue-900 text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold-500/5 rounded-full blur-3xl" />
                <div className="space-y-4 relative z-10">
                  <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-brand-gold-500/20 text-brand-gold-300 rounded text-[9px] font-mono uppercase font-bold border border-brand-gold-500/20">
                    <Award className="w-3 h-3" /> Performance Case Study
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white leading-tight">
                    {selectedIndustry.caseStudyTitle}
                  </h3>
                  <p className="text-xs text-gray-300 font-light leading-relaxed">
                    A real-world breakdown of how our division resolved critical bottleneck liabilities for a major corporate partner.
                  </p>
                </div>
                <div className="text-[10px] font-mono text-gray-300 relative z-10 border-t border-white/10 pt-4 mt-6">
                  * Audit Verified Corporate Record
                </div>
              </div>

              {/* Right Side: Deep Dive Details */}
              <div className="lg:col-span-8 p-8 sm:p-10 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-brand-charcoal-100">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-brand-gold-500 font-bold block">01 / The Challenge</span>
                    <p className="text-xs text-gray-500 leading-relaxed font-light">
                      {detailedData.fullCaseStudy.challenge}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-brand-gold-500 font-bold block">02 / The Solution</span>
                    <p className="text-xs text-gray-500 leading-relaxed font-light">
                      {detailedData.fullCaseStudy.solution}
                    </p>
                  </div>
                </div>

                {/* KPI Metrics */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-brand-gold-500 font-bold block">03 / Quantifiable Audit Results</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {detailedData.fullCaseStudy.results.map((r, rIdx) => (
                      <div key={rIdx} className="p-4 bg-brand-charcoal-50 rounded-xl border border-brand-charcoal-100 flex items-start gap-2 animate-fadeIn">
                        <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="text-xs text-brand-blue-900 font-medium leading-relaxed">{r}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Back Button Banner */}
            <div className="pt-4 border-t border-brand-charcoal-100 flex flex-col sm:flex-row justify-between items-center gap-4">
              <button 
                onClick={handleBackToAll}
                className="px-4 py-2.5 bg-brand-blue-900 text-white font-semibold text-xs uppercase tracking-wider rounded flex items-center gap-2 hover:bg-brand-blue-800 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Industry Verticals
              </button>
              <span className="text-xs text-gray-400 font-light text-center">
                Need specific custom advisory? <a href="#contact" className="text-brand-blue-900 font-bold hover:underline">Contact our Division Desk</a>
              </span>
            </div>

          </div>
        ) : (
          /* ALL VERTICALS GRID VIEW */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INDUSTRIES.map((ind) => {
              const IconComp = getIcon(ind.icon);
              return (
                <div 
                  key={ind.id}
                  onClick={() => {
                    setActiveIndustryId(ind.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="bg-white p-8 rounded-2xl border border-brand-charcoal-100 hover:border-brand-gold-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer animate-fadeIn"
                >
                  <div className="space-y-4">
                    <div className="p-3 bg-brand-blue-900 text-brand-gold-300 rounded-lg w-12 h-12 flex items-center justify-center border border-brand-blue-800 group-hover:bg-brand-gold-500 group-hover:text-brand-blue-900 transition-all">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-brand-blue-800 group-hover:text-brand-gold-500 transition-colors">
                      {ind.title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed font-light line-clamp-3">
                      {ind.description}
                    </p>
                  </div>
                  <div className="border-t border-brand-charcoal-100 pt-4 mt-6 flex justify-between items-center text-xs">
                    <span className="text-brand-blue-500 font-mono">Case study inside</span>
                    <span className="text-brand-blue-800 font-bold group-hover:text-brand-gold-500 transition-colors flex items-center gap-1">
                      Inspect Vertical &rarr;
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}

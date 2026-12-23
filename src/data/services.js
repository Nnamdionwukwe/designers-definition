// Central data for all high-demand services in Abuja
// Optimized with rich content for SEO and AI search engines

export const CONTACT = {
  phone: "+2348123456789",
  phoneDisplay: "+234 812 345 6789",
  whatsapp: "2348123456789",
  email: "hello@abujaservicehub.ng",
  address: "Abuja, Federal Capital Territory, Nigeria"
};

export const services = [
  {
    id: "housing",
    slug: "housing-rentals-abuja",
    icon: "🏠",
    title: "Housing & Rentals in Abuja",
    shortTitle: "Housing & Rentals",
    tagline: "Affordable and mid-range homes where demand far exceeds supply",
    metaTitle: "Affordable Housing & Rentals in Abuja | Apo, Lugbe, Lokogoma – High Demand Areas",
    metaDescription: "Find 1 & 2 bedroom rentals in Abuja’s highest demand districts: Apo (30+ searches per listing), Lugbe, Lokogoma. Request verified listings or list your property. Real data-backed matching.",
    keywords: "affordable housing Abuja, 1 bedroom for rent Apo, Lugbe rentals, Lokogoma apartments, Abuja housing deficit, short let Abuja",
    color: "#0d6efd",
    gradient: "linear-gradient(135deg, #0d6efd 0%, #6610f2 100%)",
    demandLevel: "Critical",
    stats: [
      { label: "Housing deficit", value: "1.7M+ units" },
      { label: "Apo searches/listing", value: "~30.6" },
      { label: "Lugbe searches/listing", value: "~23.3" }
    ],
    hotspots: ["Apo", "Lugbe District", "Lokogoma", "Idu Industrial", "Karu", "Kubwa", "Gudu", "Wuse", "Galadimawa"],
    description: `Abuja currently faces one of the clearest demand-supply imbalances in Nigeria’s property market. Recent Nigeria Property Centre data shows average searches per live listing well above national averages, with some districts exceeding 30 searches for every available rental.

Luxury properties exist, but mid-market and affordable 1–2 bedroom units in the right locations are scarce. Many searches return zero results.`,
    whyDemand: [
      "Rapid population growth and influx of civil servants, professionals and families",
      "Mismatch between luxury supply and mid-income demand",
      "Satellite towns absorbing overflow but still under-supplied with quality stock",
      "High percentage of searches that find no matching listings"
    ],
    whatWeHelpWith: [
      "1 & 2 bedroom apartments in Apo, Lugbe, Lokogoma and surrounding areas",
      "Serviced apartments and short-lets",
      "Property management connections",
      "Affordable housing options and rent-to-own leads"
    ],
    formFields: ["budget", "bedrooms", "preferredAreas", "moveInDate", "details"]
  },
  {
    id: "solar",
    slug: "solar-energy-installation-abuja",
    icon: "☀️",
    title: "Solar Energy Solutions in Abuja",
    shortTitle: "Solar & Energy",
    tagline: "Reliable power when the grid fails – quality installations that last",
    metaTitle: "Solar Installation Abuja | Hybrid Systems, Inverters & Maintenance – Trusted Providers",
    metaDescription: "Get quality solar panel installation, hybrid systems and inverter solutions in Abuja. Homes, estates, offices and businesses switching from generators. Request free quotes from verified installers.",
    keywords: "solar installation Abuja, hybrid solar system Abuja, inverter installation, solar panels for home Abuja, C&I solar Abuja",
    color: "#fd7e14",
    gradient: "linear-gradient(135deg, #fd7e14 0%, #ffc107 100%)",
    demandLevel: "Very High",
    stats: [
      { label: "Grid reliability", value: "Low" },
      { label: "Generator cost pressure", value: "High" },
      { label: "Adoption trend", value: "Accelerating" }
    ],
    hotspots: ["Maitama", "Asokoro", "Wuse 2", "Gwarinpa", "Jabi", "Premium Estates", "Commercial Districts"],
    description: `Nigeria’s unreliable national grid combined with high generator fuel costs has made solar one of the fastest-growing service categories in Abuja. Households, estates, offices, malls and institutions are actively investing in hybrid solar systems to reduce diesel dependency and gain energy security.`,
    whyDemand: [
      "Frequent grid outages and high tariffs in Band A areas",
      "Rising diesel and petrol prices making generators expensive",
      "Strong commercial & industrial (C&I) demand from government, embassies and corporates",
      "Preference for quality workmanship after many poor installations"
    ],
    whatWeHelpWith: [
      "Residential rooftop solar and hybrid systems",
      "Commercial & industrial solar installations",
      "Inverter and battery solutions",
      "Maintenance and after-sales support"
    ],
    formFields: ["propertyType", "estimatedLoad", "preferredAreas", "budgetRange", "details"]
  },
  {
    id: "cleaning",
    slug: "professional-cleaning-services-abuja",
    icon: "🧹",
    title: "Professional Cleaning Services in Abuja",
    shortTitle: "Cleaning Services",
    tagline: "Reliable residential, office and post-construction cleaning",
    metaTitle: "Professional Cleaning Services Abuja | Home, Office & Post-Construction Cleaners",
    metaDescription: "Book trusted professional cleaners in Abuja for homes, apartments, offices and new buildings. Dual-income families and estates are driving strong demand. Same-day and recurring options available.",
    keywords: "cleaning services Abuja, house cleaning Abuja, office cleaning, post construction cleaning Abuja, professional cleaners",
    color: "#20c997",
    gradient: "linear-gradient(135deg, #20c997 0%, #0dcaf0 100%)",
    demandLevel: "High",
    stats: [
      { label: "Growth driver", value: "Dual-income homes" },
      { label: "Key segment", value: "Estates & Offices" },
      { label: "Market status", value: "Under-served" }
    ],
    hotspots: ["Maitama", "Asokoro", "Wuse", "Gwarinpa", "Jabi", "New Estates", "Lokogoma", "Lugbe"],
    description: `Rapid urbanisation, new estate developments and the rise of dual-income professional households have significantly increased demand for reliable professional cleaning services in Abuja. Many families no longer want to leave all domestic work to traditional house helps.`,
    whyDemand: [
      "Growing number of dual-career families",
      "Expansion of residential estates requiring handover cleaning",
      "Corporate and office cleaning contracts",
      "Preference for scheduled, professional and insured services"
    ],
    whatWeHelpWith: [
      "Residential deep cleaning and recurring home cleaning",
      "Office and commercial cleaning contracts",
      "Post-construction / end-of-build cleaning",
      "Premium and executive cleaning packages"
    ],
    formFields: ["serviceType", "propertySize", "preferredAreas", "frequency", "details"]
  },
  {
    id: "logistics",
    slug: "logistics-delivery-services-abuja",
    icon: "📦",
    title: "Logistics & Delivery Services in Abuja",
    shortTitle: "Logistics & Delivery",
    tagline: "Same-day, express and last-mile delivery across FCT and satellite towns",
    metaTitle: "Logistics & Delivery Services Abuja | Same-Day, Express & Last-Mile – Kubwa, Lugbe, Karu",
    metaDescription: "Reliable logistics and last-mile delivery in Abuja. Under-served satellite towns (Kubwa, Lugbe, Nyanya, Karu) need better coverage. Corporate courier, e-commerce fulfilment and inter-state options.",
    keywords: "logistics Abuja, delivery services Abuja, same day delivery, last mile Abuja, courier services, Kubwa delivery",
    color: "#6f42c1",
    gradient: "linear-gradient(135deg, #6f42c1 0%, #d63384 100%)",
    demandLevel: "High",
    stats: [
      { label: "Key gap", value: "Satellite towns" },
      { label: "Drivers", value: "E-commerce + Corporate" },
      { label: "Players vs Lagos", value: "Fewer organised" }
    ],
    hotspots: ["Kubwa", "Lugbe", "Nyanya", "Karu", "Gwarinpa", "Central Area", "Airport Corridor"],
    description: `Abuja’s role as a government, corporate and diplomatic hub creates steady logistics demand. E-commerce growth and the need to serve rapidly expanding satellite towns have outpaced the number of organised, reliable last-mile operators.`,
    whyDemand: [
      "E-commerce expansion into FCT",
      "Corporate, NGO and embassy courier needs",
      "Satellite towns (Kubwa, Lugbe, Karu etc.) still under-served",
      "Limited warehouse space in central districts"
    ],
    whatWeHelpWith: [
      "Same-day and next-day last-mile delivery",
      "Corporate document and parcel services",
      "E-commerce fulfilment partnerships",
      "Inter-state haulage coordination"
    ],
    formFields: ["serviceType", "pickupArea", "deliveryArea", "frequency", "details"]
  },
  {
    id: "education",
    slug: "private-schools-education-abuja",
    icon: "📚",
    title: "Quality Private Education in Abuja",
    shortTitle: "Education & Training",
    tagline: "Nursery, primary and professional training where quality supply is limited",
    metaTitle: "Private Schools & Education Abuja | Quality Nursery, Primary & Professional Training",
    metaDescription: "Find quality private schools and training programmes in Abuja. Demand for reliable nursery and primary education in growing residential areas exceeds good supply. Professional certification and skills programmes also in demand.",
    keywords: "private schools Abuja, nursery school Abuja, primary school Lugbe, coding training Abuja, professional certification",
    color: "#198754",
    gradient: "linear-gradient(135deg, #198754 0%, #20c997 100%)",
    demandLevel: "Persistent",
    stats: [
      { label: "Key gap", value: "Mid-tier quality" },
      { label: "Hot areas", value: "Phase 2 + Satellites" },
      { label: "Also strong", value: "Skills & Certification" }
    ],
    hotspots: ["Lokogoma", "Lugbe", "Gwarinpa", "Kubwa", "Phase 2 areas", "Gudu"],
    description: `Demand for quality education in Abuja has long exceeded reliable supply. While expensive international schools exist, good mid-tier private options in expanding residential zones remain constrained. Professional and skills training also show solid demand.`,
    whyDemand: [
      "Parents prioritising quality and smaller class sizes",
      "Public school capacity and occasional disruptions",
      "Growth of residential areas needing nearby good schools",
      "Rising interest in practical skills and professional certification"
    ],
    whatWeHelpWith: [
      "Quality nursery and primary school options",
      "After-school and tutoring support",
      "Coding, tech and professional certification programmes",
      "Corporate and executive training connections"
    ],
    formFields: ["educationLevel", "childAge", "preferredAreas", "budgetRange", "details"]
  },
  {
    id: "healthcare",
    slug: "private-healthcare-clinics-abuja",
    icon: "🏥",
    title: "Private Healthcare in Abuja",
    shortTitle: "Private Healthcare",
    tagline: "Diagnostics, specialist clinics and quality care when public facilities are stretched",
    metaTitle: "Private Healthcare & Clinics Abuja | Diagnostics, Dental, Specialist & Fertility",
    metaDescription: "Access quality private healthcare in Abuja – diagnostic labs, specialist clinics, dental, physiotherapy and fertility services. Public system pressures create strong demand for reliable private options.",
    keywords: "private hospital Abuja, diagnostic lab Abuja, dental clinic, specialist doctor Abuja, fertility clinic Abuja",
    color: "#dc3545",
    gradient: "linear-gradient(135deg, #dc3545 0%, #fd7e14 100%)",
    demandLevel: "Steady High",
    stats: [
      { label: "Public pressure", value: "Bed & manpower" },
      { label: "Income base", value: "Supportive" },
      { label: "Growth areas", value: "Diagnostics + Specialists" }
    ],
    hotspots: ["Wuse", "Garki", "Maitama", "Asokoro", "Jabi", "Gwarinpa"],
    description: `Abuja’s growing population and relatively higher income base, combined with strains on public hospitals (bed space and manpower shortages), continue to drive demand for quality private healthcare services.`,
    whyDemand: [
      "Population growth outpacing public facility expansion",
      "Manpower shortages and occasional industrial actions in public sector",
      "Willingness to pay for quality diagnostics and specialist care",
      "Rising awareness of preventive and specialised services"
    ],
    whatWeHelpWith: [
      "Diagnostic laboratory services",
      "Specialist clinics and consultations",
      "Dental practices",
      "Physiotherapy, wellness and fertility services"
    ],
    formFields: ["serviceNeeded", "preferredAreas", "urgency", "details"]
  },
  {
    id: "security",
    slug: "security-services-abuja",
    icon: "🔒",
    title: "Security Services in Abuja",
    shortTitle: "Security Services",
    tagline: "Private guards, CCTV, access control and smart home security",
    metaTitle: "Security Services Abuja | Private Guards, CCTV, Access Control & Smart Home",
    metaDescription: "Trusted private security, CCTV installation, access control and smart home security solutions in Abuja. Strong demand from premium residential estates and commercial properties.",
    keywords: "private security Abuja, CCTV installation Abuja, access control, security guards, smart home security Abuja",
    color: "#212529",
    gradient: "linear-gradient(135deg, #212529 0%, #495057 100%)",
    demandLevel: "Strong (Premium)",
    stats: [
      { label: "Focus", value: "Premium zones" },
      { label: "Key services", value: "Guards + Tech" },
      { label: "Clients", value: "Estates & Corporate" }
    ],
    hotspots: ["Maitama", "Asokoro", "Guzape", "Wuse 2", "Katampe", "Premium Estates"],
    description: `Premium residential and commercial properties in Abuja maintain consistent demand for professional private security services, modern CCTV systems, access control and increasingly smart home security solutions.`,
    whyDemand: [
      "High-value properties requiring reliable protection",
      "Preference for professional, trained and supervised guards",
      "Growing adoption of technology (CCTV, access control, smart locks)",
      "Estate and corporate security consulting needs"
    ],
    whatWeHelpWith: [
      "Armed and unarmed guard services",
      "CCTV design, installation and monitoring",
      "Access control systems",
      "Smart home security and estate consulting"
    ],
    formFields: ["serviceType", "propertyType", "preferredAreas", "details"]
  }
];

export const getServiceBySlug = (slug) => services.find(s => s.slug === slug);
export const getServiceById = (id) => services.find(s => s.id === id);

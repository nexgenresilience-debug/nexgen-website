// ============================================================
// NexGen Resilience Consulting — Static Content Data
// All site copy lives here. Update this file to change content.
// Icons are referenced by string ID — resolved in client components
// via the iconMap in lib/icons.ts to stay server-serializable.
// ============================================================

// ─── SERVICES ───────────────────────────────────────────────

export interface Service {
  id: string;
  icon: string; // key into iconMap
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    id: "feasibility-studies",
    icon: "Search",
    title: "Feasibility Studies",
    description:
      "We evaluate the financial, technical, environmental, and market factors to determine project viability. Our rigorous assessments provide clients with the evidence base needed to make informed investment and programme decisions across East Africa.",
  },
  {
    id: "research",
    icon: "BarChart2",
    title: "Research",
    description:
      "We conduct in-depth, data-driven studies across sectors including health, education, agriculture, and livelihoods. Our research is contextually grounded in the Somali and East African landscape, producing actionable insights for policy and programme design.",
  },
  {
    id: "communication-policy-analysis",
    icon: "MessageSquare",
    title: "Communication & Policy Analysis",
    description:
      "We provide expert policy analysis and strategic advocacy support, helping clients navigate complex regulatory environments and communicate effectively with government, donors, and communities. We translate technical findings into clear, compelling narratives.",
  },
  {
    id: "third-party-monitoring",
    icon: "ClipboardCheck",
    title: "Third-Party Monitoring",
    description:
      "Our independent, unbiased project evaluations give donors and implementing partners the confidence that programmes are being implemented as intended. We deliver timely, credible monitoring reports that support accountability and adaptive management.",
  },
  {
    id: "baseline-labor-market",
    icon: "Briefcase",
    title: "Baseline Labor Market Assessment",
    description:
      "We analyse employment trends, workforce supply and demand, and skills gaps to inform labour market interventions. Our assessments underpin effective youth employment, vocational training, and livelihoods programmes across the region.",
  },
  {
    id: "capacity-development",
    icon: "GraduationCap",
    title: "Capacity Development & Training",
    description:
      "We design and deliver customised training programmes for government institutions, NGOs, and private sector organisations. Our capacity-building approach strengthens local ownership and builds sustainable technical skills within partner organisations.",
  },
  {
    id: "merl",
    icon: "TrendingUp",
    title: "Monitoring, Evaluation, Research & Learning (MERL)",
    description:
      "We develop and implement comprehensive MERL frameworks that measure programme performance, generate learning, and support evidence-based decision-making. Our systems are designed to be practical, participatory, and aligned with donor requirements.",
  },
  {
    id: "economic-growth",
    icon: "TrendingUp",
    title: "Economic Growth & Resilience",
    description:
      "We design and support sustainable economic growth strategies that build community and institutional resilience. Our interventions span market systems development, financial inclusion, and enterprise development across fragile and post-conflict contexts.",
  },
  {
    id: "environment-climate",
    icon: "Leaf",
    title: "Environment & Climate Change",
    description:
      "We provide climate adaptation and environmental management consultancy tailored to the unique challenges of the Horn of Africa. Our work integrates climate risk analysis into development planning, helping communities and governments build long-term environmental resilience.",
  },
  {
    id: "legal-analysis",
    icon: "Scale",
    title: "Legal Analysis & Advocacy",
    description:
      "We support clients in navigating complex regulatory landscapes and advocate for policy reforms that create an enabling environment for development. Our legal analysis covers land rights, investment law, labour regulation, and sector-specific compliance.",
  },
];

// ─── PROJECTS ───────────────────────────────────────────────

export interface Project {
  id: string;
  title: string;
  location: string;
  country: string;
  flag: string;
  sector: string;
  overview: string;
  outcome: string;
  image: string;
}

export const projects: Project[] = [
  {
    id: "nairobi-infrastructure",
    title: "Feasibility Study for Urban Infrastructure Development",
    location: "Nairobi",
    country: "Kenya",
    flag: "🇰🇪",
    sector: "Infrastructure",
    overview:
      "Conducted a comprehensive feasibility study assessing the financial, technical, and environmental viability of a major urban infrastructure project in Nairobi. The study evaluated site conditions, regulatory frameworks, cost projections, and community impact.",
    outcome:
      "Delivered a detailed feasibility report that informed a multi-million dollar investment decision, with clear recommendations adopted by the project steering committee.",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&auto=format&fit=crop",
  },
  {
    id: "garissa-water",
    title: "Water Resource Management Consultancy for Rural Communities",
    location: "Garissa",
    country: "Kenya",
    flag: "🇰🇪",
    sector: "Water & WASH",
    overview:
      "Provided strategic consultancy on sustainable water resource management for rural communities in Garissa County. Assessed existing water infrastructure, community governance structures, and climate-related water stress to develop an integrated management plan.",
    outcome:
      "Produced an actionable water management strategy adopted by county authorities, benefiting over 15,000 rural residents with improved access to safe water.",
    image:
      "https://images.unsplash.com/photo-1541544537156-7627a7a4aa1c?w=800&auto=format&fit=crop",
  },
  {
    id: "nairobi-youth-employment",
    title: "Baseline Labor Market Assessment for Youth Employment Program",
    location: "Nairobi",
    country: "Kenya",
    flag: "🇰🇪",
    sector: "Labor Market",
    overview:
      "Designed and conducted a rigorous baseline labor market assessment to understand youth employment patterns, skills gaps, and barriers to employment in Nairobi. Used mixed-methods research including household surveys, focus groups, and key informant interviews.",
    outcome:
      "Delivered a comprehensive baseline report that established key performance indicators and informed the design of a youth employment programme reaching 2,000+ young people.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop",
  },
  {
    id: "jubbaland-education",
    title: "Monitoring and Evaluation (M&E) for Education Project",
    location: "Jubbaland",
    country: "Somalia",
    flag: "🇸🇴",
    sector: "Education & M&E",
    overview:
      "Designed and implemented a Monitoring and Evaluation framework for an education project operating across Jubbaland State. Developed data collection tools, trained field monitors, and established a real-time reporting system aligned with donor requirements.",
    outcome:
      "Enabled evidence-based programme management, contributing to a 30% improvement in data quality and timely submission of donor performance reports.",
    image:
      "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&auto=format&fit=crop",
  },
  {
    id: "kilifi-climate",
    title: "Environmental and Climate Change Adaptation Consultancy",
    location: "Kilifi",
    country: "Kenya",
    flag: "🇰🇪",
    sector: "Environment",
    overview:
      "Assessed climate vulnerability and environmental risks for a coastal development project in Kilifi County. Conducted climate risk mapping, stakeholder consultations, and developed a climate adaptation strategy integrating nature-based solutions and community resilience measures.",
    outcome:
      "Produced a climate adaptation plan endorsed by county environmental authorities, with recommendations integrated into the county's integrated development plan.",
    image:
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&auto=format&fit=crop",
  },
  {
    id: "marsabit-agriculture",
    title: "Economic Growth & Resilience Program in Agriculture",
    location: "Marsabit",
    country: "Kenya",
    flag: "🇰🇪",
    sector: "Agriculture",
    overview:
      "Designed and supported implementation of an economic resilience programme targeting smallholder farmers and pastoralists in Marsabit County. Focused on market access, climate-smart agriculture, and financial inclusion to build household and community resilience.",
    outcome:
      "Supported over 500 smallholder households in improving agricultural productivity and market linkages, with measurable increases in household income and food security.",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&auto=format&fit=crop",
  },
];

// ─── PARTNERS ───────────────────────────────────────────────

export interface Partner {
  id: string;
  name: string;
  shortName: string;
  category: "international-ngo" | "government";
  description: string;
  // Replace logoSrc with actual logo path when available, e.g. '/images/partners/care.png'
  logoSrc: string | null;
}

export const partners: Partner[] = [
  {
    id: "care",
    name: "CARE International",
    shortName: "CARE",
    category: "international-ngo",
    description: "Global humanitarian organisation",
    logoSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Logo_CARE_vertical.svg/250px-Logo_CARE_vertical.svg.png",
  },
  {
    id: "fca",
    name: "Finn Church Aid",
    shortName: "FCA",
    category: "international-ngo",
    description: "Finnish development & humanitarian organisation",
    logoSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Kirkon_Ulkomaanapu_logo.png/250px-Kirkon_Ulkomaanapu_logo.png",
  },
  {
    id: "crs",
    name: "Catholic Relief Services",
    shortName: "CRS",
    category: "international-ngo",
    description: "International humanitarian agency",
    logoSrc: "https://upload.wikimedia.org/wikipedia/en/1/1d/Catholic_Relief_Services_logo.png",
  },
  {
    id: "drc",
    name: "Danish Refugee Council",
    shortName: "DRC",
    category: "international-ngo",
    description: "Humanitarian organisation for displaced people",
    logoSrc: "https://upload.wikimedia.org/wikipedia/commons/4/44/Drc-logo.png",
  },
  {
    id: "alight",
    name: "Alight",
    shortName: "Alight",
    category: "international-ngo",
    description: "Human services & development organisation",
    logoSrc: "https://cdn.prod.website-files.com/662a334dd85033d581d0b33e/66587cb6d43bc546a515f7ba_Alight_Logo.svg",
  },
  {
    id: "moh-somalia",
    name: "Federal Government of Somalia — Ministry of Health & Human Services",
    shortName: "MoH Somalia",
    category: "government",
    description: "Federal Ministry of Health, Somalia",
    // Somalia coat of arms used as government emblem; replace with official ministry logo when available
    logoSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Coat_of_arms_of_Somalia.svg/120px-Coat_of_arms_of_Somalia.svg.png",
  },
  {
    id: "mof-somalia",
    name: "Ministry of Finance",
    shortName: "MoF Somalia",
    category: "government",
    description: "Federal Ministry of Finance, Somalia",
    logoSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Coat_of_arms_of_Somalia.svg/120px-Coat_of_arms_of_Somalia.svg.png",
  },
  {
    id: "moai-somalia",
    name: "MOAI-Somalia",
    shortName: "MOAI",
    category: "government",
    description: "Ministry of Agriculture and Irrigation, Somalia",
    logoSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Coat_of_arms_of_Somalia.svg/120px-Coat_of_arms_of_Somalia.svg.png",
  },
];

// ─── STATS ──────────────────────────────────────────────────

export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: "6+", label: "Projects Delivered" },
  { value: "8+", label: "Trusted Partners" },
  { value: "2", label: "Countries" },
  { value: "Est. 2024", label: "Founded" },
];

// ─── TEAM / ORG CHART ───────────────────────────────────────

export const orgChart = {
  topTier: [
    { role: "Team Leader" },
    { role: "Data Analyst" },
    { role: "M&E Specialist" },
  ],
  secondTier: { role: "Field Supervisor", count: 4 },
  thirdTier: { role: "Enumerators Team", count: 4 },
  bottomTier: { role: "Community Focal Persons", count: 4 },
};

// ─── NAVIGATION ─────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Team", href: "/team" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

// ─── VISION PILLARS ─────────────────────────────────────────

export interface VisionPillar {
  icon: string; // key into iconMap
  title: string;
  description: string;
}

export const visionPillars: VisionPillar[] = [
  {
    icon: "FileText",
    title: "Excellence in Execution",
    description:
      "We are committed to the highest standards of quality in every engagement. From research design to final deliverables, we hold ourselves accountable to excellence, ensuring that our clients receive outputs that are rigorous, reliable, and actionable.",
  },
  {
    icon: "Leaf",
    title: "Sustainability and Resilience",
    description:
      "We design solutions that endure. Our work is grounded in sustainability principles that build lasting community and institutional resilience, ensuring that the impact of our engagements extends well beyond the contract period.",
  },
  {
    icon: "TrendingUp",
    title: "Empowered Partnerships",
    description:
      "We believe in the transformative power of collaboration. By building genuine partnerships with clients, governments, and communities, we co-create solutions that are locally owned and contextually grounded.",
  },
  {
    icon: "Search",
    title: "Leadership in Innovation",
    description:
      "We embrace innovative approaches, tools, and methodologies to address complex development challenges. Our team stays at the frontier of best practice to deliver solutions that are adaptive, evidence-based, and forward-looking.",
  },
];

// ─── MISSION COMMITMENTS ────────────────────────────────────

export const missionCommitments: string[] = [
  "Providing tailored, context-specific solutions that address the unique challenges faced by our clients in Somalia and East Africa.",
  "Fostering sustainable development by building local capacity and ensuring that our interventions create lasting positive change.",
  "Ensuring client satisfaction through responsive communication, rigorous quality assurance, and deliverables that consistently exceed expectations.",
  "Championing excellence and innovation by investing in our team's capabilities and adopting cutting-edge methodologies.",
  "Upholding integrity and accountability in all our operations, maintaining the highest ethical standards in every engagement.",
];

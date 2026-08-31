// brand
export const BRAND = {
  name: "Demo RealEstate",
  tagline: "Where Vision Meets Address",
  founded: 2015,
  location: "Ethiopia Addis Ababa",
  phone: "+251900000000",
} as const;

// About data

export const STATS = [
  { label: "Properties Sold", value: 500, suffix: "+" },
  { label: "Happy Clients", value: 1200, suffix: "+" },
  { label: "Expert Agents", value: 48, suffix: "" },
  { label: "Client Satisfaction", value: 98, suffix: "%" },
];

export const TEAM = [
  {
    name: "Sarah Chen",
    role: "Founder & CEO",
    bio: "Former architect turned real estate visionary. Sarah founded the company with a simple belief: every client deserves a home that inspires.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  },
  {
    name: "Marcus Williams",
    role: "Head of Sales",
    bio: "With 15 years in luxury property markets, Marcus has closed over $2B in transactions and mentored our entire sales force.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    name: "Elena Rodriguez",
    role: "Chief Operating Officer",
    bio: "Elena streamlines the complex journey from listing to closing, ensuring every detail exceeds expectations.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
  {
    name: "David Park",
    role: "Lead Agent",
    bio: "Specializing in waterfront properties, David combines market analytics with an intuitive understanding of client needs.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
];

export const VALUES = [
  {
    title: "Trust First",
    description:
      "Transparency isn't a buzzword for us. Every contract, every negotiation, every disclosure is handled with unwavering integrity.",
    icon: "Shield",
  },
  {
    title: "Innovation Driven",
    description:
      "We leverage cutting-edge market analytics and virtual staging to give your property a competitive edge in any market condition.",
    icon: "Zap",
  },
  {
    title: "Community Rooted",
    description:
      "We don't just sell homes; we invest in neighborhoods. A percentage of every sale supports local housing initiatives.",
    icon: "Heart",
  },
  {
    title: "Excellence Always",
    description:
      "From the first consultation to the final handshake, we pursue perfection in every touchpoint of your experience.",
    icon: "Star",
  },
];

export const MILESTONES = [
  { year: "2015", event: "Founded in a small SOMA office with 3 agents" },
  { year: "2017", event: "Expanded to Peninsula and East Bay markets" },
  { year: "2019", event: "Launched proprietary AI-powered pricing model" },
  {
    year: "2021",
    event: "Opened flagship office and reached 100+ team members",
  },
  {
    year: "2023",
    event: "Named #1 Boutique Agency by Bay Area Real Estate Journal",
  },
  { year: "2025", event: "Surpassed $5B in total sales volume" },
];

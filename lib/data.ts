export type LeadStatus = "Enquiry" | "Tasting" | "Proposal" | "Confirmed";
export type Stage = LeadStatus;
export type LeadPriority = "High" | "Medium" | "Low";

export type Lead = {
  id: string;
  name: string;
  client: string;
  company: string;
  event: string;
  guests: number;
  value: number;
  budget: string;
  status: LeadStatus;
  stage: Stage;
  priority: LeadPriority;
  assigneeInitials: string;
  assignee: string;
  phone: string;
  email: string;
  tags: string[];
  date: string;
  lastContact: string;
  notes: string;
};

export type RevenuePoint = {
  month: string;
  revenue: number;
  target: number;
  events: number;
};

export type RevenueSeriesPoint = {
  month: string;
  value: number;
};

export type TeamDeal = {
  name: string;
  deals: number;
};

export type LeadSource = {
  name: string;
  value: number;
  color?: string;
};

export type FunnelStage = {
  stage: LeadStatus;
  count: number;
  color: string;
};

export type TeamMember = {
  name: string;
  converted: number;
  leads: number;
  revenue: number;
  avatar: string;
};

export type CalendarEvent = {
  id: string;
  title: string;
  date: string;
  type: "Wedding" | "Corporate" | "Private";
  status: "Confirmed" | "Tentative";
  venue: string;
  guests: number;
  value: number;
};

export type Activity = {
  id: string;
  type: "call" | "email" | "meeting" | "payment" | "note";
  time: string;
  text: string;
};

export type Client = {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  city: string;
  totalSpend: number;
  totalEvents: number;
  status: "VIP" | "Regular" | "New";
  avatar: string;
  tags: string[];
  notes: string;
  lastEventDate: string;
  preferredEventType: string;
};

export const revenueData: RevenuePoint[] = [
  { month: "Jan", revenue: 980000, target: 1200000, events: 18 },
  { month: "Feb", revenue: 1040000, target: 1150000, events: 23 },
  { month: "Mar", revenue: 1120000, target: 1250000, events: 26 },
  { month: "Apr", revenue: 1190000, target: 1300000, events: 28 },
  { month: "May", revenue: 1240000, target: 1350000, events: 31 },
  { month: "Jun", revenue: 1320000, target: 1400000, events: 35 },
  { month: "Jul", revenue: 1270000, target: 1450000, events: 33 },
  { month: "Aug", revenue: 1380000, target: 1500000, events: 37 },
  { month: "Sep", revenue: 1350000, target: 1480000, events: 34 },
  { month: "Oct", revenue: 1420000, target: 1520000, events: 38 },
  { month: "Nov", revenue: 1480000, target: 1580000, events: 40 },
  { month: "Dec", revenue: 1540000, target: 1620000, events: 42 },
];

export const revenueSeries: RevenueSeriesPoint[] = [
  { month: "Jan", value: 19 },
  { month: "Feb", value: 22 },
  { month: "Mar", value: 24 },
  { month: "Apr", value: 26 },
  { month: "May", value: 28 },
  { month: "Jun", value: 30 },
  { month: "Jul", value: 29 },
  { month: "Aug", value: 31 },
  { month: "Sep", value: 32 },
  { month: "Oct", value: 34 },
  { month: "Nov", value: 36 },
  { month: "Dec", value: 38 },
];

export const teamPerformance: TeamDeal[] = [
  { name: "Aditi", deals: 18 },
  { name: "Rohan", deals: 14 },
  { name: "Sara", deals: 22 },
  { name: "Nikhil", deals: 16 },
];

export const leadSources: LeadSource[] = [
  { name: "Website", value: 36 },
  { name: "Referral", value: 28 },
  { name: "Campaign", value: 18 },
  { name: "Social", value: 18 },
];

export const leadSourceData: LeadSource[] = [
  { name: "Referral", value: 38, color: "#8B1A1A" },
  { name: "Social", value: 24, color: "#C9A84C" },
  { name: "Search", value: 20, color: "#1A1A1A" },
  { name: "Email", value: 18, color: "#E5E7EB" },
];

export const funnelData: FunnelStage[] = [
  { stage: "Enquiry", count: 180, color: "#8B1A1A" },
  { stage: "Tasting", count: 120, color: "#C9A84C" },
  { stage: "Proposal", count: 70, color: "#1A1A1A" },
  { stage: "Confirmed", count: 40, color: "#2471A3" },
];

export const teamData: TeamMember[] = [
  { name: "Aditi", converted: 40, leads: 90, revenue: 5200000, avatar: "AD" },
  { name: "Rohan", converted: 28, leads: 70, revenue: 3400000, avatar: "RH" },
  { name: "Sara", converted: 32, leads: 75, revenue: 3600000, avatar: "SR" },
  { name: "Nikhil", converted: 25, leads: 60, revenue: 3000000, avatar: "NK" },
];

export const pipelineStages: Stage[] = ["Enquiry", "Tasting", "Proposal", "Confirmed"];

export const upcomingEvents = [
  { title: "Sharma Family Wedding", date: "21 Jun", time: "6:00 PM", type: "Wedding" as const },
  { title: "Innotech Corporate Gala", date: "04 Jul", time: "7:30 PM", type: "Corporate" as const },
  { title: "Navratri Private Dinner", date: "12 Jul", time: "8:00 PM", type: "Private" as const },
];

export const activities: Activity[] = [
  { id: "act-1", type: "call", time: "09:30 AM", text: "Called Neha to confirm catering preferences." },
  { id: "act-2", type: "email", time: "11:15 AM", text: "Emailed updated proposal to Arjun." },
  { id: "act-3", type: "meeting", time: "02:00 PM", text: "Walk-through with corporate client at venue." },
  { id: "act-4", type: "payment", time: "04:20 PM", text: "Received advance deposit from Ashwin." },
  { id: "act-5", type: "note", time: "05:45 PM", text: "Prepared tasting menu for next week." },
];

export const leads: Lead[] = [
  {
    id: "lead-001",
    name: "Arjun Kapoor",
    client: "Arjun Kapoor",
    company: "Kapoor Events",
    event: "Wedding Reception",
    guests: 220,
    value: 1250000,
    budget: "₹12.5L",
    status: "Confirmed",
    stage: "Confirmed",
    priority: "High",
    assigneeInitials: "AK",
    assignee: "Arjun Kapoor",
    phone: "+91 98765 43210",
    email: "arjun.kapoor@example.com",
    tags: ["Luxury", "Indian", "Evening"],
    date: "2025-08-21",
    lastContact: "2025-05-25",
    notes: "Client prefers live stations and floral chandeliers. Confirm menu by June 10.",
  },
  {
    id: "lead-002",
    name: "Meera Shah",
    client: "Meera Shah",
    company: "Shah Conventions",
    event: "Corporate Gala",
    guests: 160,
    value: 980000,
    budget: "₹9.8L",
    status: "Proposal",
    stage: "Proposal",
    priority: "Medium",
    assigneeInitials: "MS",
    assignee: "Meera Shah",
    phone: "+91 91234 56780",
    email: "meera.shah@example.com",
    tags: ["Corporate", "Buffet", "Audio"],
    date: "2025-07-04",
    lastContact: "2025-05-24",
    notes: "Waiting on final guest count and AV quote approval.",
  },
  {
    id: "lead-003",
    name: "Vikram Malhotra",
    client: "Vikram Malhotra",
    company: "Malhotra Ventures",
    event: "Product Launch Dinner",
    guests: 120,
    value: 750000,
    budget: "₹7.5L",
    status: "Tasting",
    stage: "Tasting",
    priority: "High",
    assigneeInitials: "VM",
    assignee: "Vikram Malhotra",
    phone: "+91 99876 54321",
    email: "vikram.malhotra@example.com",
    tags: ["Corporate", "Premium", "Evening"],
    date: "2025-06-12",
    lastContact: "2025-05-22",
    notes: "Client wants a premium menu with seafood options. Arrange tasting by June 1.",
  },
  {
    id: "lead-004",
    name: "Neha Sharma",
    client: "Neha Sharma",
    company: "Sharma Family",
    event: "Engagement Party",
    guests: 90,
    value: 420000,
    budget: "₹4.2L",
    status: "Enquiry",
    stage: "Enquiry",
    priority: "Low",
    assigneeInitials: "NS",
    assignee: "Neha Sharma",
    phone: "+91 92345 67890",
    email: "neha.sharma@example.com",
    tags: ["Family", "Intimate", "Daytime"],
    date: "2025-06-28",
    lastContact: "2025-05-20",
    notes: "Client is exploring outdoor venue options and vegetarian menu ideas.",
  },
];

export const events: CalendarEvent[] = [
  {
    id: "ev-001",
    title: "Kapoor Wedding Reception — Arjun & Neha",
    date: "2025-08-21",
    type: "Wedding",
    status: "Confirmed",
    venue: "Grand Ballroom, Mumbai",
    guests: 220,
    value: 1250000,
  },
  {
    id: "ev-002",
    title: "Innotech Corporate Gala",
    date: "2025-07-04",
    type: "Corporate",
    status: "Tentative",
    venue: "Skyline Hall, Pune",
    guests: 160,
    value: 980000,
  },
  {
    id: "ev-003",
    title: "Malhotra Ventures Launch Dinner",
    date: "2025-06-12",
    type: "Corporate",
    status: "Confirmed",
    venue: "Riverside Lawn, Mumbai",
    guests: 120,
    value: 750000,
  },
  {
    id: "ev-004",
    title: "Sharma Family Engagement Party",
    date: "2025-06-28",
    type: "Private",
    status: "Confirmed",
    venue: "Green Gardens, Pune",
    guests: 90,
    value: 420000,
  },
  {
    id: "ev-005",
    title: "Annual Charity Dinner",
    date: "2025-09-18",
    type: "Private",
    status: "Tentative",
    venue: "Heritage Lawn, Delhi",
    guests: 140,
    value: 890000,
  },
  {
    id: "ev-006",
    title: "Ananya Desai Engagement",
    date: "2025-12-07",
    type: "Wedding",
    status: "Confirmed",
    venue: "Lotus Gardens, Mumbai",
    guests: 180,
    value: 1120000,
  },
];

export const clients: Client[] = [
  {
    id: "client-001",
    name: "Vikram Malhotra",
    company: "Malhotra Ventures",
    phone: "+91 99876 54321",
    email: "vikram.malhotra@example.com",
    city: "Mumbai",
    totalSpend: 1660000,
    totalEvents: 4,
    status: "VIP",
    avatar: "VM",
    tags: ["Corporate", "Premium", "Repeat"],
    notes: "Prefers outdoor venues and pan-Indian cuisine. Has referred 2 clients. Always requests live food stations.",
    lastEventDate: "2025-07-12",
    preferredEventType: "Corporate",
  },
  {
    id: "client-002",
    name: "Arjun Kapoor",
    company: "Kapoor Events",
    phone: "+91 98765 43210",
    email: "arjun.kapoor@example.com",
    city: "Mumbai",
    totalSpend: 1250000,
    totalEvents: 1,
    status: "VIP",
    avatar: "AK",
    tags: ["Wedding", "Luxury", "Evening"],
    notes: "First-time client for wedding reception. Very specific about floral arrangements and live music.",
    lastEventDate: "2025-08-21",
    preferredEventType: "Wedding",
  },
  {
    id: "client-003",
    name: "Meera Shah",
    company: "Shah Conventions",
    phone: "+91 91234 56780",
    email: "meera.shah@example.com",
    city: "Pune",
    totalSpend: 980000,
    totalEvents: 2,
    status: "Regular",
    avatar: "MS",
    tags: ["Corporate", "Buffet"],
    notes: "Runs a corporate events company. Repeat client for annual galas. Budget-conscious but appreciates quality.",
    lastEventDate: "2025-07-04",
    preferredEventType: "Corporate",
  },
  {
    id: "client-004",
    name: "Neha Sharma",
    company: "Sharma Family",
    phone: "+91 92345 67890",
    email: "neha.sharma@example.com",
    city: "Pune",
    totalSpend: 420000,
    totalEvents: 1,
    status: "New",
    avatar: "NS",
    tags: ["Family", "Intimate"],
    notes: "New client for engagement party. Prefers vegetarian menu and daytime events.",
    lastEventDate: "2025-06-28",
    preferredEventType: "Private",
  },
  {
    id: "client-005",
    name: "Rahul Oberoi",
    company: "Oberoi Hospitality",
    phone: "+91 97654 32198",
    email: "rahul.oberoi@example.com",
    city: "Delhi",
    totalSpend: 2340000,
    totalEvents: 6,
    status: "VIP",
    avatar: "RO",
    tags: ["Luxury", "Wedding", "Corporate", "Repeat"],
    notes: "Long-term client with 6 events. Prefers premium service with dedicated event manager.",
    lastEventDate: "2025-09-18",
    preferredEventType: "Wedding",
  },
  {
    id: "client-006",
    name: "Ananya Desai",
    company: "Desai Family",
    phone: "+91 88765 43219",
    email: "ananya.desai@example.com",
    city: "Mumbai",
    totalSpend: 1120000,
    totalEvents: 1,
    status: "Regular",
    avatar: "AD",
    tags: ["Wedding", "Floral"],
    notes: "Referred by Vikram Malhotra. Engagement party client. Loves elaborate floral decor.",
    lastEventDate: "2025-12-07",
    preferredEventType: "Wedding",
  },
];

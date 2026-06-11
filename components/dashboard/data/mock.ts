// src/data/mock.ts

export const mockCustomers = [
  {
    id: 10042,
    name: "Alex Johnson",
    email: "alex@email.com",
    wallet: 43,
    calls: 28,
    freeQs: 2,
    joined: "Mar 12, 2026",
    status: "Active" as const,
  },
  {
    id: 10041,
    name: "Sara Mills",
    email: "sara@email.com",
    wallet: 128,
    calls: 64,
    freeQs: 0,
    joined: "Feb 8, 2026",
    status: "Active" as const,
  },
  {
    id: 10038,
    name: "Raj Kumar",
    email: "raj@email.com",
    wallet: 7,
    calls: 5,
    freeQs: 1,
    joined: "Apr 1, 2026",
    status: "Active" as const,
  },
  {
    id: 10032,
    name: "Priya Kapoor",
    email: "priya@email.com",
    wallet: 0,
    calls: 2,
    freeQs: 0,
    joined: "May 10, 2026",
    status: "Suspended" as const,
  },
];

export const mockReaders = [
  {
    id: "R001",
    name: "Luna Mystic",
    specialty: "Love · Tarot",
    rate: 5,
    commission: 30,
    rating: 4.9,
    calls: 243,
    balance: 820,
    status: "Online" as const,
  },
  {
    id: "R002",
    name: "StarGazer Raj",
    specialty: "Astrology",
    rate: 5,
    commission: 30,
    rating: 4.6,
    calls: 98,
    balance: 245,
    status: "Busy" as const,
  },
  {
    id: "R003",
    name: "Maya Storm",
    specialty: "Psychic · Career",
    rate: 8,
    commission: 25,
    rating: 4.8,
    calls: 401,
    balance: 1240,
    status: "Online" as const,
  },
];

export const mockPendingReaders = [
  {
    id: 1,
    name: "Nisha Patel",
    specialties: "Tarot, Love, Spiritual",
    bio: "7 years of experience in tarot reading. Certified by the International Tarot Association.",
    submitted: "May 27, 2026",
    rate: 5,
    docs: ["Govt ID (JPG)", "Certificate.pdf"],
  },
  {
    id: 2,
    name: "Carlos Rivera",
    specialties: "Astrology, Career, Life Path",
    bio: "Professional astrologer with 10+ years. Published author.",
    submitted: "May 26, 2026",
    rate: 8,
    docs: ["Govt ID (PDF)", "Degree Certificate"],
  },
];

export const mockTransactions = [
  {
    id: "TXN8842",
    user: "Alex Johnson",
    type: "Call",
    credits: -60,
    usd: -6.0,
    reader: "Luna",
    platform: 18,
    time: "10:42 AM",
    status: "Settled",
  },
  {
    id: "TXN8841",
    user: "Sara Mills",
    type: "Top-up",
    credits: 75,
    usd: 29.99,
    reader: "—",
    platform: 29.99,
    time: "10:30 AM",
    status: "Success",
  },
];

export const mockPayouts = [
  {
    id: 1,
    name: "Luna Mystic",
    amount: 49.8,
    credits: 500,
    status: "PENDING" as const,
    method: "Wise",
    account: "luna@wise.com",
  },
  {
    id: 2,
    name: "StarGazer Raj",
    amount: 24.01,
    credits: 245,
    status: "PROCESSING" as const,
    method: "PayPal",
    account: "raj@paypal.me",
  },
];

export const mockLiveCalls = [
  {
    customer: "Alex Johnson",
    reader: "Luna Mystic",
    duration: "08:34",
    rate: "5 cr/min",
    creditsLeft: 34,
    channel: "tc_10042_1716",
  },
  {
    customer: "Sara Mills",
    reader: "StarGazer Raj",
    duration: "04:12",
    rate: "5 cr/min",
    creditsLeft: 22,
    channel: "tc_10041_1715",
  },
];
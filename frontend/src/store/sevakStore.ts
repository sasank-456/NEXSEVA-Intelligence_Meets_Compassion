import { create } from "zustand";

/* ═══════════════════════════════════════════════════════
   TYPE DEFINITIONS — derived from component usage
   ═══════════════════════════════════════════════════════ */

export type CurrentView =
  | "dashboard"
  | "fieldmind"
  | "needpulse"
  | "crisisgrid"
  | "karmadao"
  | "ledger";

export interface FieldReport {
  id: string;
  title: string;
  description: string;
  severity: "critical" | "high" | "moderate" | "low";
  location: string;
  lat: number;
  lng: number;
  timestamp: number;
  source: string;
}

export interface Incident {
  id: string;
  title: string;
  severity: "critical" | "high" | "moderate" | "low";
  score: number;
  affected: number;
  needs: string[];
  location: string;
  lat: number;
  lng: number;
  status: "active" | "resolved" | "monitoring";
  timestamp: number;
}

export interface Volunteer {
  id: string;
  name: string;
  skills: string[];
  lat: number;
  lng: number;
  status: "available" | "deployed" | "offline";
  deployedTo?: string;
}

export interface Proposal {
  id: string;
  title: string;
  description: string;
  amount: number;
  status: "active" | "passed" | "rejected";
  votes: { for: number; against: number };
  timestamp: number;
}

export interface SBTRecord {
  id: string;
  holder: string;
  type: string;
  issuedAt: number;
}

export interface Alert {
  id: string;
  type: "warning" | "danger" | "info";
  message: string;
  lat: number;
  lng: number;
  timestamp: number;
}

export interface FeedItem {
  id: string;
  type: "fieldmind" | "needpulse" | "crisisgrid" | "karmadao";
  message: string;
  timestamp: number;
}

export type MapLayer = "incidents" | "volunteers" | "heatmap" | "satellite";

interface SevakState {
  // Navigation & time
  currentView: CurrentView;
  setCurrentView: (view: CurrentView) => void;
  systemTime: string;
  setSystemTime: (time: string) => void;

  // Data collections
  reports: FieldReport[];
  incidents: Incident[];
  volunteers: Volunteer[];
  proposals: Proposal[];
  sbtRegistry: SBTRecord[];
  alerts: Alert[];
  feedItems: FeedItem[];

  // Aggregated stats
  treasury: { balance: number; percentage: number };
  totalFunded: number;
  totalAffected: number;
  activeVolunteers: number;

  // Map controls
  mapLayer: MapLayer;
  setMapLayer: (layer: MapLayer) => void;

  // Actions
  generateDemoData: () => void;
  deployVolunteer: (volunteerId: string, incidentId: string) => void;
  createProposal: (proposal: Omit<Proposal, "id" | "votes" | "timestamp">) => void;
}

/* ═══════════════════════════════════════════════════════
   DEMO DATA GENERATORS
   ═══════════════════════════════════════════════════════ */

const INDIAN_LOCATIONS = [
  { name: "Chennai, Tamil Nadu", lat: 13.0827, lng: 80.2707 },
  { name: "Mumbai, Maharashtra", lat: 19.076, lng: 72.8777 },
  { name: "Kolkata, West Bengal", lat: 22.5726, lng: 88.3639 },
  { name: "Assam, Northeast", lat: 26.2006, lng: 92.9376 },
  { name: "Uttarakhand", lat: 30.0668, lng: 79.0193 },
  { name: "Odisha", lat: 20.9517, lng: 85.0985 },
  { name: "Kerala", lat: 10.8505, lng: 76.2711 },
  { name: "Rajasthan", lat: 27.0238, lng: 74.2179 },
];

const DISASTER_TYPES = [
  "Flash Flooding",
  "Cyclone Damage",
  "Landslide",
  "Drought Emergency",
  "Earthquake Aftermath",
  "Industrial Fire",
  "Heatwave Crisis",
  "River Erosion",
];

const NEEDS = ["Water", "Food", "Shelter", "Medical", "Evacuation", "Power", "Communication", "Sanitation"];

function randomId(): string {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function randomPick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateDemoReports(): FieldReport[] {
  return Array.from({ length: 8 }, (_, i) => {
    const loc = INDIAN_LOCATIONS[i % INDIAN_LOCATIONS.length];
    return {
      id: randomId(),
      title: `${randomPick(DISASTER_TYPES)} — ${loc.name}`,
      description: `Field report from ${loc.name} indicating urgent humanitarian needs.`,
      severity: (["critical", "high", "moderate", "low"] as const)[i % 4],
      location: loc.name,
      lat: loc.lat + (Math.random() - 0.5) * 0.5,
      lng: loc.lng + (Math.random() - 0.5) * 0.5,
      timestamp: Date.now() - Math.random() * 86400000 * 3,
      source: "FieldMind AI",
    };
  });
}

function generateDemoIncidents(): Incident[] {
  return Array.from({ length: 6 }, (_, i) => {
    const loc = INDIAN_LOCATIONS[i % INDIAN_LOCATIONS.length];
    const severities = ["critical", "high", "moderate", "low"] as const;
    const sev = severities[i % 4];
    return {
      id: randomId(),
      title: `${DISASTER_TYPES[i % DISASTER_TYPES.length]} — ${loc.name}`,
      severity: sev,
      score: sev === "critical" ? 92 + Math.random() * 8 : sev === "high" ? 70 + Math.random() * 20 : sev === "moderate" ? 40 + Math.random() * 30 : 10 + Math.random() * 30,
      affected: Math.round(100 + Math.random() * 5000),
      needs: NEEDS.sort(() => Math.random() - 0.5).slice(0, 3),
      location: loc.name,
      lat: loc.lat + (Math.random() - 0.5) * 0.3,
      lng: loc.lng + (Math.random() - 0.5) * 0.3,
      status: "active",
      timestamp: Date.now() - Math.random() * 86400000 * 2,
    };
  });
}

function generateDemoVolunteers(): Volunteer[] {
  const names = ["Arjun S.", "Priya M.", "Rohan K.", "Ananya D.", "Vikram P.", "Sneha R.", "Karthik N.", "Meera L."];
  return names.map((name, i) => {
    const loc = INDIAN_LOCATIONS[i % INDIAN_LOCATIONS.length];
    return {
      id: randomId(),
      name,
      skills: NEEDS.sort(() => Math.random() - 0.5).slice(0, 2),
      lat: loc.lat + (Math.random() - 0.5) * 1,
      lng: loc.lng + (Math.random() - 0.5) * 1,
      status: (["available", "deployed", "available"] as const)[i % 3],
    };
  });
}

function generateDemoFeed(): FeedItem[] {
  const types = ["fieldmind", "needpulse", "crisisgrid", "karmadao"] as const;
  const messages = [
    "New field report submitted from Chennai Zone 4",
    "NeedPulse scored 3 incidents as critical priority",
    "CrisisGrid detected hotspot cluster in Maharashtra",
    "KarmaDAO proposal #12 passed — ₹4.2L allocated",
    "Volunteer team deployed to Uttarakhand landslide site",
    "AI model updated with latest satellite imagery",
    "Fund disbursement confirmed for Odisha relief",
    "SBT credentials issued to 12 new volunteers",
  ];
  return messages.map((message, i) => ({
    id: randomId(),
    type: types[i % types.length],
    message,
    timestamp: Date.now() - i * 900000,
  }));
}

/* ═══════════════════════════════════════════════════════
   STORE
   ═══════════════════════════════════════════════════════ */

export const useSevakStore = create<SevakState>((set, get) => ({
  // Navigation
  currentView: "dashboard",
  setCurrentView: (view) => set({ currentView: view }),
  systemTime: "--:--:-- IST",
  setSystemTime: (time) => set({ systemTime: time }),

  // Data (starts empty — populated by generateDemoData)
  reports: [],
  incidents: [],
  volunteers: [],
  proposals: [],
  sbtRegistry: [],
  alerts: [],
  feedItems: [],

  // Stats
  treasury: { balance: 0, percentage: 0 },
  totalFunded: 0,
  totalAffected: 0,
  activeVolunteers: 0,

  // Map
  mapLayer: "incidents",
  setMapLayer: (layer) => set({ mapLayer: layer }),

  // Actions
  generateDemoData: () => {
    const reports = generateDemoReports();
    const incidents = generateDemoIncidents();
    const volunteers = generateDemoVolunteers();
    const feedItems = generateDemoFeed();

    const totalAffected = incidents.reduce((s, inc) => s + inc.affected, 0);
    const activeVol = volunteers.filter((v) => v.status !== "offline").length;

    set({
      reports,
      incidents,
      volunteers,
      feedItems,
      proposals: [
        {
          id: randomId(),
          title: "Emergency Fund Release — Chennai Floods",
          description: "Release ₹4,20,000 for immediate flood relief in Chennai Zone 4",
          amount: 420000,
          status: "active",
          votes: { for: 34, against: 8 },
          timestamp: Date.now() - 3600000,
        },
        {
          id: randomId(),
          title: "Volunteer Equipment Grant — Uttarakhand",
          description: "Purchase emergency equipment for landslide response team",
          amount: 180000,
          status: "active",
          votes: { for: 22, against: 3 },
          timestamp: Date.now() - 7200000,
        },
      ],
      sbtRegistry: volunteers.slice(0, 5).map((v) => ({
        id: randomId(),
        holder: v.name,
        type: "Verified Responder",
        issuedAt: Date.now() - Math.random() * 86400000 * 30,
      })),
      alerts: incidents
        .filter((inc) => inc.severity === "critical" || inc.severity === "high")
        .map((inc) => ({
          id: randomId(),
          type: inc.severity === "critical" ? "danger" as const : "warning" as const,
          message: `${inc.severity.toUpperCase()}: ${inc.title}`,
          lat: inc.lat,
          lng: inc.lng,
          timestamp: inc.timestamp,
        })),
      treasury: { balance: 1240000, percentage: 72 },
      totalFunded: 1240000,
      totalAffected,
      activeVolunteers: activeVol,
    });
  },

  deployVolunteer: (volunteerId, incidentId) => {
    set((state) => ({
      volunteers: state.volunteers.map((v) =>
        v.id === volunteerId ? { ...v, status: "deployed" as const, deployedTo: incidentId } : v
      ),
      activeVolunteers: state.volunteers.filter(
        (v) => v.id === volunteerId ? true : v.status !== "offline"
      ).length,
    }));
  },

  createProposal: (proposal) => {
    set((state) => ({
      proposals: [
        {
          ...proposal,
          id: randomId(),
          votes: { for: 0, against: 0 },
          timestamp: Date.now(),
        },
        ...state.proposals,
      ],
    }));
  },
}));

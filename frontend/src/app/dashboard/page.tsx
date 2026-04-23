"use client";

import { useSevakStore } from "@/store/sevakStore";
import DashboardPanel from "@/components/modules/DashboardPanel";
import CrisisGridMap from "@/components/modules/CrisisGridMap";
import FieldMindLogin from "@/components/modules/FieldMindLogin";
import { useNGOAuth } from "@/context/AuthContext";

/* ═══════════════════════════════════════════════════════
   DASHBOARD PAGE — View router
   Renders the active module based on currentView state.
   Protected modules (FieldMind) require NGO auth.
   ═══════════════════════════════════════════════════════ */

export default function DashboardPage() {
  const { currentView } = useSevakStore();
  const { isNGOLoggedIn } = useNGOAuth();

  switch (currentView) {
    case "dashboard":
      return <DashboardPanel />;

    case "crisisgrid":
      return <CrisisGridMap />;

    case "fieldmind":
      // FieldMind requires NGO authentication
      if (!isNGOLoggedIn) return <FieldMindLogin />;
      return (
        <div className="space-y-6">
          <div
            className="rounded-2xl p-8 text-center"
            style={{
              background: "var(--dash-surface, #FFFFFF)",
              border: "1px solid var(--dash-border-light, #F3F4F6)",
              boxShadow: "var(--dash-card-shadow, 0 4px 24px rgba(0,0,0,0.07))",
            }}
          >
            <div
              className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
              style={{ background: "rgba(255,107,43,0.1)" }}
            >
              <i className="fas fa-satellite-dish text-2xl" style={{ color: "#FF6B2B" }} />
            </div>
            <h2
              className="text-xl font-bold mb-2"
              style={{ color: "var(--dash-text-primary, #1A1A1A)" }}
            >
              FieldMind — Active Session
            </h2>
            <p
              className="text-sm mb-4"
              style={{ color: "var(--dash-text-secondary, #6B7280)" }}
            >
              You are logged in as an authorized NGO operator. Field reports can be submitted and reviewed here.
            </p>
            <span
              className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full font-semibold"
              style={{ background: "rgba(45,212,191,0.12)", color: "#2DD4BF" }}
            >
              <i className="fas fa-shield-alt" /> Authenticated
            </span>
          </div>
        </div>
      );

    case "needpulse":
      return (
        <ModulePlaceholder
          icon="fa-brain"
          title="NeedPulse — AI Priority Engine"
          description="AI-driven need scoring and priority ranking engine. Processes field reports to generate incident priority queues."
          color="#6366F1"
        />
      );

    case "karmadao":
      return (
        <ModulePlaceholder
          icon="fa-coins"
          title="KarmaDAO — Governance"
          description="Decentralized governance module. Community-driven proposals, voting, and transparent fund allocation."
          color="#2DD4BF"
        />
      );

    case "ledger":
      return (
        <ModulePlaceholder
          icon="fa-link"
          title="TrustLedger — Audit Trail"
          description="Blockchain-backed audit trail. Every transaction, deployment, and allocation is immutably recorded."
          color="#FBBF24"
        />
      );

    default:
      return <DashboardPanel />;
  }
}

/* ─── Reusable placeholder for modules under development ─── */
function ModulePlaceholder({
  icon,
  title,
  description,
  color,
}: {
  icon: string;
  title: string;
  description: string;
  color: string;
}) {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div
        className="rounded-2xl p-10 text-center max-w-md"
        style={{
          background: "var(--dash-surface, #FFFFFF)",
          border: "1px solid var(--dash-border-light, #F3F4F6)",
          boxShadow: "var(--dash-card-shadow, 0 4px 24px rgba(0,0,0,0.07))",
        }}
      >
        <div
          className="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center"
          style={{ background: `${color}18` }}
        >
          <i className={`fas ${icon} text-2xl`} style={{ color }} />
        </div>
        <h2
          className="text-xl font-bold mb-2"
          style={{ color: "var(--dash-text-primary, #1A1A1A)" }}
        >
          {title}
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--dash-text-secondary, #6B7280)" }}>
          {description}
        </p>
        <div className="mt-6">
          <span
            className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full font-semibold"
            style={{ background: `${color}14`, color }}
          >
            <i className="fas fa-code-branch" /> Coming Soon
          </span>
        </div>
      </div>
    </div>
  );
}

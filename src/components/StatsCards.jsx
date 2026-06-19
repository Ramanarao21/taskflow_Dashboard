import { CheckCircle2, Clock, LayoutList } from "lucide-react";

export default function StatsCards({ stats }) {
  const cards = [
    { label: "TOTAL TASKS",  value: stats?.total ?? "—",     icon: <LayoutList  size={20} color="#2563EB" />, color: "#2563EB" },
    { label: "PENDING",      value: stats?.pending ?? "—",   icon: <Clock       size={20} color="#F59E0B" />, color: "#F59E0B" },
    { label: "COMPLETED",    value: stats?.completed ?? "—", icon: <CheckCircle2 size={20} color="#22C55E" />, color: "#22C55E" },
  ];

  return (
    <div className="stats-grid">
      {cards.map((card) => (
        <div className="stat-card" key={card.label}>
          <div className="stat-label">{card.label}</div>
          <div className="stat-value" style={{ color: card.color }}>{card.value}</div>
          <div className="stat-icon">{card.icon}</div>
        </div>
      ))}
    </div>
  );
}
